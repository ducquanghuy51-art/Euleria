'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  AcademicDocument,
  AuthUser,
  CartItem,
  ENABLE_LATEX_SALES,
  FilterState,
  LearningPathSeries,
  LibraryEntry,
  PricingTier,
  ReadingStatus,
  ReviewSubmissionInput,
} from '../../types/store';
import {
  calculateCartTotals,
  calculateSeriesProgress,
  CartCalculationResult,
  filterAndSortDocuments,
} from '../../utils/storeLogic';
import { useStoreAuthLibrary } from './useStoreAuthLibrary';

const STORAGE_KEYS = {
  theme: 'euleria_theme_v1',
  cart: 'euleria_cart_v1',
} as const;

export const DEFAULT_FILTERS: FilterState = {
  searchQuery: '',
  category: 'Tất cả',
  level: 'Tất cả',
  minDifficulty: 1,
  maxDifficulty: 10,
  format: 'Tất cả',
  ownershipFilter: 'Tất cả',
  sortBy: 'popular',
};

interface StoreContextValue {
  documents: AcademicDocument[];
  seriesList: LearningPathSeries[];
  user: AuthUser | null;
  isAuthReady: boolean;
  isAuthLoading: boolean;
  authError: string | null;
  library: Record<string, LibraryEntry>;
  libraryCount: number;
  cart: CartItem[];
  cartTotals: CartCalculationResult;
  promoCode: string;
  filters: FilterState;
  filteredDocuments: AcademicDocument[];
  isDark: boolean;
  isCommandOpen: boolean;
  isCartOpen: boolean;
  cartInitialStep: 'cart' | 'vietqr';
  selectedDoc: AcademicDocument | null;
  previewModalTab: 'preview' | 'details';
  defaultPurchaseTier: PricingTier;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  seedDemoLibrary: () => Promise<void>;
  toggleTheme: () => void;
  setPromoCode: (code: string) => void;
  openCommandBar: () => void;
  closeCommandBar: () => void;
  openCart: (step?: 'cart' | 'vietqr') => void;
  closeCart: () => void;
  openPreview: (doc: AcademicDocument, initialTab?: 'preview' | 'details') => void;
  closePreview: () => void;
  addToCart: (doc: AcademicDocument, tier: PricingTier) => void;
  openCheckoutDirect: (doc: AcademicDocument, tier: PricingTier) => void;
  addFrequentlyBoughtTogether: (primaryDoc: AcademicDocument, companionDoc: AcademicDocument) => void;
  completeSeriesBundle: (series: LearningPathSeries) => void;
  updateCartItemTier: (docId: string, tier: PricingTier) => void;
  removeCartItem: (docId: string) => void;
  completePurchase: (purchasedItems: CartItem[]) => Promise<void>;
  updateLibraryProgress: (
    docId: string,
    status: ReadingStatus,
    progressPercent: number,
    notes: string,
    explicitLastReadPage?: number
  ) => void;
  updateFilters: (partial: Partial<FilterState>) => void;
  resetFilters: () => void;
  applyQuickSearch: (query: string) => void;
  submitReview: (docId: string, input: ReviewSubmissionInput) => Promise<void>;
  navigateTo: (path: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

interface StoreProviderProps {
  documents: AcademicDocument[];
  seriesList: LearningPathSeries[];
  initialLibrary: Record<string, LibraryEntry>;
  children: React.ReactNode;
}

export const StoreProvider: React.FC<StoreProviderProps> = ({
  documents,
  seriesList,
  initialLibrary,
  children,
}) => {
  const router = useRouter();
  const defaultPurchaseTier: PricingTier = ENABLE_LATEX_SALES ? 'master' : 'standard';

  const {
    user,
    isAuthReady,
    isAuthLoading,
    authError,
    library,
    reviewsByDoc,
    signIn,
    signOut,
    seedDemoLibrary,
    persistPurchasedItems,
    updateLibraryProgress,
    submitReview,
  } = useStoreAuthLibrary(documents, initialLibrary);

  const [hasHydrated, setHasHydrated] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [promoCode, setPromoCode] = useState('');
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartInitialStep, setCartInitialStep] = useState<'cart' | 'vietqr'>('cart');
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
  const [previewModalTab, setPreviewModalTab] = useState<'preview' | 'details'>('preview');

  const hydratedDocuments = useMemo(() => {
    return documents.map((doc) => {
      const docReviews = reviewsByDoc[doc.id] || [];
      const reviewsCount = docReviews.length;
      const rating =
        reviewsCount > 0
          ? Number(
              (docReviews.reduce((sum, rev) => sum + rev.rating, 0) / reviewsCount).toFixed(1)
            )
          : 0;

      return {
        ...doc,
        reviews: docReviews,
        reviewsCount,
        rating,
        downloadsCount: 0,
      };
    });
  }, [documents, reviewsByDoc]);

  const selectedDoc = useMemo(
    () => hydratedDocuments.find((doc) => doc.id === selectedDocId) || null,
    [hydratedDocuments, selectedDocId]
  );

  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem(STORAGE_KEYS.theme);
      if (savedTheme === 'dark' || savedTheme === 'light') {
        setIsDark(savedTheme === 'dark');
      } else if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
        setIsDark(true);
      }

