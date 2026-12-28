import React from 'react';
import type { FC } from 'react';
import { links } from '../../constants/links';
import type { Job } from '../../types/content';
import ProjectList from '../ProjectList';

interface Props {
  heading: string;
  jobs: Job[];
}

const Experience: FC<Props> = ({ heading, jobs }) => (
  <section id="experience" className="section" aria-label="Experience">
    <div className="section__top">
      <h2 className="section__heading">{heading}</h2>
      <a className="text-link" href={links.linkedin}>
        See my LinkedIn
      </a>
    </div>
    <ol className="rows">
      {jobs.map((job) => (
        <li className="row" key={job.key}>
          <div className="row__side">
            <h3 className="row__title">{job.company}</h3>
            <span className="row__role">{job.role}</span>
            <span
              className={`row__dates${job.current ? ' row__dates--current' : ''}`}
            >
              {job.dates}
            </span>
          </div>
          <div className="row__main">
            <p>{job.summary.summary}</p>
            {job.projects && <ProjectList projects={job.projects} />}
          </div>
        </li>
      ))}
    </ol>
  </section>
);

export default Experience;
