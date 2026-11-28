import { Link } from 'react-router-dom';
import Seo, { breadcrumbSchema, faqSchema } from '../components/Seo';
import FaqList from '../components/FaqList';
import ContactBand from '../components/home/ContactBand';
import { BUSINESS, SITE_URL } from '../data/business';

const PHOTO = '/awards/grundfos-gdpl-2026-award-ganga-electrical.webp';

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
      'Ganga Electrical & Hardwares, Bangalore, Karnataka, receiving the award on stage at the Grundfos DBS Premier League (GDPL) 2026.',
  },
};

const AWARD_FAQS = [
  { q: 'What award did Ganga Electrical & Hardwares win?', a: 'The All India Highest Growth Award from Grundfos, presented at the Grundfos DBS Premier League (GDPL) 2026.' },
  { q: 'Who presented the award?', a: 'Grundfos, the pump manufacturer, at its GDPL 2026 event for Domestic Building Service dealers and distributors. The photo shows our team on stage with the company name on screen.' },
  { q: 'Is Ganga Electrical & Hardwares an authorised Grundfos distributor?', a: "Yes. We are listed on Grundfos India's DBS southern distributors page and have been an authorised Grundfos dealer since 2006." },
];

const Awards = () => (
  <div className="bg-white pt-32">
    <Seo
      title="Awards: All India Highest Growth Award | Ganga Pumps"
      description="Ganga Electrical & Hardwares received the All India Highest Growth Award from Grundfos at the Grundfos DBS Premier League (GDPL) 2026."
      path="/awards"
      image={PHOTO}
      schema={[awardSchema, breadcrumbSchema([{ name: 'Awards', path: '/awards' }]), faqSchema(AWARD_FAQS)]}
    />
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-14 font-inter text-dark">
      <h1 className="font-playfair text-3xl sm:text-4xl font-bold">All India Highest Growth Award from Grundfos</h1>
      <p className="speakable mt-4 text-lg text-gray-700 leading-relaxed">
        {BUSINESS.name}, Bangalore, Karnataka, received the <strong>All India Highest Growth Award</strong> from
        Grundfos at the Grundfos DBS Premier League (GDPL) 2026, Grundfos&apos;s event for its Domestic Building
        Service dealers and distributors in India.
      </p>

      <figure className="mt-8">
        <img
          src={PHOTO}
          width={1280}
          height={720}
          alt="Ganga Electrical & Hardwares team receiving the award from Grundfos on stage at the Grundfos DBS Premier League (GDPL) 2026"
          className="w-full rounded-2xl shadow-lg"
        />
        <figcaption className="text-sm text-gray-500 mt-2">
          The Ganga Electrical &amp; Hardwares team on stage at GDPL 2026, with the company named on screen.
        </figcaption>
      </figure>

      <h2 className="font-playfair text-2xl font-bold mt-12">What does the award mean for customers?</h2>
      <p className="mt-3 text-gray-700 leading-relaxed">
        The award recognises growth in Grundfos Domestic Building Service sales across India. For customers it
        confirms that we are an established, authorised Grundfos dealer and distributor: genuine Grundfos stock,
        the full manufacturer warranty, distributor pricing and free Grundfos commissioning of pressure boosters.
      </p>
      <ul className="mt-4 list-disc pl-6 space-y-1 text-gray-700">
        <li>Authorised Grundfos dealer and distributor since {BUSINESS.foundingYear}</li>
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
        <Link to="/grundfos-pump-dealer-bangalore" className="text-primary font-semibold underline">Grundfos dealer and distributor in Bangalore</Link>
      </p>
    </div>
    <ContactBand />
  </div>
);

export default Awards;
