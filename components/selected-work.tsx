'use client';

import { Arrow } from '@/components/arrow';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';
import { projects } from '@/data/portfolio';

export function SelectedWork() {
  return (
    <section
      className="work page-gutter"
      id="work"
      aria-labelledby="work-title"
    >
      <div className="work-heading">
        <div>
          <span className="section-label metadata">02 / Selected work</span>
          <h2 id="work-title">
            Built with intent
            <span className="heading-count">
              ({String(projects.length).padStart(2, '0')})
            </span>
          </h2>
        </div>
        <span className="metadata work-instruction">
          Select a project to view details
        </span>
      </div>
      <Accordion className="projects" multiple={false}>
        {projects.map((project) => (
          <AccordionItem
            key={project.number}
            value={project.number}
            className="project"
          >
            <AccordionTrigger className="project-trigger">
              <span className="project-number metadata">{project.number}</span>
              <span className="project-title-group">
                <span className="project-name">
                  {project.name === 'RUB Beton Produkte' ? (
                    <>
                      RUB Beton<span className="project-suffix">Produkte</span>
                    </>
                  ) : (
                    project.name
                  )}
                </span>
                <span className="project-category metadata">
                  {project.category} / {project.discipline}
                  <span className="project-mobile-year"> / {project.year}</span>
                </span>
              </span>
              <span className="project-year metadata">{project.year}</span>
              <span className="project-toggle" aria-hidden="true">
                <span />
                <span />
              </span>
            </AccordionTrigger>
            <AccordionContent className="project-content">
              <div className="project-expansion">
                <p className="project-description">{project.description}</p>
                <div className="project-role">
                  <span className="metadata">Role</span>
                  <p>{project.discipline}</p>
                </div>
                {project.url ? (
                  <a
                    className="project-visit"
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit project <Arrow />
                  </a>
                ) : (
                  <span className="project-unavailable metadata">
                    Case study coming soon
                  </span>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
