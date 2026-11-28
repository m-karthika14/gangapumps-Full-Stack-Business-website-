import { Link } from 'react-router-dom';
import { Phone, Star, Award, Truck, ShieldCheck } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { BUSINESS } from '../../data/business';
import HeroSlider from './HeroSlider';

const trust = [
  { icon: ShieldCheck, text: 'Authorised Grundfos dealer & distributor' },
  { icon: Award, text: 'All India Highest Growth Award' },
  { icon: Truck, text: 'Delivery across Karnataka' },
  { icon: Star, text: '4.8 on Google (41 reviews)' },
];

const HomeHero = () => (
  <section aria-labelledby="hero-heading" className="relative bg-dark overflow-hidden">
    {/* soft brand glow */}
    <div
      className="absolute -top-40 -right-40 w-[36rem] h-[36rem] rounded-full bg-primary/40 blur-3xl"
      aria-hidden="true"
    />

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-14 sm:pb-20 grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
      <div>
        <p className="font-inter text-accent font-semibold tracking-wide mb-3">
          Ganga Electrical &amp; Hardwares · Magadi Road, Bengaluru · Since {BUSINESS.foundingYear}
        </p>
        <h1
          id="hero-heading"
          className="font-playfair text-white text-4xl sm:text-5xl font-bold leading-tight"
        >
          The right Grundfos pump for your building, delivered anywhere in Karnataka
        </h1>
        <p className="font-inter text-[#D9E3F0] text-lg mt-5 leading-relaxed">
          Authorised Grundfos dealer and distributor for the complete domestic range, so you get distributor
          pricing on genuine Grundfos pumps. We select the pump over the phone, give you our best price, deliver it
          to your site, and Grundfos commissions every pressure booster free of charge.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
          <Link
            to="/pump-selection"
            className="inline-flex justify-center items-center bg-accent text-dark font-inter font-bold text-lg px-6 py-3 rounded-lg hover:bg-[#e8b968] transition-colors"
          >
            Get the right pump
          </Link>
          <a
            href={`tel:${BUSINESS.phone.replace(/-/g, '')}`}
            className="inline-flex justify-center items-center gap-2 border-2 border-white/80 text-white font-inter font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors"
          >
            <Phone size={20} aria-hidden="true" /> {BUSINESS.phoneDisplay}
          </a>
          <a
            href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent('Hi Ganga Pumps, I need help choosing a Grundfos pump.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex justify-center items-center gap-2 bg-[#25D366] text-white font-inter font-semibold px-6 py-3 rounded-lg hover:bg-[#1DA851] transition-colors"
          >
            <FaWhatsapp size={20} aria-hidden="true" /> WhatsApp
          </a>
        </div>
      </div>

      <HeroSlider />
    </div>

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {trust.map(({ icon: Icon, text }) => (
          <li
            key={text}
            className="flex items-center gap-2 rounded-lg bg-white/10 border border-white/15 px-3 py-2.5 text-white font-inter text-sm"
          >
            <Icon size={18} className="text-accent shrink-0" aria-hidden="true" />
            {text}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default HomeHero;
