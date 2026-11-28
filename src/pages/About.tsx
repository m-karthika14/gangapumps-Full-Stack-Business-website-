import { Link } from 'react-router-dom';
import { BUSINESS, localBusinessSchema, webPageSchema } from '../data/business';
import Seo, { breadcrumbSchema, faqSchema } from '../components/Seo';

const ABOUT_FAQS = [
  { q: 'Who is Ganga Electrical & Hardwares?', a: 'A Bengaluru pump business on Magadi Road, founded in 2006, and an authorised Grundfos dealer and distributor for the Domestic Building Service range. More than 10,000 customers have bought pumps from us.' },
  { q: 'What do you sell?', a: 'Only Grundfos: the complete Domestic Building Service range of 30 products, from SCALA2 and CM pressure boosters to SP borewell pumps, circulators, drainage pumps, lifting stations and pump controllers.' },
  { q: 'Do you install or service pumps?', a: 'No. We select and deliver the pump. Your plumber installs it, Grundfos commissions every pressure booster free of charge, and warranty service is handled by Grundfos.' },
  { q: 'What awards have you received?', a: 'The All India Highest Growth Award from Grundfos, presented at the Grundfos DBS Premier League (GDPL) 2026.' },
  { q: 'Where do you deliver?', a: 'Anywhere in Karnataka. Pump selection is done by phone or WhatsApp, so customers outside Bengaluru do not need to visit the shop.' },
];

const aboutPageSchema = webPageSchema('AboutPage', '/about', 'About Ganga Electrical & Hardwares', 'Authorised Grundfos dealer and distributor in Bengaluru since 2006.');

