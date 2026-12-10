import { Settings, Headphones, Layers, Zap, Grid, Truck } from 'lucide-react';
import { motion } from 'framer-motion';

const FEATURES = [
  {
    code: '01 · PRECISION',
    icon: Settings,
    title: 'Precision Engineering',
    description:
      'Micron-level accuracy in all components ensures perfect fitting, thermal stability, and seamless continuous operation.',
  },
  {
    code: '02 · SUPPORT',
    icon: Headphones,
    title: '24/7 Support Network',
    description:
      'Our certified engineering team is available round-the-clock to ensure your kitchen operations never encounter downtime.',
  },
  {
    code: '03 · METALLURGY',
    icon: Layers,
    title: 'High-Grade Stainless Steel',
    description:
      'We exclusively use industrial-grade 304 and 316 stainless steel for maximum corrosion resistance and food safety hygiene.',
  },
  {
    code: '04 · EFFICIENCY',
    icon: Zap,
    title: 'Energy Efficiency',
    description:
      'Optimized burner airflow and high-density thermal insulation reduce energy and gas consumption by up to 35% annually.',
  },
  {
    code: '05 · ARCHITECTURE',
    icon: Grid,
    title: 'Modular Systems',
    description:
      'Easily expandable and configurable cooking suites designed to adapt as your restaurant or facility scales.',
  },
  {
    code: '06 · DEPLOYMENT',
    icon: Truck,
    title: 'Rapid Installation',
    description:
      'Pre-assembled, factory-tested plug-and-play modules reduce onsite assembly and deployment timelines by 50%.',
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-14 lg:py-20 bg-surface-container-low border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="flex flex-col gap-2">
            <span className="inline-flex self-start items-center px-3 py-1 rounded-full bg-brand-crimson/10 text-primary font-mono text-[11px] font-semibold tracking-[0.3px] uppercase">
              Industrial Advantage
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[38px] md:leading-[44px] font-bold tracking-[-0.4px] text-on-surface">
              Why Customers Choose Power Kitchen Equipments
            </h2>
          </div>
          <p className="font-body text-[15px] leading-[24px] text-on-surface-variant max-w-md">
            Built for hotels, fast food stalls, bakeries, sweet shops, and high-volume commercial canteens.
          </p>
        </div>

        {/* Cute Rounded Architectural Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feat, idx) => (
            <motion.article
              key={feat.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.22, delay: idx * 0.05 }}
              className="bg-surface-container-lowest p-7 rounded-2xl border border-outline-variant flex flex-col justify-between gap-5 card-elevated hover:-translate-y-0.5 transition-transform duration-200"
            >
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-surface-container-low border border-outline-variant font-mono text-[11px] font-semibold tracking-[0.3px] text-secondary">
                  {feat.code}
                </span>
                <span className="w-9 h-9 rounded-xl bg-brand-crimson/10 text-primary flex items-center justify-center">
                  <feat.icon size={18} />
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-headline text-[21px] font-bold leading-[27px] tracking-[-0.2px] text-on-surface">
                  {feat.title}
                </h3>
                <p className="font-body text-[14.5px] leading-[23px] text-on-surface-variant">
                  {feat.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
