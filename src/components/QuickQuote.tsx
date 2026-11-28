import React, { useId, useState } from 'react';
import { Clock, ShieldCheck, Truck } from 'lucide-react';
import { useData } from '../context/DataContext';
import { BUSINESS } from '../data/business';

/**
 * Short quote form shown near the top of key pages: name, phone, area and what they need.
 * Saves the lead; if saving fails, opens WhatsApp with the details so no enquiry is lost.
 */
const QuickQuote = ({ product, className = '' }: { product?: string; className?: string }) => {
  const { addLead } = useData();
  const id = useId();
  const [form, setForm] = useState({ name: '', phone: '', area: '', need: product ?? '' });
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');

  const set = (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState('sending');
    const message = `Area: ${form.area || '-'}\nNeeds: ${form.need || '-'}\nPage: ${window.location.pathname}`;
    try {
      await addLead({ type: 'estimate', name: form.name, phone: form.phone, email: '', message, productOfInterest: form.need });
      setState('sent');
    } catch {
      const text = `Hi Ganga Pumps, I would like a price.\nName: ${form.name}\nPhone: ${form.phone}\n${message}`;
      window.open(`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      setState('idle');
    }
  };

  const input =
    'w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-dark focus:outline-none focus:ring-2 focus:ring-primary';

  return (
    <section aria-labelledby={`${id}-h`} className={`rounded-2xl bg-dark text-white p-5 sm:p-6 font-inter ${className}`}>
      <h2 id={`${id}-h`} className="font-playfair text-xl sm:text-2xl font-bold">Get our best price</h2>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-white/85">
        <li className="flex items-center gap-1.5"><Clock size={15} className="text-accent" aria-hidden="true" />{BUSINESS.promises.reply}</li>
        <li className="flex items-center gap-1.5"><Truck size={15} className="text-accent" aria-hidden="true" />{BUSINESS.promises.delivery}</li>
        <li className="flex items-center gap-1.5"><ShieldCheck size={15} className="text-accent" aria-hidden="true" />{BUSINESS.promises.warranty}</li>
      </ul>

      {state === 'sent' ? (
        <p className="mt-4 rounded-lg bg-white/10 p-4" role="status">
          Thank you. We will call you within 1 hour during opening hours ({BUSINESS.hoursDisplay}).
        </p>
      ) : (
        <form onSubmit={submit} className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="text-sm">
            <span className="block mb-1">Your name *</span>
            <input name="name" required autoComplete="name" value={form.name} onChange={set} className={input} />
          </label>
          <label className="text-sm">
            <span className="block mb-1">Phone number *</span>
            <input
              name="phone"
              type="tel"
              required
              inputMode="tel"
              autoComplete="tel"
              pattern="[0-9+\s-]{10,15}"
              value={form.phone}
              onChange={set}
              className={input}
            />
          </label>
          <label className="text-sm">
            <span className="block mb-1">Area or city</span>
            <input name="area" autoComplete="address-level2" value={form.area} onChange={set} className={input} />
          </label>
          <label className="text-sm">
            <span className="block mb-1">What do you need?</span>
            <input name="need" placeholder="e.g. pump for a 3-floor house" value={form.need} onChange={set} className={input} />
          </label>
          <button
            type="submit"
            disabled={state === 'sending'}
            className="sm:col-span-2 bg-accent text-dark font-bold px-6 py-3 rounded-lg hover:bg-[#e8b968] disabled:opacity-60"
          >
            {state === 'sending' ? 'Sending…' : 'Get my price'}
          </button>
        </form>
      )}
    </section>
  );
};

export default QuickQuote;
