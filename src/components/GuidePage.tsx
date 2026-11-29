import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import Seo, { breadcrumbSchema, faqSchema, BUSINESS_REF } from './Seo';
import ContactBand from './home/ContactBand';
import QuickQuote from './QuickQuote';
import { ProductCard } from './home/ProductRange';
import { BUSINESS, SITE_URL, localBusinessSchema } from '../data/business';
import { PROCESS_STEPS, howToBuySchema } from '../data/process';
import { findProduct, type CatalogProduct } from '../data/catalog/grundfos';
import type { Guide } from '../data/guides';

/** Shared layout for guide, hub and blog pages: answer-first intro, question headings, FAQ and schema. */
const GuidePage = ({ guide: g }: { guide: Guide }) => {
  const url = `${SITE_URL}${g.path}`;
  const products = (g.products ?? []).map((s) => findProduct(s)).filter(Boolean) as CatalogProduct[];
  const isArticle = !!g.article;
  const crumbs =
    isArticle || g.hub
      ? [{ name: 'Pump guides', path: '/blogs' }, { name: g.breadcrumb, path: g.path }]
      : [{ name: g.breadcrumb, path: g.path }];

  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': isArticle ? 'BlogPosting' : 'WebPage',
    '@id': `${url}#page`,
    url,
    name: g.title,
    headline: g.h1,
    description: g.description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: BUSINESS_REF,
    ...(isArticle
      ? {
          datePublished: g.article!.published,
          dateModified: g.article!.modified,
          author: { '@type': 'Organization', name: BUSINESS.name, url: `${SITE_URL}/about` },
          publisher: BUSINESS_REF,
          mainEntityOfPage: url,
          image: `${SITE_URL}${g.image ?? '/new.avif'}`,
        }
      : { dateModified: g.updated }),
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.speakable'] },
  };

  const schema: object[] = [pageSchema, breadcrumbSchema(crumbs), faqSchema(g.faqs)];
  if (g.howTo) schema.push(howToBuySchema(SITE_URL));
  if (g.localBusiness) schema.push(localBusinessSchema());

  const dateText = isArticle ? g.article!.modified : g.updated;
  const dateLabel = new Date(dateText + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="bg-white pt-32">
      <Seo title={g.title} description={g.description} path={g.path} image={g.image} type={isArticle ? 'article' : 'website'} schema={schema} />

      <article className="max-w-5xl mx-auto px-4 sm:px-6 pb-14 font-inter text-dark">
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-4">
          <Link to="/" className="hover:underline">Home</Link>
          {crumbs.map((c, i) => (
            <span key={c.path}>
              {' '}<span aria-hidden="true">›</span>{' '}
              {i === crumbs.length - 1 ? c.name : <Link to={c.path} className="hover:underline">{c.name}</Link>}
            </span>
          ))}
        </nav>

        {g.kicker && <p className="text-accent font-semibold">{g.kicker}</p>}
        <h1 className="font-playfair text-3xl sm:text-4xl font-bold leading-tight">{g.h1}</h1>
        <p className="text-sm text-gray-500 mt-3">
          By {BUSINESS.name}, authorised Grundfos distributor since {BUSINESS.foundingYear} ·{' '}
          {isArticle ? 'Updated' : 'Last updated'} <time dateTime={dateText}>{dateLabel}</time>
        </p>
        {g.quickAnswer && (
          <aside aria-label="Quick answer" className="speakable mt-6 rounded-2xl border-l-4 border-accent bg-cream/70 px-5 py-4">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">Quick answer</p>
            <p className="mt-1 text-lg font-semibold text-dark leading-snug">{g.quickAnswer}</p>
          </aside>
        )}
        <div className="speakable mt-5 space-y-3 text-lg text-gray-800 leading-relaxed">
          {g.intro.map((t) => (
            <p key={t.slice(0, 40)}>{t}</p>
          ))}
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <a
            href={`tel:${BUSINESS.phone.replace(/-/g, '')}`}
            className="inline-flex justify-center items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-lg hover:bg-dark"
          >
            <Phone size={20} aria-hidden="true" /> Call {BUSINESS.phoneDisplay}
          </a>
          <a
            href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hi Ganga Pumps, I read "${g.h1}" and need help choosing a pump.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex justify-center items-center gap-2 bg-[#25D366] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#1DA851]"
          >
            <FaWhatsapp size={20} aria-hidden="true" /> WhatsApp us
          </a>
          <Link to="/pump-selection" className="inline-flex justify-center items-center border-2 border-dark font-semibold px-6 py-3 rounded-lg hover:bg-gray-50">
            Pump selection form
          </Link>
        </div>

        <QuickQuote className="mt-8" />

        {g.sections.map((s) => (
          <section key={s.q} className="mt-12" aria-labelledby={slug(s.q)}>
            <h2 id={slug(s.q)} className="font-playfair text-2xl font-bold">{s.q}</h2>
            <p className="mt-3 text-gray-800 leading-relaxed">{s.a}</p>
            {s.more?.map((t) => (
              <p key={t.slice(0, 40)} className="mt-3 text-gray-700 leading-relaxed">{t}</p>
            ))}
            {s.points && (
              <ul className="mt-4 space-y-2 list-disc pl-6 text-gray-700">
                {s.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            )}
            {s.table && (
              <div className="mt-5 overflow-x-auto">
                <table className="min-w-full text-sm border border-gray-200">
                  {s.table.caption && <caption className="text-left text-gray-500 mb-2">{s.table.caption}</caption>}
                  <thead className="bg-dark text-white">
                    <tr>
                      {s.table.head.map((h) => (
                        <th key={h} scope="col" className="text-left px-3 py-2 font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.table.rows.map((r, i) => (
                      <tr key={r.join('|')} className={i % 2 ? 'bg-gray-50' : ''}>
                        {r.map((c, j) => (
                          <td key={j} className="px-3 py-2 border-t border-gray-200">{c}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {s.links && (
              <p className="mt-4 text-sm">
                {s.links.map((l, i) => (
                  <span key={l.to}>
                    {i > 0 && ' · '}
                    <Link to={l.to} className="text-primary font-semibold underline">{l.label}</Link>
                  </span>
                ))}
              </p>
            )}
          </section>
        ))}

        {g.verdict && (
          <section aria-labelledby="guide-verdict" className="mt-12 rounded-2xl bg-dark text-white p-6">
            <h2 id="guide-verdict" className="font-playfair text-2xl font-bold text-accent">Our verdict</h2>
            <p className="speakable mt-3 text-lg leading-relaxed">{g.verdict}</p>
          </section>
        )}

        {products.length > 0 && (
          <section className="mt-12" aria-labelledby="guide-products">
            <h2 id="guide-products" className="font-playfair text-2xl font-bold">{g.productsHeading ?? 'Which Grundfos pumps do we recommend?'}</h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => (
                <ProductCard key={p.slug} p={p} />
              ))}
            </div>
          </section>
        )}

        {g.howTo && (
          <section className="mt-12" aria-labelledby="guide-process">
            <h2 id="guide-process" className="font-playfair text-2xl font-bold">How do I buy a Grundfos pump from Ganga?</h2>
            <ol className="mt-4 space-y-3">
              {PROCESS_STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="shrink-0 w-8 h-8 rounded-full bg-accent text-dark font-bold flex items-center justify-center" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3 className="font-semibold">{s.title}</h3>
                    <p className="text-gray-700 text-sm">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className="mt-12" aria-labelledby="guide-faq">
          <h2 id="guide-faq" className="font-playfair text-2xl font-bold">Frequently asked questions</h2>
          <div className="mt-4 space-y-5">
            {g.faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-semibold text-lg">{f.q}</h3>
                <p className="text-gray-700 mt-1 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {g.related.length > 0 && (
          <nav aria-label="Related pages" className="mt-12 rounded-xl bg-gray-50 p-5">
            <h2 className="font-semibold">Related guides</h2>
            <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {g.related.map((r) => (
                <li key={r.to}>
                  <Link to={r.to} className="text-primary underline">{r.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </article>

      <ContactBand />
    </div>
  );
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default GuidePage;
