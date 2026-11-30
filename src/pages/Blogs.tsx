import { Link } from 'react-router-dom';
import Seo, { breadcrumbSchema, faqSchema } from '../components/Seo';
import FaqList from '../components/FaqList';
import ContactBand from '../components/home/ContactBand';
import { POSTS, type Guide } from '../data/guides';
import { COMPARISONS, HELP_GUIDES, SUPPORT_PAGES } from '../data/guides2';
import { SITE_URL, webPageSchema } from '../data/business';

const blogSchema = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  '@id': `${SITE_URL}/blogs#blog`,
  name: 'Ganga Pumps blog: Grundfos pump guides',
  url: `${SITE_URL}/blogs`,
  publisher: { '@id': `${SITE_URL}/#business` },
  hasPart: [...COMPARISONS, ...HELP_GUIDES, ...SUPPORT_PAGES].map((g) => ({ '@type': 'WebPage', name: g.h1, url: `${SITE_URL}${g.path}` })),
  blogPost: POSTS.map((p) => ({
    '@type': 'BlogPosting',
    headline: p.h1,
    url: `${SITE_URL}${p.path}`,
    datePublished: p.article!.published,
    dateModified: p.article!.modified,
  })),
};

const BLOG_FAQS = [
  { q: 'Who writes these guides?', a: 'The team at Ganga Electrical & Hardwares, an authorised Grundfos distributor in Bengaluru since 2006, based on the questions customers ask on pump-selection calls.' },
  { q: 'Can you help me choose a pump after reading?', a: 'Yes. Call +91 98455 53322 or WhatsApp +91 99860 82495, or send the pump selection form, and we recommend the right Grundfos model with our best price.' },
];

const GROUPS: Array<{ id: string; title: string; intro: string; items: Guide[] }> = [
  { id: 'compare', title: 'Compare Grundfos models', intro: 'Side-by-side tables and a clear verdict.', items: COMPARISONS },
  { id: 'help', title: 'Solve a pump problem', intro: 'Find your problem, see the cause and the right pump.', items: HELP_GUIDES },
  { id: 'buying-help', title: 'Buying, delivery and warranty', intro: 'How buying from an authorised distributor works.', items: SUPPORT_PAGES },
];

const Blogs = () => (
  <div className="bg-white pt-32">
    <Seo
      title="Pump Guides & Blog | Ganga Electrical & Hardwares"
      description="Practical guides from an authorised Grundfos distributor: sizing pressure pumps, fixing low water pressure, comparing SCALA2, CM and UPA, and installation tips."
      path="/blogs"
      schema={[
        webPageSchema('CollectionPage', '/blogs', 'Pump guides', 'Guides on sizing and choosing Grundfos pumps.'),
        blogSchema,
        breadcrumbSchema([{ name: 'Blog', path: '/blogs' }]),
        faqSchema(BLOG_FAQS),
      ]}
    />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 font-inter text-dark">
      <h1 className="font-playfair text-3xl sm:text-4xl font-bold">Pump guides from an authorised Grundfos distributor</h1>
      <p className="speakable mt-4 text-lg text-gray-700 max-w-3xl">
        Straight answers to the questions our customers ask most: how to size a pressure pump, how to fix low water
        pressure, which Grundfos booster suits a home, and what your plumber needs for installation.
      </p>
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {POSTS.map((p) => (
          <article key={p.path} className="rounded-xl border border-gray-200 p-6 flex flex-col">
            <h2 className="text-xl font-semibold leading-snug">
              <Link to={p.path} className="hover:underline">{p.h1}</Link>
            </h2>
            <p className="text-sm text-gray-700 mt-3 flex-grow">{p.description}</p>
            <p className="text-xs text-gray-500 mt-4">
              Updated <time dateTime={p.article!.modified}>{p.article!.modified}</time>
            </p>
            <Link to={p.path} className="text-primary font-semibold mt-2" aria-label={`Read: ${p.h1}`}>
              Read the guide →
            </Link>
          </article>
        ))}
      </div>
      {GROUPS.map((g) => (
        <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="mt-14">
          <h2 id={`${g.id}-h`} className="font-playfair text-2xl sm:text-3xl font-bold">{g.title}</h2>
          <p className="mt-1 text-gray-600">{g.intro}</p>
          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {g.items.map((p) => (
              <li key={p.path}>
                <Link to={p.path} className="block h-full rounded-xl border-l-4 border-accent bg-cream/60 p-4 hover:bg-cream">
                  <span className="font-semibold text-dark">{p.h1}</span>
                  {p.quickAnswer && <span className="mt-1 block text-sm text-gray-600">{p.quickAnswer}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <FaqList faqs={BLOG_FAQS} className="mt-14" />
    </div>
    <ContactBand />
  </div>
);

export default Blogs;
