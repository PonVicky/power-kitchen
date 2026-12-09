import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { ProductCategoryId } from '@/data/products';

export interface WhatsAppPrefill {
  requirement?: string;
  productSlug?: string;
  businessType?: string;
  note?: string;
}

interface WhatsAppContextValue {
  isOpen: boolean;
  prefill: WhatsAppPrefill;
  openWhatsApp: (options?: WhatsAppPrefill) => void;
  closeWhatsApp: () => void;
}

const WhatsAppContext = createContext<WhatsAppContextValue | undefined>(undefined);

export function mapCategoryToRequirement(category?: ProductCategoryId): string {
  switch (category) {
    case 'display-counters':
      return 'Display Counter / Bain Marie';
    case 'cooking-tandoors':
      return 'Cooking Range / Tandoor / Oven';
    case 'prep-machines':
      return 'Chapati / Roti / Prep Machine';
    case 'carts-furniture':
      return 'Fast Food Stall / Racks / Furniture';
    default:
      return 'Display Counter / Bain Marie';
  }
}

export function WhatsAppProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState<WhatsAppPrefill>({});

  const openWhatsApp = useCallback((options?: WhatsAppPrefill) => {
    setPrefill(options ?? {});
    setIsOpen(true);
  }, []);

  const closeWhatsApp = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <WhatsAppContext.Provider value={{ isOpen, prefill, openWhatsApp, closeWhatsApp }}>
      {children}
    </WhatsAppContext.Provider>
  );
}

export function useWhatsApp(): WhatsAppContextValue {
  const ctx = useContext(WhatsAppContext);
  if (!ctx) {
    throw new Error('useWhatsApp must be used within a WhatsAppProvider');
  }
  return ctx;
}
