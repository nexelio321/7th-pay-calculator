import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { services } from '../data/services.js';
import { Link } from 'react-router-dom';

const slides = services.slice(0, 4);

const HeroSlider = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden rounded-3xl bg-hero-gradient px-8 py-16 text-white shadow-2xl">
      <div className="absolute -top-32 right-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" aria-hidden />
      <div className="absolute bottom-10 left-6 h-32 w-32 rounded-full bg-white/10 blur-2xl" aria-hidden />
      <AnimatePresence mode="wait">
        <motion.div
          key={slides[active].id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.7 }}
          className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-center"
        >
          <div>
            <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-1 text-xs uppercase tracking-widest">
              {slides[active].name}
            </span>
            <h1 className="mt-6 text-3xl font-semibold leading-tight md:text-5xl">
              TwoBase crafts intelligent experiences across technology, marketing, and communication.
            </h1>
            <p className="mt-4 max-w-xl text-base text-white/80 md:text-lg">
              {slides[active].hero}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to={`/services/${slides[active].id}`}
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-dark transition-transform duration-300 hover:-translate-y-1"
              >
                Explore {slides[active].name}
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
              <Link
                to="/#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:border-white"
              >
                Start a project
              </Link>
            </div>
          </div>
          <div className="relative">
            <motion.div
              className="relative rounded-3xl bg-white/10 p-6 backdrop-blur"
              initial={{ opacity: 0.3, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="grid gap-6">
                {slides[active].features.slice(0, 3).map((feature) => (
                  <div key={feature.title} className="rounded-2xl bg-white/10 p-4">
                    <h3 className="text-lg font-semibold">{feature.title}</h3>
                    <p className="mt-2 text-sm text-white/70">{feature.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="mt-8 flex items-center gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Go to ${slide.name}`}
            onClick={() => setActive(index)}
            className={`h-2 rounded-full transition-all duration-500 ${
              active === index ? 'w-10 bg-white' : 'w-3 bg-white/40'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
