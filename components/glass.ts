const VERTEX = `#version 300 es
in vec2 corner;
out vec2 uv;
void main() {
  uv = corner * .5 + .5;
  uv.y = 1. - uv.y;
  gl_Position = vec4(corner, 0., 1.);
}`;

// Distances are in photo heights, so the blocks keep their size on the face.
const CENTRE = { x: 0.3795, y: 0.335 }; // of the glass, over the face
const HALF = { x: 0.1875, y: 0.25 };
const CROP_ANCHOR = { x: 0.5, y: 0.3 }; // matches object-position

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform sampler2D photo;
uniform vec2 crop;    // visible share of the photo, matching object-fit: cover
uniform float aspect; // photo width / height
uniform vec2 cursor;  // eased cursor position, -1 to 1
uniform float time;
uniform float settle; // 0 = plain photo, 1 = full glass
uniform float open;   // share of the blocks that have lit up

const float PITCH = .062;   // size of one block
const float DRIFT = .0077;  // how far the blocks slide left each second
const float BEND = .09;     // how far a seam looks sideways
const float FRINGE = .16;   // colours part vertically: orange above, blue below
const float PARALLAX = .01;
const vec2 CENTRE = vec2(${CENTRE.x}, ${CENTRE.y});
const vec2 HALF = vec2(${HALF.x}, ${HALF.y});
const vec2 CROP_ANCHOR = vec2(${CROP_ANCHOR.x}, ${CROP_ANCHOR.y});
const vec3 INK = vec3(.0588); // the page background

float tone(vec2 at, float blur) {
  return textureLod(photo, clamp(at / vec2(aspect, 1.), .002, .998), blur).r;
}

