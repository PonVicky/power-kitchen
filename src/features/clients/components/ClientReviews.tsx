import { useState } from 'react';
import { Star, ThumbsUp, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';

interface ClientReview {
  id: string;
  author: string;
  initials: string;
  date: string;
  rating: number;
  highlight: string;
  text: string;
  helpfulCount: number;
  ownerResponse?: {
    date: string;
    text: string;
  };
}

const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    author: 'Murugan',
    initials: 'MU',
    date: '08 Sept 2025',
    rating: 5,
    highlight: 'High quality products',
    text: 'Power Kitchen Equipments truly stands out in the market for its exceptional quality products. Each item reflects meticulous craftsmanship and durability, making them a reliable choice for any kitchen enthusiast. The range is impressive, catering to both professional chefs and home cooks alike. I highly recommend Power Kitchen Equipments for anyone looking to elevate their culinary experience!',
    helpfulCount: 14,
    ownerResponse: {
      date: '09 Sept 2025',
      text: 'Thank you for your valuable review',
    },
  },
  {
    id: 'rev-2',
    author: 'Ravi',
    initials: 'RA',
    date: '08 Sept 2025',
    rating: 5,
    highlight: 'Reasonably priced',
    text: 'I had a great experience with Power Kitchen Equipments. The products are very good and reasonably priced. I found many kitchen tools and machines that help me cook better. The staff was friendly and helpful, answering all my questions. I liked the variety of items they offer. Overall, I am happy with my visit and would recommend Power Kitchen Equipments to others looking for quality kitchen products at good prices.',
    helpfulCount: 11,
    ownerResponse: {
      date: '09 Sept 2025',
      text: '❤️ 👏',
    },
  },
  {
    id: 'rev-3',
    author: 'Sarswathy',
    initials: 'SA',
    date: '13 Aug 2025',
    rating: 5,
    highlight: 'Quick delivery',
    text: 'Good quality with nice work and super finishing ❤️. Good to purchase and quick delivery within the date 😊 good to purchase 😍 👏 👍',
    helpfulCount: 9,
    ownerResponse: {
      date: '09 Sept 2025',
      text: 'Thank you for your valuable review 👏 👏',
    },
  },
  {
    id: 'rev-4',
    author: 'Guru',
    initials: 'GU',
    date: '13 Aug 2025',
    rating: 5,
    highlight: 'Great service',
    text: 'Very good product quality and good service',
    helpfulCount: 7,
    ownerResponse: {
      date: '13 Aug 2025',
      text: 'TQ',
    },
  },
  {
    id: 'rev-5',
    author: 'Saravana Saro',
    initials: 'SS',
    date: '25 Sept 2025',
    rating: 5,
    highlight: 'Nice response',
    text: 'Good quality and nice response',
    helpfulCount: 6,
  },
  {
    id: 'rev-6',
    author: 'Akash A',
    initials: 'AA',
    date: '13 Aug 2025',
    rating: 5,
    highlight: 'Commercial grade',
    text: 'Solid stainless steel build and dependable support from the Power Kitchens team. Smooth ordering experience and timely delivery.',
    helpfulCount: 8,
    ownerResponse: {
      date: '14 Aug 2025',
      text: 'Thank you for trusting Power Kitchens!',
    },
  },
];

const LONG_TEXT_THRESHOLD = 155;

