import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    quote:
      'TwoBase engineered our cloud migration flawlessly. Their collaborative approach and automation expertise cut deployment time in half.',
    author: 'Alex Johnson',
    title: 'CTO, Nova Logistics',
  },
  {
    quote:
      'Our omni-channel experience finally feels unified. From WhatsApp to web chat, TwoBase made every touchpoint beautifully consistent.',
    author: 'Priya Mehta',
    title: 'Head of CX, Lumina Retail',
  },
  {
    quote:
      'The marketing team at TwoBase delivers insight-driven campaigns that convert. We saw a 160% lift in qualified leads within three months.',
    author: 'Daniel Ruiz',
    title: 'Marketing Director, AeroTech',
  },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden rounded-3xl bg-white p-10 shadow-xl">
      <div className="absolute -left-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-gradient-to-br from-primary to-secondary opacity-10 blur-3xl" />
      <h2 className="text-3xl font-semibold text-dark">What our clients say</h2>
      <p className="mt-2 max-w-xl text-sm text-slate-500">
        Partnerships that accelerate digital evolution across industries.
      </p>
      <div className="mt-10">
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={testimonials[active].author}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="text-lg leading-relaxed text-dark md:text-xl"
          >
            “{testimonials[active].quote}”
            <footer className="mt-6 text-sm font-medium text-slate-600">
              {testimonials[active].author} · {testimonials[active].title}
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>
      <div className="mt-8 flex gap-2">
        {testimonials.map((item, index) => (
          <button
            key={item.author}
            type="button"
            onClick={() => setActive(index)}
            className={`h-2 rounded-full transition-all duration-500 ${
              active === index ? 'w-10 bg-primary' : 'w-3 bg-slate-200'
            }`}
            aria-label={`View testimonial from ${item.author}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
