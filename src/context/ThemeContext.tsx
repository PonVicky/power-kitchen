import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Theme = 'light' | 'dark';

export type PaletteId =
  | 'navy-crimson'
  | 'copper-charcoal'
  | 'emerald-slate'
  | 'forest-amber'
  | 'graphite-violet';

export interface ColorThemeOption {
  id: PaletteId;
  name: string;
  subtitle: string;
  bandColor: string;
  accentColor: string;
}

export const COLOR_THEMES: readonly ColorThemeOption[] = [
  {
    id: 'navy-crimson',
    name: 'Navy & Crimson',
    subtitle: 'Classic royal blue & red',
    bandColor: '#07224F',
    accentColor: '#A81307',
  },
  {
    id: 'copper-charcoal',
    name: 'Copper & Charcoal',
    subtitle: 'Warm steel & burnished copper',
    bandColor: '#1E1B18',
    accentColor: '#B84A14',
  },
  {
    id: 'emerald-slate',
    name: 'Emerald & Slate',
    subtitle: 'Clean culinary teal & slate',
    bandColor: '#0F172A',
    accentColor: '#0F766E',
  },
  {
    id: 'forest-amber',
    name: 'Forest & Amber',
    subtitle: 'Deep pine & spiced gold',
    bandColor: '#0D2B20',
    accentColor: '#B45309',
  },
  {
    id: 'graphite-violet',
    name: 'Graphite & Violet',
    subtitle: 'Dark obsidian & royal violet',
    bandColor: '#181424',
    accentColor: '#6D28D9',
  },
];

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  palette: PaletteId;
  setPalette: (palette: PaletteId) => void;
}

const THEME_STORAGE_KEY = 'power-kitchens-theme';
const PALETTE_STORAGE_KEY = 'power-kitchens-palette';

const VALID_PALETTES = new Set<PaletteId>(COLOR_THEMES.map((item) => item.id));

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // Ignore storage errors in restricted contexts
  }
  return 'light';
}

function getInitialPalette(): PaletteId {
  if (typeof window === 'undefined') return 'navy-crimson';
  try {
    const stored = window.localStorage.getItem(PALETTE_STORAGE_KEY) as PaletteId | null;
    if (stored && VALID_PALETTES.has(stored)) return stored;
  } catch {
    // Ignore storage errors in restricted contexts
  }
  return 'navy-crimson';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [palette, setPalette] = useState<PaletteId>(getInitialPalette);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-palette', palette);
    try {
      window.localStorage.setItem(PALETTE_STORAGE_KEY, palette);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [palette]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, palette, setPalette }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
