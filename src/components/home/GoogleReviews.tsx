import { Star } from 'lucide-react';
import { GOOGLE_PROFILE } from '../../data/business';

// Real reviews from the Google Business Profile, quoted as written.
// Update GOOGLE_PROFILE in src/data/business.ts when the rating or review count changes.
const GoogleReviews = () => (
  <section aria-labelledby="reviews-heading" className="bg-white py-16 sm:py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h2 id="reviews-heading" className="font-playfair text-3xl sm:text-4xl font-bold text-dark">
            What customers say on Google
          </h2>
          <p className="font-inter text-gray-700 mt-3 flex items-center gap-2">
            <span className="flex" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={20} className="text-accent fill-accent" />
              ))}
            </span>
            <span>
              <strong>{GOOGLE_PROFILE.rating}</strong> out of 5 from {GOOGLE_PROFILE.reviewCount} Google reviews
              <span className="text-gray-500"> (as of {GOOGLE_PROFILE.asOf})</span>
            </span>
          </p>
        </div>
        <a
          href={GOOGLE_PROFILE.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex justify-center border-2 border-dark text-dark font-inter font-semibold px-5 py-2.5 rounded-lg hover:bg-dark hover:text-white transition-colors"
        >
          Read all reviews or write one
        </a>
      </div>

      <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        {GOOGLE_PROFILE.featuredReviews.map((r) => (
          <li key={r.author} className="rounded-xl border border-gray-200 bg-cream/50 p-6">
            <blockquote className="font-inter text-dark text-lg leading-relaxed">“{r.text}”</blockquote>
            <p className="font-inter text-sm text-gray-600 mt-4">{r.author}, Google review</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default GoogleReviews;
