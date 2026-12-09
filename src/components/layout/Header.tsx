import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { COMPANY_INFO } from '@/data/company';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Clients', href: '/clients' },
  { label: 'Contact', href: '/contact' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();

  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-30 w-full bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 grid grid-cols-[1fr_auto_1fr] items-center gap-3 lg:gap-6">
        {/* Left: Desktop Nav Links / Mobile Hamburger */}
        <div className="justify-self-start flex items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 -ml-2 text-on-surface-variant hover:text-primary transition-colors duration-[120ms] cursor-pointer"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-4 lg:gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`relative py-1 font-label text-[13px] lg:text-[14px] font-semibold leading-[20px] tracking-[0.1px] whitespace-nowrap transition-colors duration-[120ms] ease-out ${
                    isActive
                      ? 'text-primary'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-primary"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Center: Brand Logo */}
        <Link
          to="/"
          className="justify-self-center flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-[4px] shrink-0"
        >
          <img
            src={COMPANY_INFO.logoLight}
            alt={`${COMPANY_INFO.name} — Madurai`}
            className="block dark:hidden h-10 sm:h-11 lg:h-12 w-auto object-contain"
          />
          <img
            src={COMPANY_INFO.logoDark}
            alt={`${COMPANY_INFO.name} — Madurai`}
            className="hidden dark:block h-10 sm:h-11 lg:h-12 w-auto object-contain"
          />
        </Link>

        {/* Right: Theme Toggle & CTA Button */}
        <div className="justify-self-end flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-[4px] border border-outline-variant bg-surface-container-low text-on-surface-variant hover:text-primary hover:border-primary flex items-center justify-center transition-colors duration-[120ms] ease-out cursor-pointer"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link
            to="/contact"
            className="hidden md:inline-flex items-center justify-center gap-2 px-4 lg:px-6 py-2.5 rounded-[4px] bg-primary text-on-primary font-label text-[13px] lg:text-[14px] font-semibold leading-[20px] tracking-[0.1px] whitespace-nowrap hover:bg-primary-container transition-colors duration-[120ms] ease-out"
          >
            Request Custom Quote
          </Link>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-surface border-b border-outline-variant px-6 pt-2 pb-6 space-y-2 overflow-hidden"
          >
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-2.5 px-3 rounded-[4px] font-label text-[14px] font-semibold transition-colors duration-[120ms] ${
                    isActive
                      ? 'bg-surface-container-low text-primary'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-2">
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-center py-3 rounded-[4px] bg-primary hover:bg-primary-container text-on-primary font-label text-[14px] font-semibold transition-colors duration-[120ms]"
              >
                Request Custom Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
