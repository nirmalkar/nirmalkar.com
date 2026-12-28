import { GatsbyImage } from 'gatsby-plugin-image';
import React from 'react';
import type { FC } from 'react';
import type { CaseStudy as CaseStudyContent } from '../../types/content';
import { paragraphs } from '../../utils/paragraphs';
import ProjectIcon from '../ProjectIcon';
import { loopArt } from './loopArt';

interface Props {
  study: CaseStudyContent;
}

// Illustrates the text of the Peccu page, so other case studies leave it out.
const PeccuExample: FC = () => (
  <div className="problem__example" role="group" aria-label="Example">
    <div className="example">
      <div className="example__label">You say</div>
      <div className="example__word">wictory</div>
    </div>
    <div className="example example--indigo">
      <div className="example__label">Speech-to-text writes</div>
      <div className="example__word">victory</div>
    </div>
    <div className="example example--ink">
      <div className="example__label">Peccu asks: which of these two?</div>
      <div className="example__options">
        <span>vine</span>
        <span className="example__picked">wine</span>
      </div>
    </div>
  </div>
);

const CaseStudy: FC<Props> = ({ study }) => (
  <>
    <section className="case-intro">
      <div className="case-intro__product">
        <ProjectIcon name={study.project.key} size={72} />
        <span>{study.project.name}</span>
      </div>
      <h1>{study.heading}</h1>
      <p className="lead">{study.intro.intro}</p>
      <div>
        <a className="button" href={study.productUrl}>
          Try {study.project.name}
        </a>
      </div>
    </section>

    <section className="case-shot" aria-label="The product">
      <GatsbyImage
        className="case-shot__image"
        image={study.productImage.gatsbyImage}
        alt={study.productImage.description}
        loading="eager"
      />
    </section>

    <dl className="case-facts">
      {study.facts.items.map(({ label, value }) => (
        <div className="fact" key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>

    <section className="section section--case">
      <h2 className="section__heading">{study.loopHeading}</h2>
      <ol className="loop">
        {study.loopSteps.items.map((step, index) => (
          <li key={step.title}>
            <svg
              viewBox="0 0 190 100"
              width="190"
              height="100"
              aria-hidden="true"
            >
              {loopArt[step.art]}
            </svg>
            <h3>
              {index + 1}. {step.title}
            </h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>

    <section id="hard" className="section section--case">
      <h2 className="section__heading">{study.problemHeading}</h2>
      <div className="problem">
        <div className="problem__text">
          {paragraphs(study.problem.problem).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {study.key === 'peccu' && <PeccuExample />}
      </div>
    </section>

    <section className="trial">
      <div className="trial__text">
        <h2 className="section__heading">{study.trialHeading}</h2>
        {paragraphs(study.trial.trial).map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <GatsbyImage
        className="trial__image"
        image={study.trialImage.gatsbyImage}
        alt={study.trialImage.description}
      />
    </section>

    <section className="section section--case section--last">
      <h2 className="section__heading">{study.choicesHeading}</h2>
      <ul className="rows">
        {study.choices.items.map((choice) => (
          <li className="row" key={choice.title}>
            <h3 className="row__title row__side">{choice.title}</h3>
            <p className="row__main">{choice.text}</p>
          </li>
        ))}
      </ul>
    </section>
  </>
);

export default CaseStudy;
