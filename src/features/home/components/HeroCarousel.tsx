import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Star,
  ShieldCheck,
  Clock,
  Ruler,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { REAL_EQUIPMENT_PHOTOS, COMPANY_INFO } from '@/data/company';

const SLIDE_DURATION_MS = 7000;

const SLIDES = [
  {
    shortLabel: '01 · Display Counters',
    badge: 'ESTABLISHED 2013 · PASUMALAI, MADURAI',
    title: 'Engineering excellence for commercial kitchens.',
    description:
      'Power Kitchen Equipments manufactures heavy-duty 304 stainless steel display counters, fast food stalls, cooking ranges, and turnkey commercial kitchen setups.',
    image: REAL_EQUIPMENT_PHOTOS.hotDisplayCounter,
    caption: 'SS 304 & Toughened Glass Hot Display Counter',
    code: '₹ 85.0 K / UNIT',
    primaryCta: 'View Display Counters',
    primaryHref: '/products/stainless-steel-and-glass-hot-display-counter',
    secondaryCta: 'Browse Full Catalog',
    secondaryHref: '/products',
  },
  {
    shortLabel: '02 · Food Stalls',
    badge: 'JINDAL STAINLESS STEEL (JSL) FABRICATION',
    title: 'Custom fast food stalls & catering carts.',
    description:
      'Turnkey stainless steel food carts, chaat display counters, and mobile kiosks built for street-food entrepreneurs, cafés, and event caterers.',
    image: REAL_EQUIPMENT_PHOTOS.workshopFoodStall,
    caption: 'Jindal Stainless Steel Food Stalls',
    code: '₹ 32.0 K / UNIT',
    primaryCta: 'Explore Food Stalls',
    primaryHref: '/products/food-stalls',
    secondaryCta: 'Client Reviews',
    secondaryHref: '/clients',
  },
  {
    shortLabel: '03 · Madurai Showroom',
    badge: 'DISPLAY COUNTERS & SHOWROOM',
    title: 'Multi-tier bakery & commercial display counters.',
    description:
      '3-tier glass and SS 304 bakery showcases, chaat counters, and commercial cooking equipment ready at our Pasumalai, Madurai showroom.',
    image: REAL_EQUIPMENT_PHOTOS.showroomBakeryDisplay,
    caption: 'Pasumalai Showroom · 3-Tier Bakery Display & Kitchen Line',
    code: '4.9 ★ · 32 RATINGS',
    primaryCta: 'Explore Display Counters',
    primaryHref: '/products?category=display-counters',
    secondaryCta: 'Our Story',
    secondaryHref: '/about',
  },
];

