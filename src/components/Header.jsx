import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { services } from '../data/services.js';
import { motion, AnimatePresence } from 'framer-motion';

const navLinkClass = ({ isActive }) =>
  `relative px-4 py-2 text-sm font-medium transition-colors duration-300 hover:text-primary ${
    isActive ? 'text-primary' : 'text-slate-600'
  }`;

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link to="/" className="flex items-center gap-2 text-lg font-semibold text-dark">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white text-xl font-bold">
            2B
          </span>
          TwoBase
        </Link>
        <nav className="hidden items-center gap-4 lg:flex">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 transition-colors duration-300 hover:text-primary"
            >
              Services
              <span className={`transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`}>
                ▾
              </span>
            </button>
            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-4 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
                >
                  {services.map((service) => (
                    <NavLink
                      key={service.id}
                      to={`/services/${service.id}`}
                      className="block px-4 py-3 text-sm text-slate-600 transition-colors hover:bg-slate-50 hover:text-primary"
                    >
                      {service.name}
                    </NavLink>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <NavLink to="/#about" className={navLinkClass}>
            About
          </NavLink>
          <NavLink to="/#services" className={navLinkClass}>
            Solutions
          </NavLink>
          <NavLink to="/#contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors duration-300 hover:border-primary hover:text-primary lg:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          <span className="text-2xl">{menuOpen ? '✕' : '☰'}</span>
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-slate-200 bg-white px-6 pb-6 pt-2 lg:hidden"
          >
            <div className="flex flex-col gap-2">
              <NavLink to="/" className={navLinkClass} onClick={() => setMenuOpen(false)}>
                Home
              </NavLink>
              <button
                type="button"
                className="flex items-center justify-between rounded-xl bg-slate-100 px-4 py-3 text-left text-sm font-medium text-slate-700"
                onClick={() => setServicesOpen((prev) => !prev)}
              >
                Services
                <span className={`transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`}>
                  ▾
                </span>
              </button>
              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex flex-col gap-1 rounded-2xl border border-slate-100 bg-white px-3 py-2"
                  >
                    {services.map((service) => (
                      <NavLink
                        key={service.id}
                        to={`/services/${service.id}`}
                        className="rounded-xl px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-100 hover:text-primary"
                        onClick={() => setMenuOpen(false)}
                      >
                        {service.name}
                      </NavLink>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
              <NavLink to="/#about" className={navLinkClass} onClick={() => setMenuOpen(false)}>
                About
              </NavLink>
              <NavLink to="/#services" className={navLinkClass} onClick={() => setMenuOpen(false)}>
                Solutions
              </NavLink>
              <NavLink to="/#contact" className={navLinkClass} onClick={() => setMenuOpen(false)}>
                Contact
              </NavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
