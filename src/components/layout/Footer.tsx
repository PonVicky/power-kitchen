import { Link } from 'react-router-dom';
import { COMPANY_INFO } from '@/data/company';

export function Footer() {
  return (
    <footer className="relative z-10 bg-surface-variant text-on-surface border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Brand Info */}
        <div className="md:col-span-5 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true" className="shrink-0">
              <circle cx="16" cy="16" r="15" className="stroke-primary" strokeWidth="1.5" />
              <path
                d="M16 5V11M16 21V27M5 16H11M21 16H27M8.2 8.2L12.4 12.4M19.6 19.6L23.8 23.8M23.8 8.2L19.6 12.4M12.4 19.6L8.2 23.8"
                className="stroke-primary"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-headline text-[20px] font-semibold leading-[26px] tracking-[-0.1px] text-on-surface">
              {COMPANY_INFO.name}
            </span>
          </div>
          <p className="font-body text-[15px] leading-[24px] text-on-surface-variant max-w-xs">
            Manufacturer &amp; wholesaler of commercial kitchen equipment, fast food stalls, display counters, tandoors, and SS furniture in Madurai since {COMPANY_INFO.established}.
          </p>
        </div>

        {/* Links Columns */}
        <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-label text-[14px] font-semibold leading-[20px] tracking-[0.1px] text-on-surface">
              Equipment
            </span>
            <Link
              to="/products?category=display-counters"
              className="font-body text-[15px] leading-[24px] text-on-surface-variant hover:text-primary transition-colors duration-[120ms]"
            >
              Display &amp; Bain Marie
            </Link>
            <Link
              to="/products?category=cooking-tandoors"
              className="font-body text-[15px] leading-[24px] text-on-surface-variant hover:text-primary transition-colors duration-[120ms]"
            >
              Ranges &amp; Tandoors
            </Link>
            <Link
              to="/products?category=prep-machines"
              className="font-body text-[15px] leading-[24px] text-on-surface-variant hover:text-primary transition-colors duration-[120ms]"
            >
              Prep &amp; Automation
            </Link>
            <Link
              to="/products"
              className="font-body text-[15px] leading-[24px] text-on-surface-variant hover:text-primary transition-colors duration-[120ms]"
            >
              Full 29-Item Catalog
            </Link>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-label text-[14px] font-semibold leading-[20px] tracking-[0.1px] text-on-surface">
              Company
            </span>
            <Link
              to="/about"
              className="font-body text-[15px] leading-[24px] text-on-surface-variant hover:text-primary transition-colors duration-[120ms]"
            >
              Our Story (Est. 2013)
            </Link>
            <Link
              to="/clients"
              className="font-body text-[15px] leading-[24px] text-on-surface-variant hover:text-primary transition-colors duration-[120ms]"
            >
              Projects &amp; Reviews
            </Link>
            <Link
              to="/contact"
              className="font-body text-[15px] leading-[24px] text-on-surface-variant hover:text-primary transition-colors duration-[120ms]"
            >
              Request Consultation
            </Link>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-label text-[14px] font-semibold leading-[20px] tracking-[0.1px] text-on-surface">
              Madurai Showroom
            </span>
            <a
              href={COMPANY_INFO.phoneHref}
              className="font-body text-[15px] leading-[24px] text-on-surface-variant hover:text-primary tabular-nums transition-colors duration-[120ms]"
            >
              {COMPANY_INFO.phone}
            </a>
            <span className="font-body text-[14px] leading-[22px] text-on-surface-variant">
              {COMPANY_INFO.address}
            </span>
            <span className="font-mono text-[11px] text-on-surface-variant">
              {COMPANY_INFO.hoursShort}
            </span>
          </div>
        </div>
      </div>

      {/* Copper Base Bar */}
      <div className="bg-primary text-on-primary py-3 px-6 text-center">
        <span className="font-label text-[12px] font-semibold leading-[16px] tracking-[0.2px]">
          © 2026 {COMPANY_INFO.name} · Pasumalai, Madurai · Est. {COMPANY_INFO.established} · {COMPANY_INFO.rating}★ ({COMPANY_INFO.ratingCount} Ratings)
        </span>
      </div>
    </footer>
  );
}
