import type { Metadata } from 'next';
import Link from 'next/link';
import { GlassPortrait } from '@/components/glass-portrait';

export const metadata: Metadata = {
  title: 'Page not found — Anis Rashiti',
};

export default function NotFound() {
  return (
    <main className="hero">
      <div className="hero-copy">
        <span className="mark" aria-hidden="true">
          AR<span>.</span>
        </span>
        <div className="intro">
          <h1>
            <strong>This page doesn’t exist.</strong>
          </h1>
          <p>The link may be old or mistyped.</p>
        </div>
        <div className="connect">
          <Link href="/">Go to the home page</Link>
        </div>
      </div>
      <GlassPortrait />
    </main>
  );
}
