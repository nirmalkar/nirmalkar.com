// Adds the site's content to Contentful. Needs CONTENTFUL_SPACE_ID and
// CONTENTFUL_MANAGEMENT_TOKEN in .env.development.
//
// It only creates things. Content types, entries and images that already exist
// are left alone, so running it again never overwrites edits made in Contentful.
//
//   npm run content:import -- --dry-run   show what would be created
//   npm run content:import                create it

const fs = require('fs');
const path = require('path');
require('dotenv').config({
  path: path.join(__dirname, '..', '.env.development'),
});
const content = require('../content/site-content');

const DRY_RUN = process.argv.includes('--dry-run');
const LOCALE = 'en-US';
const { CONTENTFUL_SPACE_ID: SPACE, CONTENTFUL_MANAGEMENT_TOKEN: TOKEN } =
  process.env;
const ENVIRONMENT = process.env.CONTENTFUL_ENVIRONMENT || 'master';

const field = (id, name, type, extra = {}) => ({ id, name, type, ...extra });
const required = { required: true };
const linksToProjects = {
  items: {
    type: 'Link',
    linkType: 'Entry',
    validations: [{ linkContentType: ['siteProject'] }],
  },
};
const image = { linkType: 'Asset', required: true };
const key = field('key', 'Key', 'Symbol', {
  required: true,
  validations: [{ unique: true }],
});
const order = field('order', 'Order', 'Integer', required);

const contentTypes = [
  {
    id: 'siteProject',
    name: 'Site project',
    description: 'A project on the homepage. The key picks its icon.',
    displayField: 'name',
    fields: [
      key,
      field('name', 'Name', 'Symbol', required),
      field('shortName', 'Short name (used in skills)', 'Symbol'),
      field('company', 'Company', 'Symbol'),
      field('summary', 'Summary', 'Symbol', required),
      field('stack', 'Built with', 'Symbol'),
      field('featured', 'Large card', 'Boolean', required),
      field('linkText', 'Link text', 'Symbol'),
      field('linkUrl', 'Link URL', 'Symbol'),
      order,
    ],
  },
  {
    id: 'siteJob',
    name: 'Site job',
    description: 'A job in "Where I\'ve worked".',
    displayField: 'company',
    fields: [
      key,
      field('company', 'Company', 'Symbol', required),
      field('role', 'Role', 'Symbol', required),
      field('dates', 'Dates', 'Symbol', required),
      field('current', 'Current job', 'Boolean', required),
      field('summary', 'Summary', 'Text', required),
      field('projects', 'Projects', 'Array', linksToProjects),
      order,
    ],
  },
  {
    id: 'siteSkill',
    name: 'Site skill group',
    description: 'A tile in "What I work with".',
    displayField: 'title',
    fields: [
      key,
      field('title', 'Title', 'Symbol', required),
      field('summary', 'Summary', 'Symbol', required),
      field('tools', 'Tools', 'Array', {
        required: true,
        items: { type: 'Symbol' },
      }),
      field('projects', 'Used in (projects)', 'Array', linksToProjects),
      field('usedAt', 'Used at (text, **bold** allowed)', 'Symbol'),
      field('highlighted', 'Indigo tile', 'Boolean', required),
      order,
    ],
  },
  {
    id: 'homePage',
    name: 'Homepage',
    description: 'Text for the homepage. Keep one entry.',
    displayField: 'metaTitle',
    fields: [
      key,
      field('metaTitle', 'Browser title', 'Symbol', required),
      field('metaDescription', 'Search description', 'Symbol', required),
      field('heading', 'Main heading', 'Text', required),
      field('intro', 'Intro', 'Text', required),
      field('experienceHeading', 'Experience heading', 'Symbol', required),
      field('skillsHeading', 'Skills heading', 'Symbol', required),
      field('aboutHeading', 'About heading', 'Symbol', required),
      field('about', 'About (blank line between paragraphs)', 'Text', required),
      field('portrait', 'Portrait', 'Link', image),
      field('facts', 'Facts', 'Object', required),
      field('contactHeading', 'Contact heading', 'Symbol', required),
      field('contactText', 'Contact text', 'Symbol', required),
    ],
  },
  {
    id: 'caseStudy',
    name: 'Case study',
    description: 'A "how I built it" page. The key is its web address.',
    displayField: 'metaTitle',
    fields: [
      key,
      field('metaTitle', 'Browser title', 'Symbol', required),
      field('metaDescription', 'Search description', 'Symbol', required),
      field('project', 'Project', 'Link', {
        linkType: 'Entry',
        required: true,
        validations: [{ linkContentType: ['siteProject'] }],
      }),
      field('heading', 'Main heading', 'Symbol', required),
      field('intro', 'Intro', 'Text', required),
      field('productUrl', 'Product URL', 'Symbol', required),
      field('assessmentUrl', 'Assessment URL', 'Symbol', required),
      field('productImage', 'Product image', 'Link', image),
      field('facts', 'Facts', 'Object', required),
      field('loopHeading', 'Loop heading', 'Symbol', required),
      field('loopSteps', 'Loop steps', 'Object', required),
      field('problemHeading', 'Hard part heading', 'Symbol', required),
      field('problem', 'Hard part text', 'Text', required),
      field('trialHeading', 'Trial heading', 'Symbol', required),
      field('trial', 'Trial text', 'Text', required),
      field('trialImage', 'Trial image', 'Link', image),
      field('choicesHeading', 'Choices heading', 'Symbol', required),
      field('choices', 'Choices', 'Object', required),
      field('closingHeading', 'Closing heading', 'Symbol', required),
    ],
  },
];

