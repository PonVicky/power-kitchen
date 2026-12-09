import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { KitchenAssemblyAnimation } from '@/features/products/components/KitchenAssemblyAnimation';
import { PRODUCT_CATEGORIES, PRODUCTS_DATA, type ProductCategoryId } from '@/data/products';
import { COMPANY_INFO } from '@/data/company';
import { Search, Star, Check } from 'lucide-react';

const SECTORS = [
  'Hotels & Restaurants',
  'Fast Food Stalls & Carts',
  'Bakeries & Sweet Shops',
  'Canteens & Catering',
];

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = (searchParams.get('category') || 'all') as ProductCategoryId;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategoryId>(
    PRODUCT_CATEGORIES.some((c) => c.id === initialCategory) ? initialCategory : 'all'
  );
  const [selectedSectors, setSelectedSectors] = useState<string[]>(['Hotels & Restaurants', 'Fast Food Stalls & Carts']);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  useEffect(() => {
    const paramCat = searchParams.get('category') as ProductCategoryId | null;
    if (paramCat && PRODUCT_CATEGORIES.some((c) => c.id === paramCat)) {
      setSelectedCategory(paramCat);
    } else if (!paramCat) {
      setSelectedCategory('all');
    }
  }, [searchParams]);

  const handleCategoryChange = (catId: ProductCategoryId) => {
    setSelectedCategory(catId);
    if (catId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: catId });
    }
  };

  const toggleSector = (sector: string) => {
    setSelectedSectors((prev) =>
      prev.includes(sector) ? prev.filter((s) => s !== sector) : [...prev, sector]
    );
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS_DATA.filter((p) => {
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.specPrimary.value.toLowerCase().includes(q) ||
        p.specSecondary.value.toLowerCase().includes(q);
      const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.sortPrice - b.sortPrice);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.sortPrice - a.sortPrice);
    }
    if (sortBy === 'name-asc') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [searchQuery, selectedCategory, sortBy]);

  return (
    <div className="text-on-surface min-h-screen">
      {/* 1. Editorial Page Banner */}
      <section className="py-12 lg:py-20 border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-6">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-[2px] bg-surface-container-low border border-outline-variant font-mono text-[12px] font-medium tracking-[0.3px] text-primary uppercase mb-4">
            {COMPANY_INFO.name} · Pasumalai, Madurai
          </span>
          <h1 className="font-headline text-[32px] leading-[38px] lg:text-[56px] lg:leading-[62px] font-medium tracking-[-0.8px] text-on-surface mb-4">
            Commercial Kitchen &amp; Stall Catalogue
          </h1>
          <p className="font-body text-[18px] leading-[28px] text-on-surface-variant max-w-2xl">
            29 manufactured and wholesale equipment lines spanning display counters, gas tandoors, cooking ranges, chapati machines, food stalls, and stainless steel furniture.
          </p>
        </div>
      </section>

      {/* 2. Kitchen Assembly Animation */}
      <div className="border-b border-outline-variant">
        <KitchenAssemblyAnimation />
      </div>

      {/* 3. Main Product Listing Section */}
      <section className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-72 shrink-0">
            <div className="sticky top-28 space-y-8 bg-surface-container-low p-6 rounded-[2px] border border-outline-variant/70">
              {/* Search Bar */}
              <div className="relative">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search 29 products..."
                  className="w-full pl-10 pr-4 py-2.5 bg-surface-container-lowest border border-outline rounded-[4px] font-body text-[15px] text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-[120ms]"
                />
              </div>

              {/* Categories */}
              <div>
                <h3 className="font-headline text-[22px] font-semibold text-on-surface mb-4">Categories</h3>
                <div className="flex flex-wrap gap-2">
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCategoryChange(cat.id)}
                      className={`px-3.5 py-1.5 rounded-[4px] font-label text-[12px] font-semibold transition-colors duration-[120ms] cursor-pointer ${
                        selectedCategory === cat.id
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container-lowest text-on-surface-variant hover:border-primary hover:text-primary border border-outline-variant'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* By Sector */}
              <div>
                <h3 className="font-headline text-[22px] font-semibold text-on-surface mb-4">Applications</h3>
                <div className="space-y-3">
                  {SECTORS.map((sector) => {
                    const isChecked = selectedSectors.includes(sector);
                    return (
                      <label
                        key={sector}
                        onClick={() => toggleSector(sector)}
                        className="flex items-center gap-3 cursor-pointer group font-body text-[15px]"
                      >
                        <div
                          className={`w-5 h-5 rounded-[2px] border flex items-center justify-center transition-colors duration-[120ms] ${
                            isChecked
                              ? 'bg-primary border-primary text-on-primary'
                              : 'border-outline bg-surface-container-lowest group-hover:border-primary'
                          }`}
                        >
                          {isChecked && <Check size={14} />}
                        </div>
                        <span
                          className={`transition-colors duration-[120ms] ${
                            isChecked
                              ? 'text-primary font-semibold'
                              : 'text-on-surface-variant group-hover:text-on-surface'
                          }`}
                        >
                          {sector}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Rating & Legacy Callout */}
              <div className="bg-surface-container-lowest border border-outline-variant p-5 rounded-[2px]">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[12px] text-secondary font-medium">MADURAI WORKSHOP</span>
                  <Star className="text-warning fill-warning" size={16} />
                </div>
                <div className="font-headline text-[40px] font-semibold leading-[44px] text-primary tabular-nums mb-1">
                  {COMPANY_INFO.rating} / 5
                </div>
                <p className="font-body text-[14px] leading-[20px] text-on-surface-variant">
                  Rated across {COMPANY_INFO.ratingCount} verified reviews · Serving commercial kitchens since {COMPANY_INFO.established}.
                </p>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {/* Grid Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 pb-4 border-b border-outline-variant gap-4">
              <p className="font-body text-[15px] text-on-surface-variant">
                Showing <span className="font-semibold text-primary tabular-nums">{filteredProducts.length}</span> of{' '}
                <span className="tabular-nums">{PRODUCTS_DATA.length}</span> products
              </p>
              <div className="flex items-center gap-2">
                <span className="font-label text-[12px] font-semibold text-on-surface-variant">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="bg-surface-container-lowest border border-outline rounded-[4px] font-body text-[14px] text-on-surface px-3 py-1.5 focus:outline-none focus:border-primary"
                >
                  <option value="featured">Featured Catalog</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                </select>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-surface-container-lowest border border-outline-variant rounded-[2px] p-10 text-center space-y-3">
                <p className="font-headline text-[24px] font-semibold text-on-surface">
                  No matching equipment found
                </p>
                <p className="font-body text-[15px] text-on-surface-variant">
                  Try clearing your search query or switching to All Equipment.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    handleCategoryChange('all');
                  }}
                  className="mt-2 px-5 py-2.5 rounded-[4px] bg-primary text-on-primary font-label text-[13px] font-semibold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((prod) => (
                  <article
                    key={prod.id}
                    className="bg-surface-container-lowest border border-outline-variant/70 rounded-[2px] overflow-hidden flex flex-col group"
                  >
                    {/* Image container */}
                    <div className="relative h-56 overflow-hidden bg-white border-b border-outline-variant/50">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        loading="lazy"
                        className="w-full h-full object-contain p-2 transition-transform duration-[220ms] ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.03]"
                      />
                      <span className="absolute top-3 left-3 bg-surface-container-lowest/95 text-on-surface border border-outline-variant/60 px-2.5 py-1 rounded-[2px] font-mono text-[11px] font-medium uppercase tracking-[0.2px]">
                        {prod.badge}
                      </span>
                    </div>

                    {/* Body */}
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

                      <p className="font-body text-[14px] leading-[22px] text-on-surface-variant line-clamp-2">
                        {prod.description}
                      </p>

                      {/* Specs snippet */}
                      <div className="grid grid-cols-2 gap-3 text-[12px] bg-surface-container-low p-3 rounded-[2px] border border-outline-variant/50">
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

                      {/* Actions */}
                      <div className="mt-auto pt-2 flex items-center gap-2">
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
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