const About = () => {
  return (
    <div>
      {/* SEO Helmet Meta Tags */}
      <Seo
        title="About Ganga Electrical & Hardwares | Since 2006"
        description="Authorised Grundfos dealer and distributor on Magadi Road, Bengaluru since 2006. 10,000+ customers, All India Highest Growth Award, delivery across Karnataka."
        path="/about"
        schema={[localBusinessSchema(), aboutPageSchema, breadcrumbSchema([{ name: 'About', path: '/about' }]), faqSchema(ABOUT_FAQS)]}
      />

      {/* Hero Banner */}
      <div className="relative bg-cover bg-center h-[75vh]">
        <picture>
          <source srcSet="/aboutusm.avif" media="(max-width: 640px)" />
          <img
            src="/aboutus.avif"
            alt="About Ganga Electrical & Hardwares"
            loading="eager"
            {...{ fetchpriority: "high" }}
            width={1920}
            height={900}
            className="w-full h-full object-cover"
          />
        </picture>
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center h-full text-white text-center px-4 z-10" style={{ top: '60%', transform: 'translateY(-40%)', position: 'absolute' }}>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">About Ganga Electrical &amp; Hardwares</h1>
          <p className="speakable text-lg max-w-2xl">
            Authorised Grundfos dealer and distributor in Bengaluru since 2006.
          </p>
        </div>
      </div>

      {/* Reference Design Section */}
      {/* Changed py-20 to py-12 to make section smaller vertically */}
      <div className="bg-dark min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <h2 className="text-4xl lg:text-6xl font-bold text-white leading-tight">
                The right <span className="text-accent">Grundfos pump</span> for your building,{' '}
                <span className="text-accent">delivered</span> anywhere in Karnataka
              </h2>

              <div className="space-y-6 text-white">
                <p className="text-lg">
                  Ganga Electrical &amp; Hardwares was founded in 2006 on Magadi Road, Bengaluru. We are an authorised dealer and distributor for Grundfos&apos;s Domestic Building Service range, which means our customers get distributor pricing on genuine stock: pressure booster pumps, twin booster systems, shower boosters, submersible pumps, circulators, drainage pumps and controllers. More than 10,000 customers have bought from us.
                </p>

                <p className="text-lg">
                  Our job is pump selection. We ask about your building over the phone, recommend the correct Grundfos model and deliver it to your site. Grundfos&apos;s own service team then commissions every pressure booster (sets the pressure) free of charge. We have won the All India Highest Growth Award.
                </p>
              </div>
            </div>

            {/* Right Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {/* Experience Card */}
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 shadow-xl rounded-3xl p-8 text-center text-white">
                <div className="w-16 h-16 bg-blue-200/20 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                  <div className="w-8 h-8 border-2 border-cyan-400 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                  </div>
                </div>
                <div className="text-3xl font-bold text-white mb-2">2006</div>
                <div className="text-white/80">Founded</div>
              </div>

              {/* Happy Clients Card */}
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 shadow-xl rounded-3xl p-8 text-center text-white">
                <div className="w-16 h-16 bg-yellow-100/10 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm shadow-inner">
                  <span className="text-yellow-300 text-2xl">👥</span>
                </div>
                <div className="text-3xl font-bold text-white mb-2">10,000+</div>
                <div className="text-white/80">Customers served</div>
              </div>

              {/* Guarantee Card */}
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 shadow-xl rounded-3xl p-8 text-center text-white">
                <div className="w-16 h-16 bg-green-100/10 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm shadow-inner">
                  <span className="text-green-300 text-2xl">🛡️</span>
                </div>
                <div className="text-3xl font-bold text-white mb-2">Grundfos</div>
                <div className="text-white/80">Authorised dealer &amp; distributor</div>
              </div>

              {/* Coverage Card */}
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 shadow-xl rounded-3xl p-8 text-center text-white">
                <div className="w-16 h-16 bg-purple-100/10 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm shadow-inner">
                  <span className="text-purple-300 text-2xl">📍</span>
                </div>
                <div className="text-3xl font-bold text-white mb-2">Award</div>
                <div className="text-white/80">All India Highest Growth</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Working Process Section */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-dark mb-4">
              How buying a pump from us <span className="text-primary">works</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              From your first call to a commissioned pump, in five steps.
            </p>
          </div>

          <div className="relative">
            {/* Connecting line between icons */}
            <div className="hidden lg:block absolute top-[50px] left-[10%] right-[10%] h-0.5 bg-accent z-0"></div>

            <div className="flex flex-col lg:flex-row justify-between items-start gap-12 text-center relative z-10">
              {[
                { number: '01', icon: '📞', title: 'Call us', desc: 'Call or WhatsApp +91 98455 53322, or send the pump selection form.' },
                { number: '02', icon: '📐', title: 'Pump selection', desc: 'We ask about floors, building size, bathrooms, pipe size and bath fittings, then recommend the right Grundfos model.' },
                { number: '03', icon: '💳', title: 'Confirm and pay', desc: 'You confirm the pump and pay. We then quote the delivery charge to your location.' },
                { number: '04', icon: '🚚', title: 'Delivery to your site', desc: 'We deliver to your address anywhere in Karnataka. Delivery charges apply.' },
                { number: '05', icon: '✅', title: 'Free commissioning', desc: "Grundfos's service team sets the pressure on your booster pump free of charge." }
              ].map((step, index) => (
                <div key={index} className="flex-1 relative">
                  <div className="relative mb-6 z-10">
                    <div className="w-20 h-20 bg-dark rounded-full flex items-center justify-center mx-auto text-2xl border-4 border-white shadow-lg">
                      {step.icon}
                    </div>
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-5xl font-bold text-dark-1000 opacity-20">
                      {step.number}
                    </div>
                  </div>
                  <h3 className="font-bold text-lg text-dark mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed px-2">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    {/* Service Coverage Section */}
<div className="bg-dark py-20">
  <div className="max-w-7xl mx-auto px-4 text-center">
    {/* Heading */}
    <div className="flex flex-col items-center mb-12">
      <div className="text-blue-600 text-5xl mb-3 animate-bounce">📍</div>
      <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
        Pumps delivered across <span className="text-accent">Karnataka</span>
      </h2>
      <p className="max-w-2xl text-white/90 text-lg">
        Our shop is on Magadi Road, Bengaluru, and we deliver Grundfos pumps to homes, apartments and buildings anywhere in Karnataka.
      </p>
    </div>

    {/* Cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
      
      {/* Residential */}
      <div className="group bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-8 flex flex-col items-center shadow-2xl shadow-blue-500/30 transition duration-300 transform hover:scale-[1.03]">
        <div className="w-16 h-16 bg-blue-500/30 rounded-full flex items-center justify-center mb-5 shadow-lg shadow-blue-400/50">
          <span className="text-blue-300 text-3xl">💧</span>
        </div>
        <h3 className="text-2xl font-bold text-white mb-2 text-blue-200 transition">Residential</h3>
        <p className="text-white/80 text-base text-center leading-relaxed">
          Pressure boosters for houses and villas: SCALA2, CM series and UPA shower boosters.
        </p>
      </div>

      {/* Commercial */}
      <div className="group bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-8 flex flex-col items-center shadow-2xl shadow-yellow-500/30 transition duration-300 transform hover:scale-[1.03]">
        <div className="w-16 h-16 bg-yellow-500/30 rounded-full flex items-center justify-center mb-5 shadow-lg shadow-yellow-400/50">
          <span className="text-yellow-200 text-3xl">⚙️</span>
        </div>
        <h3 className="text-2xl font-bold text-white mb-2 text-yellow-100 transition">Commercial</h3>
        <p className="text-white/80 text-base text-center leading-relaxed">
          Twin booster systems (CM Twin, CMBE Twin) for apartments, hotels, schools and offices.
        </p>
      </div>

      {/* Industrial */}
      <div className="group bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-8 flex flex-col items-center shadow-2xl shadow-green-500/30 transition duration-300 transform hover:scale-[1.03]">
        <div className="w-16 h-16 bg-green-500/30 rounded-full flex items-center justify-center mb-5 shadow-lg shadow-green-400/50">
          <span className="text-green-300 text-3xl">🛠️</span>
        </div>
        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-green-100 transition">Water source &amp; drainage</h3>
        <p className="text-white/80 text-base text-center leading-relaxed">
          SP borewell and SmART SUB openwell pumps, drainage pumps and Sololift2 for basements.
        </p>
      </div>
    </div>
  </div>
</div>



      <section aria-labelledby="about-faq" className="bg-white py-16 font-inter text-dark">
        <div className="max-w-5xl mx-auto px-4">
          <h2 id="about-faq" className="font-playfair text-3xl font-bold">Ganga Electrical &amp; Hardwares at a glance</h2>
          <div className="mt-8 space-y-6">
            {ABOUT_FAQS.map((f) => (
              <div key={f.q}>
                <h3 className="font-semibold text-lg">{f.q}</h3>
                <p className="text-gray-700 mt-1 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
          <p className="mt-8">
            <Link to="/awards" className="text-primary font-semibold underline">See the award photo</Link>
            {' · '}
            <a href={BUSINESS.grundfosListing} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold underline">
              Grundfos India distributor list
            </a>
            {' · '}
            <Link to="/reviews" className="text-primary font-semibold underline">Customer reviews</Link>
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
