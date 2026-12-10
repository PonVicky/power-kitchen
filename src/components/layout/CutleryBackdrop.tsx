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

export function CutleryBackdrop() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const smoothScrollY = useSpring(scrollY, {
    stiffness: 110,
    damping: 22,
    mass: 0.3,
  });

  const layerFastUpY = useTransform(smoothScrollY, (y) => -y * 0.24);
  const layerMidLagY = useTransform(smoothScrollY, (y) => y * 0.32);
  const layerDeepHoverY = useTransform(smoothScrollY, (y) => y * 0.48);

  const panRotate = useTransform(smoothScrollY, (y) => -45 - y * 0.012);
  const bowlRotate = useTransform(smoothScrollY, (y) => 14 + y * 0.01);
  const whiskRotate = useTransform(smoothScrollY, (y) => 22 + y * 0.012);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none text-on-surface"
    >
      {/* Layer A: Faster Upward Parallax */}
      <motion.div style={{ y: shouldReduceMotion ? 0 : layerFastUpY }} className="absolute inset-0">
        <GasRangeSvg className="absolute -right-5 sm:right-[1%] top-[8%] w-24 sm:w-32 h-auto -rotate-[8deg] opacity-[0.2] dark:opacity-[0.2]" />
        <MixingBowlSvg
          style={{ rotate: shouldReduceMotion ? 14 : bowlRotate }}
          className="absolute left-[22%] top-[16%] w-24 sm:w-28 h-auto opacity-[0.2] dark:opacity-[0.2]"
        />
        <WorktableSvg className="hidden sm:block absolute left-[46%] top-[53%] w-24 sm:w-28 h-auto -rotate-[9deg] opacity-[0.2] dark:opacity-[0.2]" />
        <TandoorSvg className="hidden sm:block absolute -left-3 sm:left-[2%] top-[58%] w-24 sm:w-28 h-auto rotate-[11deg] text-primary opacity-[0.22] dark:opacity-[0.22]" />
        <BakeryOvenSvg className="hidden sm:block absolute left-[24%] top-[90%] w-24 sm:w-28 h-auto rotate-[8deg] text-primary opacity-[0.22] dark:opacity-[0.22]" />
        <ForkSpoonSvg className="hidden sm:block absolute left-[64%] top-[92%] w-20 sm:w-24 h-auto rotate-[16deg] opacity-[0.2] dark:opacity-[0.2]" />
      </motion.div>

      {/* Layer B: Mid-Depth Lag Parallax */}
      <motion.div style={{ y: shouldReduceMotion ? 0 : layerMidLagY }} className="absolute inset-0">
        <SkilletSvg
          style={{ rotate: shouldReduceMotion ? -45 : panRotate }}
          className="absolute -left-2 sm:left-[2%] top-[3%] w-24 sm:w-28 h-auto text-primary opacity-[0.22] dark:opacity-[0.22]"
        />
        <FoodCartSvg className="hidden md:block absolute left-[24%] top-[32%] w-28 sm:w-32 h-auto -rotate-[7deg] opacity-[0.2] dark:opacity-[0.2]" />
        <DisplayCounterSvg className="hidden sm:block absolute -right-4 sm:right-[1%] top-[33%] w-28 sm:w-32 h-auto rotate-[9deg] text-primary opacity-[0.22] dark:opacity-[0.22]" />
        <ChefKnifeSvg className="absolute left-[48%] top-[54%] w-16 sm:w-20 h-auto -rotate-[24deg] opacity-[0.2] dark:opacity-[0.2]" />
      </motion.div>

      {/* Layer C: Deep Hover Parallax */}
      <motion.div style={{ y: shouldReduceMotion ? 0 : layerDeepHoverY }} className="absolute inset-0">
        <LadleSvg className="hidden sm:block absolute left-[46%] top-[5%] w-18 sm:w-22 h-auto rotate-[20deg] opacity-[0.2] dark:opacity-[0.2]" />
        <SpatulaSvg className="hidden sm:block absolute left-[68%] top-[24%] w-20 sm:w-24 h-auto -rotate-[24deg] text-primary opacity-[0.2] dark:opacity-[0.2]" />
        <StockpotSvg className="hidden sm:block absolute -right-4 sm:right-[2%] top-[42%] w-24 sm:w-28 h-auto -rotate-[14deg] opacity-[0.2] dark:opacity-[0.2]" />
        <WhiskSvg
          style={{ rotate: shouldReduceMotion ? 22 : whiskRotate }}
          className="absolute left-[4%] top-[44%] w-16 sm:w-20 h-auto text-primary opacity-[0.22] dark:opacity-[0.22]"
        />
      </motion.div>
    </div>
  );
}
