import React from 'react';
import type { FC } from 'react';
import type { Project } from '../../types/content';
import ProjectIcon from '../ProjectIcon';

interface Props {
  projects: Project[];
}

const ProjectGrid: FC<Props> = ({ projects }) => (
  <section id="projects" className="projects" aria-label="Projects">
    {/* Wide screens only. Elsewhere the section keeps just its label. */}
    <h2 className="section__heading projects__heading">Projects</h2>
    <div className="projects__featured">
      {projects
        .filter(({ featured }) => featured)
        .map((project) => (
          <article className="project project--card" key={project.key}>
            <ProjectIcon name={project.key} size={56} tight />
            <div className="project__text">
              <h2>{project.name}</h2>
              <p>{project.summary}</p>
            </div>
            {project.linkUrl && project.linkText && (
              <a className="text-link" href={project.linkUrl}>
                {project.linkText}
              </a>
            )}
          </article>
        ))}
    </div>
    <div className="projects__rest">
      {projects
        .filter(({ featured }) => !featured)
        .map((project) => (
          <article className="project" key={project.key}>
            <ProjectIcon name={project.key} size={40} tight />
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
