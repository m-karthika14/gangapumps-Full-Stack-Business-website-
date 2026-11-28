import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { CATEGORY_ICONS } from './categoryIcons';
import {
  CATEGORIES,
  GRUNDFOS_PRODUCTS,
  productsByCategory,
  type CategoryId,
  type CatalogProduct,
} from '../../data/catalog/grundfos';


export const ProductCard = ({ p }: { p: CatalogProduct }) => {
  const Icon = CATEGORY_ICONS[p.category];
  // Prefer head / flow / power on cards; otherwise only short values that fit the boxes
  const headline = p.specs.filter((s) => /head|flow|power/i.test(s.label));
  const keySpecs = (headline.length ? headline : p.specs.filter((s) => s.value.length <= 18)).slice(0, 3);
  return (
    <article className="flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
      {p.image && (
        <img
          src={p.image.src}
          width={p.image.width}
          height={p.image.height}
          alt={p.name}
          loading="lazy"
          className="w-full h-40 object-contain mb-4"
        />
      )}
      <div className="flex items-start gap-3">
        <span className="rounded-lg bg-dark text-accent p-2 shrink-0" aria-hidden="true">
          <Icon size={22} />
        </span>
        <div>
          <h3 className="font-inter font-bold text-dark text-lg leading-snug">
            <Link to={`/product/${p.slug}`} className="hover:text-primary">
              Grundfos {p.shortName}
            </Link>
          </h3>
          <p className="font-inter text-sm text-gray-600 mt-1">{p.tagline}</p>
        </div>
      </div>

      {keySpecs.length > 0 ? (
        <dl className="mt-4 grid grid-cols-3 gap-2">
          {keySpecs.map((s) => (
            <div key={s.label} className="rounded-md bg-cream/70 px-2 py-1.5">
              <dt className="text-[11px] uppercase tracking-wide text-gray-500 font-inter">{s.label.replace(/ \(.*\)$/, '')}</dt>
              <dd className="text-sm font-semibold text-dark font-inter">{s.value}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="mt-4 text-sm text-gray-500 font-inter">Specifications on request.</p>
      )}

      <div className="mt-4">
        <p className="text-xs font-semibold text-gray-500 font-inter uppercase tracking-wide">Used for</p>
        <ul className="mt-1 flex flex-wrap gap-1.5">
          {p.bestFor.slice(0, 4).map((b) => (
            <li key={b} className="text-xs font-inter bg-primary/10 text-primary rounded-full px-2 py-0.5">
              {b}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto pt-4 flex items-center justify-between">
        <span className="font-inter text-sm text-gray-500">Price on call</span>
        <Link
          to={`/product/${p.slug}`}
          className="inline-flex items-center gap-1 text-primary font-inter font-semibold text-sm hover:underline"
          aria-label={`Details for Grundfos ${p.shortName}`}
        >
          Details <ChevronRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
};

interface Props {
  /** Heading level text; the Products page passes its own */
  heading?: string;
  intro?: string;
}

// The complete Grundfos domestic range, grouped like the Grundfos catalogue.
const ProductRange = ({
  heading = 'The complete Grundfos domestic range',
  intro = `All ${GRUNDFOS_PRODUCTS.length} products in the Grundfos Domestic Building Service catalogue, grouped by what they do.`,
}: Props) => {
  const [active, setActive] = useState<CategoryId | 'all'>('all');
  const visible = active === 'all' ? CATEGORIES : CATEGORIES.filter((c) => c.id === active);

  return (
    <section aria-labelledby="range-heading" className="bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="range-heading" className="font-playfair text-3xl sm:text-4xl font-bold text-dark">
          {heading}
        </h2>
        <p className="font-inter text-gray-700 mt-3 max-w-3xl">{intro}</p>

        <div role="group" aria-label="Filter by category" className="mt-8 flex flex-wrap gap-2">
          {[{ id: 'all' as const, name: 'All products' }, ...CATEGORIES].map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActive(c.id)}
              aria-pressed={active === c.id}
              className={`rounded-full px-4 py-2 font-inter text-sm font-medium border transition-colors ${
                active === c.id ? 'bg-dark text-white border-dark' : 'bg-white text-dark border-gray-300 hover:border-dark'
              }`}
            >
              {c.name}
              {c.id !== 'all' && <span className="ml-1 opacity-70">({productsByCategory(c.id).length})</span>}
            </button>
          ))}
        </div>

        {visible.map((c) => {
          const Icon = CATEGORY_ICONS[c.id];
          return (
            <div key={c.id} id={c.id} className="mt-12 scroll-mt-28">
              <div className="flex items-center gap-3">
                <Icon size={28} className="text-accent" aria-hidden="true" />
                <h3 className="font-playfair text-2xl font-bold text-dark">{c.name}</h3>
              </div>
              <p className="font-inter text-gray-600 mt-1">{c.purpose}</p>
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {productsByCategory(c.id).map((p) => (
                  <ProductCard key={p.slug} p={p} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ProductRange;
