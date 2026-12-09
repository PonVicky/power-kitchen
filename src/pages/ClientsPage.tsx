import { useState } from 'react';
import { Building2, MapPin, Calendar, Check, Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import { ClientReviews } from '@/features/clients/components/ClientReviews';
import { REAL_EQUIPMENT_PHOTOS } from '@/data/company';

const CATEGORIES = [
  'All Sectors',
  'Hotels & Restaurants',
  'Fast Food & Stalls',
  'Bakeries & Sweet Shops',
  'Canteens & Catering',
];

const CLIENT_PROJECTS = [
  {
    id: 'client-1',
    name: 'Madurai Grand Banquet & Hotel',
    sector: 'Hotels & Restaurants',
    location: 'Madurai, Tamil Nadu',
    year: '2025',
    title: '2-Burner Cooking Range & Overshelf Kitchen Line',
    description:
      'Supply of Jindal Stainless Steel (JSL) 2-burner commercial cooking ranges with double-tier overhead pot racks, Bain Maries, and storage racks.',
    image: REAL_EQUIPMENT_PHOTOS.workshopTwoBurnerOvershelf,
    equipment: [
      '2-Burner Range with Overshelf',
      'Square Gas Tandoor',
      'Rectangle SS Bain Marie',
      'SS Four Shelves Storage Rack',
    ],
    quote:
      'Power Kitchen Equipments delivered heavy-gauge Jindal stainless steel units with clean finishing and dependable service.',
    author: 'Chef S. Rajesh',
    role: 'Executive Chef',
  },
  {
    id: 'client-2',
    name: 'Pasumalai Chaat & Fast Food Hub',
    sector: 'Fast Food & Stalls',
    location: 'Pasumalai, Madurai',
    year: '2025',
    title: 'Turnkey Fast Food Stall & Display Counter Line',
    description:
      'Custom Jindal Stainless Steel food stall featuring dual overhead shelves, side utility bowls, and enclosed base cabinets.',
    image: REAL_EQUIPMENT_PHOTOS.workshopFoodStall,
    equipment: [
      'Jindal SS Food Stalls',
      'Polished SS Chaat Display Counter',
      'Two Burner Gas Stove',
      'SS Serving Trays',
    ],
    quote: 'Quick delivery within the promised date, nice workmanship, and very reasonable pricing for our stall launch.',
    author: 'Murugan K.',
    role: 'Founder & Proprietor',
  },
  {
    id: 'client-3',
    name: 'Southern Heritage Bakery & Canteen',
    sector: 'Bakeries & Sweet Shops',
    location: 'Madurai, Tamil Nadu',
    year: '2024',
    title: '3-Tier Glass Bakery Display & Canteen Setup',
    description:
      'Showroom-grade 3-tier stainless steel and glass bakery display counters paired with SS standing tables, 3-deck ovens, and chapati automation.',
    image: REAL_EQUIPMENT_PHOTOS.showroomBakeryDisplay,
    equipment: [
      '3-Tier SS & Glass Bakery Display',
      '3-Deck Commercial Bakery Oven',
      '5 HP Automatic Chapati Machine',
      'SS Dining Tables',
    ],
    quote: 'From display counters to heavy-duty ovens and trolleys, everything arrived ready for service.',
    author: 'A. Nambiar',
    role: 'Operations Manager',
  },
];

export function ClientsPage() {
  const [selectedTab, setSelectedTab] = useState('All Sectors');

  const filteredProjects = CLIENT_PROJECTS.filter((proj) =>
    selectedTab === 'All Sectors' ? true : proj.sector === selectedTab
  );

  return (
    <div className="text-on-surface min-h-screen">
      {/* Editorial Hero Banner */}
      <section className="py-12 lg:py-20 border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-6">
          <span className="inline-flex items-center px-3 py-1 rounded-[2px] bg-surface-container-low border border-outline-variant font-mono text-[12px] font-medium tracking-[0.3px] text-primary uppercase mb-4">
            Madurai &amp; Tamil Nadu Installations
          </span>
          <h1 className="font-headline text-[32px] leading-[38px] lg:text-[56px] lg:leading-[62px] font-medium tracking-[-0.8px] text-on-surface mb-4">
            Trusted by Culinary Leaders
          </h1>
          <p className="font-body text-[18px] leading-[28px] text-on-surface-variant max-w-2xl">
            Explore our installations across hotels, fast food stalls, bakeries, sweet shops, and institutional canteens.
          </p>
        </div>
      </section>

      {/* Sector Filter Tabs */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-wrap gap-3 border-b border-outline-variant pb-6">
          {CATEGORIES.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setSelectedTab(tab)}
              className={`px-4 py-2 rounded-[4px] font-label text-[13px] font-semibold transition-colors duration-[120ms] cursor-pointer ${
                selectedTab === tab
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container-lowest text-on-surface-variant hover:border-primary hover:text-primary border border-outline-variant'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="py-12 space-y-12">
          {filteredProjects.map((client, idx) => (
            <motion.article
              key={client.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.22, delay: idx * 0.06 }}
              className="bg-surface-container-lowest border border-outline-variant rounded-[2px] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Image Column */}
              <div className="lg:col-span-5 relative h-72 lg:h-auto overflow-hidden bg-surface-container">
                <img src={client.image} alt={client.name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-scrim/75 to-transparent pointer-events-none" />
                <span className="absolute top-4 left-4 bg-surface-container-lowest/95 text-on-surface border border-outline-variant/40 px-3 py-1 rounded-[2px] font-mono text-[11px] font-medium uppercase tracking-[0.2px]">
                  {client.sector}
                </span>
              </div>

              {/* Detail Column */}
              <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-4 font-mono text-[12px] text-on-surface-variant mb-3">
                    <span className="flex items-center gap-1.5 text-primary font-medium">
                      <Building2 size={14} />
                      {client.name}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {client.location}
                    </span>
                    <span className="flex items-center gap-1 tabular-nums">
                      <Calendar size={14} />
                      {client.year}
                    </span>
                  </div>

                  <h2 className="font-headline font-semibold text-[28px] leading-[34px] text-on-surface mb-3">
                    {client.title}
                  </h2>
                  <p className="font-body text-[15px] leading-[24px] text-on-surface-variant mb-6">
                    {client.description}
                  </p>

                  {/* Installed Equipment Pills */}
                  <div className="mb-6">
                    <span className="font-mono text-[11px] text-secondary uppercase tracking-[0.3px] block mb-2.5 font-medium">
                      Equipment Supplied
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {client.equipment.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1 rounded-[2px] bg-surface-container-low border border-outline-variant text-[13px] font-body text-on-surface flex items-center gap-1.5"
                        >
                          <Check size={12} className="text-primary" />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Quote Block */}
                <div className="bg-surface-container-low p-5 rounded-[2px] border-l-2 border-primary relative">
                  <Quote size={20} className="text-outline-variant absolute top-4 right-4" />
                  <p className="font-body text-[15px] leading-[24px] text-on-surface-variant italic mb-3 pr-6">
                    &ldquo;{client.quote}&rdquo;
                  </p>
                  <div className="font-label text-[13px] font-semibold text-on-surface">
                    {client.author} — <span className="text-on-surface-variant font-normal">{client.role}</span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Verified Client Reviews */}
      <ClientReviews />
    </div>
  );
}