void main() {
  vec2 at = (uv * crop + (1. - crop) * CROP_ANCHOR) * vec2(aspect, 1.);
  vec2 local = at - CENTRE - cursor * PARALLAX;

  // Each block is clear in the middle and bends the photo outwards at its seams.
  // The bend eases off at the borders so the glass has no hard edge.
  vec2 grid = (local + vec2(time * DRIFT, 0.)) / PITCH;
  vec2 across = fract(grid) * 2. - 1.;
  vec2 border = 1. - smoothstep(vec2(.8, .75), vec2(1.), abs(local) / HALF);

  // On opening, blocks light up at random, starting around the face.
  vec2 cell = floor(grid);
  float pick = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
  float start = mix(pick, min(length(cell + .5) / 13., 1.), .5) * .68;
  float lit = smoothstep(0., 1., (open - start) / .32);

  float reach = BEND * max(settle * border.x * border.y, (1. - lit) * .7);
  vec2 bend = sign(across) * pow(abs(across), vec2(4.)) * reach;
  vec2 split = vec2(0., length(bend) * FRINGE);
  float seam = max(abs(across.x), abs(across.y));
  float squeeze = pow(seam, 3.) * 8. * reach / PITCH;
  float texels = fwidth(at.y) * float(textureSize(photo, 0).y);
  float blur = log2(max(squeeze * texels * .35, 1.));
  vec3 glass = vec3(
    tone(at + bend + split, blur),
    tone(at + bend, blur),
    tone(at + bend - split, blur)
  );
  color = vec4(mix(INK, glass, lit), 1.);
}`;

const OPENING_SECONDS = 1.7;
const ENTRANCE_SECONDS = 0.9; // when there is no opening
// Resting on the blocks for a moment straightens the glass until it is clear.
const REVEAL_DELAY_MS = 600;
const REVEAL_SECONDS = 0.8;

function createProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

// The first visit hides the photo until the blocks light up (see app/layout.tsx).
const showPhoto = () => delete document.documentElement.dataset.opening;

/** Draws sliding glass blocks over the face in `photo`. Returns a cleanup. */
export function startGlass(frame: HTMLElement, photo: HTMLImageElement) {
  const listeners = new AbortController();
  photo.decode().then(
    () => {
      if (!listeners.signal.aborted) run(frame, photo, listeners.signal);
    },
    showPhoto, // It failed to load, so its alt text is all we can show.
  );
  return () => listeners.abort();
}

function run(frame: HTMLElement, photo: HTMLImageElement, signal: AbortSignal) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false });
  const program = gl && createProgram(gl);
  if (!gl || !program) {
    showPhoto();
    return;
  }

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const corner = gl.getAttribLocation(program, 'corner');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, photo);
  // The strongly bent seams read blurred levels, so they stay smooth.
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(
    gl.TEXTURE_2D,
    gl.TEXTURE_MIN_FILTER,
    gl.LINEAR_MIPMAP_LINEAR,
  );

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const at = {
    crop: uniform('crop'),
    cursor: uniform('cursor'),
    time: uniform('time'),
    settle: uniform('settle'),
    open: uniform('open'),
  };
  const aspect = photo.naturalWidth / photo.naturalHeight;
  gl.uniform1f(uniform('aspect'), aspect);

  const opening = 'opening' in document.documentElement.dataset;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const eased = { x: 0, y: 0 };
  const cursor = { x: 0, y: 0 };
  const crop = { x: 1, y: 1 };
  let onScreen = false;
  let request = 0;
  let elapsed = 0;
  let previous = 0;
  let overGlass = false;
  let revealTimer = 0;
  let revealing = false;
  let clear = 0; // 0 = glass, 1 = clear photo

  const draw = () => {
    const still = reducedMotion.matches;
    const open = still || !opening ? 1 : Math.min(elapsed / OPENING_SECONDS, 1);
    const remaining = 1 - Math.min(elapsed / ENTRANCE_SECONDS, 1);
    const entrance = still || opening ? 1 : 1 - remaining ** 3;
    gl.uniform2f(at.cursor, eased.x, eased.y);
    gl.uniform1f(at.time, elapsed);
    gl.uniform1f(at.open, open);
    gl.uniform1f(at.settle, entrance * (1 - clear * clear * (3 - 2 * clear)));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const tick = (now: number) => {
    const delta = previous ? Math.min((now - previous) / 1000, 0.1) : 0;
    previous = now;
    elapsed += delta;
    const follow = 1 - Math.exp(-delta * 2.4);
    eased.x += (cursor.x - eased.x) * follow;
    eased.y += (cursor.y - eased.y) * follow;
    const step = delta / REVEAL_SECONDS;
    clear = revealing ? Math.min(clear + step, 1) : Math.max(clear - step, 0);
    draw();
    request = requestAnimationFrame(tick);
  };

  const update = () => {
    cancelAnimationFrame(request);
    previous = 0;
    if (reducedMotion.matches) {
      clear = revealing ? 1 : 0;
      draw();
    } else if (onScreen) request = requestAnimationFrame(tick);
  };

  const reveal = (on: boolean) => {
    revealing = on;
    update();
  };

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = frame;
    if (!width || !height) return;
    const density = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    gl.viewport(0, 0, canvas.width, canvas.height);
    const shape = width / height;
    crop.x = Math.min(shape / aspect, 1);
    crop.y = Math.min(aspect / shape, 1);
    gl.uniform2f(at.crop, crop.x, crop.y);
    draw();
  };

  const sizeObserver = new ResizeObserver(resize);
  const screenObserver = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    update();
  });
  const stop = () => {
    onScreen = false;
    cancelAnimationFrame(request);
    clearTimeout(revealTimer);
    sizeObserver.disconnect();
    screenObserver.disconnect();
    canvas.remove();
  };

  resize();
  frame.append(canvas);
  sizeObserver.observe(frame);
  screenObserver.observe(frame);
  reducedMotion.addEventListener('change', update, { signal });
  canvas.addEventListener('webglcontextlost', stop, { signal });
  // Only the blocks react, not the rest of the photo. On touch screens this is a
  // press and hold.
  const isOnGlass = (event: PointerEvent) => {
    const box = frame.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    const photoX = (x * crop.x + (1 - crop.x) * CROP_ANCHOR.x) * aspect;
    const photoY = y * crop.y + (1 - crop.y) * CROP_ANCHOR.y;
    return (
      Math.abs(photoX - CENTRE.x) < HALF.x &&
      Math.abs(photoY - CENTRE.y) < HALF.y
    );
  };
  const hover = (on: boolean) => {
    if (on === overGlass) return;
    overGlass = on;
    clearTimeout(revealTimer);
    if (on) revealTimer = window.setTimeout(reveal, REVEAL_DELAY_MS, true);
    else reveal(false);
  };
  const track = (event: PointerEvent) => hover(isOnGlass(event));
  frame.addEventListener('pointerenter', track, { signal });
  frame.addEventListener('pointermove', track, { signal, passive: true });
  frame.addEventListener('pointerleave', () => hover(false), { signal });
  window.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType !== 'mouse') return;
      cursor.x = (event.clientX / window.innerWidth) * 2 - 1;
      cursor.y = (event.clientY / window.innerHeight) * 2 - 1;
    },
    { signal, passive: true },
  );
  signal.addEventListener('abort', stop);
}
