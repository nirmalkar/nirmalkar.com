import { GatsbyImage } from 'gatsby-plugin-image';
import React from 'react';
import type { FC } from 'react';
import type { ContentImage, Fact } from '../../types/content';
import { paragraphs } from '../../utils/paragraphs';

interface Props {
  heading: string;
  text: string;
  portrait: ContentImage;
  facts: Fact[];
}

const About: FC<Props> = ({ heading, text, portrait, facts }) => (
  <section id="about" className="about" aria-label="About">
    <GatsbyImage
      className="about__portrait"
      image={portrait.gatsbyImage}
      alt={portrait.description}
    />
    <div className="about__text">
      <h2>{heading}</h2>
      {paragraphs(text).map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <dl className="about__facts">
        {facts.map(({ label, value }) => (
          <div className="fact" key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default About;
