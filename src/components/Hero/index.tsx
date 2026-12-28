import { GatsbyImage } from 'gatsby-plugin-image';
import React from 'react';
import type { FC } from 'react';
import { links } from '../../constants/links';
import type { ContentImage } from '../../types/content';
import { withPortraitSizes } from '../../utils/portrait';

interface Props {
  heading: string;
  intro: string;
  portrait: ContentImage;
}

const Hero: FC<Props> = ({ heading, intro, portrait }) => (
  <section id="top" className="hero">
    <div className="hero__text">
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
    </div>
    {/* The largest image at the top of the page, so it loads first. */}
    <GatsbyImage
      className="hero__portrait"
      image={withPortraitSizes(portrait.gatsbyImage)}
      alt={portrait.description}
      loading="eager"
    />
  </section>
);

export default Hero;
