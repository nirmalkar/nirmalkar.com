import React from 'react';
import type { FC } from 'react';
import type { ProjectRef } from '../../types/content';
import ProjectIcon from '../ProjectIcon';

interface Props {
  projects: ProjectRef[];
  // Skill tiles are tinted, so their icons sit on a backing of their own.
  onTint?: boolean;
}

const ProjectList: FC<Props> = ({ projects, onTint = false }) => (
  <ul className={`project-list${onTint ? ' project-list--tint' : ''}`}>
    {projects.map((project) => (
      <li key={project.key}>
        <span className="project-list__icon">
          <ProjectIcon name={project.key} size={onTint ? 34 : 36} />
        </span>
        <span>{(onTint && project.shortName) || project.name}</span>
      </li>
    ))}
  </ul>
);

export default ProjectList;
