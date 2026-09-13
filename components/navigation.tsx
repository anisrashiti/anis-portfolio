'use client';

import { useEffect, useState } from 'react';
import { Arrow } from '@/components/arrow';
import { BrandMark } from '@/components/brand-mark';

const links = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function Navigation() {
  const [active, setActive] = useState('top');
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: '-15% 0px -60% 0px' },
    );
    for (const id of ['top', ...links.map((link) => link.id)]) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header className="navigation page-gutter">
      <a
        className="wordmark"
        href="#top"
        aria-label="Anis Rashiti, back to top"
      >
        <BrandMark />
        <span className="wordmark-name">
          Anis Rashiti<span>Independent developer</span>
        </span>
      </a>
      <nav aria-label="Main navigation">
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            aria-current={active === link.id ? 'location' : undefined}
            onClick={() => setActive(link.id)}
          >
            {link.label}
            {link.id === 'contact' && <Arrow />}
          </a>
        ))}
      </nav>
    </header>
  );
}
