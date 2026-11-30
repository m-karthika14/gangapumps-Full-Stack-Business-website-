import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { BUSINESS, GOOGLE_PROFILE } from '../data/business';

const QUICK_LINKS = [
  { to: '/', text: 'Home' },
  { to: '/products', text: 'All products' },
  { to: '/pump-selection', text: 'Pump selection' },
  { to: '/reviews', text: 'Reviews' },
  { to: '/awards', text: 'Awards' },
  { to: '/about', text: 'About us' },
  { to: '/contact', text: 'Contact' },
];

const GUIDE_LINKS = [
  { to: '/grundfos-distributor-bangalore', text: 'Grundfos distributor Bangalore' },
  { to: '/pressure-pumps-bangalore', text: 'Pressure pumps in Bangalore' },
  { to: '/pressure-pump-for-home', text: 'Pressure pump for home' },
  { to: '/pressure-pump-for-apartment', text: 'Pressure pump for apartments' },
  { to: '/booster-pump-for-building', text: 'Booster pump for buildings' },
  { to: '/grundfos-pressure-pumps', text: 'Grundfos pressure pumps' },
  { to: '/submersible-pumps-bangalore', text: 'Submersible & borewell pumps' },
  { to: '/blogs', text: 'All pump guides' },
  { to: '/grundfos-warranty-service-bangalore', text: 'Warranty and service' },
  { to: '/delivery-karnataka', text: 'Delivery across Karnataka' },
];

const Footer = () => {
  const { pathname } = useLocation();
  const light = ['/contact', '/products', '/reviews'].includes(pathname) || pathname.startsWith('/product/');
  const muted = light ? 'text-[#222]' : 'text-gray-300';
  const link = `font-inter block transition-colors ${light ? 'text-[#222] hover:text-primary' : 'text-gray-300 hover:text-accent'}`;
  const a = BUSINESS.address;

  return (
    <footer className={`${light ? 'bg-white text-dark' : 'bg-dark text-white'} py-12`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <p className="font-playfair text-xl font-bold mb-4">{BUSINESS.name}</p>
            <p className={`font-inter ${muted}`}>
              Authorised Grundfos distributor since {BUSINESS.foundingYear}. Distributor prices, same-day delivery in
              Bengaluru, delivery across Karnataka and a 2-year warranty on every pump.
            </p>
          </div>

          <nav aria-label="Footer: site">
            <p className="font-playfair text-lg font-semibold mb-4">Quick links</p>
            <ul className="space-y-2">
              {QUICK_LINKS.map((l) => (
                <li key={l.to}><Link to={l.to} className={link}>{l.text}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer: guides">
            <p className="font-playfair text-lg font-semibold mb-4">Pump guides</p>
            <ul className="space-y-2">
              {GUIDE_LINKS.map((l) => (
                <li key={l.to}><Link to={l.to} className={link}>{l.text}</Link></li>
              ))}
            </ul>
          </nav>

          <address className={`not-italic font-inter space-y-3 ${muted}`}>
            <p className="font-playfair text-lg font-semibold mb-1 text-inherit">Contact</p>
            <p className="flex gap-2">
              <Phone size={18} className="text-accent shrink-0 mt-1" aria-hidden="true" />
              <a href={`tel:${BUSINESS.phone.replace(/-/g, '')}`} className="hover:underline">{BUSINESS.phoneDisplay}</a>
              <span>(call)</span>
            </p>
            <p className="pl-7">
              Also:{' '}
              <a href={`tel:${BUSINESS.altPhone.replace(/-/g, '')}`} className="hover:underline">{BUSINESS.altPhoneDisplay}</a> (call or WhatsApp)
            </p>
            <p className="flex gap-2">
              <Mail size={18} className="text-accent shrink-0 mt-1" aria-hidden="true" />
              <a href={`mailto:${BUSINESS.email}`} className="hover:underline">{BUSINESS.email}</a>
            </p>
            <p className="flex gap-2">
              <MapPin size={18} className="text-accent shrink-0 mt-1" aria-hidden="true" />
              <a href={GOOGLE_PROFILE.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {a.streetAddress}, {a.addressLocality}, {a.addressRegion} {a.postalCode}
              </a>
            </p>
            <p className="flex gap-2">
              <Clock size={18} className="text-accent shrink-0 mt-1" aria-hidden="true" />
              <span>{BUSINESS.hoursDisplay}</span>
            </p>
          </address>
        </div>

        <p className={`font-inter text-center border-t mt-10 pt-8 ${light ? 'border-gray-300' : 'border-gray-700'} ${muted}`}>
          © {new Date().getFullYear()} {BUSINESS.name}. Grundfos is a trademark of Grundfos Holding A/S.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
