import { Link } from 'react-router-dom';
import { HeroCarousel } from '@/features/home/components/HeroCarousel';
import { CategoryShowcaseGrid } from '@/features/home/components/CategoryShowcaseGrid';
import { EquipmentSpotlight } from '@/features/home/components/EquipmentSpotlight';
import { WhyChooseUs } from '@/features/home/components/WhyChooseUs';
import { HomeReviewsStrip } from '@/features/home/components/HomeReviewsStrip';
import { SectionParallax } from '@/features/home/components/SectionParallax';
import { COMPANY_INFO, REAL_EQUIPMENT_PHOTOS } from '@/data/company';
import { ArrowRight, MapPin, Phone, MessageCircle } from 'lucide-react';
import { useWhatsApp } from '@/context/WhatsAppContext';

const PROCESS_STEPS = [
  { step: '01', title: 'Custom Layout Planning', desc: 'Tailored dimensions for fast food stalls, hotels, and canteens.' },
  { step: '02', title: 'SS 304 & JSL Fabrication', desc: 'Precision stainless steel cutting, bending, and seamless finishing.' },
  { step: '03', title: 'Gas & Electrical Checks', desc: 'Thorough testing of burners, deck ovens, and hot display counters.' },
  { step: '04', title: 'Quick Delivery & Support', desc: 'Timely dispatch from Madurai with Cash, UPI, PhonePe & Paytm.' },
];

export function HomePage() {
  const { openWhatsApp } = useWhatsApp();

  return (
    <div className="text-on-surface">
      {/* 1. Full-Width Modern Hero Image Switcher + 4-Column Trust Strip */}
      <HeroCarousel />

      {/* 2. Deep Navy Product Category Grid + Dual Split Spotlight */}
      <CategoryShowcaseGrid />

      {/* 3. Crimson Red 2-Column Interactive Category Equipment Spotlight */}
      <EquipmentSpotlight />

      {/* 4. High-Contrast Navy Signature Craft & 4-Step Process Band */}
      <section className="relative overflow-hidden py-14 lg:py-20 bg-spotlight-bg bg-kitchen-pattern text-spotlight-on border-b border-spotlight-border">
        <SectionParallax variant="navy" />
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          {/* Left: Brand Proof & Key Metrics */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="inline-flex self-start px-3 py-1 rounded-full bg-white/10 border border-white/15 font-mono text-[11px] font-medium tracking-[0.3px] text-spotlight-accent uppercase">
              Pasumalai Workshop · Since {COMPANY_INFO.established}
            </span>
            <h2 className="font-headline text-[30px] leading-[36px] md:text-[40px] md:leading-[46px] font-bold tracking-[-0.4px] text-spotlight-on">
              Built in Madurai for High-Volume Kitchens
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-spotlight-muted max-w-md">
              From custom fast food stalls and toughened-glass display counters to 5 HP chapati machines—every unit is built for daily commercial service.
            </p>

            {/* 3 Metrics Strip */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-spotlight-border">
              <div>
                <div className="font-headline text-[32px] md:text-[38px] font-bold leading-none text-spotlight-accent tabular-nums mb-1">
                  {COMPANY_INFO.established}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2px] text-spotlight-muted">
                  Established
                </div>
              </div>
              <div className="border-l border-spotlight-border pl-4">
                <div className="font-headline text-[32px] md:text-[38px] font-bold leading-none text-spotlight-accent tabular-nums mb-1">
                  29+
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2px] text-spotlight-muted">
                  Equipment Lines
                </div>
              </div>
              <div className="border-l border-spotlight-border pl-4">
                <div className="font-headline text-[32px] md:text-[38px] font-bold leading-none text-spotlight-accent tabular-nums mb-1">
                  {COMPANY_INFO.rating}★
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2px] text-spotlight-muted">
                  {COMPANY_INFO.ratingCount} Ratings
                </div>
              </div>
            </div>

            <div className="pt-1">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-crimson hover:bg-brand-crimson-bright text-white font-label text-[13px] font-semibold transition-colors duration-[120ms]"
              >
                <span>Read our story &amp; capabilities</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Right: 4-Step Fabrication Cards */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-spotlight-surface border border-spotlight-border p-5 rounded-2xl flex flex-col gap-2 shadow-md"
                >
                  <span className="inline-flex self-start px-2.5 py-0.5 rounded-full bg-brand-crimson/20 font-mono text-[11px] font-semibold text-spotlight-accent tabular-nums">
                    STEP {item.step}
                  </span>
                  <h3 className="font-headline text-[19px] font-bold leading-[25px] text-spotlight-on">
                    {item.title}
                  </h3>
                  <p className="font-body text-[14px] leading-[22px] text-spotlight-muted">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lower Sections 5–7 with continuous parallax silhouettes */}
      <div className="relative overflow-hidden">
        <SectionParallax variant="adaptive" />

        {/* 5. Why Choose Us Cute Rounded Cards */}
        <WhyChooseUs />

        {/* 6. Compact 4.9★ Verified Reviews Strip */}
        <HomeReviewsStrip />

        {/* 7. Call & Custom Quote Banner */}
        <section className="py-14 lg:py-20 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 card-elevated">
            <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-crimson/10 font-mono text-[11px] font-semibold tracking-[0.3px] text-primary uppercase">
                  <MapPin size={13} />
                  <span>Pasumalai, Madurai · Open Daily 9 AM – 9 PM</span>
                </span>
                <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-bold tracking-[-0.4px] text-on-surface">
                  Ready to Equip Your Kitchen or Fast Food Stall?
                </h2>
                <p className="font-body text-[15px] leading-[24px] text-on-surface-variant max-w-xl">
                  Visit Shop No 17, Jain School Road (near Patrol Pump), Pasumalai, Madurai or speak directly with our team for wholesale pricing and custom builds.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => openWhatsApp()}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-label text-[13px] font-semibold transition-colors duration-[120ms] cursor-pointer"
                >
                  <MessageCircle size={15} />
                  <span>WhatsApp Quote</span>
                </button>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label text-[13px] font-semibold transition-colors duration-[120ms]"
                >
                  <span>Request Custom Quote</span>
                  <ArrowRight size={14} />
                </Link>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-low hover:border-secondary hover:text-secondary border border-outline-variant text-on-surface font-label text-[13px] font-semibold transition-colors duration-[120ms] tabular-nums"
                >
                  <Phone size={14} />
                  <span>Call {COMPANY_INFO.phone}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-[240px] bg-white border-t lg:border-t-0 lg:border-l border-outline-variant">
              <img
                src={REAL_EQUIPMENT_PHOTOS.workshopTwoBurnerOvershelf}
                alt="2-burner Jindal stainless steel commercial cooking range with double overshelf"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-scrim/85 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-on-scrim">
                <span className="font-body text-[14px] font-semibold">
                  Jindal SS Commercial Cooklines
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-brand-navy/85 font-mono text-[10.5px]">
                  {COMPANY_INFO.paymentModes}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}
