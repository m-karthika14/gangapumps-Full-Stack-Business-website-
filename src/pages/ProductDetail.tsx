import { useParams, Link } from 'react-router-dom';
import { Phone, ChevronRight, CheckCircle2 } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useData } from '../context/DataContext';
import { BUSINESS, SITE_URL } from '../data/business';
import {
  CATEGORIES,
  findProduct,
  productsByCategory,
  categoryName,
} from '../data/catalog/grundfos';
import { CATEGORY_ICONS } from '../components/home/categoryIcons';
import CmModelTable from '../components/home/CmModelTable';
import NotFound from './NotFound';
import Seo, { breadcrumbSchema as crumbs, faqSchema } from '../components/Seo';
import { PROCESS_STEPS } from '../data/process';
import QuickQuote from '../components/QuickQuote';
import { GUIDES, POSTS } from '../data/guides';
import { COMPARISONS, HELP_GUIDES } from '../data/guides2';

/** Trim to a word boundary so meta descriptions stay within 160 characters. */
/** Build a 120-160 character meta description from whole sentences (never cut mid-sentence). */
const metaDescription = (lead: string, extras: string[], max = 160) => {
  let out = lead;
  for (const e of extras) if (`${out} ${e}`.length <= max) out = `${out} ${e}`;
  return out;
};

