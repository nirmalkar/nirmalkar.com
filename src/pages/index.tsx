import { graphql } from 'gatsby';
import type { HeadProps, PageProps } from 'gatsby';
import React from 'react';
import type { FC } from 'react';
import About from '../components/About';
import ContactForm from '../components/ContactForm';
import Experience from '../components/Experience';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ProjectGrid from '../components/ProjectGrid';
import Seo from '../components/Seo';
import Skills from '../components/Skills';
import type { HomePage, Job, Project, SkillGroup } from '../types/content';
import { withPortraitSizes } from '../utils/portrait';
import { homeStructuredData } from '../utils/structured-data';

interface Data {
  site: { siteMetadata: { siteUrl: string } };
  home: HomePage;
  projects: { nodes: Project[] };
  jobs: { nodes: Job[] };
  skills: { nodes: SkillGroup[] };
}

const IndexPage: FC<PageProps<Data>> = ({
  data: { home, projects, jobs, skills },
}) => (
  <>
    <div className="page">
      <Header />
      <main>
        <Hero
          heading={home.heading.heading}
          intro={home.intro.intro}
          portrait={home.portrait}
        />
        <ProjectGrid projects={projects.nodes} />
        <Experience heading={home.experienceHeading} jobs={jobs.nodes} />
        <Skills heading={home.skillsHeading} skills={skills.nodes} />
        <About
          heading={home.aboutHeading}
          text={home.about.about}
          facts={home.facts.items}
        />
        <ContactForm heading={home.contactHeading} text={home.contactText} />
      </main>
    </div>
    <Footer />
  </>
);

export default IndexPage;

export const Head: FC<HeadProps<Data>> = ({
  data: { site, home, jobs, skills },
}) => {
  // The first source is the smallest format, and browsers that can't show it
  // skip the preload.
  const photo = withPortraitSizes(home.portrait.gatsbyImage).images
    .sources?.[0];
  return (
    <>
      <Seo title={home.metaTitle} description={home.metaDescription} path="/" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: homeStructuredData({
            siteUrl: site.siteMetadata.siteUrl,
            home,
            jobs: jobs.nodes,
            skills: skills.nodes,
          }),
        }}
      />
      {photo && (
        <link
          rel="preload"
          as="image"
          type={photo.type}
          imageSrcSet={photo.srcSet}
          imageSizes={photo.sizes}
          {...{ fetchpriority: 'high' }}
        />
      )}
    </>
  );
};

export const query = graphql`
  query HomePageQuery {
    site {
      siteMetadata {
        siteUrl
      }
    }
    home: contentfulHomepage {
      metaTitle
      metaDescription
      heading {
        heading
      }
      intro {
        intro
      }
      experienceHeading
      skillsHeading
      aboutHeading
      about {
        about
      }
      portrait {
        url
        description
        gatsbyImage(
          layout: CONSTRAINED
          width: 540
          height: 540
          outputPixelDensities: [0.25, 0.5, 1, 1.85]
          placeholder: BLURRED
        )
      }
      facts {
        items {
          label
          value
        }
      }
      contactHeading
      contactText
    }
    projects: allContentfulSiteProject(sort: { order: ASC }) {
      nodes {
        key
        name
        shortName
        summary
        featured
        linkText
        linkUrl
      }
    }
    jobs: allContentfulSiteJob(sort: { order: ASC }) {
      nodes {
        key
        company
        role
        dates
        current
        summary {
          summary
        }
        projects {
          key
          name
          shortName
        }
      }
    }
    skills: allContentfulSiteSkillGroup(sort: { order: ASC }) {
      nodes {
        key
        title
        summary
        tools
        projects {
          key
          name
          shortName
        }
        usedAt
      }
    }
  }
`;
