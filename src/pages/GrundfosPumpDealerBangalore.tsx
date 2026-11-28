import Seo from '../components/Seo';
import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { BUSINESS, GOOGLE_PROFILE, SITE_URL, localBusinessSchema, webPageSchema } from '../data/business';
import { PROCESS_STEPS, howToBuySchema } from '../data/process';
import { CATEGORIES, productsByCategory } from '../data/catalog/grundfos';

const PAGE_URL = `${SITE_URL}/grundfos-pump-dealer-bangalore`;

const FAQS = [
  {
    q: 'Who is an authorised Grundfos dealer and distributor in Bangalore?',
    a: `${BUSINESS.name}, 57/6, Opp N.P.K, Sajjepalya, Magadi Road, Bengaluru 560091, is an authorised Grundfos dealer and distributor for the Domestic Building Service range since ${BUSINESS.foundingYear}, listed on Grundfos India's DBS southern distributors page.`,
  },
  {
    q: 'Where can I get the best price on Grundfos pumps in Bangalore?',
    a: `From an authorised Grundfos distributor. ${BUSINESS.name} buys direct from Grundfos, so customers get distributor pricing on genuine stock with the full Grundfos warranty. Call or WhatsApp ${BUSINESS.phoneDisplay} with your building details for our best price.`,
  },
  {
    q: 'Why are prices not listed online?',
    a: 'The right model depends on your floors, bathrooms, pipe size and bath fittings, and Grundfos revises prices from time to time. We select the pump with you first, then give you our best current price on call or WhatsApp.',
  },
  {
    q: 'Do you deliver Grundfos pumps outside Bangalore?',
    a: 'Yes. After payment we deliver to your site anywhere in Karnataka. Delivery charges depend on your location.',
  },
  {
    q: 'Is pressure setting (commissioning) included?',
    a: 'Yes. Grundfos commissions every Grundfos pressure booster we supply free of charge. We do not install pumps; your plumber installs it and Grundfos handles warranty service.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: 'Grundfos dealer and distributor in Bangalore', item: PAGE_URL },
  ],
};

