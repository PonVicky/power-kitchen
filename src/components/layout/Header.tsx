import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';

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
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-6">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-[4px]"
        >
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true" className="shrink-0">
            <circle cx="16" cy="16" r="15" className="stroke-primary" strokeWidth="1.5" />
            <path
              d="M16 5V11M16 21V27M5 16H11M21 16H27M8.2 8.2L12.4 12.4M19.6 19.6L23.8 23.8M23.8 8.2L19.6 12.4M12.4 19.6L8.2 23.8"
              className="stroke-primary"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
          <div className="flex flex-col">
            <span className="font-headline text-[20px] font-semibold leading-[26px] tracking-[-0.1px] text-on-surface">
              Power Kitchen Equipments
            </span>
            <span className="font-label text-[12px] font-semibold leading-[16px] tracking-[0.2px] text-on-surface-variant">
              Pasumalai, Madurai · Est. 2013
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
            return (
              <Link
                key={link.label}
                to={link.href}
                className={`relative py-1 font-label text-[14px] font-semibold leading-[20px] tracking-[0.1px] transition-colors duration-[120ms] ease-out ${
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

        {/* Desktop Theme Toggle & CTA Button */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="w-10 h-10 rounded-[4px] border border-outline-variant bg-surface-container-low text-on-surface-variant hover:text-primary hover:border-primary flex items-center justify-center transition-colors duration-[120ms] ease-out cursor-pointer"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[4px] bg-primary text-on-primary font-label text-[14px] font-semibold leading-[20px] tracking-[0.1px] hover:bg-primary-container transition-colors duration-[120ms] ease-out"
          >
            Request Custom Quote
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="p-2 rounded-[4px] border border-outline-variant bg-surface-container-low text-on-surface-variant hover:text-primary hover:border-primary transition-colors duration-[120ms]"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-on-surface-variant hover:text-primary transition-colors duration-[120ms]"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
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
