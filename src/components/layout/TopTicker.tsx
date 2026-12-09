import { Link } from 'react-router-dom';
import { ChefHat, Flame, Sparkles, Store } from 'lucide-react';

const TICKER_ITEMS = [
  {
    title: 'Fast Food Stalls',
    icon: Store,
    text: 'Jindal Stainless Steel (JSL) stalls & catering carts · ₹ 32.0 K',
    href: '/products/food-stalls',
  },
  {
    title: 'Hot Display Counters',
    icon: Sparkles,
    text: 'SS 304 & toughened glass with 3 adjustable shelves',
    href: '/products/stainless-steel-and-glass-hot-display-counter',
  },
  {
    title: 'Tandoors & Ranges',
    icon: Flame,
    text: 'Commercial gas tandoors, 2-burner ranges & 3-deck ovens',
    href: '/products?category=cooking-tandoors',
  },
  {
    title: 'Pasumalai, Madurai',
    icon: ChefHat,
    text: 'Est. 2013 · 4.9★ rated · Open daily 9 AM – 9 PM',
    href: '/contact',
  },
];

function TickerGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex items-center shrink-0" aria-hidden={hidden || undefined}>
      {TICKER_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.title}
            to={item.href}
            tabIndex={hidden ? -1 : undefined}
            className="inline-flex items-center gap-2.5 px-6 whitespace-nowrap group transition-colors duration-[120ms]"
          >
            <span className="font-label text-[12px] font-semibold tracking-[0.1px] text-on-surface group-hover:text-primary transition-colors duration-[120ms]">
              {item.title}
            </span>
            <span className="w-5 h-5 rounded-full border border-outline-variant bg-surface-container-lowest text-primary flex items-center justify-center shrink-0 group-hover:border-primary transition-colors duration-[120ms]">
              <Icon size={11} strokeWidth={2.2} />
            </span>
            <span className="font-body text-[12px] text-on-surface-variant group-hover:text-on-surface transition-colors duration-[120ms]">
              {item.text}
            </span>
          </Link>
        );
      })}
    </div>
  );
}

export function TopTicker() {
  return (
    <aside
      aria-label="Power Kitchen Equipments highlights"
      className="relative z-20 w-full h-9 bg-surface-container-low border-b border-outline-variant overflow-hidden flex items-center select-none"
    >
      <div className="flex w-max animate-ticker hover:[animation-play-state:paused]">
        <TickerGroup />
        <TickerGroup hidden />
      </div>
    </aside>
  );
}
