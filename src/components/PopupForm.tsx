import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { useData } from '../context/DataContext';
import { BUSINESS } from '../data/business';

// ---- Popup timing (change these numbers to adjust) ----
// Opens after the visitor has been on the site this many seconds.
const SHOW_AFTER_SECONDS = 30;
// After the visitor closes it, it stays hidden for this many hours.
const HIDE_AFTER_CLOSE_HOURS = 24;
// After the visitor submits it, it stays hidden for this many days.
const HIDE_AFTER_SUBMIT_DAYS = 30;
// Never shown on these pages (they already have a form).
const EXCLUDED_PATHS = ['/contact', '/admin', '/pump-selection'];

const HIDE_UNTIL_KEY = 'gp_popup_hidden_until';

const isHidden = () => {
  try {
    return Date.now() < Number(window.localStorage.getItem(HIDE_UNTIL_KEY) || 0);
  } catch {
    return false;
  }
};

const hideFor = (ms: number) => {
  try {
    window.localStorage.setItem(HIDE_UNTIL_KEY, String(Date.now() + ms));
  } catch {
    /* storage unavailable: ignore */
  }
};

const PopupForm = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', productOfInterest: '' });
  const { addLead } = useData();
  const { pathname } = useLocation();
  const firstFieldRef = useRef<HTMLInputElement>(null);

  const excluded = EXCLUDED_PATHS.some((p) => pathname.startsWith(p));

  // A single timer that counts time on the site (it keeps running across page changes).
  useEffect(() => {
    if (excluded || isHidden()) return;
    const timer = window.setTimeout(() => setIsVisible(true), SHOW_AFTER_SECONDS * 1000);
    return () => window.clearTimeout(timer);
  }, [excluded]);

  const close = () => {
    setIsVisible(false);
    hideFor(HIDE_AFTER_CLOSE_HOURS * 60 * 60 * 1000);
  };

  // Focus the first field when opened; Escape closes
  useEffect(() => {
    if (!isVisible) return;
    firstFieldRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isVisible]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await addLead({
        type: 'popup',
        name: formData.name,
        phone: formData.phone,
        productOfInterest: formData.productOfInterest,
        email: '',
        message: '',
      });
      setIsVisible(false);
      hideFor(HIDE_AFTER_SUBMIT_DAYS * 24 * 60 * 60 * 1000);
      alert('Thank you! We will call you back within 1 hour during opening hours.');
    } catch (err) {
      console.error('Error submitting lead:', err);
      const text = `Callback request\nName: ${formData.name}\nPhone: ${formData.phone}\nInterested in: ${formData.productOfInterest || '-'}`;
      if (window.confirm('We could not submit the form right now. Send your request on WhatsApp instead?')) {
        window.open(`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (!isVisible || excluded) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 sm:p-4"
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-title"
        className="bg-white rounded-t-2xl sm:rounded-lg p-6 sm:p-8 max-w-md w-full relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <X size={24} />
        </button>

        <h2 id="popup-title" className="font-playfair text-2xl font-bold text-dark mb-2">
          Need help choosing a pump?
        </h2>
        <p className="font-inter text-gray-600 mb-6">
          Leave your number. Our pump expert will call you back within 1 hour during opening hours.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="popup-name" className="font-inter block text-sm font-medium text-gray-700 mb-1">
              Name *
            </label>
            <input
              ref={firstFieldRef}
              id="popup-name"
              type="text"
              name="name"
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label htmlFor="popup-phone" className="font-inter block text-sm font-medium text-gray-700 mb-1">
              Phone number *
            </label>
            <input
              id="popup-phone"
              type="tel"
              name="phone"
              autoComplete="tel"
              inputMode="tel"
              pattern="[0-9+\s-]{10,15}"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label htmlFor="popup-product" className="font-inter block text-sm font-medium text-gray-700 mb-1">
              What do you need?
            </label>
            <select
              id="popup-product"
              name="productOfInterest"
              value={formData.productOfInterest}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Select a category</option>
              <option value="Pressure Boosting">Pressure boosting</option>
              <option value="Water Transfer">Water transfer</option>
              <option value="Submersible / Borewell">Submersible / borewell</option>
              <option value="Pressure Tank">Pressure tank</option>
              <option value="Circulation Pumps">Circulation pumps</option>
              <option value="Drainer Pumps">Drainer pumps</option>
              <option value="Lifting Stations">Lifting stations</option>
              <option value="Control Panels">Control panels</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-dark transition-colors font-inter font-medium disabled:opacity-60"
          >
            {submitting ? 'Sending…' : 'Request a call back'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PopupForm;
