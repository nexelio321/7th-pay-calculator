import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const cardVariants = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

const ServiceCard = ({ service, index }) => {
  return (
    <motion.div
      variants={cardVariants}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: index * 0.05, duration: 0.6 }}
      className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-white/80 p-6 shadow-lg transition-shadow duration-300 hover:shadow-2xl"
    >
      <div className="absolute -right-16 -top-16 h-32 w-32 rounded-full bg-gradient-to-br opacity-10 transition-opacity duration-300 group-hover:opacity-30"
        style={{ backgroundImage: 'linear-gradient(135deg, rgba(11,101,255,0.8), rgba(95,44,255,0.8))' }}
      />
      <div className="relative">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary text-sm font-semibold text-white">
          {String(index + 1).padStart(2, '0')}
        </span>
        <h3 className="mt-4 text-xl font-semibold text-dark">{service.name}</h3>
        <p className="mt-3 text-sm text-slate-500">{service.description}</p>
        <Link
          to={`/services/${service.id}`}
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-transform duration-300 group-hover:translate-x-1"
        >
          Explore service
          <span>→</span>
        </Link>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
