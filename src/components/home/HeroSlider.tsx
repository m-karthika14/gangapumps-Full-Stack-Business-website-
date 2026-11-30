import { useEffect, useState } from 'react';

// Header slider on the homepage. Add a slide by adding an entry here (image goes in /public).
const SLIDES = [
  {
    src: '/awards/grundfos-award-ganga-electrical.webp',
    width: 1280,
    height: 720,
    alt: 'Ganga Electrical & Hardwares team receiving the All India Highest Growth Award from Grundfos',
    kicker: 'Awarded by Grundfos · 2026',
    title: 'All India Highest Growth Award',
  },
  {
    src: '/awards/grundfos-trophies.webp',
    width: 1280,
    height: 720,
    alt: 'Grundfos awards received by Ganga Electrical & Hardwares, Bangalore',
    kicker: 'Awarded by Grundfos',
    title: 'Our Grundfos awards',
  },
  {
    src: '/awards/grundfos-award-stage-1.webp',
    width: 1280,
    height: 720,
    alt: 'Ganga Electrical & Hardwares team on stage at a Grundfos event',
    kicker: 'Recognised by Grundfos',
    title: 'Ganga Electrical & Hardwares',
  },
  {
    src: '/awards/grundfos-award-stage-2.webp',
    width: 1280,
    height: 720,
    alt: 'Ganga Electrical & Hardwares receiving a Grundfos award',
    kicker: 'Recognised by Grundfos',
    title: 'Bangalore, Karnataka',
  },
  {
    src: '/awards/ganga-electrical-shop-magadi-road.webp',
    width: 1280,
    height: 720,
    alt: 'Ganga Electrical & Hardwares shop with Grundfos board, Sajjepalya, Magadi Road, Bengaluru',
    kicker: 'Visit our shop',
    title: 'Magadi Road, Bengaluru',
  },
  {
    src: '/four.avif',
    width: 720,
    height: 405,
    alt: 'Grundfos CM booster pump with Pressure Manager',
    kicker: 'Free with every Grundfos pressure booster',
    title: 'Pressure setting by Grundfos'
  },
];

const INTERVAL_MS = 5000;

const HeroSlider = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduceMotion) return;
    const t = window.setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), INTERVAL_MS);
    return () => window.clearInterval(t);
  }, [paused]);

  const slide = SLIDES[index];

  return (
    <figure
      className="relative"
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative aspect-video overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/10 bg-dark">
        {SLIDES.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            alt={s.alt}
            width={s.width}
            height={s.height}
            loading={i === 0 ? 'eager' : 'lazy'}
            {...(i === 0 ? { fetchpriority: 'high' } : {})}
            aria-hidden={i !== index}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              i === index ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>

      <figcaption
        aria-live="polite"
        className="absolute -bottom-5 left-5 right-5 sm:left-auto sm:right-6 sm:max-w-xs rounded-xl bg-white p-4 shadow-xl font-inter"
      >
        <span className="block text-sm text-gray-500">{slide.kicker}</span>
        <span className="block text-dark font-semibold">{slide.title}</span>
      </figcaption>

      <div className="absolute top-3 left-1/2 -translate-x-1/2 flex gap-2">
        {SLIDES.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show slide ${i + 1}: ${s.title}`}
            aria-current={i === index}
            className={`h-2.5 rounded-full transition-all ${i === index ? 'w-6 bg-accent' : 'w-2.5 bg-white/70 hover:bg-white'}`}
          />
        ))}
      </div>
    </figure>
  );
};

export default HeroSlider;
