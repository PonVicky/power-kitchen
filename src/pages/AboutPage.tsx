import { ShieldCheck, Cpu, Factory, Award } from 'lucide-react';
import { COMPANY_INFO, REAL_EQUIPMENT_PHOTOS } from '@/data/company';

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Food-Grade Stainless Steel',
    description:
      'We fabricate with Jindal Stainless Steel (JSL) and 304/202 food-grade alloys for corrosion resistance and lasting hygiene.',
  },
  {
    icon: Cpu,
    title: 'Custom Stall & Counter Builds',
    description:
      'From chaat display counters and hot showcases to mobile food carts, every build is tailored to your service flow.',
  },
  {
    icon: Factory,
    title: 'Wholesaler & Manufacturer',
    description:
      'Covering 85+ commercial kitchen categories—from single-burner stoves and serving trays to 5 HP chapati machines.',
  },
  {
    icon: Award,
    title: '4.9★ Customer Satisfaction',
    description:
      'Known across Madurai for prompt service, reasonable pricing, and attentive support every day from 9 AM to 9 PM.',
  },
];

const MILESTONES = [
  {
    year: '2013',
    title: 'Established in Pasumalai',
    description: 'Founded Power Kitchen Equipments in January 2013 on Jain School Road, Pasumalai, Madurai.',
  },
  {
    year: '2017',
    title: 'Fast Food Stalls & Carts',
    description: 'Expanded custom stainless steel fabrication for fast food stalls, chaat counters, and catering carts.',
  },
  {
    year: '2021',
    title: 'Commercial Automation',
    description: 'Introduced 5 HP automatic chapati making machines, 3-deck bakery ovens, and commercial cutters.',
  },
  {
    year: '2026',
    title: '14 Years & 4.9★ Rating',
    description: 'Serving hotels, bakeries, canteens, and culinary entrepreneurs across Madurai and Tamil Nadu.',
  },
];

export function AboutPage() {
  return (
    <div className="text-on-surface min-h-screen">
      {/* Editorial Hero Banner */}
      <section className="py-12 lg:py-20 border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-6">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-surface-container-low border border-outline-variant font-mono text-[11.5px] font-medium tracking-[0.3px] text-primary uppercase mb-4">
            Since {COMPANY_INFO.established} · {COMPANY_INFO.yearsInBusiness}
          </span>
          <h1 className="font-headline text-[32px] leading-[38px] lg:text-[56px] lg:leading-[62px] font-medium tracking-[-0.8px] text-on-surface mb-6">
            Power Kitchen Equipments, Madurai
          </h1>
          <p className="font-body text-[18px] leading-[28px] text-on-surface-variant max-w-3xl">
            Established in January 2013 in Pasumalai, Madurai, Power Kitchen Equipments is a trusted manufacturer and wholesaler of fast food stalls, food carts, stainless steel display counters, and commercial cooking machinery.
          </p>
        </div>
      </section>

      {/* Story & Facility Section */}
      <section className="py-12 lg:py-20 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <h2 className="font-headline text-[28px] lg:text-[40px] leading-[1.15] font-semibold tracking-[-0.5px] text-on-surface">
            One-Stop Destination for Commercial Kitchens
          </h2>
          <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
            Located near the Petrol Pump on Jain School Road in Pasumalai, Madurai, we serve both local businesses and clients across Tamil Nadu with custom-built stainless steel equipment and wholesale kitchen supplies.
          </p>
          <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
            Guided by the belief that customer satisfaction is as important as product craftsmanship, our team assists chefs, restaurant owners, caterers, and home-food entrepreneurs with durable equipment at honest prices.
          </p>
          <div className="pt-4 flex items-center gap-8 border-t border-outline-variant">
            <div>
              <div className="font-headline font-semibold text-[40px] leading-[46px] text-primary tabular-nums">
                {COMPANY_INFO.rating}★
              </div>
              <div className="font-mono text-[12px] text-on-surface-variant uppercase tracking-[0.2px]">
                {COMPANY_INFO.ratingCount} Customer Ratings
              </div>
            </div>
            <div className="border-l border-outline-variant pl-8">
              <div className="font-headline font-semibold text-[40px] leading-[46px] text-primary tabular-nums">
                85+
              </div>
              <div className="font-mono text-[12px] text-on-surface-variant uppercase tracking-[0.2px]">
                Listed Equipment Categories
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 relative rounded-2xl overflow-hidden aspect-video bg-white border border-outline-variant card-elevated">
          <img
            src={REAL_EQUIPMENT_PHOTOS.showroomBakeryDisplay}
            alt="Power Kitchen Equipments showroom with 3-tier stainless steel and glass display counter in Pasumalai, Madurai"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-scrim/80 to-transparent pointer-events-none" />
          <span className="absolute bottom-4 left-4 font-mono text-[12px] text-on-scrim">
            SHOWROOM DISPLAYS · PASUMALAI, MADURAI
          </span>
        </div>
      </section>

      {/* Core Values Grid */}
      <section className="py-12 lg:py-20 bg-surface-container-low border-t border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="font-mono text-[12px] font-medium text-secondary uppercase tracking-[0.3px] block mb-2">
                Core Principles
              </span>
              <h2 className="font-headline text-[28px] lg:text-[40px] leading-[46px] font-semibold text-on-surface">
                Craftsmanship &amp; Reliability
              </h2>
            </div>
            <p className="font-body text-[15px] leading-[24px] text-on-surface-variant max-w-md">
              Built to deliver long-term value across fast food stalls, hotel cooklines, bakeries, and institutional canteens.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((val) => (
              <div
                key={val.title}
                className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant card-elevated space-y-4"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-crimson/10 border border-outline-variant flex items-center justify-center text-primary">
                  <val.icon size={20} />
                </div>
                <h3 className="font-headline font-semibold text-[22px] leading-[28px] text-on-surface">
                  {val.title}
                </h3>
                <p className="font-body text-[14px] leading-[22px] text-on-surface-variant">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="py-12 lg:py-20 max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <span className="font-mono text-[12px] font-medium text-primary uppercase tracking-[0.3px] block mb-2">
            Milestones
          </span>
          <h2 className="font-headline text-[28px] lg:text-[40px] leading-[46px] font-semibold text-on-surface">
            Our Journey &amp; Growth
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {MILESTONES.map((m) => (
            <div
              key={m.year}
              className="bg-surface-container-low border border-outline-variant border-t-4 border-t-primary p-6 rounded-2xl card-elevated"
            >
              <span className="font-mono font-medium text-primary text-[20px] block mb-2 tabular-nums">
                {m.year}
              </span>
              <h3 className="font-headline font-semibold text-[22px] text-on-surface mb-2">
                {m.title}
              </h3>
              <p className="font-body text-[14px] leading-[22px] text-on-surface-variant">
                {m.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
