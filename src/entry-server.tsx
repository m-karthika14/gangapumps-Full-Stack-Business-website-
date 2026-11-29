// Build-time renderer used by scripts/prerender.js. Produces the full HTML and head tags for one URL.
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import App from './App';

export { GRUNDFOS_PRODUCTS } from './data/catalog/grundfos';
export { GUIDES, POSTS } from './data/guides';
export { COMPARISONS, HELP_GUIDES, SUPPORT_PAGES } from './data/guides2';
export { BUSINESS, SITE_URL } from './data/business';
export { CATEGORIES, CM_MODELS, cmModelRange } from './data/catalog/grundfos';
export { PROCESS_STEPS } from './data/process';

export function render(url: string) {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HelmetProvider>,
  );
  const h = helmetContext.helmet!;
  const head = [h.title, h.meta, h.link, h.script].map((x) => x.toString()).join('\n');
  return { html, head };
}
