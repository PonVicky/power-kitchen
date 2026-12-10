import { useEffect, useMemo, useState } from 'react';
import { MessageCircle, X, ArrowUpRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { useWhatsApp } from '@/context/WhatsAppContext';
import { COMPANY_INFO } from '@/data/company';
import { PRODUCTS_DATA } from '@/data/products';

const REQUIREMENTS = [
  'Display Counter / Bain Marie',
  'Fast Food Stall / Racks / Furniture',
  'Cooking Range / Tandoor / Oven',
  'Chapati / Roti / Prep Machine',
  'Full Commercial Kitchen Setup',
];

const BUSINESS_TYPES = [
  'Hotel / Restaurant',
  'Fast Food Stall / Cart',
  'Bakery / Sweet Shop',
  'Canteen / Hostel',
  'Catering / Other',
];

export function WhatsAppWidget() {
  const { isOpen, prefill, openWhatsApp, closeWhatsApp } = useWhatsApp();

  const [requirement, setRequirement] = useState(REQUIREMENTS[0]!);
  const [businessType, setBusinessType] = useState(BUSINESS_TYPES[0]!);
  const [selectedSlug, setSelectedSlug] = useState('');
  const [note, setNote] = useState('');

  // Sync incoming prefill when modal opens from a product or section CTA
  useEffect(() => {
    if (!isOpen) return;
    if (prefill.requirement && REQUIREMENTS.includes(prefill.requirement)) {
      setRequirement(prefill.requirement);
    }
    if (prefill.businessType && BUSINESS_TYPES.includes(prefill.businessType)) {
      setBusinessType(prefill.businessType);
    }
    setSelectedSlug(prefill.productSlug ?? '');
    if (prefill.note !== undefined) {
      setNote(prefill.note);
    }
  }, [isOpen, prefill]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeWhatsApp();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeWhatsApp]);

  const selectedProduct = useMemo(
    () => PRODUCTS_DATA.find((p) => p.slug === selectedSlug),
    [selectedSlug]
  );

  const composedMessage = useMemo(() => {
    const lines = [
      `Hello ${COMPANY_INFO.name}!`,
      `I would like a quote for: ${requirement}`,
    ];
    if (selectedProduct) {
      lines.push(`Product: ${selectedProduct.name} (${selectedProduct.price})`);
    }
    lines.push(`Business Type: ${businessType}`);
    if (note.trim()) {
      lines.push(`Details / Location: ${note.trim()}`);
    } else {
      lines.push('Please share pricing, availability, and specifications.');
    }
    return lines.join('\n');
  }, [requirement, selectedProduct, businessType, note]);

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(composedMessage)}`;

  const handleContinue = () => {
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    toast.success('Opening WhatsApp with your inquiry message...');
    closeWhatsApp();
  };

  return (
    <>
      {/* Floating WhatsApp Trigger Button */}
      <button
        type="button"
        onClick={() => openWhatsApp()}
        aria-label="Open WhatsApp quick inquiry"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white shadow-lg transition-transform duration-[150ms] hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
      >
        <MessageCircle size={20} className="shrink-0" />
        <span className="hidden sm:inline font-label text-[13px] font-semibold tracking-[0.1px]">
          WhatsApp Quote
        </span>
      </button>

      {/* Interactive WhatsApp Inquiry Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={closeWhatsApp}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="whatsapp-modal-title"
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-surface-container-lowest border border-outline-variant rounded-3xl shadow-2xl overflow-hidden my-auto"
            >
              {/* Modal Header */}
              <div className="px-6 py-4 bg-surface-container-low border-b border-outline-variant flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#16A34A]/15 text-[#16A34A] flex items-center justify-center shrink-0">
                    <MessageCircle size={18} />
                  </div>
                  <div>
                    <h2 id="whatsapp-modal-title" className="font-headline text-[22px] font-semibold leading-tight text-on-surface">
                      Quick WhatsApp Inquiry
                    </h2>
                    <p className="font-mono text-[11px] text-on-surface-variant tabular-nums">
                      To: {COMPANY_INFO.whatsappDisplay} · Pasumalai, Madurai
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeWhatsApp}
                  aria-label="Close modal"
                  className="p-1.5 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
                {/* 1. Requirement */}
                <div className="space-y-2">
                  <span className="font-label text-[13px] font-semibold text-on-surface block">
                    1. What are you looking for?
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {REQUIREMENTS.map((item) => {
                      const active = requirement === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setRequirement(item)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-label text-[12px] font-semibold transition-colors duration-[120ms] cursor-pointer ${
                            active
                              ? 'bg-primary text-on-primary'
                              : 'bg-surface-container-low text-on-surface-variant border border-outline-variant hover:border-primary hover:text-primary'
                          }`}
                        >
                          {active && <Check size={12} />}
                          <span>{item}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Establishment Type */}
                <div className="space-y-2">
                  <span className="font-label text-[13px] font-semibold text-on-surface block">
                    2. Business / Establishment Type
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {BUSINESS_TYPES.map((type) => {
                      const active = businessType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setBusinessType(type)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-label text-[12px] font-semibold transition-colors duration-[120ms] cursor-pointer ${
                            active
                              ? 'bg-secondary text-on-secondary'
                              : 'bg-surface-container-low text-on-surface-variant border border-outline-variant hover:border-secondary hover:text-secondary'
                          }`}
                        >
                          {active && <Check size={12} />}
                          <span>{type}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Specific Product (Optional) */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[13px] font-semibold text-on-surface">
                    3. Specific Product (Optional)
                  </span>
                  <select
                    value={selectedSlug}
                    onChange={(e) => setSelectedSlug(e.target.value)}
                    className="w-full bg-surface-container-low border border-outline-variant rounded-xl px-3.5 py-2 font-body text-[14px] text-on-surface focus:outline-none focus:border-primary"
                  >
                    <option value="">General Inquiry / Multiple Items</option>
                    {PRODUCTS_DATA.map((prod) => (
                      <option key={prod.id} value={prod.slug}>
                        {prod.name} ({prod.price})
                      </option>
                    ))}
                  </select>
                </label>

                {/* 4. Optional City / Note */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[13px] font-semibold text-on-surface">
                    4. City or Custom Requirements (Optional)
                  </span>
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="e.g. Madurai, custom size, quantity needed..."
                    className="w-full bg-surface-container-low border border-outline-variant rounded-xl px-3.5 py-2 font-body text-[14px] text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary"
                  />
                </label>

                {/* Live Message Preview */}
                <div className="space-y-1.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2px] text-on-surface-variant block">
                    Message Preview
                  </span>
                  <pre className="whitespace-pre-wrap font-mono text-[12px] leading-[18px] text-on-surface bg-surface-container-low border border-outline-variant rounded-xl p-3">
                    {composedMessage}
                  </pre>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="px-6 py-4 bg-surface-container-low border-t border-outline-variant flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={closeWhatsApp}
                  className="px-4 py-2 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-[12.5px] font-semibold hover:border-primary transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleContinue}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-label text-[12.5px] font-semibold transition-colors cursor-pointer"
                >
                  <MessageCircle size={16} />
                  <span>Continue to WhatsApp</span>
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
