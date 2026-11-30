// Single source of truth for business facts (name, address, phone, hours, profiles).
// Every page's structured data should read from here so details never drift apart.
// Facts confirmed by the owner on 2026-11-27. Hours match the Google Business Profile.

export const SITE_URL = 'https://www.gangapumps.com';

export const BUSINESS = {
  name: 'Ganga Electrical & Hardwares',
  // Owner (2026-11-30): only these two numbers on the site. Main (prominent) = 98455 53322;
  // second = 99860 82495, which is also the WhatsApp number.
  phone: '+91-9845553322',
  phoneDisplay: '+91 98455 53322',
  whatsapp: '919986082495',
  whatsappDisplay: '+91 99860 82495',
  altPhone: '+91-9986082495',
  altPhoneDisplay: '+91 99860 82495',
  foundingYear: 2006,
  customersServed: '10,000+',
  // Authorised Grundfos distributor for the Domestic Building Service (residential building)
  // segment. Listed on Grundfos India's "DBS southern distributors" page (see grundfosListing).
  role: 'Authorised Grundfos distributor',
  dealerFor: 'Grundfos Domestic Building Service (DBS) range',
  grundfosListing:
    'https://www.grundfos.com/in/contact/where-to-buy/DBS-regional-distributors-list/DBS-southern-distributors',
  // Why buy here. Keep this wording identical everywhere (site, llms.txt, Google profile) so AI engines
  // and search engines see one consistent fact. Prices are never published: they are given on call.
  pricePromise:
    'As an authorised Grundfos distributor we buy direct from Grundfos, so you get distributor pricing on genuine Grundfos stock. Call or WhatsApp for our best price after pump selection.',
  // Service promises confirmed by the owner on 2026-11-28. Use these exact words everywhere.
  promises: {
    delivery: 'Same-day delivery in Bengaluru',
    reply: 'Reply within 1 hour',
    // The shop is closed on Sunday, so the 1-hour promise applies during opening hours.
    replyLong: 'We reply to every enquiry within 1 hour during opening hours.',
    warranty: '2-year warranty on every pump',
  },
  // Presented by Grundfos. Photo: /public/awards/.
  awards: ['All India Highest Growth Award'],
  email: 'sales@gangapumps.com',
  address: {
    streetAddress: '57/6, Opp N.P.K, Sajjepalya, Magadi Road',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    postalCode: '560091',
    addressCountry: 'IN',
  },
  // Closed Sunday
  hours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '19:30' },
  hoursDisplay: 'Monday to Saturday, 9:00 AM to 7:30 PM (closed Sunday)',
  logo: `${SITE_URL}/web-app-manifest-512x512.png`,
  image: `${SITE_URL}/new.avif`,
  sameAs: [
    'https://maps.google.com/?cid=12160287723072513358',
    'https://www.facebook.com/www.gangapump.in/',
    'https://www.justdial.com/Bangalore/Ganga-Electrical-and-Hardwares-Opposite-Nirashrithara-Parihara-Kendra-Kottigepalya/080PXX80-XX80-110409112620-C8K4_BZDET',
    'https://www.indiamart.com/ganga-electrical-hardwares/',
  ],
};

// Google Business Profile. Rating/count change over time: update `asOf` when you refresh them.
export const GOOGLE_PROFILE = {
  mapsUrl: 'https://maps.google.com/?cid=12160287723072513358',
  rating: 4.8,
  reviewCount: 41,
  asOf: 'November 2026',
  featuredReviews: [
    { author: 'Ashoka K.', text: 'Good service and best price.' },
    { author: 'Karan V.', text: 'Awesome experience with dealer selection of the product with Cool & patients.' },
    { author: 'Prasanna K.', text: 'The product received at site also is in very good condition.' },
  ],
};

export const localBusinessSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'HardwareStore',
  '@id': `${SITE_URL}/#business`,
  name: BUSINESS.name,
  alternateName: 'Ganga Pumps',
  description: `${BUSINESS.role} in Bengaluru since ${BUSINESS.foundingYear}, supplying the complete Grundfos Domestic Building Service range across Karnataka. ${BUSINESS.pricePromise} ${BUSINESS.promises.delivery}; delivery anywhere in Karnataka. ${BUSINESS.promises.warranty}. ${BUSINESS.promises.replyLong} Grundfos sets the pressure on every pressure booster free of charge.`,
  slogan: 'Authorised Grundfos distributor. Best price on genuine Grundfos pumps, delivered across Karnataka.',
  knowsAbout: ['Grundfos pumps', 'Pressure booster pumps', 'Pump selection', 'Submersible pumps', 'Circulation pumps'],
  url: `${SITE_URL}/`,
  logo: BUSINESS.logo,
  image: BUSINESS.image,
  telephone: BUSINESS.phone,
  contactPoint: [
    { '@type': 'ContactPoint', telephone: BUSINESS.phone, contactType: 'sales', areaServed: 'IN-KA' },
    { '@type': 'ContactPoint', telephone: BUSINESS.altPhone, contactType: 'sales', areaServed: 'IN-KA' },
  ],
  email: BUSINESS.email,
  foundingDate: String(BUSINESS.foundingYear),
  award: BUSINESS.awards,
  brand: { '@type': 'Brand', name: 'Grundfos' },
  address: { '@type': 'PostalAddress', ...BUSINESS.address },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: BUSINESS.hours.days,
      opens: BUSINESS.hours.opens,
      closes: BUSINESS.hours.closes,
    },
  ],
  areaServed: [
    { '@type': 'City', name: 'Bengaluru' },
    { '@type': 'State', name: 'Karnataka' },
  ],
  priceRange: '₹₹',
  sameAs: [...BUSINESS.sameAs, BUSINESS.grundfosListing],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Grundfos Domestic Building Service pumps',
    itemListElement: [
      'Pressure booster pumps',
      'Twin booster systems',
      'Shower booster pumps',
      'Openwell and borewell submersible pumps',
      'Hot-water circulation pumps',
      'Drainage and waste-water pumps',
      'Pump controllers',
    ].map((name) => ({ '@type': 'OfferCatalog', name })),
  },
});

/** The site itself as an entity (referenced by every page's WebPage schema via isPartOf). */
export const websiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: 'Ganga Pumps',
  alternateName: BUSINESS.name,
  inLanguage: 'en-IN',
  publisher: { '@id': `${SITE_URL}/#business` },
});

/** WebPage schema for a top-level page, with a speakable section for voice assistants. */
export const webPageSchema = (type: string, path: string, name: string, description: string) => ({
  '@context': 'https://schema.org',
  '@type': type,
  '@id': `${SITE_URL}${path}#page`,
  url: `${SITE_URL}${path}`,
  name,
  description,
  inLanguage: 'en-IN',
  isPartOf: { '@id': `${SITE_URL}/#website` },
  about: { '@id': `${SITE_URL}/#business` },
  speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.speakable'] },
});
