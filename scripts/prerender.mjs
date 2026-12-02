// Runs after `vite build` and `vite build --ssr`. Renders the page to static
// HTML inside dist/index.html, adds JSON-LD structured data, and writes
// dist/sitemap.xml. The browser then hydrates this markup, so the page looks
// and behaves the same, but crawlers and link previews see the full content.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

const SITE_URL = 'https://nus-lra.github.io/';
const root = fileURLToPath(new URL('..', import.meta.url));
const dist = `${root}dist/`;
const ssrDir = `${root}dist-ssr/`;

const { render, LAB_INFO, MEMBERS, RESEARCH } = await import(
  pathToFileURL(`${ssrDir}entry-server.js`).href
);

const absolute = (path) => new URL(path.replace(/^\.?\/+/, ''), SITE_URL).href;

const organization = {
  '@type': 'ResearchOrganization',
  '@id': `${SITE_URL}#organization`,
  name: LAB_INFO.name,
  alternateName: [LAB_INFO.abbreviation, `NUS ${LAB_INFO.abbreviation}`],
  url: SITE_URL,
  logo: absolute('logo.webp'),
  description: LAB_INFO.tagline,
  email: LAB_INFO.email,
  telephone: LAB_INFO.phone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: `13 Computing Drive, ${LAB_INFO.office}`,
    addressLocality: 'Singapore',
    postalCode: '117417',
    addressCountry: 'SG'
  },
  parentOrganization: {
    '@type': 'CollegeOrUniversity',
    name: `${LAB_INFO.department}, ${LAB_INFO.institution}`,
    url: 'https://www.comp.nus.edu.sg/'
  },
  knowsAbout: ['Machine Learning', 'Planning Under Uncertainty', 'Reasoning', 'Intelligent Agents'],
  member: MEMBERS.filter((m) => m.role !== 'alumni').map((m) => ({
    '@type': 'Person',
    name: m.name,
    jobTitle: m.title,
    ...(m.website || m.github
      ? { sameAs: [m.website, m.github && `https://github.com/${m.github}`].filter(Boolean) }
      : {})
  })),
  alumni: MEMBERS.filter((m) => m.role === 'alumni').map((m) => ({ '@type': 'Person', name: m.name }))
};

const articles = RESEARCH.map((r) => ({
  '@type': 'ScholarlyArticle',
  headline: r.title,
  abstract: r.abstract,
  ...(r.date ? { datePublished: r.date } : {}),
  ...(r.tags?.length ? { keywords: r.tags.join(', ') } : {}),
  ...(r.links?.length ? { url: r.links[0].url, sameAs: r.links.map((l) => l.url) } : {}),
  ...(r.media && 'image' in r.media ? { image: absolute(r.media.image) } : {}),
  publisher: { '@id': `${SITE_URL}#organization` }
}));

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    organization,
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}#website`,
      url: SITE_URL,
      name: `NUS ${LAB_INFO.name} (${LAB_INFO.abbreviation})`,
      publisher: { '@id': `${SITE_URL}#organization` },
      inLanguage: 'en'
    },
    ...articles
  ]
};

const jsonLd = JSON.stringify(structuredData).replace(/</g, '\\u003c');
const template = await readFile(`${dist}index.html`, 'utf8');
for (const marker of ['<!--app-html-->', '<!--structured-data-->']) {
  if (!template.includes(marker)) throw new Error(`dist/index.html is missing ${marker}`);
}
const html = template
  .replace('<!--structured-data-->', `<script type="application/ld+json">${jsonLd}</script>`)
  .replace('<!--app-html-->', render());
await writeFile(`${dist}index.html`, html);

const today = new Date().toISOString().slice(0, 10);
await writeFile(
  `${dist}sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`
);

await rm(ssrDir, { recursive: true, force: true });
console.log('Pre-rendered dist/index.html and wrote dist/sitemap.xml');
