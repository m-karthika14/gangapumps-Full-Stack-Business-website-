import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { BUSINESS, GOOGLE_PROFILE } from '../../data/business';

const ContactBand = () => {
  const a = BUSINESS.address;
  return (
    <section aria-labelledby="contact-band-heading" className="bg-primary text-white py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-2 items-center">
        <div>
          <h2 id="contact-band-heading" className="font-playfair text-3xl font-bold">
            Talk to us about your pump
          </h2>
          <p className="font-inter text-white/85 mt-3">
            Tell us your floors, bathrooms, pipe size and bath fittings, and we will recommend the right Grundfos model.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a
              href={`tel:${BUSINESS.phone.replace(/-/g, '')}`}
              className="inline-flex justify-center items-center gap-2 bg-accent text-dark font-inter font-bold px-6 py-3 rounded-lg hover:bg-[#e8b968]"
            >
              <Phone size={20} aria-hidden="true" /> Call {BUSINESS.phoneDisplay}
            </a>
            <a
              href={`https://wa.me/${BUSINESS.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center items-center gap-2 bg-[#25D366] font-inter font-semibold px-6 py-3 rounded-lg hover:bg-[#1DA851]"
            >
              <FaWhatsapp size={20} aria-hidden="true" /> WhatsApp
            </a>
            <Link
              to="/pump-selection"
              className="inline-flex justify-center items-center border-2 border-white font-inter font-semibold px-6 py-3 rounded-lg hover:bg-white/10"
            >
              Pump selection form
            </Link>
          </div>
        </div>

        <address className="not-italic font-inter space-y-3 text-white/90">
          <p className="flex gap-3">
            <MapPin className="text-accent shrink-0 mt-0.5" size={20} aria-hidden="true" />
            <span>
              {BUSINESS.name}, {a.streetAddress}, {a.addressLocality}, {a.addressRegion} {a.postalCode}.{' '}
              <a href={GOOGLE_PROFILE.mapsUrl} target="_blank" rel="noopener noreferrer" className="underline">
                Directions
              </a>
            </span>
          </p>
          <p className="flex gap-3">
            <Clock className="text-accent shrink-0 mt-0.5" size={20} aria-hidden="true" />
            <span>{BUSINESS.hoursDisplay}</span>
          </p>
        </address>
      </div>
    </section>
  );
};

export default ContactBand;
