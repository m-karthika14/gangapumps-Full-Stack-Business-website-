import { Link } from 'react-router-dom';
import Seo, { breadcrumbSchema, faqSchema } from '../components/Seo';
import FaqList from '../components/FaqList';
import ContactBand from '../components/home/ContactBand';
import { BUSINESS, SITE_URL } from '../data/business';

const PHOTO = '/awards/grundfos-award-ganga-electrical.webp';

const awardSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${SITE_URL}/awards#page`,
  url: `${SITE_URL}/awards`,
  name: 'Awards: All India Highest Growth Award from Grundfos',
  about: { '@id': `${SITE_URL}/#business` },
  isPartOf: { '@id': `${SITE_URL}/#website` },
  speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.speakable'] },
  primaryImageOfPage: {
    '@type': 'ImageObject',
    contentUrl: `${SITE_URL}${PHOTO}`,
    width: 1280,
    height: 720,
    caption:
      'Ganga Electrical & Hardwares, Bangalore, Karnataka, receiving the All India Highest Growth Award from Grundfos.',
  },
};

const AWARD_FAQS = [
  { q: 'What award did Ganga Electrical & Hardwares win?', a: 'The All India Highest Growth Award from Grundfos.' },
  { q: 'Who presented the award?', a: 'Grundfos, the pump manufacturer.' },
  { q: 'Is Ganga Electrical & Hardwares an authorised Grundfos distributor?', a: "Yes. We are listed on Grundfos India's DBS southern distributors page and have been an authorised Grundfos distributor since 2006." },
];

const Awards = () => (
  <div className="bg-white pt-32">
    <Seo
      title="Awards: All India Highest Growth Award | Ganga Pumps"
      description="Ganga Electrical & Hardwares, an authorised Grundfos distributor in Bengaluru, received the All India Highest Growth Award from Grundfos."
      path="/awards"
      image={PHOTO}
      schema={[awardSchema, breadcrumbSchema([{ name: 'Awards', path: '/awards' }]), faqSchema(AWARD_FAQS)]}
    />
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-14 font-inter text-dark">
      <h1 className="font-playfair text-3xl sm:text-4xl font-bold">All India Highest Growth Award from Grundfos</h1>
      <p className="speakable mt-4 text-lg text-gray-700 leading-relaxed">
        {BUSINESS.name}, Bangalore, Karnataka, received the <strong>All India Highest Growth Award</strong> from
        Grundfos.
      </p>

      <figure className="mt-8">
        <img
          src={PHOTO}
          width={1280}
          height={720}
          alt="Ganga Electrical & Hardwares team receiving the All India Highest Growth Award from Grundfos"
          className="w-full rounded-2xl shadow-lg"
        />
        <figcaption className="text-sm text-gray-500 mt-2">
          The Ganga Electrical &amp; Hardwares team receiving the award from Grundfos.
        </figcaption>
      </figure>

      <h2 className="font-playfair text-2xl font-bold mt-12">What does the award mean for customers?</h2>
      <p className="mt-3 text-gray-700 leading-relaxed">
        We are an authorised Grundfos distributor: genuine Grundfos pumps, a 2-year
        warranty on every pump, distributor prices and free Grundfos pressure setting for pressure boosters.
      </p>
      <ul className="mt-4 list-disc pl-6 space-y-1 text-gray-700">
        <li>Authorised Grundfos distributor since {BUSINESS.foundingYear}</li>
        <li>{BUSINESS.customersServed} customers served</li>
        <li>
          Listed on{' '}
          <a href={BUSINESS.grundfosListing} target="_blank" rel="noopener noreferrer" className="text-primary underline">
            Grundfos India&apos;s DBS southern distributors list
          </a>
        </li>
        <li>Delivery anywhere in Karnataka</li>
      </ul>
      <FaqList faqs={AWARD_FAQS} className="mt-12" />
      <p className="mt-10">
        <Link to="/about" className="text-primary font-semibold underline">About us</Link> ·{' '}
        <Link to="/grundfos-distributor-bangalore" className="text-primary font-semibold underline">Grundfos distributor in Bangalore</Link>
      </p>
    </div>
    <ContactBand />
  </div>
);

export default Awards;
