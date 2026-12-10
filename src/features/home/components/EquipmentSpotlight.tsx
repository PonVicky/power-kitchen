import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRODUCT_CATEGORIES, PRODUCTS_DATA, type ProductCategoryId } from '@/data/products';

const SPOTLIGHT_TABS = PRODUCT_CATEGORIES.filter(
  (c): c is { id: Exclude<ProductCategoryId, 'all'>; label: string } => c.id !== 'all'
);

export function EquipmentSpotlight() {
  const [activeTab, setActiveTab] = useState<Exclude<ProductCategoryId, 'all'>>('display-counters');

  const categoryProducts = PRODUCTS_DATA.filter((p) => p.category === activeTab);
  const featured = categoryProducts.slice(0, 6);
  const activeCategoryObj = SPOTLIGHT_TABS.find((t) => t.id === activeTab)!;

  return (
    <section className="py-14 lg:py-20 bg-brand-crimson-deep bg-kitchen-pattern text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
        {/* Centered Header (Gunaa-inspired Our Products header) */}
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 border border-white/20 font-mono text-[11px] font-medium tracking-[0.4px] text-white uppercase">
            Interactive Equipment Preview
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[38px] md:leading-[44px] font-bold tracking-[-0.4px] text-white">
            Explore Our Manufacturing Range
          </h2>
          <p className="font-body text-[14.5px] leading-[23px] text-white/85">
            Select a category to inspect real specifications, pricing, and equipment fabricated in Pasumalai, Madurai.
          </p>
          <div className="flex items-center justify-center gap-1.5 pt-1" aria-hidden="true">
            <span className="w-8 h-1 rounded-full bg-white" />
            <span className="w-2 h-1 rounded-full bg-brand-navy" />
            <span className="w-8 h-1 rounded-full bg-white" />
          </div>
        </div>

        {/* 2-Column Gunaa-Style Split: Left White Categories Card + Right 3-Column Product Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Sidebar Categories Card */}
          <aside className="lg:col-span-4 bg-surface-container-lowest text-on-surface rounded-2xl p-5 sm:p-6 shadow-xl border border-outline-variant/60">
            <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-outline-variant">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-brand-crimson/10 text-brand-crimson flex items-center justify-center">
                  <Layers size={16} />
                </span>
                <h3 className="font-headline text-[19px] font-bold text-primary">Categories</h3>
              </div>
              <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant border border-outline-variant">
                {PRODUCTS_DATA.length} Items
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {SPOTLIGHT_TABS.map((tab) => {
                const count = PRODUCTS_DATA.filter((p) => p.category === tab.id).length;
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl font-label text-[13.5px] font-semibold text-left transition-all duration-[140ms] cursor-pointer ${
                      isActive
                        ? 'bg-brand-navy text-white shadow-md'
                        : 'bg-surface-container-low text-on-surface hover:bg-surface-container border border-outline-variant/60'
                    }`}
                  >
                    <span className="truncate">{tab.label}</span>
                    <span
                      className={`font-mono text-[11px] px-2 py-0.5 rounded-full tabular-nums shrink-0 ${
                        isActive
                          ? 'bg-brand-crimson text-white'
                          : 'bg-surface-container-lowest text-on-surface-variant border border-outline-variant'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-outline-variant">
              <Link
                to="/products"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-brand-crimson hover:bg-brand-crimson-bright text-white font-label text-[13px] font-semibold transition-colors duration-[120ms]"
              >
                <span>Browse all {PRODUCTS_DATA.length} products</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </aside>

          {/* Right Product Grid Area */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
              >
                {featured.map((prod) => (
                  <article
                    key={prod.id}
                    className="bg-surface-container-lowest text-on-surface border border-white/20 rounded-2xl overflow-hidden flex flex-col group shadow-lg hover:-translate-y-1 transition-all duration-200"
                  >
                    <Link
                      to={`/products/${prod.slug}`}
                      className="relative h-44 overflow-hidden bg-white border-b border-outline-variant/60 block"
                    >
                      <img
                        src={prod.image}
                        alt={prod.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain p-3 transition-transform duration-[220ms] ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.04]"
                      />
                      <span className="absolute top-2.5 left-2.5 bg-brand-navy text-white px-2.5 py-0.5 rounded-full font-mono text-[10px] font-medium uppercase tracking-[0.2px]">
                        {prod.badge}
                      </span>
                    </Link>

                    <div className="p-4 flex flex-col flex-1 gap-3">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-mono text-[10.5px] font-medium text-secondary uppercase tracking-[0.2px]">
                            {prod.categoryLabel}
                          </span>
                          <span className="font-mono text-[11.5px] font-bold text-primary tabular-nums">
                            {prod.price}
                          </span>
                        </div>
                        <h3 className="font-headline text-[17px] font-bold leading-[22px] text-on-surface line-clamp-2">
                          {prod.name}
                        </h3>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-[11px] bg-surface-container-low p-2.5 rounded-xl border border-outline-variant/60">
                        <div className="min-w-0">
                          <span className="font-mono text-[9.5px] text-on-surface-variant uppercase block">
                            {prod.specPrimary.label}
                          </span>
                          <span className="font-mono font-medium text-on-surface truncate block">
                            {prod.specPrimary.value}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <span className="font-mono text-[9.5px] text-on-surface-variant uppercase block">
                            {prod.specSecondary.label}
                          </span>
                          <span className="font-mono font-medium text-on-surface truncate block">
                            {prod.specSecondary.value}
                          </span>
                        </div>
                      </div>

                      {/* Sleek Non-Bulky Pill Buttons */}
                      <div className="mt-auto pt-1 flex items-center gap-2">
                        <Link
                          to={`/products/${prod.slug}`}
                          className="flex-1 py-1.5 px-3 rounded-full bg-brand-navy hover:bg-brand-navy-surface text-white font-label text-[12px] font-semibold text-center transition-colors duration-[120ms]"
                        >
                          View Specs
                        </Link>
                        <Link
                          to="/contact"
                          className="px-3.5 py-1.5 rounded-full bg-surface-container-low hover:bg-brand-crimson hover:text-white border border-outline-variant text-on-surface font-label text-[12px] font-semibold text-center transition-colors duration-[120ms]"
                        >
                          Quote
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Category Footer Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="font-mono text-[12px] text-white/85">
                Showing {featured.length} of {categoryProducts.length} items in {activeCategoryObj.label}
              </span>
              <Link
                to={`/products?category=${activeTab}`}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-brand-navy hover:bg-brand-navy hover:text-white border border-white font-label text-[12.5px] font-semibold transition-colors duration-[140ms]"
              >
                <span>View all {categoryProducts.length} in {activeCategoryObj.label}</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
