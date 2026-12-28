import type { IGatsbyImageData } from 'gatsby-plugin-image';

export interface ProjectRef {
  key: string;
  name: string;
  shortName: string | null;
}

export interface Project extends ProjectRef {
  company: string | null;
  summary: string;
  stack: string | null;
  featured: boolean;
  linkText: string | null;
  linkUrl: string | null;
}

export interface Job {
  key: string;
  company: string;
  role: string;
  dates: string;
  current: boolean;
  summary: { summary: string };
  projects: ProjectRef[] | null;
}

export interface SkillGroup {
  key: string;
  title: string;
  summary: string;
  tools: string[];
  projects: ProjectRef[] | null;
  usedAt: string | null;
  highlighted: boolean;
}

export interface Fact {
  label: string;
  value: string;
}

export interface ContentImage {
  description: string;
  gatsbyImage: IGatsbyImageData;
}

export interface HomePage {
  metaTitle: string;
  metaDescription: string;
  heading: { heading: string };
  intro: { intro: string };
  experienceHeading: string;
  skillsHeading: string;
  aboutHeading: string;
  about: { about: string };
  portrait: ContentImage;
  facts: { items: Fact[] };
  contactHeading: string;
  contactText: string;
}

export interface CaseStudy {
  key: string;
  metaTitle: string;
  metaDescription: string;
  project: ProjectRef;
  heading: string;
  intro: { intro: string };
  productUrl: string;
  assessmentUrl: string;
  productImage: ContentImage;
  facts: { items: Fact[] };
  loopHeading: string;
  loopSteps: { items: { art: string; title: string; text: string }[] };
  problemHeading: string;
  problem: { problem: string };
  trialHeading: string;
  trial: { trial: string };
  trialImage: ContentImage;
  choicesHeading: string;
  choices: { items: { title: string; text: string }[] };
  closingHeading: string;
}
