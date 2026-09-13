'use client';
import Image from 'next/image';
import { useRef, useState, type PointerEvent } from 'react';
import { Arrow } from '@/components/arrow';
import { projects } from '@/data/portfolio';

export function SelectedWork() {
  const [active, setActive] = useState(0);
  const preview = useRef<HTMLDivElement>(null);
  function movePreview(event: PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType !== 'mouse' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const box = event.currentTarget.getBoundingClientRect();
    preview.current?.style.setProperty(
      '--preview-x',
      `${((event.clientX - box.left) / box.width - 0.5) * 18}px`,
    );
    preview.current?.style.setProperty(
      '--preview-y',
      `${((event.clientY - box.top) / box.height - 0.5) * 18}px`,
    );
  }
  function resetPreview() {
    preview.current?.style.setProperty('--preview-x', '0px');
    preview.current?.style.setProperty('--preview-y', '0px');
  }
  return (
    <section
      className="work page-gutter"
      id="work"
      aria-labelledby="work-title"
    >
      <div className="section-label metadata">
        <span>01 / Selected work</span>
        <span>2026 — Ongoing</span>
      </div>
      <div className="work-heading">
        <h2 id="work-title">
          A few things
          <br />
          I’ve brought to life<span>.</span>
        </h2>
        <p>
          Considered design.
          <br />
          Carefully built.
        </p>
      </div>
      <div
        className="project-index"
        onPointerMove={movePreview}
        onPointerLeave={resetPreview}
      >
        <div className="project-rows">
          {projects.map((project, index) => (
            <article
              className={`project-row ${active === index ? 'is-active' : ''}`}
              key={project.number}
              onPointerEnter={() => setActive(index)}
            >
              <div className="mobile-project-image">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 700px) 100vw, 1px"
                />
              </div>
              <div className="project-title">
                <span className="project-number metadata">
                  {project.number}
                </span>
                <h3>
                  <span className="mobile-project-title">{project.name}</span>
                  <button
                    className="project-select"
                    onFocus={() => setActive(index)}
                    onClick={() => setActive(index)}
                    aria-pressed={active === index}
                    aria-controls="project-preview"
                    aria-label={`Preview ${project.name}`}
                  >
                    {project.name}
                    <Arrow />
                  </button>
                </h3>
              </div>
              <div className="project-meta metadata">
                <span>
                  {project.category}
                  <span className="project-discipline">
                    {' '}
                    / {project.discipline}
                  </span>
                </span>
                <span>{project.year}</span>
              </div>
              {project.url ? (
                <a
                  className="project-visit"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit site <Arrow />
                </a>
              ) : (
                <span className="project-visit placeholder">
                  Case study coming soon <Arrow />
                </span>
              )}
            </article>
          ))}
        </div>
        <div
          className="project-preview"
          id="project-preview"
          ref={preview}
          aria-label={`Project preview: ${projects[active].name}`}
        >
          {projects.map((project, index) => (
            <div
              key={project.number}
              className={`preview-slide ${active === index ? 'is-active' : ''}`}
              aria-hidden={active !== index}
            >
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(max-width: 700px) 1px, 42vw"
              />
              <div className="preview-caption">
                <span>{project.name}</span>
                <span>{project.number} / 02</span>
              </div>
            </div>
          ))}
          <span className="preview-marker" aria-hidden="true">
            <Arrow />
          </span>
        </div>
      </div>
    </section>
  );
}