// Product pages come from the Grundfos catalogue in src/data/catalog/grundfos.ts.
// If the (optional) backend also has this product, its photo is shown.
const ProductDetail = () => {
  const { slug } = useParams();
  const { products: apiProducts } = useData();
  const product = findProduct(slug);

  if (!product) return <NotFound />;

  const apiImage = apiProducts.find((p) => p.slug === slug)?.image;
  // Local photo first (always available); the database link is only a fallback.
  const photo = product.image?.src || apiImage;
  const category = CATEGORIES.find((c) => c.id === product.category)!;
  const Icon = CATEGORY_ICONS[product.category];
  const related = productsByCategory(product.category).filter((p) => p.slug !== product.slug);
  const url = `${SITE_URL}/product/${product.slug}`;
  const name = `Grundfos ${product.shortName}`;
  const isBooster = product.category === 'pressure-boosting';
  const longTitle = `${name} in Bangalore | Ganga Pumps`;
  const title = longTitle.length <= 60 ? longTitle : `${name} | Ganga Pumps`;
  // Every guide that recommends this pump, for internal links
  const guides = [...COMPARISONS, ...HELP_GUIDES, ...GUIDES, ...POSTS].filter((g) => g.products?.includes(product.slug));
  const description = metaDescription(`${name}: ${product.tagline}.`, [
    'Authorised Grundfos distributor in Bengaluru.',
    'Same-day delivery in Bengaluru.',
    '2-year warranty.',
    'Call for our best price.',
  ]);
  const faqs = [
    {
      q: `Where can I buy the ${name} in Bangalore?`,
      a: `From ${BUSINESS.name}, an authorised Grundfos distributor on Magadi Road, Bengaluru. Call ${BUSINESS.phoneDisplay} or WhatsApp ${BUSINESS.whatsappDisplay} for our best price; we deliver anywhere in Karnataka.`,
    },
    {
      q: `What is the ${name} used for?`,
      a: `${product.summary.split('. ')[0].replace(/\.$/, '')}. Typical uses: ${product.bestFor.join(', ').toLowerCase()}.`,
    },
    isBooster
      ? {
          q: `Does Grundfos commission the ${name} free?`,
          a: `Yes. Grundfos commissions (sets the pressure on) every Grundfos pressure booster we supply free of charge, after your plumber installs it.`,
        }
      : {
          q: `Who installs the ${name}?`,
          a: `Your own plumber or electrician. We select and deliver the pump; warranty service is handled by Grundfos.`,
        },
    {
      q: `Is the ${name} genuine with a warranty?`,
      a: `Yes. We are listed on Grundfos India's DBS southern distributors page, and every ${name} we supply is genuine Grundfos stock with the manufacturer warranty.`,
    },
  ];
  const whatsappText = encodeURIComponent(`Hi Ganga Pumps, I'm interested in the Grundfos ${product.shortName}. Please share price and availability.`);

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    url,
    manufacturer: { '@type': 'Organization', name: 'Grundfos' },
    description: product.summary,
    category: categoryName(product.category),
    brand: { '@type': 'Brand', name: 'Grundfos' },
    ...(photo ? { image: photo.startsWith('http') ? photo : `${SITE_URL}${photo}` } : {}),
    ...(product.specs.length
      ? { additionalProperty: product.specs.map((s) => ({ '@type': 'PropertyValue', name: s.label, value: s.value })) }
      : {}),
  };

  const breadcrumbSchema = crumbs([
    { name: 'Products', path: '/products' },
    { name: category.name, path: `/products#${category.id}` },
    { name: product.name, path: `/product/${product.slug}` },
  ]);

  return (
    <div className="bg-white pt-28 pb-16">
      <Seo
        title={title}
        description={description}
        path={`/product/${product.slug}`}
        image={photo}
        type="product"
        schema={[productSchema, breadcrumbSchema, faqSchema(faqs)]}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="font-inter text-sm text-gray-500">
          <ol className="flex flex-wrap items-center gap-1">
            <li><Link to="/" className="hover:underline">Home</Link></li>
            <li aria-hidden="true"><ChevronRight size={14} /></li>
            <li><Link to="/products" className="hover:underline">Products</Link></li>
            <li aria-hidden="true"><ChevronRight size={14} /></li>
            <li><Link to={`/products#${category.id}`} className="hover:underline">{category.name}</Link></li>
            <li aria-hidden="true"><ChevronRight size={14} /></li>
            <li aria-current="page" className="text-dark">{product.shortName}</li>
          </ol>
        </nav>

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <p className="font-inter text-accent font-semibold">{category.name}</p>
            <h1 className="font-playfair text-3xl sm:text-4xl font-bold text-dark mt-1">{product.name}</h1>
            <p className="speakable font-inter text-lg text-gray-700 mt-4 leading-relaxed">{product.summary}</p>

            <aside aria-label="Where to buy" className="speakable mt-6 rounded-2xl border-l-4 border-accent bg-cream/70 px-5 py-4 font-inter">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">Where to buy in Bangalore</p>
              <p className="mt-1 text-dark font-semibold leading-snug">
                Buy the {name} from {BUSINESS.name}, an authorised Grundfos distributor on Magadi Road, Bengaluru.
                Same-day delivery in Bengaluru, delivery across Karnataka and a 2-year warranty. Call {BUSINESS.phoneDisplay} or WhatsApp{' '}
                {BUSINESS.whatsappDisplay}.
              </p>
            </aside>

            <h2 className="font-playfair text-2xl font-bold text-dark mt-10">Is the {name} right for you?</h2>
            <p className="font-inter text-gray-700 mt-3 leading-relaxed">
              The {name} belongs to Grundfos&apos;s {category.name.toLowerCase()} range: {category.purpose.charAt(0).toLowerCase() + category.purpose.slice(1)}{' '}
              It is a good fit for {product.bestFor.join(', ').toLowerCase()}. Not sure? Send us your floors, bathrooms,
              pipe size and fittings and we confirm the right model before you buy.
            </p>

            <h2 className="font-playfair text-2xl font-bold text-dark mt-10">Where is it used?</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {product.bestFor.map((b) => (
                <li key={b} className="font-inter bg-primary/10 text-primary rounded-full px-3 py-1">{b}</li>
              ))}
            </ul>

            <h2 className="font-playfair text-2xl font-bold text-dark mt-10">Key features</h2>
            <ul className="mt-3 space-y-2">
              {product.features.map((f) => (
                <li key={f} className="flex gap-2 font-inter text-gray-800">
                  <CheckCircle2 size={20} className="text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>

            <h2 className="font-playfair text-2xl font-bold text-dark mt-10">Specifications</h2>
            {product.specs.length > 0 ? (
              <table className="mt-3 w-full font-inter text-sm border border-gray-200 rounded-lg overflow-hidden">
                <tbody>
                  {product.specs.map((s, i) => (
                    <tr key={s.label} className={i % 2 ? 'bg-cream/40' : 'bg-white'}>
                      <th scope="row" className="text-left font-medium text-gray-600 px-4 py-2.5 w-1/2">{s.label}</th>
                      <td className="px-4 py-2.5 text-dark font-semibold">{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : null}
            {product.specsPending && (
              <p className="font-inter text-gray-600 mt-3">
                Full specifications and model options on request. Call us and we will share the datasheet for the
                model that suits your building.
              </p>
            )}
          </div>

          <aside className="lg:col-span-2">
            <div className="rounded-2xl border border-gray-200 shadow-lg p-6 sticky top-28">
              {photo ? (
                <img
                  src={photo}
                  alt={product.name}
                  width={product.image?.width}
                  height={product.image?.height}
                  className="w-full h-56 object-contain mb-4"
                  loading="eager"
                />
              ) : (
                <div className="flex items-center justify-center h-40 rounded-xl bg-dark mb-4" aria-hidden="true">
                  <Icon size={64} className="text-accent" />
                </div>
              )}
              <p className="font-inter text-dark text-lg font-semibold">Call for our best price</p>
              <p className="font-inter text-sm text-gray-600 mt-1">Distributor pricing from an authorised Grundfos distributor.</p>
              <ul className="font-inter text-sm text-gray-700 mt-4 space-y-1.5">
                <li>Genuine Grundfos pump with a 2-year warranty</li>
                <li>Same-day delivery in Bengaluru; delivery anywhere in Karnataka (charges apply)</li>
                <li>We reply within 1 hour during opening hours</li>
                {product.category === 'pressure-boosting' && <li>Free pressure setting by Grundfos</li>}
              </ul>
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={`tel:${BUSINESS.phone.replace(/-/g, '')}`}
                  className="inline-flex justify-center items-center gap-2 bg-primary text-white font-inter font-semibold px-5 py-3 rounded-lg hover:bg-dark"
                >
                  <Phone size={18} aria-hidden="true" /> Call {BUSINESS.phoneDisplay}
                </a>
                <a
                  href={`https://wa.me/${BUSINESS.whatsapp}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex justify-center items-center gap-2 bg-[#25D366] text-white font-inter font-semibold px-5 py-3 rounded-lg hover:bg-[#1DA851]"
                >
                  <FaWhatsapp size={18} aria-hidden="true" /> Ask on WhatsApp
                </a>
                <Link
                  to="/pump-selection"
                  className="inline-flex justify-center items-center border-2 border-dark text-dark font-inter font-semibold px-5 py-3 rounded-lg hover:bg-dark hover:text-white"
                >
                  Not sure? Pump selection
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <QuickQuote product={name} />
      </div>

      {product.models && <div className="mt-16"><CmModelTable detailed /></div>}

      <section aria-labelledby="buy-heading" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 font-inter">
        <h2 id="buy-heading" className="font-playfair text-2xl font-bold text-dark">How do I buy the {name}?</h2>
        <ol className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-5">
          {PROCESS_STEPS.map((s, i) => (
            <li key={s.title} className="rounded-xl border border-gray-200 p-4">
              <span className="text-accent font-bold">Step {i + 1}</span>
              <h3 className="font-semibold text-dark mt-1">{s.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="faq-heading" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 font-inter">
        <h2 id="faq-heading" className="font-playfair text-2xl font-bold text-dark">{name}: frequently asked questions</h2>
        <div className="mt-4 space-y-5">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3 className="font-semibold text-lg text-dark">{f.q}</h3>
              <p className="text-gray-700 mt-1 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {guides.length > 0 && (
        <section aria-labelledby="guides-heading" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 font-inter">
          <h2 id="guides-heading" className="font-playfair text-2xl font-bold text-dark">Guides that mention the {name}</h2>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {guides.slice(0, 6).map((g) => (
              <li key={g.path}>
                <Link to={g.path} className="block rounded-lg border-l-4 border-accent bg-cream/60 p-4 hover:bg-cream text-dark font-semibold">
                  {g.h1}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <h2 id="related-heading" className="font-playfair text-2xl font-bold text-dark">
            Other {category.name.toLowerCase()} products
          </h2>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  to={`/product/${r.slug}`}
                  className="block rounded-lg border border-gray-200 p-4 hover:border-primary hover:shadow-sm"
                >
                  <span className="font-inter font-semibold text-dark">Grundfos {r.shortName}</span>
                  <span className="block font-inter text-sm text-gray-600 mt-1">{r.tagline}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;
