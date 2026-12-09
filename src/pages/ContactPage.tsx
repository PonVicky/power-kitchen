import { useState } from 'react';
import { Phone, MapPin, Clock, Send, CheckCircle2, ChevronDown, Wallet, ExternalLink, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';
import { COMPANY_INFO } from '@/data/company';
import { useWhatsApp } from '@/context/WhatsAppContext';

const INPUT_CLASS =
  'w-full bg-surface-container-lowest border border-outline rounded-[4px] px-4 py-2.5 font-body text-[15px] text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary';

const FAQS = [
  {
    q: 'Where is Power Kitchen Equipments located in Madurai?',
    a: 'We are located at Shop No 17, Power Kitchen Equipments, Patrol Pump, Jain School Road, Pasumalai, Madurai - 625004, Tamil Nadu.',
  },
  {
    q: 'What are your showroom and workshop operating hours?',
    a: 'We are open all 7 days of the week—Monday through Sunday from 9:00 AM to 9:00 PM.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept Cash, UPI, PhonePe, and Paytm for wholesale and custom kitchen equipment orders.',
  },
  {
    q: 'Can you build custom fast food stalls and stainless steel display counters?',
    a: 'Yes! We manufacture custom Jindal Stainless Steel (JSL) food stalls, chaat counters, hot display counters, and SS 304 furniture tailored to your exact dimensions.',
  },
];

export function ContactPage() {
  const { openWhatsApp } = useWhatsApp();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    facilityType: 'Hotel / Restaurant',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const buildDirectWhatsAppUrl = () => {
    const lines = [
      `Hello ${COMPANY_INFO.name}!`,
      `Name: ${formData.name || 'Customer'}`,
      `Phone: ${formData.phone || 'Not provided'}`,
      `Email: ${formData.email || 'Not provided'}`,
      formData.company ? `Business: ${formData.company}` : '',
      `Establishment: ${formData.facilityType}`,
      formData.message ? `Details: ${formData.message}` : '',
    ].filter(Boolean);
    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      toast.error('Please fill out all required fields.');
      return;
    }
    setSubmitted(true);
    toast.success('Quote details prepared — click "Send on WhatsApp" to message us directly!');
  };

  return (
    <div className="text-on-surface min-h-screen">
      {/* Editorial Hero Banner */}
      <section className="py-12 lg:py-20 border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-6">
          <span className="inline-flex items-center px-3 py-1 rounded-[2px] bg-surface-container-low border border-outline-variant font-mono text-[12px] font-medium tracking-[0.3px] text-secondary uppercase mb-4">
            Pasumalai, Madurai · Est. {COMPANY_INFO.established}
          </span>
          <h1 className="font-headline text-[32px] leading-[38px] lg:text-[56px] lg:leading-[62px] font-medium tracking-[-0.8px] text-on-surface mb-4">
            Connect with Power Kitchen Equipments
          </h1>
          <p className="font-body text-[18px] leading-[28px] text-on-surface-variant max-w-2xl">
            Request pricing on any of our 29 equipment lines, plan a custom fast food stall, or visit our showroom in Pasumalai, Madurai.
          </p>
        </div>
      </section>

      {/* Main Form & Info Section */}
      <section className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Contact Cards & Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <h2 className="font-headline text-[28px] font-semibold leading-[34px] text-on-surface">
                Showroom &amp; Sales Desk
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
                Visit us near Patrol Pump on Jain School Road, Pasumalai, Madurai or call directly for product quotes and availability.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-4 p-4 rounded-[2px] bg-surface-container-low border border-outline-variant/60">
                  <MapPin className="text-primary shrink-0 mt-0.5" size={18} />
                  <div className="font-body text-[14px]">
                    <span className="font-semibold text-on-surface block mb-0.5">Address</span>
                    <span className="text-on-surface-variant">{COMPANY_INFO.address}</span>
                  </div>
                </div>

                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-start gap-4 p-4 rounded-[2px] bg-surface-container-low border border-outline-variant/60 hover:border-primary transition-colors duration-[120ms]"
                >
                  <Phone className="text-primary shrink-0 mt-0.5" size={18} />
                  <div className="font-body text-[14px]">
                    <span className="font-semibold text-on-surface block mb-0.5">Direct Phone</span>
                    <span className="text-on-surface-variant tabular-nums">{COMPANY_INFO.phone}</span>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-4 rounded-[2px] bg-surface-container-low border border-outline-variant/60">
                  <Clock className="text-primary shrink-0 mt-0.5" size={18} />
                  <div className="font-body text-[14px]">
                    <span className="font-semibold text-on-surface block mb-0.5">Operating Hours</span>
                    <span className="text-on-surface-variant">{COMPANY_INFO.hours}</span>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-[2px] bg-surface-container-low border border-outline-variant/60">
                  <Wallet className="text-primary shrink-0 mt-0.5" size={18} />
                  <div className="font-body text-[14px]">
                    <span className="font-semibold text-on-surface block mb-0.5">Accepted Payments</span>
                    <span className="text-on-surface-variant">{COMPANY_INFO.paymentModes}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openWhatsApp()}
                  className="w-full flex items-center justify-between gap-4 p-4 rounded-[2px] bg-[#16A34A]/10 border border-[#16A34A]/40 hover:border-[#16A34A] transition-colors duration-[120ms] text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <MessageCircle className="text-[#16A34A] shrink-0" size={18} />
                    <div className="font-body text-[14px]">
                      <span className="font-semibold text-on-surface block">Quick WhatsApp Inquiry</span>
                      <span className="text-on-surface-variant text-[13px]">Choose category &amp; send custom message</span>
                    </div>
                  </div>
                  <span className="font-label text-[12px] font-semibold text-[#16A34A] shrink-0">
                    Open →
                  </span>
                </button>
              </div>
            </div>

            {/* Embedded Google Map (Lazy Loaded) */}
            <div className="rounded-[2px] border border-outline-variant overflow-hidden bg-surface-container-low">
              <div className="h-60 w-full relative">
                <iframe
                  title="Power Kitchen Equipments — Pasumalai, Madurai"
                  src={COMPANY_INFO.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="w-full h-full border-0 dark:invert-[0.9] dark:hue-rotate-180 dark:contrast-[0.95]"
                />
              </div>
              <div className="px-4 py-2.5 border-t border-outline-variant flex items-center justify-between gap-2 bg-surface-container-lowest">
                <span className="font-mono text-[11px] text-on-surface-variant truncate">
                  JAIN SCHOOL RD · PASUMALAI, MADURAI
                </span>
                <a
                  href={COMPANY_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-label text-[12px] font-semibold text-primary hover:text-primary-container transition-colors duration-[120ms] shrink-0"
                >
                  <span>Open in Maps</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant p-8 sm:p-10 rounded-[2px]">
            {submitted ? (
              <div className="py-10 space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={28} className="text-success shrink-0" />
                  <h3 className="font-headline text-[28px] font-semibold text-on-surface">
                    Quote request received
                  </h3>
                </div>
                <p className="font-body text-[15px] leading-[24px] text-on-surface-variant max-w-lg">
                  Thank you, <span className="text-on-surface font-semibold">{formData.name}</span>. Our team at Power Kitchen Equipments (Pasumalai, Madurai) will contact you shortly, or you can reach us directly at{' '}
                  <a href={COMPANY_INFO.phoneHref} className="text-primary font-semibold tabular-nums">
                    {COMPANY_INFO.phone}
                  </a>
                  .
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildDirectWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#16A34A] hover:bg-[#15803D] text-white font-label text-[13px] font-semibold transition-colors duration-[120ms]"
                  >
                    <MessageCircle size={15} />
                    <span>Send on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 rounded-[4px] border border-outline bg-surface-container-lowest hover:border-primary text-on-surface font-label text-[13px] font-semibold transition-colors duration-[120ms] cursor-pointer"
                  >
                    Edit Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="font-headline text-[28px] font-semibold leading-[34px] text-on-surface mb-1">
                    Request an itemized quote
                  </h3>
                  <p className="font-body text-[15px] text-on-surface-variant">
                    Share your stall, display counter, or kitchen equipment requirements.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[14px] font-semibold text-on-surface">Your Full Name *</span>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Murugan K"
                      className={INPUT_CLASS}
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[14px] font-semibold text-on-surface">Email Address *</span>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className={INPUT_CLASS}
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[14px] font-semibold text-on-surface">Phone Number *</span>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder={COMPANY_INFO.phone}
                      className={INPUT_CLASS}
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[14px] font-semibold text-on-surface">
                      Business / Shop Name
                    </span>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Restaurant / Bakery / Food Stall"
                      className={INPUT_CLASS}
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[14px] font-semibold text-on-surface">Establishment Type</span>
                  <select
                    value={formData.facilityType}
                    onChange={(e) => setFormData({ ...formData, facilityType: e.target.value })}
                    className={INPUT_CLASS}
                  >
                    <option>Hotel / Restaurant</option>
                    <option>Fast Food Stall / Food Cart</option>
                    <option>Bakery / Sweet Shop</option>
                    <option>Canteen / Hostel / Hospital</option>
                    <option>Catering Service</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[14px] font-semibold text-on-surface">
                    Equipment &amp; Custom Dimensions
                  </span>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="List the display counters, gas tandoors, food stalls, racks, or machines you need..."
                    className={INPUT_CLASS}
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="font-label text-[12px] font-semibold text-on-surface-variant">
                    Pasumalai, Madurai · Open Daily 9 AM – 9 PM
                  </span>
                  <button
                    type="submit"
                    className="px-8 py-3 rounded-[4px] bg-primary hover:bg-primary-container text-on-primary font-label text-[14px] font-semibold transition-colors duration-[120ms] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send size={16} />
                    <span>Submit Quote Request</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 lg:py-20 bg-surface-container-low border-t border-outline-variant">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-headline text-[28px] lg:text-[40px] font-semibold text-on-surface text-center mb-10">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="bg-surface-container-lowest border border-outline-variant rounded-[2px] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between font-label text-[15px] font-semibold text-on-surface cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={18}
                    className={`text-primary transition-transform duration-[120ms] shrink-0 ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 font-body text-[14px] leading-[22px] text-on-surface-variant border-t border-outline-variant/60 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
