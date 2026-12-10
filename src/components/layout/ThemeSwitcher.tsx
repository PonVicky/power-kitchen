import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Moon, Palette, Sun } from 'lucide-react';
import { COLOR_THEMES, useTheme } from '@/context/ThemeContext';

interface ThemeSwitcherProps {
  variant?: 'desktop' | 'mobile';
}

export function ThemeSwitcher({ variant = 'desktop' }: ThemeSwitcherProps) {
  const { theme, toggleTheme, palette, setPalette } = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeOption = COLOR_THEMES.find((item) => item.id === palette) ?? COLOR_THEMES[0];
  const isDark = theme === 'dark';

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const triggerClass =
    variant === 'desktop'
      ? 'h-8 px-2.5 rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20 flex items-center gap-1.5 transition-colors duration-[120ms] cursor-pointer'
      : 'h-8 px-2 rounded-full border border-outline-variant bg-surface-container-low text-on-surface-variant hover:text-primary flex items-center gap-1 transition-colors cursor-pointer';

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`Change color theme (current: ${activeOption.name})`}
        title={`Color theme: ${activeOption.name}`}
        className={triggerClass}
      >
        <span className="inline-flex items-center -space-x-1 shrink-0" aria-hidden="true">
          <span
            className="w-3 h-3 rounded-full ring-1 ring-white/70"
            style={{ backgroundColor: activeOption.bandColor }}
          />
          <span
            className="w-3 h-3 rounded-full ring-1 ring-white/70"
            style={{ backgroundColor: activeOption.accentColor }}
          />
        </span>
        {variant === 'desktop' ? (
          <>
            <Palette size={13} className="opacity-85 hidden xl:block" />
            <ChevronDown
              size={12}
              className={`opacity-80 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
            />
          </>
        ) : (
          <Palette size={13} />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label="Color themes"
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.14 }}
            className="absolute right-0 top-full mt-2 w-64 rounded-2xl bg-surface-container-lowest border border-outline-variant shadow-xl p-2 z-50 text-on-surface"
          >
            <div className="flex items-center justify-between px-2.5 py-1.5 mb-1 border-b border-outline-variant">
              <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.4px] text-on-surface-variant">
                Color Theme
              </span>
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high font-label text-[11px] font-semibold transition-colors cursor-pointer"
              >
                {isDark ? <Sun size={11} /> : <Moon size={11} />}
                <span>{isDark ? 'Light' : 'Dark'}</span>
              </button>
            </div>

            <div className="space-y-0.5">
              {COLOR_THEMES.map((item) => {
                const isSelected = palette === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={isSelected}
                    onClick={() => {
                      setPalette(item.id);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-primary/10 text-on-surface'
                        : 'hover:bg-surface-container-low text-on-surface'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="inline-flex items-center -space-x-1.5 shrink-0" aria-hidden="true">
                        <span
                          className="w-4 h-4 rounded-full border border-white/80 shadow-xs"
                          style={{ backgroundColor: item.bandColor }}
                        />
                        <span
                          className="w-4 h-4 rounded-full border border-white/80 shadow-xs"
                          style={{ backgroundColor: item.accentColor }}
                        />
                      </span>
                      <div className="min-w-0">
                        <div className="font-label text-[12.5px] font-semibold leading-tight truncate">
                          {item.name}
                        </div>
                        <div className="font-body text-[11px] text-on-surface-variant leading-tight truncate">
                          {item.subtitle}
                        </div>
                      </div>
                    </div>

                    {isSelected && (
                      <Check size={14} className="text-primary shrink-0" strokeWidth={2.5} />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