      const savedCart = window.localStorage.getItem(STORAGE_KEYS.cart);
      if (savedCart) {
        const parsedCart = JSON.parse(savedCart) as CartItem[];
        if (Array.isArray(parsedCart)) {
          setCart(parsedCart);
        }
      }
    } catch {
      // Ignore malformed storage entries
    } finally {
      setHasHydrated(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    if (!hasHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage quota errors
    }
  }, [isDark, hasHydrated]);

  useEffect(() => {
    if (!hasHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart, hasHydrated]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    setCart((prev) => {
      const next = prev.filter((item) => !library[item.documentId]);
      return next.length === prev.length ? prev : next;
    });
  }, [library]);

  const cartTotals = useMemo(
    () => calculateCartTotals(cart, hydratedDocuments, promoCode),
    [cart, hydratedDocuments, promoCode]
  );

  const filteredDocuments = useMemo(
    () => filterAndSortDocuments(hydratedDocuments, filters, library),
    [hydratedDocuments, filters, library]
  );

  const openPreview = useCallback(
    (doc: AcademicDocument, initialTab: 'preview' | 'details' = 'preview') => {
      setSelectedDocId(doc.id);
      setPreviewModalTab(initialTab);
    },
    []
  );

  const addToCart = useCallback(
    (doc: AcademicDocument, tier: PricingTier) => {
      if (library[doc.id]) {
        setSelectedDocId(null);
        router.push('/thu-vien');
        return;
      }
      setCart((prev) => {
        const exists = prev.find((item) => item.documentId === doc.id);
        if (exists) {
          return prev.map((item) => (item.documentId === doc.id ? { ...item, tier } : item));
        }
        return [...prev, { documentId: doc.id, tier }];
      });
      setSelectedDocId(null);
      setCartInitialStep('cart');
      setIsCartOpen(true);
    },
    [library, router]
  );

  const openCheckoutDirect = useCallback(
    (doc: AcademicDocument, tier: PricingTier) => {
      if (library[doc.id]) {
        setSelectedDocId(null);
        router.push('/thu-vien');
        return;
      }
      setCart((prev) => {
        const exists = prev.find((item) => item.documentId === doc.id);
        if (exists) {
          return prev.map((item) => (item.documentId === doc.id ? { ...item, tier } : item));
        }
        return [...prev, { documentId: doc.id, tier }];
      });
      setSelectedDocId(null);
      setCartInitialStep(user ? 'vietqr' : 'cart');
      setIsCartOpen(true);
    },
    [library, router, user]
  );

  const addFrequentlyBoughtTogether = useCallback(
    (primaryDoc: AcademicDocument, companionDoc: AcademicDocument) => {
      if (library[primaryDoc.id]) {
        setSelectedDocId(null);
        router.push('/thu-vien');
        return;
      }
      setCart((prev) => {
        const map = new Map<string, PricingTier>();
        prev.forEach((c) => {
          if (!library[c.documentId]) {
            map.set(c.documentId, c.tier);
          }
        });
        map.set(primaryDoc.id, defaultPurchaseTier);
        if (!library[companionDoc.id]) {
          map.set(companionDoc.id, defaultPurchaseTier);
        }
        return Array.from(map.entries()).map(([documentId, tier]) => ({
          documentId,
          tier,
        }));
      });
      setSelectedDocId(null);
      setCartInitialStep('cart');
      setIsCartOpen(true);
    },
    [defaultPurchaseTier, library, router]
  );

  const completeSeriesBundle = useCallback(
    (series: LearningPathSeries) => {
      const progress = calculateSeriesProgress(series, hydratedDocuments, library, defaultPurchaseTier);
      if (progress.missingDocs.length === 0) return;

      setCart((prev) => {
        const map = new Map<string, PricingTier>();
        prev.forEach((c) => map.set(c.documentId, c.tier));
        progress.missingDocs.forEach((doc) => {
          map.set(doc.id, defaultPurchaseTier);
        });
        return Array.from(map.entries()).map(([documentId, tier]) => ({
          documentId,
          tier,
        }));
      });
      setPromoCode('IMO2026');
      setCartInitialStep('cart');
      setIsCartOpen(true);
    },
    [hydratedDocuments, library, defaultPurchaseTier]
  );

  const updateCartItemTier = useCallback((docId: string, tier: PricingTier) => {
    setCart((prev) =>
      prev.map((item) => (item.documentId === docId ? { ...item, tier } : item))
    );
  }, []);

  const removeCartItem = useCallback((docId: string) => {
    setCart((prev) => prev.filter((item) => item.documentId !== docId));
  }, []);

  const completePurchase = useCallback(
    async (purchasedItems: CartItem[]) => {
      await persistPurchasedItems(purchasedItems);
      setCart([]);
    },
    [persistPurchasedItems]
  );

  const updateFilters = useCallback((partial: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...partial }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const applyQuickSearch = useCallback(
    (q: string) => {
      setFilters((prev) => ({ ...prev, searchQuery: q }));
      router.push('/');
      setTimeout(() => {
        document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    },
    [router]
  );

  const navigateTo = useCallback(
    (path: string) => {
      router.push(path);
    },
    [router]
  );

  const value: StoreContextValue = {
    documents: hydratedDocuments,
    seriesList,
    user,
    isAuthReady,
    isAuthLoading,
    authError,
    library,
    libraryCount: Object.keys(library).length,
    cart,
    cartTotals,
    promoCode,
    filters,
    filteredDocuments,
    isDark,
    isCommandOpen,
    isCartOpen,
    cartInitialStep,
    selectedDoc,
    previewModalTab,
    defaultPurchaseTier,
    signIn,
    signOut,
    seedDemoLibrary,
    toggleTheme: () => setIsDark((d) => !d),
    setPromoCode,
    openCommandBar: () => setIsCommandOpen(true),
    closeCommandBar: () => setIsCommandOpen(false),
    openCart: (step = 'cart') => {
      setCartInitialStep(step);
      setIsCartOpen(true);
    },
    closeCart: () => setIsCartOpen(false),
    openPreview,
    closePreview: () => setSelectedDocId(null),
    addToCart,
    openCheckoutDirect,
    addFrequentlyBoughtTogether,
    completeSeriesBundle,
    updateCartItemTier,
    removeCartItem,
    completePurchase,
    updateLibraryProgress,
    updateFilters,
    resetFilters,
    applyQuickSearch,
    submitReview,
    navigateTo,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
