import { graphql } from 'gatsby';
import type { HeadProps, PageProps } from 'gatsby';
import React from 'react';
import type { FC } from 'react';
import CaseStudy from '../components/CaseStudy';
import Header from '../components/Header';
import Seo from '../components/Seo';
import type { CaseStudy as CaseStudyContent } from '../types/content';

interface Data {
  study: CaseStudyContent;
}

interface PageContext {
  socialImage: string | null;
}

const CaseStudyPage: FC<PageProps<Data>> = ({ data: { study } }) => (
  <>
    <div className="page">
      <Header backLink />
      <main>
        <CaseStudy study={study} />
      </main>
    </div>
    <footer className="footer">
      <div className="footer__inner footer__inner--closing">
        <h2 className="section__heading">{study.closingHeading}</h2>
        <div className="footer__actions">
          <a className="button" href={study.assessmentUrl}>
            Try the free assessment
          </a>
          <a href="/">Back to all projects</a>
        </div>
      </div>
    </footer>
  </>
);

export default CaseStudyPage;

export const Head: FC<HeadProps<Data, PageContext>> = ({
  data: { study },
  location,
  pageContext,
}) => (
  <Seo
    title={study.metaTitle}
    description={study.metaDescription}
    path={location.pathname}
    image={pageContext.socialImage ?? undefined}
  />
);

export const query = graphql`
  query CaseStudyQuery($key: String!) {
    study: contentfulCaseStudy(key: { eq: $key }) {
      key
      metaTitle
      metaDescription
      project {
        key
        name
        shortName
      }
      heading
      intro {
        intro
      }
      productUrl
      assessmentUrl
      productImage {
        description
        gatsbyImage(layout: CONSTRAINED, width: 1375, placeholder: BLURRED)
      }
      facts {
        items {
          label
          value
        }
      }
      loopHeading
      loopSteps {
        items {
          art
          title
          text
        }
      }
      problemHeading
      problem {
        problem
      }
      trialHeading
      trial {
        trial
      }
      trialImage {
        description
        gatsbyImage(layout: CONSTRAINED, width: 775, placeholder: BLURRED)
      }
      choicesHeading
      choices {
        items {
          title
          text
        }
      }
      closingHeading
    }
  }
`;
