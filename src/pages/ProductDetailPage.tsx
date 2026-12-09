import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Phone, Mail, ChevronRight, MessageCircle } from 'lucide-react';
import { PRODUCTS_DATA } from '@/data/products';
import { COMPANY_INFO } from '@/data/company';
import { useWhatsApp, mapCategoryToRequirement } from '@/context/WhatsAppContext';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS_DATA.find((p) => p.slug === slug) ?? PRODUCTS_DATA[0]!;
  const { openWhatsApp } = useWhatsApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'features'>('overview');
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    setSelectedImage(0);
    setActiveTab('overview');
  }, [slug]);

  const images = product.images;
  const activeImg = images[selectedImage] ?? images[0];

  return (
    <div className="text-on-surface min-h-screen">
      {/* Breadcrumb Header */}
      <div className="bg-surface-container-low border-b border-outline-variant py-4">
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-2 font-label text-[12px] font-semibold text-on-surface-variant flex-wrap">
          <Link to="/" className="hover:text-primary transition-colors duration-[120ms]">
            Home
          </Link>
          <ChevronRight size={14} />
          <Link to="/products" className="hover:text-primary transition-colors duration-[120ms]">
            Products
          </Link>
          <ChevronRight size={14} />
          <span className="text-primary">{product.name}</span>
        </div>
      </div>

      {/* Main Product Showcase */}
      <section className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-square rounded-none bg-white border border-outline-variant overflow-hidden">
              <img src={activeImg} alt={product.name} className="w-full h-full object-contain p-4" />
              <span className="absolute top-4 left-4 bg-surface-container-lowest/95 text-on-surface border border-outline-variant/60 px-3 py-1 rounded-[2px] font-mono text-[12px] font-medium uppercase tracking-[0.2px]">
                {product.badge}
              </span>
            </div>

            {/* Thumbnail Selector */}
            {images.length > 1 && (
              <div className="flex gap-3">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    className={`w-24 h-24 rounded-none border bg-white overflow-hidden transition-all duration-[120ms] cursor-pointer ${
                      selectedImage === idx
                        ? 'border-primary ring-1 ring-primary opacity-100'
                        : 'border-outline-variant opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-contain p-1" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Key Details & Specs Box */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="font-mono text-[12px] font-medium text-secondary uppercase tracking-[0.3px] block mb-2">
                {product.categoryLabel} · {product.id.toUpperCase()}
              </span>
              <h1 className="font-headline text-[32px] leading-[38px] lg:text-[40px] lg:leading-[46px] font-semibold tracking-[-0.5px] text-on-surface mb-4">
                {product.name}
              </h1>
              <p className="font-body text-[16px] leading-[26px] text-on-surface-variant">{product.description}</p>
            </div>

            {/* Quick Specs Highlight Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-surface-container-low border border-outline-variant p-4 rounded-[2px] text-center">
              {product.highlights.map((item, idx) => (
                <div key={item.label} className={`p-2 ${idx > 0 ? 'sm:border-l border-outline-variant' : ''}`}>
                  <span className="font-mono text-[11px] text-on-surface-variant block uppercase mb-1">
                    {item.label}
                  </span>
                  <span
                    className={`font-mono font-medium text-[13px] tabular-nums ${
                      item.accent ? 'text-primary font-semibold' : 'text-on-surface'
                    }`}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() =>
                  openWhatsApp({
                    requirement: mapCategoryToRequirement(product.category),
                    productSlug: product.slug,
                  })
                }
                className="flex-1 min-w-[180px] py-3 px-6 rounded-[4px] bg-[#16A34A] hover:bg-[#15803D] text-white font-label text-[14px] font-semibold text-center transition-colors duration-[120ms] flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle size={16} />
                <span>WhatsApp Quote</span>
              </button>
              <Link
                to="/contact"
                className="py-3 px-5 rounded-[4px] bg-primary hover:bg-primary-container text-on-primary font-label text-[14px] font-semibold text-center transition-colors duration-[120ms] flex items-center justify-center gap-2"
              >
                <Mail size={16} />
                <span>Quote Form</span>
              </Link>
              <a
                href={COMPANY_INFO.phoneHref}
                className="py-3 px-5 rounded-[4px] bg-surface-container-lowest hover:border-secondary hover:text-secondary border border-outline text-on-surface font-label text-[14px] font-semibold flex items-center justify-center gap-2 transition-colors duration-[120ms] tabular-nums"
              >
                <Phone size={16} />
                <span>Call {COMPANY_INFO.phone}</span>
              </a>
            </div>

            {/* Compliance highlights */}
            <div className="border-t border-outline-variant pt-6 space-y-2.5 font-body text-[14px] text-on-surface-variant">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-success shrink-0" />
                <span>Manufactured &amp; Supplied by {COMPANY_INFO.name}, Pasumalai, Madurai</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-success shrink-0" />
                <span>Payment Accepted: {COMPANY_INFO.paymentModes}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed Technical Info Section */}
        <div className="mt-16 border-t border-outline-variant pt-10">
          <div className="flex border-b border-outline-variant gap-8 mb-8">
            <button
              type="button"
              onClick={() => setActiveTab('overview')}
              className={`pb-4 font-label text-[14px] font-semibold transition-colors duration-[120ms] relative cursor-pointer ${
                activeTab === 'overview'
                  ? 'text-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              System Overview
              {activeTab === 'overview' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('specs')}
              className={`pb-4 font-label text-[14px] font-semibold transition-colors duration-[120ms] relative cursor-pointer ${
                activeTab === 'specs'
                  ? 'text-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Full Specifications
              {activeTab === 'specs' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('features')}
              className={`pb-4 font-label text-[14px] font-semibold transition-colors duration-[120ms] relative cursor-pointer ${
                activeTab === 'features'
                  ? 'text-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Engineering Features
              {activeTab === 'features' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
            </button>
          </div>

          {activeTab === 'overview' && (
            <div className="space-y-4 font-body text-[16px] leading-[26px] text-on-surface-variant max-w-4xl">
              {product.overview.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="max-w-3xl overflow-hidden rounded-[2px] border border-outline-variant">
              <table className="w-full text-[14px] text-left text-on-surface-variant">
                <thead className="bg-surface-container-low text-primary font-mono text-[12px] uppercase border-b border-outline-variant">
                  <tr>
                    <th className="px-6 py-3">Specification</th>
                    <th className="px-6 py-3">Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant bg-surface-container-lowest">
                  {product.specs.map((row) => (
                    <tr key={row.label}>
                      <td className="px-6 py-3 font-semibold text-on-surface">{row.label}</td>
                      <td className="px-6 py-3 font-mono text-[13px] tabular-nums">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'features' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
              {product.features.map((feat) => (
                <div
                  key={feat.title}
                  className="bg-surface-container-lowest border border-outline-variant p-6 rounded-[2px] space-y-2"
                >
                  <h4 className="font-headline text-[22px] font-semibold text-on-surface">{feat.title}</h4>
                  <p className="font-body text-[15px] text-on-surface-variant">{feat.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
