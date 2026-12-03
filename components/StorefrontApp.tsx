'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  AcademicDocument,
  CartItem,
  ENABLE_LATEX_SALES,
  FilterState,
  LearningPathSeries,
  LibraryEntry,
  PricingTier,
  ReadingStatus,
} from '../types/store';
import {
  calculateCartTotals,
  calculateSeriesProgress,
  filterAndSortDocuments,
} from '../utils/storeLogic';
import { ActiveNavTab, Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { LearningPathsBento } from './LearningPathsBento';
import { DocumentCatalog } from './DocumentCatalog';
import { ProductPreviewModal } from './ProductPreviewModal';
import { CartDrawerAndCheckout } from './CartDrawerAndCheckout';
import { CommandModal } from './CommandModal';
import { MyLibraryView } from './MyLibraryView';
import { AnalyticsView } from './AnalyticsView';

interface StorefrontAppProps {
  documents: AcademicDocument[];
  seriesList: LearningPathSeries[];
  initialLibrary: Record<string, LibraryEntry>;
}

const DEFAULT_FILTERS: FilterState = {
  searchQuery: '',
  category: 'Tất cả',
  level: 'Tất cả',
  minDifficulty: 1,
  maxDifficulty: 10,
  format: 'Tất cả',
  ownershipFilter: 'Tất cả',
  sortBy: 'popular',
};

export const StorefrontApp: React.FC<StorefrontAppProps> = ({
  documents,
  seriesList,
  initialLibrary,
}) => {
  const defaultPurchaseTier: PricingTier = ENABLE_LATEX_SALES ? 'master' : 'standard';
  const [isDark, setIsDark] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveNavTab>('storefront');
  const [library, setLibrary] = useState<Record<string, LibraryEntry>>(initialLibrary);
  const [cart, setCart] = useState<CartItem[]>([
    { documentId: 'doc-nt-03', tier: defaultPurchaseTier },
  ]);
  const [promoCode, setPromoCode] = useState<string>('');
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  // Modals & Drawers
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartInitialStep, setCartInitialStep] = useState<'cart' | 'vietqr'>('cart');
  const [selectedDoc, setSelectedDoc] = useState<AcademicDocument | null>(null);
  const [previewModalTab, setPreviewModalTab] = useState<'preview' | 'details'>('preview');

  // Sync Dark Mode class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  // Global Cmd/Ctrl + K Shortcut for Smart Command Bar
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

  const cartTotals = useMemo(
    () => calculateCartTotals(cart, documents, promoCode),
    [cart, documents, promoCode]
  );

  const filteredDocuments = useMemo(
    () => filterAndSortDocuments(documents, filters, library),
    [documents, filters, library]
  );

  const featuredDoc = documents.find((d) => d.id === 'doc-nt-04') || documents[0];
  const secondaryHeroDocs = useMemo(
    () => documents.filter((d) => d.id === 'doc-nt-03' || d.id === 'doc-geom-01'),
    [documents]
  );

  const handleOpenPreview = (
    doc: AcademicDocument,
    initialTab: 'preview' | 'details' = 'preview'
  ) => {
    setSelectedDoc(doc);
    setPreviewModalTab(initialTab);
  };

  const handleAddToCart = (doc: AcademicDocument, tier: PricingTier) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.documentId === doc.id);
      if (exists) {
        return prev.map((item) => (item.documentId === doc.id ? { ...item, tier } : item));
      }
      return [...prev, { documentId: doc.id, tier }];
    });
    setSelectedDoc(null);
    setCartInitialStep('cart');
    setIsCartOpen(true);
  };

  const handleOpenCheckoutDirect = (doc: AcademicDocument, tier: PricingTier) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.documentId === doc.id);
      if (exists) {
        return prev.map((item) => (item.documentId === doc.id ? { ...item, tier } : item));
      }
      return [...prev, { documentId: doc.id, tier }];
    });
    setSelectedDoc(null);
    setCartInitialStep('vietqr');
    setIsCartOpen(true);
  };

  const handleAddFrequentlyBoughtTogether = (
    primaryDoc: AcademicDocument,
    companionDoc: AcademicDocument
  ) => {
    setCart((prev) => {
      const map = new Map<string, PricingTier>();
      prev.forEach((c) => map.set(c.documentId, c.tier));
      map.set(primaryDoc.id, defaultPurchaseTier);
      map.set(companionDoc.id, defaultPurchaseTier);
      return Array.from(map.entries()).map(([documentId, tier]) => ({
        documentId,
        tier,
      }));
    });
    setSelectedDoc(null);
    setCartInitialStep('cart');
    setIsCartOpen(true);
  };

  const handleCompleteSeriesBundle = (series: LearningPathSeries) => {
    const progress = calculateSeriesProgress(series, documents, library, defaultPurchaseTier);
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
  };

  const handleUpdateCartItemTier = (docId: string, tier: PricingTier) => {
    setCart((prev) =>
      prev.map((item) => (item.documentId === docId ? { ...item, tier } : item))
    );
  };

  const handleRemoveCartItem = (docId: string) => {
    setCart((prev) => prev.filter((item) => item.documentId !== docId));
  };

  const handleCompletePurchase = (purchasedItems: CartItem[]) => {
    const today = '06/11/2026';
    setLibrary((prev) => {
      const next = { ...prev };
      for (const item of purchasedItems) {
        next[item.documentId] = {
          documentId: item.documentId,
          purchasedTier: item.tier,
          purchasedAt: today,
          status: 'unread',
          progressPercent: 0,
          lastReadPage: 1,
          personalNotes: ENABLE_LATEX_SALES
            ? 'Vừa mở khóa qua VietQR. Sẵn sàng nghiên cứu chương 1 và trích xuất file .tex.'
            : 'Vừa mở khóa qua VietQR. Sẵn sàng nghiên cứu chương 1 trên ấn bản PDF.',
        };
      }
      return next;
    });
    setCart([]);
  };

  const handleUpdateLibraryProgress = (
    docId: string,
    status: ReadingStatus,
    progressPercent: number,
    notes: string
  ) => {
    setLibrary((prev) => {
      const existing = prev[docId];
      if (!existing) return prev;
      const doc = documents.find((d) => d.id === docId);
      const totalPages = doc ? doc.pages : 300;
      return {
        ...prev,
        [docId]: {
          ...existing,
          status,
          progressPercent,
          lastReadPage: Math.max(1, Math.round((progressPercent / 100) * totalPages)),
          personalNotes: notes,
        },
      };
    });
  };

  const handleUpdateFilters = (partial: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...partial }));
  };

  const libraryCount = Object.keys(library).length;

  return (
    <div id="top" className="min-h-screen flex flex-col">
      {/* Sticky Glassmorphism Top Bar */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenCommandBar={() => setIsCommandOpen(true)}
        onOpenCart={() => {
          setCartInitialStep('cart');
          setIsCartOpen(true);
        }}
        cartCount={cartTotals.itemCount}
        cartTotal={cartTotals.finalTotal}
        libraryCount={libraryCount}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
      />

      {/* Main Content Area with Motion View Transition */}
      <main className="flex-1">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
        >
          {activeTab === 'storefront' && (
            <>
              <HeroSection
                featuredDoc={featuredDoc}
                secondaryDocs={secondaryHeroDocs}
                onPreviewDocument={(doc) => handleOpenPreview(doc, 'preview')}
                onAddBundleToCart={() => handleCompleteSeriesBundle(seriesList[0])}
                onExplorePaths={() => {
                  const el = document.getElementById('learning-paths');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
              />

              <LearningPathsBento
                seriesList={seriesList}
                documents={documents}
                library={library}
                onSelectDocument={(doc, tab) => handleOpenPreview(doc, tab)}
                onCompleteSeriesBundle={handleCompleteSeriesBundle}
              />

              <DocumentCatalog
                documents={filteredDocuments}
                totalCount={documents.length}
                filters={filters}
                onUpdateFilters={handleUpdateFilters}
                onResetFilters={() => setFilters(DEFAULT_FILTERS)}
                library={library}
                onOpenPreview={(doc, tab) => handleOpenPreview(doc, tab)}
                onAddToCart={handleAddToCart}
                onOpenInLibrary={() => {
                  setActiveTab('library');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            </>
          )}

          {activeTab === 'paths' && (
            <LearningPathsBento
              seriesList={seriesList}
              documents={documents}
              library={library}
              onSelectDocument={(doc, tab) => handleOpenPreview(doc, tab)}
              onCompleteSeriesBundle={handleCompleteSeriesBundle}
            />
          )}

          {activeTab === 'library' && (
            <MyLibraryView
              documents={documents}
              library={library}
              onUpdateProgress={handleUpdateLibraryProgress}
              onOpenReader={(doc) => handleOpenPreview(doc, 'preview')}
              onExploreStore={() => setActiveTab('storefront')}
            />
          )}

          {activeTab === 'analytics' && (
            <AnalyticsView
              documents={documents}
              seriesList={seriesList}
              library={library}
              onSelectSeries={() => setActiveTab('paths')}
            />
          )}
        </motion.div>
      </main>

      {/* Clean Academic Imprint Footer */}
      <footer className="border-t border-slate-200/80 dark:border-white/10 py-10 bg-white/60 dark:bg-[#111827]/60">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-slate-500 dark:text-slate-400">
          <div>
            <span className="font-serif-academic font-bold text-sm text-[#0F172A] dark:text-white">
              Euleria Press
            </span>
            <span className="mx-2">·</span>
            <span>
              {ENABLE_LATEX_SALES
                ? 'Nhà xuất bản Chuyên khảo Toán Olympic, Chuyên đề VMO/IMO & Ấn phẩm LaTeX'
                : 'Nhà xuất bản Chuyên khảo Toán Olympic, Chuyên đề VMO/IMO & Sách điện tử PDF'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => setActiveTab('storefront')}
              className="hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
            >
              Danh mục Chuyên khảo
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('paths')}
              className="hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
            >
              Lộ trình Sưu tầm (-30%)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('library')}
              className="hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
            >
              Thư viện Cá nhân ({libraryCount})
            </button>
            <button
              type="button"
              onClick={() => setIsCommandOpen(true)}
              className="hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
            >
              Tra cứu Nhanh (⌘K)
            </button>
          </div>
        </div>
      </footer>

      {/* Smart Command Bar (Cmd/Ctrl + K) */}
      <CommandModal
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        documents={documents}
        library={library}
        onSelectDocument={(doc, tab) => handleOpenPreview(doc, tab)}
        onApplyQuickSearch={(q) => {
          setActiveTab('storefront');
          setFilters((prev) => ({ ...prev, searchQuery: q }));
          setTimeout(() => {
            document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
          }, 80);
        }}
      />

      {/* Interactive Look Inside & Product Deep-Dive Modal */}
      <ProductPreviewModal
        document={selectedDoc}
        initialTab={previewModalTab}
        allDocuments={documents}
        library={library}
        onClose={() => setSelectedDoc(null)}
        onAddToCart={handleAddToCart}
        onAddFrequentlyBoughtTogether={handleAddFrequentlyBoughtTogether}
        onOpenCheckoutDirect={handleOpenCheckoutDirect}
      />

      {/* Slide-over Cart & Instant 1-Touch VietQR Checkout Drawer */}
      <CartDrawerAndCheckout
        isOpen={isCartOpen}
        initialStep={cartInitialStep}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        documents={documents}
        promoCode={promoCode}
        onChangePromoCode={setPromoCode}
        onUpdateItemTier={handleUpdateCartItemTier}
        onRemoveItem={handleRemoveCartItem}
        onAddQuickUpsellDoc={(doc) => handleAddToCart(doc, defaultPurchaseTier)}
        onCompletePurchase={(items) => handleCompletePurchase(items)}
        onNavigateToLibrary={() => setActiveTab('library')}
      />
    </div>
  );
};
