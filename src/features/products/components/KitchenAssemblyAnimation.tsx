import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ASSEMBLY_STEPS = [
  { title: 'The Foundation', description: 'Every great kitchen starts with a rock-solid stainless steel cabinet frame.' },
  { title: 'Structural Legs', description: 'Heavy-gauge adjustable legs provide stability on any kitchen floor.' },
  { title: 'Oven Chamber', description: 'Insulated oven door with double-glass window for efficient heat retention.' },
  { title: 'Storage Drawer', description: 'Stainless steel storage drawer for utensils and bakeware.' },
  { title: 'The Cooktop', description: 'Seamless cooktop surface designed for professional-grade performance.' },
  { title: 'Power Burners', description: 'High BTU cast iron burners — up to 30,000 BTU per burner.' },
  { title: 'Heavy-duty Grates', description: 'Removable cast iron grates rated for commercial pots and pans.' },
  { title: 'Control Panel', description: 'Precision gas valve controls with clear markings and intuitive layout.' },
  { title: 'Gas Controls', description: 'Individual dial control for each burner — from simmer to full power.' },
  { title: 'Ready to Cook', description: 'Fully assembled. Certified. Ready for your commercial kitchen.' },
];

export function KitchenAssemblyAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      const stepIndex = Math.min(
        Math.floor(latest * ASSEMBLY_STEPS.length),
        ASSEMBLY_STEPS.length - 1
      );
      setActiveStep(stepIndex >= 0 ? stepIndex : 0);
    });
  }, [scrollYProgress]);

  const bodyOpacity = useTransform(scrollYProgress, [0.0, 0.15], [0, 1]);
  const bodyScale = useTransform(scrollYProgress, [0.0, 0.15], [0.8, 1]);

  const legsY = useTransform(scrollYProgress, [0.08, 0.22], [100, 0]);
  const legsOpacity = useTransform(scrollYProgress, [0.08, 0.22], [0, 1]);

  const doorX = useTransform(scrollYProgress, [0.18, 0.32], [-200, 0]);
  const doorOpacity = useTransform(scrollYProgress, [0.18, 0.32], [0, 1]);

  const drawerX = useTransform(scrollYProgress, [0.28, 0.42], [200, 0]);
  const drawerOpacity = useTransform(scrollYProgress, [0.28, 0.42], [0, 1]);

  const cooktopY = useTransform(scrollYProgress, [0.38, 0.52], [-100, 0]);
  const cooktopOpacity = useTransform(scrollYProgress, [0.38, 0.52], [0, 1]);

  const burnersY = useTransform(scrollYProgress, [0.48, 0.62], [-50, 0]);
  const burnersOpacity = useTransform(scrollYProgress, [0.48, 0.62], [0, 1]);

  const gratesY = useTransform(scrollYProgress, [0.58, 0.72], [-30, 0]);
  const gratesOpacity = useTransform(scrollYProgress, [0.58, 0.72], [0, 1]);

  const panelZ = useTransform(scrollYProgress, [0.68, 0.82], [0.5, 1]);
  const panelOpacity = useTransform(scrollYProgress, [0.68, 0.82], [0, 1]);

  const backsplashY = useTransform(scrollYProgress, [0.75, 0.9], [50, 0]);
  const backsplashOpacity = useTransform(scrollYProgress, [0.75, 0.9], [0, 1]);

  const flamesOpacity = useTransform(scrollYProgress, [0.85, 0.99], [0, 1]);
  const flamesScale = useTransform(scrollYProgress, [0.88, 1.0], [0.8, 1]);

  return (
    <section ref={containerRef} className="relative h-[400vh] bg-surface-container-low">
      <div className="sticky top-0 h-screen w-full flex flex-col md:flex-row items-center justify-between overflow-hidden px-6 md:px-16 lg:px-24">
        <div className="w-full md:w-5/12 z-10 flex flex-col justify-center h-1/2 md:h-full pr-0 md:pr-12">
          <div className="inline-flex items-center gap-2 font-mono text-[12px] font-medium text-primary uppercase tracking-[0.3px] mb-3">
            <span>Engineering Showcase</span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          </div>

          <h2 className="text-[28px] lg:text-[40px] leading-[1.15] font-semibold font-headline text-on-surface mb-4">
            Built with Precision.<br />Part by Part.
          </h2>
          <p className="font-body text-[15px] leading-[24px] text-on-surface-variant max-w-md h-[72px] md:h-[48px] mb-6 overflow-hidden">
            {ASSEMBLY_STEPS[activeStep]?.description}
          </p>
          <div className="font-mono text-[12px] font-medium text-secondary tabular-nums h-5 leading-5 whitespace-nowrap">
            {String(activeStep + 1).padStart(2, '0')} / {ASSEMBLY_STEPS.length} — {ASSEMBLY_STEPS[activeStep]?.title}
          </div>
        </div>

        <div className="w-full md:w-7/12 h-1/2 md:h-full flex items-center justify-center relative">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-outline-variant)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-outline-variant)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

          <svg viewBox="0 0 500 580" className="w-full max-w-[450px] lg:max-w-[480px] h-auto drop-shadow-xl z-10">
            <motion.g style={{ y: backsplashY, opacity: backsplashOpacity }}>
              <rect x="70" y="80" width="360" height="120" fill="#9CA3AF" rx="4" />
              <rect x="75" y="85" width="350" height="110" fill="#78716C" rx="2" />
              <rect x="60" y="70" width="380" height="10" fill="#E7E5E4" rx="2" />
            </motion.g>

            <motion.g style={{ opacity: bodyOpacity, scale: bodyScale, originX: '250px', originY: '400px' }}>
              <rect x="80" y="230" width="340" height="260" fill="#44403C" rx="6" />
              <rect x="85" y="235" width="330" height="250" fill="#A8A29E" rx="4" />
              <rect x="85" y="235" width="10" height="250" fill="#78716C" />
              <rect x="405" y="235" width="10" height="250" fill="#78716C" />
            </motion.g>

            <motion.g style={{ y: legsY, opacity: legsOpacity }}>
              <rect x="100" y="485" width="30" height="60" fill="#44403C" rx="2" />
              <rect x="370" y="485" width="30" height="60" fill="#44403C" rx="2" />
              <rect x="95" y="540" width="40" height="15" fill="#1C1917" rx="3" />
              <rect x="365" y="540" width="40" height="15" fill="#1C1917" rx="3" />
            </motion.g>

            <motion.g style={{ x: drawerX, opacity: drawerOpacity }}>
              <rect x="105" y="415" width="290" height="60" fill="#78716C" rx="3" />
              <rect x="110" y="420" width="280" height="50" fill="#57534E" rx="2" />
              <rect x="210" y="440" width="80" height="8" fill="#D97706" rx="4" />
            </motion.g>

            <motion.g style={{ x: doorX, opacity: doorOpacity }}>
              <rect x="105" y="295" width="290" height="110" fill="#78716C" rx="4" />
              <rect x="125" y="310" width="250" height="80" fill="#292524" rx="2" />
              <rect x="135" y="320" width="230" height="60" fill="#1C1917" rx="1" />
              <rect x="140" y="325" width="220" height="50" fill="#F59E0B" fillOpacity="0.1" />
              <rect x="175" y="302" width="150" height="10" fill="#D97706" rx="4" />
            </motion.g>

            <motion.g style={{ y: cooktopY, opacity: cooktopOpacity }}>
              <rect x="75" y="220" width="350" height="18" fill="#57534E" rx="3" />
              <rect x="70" y="215" width="360" height="8" fill="#E7E5E4" rx="2" />
            </motion.g>

            <motion.g style={{ y: burnersY, opacity: burnersOpacity }}>
              <circle cx="130" cy="219" r="16" fill="#1C1917" />
              <circle cx="250" cy="219" r="16" fill="#1C1917" />
              <circle cx="370" cy="219" r="16" fill="#1C1917" />
              <circle cx="130" cy="219" r="10" fill="#44403C" />
              <circle cx="250" cy="219" r="10" fill="#44403C" />
              <circle cx="370" cy="219" r="10" fill="#44403C" />
            </motion.g>

            <motion.g style={{ opacity: flamesOpacity, scale: flamesScale, originX: '250px', originY: '219px' }}>
              {[130, 250, 370].map((cx) => (
                <g key={cx}>
                  <polygon points={`${cx - 18},215 ${cx - 14},204 ${cx - 10},215`} fill="#3B82F6" opacity="0.9" />
                  <polygon points={`${cx - 11},215 ${cx - 7},199 ${cx - 3},215`} fill="#2563EB" opacity="0.9" />
                  <polygon points={`${cx - 4},215 ${cx},194 ${cx + 4},215`} fill="#3B82F6" />
                  <polygon points={`${cx + 3},215 ${cx + 7},199 ${cx + 11},215`} fill="#2563EB" opacity="0.9" />
                  <polygon points={`${cx + 10},215 ${cx + 14},204 ${cx + 18},215`} fill="#3B82F6" opacity="0.9" />
                  <polygon points={`${cx - 17},215 ${cx - 14},207 ${cx - 11},215`} fill="#93C5FD" />
                  <polygon points={`${cx - 10},215 ${cx - 7},202 ${cx - 4},215`} fill="#60A5FA" />
                  <polygon points={`${cx - 3},215 ${cx},197 ${cx + 3},215`} fill="#BFDBFE" />
                  <polygon points={`${cx + 4},215 ${cx + 7},202 ${cx + 10},215`} fill="#60A5FA" />
                  <polygon points={`${cx + 11},215 ${cx + 14},207 ${cx + 17},215`} fill="#93C5FD" />
                </g>
              ))}
            </motion.g>

            <motion.g style={{ y: gratesY, opacity: gratesOpacity }}>
              <rect x="95" y="210" width="70" height="8" fill="#1C1917" rx="1" />
              <path d="M 130 205 L 130 223" stroke="#1C1917" strokeWidth="4" />
              <rect x="215" y="210" width="70" height="8" fill="#1C1917" rx="1" />
              <path d="M 250 205 L 250 223" stroke="#1C1917" strokeWidth="4" />
              <rect x="335" y="210" width="70" height="8" fill="#1C1917" rx="1" />
              <path d="M 370 205 L 370 223" stroke="#1C1917" strokeWidth="4" />
            </motion.g>

            <motion.g style={{ scale: panelZ, opacity: panelOpacity, originX: '250px', originY: '250px' }}>
              <rect x="85" y="245" width="330" height="42" fill="#E7E5E4" rx="2" />
              <rect x="90" y="249" width="320" height="34" fill="#A8A29E" rx="1" />
              {[120, 170, 220, 280, 330, 380].map((cx) => (
                <g key={cx}>
                  <circle cx={cx} cy="266" r="10" fill="#44403C" />
                  <line x1={cx} y1="258" x2={cx} y2="266" stroke="#D97706" strokeWidth="2.5" />
                </g>
              ))}
            </motion.g>
          </svg>
        </div>
      </div>
    </section>
  );
}
