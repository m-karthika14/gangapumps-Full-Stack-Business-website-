import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useInView } from 'react-intersection-observer';
import { BUSINESS } from '../data/business';

const faqs: Array<{ question: string; answerText: string; answerJSX?: React.ReactNode }> = [
  {
    question: 'How do I buy a pump from Ganga Pumps?',
    answerText:
      'Call +91 98455 53322 or WhatsApp +91 99860 82495. We ask about your building and suggest the right Grundfos pump. After you confirm and pay, we deliver it to your site (delivery charges apply). Grundfos then sets the pressure on pressure boosters for free.',
  },
  {
    question: 'What details do you need to select a pressure pump?',
    answerText:
      'The number of floors, the size of the building, the number of bathrooms, the pipe size and your bath fittings: body jets, shower panels, shower size and any ceiling (rain) showers. These tell us how much water and pressure you need.',
    answerJSX: (
      <>
        The number of floors, the building dimensions, the number of bathrooms, the pipe size, and your bath
        fittings: body jets, number of shower panels, shower size and any ceiling (rain) showers. You can send
        these using our{' '}
        <Link to="/pump-selection" className="underline text-accent">pump selection form</Link>.
      </>
    ),
  },
  {
    question: 'Is pressure setting free?',
    answerText:
      'Yes. After the pump is fitted, a Grundfos service engineer visits your site and sets the pressure on every Grundfos pressure booster we supply. This is free. It is also called commissioning.',
  },
  {
    question: 'Do you install the pump?',
    answerText:
      'No. We choose and deliver the pump. Your plumber or electrician fits it. Grundfos then sets the pressure on pressure boosters for free and handles all warranty service.',
  },
  {
    question: 'Do you deliver outside Bangalore?',
    answerText:
      'Yes. In Bengaluru we deliver the same day. We also deliver anywhere in Karnataka. The delivery charge depends on your location, and we tell you the charge after you pay for the pump.',
  },
  {
    question: 'How fast do you reply to enquiries?',
    answerText: 'Within 1 hour during opening hours (Monday to Saturday, 9:00 AM to 7:30 PM). Call +91 98455 53322 or WhatsApp +91 99860 82495.',
  },
  {
    question: 'Are your products under warranty?',
    answerText: 'Yes. Every pump is a genuine Grundfos pump and comes with a 2-year warranty.',
  },
  {
    question: 'Are you an authorised Grundfos distributor?',
    answerText:
      'Yes. Ganga Electrical & Hardwares has been an authorised Grundfos distributor since 2006. We are on Grundfos India\'s official list of distributors for South India.',
    answerJSX: (
      <>
        Yes. Founded in 2006, we are an authorised Grundfos distributor for the Domestic Building Service
        range, listed on{' '}
        <a href={BUSINESS.grundfosListing} target="_blank" rel="noopener noreferrer" className="underline text-accent">
          Grundfos India&apos;s distributor page
        </a>
        . See our{' '}
        <Link to="/grundfos-distributor-bangalore" className="underline text-accent">Grundfos distributor page</Link>.
      </>
    ),
  },
  {
    question: 'Where can I get the best price on Grundfos pumps in Bangalore?',
    answerText:
      'From an authorised Grundfos distributor. Ganga Electrical & Hardwares on Magadi Road, Bengaluru, buys directly from Grundfos. So you get genuine pumps at distributor prices, with the full Grundfos warranty. Call +91 98455 53322 or WhatsApp +91 99860 82495 for our best price.',
  },
  {
    question: 'Why are prices not shown on the website?',
    answerText:
      'The right pump depends on your building, and Grundfos changes its prices from time to time. So we first choose the right model with you. Then we give you our best price on a call or on WhatsApp.',
  },
  {
    question: 'What is the best pressure pump for a home?',
    answerText:
      'For most houses, a Grundfos SCALA2 or a CM booster with a pressure tank works well. For one weak shower, a small UPA booster is enough. Bigger buildings need a CM Twin or CMBE Twin booster. We confirm the model after we know about your building.',
  },
  {
    question: 'How do I increase water pressure in an apartment?',
    answerText:
      'First, clean any blocked filters and check that the overhead tank is full. If the top floors still get weak water flow, fit a pressure booster pump of the right size after the tank. Call us and we will help you choose one.',
  },
  {
    question: 'Which areas do you deliver to?',
    answerText:
      'Every part of Bengaluru, including Whitefield, HSR Layout, BTM Layout, Electronic City, Marathahalli, Rajajinagar and Yelahanka, and any address in Karnataka, including Mysuru, Tumakuru, Hubballi-Dharwad, Belagavi and Mangaluru.',
    answerJSX: (
      <div>
        Every part of Bengaluru, including Whitefield, HSR Layout, BTM Layout, Electronic City, Marathahalli, Rajajinagar
        and Yelahanka, and any address in Karnataka, including Mysuru, Tumakuru, Hubballi-Dharwad, Belagavi and
        Mangaluru. See{' '}
        <Link to="/pressure-pumps-bangalore" className="underline text-accent">pressure pumps in Bangalore</Link>.
      </div>
    ),
  },
];

