import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  BakeryOvenSvg,
  ChefKnifeSvg,
  DisplayCounterSvg,
  FoodCartSvg,
  ForkSpoonSvg,
  GasRangeSvg,
  LadleSvg,
  MixingBowlSvg,
  SkilletSvg,
  SpatulaSvg,
  StockpotSvg,
  TandoorSvg,
  WhiskSvg,
  WorktableSvg,
} from '@/components/layout/KitchenSilhouettes';

interface SectionParallaxProps {
  variant: 'navy' | 'adaptive';
}

export function SectionParallax({ variant }: SectionParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.3,
  });

  const isNavy = variant === 'navy';

  const layerUpY = useTransform(smoothProgress, [0, 1], isNavy ? [75, -75] : [170, -170]);
  const layerDownY = useTransform(smoothProgress, [0, 1], isNavy ? [-65, 65] : [-140, 140]);
  const layerDeepY = useTransform(smoothProgress, [0, 1], isNavy ? [105, -105] : [220, -220]);

  const panRotate = useTransform(smoothProgress, [0, 1], [-58, -32]);
  const bowlRotate = useTransform(smoothProgress, [0, 1], [6, 26]);
  const whiskRotate = useTransform(smoothProgress, [0, 1], [10, 34]);

  const neutralTone = isNavy
    ? 'text-white opacity-[0.22]'
    : 'text-brand-navy opacity-[0.16] dark:text-white dark:opacity-[0.18]';

  const accentTone = isNavy
    ? 'text-brand-crimson-bright opacity-[0.28]'
    : 'text-brand-crimson opacity-[0.18] dark:text-brand-crimson-bright dark:opacity-[0.22]';

  if (isNavy) {
    return (
      <div
        ref={containerRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden z-[1] select-none"
      >
        <motion.div style={{ y: shouldReduceMotion ? 0 : layerUpY }} className="absolute inset-0">
          <GasRangeSvg className={`absolute -right-4 sm:right-[2%] top-[12%] w-24 sm:w-32 h-auto -rotate-[8deg] ${neutralTone}`} />
          <MixingBowlSvg
            style={{ rotate: shouldReduceMotion ? 14 : bowlRotate }}
            className={`hidden sm:block absolute left-[34%] bottom-[8%] w-24 sm:w-28 h-auto ${neutralTone}`}
          />
        </motion.div>

        <motion.div style={{ y: shouldReduceMotion ? 0 : layerDownY }} className="absolute inset-0">
          <SkilletSvg
            style={{ rotate: shouldReduceMotion ? -45 : panRotate }}
            className={`absolute -left-3 sm:left-[1%] top-[10%] w-24 sm:w-28 h-auto ${accentTone}`}
          />
          <DisplayCounterSvg className={`hidden md:block absolute left-[42%] top-[8%] w-28 sm:w-32 h-auto rotate-[9deg] ${accentTone}`} />
        </motion.div>

        <motion.div style={{ y: shouldReduceMotion ? 0 : layerDeepY }} className="absolute inset-0">
          <TandoorSvg className={`hidden sm:block absolute left-[4%] bottom-[10%] w-24 sm:w-28 h-auto rotate-[12deg] ${neutralTone}`} />
          <WhiskSvg
            style={{ rotate: shouldReduceMotion ? 22 : whiskRotate }}
            className={`absolute right-[6%] bottom-[10%] w-16 sm:w-20 h-auto ${accentTone}`}
          />
        </motion.div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden z-[1] select-none"
    >
      {/* Layer A: Upward Parallax across WhyChooseUs -> Reviews -> CTA */}
      <motion.div style={{ y: shouldReduceMotion ? 0 : layerUpY }} className="absolute inset-0">
        <GasRangeSvg className={`absolute -right-4 sm:right-[1%] top-[6%] w-24 sm:w-32 h-auto -rotate-[8deg] ${neutralTone}`} />
        <MixingBowlSvg
          style={{ rotate: shouldReduceMotion ? 14 : bowlRotate }}
          className={`absolute left-[24%] top-[14%] w-24 sm:w-28 h-auto ${neutralTone}`}
        />
        <WorktableSvg className={`hidden sm:block absolute left-[46%] top-[44%] w-24 sm:w-28 h-auto -rotate-[9deg] ${neutralTone}`} />
        <TandoorSvg className={`hidden sm:block absolute -left-3 sm:left-[2%] top-[52%] w-24 sm:w-28 h-auto rotate-[11deg] ${accentTone}`} />
        <BakeryOvenSvg className={`hidden sm:block absolute left-[24%] top-[82%] w-24 sm:w-28 h-auto rotate-[8deg] ${accentTone}`} />
        <ForkSpoonSvg className={`hidden sm:block absolute left-[64%] top-[86%] w-20 sm:w-24 h-auto rotate-[16deg] ${neutralTone}`} />
      </motion.div>

      {/* Layer B: Counter-Drift Lag Parallax */}
      <motion.div style={{ y: shouldReduceMotion ? 0 : layerDownY }} className="absolute inset-0">
        <SkilletSvg
          style={{ rotate: shouldReduceMotion ? -45 : panRotate }}
          className={`absolute -left-2 sm:left-[2%] top-[4%] w-24 sm:w-28 h-auto ${accentTone}`}
        />
        <FoodCartSvg className={`hidden md:block absolute left-[25%] top-[34%] w-28 sm:w-32 h-auto -rotate-[7deg] ${neutralTone}`} />
        <DisplayCounterSvg className={`hidden sm:block absolute -right-4 sm:right-[1%] top-[36%] w-28 sm:w-32 h-auto rotate-[9deg] ${accentTone}`} />
        <ChefKnifeSvg className={`absolute left-[48%] top-[64%] w-16 sm:w-20 h-auto -rotate-[24deg] ${neutralTone}`} />
      </motion.div>

      {/* Layer C: Deeper Hover Parallax */}
      <motion.div style={{ y: shouldReduceMotion ? 0 : layerDeepY }} className="absolute inset-0">
        <LadleSvg className={`hidden sm:block absolute left-[46%] top-[7%] w-18 sm:w-22 h-auto rotate-[20deg] ${neutralTone}`} />
        <SpatulaSvg className={`hidden sm:block absolute left-[68%] top-[28%] w-20 sm:w-24 h-auto -rotate-[24deg] ${accentTone}`} />
        <StockpotSvg className={`hidden sm:block absolute -right-4 sm:right-[2%] top-[58%] w-24 sm:w-28 h-auto -rotate-[14deg] ${neutralTone}`} />
        <WhiskSvg
          style={{ rotate: shouldReduceMotion ? 22 : whiskRotate }}
          className={`absolute left-[4%] top-[70%] w-16 sm:w-20 h-auto ${accentTone}`}
        />
      </motion.div>
    </div>
  );
}