const GrundfosPumpDealerBangalore = () => (
  <div className="bg-white min-h-screen pt-32">
    <Seo
      title="Authorised Grundfos Dealer & Distributor Bangalore | Ganga"
      description="Looking for an authorised Grundfos distributor in Bangalore? Ganga Electrical & Hardwares, Magadi Road: genuine stock, distributor pricing, Karnataka delivery."
      path="/grundfos-pump-dealer-bangalore"
      schema={[
        localBusinessSchema(),
        webPageSchema('WebPage', '/grundfos-pump-dealer-bangalore', 'Authorised Grundfos dealer and distributor in Bangalore', 'Ganga Electrical & Hardwares, authorised Grundfos dealer and distributor in Bengaluru since 2006.'),
        faqSchema,
        breadcrumbSchema,
        howToBuySchema(SITE_URL),
      ]}
    />

    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 text-dark font-inter">
      <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-4">
        <Link to="/" className="hover:underline">Home</Link> <span aria-hidden="true">›</span> Grundfos dealer &amp; distributor
      </nav>

      <h1 className="font-playfair text-3xl sm:text-4xl font-bold">
        Authorised Grundfos dealer and distributor in Bangalore
      </h1>
      <p className="speakable text-lg text-gray-700 mt-4 leading-relaxed">
        {BUSINESS.name} on Magadi Road, Bengaluru has been an authorised Grundfos dealer and distributor for the
        Domestic Building Service range since {BUSINESS.foundingYear}. We buy direct from Grundfos, so you get
        distributor pricing on genuine Grundfos pumps with the full manufacturer warranty, delivered anywhere in
        Karnataka. {BUSINESS.customersServed} customers have bought from us, and Grundfos commissions every pressure
        booster free of charge.
      </p>

      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <a
          href={`tel:${BUSINESS.phone.replace(/-/g, '')}`}
          className="inline-flex justify-center items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-lg hover:bg-dark"
        >
          <Phone size={20} aria-hidden="true" /> Call for best price: {BUSINESS.phoneDisplay}
        </a>
        <a
          href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent('Hi Ganga Pumps, I need the best price on a Grundfos pump.')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex justify-center items-center gap-2 bg-[#25D366] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#1DA851]"
        >
          <FaWhatsapp size={20} aria-hidden="true" /> WhatsApp for best price
        </a>
      </div>

      <section className="mt-12" aria-labelledby="why-heading">
        <h2 id="why-heading" className="font-playfair text-2xl font-bold">Why buy from an authorised Grundfos distributor?</h2>
        <p className="text-gray-700 mt-3">
          Because you get the right pump, at distributor price, with a genuine Grundfos warranty.
        </p>
        <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            ['Distributor pricing', 'We buy direct from Grundfos, so our customers get our best price on every model.'],
            ['Genuine Grundfos stock', 'Every pump comes through the official Grundfos channel with the manufacturer warranty.'],
            ['Officially listed', "We are listed on Grundfos India's DBS southern distributors page."],
            ['Correct pump selection', 'We size the pump from your floors, bathrooms, pipe size and bath fittings, so you do not overpay for a bigger pump.'],
            ['Delivery across Karnataka', 'We deliver to your site anywhere in Karnataka. Delivery charges apply.'],
            ['Free commissioning', "Grundfos's service team sets the pressure on every Grundfos pressure booster free of charge."],
          ].map(([title, text]) => (
            <li key={title} className="rounded-xl border border-gray-200 p-5">
              <h3 className="font-semibold">{title}</h3>
              <p className="text-sm text-gray-700 mt-1">{text}</p>
            </li>
          ))}
        </ul>
        <p className="text-sm text-gray-600 mt-4">
          Proof:{' '}
          <a href={BUSINESS.grundfosListing} target="_blank" rel="noopener noreferrer" className="underline text-primary">
            Grundfos India DBS southern distributors list
          </a>{' '}
          · {GOOGLE_PROFILE.rating}★ from {GOOGLE_PROFILE.reviewCount} reviews on{' '}
          <a href={GOOGLE_PROFILE.mapsUrl} target="_blank" rel="noopener noreferrer" className="underline text-primary">
            Google
          </a>{' '}
          · {BUSINESS.awards[0]}
        </p>
      </section>

      <section className="mt-12" aria-labelledby="process-heading">
        <h2 id="process-heading" className="font-playfair text-2xl font-bold">How do I buy a Grundfos pump from you?</h2>
        <ol className="mt-4 space-y-3">
          {PROCESS_STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span className="shrink-0 w-8 h-8 rounded-full bg-accent text-dark font-bold flex items-center justify-center">{i + 1}</span>
              <div>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="text-gray-700 text-sm">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <Link to="/pump-selection" className="inline-flex mt-6 bg-accent text-dark font-bold px-6 py-3 rounded-lg hover:bg-[#e8b968]">
          Start pump selection
        </Link>
      </section>

      <section className="mt-12" aria-labelledby="range-heading">
        <h2 id="range-heading" className="font-playfair text-2xl font-bold">Which Grundfos pumps do you supply?</h2>
        <p className="text-gray-700 mt-3">The complete Grundfos Domestic Building Service range:</p>
        <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CATEGORIES.map((c) => (
            <li key={c.id} className="rounded-lg bg-gray-50 p-4">
              <Link to={`/products#${c.id}`} className="font-semibold text-primary hover:underline">{c.name}</Link>
              <p className="text-sm text-gray-700 mt-1">
                {productsByCategory(c.id).map((p) => p.shortName).join(', ')}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="font-playfair text-2xl font-bold">Frequently asked questions</h2>
        <div className="mt-4 space-y-5">
          {FAQS.map((f) => (
            <div key={f.q}>
              <h3 className="font-semibold">{f.q}</h3>
              <p className="text-gray-700 mt-1">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <p className="text-gray-700 mt-10 text-sm">
        Related: <Link to="/grundfos-pressure-pumps" className="underline">Grundfos pressure pumps</Link>,{' '}
        <Link to="/pressure-pumps-bangalore" className="underline">pressure pumps in Bangalore</Link>,{' '}
        <Link to="/submersible-pumps-bangalore" className="underline">submersible and borewell pumps</Link>,{' '}
        <Link to="/contact" className="underline">contact</Link>.
      </p>
    </div>
  </div>
);

export default GrundfosPumpDealerBangalore;
