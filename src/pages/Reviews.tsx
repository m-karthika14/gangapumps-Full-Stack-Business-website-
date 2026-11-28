import { Star } from 'lucide-react';
import Seo, { breadcrumbSchema, faqSchema } from '../components/Seo';
import FaqList from '../components/FaqList';
import ContactBand from '../components/home/ContactBand';
import { BUSINESS, GOOGLE_PROFILE, webPageSchema } from '../data/business';

const REVIEW_FAQS = [
  { q: 'What is Ganga Pumps rated on Google?', a: `${GOOGLE_PROFILE.rating} out of 5 from ${GOOGLE_PROFILE.reviewCount} reviews (${GOOGLE_PROFILE.asOf}).` },
  { q: 'What do customers like about buying from Ganga?', a: 'Reviews mention careful, patient pump selection, good prices, and pumps arriving at site in very good condition.' },
  { q: 'How do I leave a review?', a: 'Open our Google Business Profile with the button above and choose "Write a review". It takes a minute and helps other customers choose the right pump.' },
];

const Reviews = () => (
  <div className="bg-white pt-32">
    <Seo
      title="Customer Reviews: 4.8★ on Google | Ganga Pumps Bengaluru"
      description={`Ganga Electrical & Hardwares is rated ${GOOGLE_PROFILE.rating} out of 5 from ${GOOGLE_PROFILE.reviewCount} Google reviews. Read what customers say about buying Grundfos pumps from us.`}
      path="/reviews"
      schema={[
        webPageSchema('WebPage', '/reviews', 'Customer reviews', 'Google rating and reviews of Ganga Electrical & Hardwares.'),
        breadcrumbSchema([{ name: 'Reviews', path: '/reviews' }]),
        faqSchema(REVIEW_FAQS),
      ]}
    />
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-14 font-inter text-dark">
      <h1 className="font-playfair text-3xl sm:text-4xl font-bold">Customer reviews</h1>
      <p className="speakable mt-4 text-lg text-gray-700">
        {BUSINESS.name} is rated <strong>{GOOGLE_PROFILE.rating} out of 5</strong> from{' '}
        <strong>{GOOGLE_PROFILE.reviewCount} reviews</strong> on Google ({GOOGLE_PROFILE.asOf}). Customers mention
        careful pump selection, good prices and pumps arriving at site in good condition.
      </p>

      <div className="mt-8 flex items-center gap-4 rounded-xl bg-dark text-white p-6">
        <span className="text-5xl font-bold">{GOOGLE_PROFILE.rating}</span>
        <div>
          <div className="flex text-accent" aria-label={`${GOOGLE_PROFILE.rating} out of 5 stars`}>
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} size={22} fill="currentColor" aria-hidden="true" />
            ))}
          </div>
          <p className="text-sm text-white/80 mt-1">{GOOGLE_PROFILE.reviewCount} reviews on Google</p>
        </div>
      </div>

      <h2 className="font-playfair text-2xl font-bold mt-12">What do customers say about Ganga Pumps?</h2>
      <ul className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
        {GOOGLE_PROFILE.featuredReviews.map((r) => (
          <li key={r.author} className="rounded-xl border border-gray-200 p-5">
            <div className="flex text-accent" aria-label="5 out of 5 stars">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={16} fill="currentColor" aria-hidden="true" />
              ))}
            </div>
            <blockquote className="mt-3 text-gray-800">“{r.text}”</blockquote>
            <p className="mt-3 text-sm text-gray-500">{r.author}, Google review</p>
          </li>
        ))}
      </ul>

      <h2 className="font-playfair text-2xl font-bold mt-12">Where can I read all reviews or write one?</h2>
      <p className="mt-3 text-gray-700">
        All reviews are on our Google Business Profile. If you bought a pump from us, a short review there helps other
        customers choose.
      </p>
      <div className="mt-5 flex flex-col sm:flex-row gap-3">
        <a
          href={GOOGLE_PROFILE.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex justify-center bg-primary text-white font-semibold px-6 py-3 rounded-lg hover:bg-dark"
        >
          Read all reviews on Google
        </a>
        <a
          href={GOOGLE_PROFILE.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex justify-center border-2 border-dark font-semibold px-6 py-3 rounded-lg hover:bg-gray-50"
        >
          Write a review on Google
        </a>
      </div>
      <FaqList faqs={REVIEW_FAQS} className="mt-12" />
    </div>
    <ContactBand />
  </div>
);

export default Reviews;
