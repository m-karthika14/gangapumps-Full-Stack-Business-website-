import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useData } from '../context/DataContext';
import { BUSINESS, SITE_URL, localBusinessSchema, webPageSchema } from '../data/business';
import { PROCESS_STEPS as steps } from '../data/process';
import Seo, { breadcrumbSchema, faqSchema } from '../components/Seo';
import FaqList from '../components/FaqList';
import { howToBuySchema } from '../data/process';

const SELECTION_FAQS = [
  { q: 'Why do you need my bath fittings?', a: 'Rain showers, body jets and shower panels use far more water than a standard shower. They decide the flow the pump must deliver, so they change which Grundfos model is right.' },
  { q: 'What if I do not know my pipe size?', a: 'Choose "Not sure". Your plumber can tell you, or we can work from photos of the pipes at the overhead tank sent on WhatsApp.' },
  { q: 'How soon will you reply?', a: 'During opening hours (Tuesday to Saturday, 9:00 AM to 7:30 PM) we usually call back the same day with a recommended model and our best price.' },
  { q: 'Is there any charge for pump selection?', a: 'No. Pump selection is free. You pay only for the pump and the delivery charge to your location.' },
];

// The same questions our team asks on a pump-selection call.
const PIPE_SIZES = ['½ inch', '¾ inch', '1 inch', '1¼ inch', '1½ inch', '2 inch', 'Not sure'];
const BUILDING_TYPES = ['Independent house', 'Villa', 'Apartment building', 'Commercial building', 'Other'];
const WATER_SOURCES = ['Overhead tank', 'Sump / underground tank', 'City (BWSSB) supply line', 'Borewell', 'Not sure'];

type FormState = {
  name: string;
  phone: string;
  location: string;
  buildingType: string;
  floors: string;
  dimensions: string;
  bathrooms: string;
  pipeSize: string;
  waterSource: string;
  bodyJets: string;
  showerPanels: string;
  showerSize: string;
  ceilingShowers: string;
  notes: string;
};

const EMPTY: FormState = {
  name: '',
  phone: '',
  location: '',
  buildingType: '',
  floors: '',
  dimensions: '',
  bathrooms: '',
  pipeSize: '',
  waterSource: '',
  bodyJets: '',
  showerPanels: '',
  showerSize: '',
  ceilingShowers: '',
  notes: '',
};


const questions = [
  { q: 'Number of floors', why: 'Every floor adds height the pump has to push water up (head), so taller buildings need more pressure.' },
  { q: 'Building dimensions', why: 'Longer pipe runs lose pressure through friction, which affects the head the pump must deliver.' },
  { q: 'Number of bathrooms', why: 'More bathrooms used at once means more water flow (litres per minute) the pump must supply.' },
  { q: 'Pipe size', why: 'Pipe diameter limits how much water can flow and decides the pump inlet and outlet connections.' },
  { q: 'Bath fittings', why: 'Body jets, multiple shower panels, large shower heads and ceiling (rain) showers need much higher flow and pressure than a normal shower.' },
];

