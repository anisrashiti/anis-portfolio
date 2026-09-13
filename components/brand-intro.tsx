'use client';

import { useEffect, useRef } from 'react';
import { BrandMark } from '@/components/brand-mark';

// The CSS sequence also completes without JavaScript. It never locks scrolling
// or intercepts input; keyboard and pointer input can dismiss it immediately.
export function BrandIntro() {
  const intro = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dismiss = () => {
      if (intro.current) intro.current.hidden = true;
    };
    if (window.location.hash) dismiss();
    const timeout = window.setTimeout(dismiss, 2000);
    window.addEventListener('keydown', dismiss, { once: true });
    window.addEventListener('pointerdown', dismiss, { once: true });
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener('keydown', dismiss);
      window.removeEventListener('pointerdown', dismiss);
    };
  }, []);

  return (
    <div className="brand-intro" ref={intro} aria-hidden="true">
      <div className="intro-top metadata">
        <span>Anis Rashiti</span>
        <span>Independent developer</span>
      </div>
      <div className="intro-identity">
        <BrandMark />
        <span className="intro-name">Anis Rashiti</span>
      </div>
      <div className="intro-bottom metadata">
        <span>
          Design sensibility.
          <br />
          Developer precision.
        </span>
        <span>
          Prishtina, Kosovo
          <br />
          Portfolio — 2026
        </span>
      </div>
    </div>
  );
}
