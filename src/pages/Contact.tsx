import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { BUSINESS, GOOGLE_PROFILE, localBusinessSchema, webPageSchema } from '../data/business';
import Seo, { breadcrumbSchema, faqSchema } from '../components/Seo';

const CONTACT_FAQS = [
  { q: 'What should I tell you when I call?', a: 'Number of floors, building dimensions, number of bathrooms, pipe size, and bath fittings: body jets, shower panels, shower size and ceiling showers. With these we can select the right Grundfos pump on the call.' },
  { q: 'Can I order without visiting the shop?', a: 'Yes. Pump selection is done by phone or WhatsApp. Once you confirm and pay, we deliver to your site anywhere in Karnataka; delivery charges depend on the location.' },
  { q: 'When are you open?', a: 'Monday to Saturday, 9:00 AM to 7:30 PM. We are closed on Sunday; WhatsApp messages sent then are answered on Monday.' },
  { q: 'Where exactly is the shop?', a: 'At 57/6, opposite N.P.K, Sajjepalya, on Magadi Road, Bengaluru 560091. Use the Google Maps link on this page for directions.' },
  { q: 'Do you give prices on the phone?', a: 'Yes. As an authorised Grundfos distributor we quote our best distributor price once the right model is selected.' },
];

const contactPageSchema = webPageSchema('ContactPage', '/contact', 'Contact Ganga Pumps', 'Phone, WhatsApp, address and hours of Ganga Electrical & Hardwares, Bengaluru.');

const Contact = () => {
  const { addLead } = useData();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addLead({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        message: formData.message,
        type: 'estimate'
      });
      alert('Your estimate request has been submitted successfully!');
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      console.error('Error submitting estimate:', err);
      // Never lose the enquiry: hand it to WhatsApp with the details pre-filled
      const text = `Estimate request
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Message: ${formData.message}`;
      if (window.confirm('We could not submit the form right now. Send your request on WhatsApp instead?')) {
        window.open(`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      }
    }
  };

  return (
    <div className="min-h-screen bg-dark pt-40 pb-16 relative overflow-hidden">
      <Seo
        title="Contact Ganga Pumps | Grundfos Distributor, Bengaluru"
        description="Call +91 98455 53322 or WhatsApp +91 99860 82495. Visit 57/6 Sajjepalya, Magadi Road, Bengaluru 560091 for Grundfos pumps at our best price."
        path="/contact"
        schema={[localBusinessSchema(), contactPageSchema, breadcrumbSchema([{ name: 'Contact', path: '/contact' }]), faqSchema(CONTACT_FAQS)]}
      />
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="#00ADB5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="font-playfair text-3xl sm:text-4xl font-bold text-white mb-4">
            Contact Ganga Electrical &amp; Hardwares
          </h1>
          <p className="speakable font-inter text-white text-base sm:text-lg max-w-3xl mx-auto">
            Call <a href="tel:+919845553322" className="text-accent font-semibold">+91 98455 53322</a> or WhatsApp <a href="tel:+919986082495" className="text-accent font-semibold">+91 99860 82495</a>, Monday to
            Saturday 9:00 AM to 7:30 PM, or visit us at 57/6, Opp N.P.K, Sajjepalya, Magadi Road, Bengaluru 560091. We
            reply within 1 hour during opening hours, give our best distributor price, and deliver the same day in
            Bengaluru or anywhere in Karnataka.
          </p>
        </div>

        <div className="bg-white/90 rounded-3xl shadow-[0_15px_30px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)] transition-shadow duration-300 p-4 sm:p-8 mb-12">
          <h2 className="text-xl sm:text-2xl font-playfair font-bold text-dark mb-6 text-center">
            Get an Estimate
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                aria-label="Your Name"
                required
                className="w-full px-4 py-3 border border-gray-200 bg-white/90 rounded-md font-inter text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                aria-label="Email Address"
                
                className="w-full px-4 py-3 border border-gray-200 bg-white/90 rounded-md font-inter text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                aria-label="Phone Number"
                required
                className="w-full px-4 py-3 border border-gray-200 bg-white/90 rounded-md font-inter text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                aria-label="Your Message"
                className="w-full md:col-span-2 px-4 py-3 border border-gray-200 bg-white/90 rounded-md font-inter text-sm sm:text-base h-32 resize-none focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <button
              type="submit"
              className="bg-primary text-white font-inter px-6 py-3 rounded-md text-sm sm:text-base hover:bg-opacity-90 transition-all duration-300 shadow-md"
            >
              Get an Estimate
            </button>
          </form>
        </div>

        <section aria-labelledby="contact-faq" className="bg-white/90 rounded-3xl shadow-[0_15px_30px_rgba(0,0,0,0.4)] p-6 sm:p-10 mb-12 font-inter text-dark">
          <h2 id="contact-faq" className="font-playfair text-2xl sm:text-3xl font-bold">Before you call</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CONTACT_FAQS.map((f) => (
              <div key={f.q}>
                <h3 className="font-semibold text-lg">{f.q}</h3>
                <p className="text-gray-700 mt-1 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
          <p className="mt-6">
            <Link to="/pump-selection" className="text-primary font-semibold underline">Use the pump selection form</Link>
            {' · '}
            <Link to="/products" className="text-primary font-semibold underline">Browse all Grundfos products</Link>
          </p>
        </section>

        <div className="bg-white/90 rounded-3xl shadow-[0_15px_30px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)] transition-shadow duration-300 p-6 sm:p-8">
          <h2 className="font-playfair text-xl sm:text-2xl font-bold text-dark mb-8 text-center">
            Phone, address and hours
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 text-sm sm:text-lg font-inter text-gray-700">
            <div className="space-y-6">
              <div className="flex items-start">
                <Phone size={24} className="text-accent mr-4 mt-1" />
                <div>
                  <h3 className="font-semibold text-dark mb-1">Phone</h3>
 <p><a href="tel:+919845553322" className="hover:text-accent">+91 98455 53322</a> (call)</p>
                  <p>Also: <a href={`tel:${BUSINESS.altPhone.replace(/-/g, '')}`} className="hover:text-accent">{BUSINESS.altPhoneDisplay}</a> (call or WhatsApp)</p>
                </div>
              </div>
              <div className="flex items-start">
                <MapPin size={24} className="text-accent mr-4 mt-1" />
                <div>
                  <h3 className="font-semibold text-dark mb-1">Address</h3>
                  <p>
                    57/6, Opp N.P.K, Sajjepalya,<br />
                    Magadi Road, Bengaluru,<br />
                    Karnataka 560091, India
                  </p>
                  <a href={GOOGLE_PROFILE.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-primary underline text-base">
                    Get directions on Google Maps
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start">
                <Mail size={24} className="text-accent mr-4 mt-1" />
                <div>
                  <h3 className="font-semibold text-dark mb-1">Email</h3>
 <p><a href="mailto:sales@gangapumps.com" className="hover:text-accent">sales@gangapumps.com</a></p>
                </div>
              </div>
              <div className="flex items-start">
                <Clock size={24} className="text-accent mr-4 mt-1" />
                <div>
                  <h3 className="font-semibold text-dark mb-1">Business Hours</h3>
                  <p>
                    Monday - Saturday: 9:00 AM - 7:30 PM<br />
                    Sunday: Closed<br />
                    
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
