import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRODUCT_CATEGORIES, PRODUCTS_DATA, type ProductCategoryId } from '@/data/products';

const SPOTLIGHT_TABS = PRODUCT_CATEGORIES.filter(
  (c): c is { id: Exclude<ProductCategoryId, 'all'>; label: string } => c.id !== 'all'
);

export function EquipmentSpotlight() {
  const [activeTab, setActiveTab] = useState<Exclude<ProductCategoryId, 'all'>>('display-counters');

  const categoryProducts = PRODUCTS_DATA.filter((p) => p.category === activeTab);
  const featured = categoryProducts.slice(0, 3);
  const activeCategoryObj = SPOTLIGHT_TABS.find((t) => t.id === activeTab)!;

  return (
    <section className="py-12 lg:py-20 bg-surface-container-low border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-[12px] font-medium leading-[16px] tracking-[0.3px] text-primary uppercase">
              Interactive Equipment Preview
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[46px] font-semibold tracking-[-0.5px] text-on-surface">
              Explore Our Manufacturing Range
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-on-surface-variant max-w-prose">
              Select a category below to inspect real specifications, pricing, and equipment fabricated in Pasumalai, Madurai.
            </p>
          </div>
          <Link
            to="/products"
            className="font-label text-[14px] font-semibold leading-[20px] tracking-[0.1px] text-primary hover:text-primary-container inline-flex items-center gap-1.5 transition-colors duration-[120ms] ease-out shrink-0"
          >
            <span>Browse all {PRODUCTS_DATA.length} products</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Interactive Category Tabs */}
        <div className="flex flex-wrap items-center gap-2.5 pb-4 border-b border-outline-variant">
          {SPOTLIGHT_TABS.map((tab) => {
            const count = PRODUCTS_DATA.filter((p) => p.category === tab.id).length;
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-[4px] font-label text-[13px] font-semibold transition-colors duration-[120ms] cursor-pointer ${
                  isActive
                    ? 'bg-primary text-on-primary card-elevated'
                    : 'bg-surface-container-lowest text-on-surface-variant border border-outline-variant hover:border-primary hover:text-primary'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`font-mono text-[11px] px-1.5 py-0.5 rounded-[2px] tabular-nums ${
                    isActive
                      ? 'bg-on-primary/15 text-on-primary'
                      : 'bg-surface-container-low text-on-surface-variant border border-outline-variant/60'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3-Card Product Preview Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {featured.map((prod) => (
              <article
                key={prod.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-[2px] overflow-hidden flex flex-col group card-elevated"
              >
                <Link
                  to={`/products/${prod.slug}`}
                  className="relative h-52 overflow-hidden bg-white border-b border-outline-variant/60 block"
                >
                  <img
                    src={prod.image}
                    alt={prod.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain p-3 transition-transform duration-[220ms] ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 bg-surface-container-lowest/95 text-on-surface border border-outline-variant/70 px-2.5 py-0.5 rounded-[2px] font-mono text-[11px] font-medium uppercase tracking-[0.2px]">
                    {prod.badge}
                  </span>
                </Link>

                <div className="p-6 flex flex-col flex-1 gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-mono text-[11px] font-medium text-secondary uppercase tracking-[0.2px]">
                        {prod.categoryLabel}
                      </span>
                      <span className="font-mono text-[12px] font-semibold text-primary tabular-nums">
                        {prod.price}
                      </span>
                    </div>
                    <h3 className="font-headline text-[22px] font-semibold leading-[28px] text-on-surface line-clamp-2">
                      {prod.name}
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-[12px] bg-surface-container-low p-3 rounded-[2px] border border-outline-variant/60">
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] text-on-surface-variant uppercase block">
                        {prod.specPrimary.label}
                      </span>
                      <span className="font-mono font-medium text-on-surface truncate block">
                        {prod.specPrimary.value}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] text-on-surface-variant uppercase block">
                        {prod.specSecondary.label}
                      </span>
                      <span className="font-mono font-medium text-on-surface truncate block">
                        {prod.specSecondary.value}
                      </span>
                    </div>
                  </div>

                  <div className="mt-auto pt-1 flex items-center gap-2">
                    <Link
                      to={`/products/${prod.slug}`}
                      className="flex-1 py-2.5 px-4 rounded-[4px] bg-primary hover:bg-primary-container text-on-primary font-label text-[13px] font-semibold text-center transition-colors duration-[120ms]"
                    >
                      View Specifications
                    </Link>
                    <Link
                      to="/contact"
                      className="px-4 py-2.5 rounded-[4px] bg-surface-container-lowest hover:border-primary hover:text-primary border border-outline text-on-surface font-label text-[13px] font-semibold text-center transition-colors duration-[120ms]"
                    >
                      Quote
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Category Footer Link */}
        <div className="flex items-center justify-between pt-2">
          <span className="font-mono text-[12px] text-on-surface-variant">
            Showing {featured.length} of {categoryProducts.length} items in {activeCategoryObj.label}
          </span>
          <Link
            to={`/products?category=${activeTab}`}
            className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-secondary hover:text-primary transition-colors duration-[120ms]"
          >
            <span>View all {categoryProducts.length} in {activeCategoryObj.label}</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