const colors = {
  cream: '#F3F3E0',
  primary: '#27548A',
  dark: '#183B4E',
  accent: '#DDA853',
};

// Individual FAQ item as separate component so hooks can be used safely per item
const FAQItem: React.FC<{
  faq: { question: string; answerText: string; answerJSX?: React.ReactNode };
  index: number;
  openIndex: number | null;
  toggleFAQ: (index: number) => void;
  colors: typeof colors;
}> = ({ faq, index, openIndex, toggleFAQ, colors }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 ${
        inView ? 'animate-fade-up' : 'opacity-0 translate-y-5'
      }`}
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2), inset 0 0 0.5px rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        color: colors.cream,
      }}
    >
      <button
        onClick={() => toggleFAQ(index)}
        className="flex justify-between items-center w-full text-left p-4 font-inter text-sm sm:text-base font-medium bg-transparent transition-all duration-300"
        aria-expanded={openIndex === index}
        aria-controls={`faq-answer-${index}`}
      >
        {faq.question}
        <span className="ml-3">
          {openIndex === index ? (
            <ChevronUp size={18} color={colors.cream} />
          ) : (
            <ChevronDown size={18} color={colors.cream} />
          )}
        </span>
      </button>
      <div
        id={`faq-answer-${index}`}
        className={`speakable overflow-hidden px-4 text-sm sm:text-base font-inter transition-all duration-300 ease-in-out ${
          openIndex === index ? 'max-h-40 py-2 opacity-100' : 'max-h-0 py-0 opacity-0'
        }`}
      >
        {faq.answerJSX ? faq.answerJSX : faq.answerText}
      </div>
    </div>
  );
};

const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(prev => (prev === index ? null : index));
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answerText,
      },
    })),
  };

  return (
    <>
      <Helmet>


        {/* FAQ structured data for SEO */}
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <style>{`
        @keyframes fade-up {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up {
          animation: fade-up 0.6s ease-out forwards;
        }
      `}</style>

      <section
        className="w-screen bg-white py-10 relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] overflow-hidden"
        aria-label="Frequently Asked Questions"
      >
        <div
          className="w-full max-w-4xl mx-auto rounded-2xl px-4 sm:px-5 md:px-6 py-8 sm:py-10"
          style={{
            backgroundColor: colors.dark,
            color: colors.cream,
            border: '1px solid rgba(255, 255, 255, 0.3)',
            boxShadow: '0 6px 20px rgba(0, 0, 0, 0.3)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
          }}
        >
          <div className="flex flex-col items-center text-center mb-8 px-2">
            <h2 className="text-2xl sm:text-3xl font-playfair font-bold tracking-tight drop-shadow">
              Frequently Asked <br className="sm:hidden" /> Questions
            </h2>
            <p className="mt-2 text-sm sm:text-base font-inter max-w-2xl">
              How pump selection, delivery and free Grundfos pressure setting work.
            </p>
          </div>

          <div className="mt-4 space-y-3 px-1">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                faq={faq}
                index={index}
                openIndex={openIndex}
                toggleFAQ={toggleFAQ}
                colors={colors}
              />
            ))}
          </div>

          <div className="mt-10 text-center px-2">
            <p className="font-playfair text-sm sm:text-base mb-2">Chat with us on WhatsApp</p>
            <a
              href="https://wa.me/919986082495?text=Please%20fill%20in%20your%20details%3A%0AName%20-%20%0APhone%20Number%20-%20%0AProduct/Request%20-%20"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-[#128C4B] text-white font-inter px-4 py-2 rounded-full shadow-md hover:scale-105 transition-transform duration-300 text-sm"
            >
              <FaWhatsapp className="mr-2" size={18} />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default FaqSection;