const link = (linkType, id) => ({ sys: { type: 'Link', linkType, id } });
const entryId = (type, itemKey) => `${type}-${itemKey}`;
const projectLink = (itemKey) => link('Entry', entryId('siteProject', itemKey));
const assetId = (img) => `site-${img.file.replace(/\.\w+$/, '')}`;

const withLinks = (item) => {
  const fields = { ...item };
  if (item.projects) fields.projects = item.projects.map(projectLink);
  if (item.project) fields.project = projectLink(item.project);
  for (const name of ['portrait', 'productImage', 'trialImage']) {
    if (item[name]) fields[name] = link('Asset', assetId(item[name]));
  }
  return fields;
};

const list = (type, items, defaults) =>
  items.map((item, order) => ({
    type,
    fields: withLinks({ ...defaults, ...item, order: order + 1 }),
  }));

const entries = [
  ...list('siteProject', content.projects, { featured: false }),
  ...list('siteJob', content.jobs, { current: false }),
  ...list('siteSkill', content.skills, { highlighted: false }),
  { type: 'homePage', fields: withLinks(content.homePage) },
  { type: 'caseStudy', fields: withLinks(content.caseStudy) },
];
const images = [
  content.homePage.portrait,
  content.caseStudy.productImage,
  content.caseStudy.trialImage,
];

const localized = (fields) =>
  Object.fromEntries(
    Object.entries(fields).map(([id, value]) => [id, { [LOCALE]: value }]),
  );
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Runs three at a time, which stays under Contentful's rate limit.
async function eachOf(items, task) {
  const queue = [...items];
  const worker = async () => {
    while (queue.length) await task(queue.shift());
  };
  await Promise.all([worker(), worker(), worker()]);
}

const base = `https://api.contentful.com/spaces/${SPACE}/environments/${ENVIRONMENT}`;
const uploads = `https://upload.contentful.com/spaces/${SPACE}/uploads`;

