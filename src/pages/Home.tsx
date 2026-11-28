import { SITE_URL, localBusinessSchema, websiteSchema, webPageSchema } from '../data/business';
import { GRUNDFOS_PRODUCTS, categoryName } from '../data/catalog/grundfos';

import HomeHero from '../components/home/HomeHero';
import ApplicationFinder from '../components/home/ApplicationFinder';
import ProductRange from '../components/home/ProductRange';
import CmModelTable from '../components/home/CmModelTable';
import ProcessSteps from '../components/home/ProcessSteps';
import GoogleReviews from '../components/home/GoogleReviews';
import ContactBand from '../components/home/ContactBand';
import OurClients from '../components/OurClients';
import FaqSection from '../components/FaqSection';
import Seo from '../components/Seo';
import { howToBuySchema } from '../data/process';

// Every product on the page, so search engines and AI assistants can read the full range.
const productListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Grundfos domestic pumps sold by Ganga Electrical & Hardwares',
  numberOfItems: GRUNDFOS_PRODUCTS.length,
  itemListElement: GRUNDFOS_PRODUCTS.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    url: `${SITE_URL}/product/${p.slug}`,
    name: `${p.name} (${categoryName(p.category)})`,
  })),
};

const homePageSchema = webPageSchema(
  'WebPage',
  '/',
  'Grundfos Dealer & Distributor Bangalore | Ganga Pumps',
  'Authorised Grundfos dealer and distributor in Bengaluru since 2006, delivering across Karnataka.',
);

const Home = () => (
  <div className="overflow-x-hidden">
    <Seo
        title="Grundfos Dealer & Distributor Bangalore | Ganga Pumps"
        description="Authorised Grundfos dealer and distributor in Bengaluru since 2006. Distributor pricing on genuine Grundfos pumps, Karnataka delivery, free commissioning."
        path="/"
        schema={[localBusinessSchema(), websiteSchema(), homePageSchema, productListSchema, howToBuySchema(SITE_URL)]}
      />

    <HomeHero />
    <ApplicationFinder />
    <ProductRange />
    <CmModelTable />
    <ProcessSteps />
    <div className="w-full bg-white">
      <OurClients />
    </div>
    <GoogleReviews />
    <FaqSection />
    <ContactBand />
  </div>
);

export default Home;
