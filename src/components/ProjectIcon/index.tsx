import React from 'react';
import type { FC } from 'react';
import { icons } from './icons';

interface Props {
  name: string;
  size: number;
}

const ProjectIcon: FC<Props> = ({ name, size }) => {
  const art = icons[name];
  if (!art) return null;
  return (
    <svg
      className="project-icon"
      viewBox="0 0 160 160"
      width={size}
      height={size}
      aria-hidden="true"
    >
      {art}
    </svg>
  );
};

export default ProjectIcon;
