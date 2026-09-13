'use client';

import Image from 'next/image';
import { Arrow } from '@/components/arrow';
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from '@/components/ui/dialog';
import { projects } from '@/data/portfolio';

type Project = (typeof projects)[number];

function ProjectImage({
  project,
  featured,
}: {
  project: Project;
  featured: boolean;
}) {
  return (
    <Dialog>
      <DialogTrigger
        className="project-image"
        aria-label={`View ${project.name} image preview`}
      >
        <Image
          src={project.image}
          alt={project.alt}
          fill
          preload={featured}
          sizes={
            featured
              ? '(max-width: 700px) 100vw, 92vw'
              : '(max-width: 700px) 100vw, 60vw'
          }
        />
        <span className="image-action">
          <span>View preview</span>
          <Arrow />
        </span>
      </DialogTrigger>
      <DialogContent className="preview-dialog" showCloseButton={false}>
        <div className="preview-dialog-heading">
          <div>
            <DialogTitle>{project.name}</DialogTitle>
            <DialogDescription>
              {project.category} / {project.discipline} / {project.year}
            </DialogDescription>
          </div>
          <DialogClose
            className="preview-close"
            aria-label="Close project preview"
          >
            <span>Close</span>
            <span aria-hidden="true">×</span>
          </DialogClose>
        </div>
        <div className="preview-dialog-image">
          <Image src={project.image} alt={project.alt} fill sizes="95vw" />
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  return (
    <div className="project-details">
      <div className="project-name">
        <span className="project-number metadata">/{project.number}</span>
        <h3>{project.name}</h3>
      </div>
      <div className="project-information">
        <span className="metadata">
          {project.category} <span className="meta-divider">/</span>{' '}
          {project.year}
        </span>
        <p>{project.discipline}</p>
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
            Case study coming soon
          </span>
        )}
      </div>
    </div>
  );
}

export function SelectedWork() {
  return (
    <section
      className="work page-gutter"
      id="work"
      aria-labelledby="work-title"
    >
      <div className="work-heading">
        <div>
          <span className="section-label metadata">
            <span>02</span> / Selected work
          </span>
          <h2 id="work-title">
            Selected work<span className="heading-count">(02)</span>
          </h2>
        </div>
        <p>
          Considered design.
          <br />
          Carefully built.
        </p>
      </div>
      <div className="projects">
        {projects.map((project, index) => (
          <article
            key={project.number}
            className={`project project-${index === 0 ? 'featured' : 'offset'}`}
          >
            <ProjectImage project={project} featured={index === 0} />
            <ProjectDetails project={project} />
          </article>
        ))}
      </div>
    </section>
  );
}
