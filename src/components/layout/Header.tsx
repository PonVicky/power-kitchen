import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  Info,
  UtensilsCrossed,
  Users,
  PhoneCall,
  Phone,
  MapPin,
  MessageCircle,
  Menu,
  Moon,
  Sun,
  X,
  ArrowRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { useWhatsApp } from '@/context/WhatsAppContext';
import { COMPANY_INFO } from '@/data/company';

const NAV_LINKS = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'About Us', href: '/about', icon: Info },
  { label: 'Products', href: '/products', icon: UtensilsCrossed },
  { label: 'Clients', href: '/clients', icon: Users },
  { label: 'Contact', href: '/contact', icon: PhoneCall },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { openWhatsApp } = useWhatsApp();

  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-30 w-full shadow-[0_8px_24px_rgba(7,34,79,0.12)]">
      {/* Top Crimson Utility Bar (Gunaa-inspired, sleek height) */}
      <div className="bg-brand-crimson text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-3 text-[12px]">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium hover:text-white/85 transition-colors tabular-nums shrink-0"
            >
              <Phone size={12} className="shrink-0" />
              <span className="hidden sm:inline opacity-90">Call Us:</span>
              <span className="font-semibold">{COMPANY_INFO.phone}</span>
            </a>

            <span className="h-3.5 w-px bg-white/30 shrink-0" aria-hidden="true" />

            <button
              type="button"
              onClick={() => openWhatsApp()}
              className="inline-flex items-center gap-1.5 font-medium hover:text-white/85 transition-colors tabular-nums truncate cursor-pointer"
            >
              <MessageCircle size={12} className="shrink-0" />
              <span className="hidden md:inline opacity-90">WhatsApp:</span>
              <span className="font-semibold truncate">{COMPANY_INFO.whatsappDisplay}</span>
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-[11.5px] text-white/90 shrink-0">
            <span className="inline-flex items-center gap-1">
              <MapPin size={12} />
              <span>Pasumalai, Madurai · {COMPANY_INFO.hoursShort}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Split Two-Tone Main Navbar: Left Light Logo Zone + Right Deep Navy Nav Zone */}
      <div className="relative bg-surface-container-lowest border-b border-outline-variant overflow-hidden">
        {/* Desktop Full-Bleed Right Navy Backdrop */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-y-0 right-0 w-[68%] lg:w-[70%] bg-brand-navy bg-kitchen-pattern rounded-tl-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 h-[68px] md:h-[74px] flex items-center justify-between gap-4">
          {/* Left Zone: Brand Logo */}
          <div className="md:w-[30%] flex items-center justify-between md:justify-start gap-3 shrink-0">
            <Link
              to="/"
              className="flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-xl shrink-0"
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
          </div>

          {/* Right Zone (Desktop): Icon-above-label Nav Links + Theme Toggle + Sleek Quote Pill */}
          <div className="hidden md:flex md:w-[70%] items-center justify-end gap-3 lg:gap-5 text-white pl-6">
            <nav aria-label="Primary" className="flex items-center gap-1 lg:gap-2">
              {NAV_LINKS.map((link) => {
                const Icon = link.icon;
                const isActive =
                  pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.label}
                    to={link.href}
                    className={`group relative flex flex-col items-center justify-center gap-1 px-3 lg:px-4 py-1.5 rounded-xl transition-all duration-[140ms] whitespace-nowrap ${
                      isActive
                        ? 'bg-brand-crimson text-white shadow-sm'
                        : 'text-white/85 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <Icon
                      size={15}
                      strokeWidth={isActive ? 2.3 : 1.9}
                      className="transition-transform duration-[140ms] group-hover:-translate-y-0.5"
                    />
                    <span className="font-label text-[11px] font-semibold uppercase tracking-[0.45px] leading-none">
                      {link.label}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="h-7 w-px bg-white/15 shrink-0" aria-hidden="true" />

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                className="w-8 h-8 rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition-colors duration-[120ms] cursor-pointer"
              >
                {isDark ? <Sun size={15} /> : <Moon size={15} />}
              </button>

              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-bright text-white font-label text-[12px] font-semibold tracking-[0.15px] whitespace-nowrap shadow-sm transition-colors duration-[120ms]"
              >
                <span>Get Quote</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="w-8 h-8 rounded-full border border-outline-variant bg-surface-container-low text-on-surface-variant hover:text-primary flex items-center justify-center transition-colors cursor-pointer"
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-9 h-9 rounded-full bg-brand-navy text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-navy text-white border-b border-white/15 px-4 pt-3 pb-5 space-y-1.5 overflow-hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => {
                const Icon = link.icon;
                const isActive =
                  pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.label}
                    to={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-2.5 py-2.5 px-3.5 rounded-xl font-label text-[13px] font-semibold transition-colors duration-[120ms] ${
                      isActive
                        ? 'bg-brand-crimson text-white'
                        : 'bg-white/10 text-white/90 hover:bg-white/15'
                    }`}
                  >
                    <Icon size={15} />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>
            <div className="pt-2 flex items-center gap-2">
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-full bg-brand-crimson hover:bg-brand-crimson-bright text-white font-label text-[13px] font-semibold transition-colors"
              >
                <span>Request Quote</span>
                <ArrowRight size={14} />
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openWhatsApp();
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-label text-[13px] font-semibold transition-colors cursor-pointer"
              >
                <MessageCircle size={14} />
                <span>WhatsApp</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
