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

const { render, GRUNDFOS_PRODUCTS, GUIDES, POSTS } = await import(pathToFileURL(path.join(ROOT, 'dist-ssr', 'entry-server.js')).href);
const template = await fs.readFile(path.join(DIST, 'index.html'), 'utf8');

const appSrc = await fs.readFile(path.join(ROOT, 'src', 'App.tsx'), 'utf8');
const staticRoutes = [...appSrc.matchAll(/<Route\s+path="([^"]+)"/g)]
  .map((m) => m[1])
  .filter((r) => r !== '*' && !r.includes(':'));
const routes = [
  ...staticRoutes,
  ...[...GUIDES, ...POSTS].map((g) => g.path),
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

await fs.rm(path.join(ROOT, 'dist-ssr'), { recursive: true, force: true });
console.log(`prerendered ${routes.length} pages + 404.html; sitemap has ${routes.length - NO_SITEMAP.size} URLs`);
