import { Link } from 'react-router-dom';
import { services } from '../data/services.js';

const Footer = () => {
  return (
    <footer className="bg-dark text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3 text-xl font-semibold">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white text-lg font-bold">
                2B
              </span>
              TwoBase
            </div>
            <p className="mt-4 text-sm text-slate-300">
              TwoBase is a digital transformation studio aligning technology, marketing, and communication to deliver unified customer experiences.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-200">Company</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              <li>
                <Link to="/#about" className="transition-colors hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link to="/#services" className="transition-colors hover:text-white">
                  Solutions
                </Link>
              </li>
              <li>
                <a href="mailto:hello@twobase.com" className="transition-colors hover:text-white">
                  hello@twobase.com
                </a>
              </li>
              <li>
                <a href="tel:+1234567890" className="transition-colors hover:text-white">
                  +1 (234) 567-890
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-200">Services</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {services.map((service) => (
                <li key={service.id}>
                  <Link to={`/services/${service.id}`} className="transition-colors hover:text-white">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-200">Follow Us</h3>
            <div className="mt-4 flex gap-3">
              {['LinkedIn', 'Instagram', 'YouTube'].map((platform) => (
                <a
                  key={platform}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-sm font-medium transition-colors hover:border-white hover:text-white"
                >
                  {platform[0]}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} TwoBase. Crafted for lasting digital impact.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
