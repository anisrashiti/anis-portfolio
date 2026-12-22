'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import portrait from '@/assets/portrait.webp';
import { startGlass } from '@/components/glass';

// The photo is the page's real image. The glass canvas is layered on top once
// it can run, so the portrait still shows without JavaScript or WebGL.
export function GlassPortrait() {
  const frame = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!frame.current || !photo.current) return;
    return startGlass(frame.current, photo.current);
  }, []);

  return (
    <div className="portrait" ref={frame}>
      <Image
        ref={photo}
        src={portrait}
        alt="Black and white portrait of Anis Rashiti, arms crossed, facing the camera"
        loading="eager"
        fetchPriority="high"
      />
    </div>
  );
}