const PumpSelection = () => {
  const { addLead } = useData();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const summary = () =>
    [
      'Pump selection request',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Location: ${form.location || '-'}`,
      `Building type: ${form.buildingType || '-'}`,
      `Floors: ${form.floors || '-'}`,
      `Building dimensions: ${form.dimensions || '-'}`,
      `Bathrooms: ${form.bathrooms || '-'}`,
      `Pipe size: ${form.pipeSize || '-'}`,
      `Water source: ${form.waterSource || '-'}`,
      `Body jets: ${form.bodyJets || '-'}`,
      `Shower panels: ${form.showerPanels || '-'}`,
      `Shower size: ${form.showerSize || '-'}`,
      `Ceiling (rain) showers: ${form.ceilingShowers || '-'}`,
      `Notes: ${form.notes || '-'}`,
    ].join('\n');

  const whatsappUrl = () => `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(summary())}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await addLead({
        type: 'estimate',
        name: form.name,
        phone: form.phone,
        email: '',
        productOfInterest: 'Pump selection',
        message: summary(),
      });
      setSent(true);
      setForm(EMPTY);
    } catch (err) {
      console.error('Error submitting pump selection:', err);
      if (window.confirm('We could not submit the form right now. Send these details on WhatsApp instead?')) {
        window.open(whatsappUrl(), '_blank', 'noopener');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const input =
    'w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary font-inter';
  const label = 'block text-sm font-medium text-gray-700 mb-1 font-inter';

  return (
    <div className="bg-white pt-32 pb-16">
      <Seo
        title="Grundfos Pump Selection Form | Ganga Pumps"
        description="Send your floors, bathrooms, pipe size and bath fittings. We select the right Grundfos pump, quote our best price and deliver anywhere in Karnataka."
        path="/pump-selection"
        schema={[
          localBusinessSchema(),
          webPageSchema('WebPage', '/pump-selection', 'Grundfos pump selection form', 'Send building details for a Grundfos pump recommendation.'),
          howToBuySchema(SITE_URL),
          breadcrumbSchema([{ name: 'Pump selection', path: '/pump-selection' }]),
          faqSchema(SELECTION_FAQS),
        ]}
      />

      <div className="max-w-5xl mx-auto px-4">
        <h1 className="font-playfair text-3xl sm:text-4xl font-bold text-dark mb-4">
          Pump selection: get the right Grundfos pump for your building
        </h1>
        <p className="font-inter text-lg text-gray-700 mb-10 max-w-3xl">
          Choosing a pressure pump by guesswork leads to weak showers or an oversized, noisy pump. Tell us a few
          details about your building and we will recommend the correct Grundfos model, deliver it anywhere in
          Karnataka, and Grundfos will commission it free of charge.
        </p>

        {/* Process */}
        <section aria-labelledby="process-heading" className="mb-12">
          <h2 id="process-heading" className="font-playfair text-2xl font-bold text-dark mb-6">
            How it works
          </h2>
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-xl border border-gray-200 p-4">
                <div className="text-accent font-bold font-inter mb-1">Step {i + 1}</div>
                <h3 className="font-semibold text-dark mb-1 font-inter">{s.title}</h3>
                <p className="text-sm text-gray-600 font-inter">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Why we ask */}
        <section aria-labelledby="questions-heading" className="mb-12">
          <h2 id="questions-heading" className="font-playfair text-2xl font-bold text-dark mb-4">
            What do we need to know to select a pressure pump?
          </h2>
          <p className="font-inter text-gray-700 mb-4">
            A pressure pump is sized by two numbers: the flow your building uses at peak time and the pressure (head)
            needed at the highest outlet. These five details let us work out both:
          </p>
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {questions.map((item) => (
              <div key={item.q} className="rounded-xl bg-cream/60 p-4">
                <dt className="font-semibold text-dark font-inter">{item.q}</dt>
                <dd className="text-sm text-gray-700 font-inter mt-1">{item.why}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Form */}
        <section aria-labelledby="form-heading" className="rounded-2xl border border-gray-200 shadow-lg p-6 sm:p-8">
          <h2 id="form-heading" className="font-playfair text-2xl font-bold text-dark mb-2">
            Send us your building details
          </h2>
          <p className="font-inter text-gray-600 mb-6">
            We will call you back with a recommendation. Prefer to talk?{' '}
            <a href={`tel:${BUSINESS.phone.replace(/-/g, '')}`} className="text-primary underline">
              Call {BUSINESS.phoneDisplay}
            </a>
            .
          </p>

          {sent ? (
            <div role="status" className="rounded-lg bg-green-50 border border-green-200 p-4 font-inter text-green-800">
              Thank you. We have your details and will call you back with a pump recommendation.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <fieldset className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <legend className="font-semibold text-dark font-inter mb-2 sm:col-span-3">Your details</legend>
                <div>
                  <label htmlFor="ps-name" className={label}>Name *</label>
                  <input id="ps-name" name="name" required autoComplete="name" value={form.name} onChange={onChange} className={input} />
                </div>
                <div>
                  <label htmlFor="ps-phone" className={label}>Phone *</label>
                  <input id="ps-phone" name="phone" type="tel" inputMode="tel" required autoComplete="tel" pattern="[0-9+\s-]{10,15}" value={form.phone} onChange={onChange} className={input} />
                </div>
                <div>
                  <label htmlFor="ps-location" className={label}>City / area *</label>
                  <input id="ps-location" name="location" required placeholder="e.g. Mysuru, Vijayanagar" value={form.location} onChange={onChange} className={input} />
                </div>
              </fieldset>

              <fieldset className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <legend className="font-semibold text-dark font-inter mb-2 sm:col-span-3">Building</legend>
                <div>
                  <label htmlFor="ps-type" className={label}>Building type</label>
                  <select id="ps-type" name="buildingType" value={form.buildingType} onChange={onChange} className={input}>
                    <option value="">Select</option>
                    {BUILDING_TYPES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="ps-floors" className={label}>Number of floors *</label>
                  <input id="ps-floors" name="floors" type="number" min={1} max={60} required value={form.floors} onChange={onChange} className={input} />
                </div>
                <div>
                  <label htmlFor="ps-dimensions" className={label}>Building dimensions</label>
                  <input id="ps-dimensions" name="dimensions" placeholder="e.g. 30 × 40 ft" value={form.dimensions} onChange={onChange} className={input} />
                </div>
                <div>
                  <label htmlFor="ps-bathrooms" className={label}>Number of bathrooms *</label>
                  <input id="ps-bathrooms" name="bathrooms" type="number" min={1} max={500} required value={form.bathrooms} onChange={onChange} className={input} />
                </div>
                <div>
                  <label htmlFor="ps-pipe" className={label}>Pipe size</label>
                  <select id="ps-pipe" name="pipeSize" value={form.pipeSize} onChange={onChange} className={input}>
                    <option value="">Select</option>
                    {PIPE_SIZES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="ps-source" className={label}>Water comes from</label>
                  <select id="ps-source" name="waterSource" value={form.waterSource} onChange={onChange} className={input}>
                    <option value="">Select</option>
                    {WATER_SOURCES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </fieldset>

              <fieldset className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                <legend className="font-semibold text-dark font-inter mb-2 sm:col-span-4">Bath fittings</legend>
                <div>
                  <label htmlFor="ps-jets" className={label}>Body jets</label>
                  <input id="ps-jets" name="bodyJets" type="number" min={0} value={form.bodyJets} onChange={onChange} className={input} />
                </div>
                <div>
                  <label htmlFor="ps-panels" className={label}>Shower panels</label>
                  <input id="ps-panels" name="showerPanels" type="number" min={0} value={form.showerPanels} onChange={onChange} className={input} />
                </div>
                <div>
                  <label htmlFor="ps-size" className={label}>Shower size</label>
                  <input id="ps-size" name="showerSize" placeholder='e.g. 8" or 12"' value={form.showerSize} onChange={onChange} className={input} />
                </div>
                <div>
                  <label htmlFor="ps-ceiling" className={label}>Ceiling (rain) showers</label>
                  <input id="ps-ceiling" name="ceilingShowers" type="number" min={0} value={form.ceilingShowers} onChange={onChange} className={input} />
                </div>
              </fieldset>

              <div>
                <label htmlFor="ps-notes" className={label}>Anything else?</label>
                <textarea id="ps-notes" name="notes" rows={3} maxLength={1000} value={form.notes} onChange={onChange} className={input} placeholder="Current problem, existing pump, preferred model…" />
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-primary text-white px-6 py-3 rounded-md font-inter font-medium hover:bg-dark transition-colors disabled:opacity-60"
                >
                  {submitting ? 'Sending…' : 'Get my pump recommendation'}
                </button>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#25D366] text-[#128C7E] px-6 py-3 rounded-md font-inter font-medium hover:bg-[#25D366]/10"
                >
                  <FaWhatsapp aria-hidden="true" /> Send on WhatsApp instead
                </a>
              </div>
            </form>
          )}
        </section>

        <p className="font-inter text-gray-700 mt-10 flex items-center gap-2">
          <Phone size={18} className="text-accent" aria-hidden="true" />
          Questions? Call {BUSINESS.phoneDisplay}, {BUSINESS.hoursDisplay}. Or browse our{' '}
          <Link to="/products" className="text-primary underline">Grundfos pumps</Link>.
        </p>

        <FaqList faqs={SELECTION_FAQS} className="mt-12" />
      </div>
    </div>
  );
};

export default PumpSelection;
