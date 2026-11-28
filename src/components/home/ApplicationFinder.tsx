import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { APPLICATION_GUIDE, findProduct } from '../../data/catalog/grundfos';

// "Which pump do I need?": maps everyday problems to the Grundfos products that solve them.
const ApplicationFinder = () => (
  <section aria-labelledby="finder-heading" className="bg-cream py-16 sm:py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 id="finder-heading" className="font-playfair text-3xl sm:text-4xl font-bold text-dark">
        Which Grundfos pump do I need?
      </h2>
      <p className="font-inter text-gray-700 mt-3 max-w-3xl">
        Start from your problem. Each answer lists the Grundfos pumps that fit; we confirm the exact model once we
        know your floors, bathrooms, pipe size and bath fittings.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {APPLICATION_GUIDE.map(({ need, slugs }) => (
          <div key={need} className="rounded-xl bg-white border border-gray-200 p-5 shadow-sm">
            <h3 className="font-inter font-semibold text-dark text-lg">{need}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {slugs.map((slug) => {
                const p = findProduct(slug);
                if (!p) return null;
                return (
                  <li key={slug}>
                    <Link
                      to={`/product/${slug}`}
                      className="inline-flex items-center gap-1 rounded-full bg-primary/10 text-primary px-3 py-1 text-sm font-inter font-medium hover:bg-primary hover:text-white transition-colors"
                    >
                      {p.shortName}
                      <ChevronRight size={14} aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-8 font-inter text-gray-700">
        Not sure? <Link to="/pump-selection" className="text-primary font-semibold underline">Send us your building details</Link>{' '}
        and we will recommend the right model.
      </p>
    </div>
  </section>
);

export default ApplicationFinder;
