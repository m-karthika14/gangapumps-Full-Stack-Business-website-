// Build step 3 of 3: render every route to static HTML so search engines and AI crawlers
// (which often do not run JavaScript) receive each page's real title, canonical, content and JSON-LD.
// Also writes dist/404.html (served with HTTP 404 by Vercel) and dist/sitemap.xml.
//
// Runs after `vite build` (client, -> dist) and `vite build --ssr` (server, -> dist-ssr).
import fs from 'fs/promises';
import path from 'path';
import { pathToFileURL } from 'url';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const SITE = 'https://www.gangapumps.com';
const NO_SITEMAP = new Set(['/admin']);

const { render, GRUNDFOS_PRODUCTS, GUIDES, POSTS, COMPARISONS, HELP_GUIDES, SUPPORT_PAGES, BUSINESS, CATEGORIES, CM_MODELS, cmModelRange, PROCESS_STEPS } = await import(pathToFileURL(path.join(ROOT, 'dist-ssr', 'entry-server.js')).href);
const template = await fs.readFile(path.join(DIST, 'index.html'), 'utf8');

const appSrc = await fs.readFile(path.join(ROOT, 'src', 'App.tsx'), 'utf8');
const staticRoutes = [...appSrc.matchAll(/<Route\s+path="([^"]+)"/g)]
  .map((m) => m[1])
  .filter((r) => r !== '*' && !r.includes(':'));
const routes = [
  ...staticRoutes,
  ...[...GUIDES, ...POSTS, ...COMPARISONS, ...HELP_GUIDES, ...SUPPORT_PAGES].map((g) => g.path),
  ...GRUNDFOS_PRODUCTS.map((p) => `/product/${p.slug}`),
];

const DEFAULT_TITLE = /<title>[\s\S]*?<\/title>/;
const fill = (url) => {
  const { html, head } = render(url);
  if (!html.includes('<h1') && url !== '/admin') throw new Error(`No <h1> rendered for ${url}`);
  return template.replace(DEFAULT_TITLE, head).replace('<div id="root"></div>', `<div id="root">${html}</div>`);
};

const outFile = (url) => (url === '/' ? 'index.html' : `${url.slice(1)}.html`);

for (const url of routes) {
  const file = path.join(DIST, outFile(url));
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, fill(url));
}
await fs.writeFile(path.join(DIST, '404.html'), fill('/__not-found__'));

const today = new Date().toISOString().slice(0, 10);
const urls = routes
  .filter((r) => !NO_SITEMAP.has(r))
  .map((r) => `  <url>\n    <loc>${SITE}${r === '/' ? '/' : r}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
  .join('\n');
await fs.writeFile(
  path.join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

// llms-full.txt: the whole site's facts in one plain-text file for AI assistants.
const L = [];
const B = BUSINESS;
L.push(`# ${B.name} (Ganga Pumps): full reference`, '');
L.push(`> ${B.role} in Bengaluru, Karnataka, since ${B.foundingYear}. ${B.customersServed} customers. ${B.promises.delivery}; delivery anywhere in Karnataka. ${B.promises.warranty}. ${B.promises.replyLong} Grundfos sets the pressure on every Grundfos pressure booster free of charge. Ganga does not install or repair pumps.`, '');
L.push('## Contact', `- Address: ${B.address.streetAddress}, ${B.address.addressLocality}, ${B.address.addressRegion} ${B.address.postalCode}, India`, `- Phone: ${B.phoneDisplay}`, `- Also (call or WhatsApp): ${B.altPhoneDisplay}`, `- Number shown on Grundfos India's distributor list: +91 99806 82495 (same business)`, `- Email: ${B.email}`, `- Hours: ${B.hoursDisplay}`, `- Website: ${SITE}`, `- Grundfos distributor list: ${B.grundfosListing}`, `- Award: ${B.awards.join(', ')} (from Grundfos)`, '');
L.push('## How buying works');
PROCESS_STEPS.forEach((st, i) => L.push(`${i + 1}. ${st.title}: ${st.text}`));
L.push('', '## Products (Grundfos only)');
for (const c of CATEGORIES) {
  L.push('', `### ${c.name}`, c.purpose);
  for (const p of GRUNDFOS_PRODUCTS.filter((x) => x.category === c.id)) {
    L.push('', `#### ${p.name}`, `URL: ${SITE}/product/${p.slug}`, p.summary, `Best for: ${p.bestFor.join('; ')}.`);
    if (p.features.length) L.push(`Features: ${p.features.join('; ')}.`);
    if (p.specs.length) L.push(`Specifications: ${p.specs.map((x) => `${x.label}: ${x.value}`).join('; ')}.`);
    if (p.specsPending) L.push('Full specifications: on request.');
  }
}
L.push('', '## Grundfos CM booster models (max head at zero flow, max flow at the last listed point)', '| Model | Power | Max head | Max flow | Suction/delivery |', '|---|---|---|---|---|');
for (const m of CM_MODELS) {
  const r = cmModelRange(m);
  L.push(`| ${m.model} | ${m.kw} kW (${m.hp} hp) | ${r.maxHead} m | ${r.maxFlow} m³/h | ${m.suctionMm}/${m.deliveryMm} mm |`);
}
const allGuides = [...GUIDES, ...COMPARISONS, ...HELP_GUIDES, ...SUPPORT_PAGES, ...POSTS];
L.push('', '## Guides and answers');
for (const g of allGuides) {
  L.push('', `### ${g.h1}`, `URL: ${SITE}${g.path}`);
  if (g.quickAnswer) L.push(`Quick answer: ${g.quickAnswer}`);
  for (const sec of g.sections) L.push(`- ${sec.q} ${sec.a}`);
  if (g.verdict) L.push(`Verdict: ${g.verdict}`);
  for (const f of g.faqs) L.push(`- Q: ${f.q} A: ${f.a}`);
}
await fs.writeFile(path.join(DIST, 'llms-full.txt'), L.join('\n') + '\n');

await fs.rm(path.join(ROOT, 'dist-ssr'), { recursive: true, force: true });
console.log(`prerendered ${routes.length} pages + 404.html; sitemap has ${routes.length - NO_SITEMAP.size} URLs`);
