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
          <article className="project-large" key={project.key}>
            <ProjectIcon name={project.key} size={152} />
            <div className="project-large__text">
              <h2>{project.name}</h2>
              <p>{project.summary}</p>
              {project.stack && (
                <p className="project-large__stack">{project.stack}</p>
              )}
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
          <article className="project-small" key={project.key}>
            <ProjectIcon name={project.key} size={88} />
            <div className="project-small__text">
              <h3>{project.name}</h3>
              <div className="project-small__company">{project.company}</div>
              <p>{project.summary}</p>
            </div>
          </article>
        ))}
    </div>
  </section>
);

export default ProjectGrid;
