import React from 'react';
import type { FC } from 'react';
import { links } from '../../constants/links';

interface Props {
  heading: string;
  intro: string;
}

const Hero: FC<Props> = ({ heading, intro }) => (
  <section id="top" className="hero">
    <h1 className="hero__heading">{heading}</h1>
    <p className="lead">{intro}</p>
    <div className="hero__links">
      <a className="button" href="#projects">
        See my projects
      </a>
      <a className="text-link" href={links.github}>
        GitHub
      </a>
      <a className="text-link" href={links.linkedin}>
        LinkedIn
      </a>
      <a className="text-link" href={links.resume}>
        Resume (PDF)
      </a>
    </div>
  </section>
);

export default Hero;
