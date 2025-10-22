import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { services } from '../data/services.js';

const iconPalette = ['🛠️', '⚙️', '🚀', '📊', '💡', '🧠', '🌐', '🎯'];

const ServicePage = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const service = useMemo(() => services.find((item) => item.id === serviceId), [serviceId]);

  if (!service) {
    navigate('/');
    return null;
  }

  return (
    <div className="space-y-16">
      <motion.section
        className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${service.gradient} px-8 py-16 text-white shadow-2xl`}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="absolute -left-20 bottom-0 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -right-28 top-0 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-widest">
              {service.name}
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-tight">
              {service.hero}
            </h1>
            <p className="mt-4 text-sm text-white/80 md:text-base">{service.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-dark transition-transform duration-300 hover:-translate-y-1"
              >
                Get a Quote
                <span>→</span>
              </a>
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:border-white"
              >
                Back
              </button>
            </div>
          </div>
          <motion.div
            className="relative w-full max-w-md rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="grid gap-4 text-sm text-white/80">
              <div className="flex items-center justify-between">
                <span>Delivery Model</span>
                <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">Hybrid</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Engagement</span>
                <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">Consultative</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Team Size</span>
                <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">4 - 12 specialists</span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      <section className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-semibold text-dark">Key capabilities</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-500">
            Each engagement is designed to accelerate your roadmap with modular, measurable initiatives.
          </p>
        </motion.div>
        <div className="grid gap-6 md:grid-cols-2">
          {service.features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 shadow-lg"
            >
              <div className="absolute -right-16 -top-16 h-32 w-32 rounded-full bg-gradient-to-br from-primary to-secondary opacity-10" />
              <div className="relative flex flex-col gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-2xl">
                  {iconPalette[index % iconPalette.length]}
                </span>
                <h3 className="text-xl font-semibold text-dark">{feature.title}</h3>
                <p className="text-sm text-slate-500">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className="overflow-hidden rounded-3xl bg-section-gradient p-10 shadow-inner"
      >
        <div className="grid gap-6 md:grid-cols-[1.3fr_0.7fr] md:items-center">
          <div>
            <h2 className="text-3xl font-semibold text-dark">Why TwoBase</h2>
            <p className="mt-3 text-sm text-slate-600">
              From discovery to continuous optimization, we align multidisciplinary squads around your outcomes. Our iterative approach keeps you ahead of market shifts while maintaining a premium brand experience.
            </p>
            <ul className="mt-6 grid gap-3 text-sm text-dark/80 md:grid-cols-2">
              <li className="rounded-2xl bg-white/70 px-4 py-3 shadow-sm">Strategic advisory with real-time analytics</li>
              <li className="rounded-2xl bg-white/70 px-4 py-3 shadow-sm">Design systems that scale across products</li>
              <li className="rounded-2xl bg-white/70 px-4 py-3 shadow-sm">Automation frameworks to accelerate delivery</li>
              <li className="rounded-2xl bg-white/70 px-4 py-3 shadow-sm">Dedicated success managers and SLAs</li>
            </ul>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-xl">
            <h3 className="text-xl font-semibold text-dark">Ready to co-create?</h3>
            <p className="mt-3 text-sm text-slate-600">
              Share your ambition and we will assemble the right team to launch it.
            </p>
            <a
              href="/#contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white transition-transform duration-300 hover:-translate-y-1"
            >
              Get a Quote
              <span>→</span>
            </a>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default ServicePage;