async function request(method, url, { body, headers = {}, raw } = {}) {
  for (let attempt = 0; ; attempt++) {
    const response = await fetch(url, {
      method,
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        'Content-Type': raw
          ? 'application/octet-stream'
          : 'application/vnd.contentful.management.v1+json',
        ...headers,
      },
      body: raw || (body && JSON.stringify(body)),
    });
    if (response.status === 429 && attempt < 6) {
      await sleep(1000 * (attempt + 1));
      continue;
    }
    if (response.status === 404 && method === 'GET') return null;
    const text = await response.text();
    if (!response.ok) {
      throw new Error(`${method} ${url}: ${response.status} ${text}`);
    }
    return text ? JSON.parse(text) : {};
  }
}

const publish = (url, resource) =>
  request('PUT', `${url}/published`, {
    headers: { 'X-Contentful-Version': String(resource.sys.version) },
  });

// Creates and publishes one thing. If it exists it is left as it is, except
// that a draft this script never got to publish is finished and published.
// Things unpublished or archived in Contentful on purpose stay that way.
async function ensure(label, url, create, finish = (draft) => draft) {
  const existing = await request('GET', url);
  if (existing) {
    const { publishedVersion, publishedCounter, archivedVersion } =
      existing.sys;
    const neverPublished =
      !publishedVersion && !publishedCounter && !archivedVersion;
    console.log(`${neverPublished ? 'publish' : 'exists '}  ${label}`);
    if (neverPublished && !DRY_RUN) await publish(url, await finish(existing));
    return;
  }
  console.log(`create   ${label}`);
  if (!DRY_RUN) await publish(url, await create());
}

// Pass the existing draft to upload again after an import that stopped halfway.
async function createImage(img, url, draft) {
  const file = path.join(__dirname, '..', 'content', 'images', img.file);
  const upload = await request('POST', uploads, { raw: fs.readFileSync(file) });
  const asset = await request('PUT', url, {
    headers: draft && { 'X-Contentful-Version': String(draft.sys.version) },
    body: {
      fields: localized({
        title: img.title,
        description: img.alt,
        file: {
          contentType: img.type,
          fileName: img.file,
          uploadFrom: link('Upload', upload.sys.id),
        },
      }),
    },
  });
  await request('PUT', `${url}/files/${LOCALE}/process`, {
    headers: { 'X-Contentful-Version': String(asset.sys.version) },
  });
  for (let i = 0; i < 30; i++) {
    await sleep(1000);
    const current = await request('GET', url);
    if (current.fields.file[LOCALE].url) return current;
  }
  throw new Error(`Contentful did not finish processing ${img.file}`);
}

async function main() {
  if (!SPACE || !TOKEN) {
    throw new Error(
      'Add CONTENTFUL_SPACE_ID and CONTENTFUL_MANAGEMENT_TOKEN to .env.development',
    );
  }
  if (DRY_RUN) console.log('Dry run: nothing will be changed\n');

  await eachOf(contentTypes, ({ id, ...type }) => {
    const url = `${base}/content_types/${id}`;
    return ensure(`content type ${id}`, url, () =>
      request('PUT', url, { body: type }),
    );
  });
  await eachOf(images, (img) => {
    const url = `${base}/assets/${assetId(img)}`;
    return ensure(
      `image ${img.file}`,
      url,
      () => createImage(img, url),
      (draft) =>
        draft.fields.file?.[LOCALE]?.url ? draft : createImage(img, url, draft),
    );
  });
  const importEntry = ({ type, fields }) => {
    const url = `${base}/entries/${entryId(type, fields.key)}`;
    return ensure(`${type} ${fields.key}`, url, () =>
      request('PUT', url, {
        body: { fields: localized(fields) },
        headers: { 'X-Contentful-Content-Type': type },
      }),
    );
  };
  // Projects go first because the other entries link to them.
  const isProject = ({ type }) => type === 'siteProject';
  await eachOf(entries.filter(isProject), importEntry);
  await eachOf(
    entries.filter((entry) => !isProject(entry)),
    importEntry,
  );
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
