import HeroSlider from '../components/HeroSlider.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import Testimonials from '../components/Testimonials.jsx';
import ContactForm from '../components/ContactForm.jsx';
import { services } from '../data/services.js';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <>
      <HeroSlider />

      <motion.section
        id="about"
        className="grid gap-8 rounded-3xl bg-white p-10 shadow-xl lg:grid-cols-[1.1fr_0.9fr]"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
      >
        <div>
          <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
            About TwoBase
          </span>
          <h2 className="mt-4 text-3xl font-semibold text-dark">We blend technology with storytelling.</h2>
          <p className="mt-4 text-sm text-slate-500 md:text-base">
            TwoBase is the partner for ambitious brands looking to orchestrate seamless customer journeys. We architect infrastructure, build conversion-ready digital products, and design communication ecosystems that feel human at every interaction.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {["Strategy & Vision", "Experience Design", "Engineering", "Lifecycle Marketing"].map((item) => (
              <div key={item} className="rounded-2xl bg-slate-50 p-4">
                <h3 className="text-sm font-semibold text-dark">{item}</h3>
                <p className="mt-2 text-xs text-slate-500">
                  High-impact specialists aligned with measurable growth outcomes.
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="absolute -top-10 right-0 h-40 w-40 rounded-full bg-gradient-to-br from-primary to-secondary opacity-20 blur-3xl" />
          <motion.div
            className="relative overflow-hidden rounded-3xl border border-slate-100 bg-section-gradient p-8 shadow-inner"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-xl font-semibold text-dark">Our mission</h3>
            <p className="mt-3 text-sm text-slate-600">
              Empower organizations to deliver intelligent, emotionally resonant experiences by unifying data, design, and delivery across every touchpoint.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-dark/80">
              <li>• Accelerate digital adoption with future-ready infrastructure.</li>
              <li>• Design journeys that convert and retain audiences.</li>
              <li>• Automate communications while preserving authenticity.</li>
            </ul>
          </motion.div>
        </div>
      </motion.section>

      <section id="services" className="space-y-8">
        <motion.div
          className="flex flex-col gap-3 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <span className="mx-auto inline-flex items-center rounded-full bg-slate-100 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
            Capabilities
          </span>
          <h2 className="text-3xl font-semibold text-dark">Solutions engineered for a unified experience</h2>
          <p className="mx-auto max-w-2xl text-sm text-slate-500">
            Explore our eight specialized practices, each designed to connect strategy, execution, and measurable outcomes.
          </p>
        </motion.div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </section>

      <Testimonials />

      <ContactForm />
    </>
  );
};

export default Home;
