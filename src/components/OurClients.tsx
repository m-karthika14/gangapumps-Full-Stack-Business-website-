import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';

const OurClients = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const images = [
    { src: '/one.avif', w: 400, h: 225 },
    { src: '/two.avif', w: 1199, h: 1363 },
    { src: '/three.avif', w: 768, h: 432 },
    { src: '/four.avif', w: 720, h: 405 },
  ];

  const mobileImages = ['/onem1.avif', '/twom1.avif', '/threem1.avif', '/fourm1.jpg'].map((src) => ({ src, w: 225, h: 150 }));

  const collageStyles = [
    { container: 'absolute top-0 left-0 w-6/12 z-10', rotation: 'transform -rotate-6' },
    { container: 'absolute top-8 right-0 w-6/12 z-20', rotation: 'transform rotate-4' },
    { container: 'absolute bottom-8 left-8 w-6/12 z-0', rotation: 'transform rotate-2' },
    { container: 'absolute bottom-0 right-8 w-6/12 z-20', rotation: 'transform -rotate-3' },
  ];

  const mobileCollageStyles = [
    { rotation: 'transform -rotate-3' },
    { rotation: 'transform rotate-3' },
    { rotation: 'transform rotate-2' },
    { rotation: 'transform -rotate-2' },
  ];

  return (
    <section ref={ref} className="bg-white py-6 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Text + Collage */}
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 px-4 md:px-12">
          {/* Text */}
          <div className={`flex-1 z-40 transition-all duration-1000 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <h2 
              className="text-4xl sm:text-5xl font-bold font-playfair mb-4 tracking-tight"
              style={{ color: '#0e324c' }}
            >
              <Link to="/submersible-pumps-bangalore" className="no-underline text-inherit">Trusted Pump Suppliers in Bangalore</Link>
            </h2>
            <p className="text-lg text-dark mb-6 font-inter max-w-xl leading-relaxed">
              We help you pick the right Grundfos pump over the phone, deliver it to your site anywhere in Karnataka, and Grundfos commissions every pressure booster free of charge. Trusted by 10,000+ customers since 2006.
            </p>
            <Link
  to="/about"
  className="bg-accent text-dark px-8 py-4 rounded-xl shadow-lg shadow-accent/40 hover:bg-opacity-90 transition-all duration-300 font-semibold text-lg hover:shadow-accent/60"
>
  About Ganga Pumps
</Link>
          </div>

          {/* Collage - Desktop */}
          <div className={`flex-1 relative h-[550px] w-full transition-all duration-1000 delay-300 hidden md:block ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            {images.map(({ src, w, h }, i) => (
              <div key={i} className={`${collageStyles[i].container} ${collageStyles[i].rotation}`}>
                <div className="relative bg-dark p-2 pb-4 rounded-md shadow-2xl">
                  <img
                    src={src}
                    width={w}
                    height={h}
                    alt=""
                    className="w-full h-56 object-cover rounded-sm"
                    loading="lazy"
                  />
                  <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-5 h-5 bg-dark rounded-full shadow-inner border-2 border-gray-200"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Collage - Mobile */}
        <div className={`mt-12 md:hidden transition-all duration-1000 delay-300 px-4 ${inView ? 'opacity-100' : 'opacity-0'}`}>
          <div className="grid grid-cols-2 gap-4">
            {mobileImages.map(({ src, w, h }, i) => (
              <div key={i} className={`${mobileCollageStyles[i].rotation}`}>
                <div className="relative bg-dark p-2 pb-4 rounded-md shadow-2xl">
                  <img
                    src={src}
                    width={w}
                    height={h}
                    alt=""
                    className="w-full aspect-square sm:aspect-[4/3] object-cover rounded-sm"
                    loading="lazy"
                  />
                  <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-5 h-5 bg-dark rounded-full shadow-inner border-2 border-gray-200"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Authorised Dealers Section */}
        <div className="mt-12 px-4 md:px-12">
          <div className="flex flex-col md:flex-row items-start justify-between gap-1 md:gap-24">
            {/* Left - Text */}
            <div className="w-full md:w-1/3 text-left">
              <h2 
                className="text-4xl sm:text-5xl font-bold font-playfair mb-4 tracking-tight"
                style={{ color: '#0e324c' }}
              >
                Authorised Grundfos Dealer &amp; Distributor
              </h2>
              <p className="text-base sm:text-lg text-dark font-inter leading-relaxed">
                Founded in 2006, we are an authorised dealer and distributor for Grundfos's Domestic Building Service range, so our customers get distributor pricing. We are listed on{' '}
                <a
                  href="https://www.grundfos.com/in/contact/where-to-buy/DBS-regional-distributors-list/DBS-southern-distributors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline"
                >
                  Grundfos India's official distributor page
                </a>
                . Winner of the All India Highest Growth Award.
              </p>
            </div>

            {/* Right - Logo */}
            <div className="w-full md:w-2/3 flex justify-center md:justify-start items-center">
              <img
                src="/grundfos.avif"
                width={577}
                height={433}
                alt="Grundfos logo"
                className="h-40 object-contain hidden md:block"
                loading="lazy"
              />
              <img
                src="/grundfosm1.avif"
                width={192}
                height={144}
                alt="Grundfos logo"
                className="h-28 object-contain md:hidden"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurClients;
