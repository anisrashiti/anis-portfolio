# Anis Rashiti — Portfolio

One static page built with Next.js App Router and TypeScript.

## Development

Run `npm.cmd install`, then `npm.cmd run dev`.

Before publishing, run `npm.cmd run lint`, `npm.cmd run typecheck`, and `npm.cmd run build`. The build writes the static site to `out/`.

## Where things live

- `data/portfolio.ts`: email, Connect links, and capabilities.
- `app/page.tsx`: page content.
- `app/globals.css`: all styles.
- `components/glass.ts`: the WebGL2 glass blocks over the portrait.
- `assets/portrait.webp`: the graded black-and-white portrait.

The portrait is a normal image with the animation drawn on top. Without JavaScript or WebGL2, visitors see the photo. With reduced motion on, they see one still frame.

Font licenses are in `public/fonts`.
