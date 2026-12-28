import React from 'react';
import type { FC } from 'react';
import { icons } from './icons';

interface Props {
  name: string;
  size: number;
  // Removes the margin around the tile, so it fills the whole size.
  tight?: boolean;
}

const ProjectIcon: FC<Props> = ({ name, size, tight = false }) => {
  const art = icons[name];
  if (!art) return null;
  return (
    <svg
      className="project-icon"
      viewBox={tight ? '8 8 144 144' : '0 0 160 160'}
      width={size}
      height={size}
      aria-hidden="true"
    >
      {art}
    </svg>
  );
};

export default ProjectIcon;
