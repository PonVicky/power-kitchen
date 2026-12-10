import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { REAL_EQUIPMENT_PHOTOS } from '@/data/company';
import { SectionParallax } from '@/features/home/components/SectionParallax';

const CATEGORY_CARDS = [
  {
    title: 'Bakery & Sweet Displays',
    image: REAL_EQUIPMENT_PHOTOS.showroomBakeryDisplay,
    href: '/products?category=display-counters',
  },
  {
    title: 'Fast Food Stalls',
    image: REAL_EQUIPMENT_PHOTOS.workshopFoodStall,
    href: '/products/food-stalls',
  },
  {
    title: 'Hotel Kitchen Ranges',
    image: REAL_EQUIPMENT_PHOTOS.workshopTwoBurnerOvershelf,
    href: '/products?category=cooking-tandoors',
  },
  {
    title: 'Canteen Kitchen Line',
    image: REAL_EQUIPMENT_PHOTOS.workshopFourBurnerRange,
    href: '/products/canteen-kitchen-equipments',
  },
  {
    title: 'Gas Tandoors & Ovens',
    image: REAL_EQUIPMENT_PHOTOS.squareGasTandoor,
    href: '/products/stainless-steel-square-gas-tandoor-for-commercial',
  },
  {
    title: 'Bain Marie & Counters',
    image: '/images/products/rectangle-stainless-steel-bain-marie-for-canteen-kitchen.jpg',
    href: '/products/rectangle-stainless-steel-bain-marie-for-canteen-kitchen',
  },
  {
    title: 'Chapati & Prep Machines',
    image: REAL_EQUIPMENT_PHOTOS.chapatiMachine,
    href: '/products?category=prep-machines',
  },
  {
    title: 'SS Racks & Dining Tables',
    image: '/images/products/stainless-steel-four-shelves-storage-rack-for-kitchen.jpg',
    href: '/products?category=carts-furniture',
  },
];

export function CategoryShowcaseGrid() {
  return (
    <>
      {/* 1. Deep Navy Product Category Grid (Gunaa-inspired 4x2 grid with cute rounded cards) */}
      <section className="relative overflow-hidden py-14 lg:py-20 bg-brand-navy bg-kitchen-pattern text-white border-b border-white/10">
        <SectionParallax variant="navy" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/15 font-mono text-[11px] font-medium tracking-[0.4px] text-white/90 uppercase">
              Complete Kitchen Solutions
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[38px] md:leading-[44px] font-bold tracking-[-0.4px] text-white">
              Product Category
            </h2>
            <div className="flex items-center justify-center gap-1.5 pt-1" aria-hidden="true">
              <span className="w-8 h-1 rounded-full bg-brand-crimson-bright" />
              <span className="w-2 h-1 rounded-full bg-white/50" />
              <span className="w-8 h-1 rounded-full bg-brand-crimson-bright" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CATEGORY_CARDS.map((card, idx) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.22, delay: idx * 0.04 }}
              >
                <Link
                  to={card.href}
                  className="group block rounded-2xl overflow-hidden bg-white border-2 border-white/90 shadow-lg hover:-translate-y-1 transition-all duration-200"
                >
                  <div className="relative aspect-[4/3] bg-white overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="bg-brand-crimson group-hover:bg-brand-crimson-bright px-4 py-3 flex items-center justify-between gap-2 text-white transition-colors duration-150">
                    <span className="font-label text-[13px] font-bold uppercase tracking-[0.3px] truncate">
                      {card.title}
                    </span>
                    <ArrowRight
                      size={14}
                      className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Dual Diagonal Split Spotlight (Gunaa-inspired 50/50 split banner) */}
      <section className="relative overflow-hidden bg-brand-navy border-b border-white/15">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left Split: Hotel, Restaurant & Display Counters */}
          <div className="relative min-h-[320px] lg:min-h-[380px] flex items-center justify-center p-8 sm:p-12 overflow-hidden group">
            <img
              src={REAL_EQUIPMENT_PHOTOS.showroomBakeryDisplay}
              alt="Hotel, bakery and fast food display counters"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-brand-navy/90 via-brand-navy/75 to-brand-crimson/65"
            />
            <div className="relative z-10 text-center max-w-md space-y-4">
              <span className="inline-flex px-3 py-1 rounded-full bg-white/15 border border-white/25 font-mono text-[11px] uppercase tracking-[0.3px] text-white">
                Showroom &amp; Stalls
              </span>
              <h3 className="font-headline text-[26px] sm:text-[32px] lg:text-[36px] font-bold leading-tight text-white">
                Display Counters &amp; Fast Food Stalls
              </h3>
              <div className="pt-1">
                <Link
                  to="/products?category=display-counters"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-white/15 hover:bg-brand-crimson text-white border border-white/40 hover:border-brand-crimson font-label text-[13px] font-semibold backdrop-blur-sm transition-all duration-150"
                >
                  <span>View More</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Split: Commercial Cooking, Tandoors & Automation */}
          <div className="relative min-h-[320px] lg:min-h-[380px] flex items-center justify-center p-8 sm:p-12 overflow-hidden group border-t md:border-t-0 md:border-l border-white/20">
            <img
              src={REAL_EQUIPMENT_PHOTOS.workshopTwoBurnerOvershelf}
              alt="Commercial cooking ranges, tandoors and prep automation"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-brand-crimson/85 via-brand-navy/80 to-brand-navy/95"
            />
            <div className="relative z-10 text-center max-w-md space-y-4">
              <span className="inline-flex px-3 py-1 rounded-full bg-white/15 border border-white/25 font-mono text-[11px] uppercase tracking-[0.3px] text-white">
                Commercial Cooklines
              </span>
              <h3 className="font-headline text-[26px] sm:text-[32px] lg:text-[36px] font-bold leading-tight text-white">
                Hotel Ranges, Tandoors &amp; Prep
              </h3>
              <div className="pt-1">
                <Link
                  to="/products?category=cooking-tandoors"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-white/15 hover:bg-brand-crimson text-white border border-white/40 hover:border-brand-crimson font-label text-[13px] font-semibold backdrop-blur-sm transition-all duration-150"
                >
                  <span>View More</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
