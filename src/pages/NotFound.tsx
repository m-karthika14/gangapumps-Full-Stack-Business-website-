import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

// Unknown URLs used to silently redirect to "/" (a soft 404).
// This page tells crawlers not to index the URL and helps visitors find their way.
const NotFound = () => (
  <div className="min-h-[60vh] flex items-center justify-center px-4 pt-32 pb-16">
    <Seo
      title="Page not found | Ganga Electrical & Hardwares"
      description="This page does not exist. Browse all Grundfos pumps, use the pump selection form, or call +91 99860 82495 for help choosing a pump."
      path="/404"
      noindex
    />
    <div className="max-w-lg text-center">
      <h1 className="font-playfair text-3xl font-bold text-dark mb-4">Page not found</h1>
      <p className="font-inter text-gray-600 mb-8">
        The page you're looking for doesn't exist or has moved. Try one of these instead:
      </p>
      <ul className="font-inter space-y-2 text-primary underline">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/products">All pumps</Link></li>
        <li><Link to="/pressure-pumps-bangalore">Pressure pumps in Bangalore</Link></li>
        <li><Link to="/contact">Contact us</Link></li>
      </ul>
    </div>
  </div>
);

export default NotFound;
