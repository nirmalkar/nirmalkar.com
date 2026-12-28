import React from 'react';
import type { FC } from 'react';
import type { Fact } from '../../types/content';
import { paragraphs } from '../../utils/paragraphs';

interface Props {
  heading: string;
  text: string;
  facts: Fact[];
}

const About: FC<Props> = ({ heading, text, facts }) => (
  <section id="about" className="about" aria-label="About">
    <div className="about__top">
      <h2>{heading}</h2>
      <div className="about__text">
        {paragraphs(text).map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>
    <dl className="about__facts">
      {facts.map(({ label, value }) => (
        <div className="fact" key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default About;
