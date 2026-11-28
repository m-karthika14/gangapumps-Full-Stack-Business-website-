import { Helmet } from 'react-helmet-async';
import { SITE_URL, BUSINESS } from '../data/business';

const DEFAULT_IMAGE = `${SITE_URL}/new.avif`;

interface SeoProps {
  /** ≤ 60 characters */
  title: string;
  /** 120–160 characters */
  description: string;
  /** Path starting with "/", used for the canonical and og:url */
  path: string;
  /** Absolute URL or a path in /public */
  image?: string;
  type?: 'website' | 'article' | 'product';
  noindex?: boolean;
  /** One or more JSON-LD objects */
  schema?: object | object[];
}

/** Every page's head tags in one place: title, description, canonical, Open Graph, Twitter and JSON-LD. */
const Seo = ({ title, description, path, image, type = 'website', noindex, schema }: SeoProps) => {
  const url = `${SITE_URL}${path === '/' ? '/' : path}`;
  const img = image ? (image.startsWith('http') ? image : `${SITE_URL}${image}`) : DEFAULT_IMAGE;
  const schemas = schema ? (Array.isArray(schema) ? schema : [schema]) : [];
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex ? <meta name="robots" content="noindex, follow" /> : <link rel="canonical" href={url} />}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={BUSINESS.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(s)}
        </script>
      ))}
    </Helmet>
  );
};

export default Seo;

/** BreadcrumbList for a page. Pass the crumbs after "Home". */
export const breadcrumbSchema = (crumbs: Array<{ name: string; path: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...crumbs].map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: `${SITE_URL}${c.path === '/' ? '/' : c.path}`,
  })),
});

export const faqSchema = (faqs: Array<{ q: string; a: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

/** Reference to the single business entity declared in localBusinessSchema(). */
export const BUSINESS_REF = { '@id': `${SITE_URL}/#business` };
