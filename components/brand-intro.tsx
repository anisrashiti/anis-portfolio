'use client';

import { useEffect } from 'react';

// Animate the actual hero instead of covering it with a separate loading screen.
// Hash links, reduced motion, and immediate input skip the entrance.
export function BrandIntro() {
  useEffect(() => {
    const root = document.documentElement;
    const finish = () => root.classList.add('entrance-complete');
    if (
      window.location.hash ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      finish();
    const timeout = window.setTimeout(finish, 1400);
    window.addEventListener('keydown', finish, { once: true });
    window.addEventListener('pointerdown', finish, { once: true });
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener('keydown', finish);
      window.removeEventListener('pointerdown', finish);
    };
  }, []);
  return <div className="intro-line" aria-hidden="true" />;
}
