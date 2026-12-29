import { links } from '../constants/links';
import type { HomePage, Job, SkillGroup } from '../types/content';

interface Content {
  siteUrl: string;
  home: HomePage;
  jobs: Job[];
  skills: SkillGroup[];
}

const NAME = 'Hemant Nirmalkar';

// Tells search engines who the site is about (schema.org, as JSON-LD).
export const homeStructuredData = ({
  siteUrl,
  home,
  jobs,
  skills,
}: Content): string => {
  const absolute = (path: string) => new URL(path, siteUrl).toString();
  const url = absolute('/');
  const personId = `${url}#person`;
  const websiteId = `${url}#website`;
  const job = jobs.find(({ current }) => current);

  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url,
        name: NAME,
        inLanguage: 'en',
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${url}#profile`,
        url,
        name: home.metaTitle,
        description: home.metaDescription,
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: NAME,
        url,
        description: home.intro.intro,
        image: home.portrait.url,
        jobTitle: job?.role,
        worksFor: job && { '@type': 'Organization', name: job.company },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bengaluru',
          addressCountry: 'IN',
        },
        knowsAbout: [...new Set(skills.flatMap(({ tools }) => tools))],
        sameAs: [links.linkedin, links.github, links.x, links.instagram],
      },
    ],
  };

  // Escaped so that no text in the content can close the script tag.
  return JSON.stringify(data).replace(/</g, '\\u003c');
};
