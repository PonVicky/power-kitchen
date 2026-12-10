import { Link } from 'react-router-dom';
import { ArrowRight, Star, ThumbsUp } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';

const FEATURED_REVIEWS = [
  {
    id: 'home-rev-1',
    author: 'Murugan',
    initials: 'MU',
    date: '08 Sept 2025',
    highlight: 'High quality products',
    quote:
      'Power Kitchen Equipments truly stands out in the market for its exceptional quality products. Each item reflects meticulous craftsmanship and durability.',
  },
  {
    id: 'home-rev-2',
    author: 'Ravi',
    initials: 'RA',
    date: '08 Sept 2025',
    highlight: 'Reasonably priced',
    quote:
      'The products are very good and reasonably priced. The staff was friendly and helpful, answering all my questions with great variety on offer.',
  },
  {
    id: 'home-rev-3',
    author: 'Sarswathy',
    initials: 'SA',
    date: '13 Aug 2025',
    highlight: 'Quick delivery',
    quote:
      'Good quality with nice work and super finishing ❤️. Good to purchase and quick delivery within the date 😊.',
  },
  {
    id: 'home-rev-4',
    author: 'Guru',
    initials: 'GU',
    date: '13 Aug 2025',
    highlight: 'Great service',
    quote: 'Very good product quality and good service.',
  },
];

export function HomeReviewsStrip() {
  return (
    <section className="py-14 lg:py-20 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="flex flex-col gap-2">
            <span className="inline-flex self-start items-center px-3 py-1 rounded-full bg-brand-crimson/10 text-primary font-mono text-[11px] font-semibold tracking-[0.3px] uppercase">
              Verified Buyer Feedback
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[38px] md:leading-[44px] font-bold tracking-[-0.4px] text-on-surface">
              Rated {COMPANY_INFO.rating}★ Across Madurai
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-on-surface-variant max-w-xl">
              Trusted by restaurant owners, caterers, and culinary buyers across {COMPANY_INFO.ratingCount} verified reviews.
            </p>
          </div>

          <Link
            to="/clients"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-outline-variant bg-surface-container-low hover:border-primary hover:text-primary font-label text-[13px] font-semibold text-secondary transition-colors duration-[120ms] shrink-0"
          >
            <span>Read all reviews &amp; projects</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {FEATURED_REVIEWS.map((rev) => (
            <article
              key={rev.id}
              className="h-full bg-surface-container-lowest border border-outline-variant rounded-2xl p-5 flex flex-col justify-between gap-4 card-elevated"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={13} className="fill-warning text-warning" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container-low border border-outline-variant font-mono text-[10px] font-medium text-on-surface-variant">
                    <ThumbsUp size={9} className="text-primary" />
                    {rev.highlight}
                  </span>
                </div>

                <p className="font-body text-[14px] leading-[22px] text-on-surface-variant line-clamp-4 min-h-[88px]">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>

              <div className="pt-3 border-t border-outline-variant flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-8 h-8 rounded-full bg-brand-navy text-white font-mono text-[11px] font-semibold flex items-center justify-center shrink-0">
                    {rev.initials}
                  </span>
                  <span className="font-label text-[13px] font-semibold text-on-surface truncate">
                    {rev.author}
                  </span>
                </div>
                <span className="font-mono text-[10px] text-on-surface-variant tabular-nums shrink-0">
                  {rev.date}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
