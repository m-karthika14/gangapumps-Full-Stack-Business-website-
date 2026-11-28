export interface Faq {
  q: string;
  a: string;
}

/** Visible FAQ block (pair it with faqSchema(faqs) in the page's <Seo schema>). */
const FaqList = ({ faqs, heading = 'Frequently asked questions', className = '' }: { faqs: Faq[]; heading?: string; className?: string }) => (
  <section aria-labelledby="faq-list-heading" className={`font-inter text-dark ${className}`}>
    <h2 id="faq-list-heading" className="font-playfair text-2xl sm:text-3xl font-bold">{heading}</h2>
    <div className="mt-5 space-y-5">
      {faqs.map((f) => (
        <div key={f.q}>
          <h3 className="font-semibold text-lg">{f.q}</h3>
          <p className="speakable text-gray-700 mt-1 leading-relaxed">{f.a}</p>
        </div>
      ))}
    </div>
  </section>
);

export default FaqList;