const HERO_PILLARS = [
  {
    icon: Star,
    title: `${COMPANY_INFO.rating} / 5 Rated`,
    subtitle: `${COMPANY_INFO.ratingCount} Verified Reviews`,
    iconClass: 'fill-warning text-warning',
  },
  {
    icon: ShieldCheck,
    title: `Est. ${COMPANY_INFO.established} · Madurai`,
    subtitle: 'SS 304 & JSL Quality',
    iconClass: 'text-brand-crimson',
  },
  {
    icon: Ruler,
    title: 'Custom Measurement',
    subtitle: 'Tailored Stall & Kitchen Fit',
    iconClass: 'text-brand-crimson',
  },
  {
    icon: Clock,
    title: '9 AM – 9 PM Daily',
    subtitle: 'On-Time Delivery & Support',
    iconClass: 'text-brand-navy dark:text-secondary',
  },
];

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const slide = SLIDES[currentSlide]!;

  return (
    <section className="relative bg-surface-container-low border-b border-outline-variant">
      {/* Full-Width Modern Image Switcher: Stacked cleanly on mobile so image stays uncovered; overlaid on desktop */}
      <div className="relative w-full overflow-hidden bg-brand-navy flex flex-col lg:min-h-[550px] lg:justify-center">
        {/* Photo Stage (Uncovered banner on mobile, full-bleed backdrop on desktop) */}
        <div className="relative h-[240px] sm:h-[320px] w-full shrink-0 overflow-hidden lg:absolute lg:inset-0 lg:h-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.035 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <img
                src={slide.image}
                alt={slide.caption}
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>

          {/* Desktop-only left-to-right gradient so right side equipment photo shines */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#07224F]/92 via-[#07224F]/55 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#051633]/85 to-transparent"
          />

          {/* Circular Prev / Next Controls */}
          <button
            type="button"
            onClick={() => setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
            aria-label="Previous slide"
            className="flex absolute left-3 sm:left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-brand-navy/75 hover:bg-brand-crimson text-white border border-white/25 backdrop-blur-md items-center justify-center transition-all duration-[150ms] cursor-pointer shadow-lg"
          >
            <ChevronLeft size={17} />
          </button>
          <button
            type="button"
            onClick={() => setCurrentSlide((prev) => (prev + 1) % SLIDES.length)}
            aria-label="Next slide"
            className="flex absolute right-3 sm:right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-brand-navy/75 hover:bg-brand-crimson text-white border border-white/25 backdrop-blur-md items-center justify-center transition-all duration-[150ms] cursor-pointer shadow-lg"
          >
            <ChevronRight size={17} />
          </button>

          {/* Mobile compact price/caption pill at bottom-left of photo */}
          <div className="lg:hidden absolute bottom-7 left-3 right-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
            <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm border border-white/15 text-white font-body text-[11.5px] font-medium truncate">
              {slide.caption}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-brand-crimson text-white font-mono text-[10.5px] font-semibold tabular-nums shrink-0 shadow">
              {slide.code}
            </span>
          </div>

          {/* Cute Pagination Dots */}
          <div className="absolute bottom-2.5 lg:bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
            {SLIDES.map((s, idx) => (
              <button
                key={s.shortLabel}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-1.5 lg:h-2 rounded-full transition-all duration-200 cursor-pointer ${
                  idx === currentSlide
                    ? 'w-6 lg:w-7 bg-brand-crimson-bright'
                    : 'w-2 bg-white/55 hover:bg-white/85'
                }`}
              />
            ))}
          </div>

          {/* Animated Slide Progress Bar */}
          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/15 z-20">
            <motion.div
              key={`progress-${currentSlide}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: SLIDE_DURATION_MS / 1000, ease: 'linear' }}
              style={{ transformOrigin: 'left' }}
              className="h-full bg-brand-crimson-bright"
            />
          </div>
        </div>

        {/* Foreground Content (Below photo on mobile, frosted left card + right pills on desktop) */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-5 sm:py-6 lg:py-14 flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-8">
          {/* Hero Content Card */}
          <div className="w-full lg:max-w-xl bg-white/8 lg:bg-[#07224F]/60 lg:backdrop-blur-md border border-white/15 rounded-2xl lg:rounded-3xl p-5 sm:p-6 lg:p-8 shadow-xl">
            <span
              role="status"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/12 border border-white/20 text-white font-mono text-[10.5px] sm:text-[11px] font-medium tracking-[0.3px] mb-3.5"
            >
              <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
              <span>{slide.badge}</span>
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="space-y-2.5 sm:space-y-3"
              >
                <h1 className="font-headline text-[24px] leading-[30px] sm:text-[34px] sm:leading-[40px] lg:text-[46px] lg:leading-[52px] font-bold tracking-[-0.5px] text-white text-balance">
                  {slide.title}
                </h1>
                <p className="font-body text-[14px] sm:text-[15.5px] leading-[22px] sm:leading-[24px] text-white/85 text-pretty">
                  {slide.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Sleek Non-Bulky Pill CTA Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-4 sm:pt-5">
              <Link
                to={slide.primaryHref}
                className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-bright text-white font-label text-[12.5px] sm:text-[13px] font-semibold tracking-[0.1px] shadow-md transition-all duration-[140ms]"
              >
                <span>{slide.primaryCta}</span>
                <ArrowRight size={14} />
              </Link>

              <Link
                to={slide.secondaryHref}
                className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white/12 hover:bg-white/22 text-white border border-white/25 font-label text-[12.5px] sm:text-[13px] font-semibold tracking-[0.1px] backdrop-blur-sm transition-all duration-[140ms]"
              >
                {slide.secondaryCta}
              </Link>
            </div>
          </div>

          {/* Right Caption (Desktop) & Quick Slide Switcher Pills */}
          <div className="flex flex-col items-start lg:items-end gap-3">
            <div className="hidden lg:flex bg-black/55 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-2.5 text-white items-center gap-3">
              <span className="font-body text-[13px] font-medium">{slide.caption}</span>
              <span className="px-2.5 py-0.5 rounded-full bg-brand-crimson text-white font-mono text-[11px] font-semibold tabular-nums shrink-0">
                {slide.code}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.code}
                  type="button"
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`View slide ${idx + 1}: ${s.shortLabel}`}
                  className={`px-3 py-1 rounded-full font-mono text-[11px] font-medium transition-all duration-[140ms] cursor-pointer ${
                    idx === currentSlide
                      ? 'bg-white text-brand-navy shadow-sm font-semibold'
                      : 'bg-white/10 lg:bg-black/45 text-white/85 border border-white/20 hover:bg-white/20'
                  }`}
                >
                  {s.shortLabel}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Service & Trust Strip (Gunaa-inspired strip right under Hero) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl card-elevated grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-outline-variant">
          {HERO_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-center gap-3.5 px-5 py-4">
                <div className="w-10 h-10 rounded-xl bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0">
                  <Icon size={18} className={item.iconClass} />
                </div>
                <div className="min-w-0">
                  <div className="font-label text-[14px] font-bold text-on-surface leading-tight">
                    {item.title}
                  </div>
                  <div className="font-body text-[12px] text-on-surface-variant truncate mt-0.5">
                    {item.subtitle}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
