import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_URL, webPageSchema } from '../data/business';
import { GRUNDFOS_PRODUCTS, CATEGORIES } from '../data/catalog/grundfos';
import ProductRange from '../components/home/ProductRange';
import ApplicationFinder from '../components/home/ApplicationFinder';
import CmModelTable from '../components/home/CmModelTable';
import ContactBand from '../components/home/ContactBand';
import Seo, { breadcrumbSchema, faqSchema } from '../components/Seo';
import FaqList from '../components/FaqList';

const PRODUCT_FAQS = [
  { q: 'Which Grundfos pump do I need?', a: 'It depends on the job: UPA for one weak shower, SCALA2 or a CM booster for a whole house, CM Twin or CMBE Twin for apartment buildings, SP for borewells and SmART SUB for sump-to-tank filling. Send your building details and we confirm the model.' },
  { q: 'Do you sell brands other than Grundfos?', a: 'No. Ganga Electrical & Hardwares is an authorised Grundfos dealer and distributor and sells only genuine Grundfos Domestic Building Service products.' },
  { q: 'Why are prices not shown?', a: 'The right model depends on your building, and Grundfos revises prices from time to time. We select the pump with you first, then give our best distributor price on call or WhatsApp (+91 98455 53322).' },
  { q: 'Do you deliver outside Bangalore?', a: 'Yes. We deliver to any address in Karnataka after payment. Delivery charges depend on the location.' },
];

const collectionSchema = {
  ...webPageSchema('CollectionPage', '/products', 'Grundfos domestic pumps', 'All Grundfos Domestic Building Service pumps sold by Ganga Electrical & Hardwares.'),
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: GRUNDFOS_PRODUCTS.length,
    itemListElement: GRUNDFOS_PRODUCTS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE_URL}/product/${p.slug}`, name: p.name })),
  },
};

const Products = () => {
  const { hash } = useLocation();

  // Support links like /products#drainer
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [hash]);

  return (
    <div>
      <Seo
        title="Grundfos Pumps: Full Domestic Range | Ganga Pumps"
        description={`All ${GRUNDFOS_PRODUCTS.length} Grundfos domestic pumps in 7 groups: boosters, borewell, circulators, drainers, lifting stations and controllers. Delivered across Karnataka.`}
        path="/products"
        schema={[collectionSchema, breadcrumbSchema([{ name: 'Products', path: '/products' }]), faqSchema(PRODUCT_FAQS)]}
      />

      <header className="bg-dark text-white pt-36 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-playfair text-4xl sm:text-5xl font-bold">Grundfos domestic pumps</h1>
          <p className="font-inter text-[#D9E3F0] text-lg mt-4 max-w-3xl">
            Every product in the Grundfos Domestic Building Service catalogue, in {CATEGORIES.length} groups. As an
            authorised Grundfos dealer and distributor we help you choose the right model, give you distributor
            pricing, deliver it anywhere in Karnataka, and Grundfos commissions every pressure booster free of charge.
          </p>
        </div>
      </header>

      <ProductRange heading="Browse by category" />
      <ApplicationFinder />
      <CmModelTable />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
        <FaqList faqs={PRODUCT_FAQS} />
      </div>
      <ContactBand />
    </div>
  );
};

export default Products;
