import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Star, ShieldCheck, Clock } from 'lucide-react';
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
    <section className="py-12 lg:py-20 border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Editorial Typography, CTAs & Trust Metrics */}
        <div className="lg:col-span-5 flex flex-col gap-6 items-start">
          <span
            role="status"
            className="inline-flex items-center gap-2 px-4 py-1 rounded-[2px] bg-surface-container-low border border-outline-variant text-on-surface font-mono text-[12px] font-medium leading-[16px] tracking-[0.3px]"
          >
            <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
            <span>{slide.badge}</span>
          </span>

          <div className="w-full min-h-[210px] lg:min-h-[268px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="flex flex-col gap-5"
              >
                <h1 className="font-headline text-[32px] leading-[38px] tracking-[-0.4px] lg:text-[54px] lg:leading-[60px] lg:tracking-[-0.8px] font-medium text-on-surface text-balance">
                  {slide.title}
                </h1>

                <p className="font-body text-[17px] leading-[27px] text-on-surface-variant max-w-prose text-pretty">
                  {slide.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to={slide.primaryHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[4px] bg-primary text-on-primary font-label text-[14px] font-semibold leading-[20px] tracking-[0.1px] hover:bg-primary-container transition-colors duration-[120ms] ease-out card-elevated"
            >
              <span>{slide.primaryCta}</span>
              <ArrowRight size={16} />
            </Link>

            <Link
              to={slide.secondaryHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[4px] bg-surface-container-lowest text-on-surface border border-outline font-label text-[14px] font-semibold leading-[20px] tracking-[0.1px] hover:bg-surface-container-low hover:border-primary transition-colors duration-[120ms] ease-out"
            >
              {slide.secondaryCta}
            </Link>
          </div>

          {/* Compact Trust Strip */}
          <div className="w-full pt-5 mt-1 border-t border-outline-variant grid grid-cols-3 gap-3">
            <div className="flex items-center gap-2">
              <Star size={14} className="fill-warning text-warning shrink-0" />
              <div className="min-w-0">
                <div className="font-mono text-[12px] font-semibold text-on-surface tabular-nums">
                  {COMPANY_INFO.rating} / 5
                </div>
                <div className="font-mono text-[10px] text-on-surface-variant truncate">
                  {COMPANY_INFO.ratingCount} Ratings
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 border-l border-outline-variant pl-3">
              <ShieldCheck size={14} className="text-primary shrink-0" />
              <div className="min-w-0">
                <div className="font-mono text-[12px] font-semibold text-on-surface tabular-nums">
                  Est. {COMPANY_INFO.established}
                </div>
                <div className="font-mono text-[10px] text-on-surface-variant truncate">
                  Pasumalai
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 border-l border-outline-variant pl-3">
              <Clock size={14} className="text-secondary shrink-0" />
              <div className="min-w-0">
                <div className="font-mono text-[12px] font-semibold text-on-surface tabular-nums">
                  9 AM – 9 PM
                </div>
                <div className="font-mono text-[10px] text-on-surface-variant truncate">
                  Open Daily
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Sharp Architectural Photography Frame + Animated Progress */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="relative overflow-hidden rounded-none bg-white border border-outline-variant card-elevated h-96 lg:h-[480px]">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentSlide}
                src={slide.image}
                alt={slide.caption}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-scrim/85 to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 text-on-scrim">
              <span className="font-body text-[20px] font-semibold leading-[26px] tracking-[-0.1px]">
                {slide.caption}
              </span>
              <span className="font-mono text-[12px] font-medium leading-[16px] tracking-[0.3px] tabular-nums">
                {slide.code}
              </span>
            </div>

            {/* Animated slide progress bar */}
            <div className="absolute inset-x-0 bottom-0 h-[3px] bg-on-scrim/20">
              <motion.div
                key={`progress-${currentSlide}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: SLIDE_DURATION_MS / 1000, ease: 'linear' }}
                style={{ transformOrigin: 'left' }}
                className="h-full bg-primary"
              />
            </div>
          </div>

          {/* Slide Selector Pills & Prev/Next Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.code}
                  type="button"
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`View slide ${idx + 1}: ${s.shortLabel}`}
                  className={`px-2.5 py-1 rounded-[2px] font-mono text-[11px] font-medium transition-colors duration-[120ms] cursor-pointer ${
                    idx === currentSlide
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-low text-on-surface-variant border border-outline-variant hover:border-primary hover:text-primary'
                  }`}
                >
                  {s.shortLabel}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
                className="w-8 h-8 rounded-[4px] border border-outline-variant bg-surface-container-lowest text-on-surface flex items-center justify-center hover:border-primary hover:text-primary transition-colors duration-[120ms] cursor-pointer"
                aria-label="Previous slide"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="font-mono text-[12px] font-medium text-on-surface-variant tabular-nums px-1">
                0{currentSlide + 1} / 0{SLIDES.length}
              </span>
              <button
                type="button"
                onClick={() => setCurrentSlide((prev) => (prev + 1) % SLIDES.length)}
                className="w-8 h-8 rounded-[4px] border border-outline-variant bg-surface-container-lowest text-on-surface flex items-center justify-center hover:border-primary hover:text-primary transition-colors duration-[120ms] cursor-pointer"
                aria-label="Next slide"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
