import React from 'react';
import type { FC } from 'react';
import type { Project } from '../../types/content';
import ProjectIcon from '../ProjectIcon';

interface Props {
  projects: Project[];
}

const ProjectGrid: FC<Props> = ({ projects }) => (
  <section id="projects" className="projects" aria-label="Projects">
    <div className="projects__featured">
      {projects
        .filter(({ featured }) => featured)
        .map((project) => (
          <article className="project project--card" key={project.key}>
            <ProjectIcon name={project.key} size={112} tight />
            <div className="project__text">
              <h2>{project.name}</h2>
              <p>{project.summary}</p>
              {project.linkUrl && project.linkText && (
                <a className="text-link" href={project.linkUrl}>
                  {project.linkText}
                </a>
              )}
            </div>
          </article>
        ))}
    </div>
    <div className="projects__rest">
      {projects
        .filter(({ featured }) => !featured)
        .map((project) => (
          <article className="project" key={project.key}>
            <ProjectIcon name={project.key} size={64} tight />
            <div className="project__text">
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
            </div>
          </article>
        ))}
    </div>
  </section>
);

export default ProjectGrid;
