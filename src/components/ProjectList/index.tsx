import React from 'react';
import type { FC } from 'react';
import type { ProjectRef } from '../../types/content';
import ProjectIcon from '../ProjectIcon';

interface Props {
  projects: ProjectRef[];
  // Smaller icons and short names, for the skill cards.
  compact?: boolean;
}

const ProjectList: FC<Props> = ({ projects, compact = false }) => (
  <ul className={`project-list${compact ? ' project-list--compact' : ''}`}>
    {projects.map((project) => (
      <li key={project.key}>
        <ProjectIcon name={project.key} size={compact ? 24 : 36} />
        <span>{(compact && project.shortName) || project.name}</span>
      </li>
    ))}
  </ul>
);

export default ProjectList;