export function ClientReviews() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="py-12 lg:py-20 bg-surface-container-low border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header + Aggregate Rating Strip */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b border-outline-variant">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[12px] font-medium leading-[16px] tracking-[0.3px] text-primary uppercase">
              Verified Customer Reviews
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[46px] font-semibold tracking-[-0.5px] text-on-surface">
              What Chefs &amp; Buyers Say
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-on-surface-variant max-w-xl">
              Real feedback on our stainless steel workmanship, pricing, and delivery across commercial and culinary buyers.
            </p>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant px-6 py-4 rounded-[2px] flex items-center gap-5 shrink-0">
            <div className="font-headline text-[42px] font-semibold leading-none text-primary tabular-nums">
              {COMPANY_INFO.rating}
            </div>
            <div className="border-l border-outline-variant pl-5 space-y-1">
              <div className="flex items-center gap-1" aria-label={`${COMPANY_INFO.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className="fill-warning text-warning" />
                ))}
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2px] text-on-surface-variant tabular-nums">
                Based on {COMPANY_INFO.ratingCount} Verified Ratings
              </div>
            </div>
          </div>
        </div>

        {/* Uniform Standard-Size Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {CLIENT_REVIEWS.map((review) => {
            const isLong = review.text.length > LONG_TEXT_THRESHOLD;
            const isExpanded = Boolean(expandedIds[review.id]);

            return (
              <article
                key={review.id}
                className="h-full bg-surface-container-lowest border border-outline-variant rounded-[2px] p-6 flex flex-col justify-between gap-4"
              >
                {/* Top: Reviewer Header + Rating + Standard Review Body */}
                <div className="flex flex-col gap-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-[2px] bg-surface-container-low border border-outline-variant flex items-center justify-center font-mono text-[12px] font-semibold text-primary shrink-0">
                        {review.initials}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-label text-[15px] font-semibold text-on-surface truncate">
                          {review.author}
                        </h3>
                        <span className="font-mono text-[11px] text-on-surface-variant tabular-nums">
                          {review.date}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Rating Stars + Highlight Pill (fixed height row) */}
                  <div className="min-h-[28px] flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} size={14} className="fill-warning text-warning" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[2px] bg-surface-container-low border border-outline-variant font-mono text-[11px] font-medium text-on-surface-variant">
                      <ThumbsUp size={10} className="text-primary" />
                      {review.highlight}
                    </span>
                  </div>

                  {/* Standardized Height Review Text */}
                  <div className="min-h-[112px] flex flex-col justify-between">
                    <p
                      className={`font-body text-[14px] leading-[22px] text-on-surface-variant ${isLong && !isExpanded ? 'line-clamp-4' : ''
                        }`}
                    >
                      &ldquo;{review.text}&rdquo;
                    </p>
                    {isLong && (
                      <button
                        type="button"
                        onClick={() => toggleExpand(review.id)}
                        className="self-start mt-1.5 font-label text-[12px] font-semibold text-primary hover:text-primary-container transition-colors duration-[120ms] cursor-pointer"
                      >
                        {isExpanded ? 'Show less' : 'Read full review'}
                      </button>
                    )}
                  </div>
                </div>

                {/* Bottom: Owner Response Slot + Action Bar */}
                <div className="mt-auto flex flex-col gap-4">
                  {review.ownerResponse ? (
                    <div className="bg-surface-container-low border-l-2 border-primary p-3.5 rounded-[2px] min-h-[84px] flex flex-col justify-center gap-1.5">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2 min-w-0">
                          <img
                            src={COMPANY_INFO.vendorAvatar}
                            alt={COMPANY_INFO.name}
                            loading="lazy"
                            decoding="async"
                            className="w-5 h-5 rounded-[2px] object-cover shrink-0 border border-outline-variant"
                          />
                          <span className="font-label text-[12px] font-semibold text-on-surface truncate">
                            {COMPANY_INFO.name}
                          </span>
                          <span className="px-1.5 py-0.5 rounded-[2px] bg-surface-container-lowest border border-outline-variant font-mono text-[10px] font-medium text-secondary shrink-0">
                            Owner Response
                          </span>
                        </div>
                        <span className="font-mono text-[10px] text-on-surface-variant tabular-nums shrink-0">
                          {review.ownerResponse.date}
                        </span>
                      </div>
                      <p className="font-body text-[13px] leading-[19px] text-on-surface-variant">
                        {review.ownerResponse.text}
                      </p>
                    </div>
                  ) : (
                    <div className="bg-surface-container-low/60 border border-dashed border-outline-variant p-3.5 rounded-[2px] min-h-[84px] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-on-surface-variant">
                        <CheckCircle2 size={15} className="text-success shrink-0" />
                        <span className="font-mono text-[11px] uppercase tracking-[0.2px]">
                          Verified Client Feedback
                        </span>
                      </div>
                      <span className="font-mono text-[10px] text-on-surface-variant tabular-nums">
                        5.0 / 5.0
                      </span>
                    </div>
                  )}


                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
