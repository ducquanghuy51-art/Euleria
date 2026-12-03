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

export const LIBRARY_NOTES_MAX_LENGTH = 2000;
export const UPSELL_SUBTOTAL_THRESHOLD = 380000; // 380.000đ
export const UPSELL_DISCOUNT_RATE = 0.2; // 20%

export const VALID_PROMO_CODES: Record<string, { code: string; percent: number; label: string }> = {
  IMO2026: { code: 'IMO2026', percent: 10, label: 'Giảm 10% học bổng đội tuyển IMO' },
  LATEXPRO: { code: 'LATEXPRO', percent: 15, label: 'Giảm 15% ưu đãi tác giả LaTeX' },
  OLYMPIC50: { code: 'OLYMPIC50', percent: 12, label: 'Giảm 12% chuyên khảo Olympic' },
};

export const VISIBLE_PROMO_CODES = Object.values(VALID_PROMO_CODES).filter(
  (p) => ENABLE_LATEX_SALES || p.code !== 'LATEXPRO'
);

export function formatVND(amount: number): string {
  const rounded = Math.round(amount);
  return rounded.toLocaleString('vi-VN') + 'đ';
}

export function getDocumentPrice(doc: AcademicDocument, tier: PricingTier): number {
  return tier === 'master' ? doc.masterPrice : doc.standardPrice;
}

export interface CartCalculationResult {
  subtotal: number;
  itemCount: number;
  upsellUnlocked: boolean;
  amountNeededForUpsell: number;
  upsellProgressPercent: number;
  upsellDiscountAmount: number;
  promoDiscountAmount: number;
  appliedPromo: { code: string; percent: number; label: string } | null;
  finalTotal: number;
  totalSaved: number;
}

export function calculateCartTotals(
  cart: CartItem[],
  documents: AcademicDocument[],
  promoCodeInput?: string
): CartCalculationResult {
  let subtotal = 0;
  for (const item of cart) {
    const doc = documents.find((d) => d.id === item.documentId);
    if (doc) {
      subtotal += getDocumentPrice(doc, item.tier);
    }
  }

  const itemCount = cart.length;
  // Unlock 20% Smart Upsell if subtotal >= UPSELL_SUBTOTAL_THRESHOLD OR itemCount >= 2
  const upsellUnlocked = subtotal >= UPSELL_SUBTOTAL_THRESHOLD || itemCount >= 2;
  const amountNeededForUpsell = upsellUnlocked
    ? 0
    : Math.max(0, UPSELL_SUBTOTAL_THRESHOLD - subtotal);

  const upsellProgressPercent = upsellUnlocked
    ? 100
    : Math.min(99, Math.round((subtotal / UPSELL_SUBTOTAL_THRESHOLD) * 100));

  const upsellDiscountAmount = upsellUnlocked ? Math.round(subtotal * UPSELL_DISCOUNT_RATE) : 0;
  const afterUpsell = subtotal - upsellDiscountAmount;

  const normalizedPromo = (promoCodeInput || '').trim().toUpperCase();
  const appliedPromo = VALID_PROMO_CODES[normalizedPromo] || null;
  const promoDiscountAmount = appliedPromo
    ? Math.round(afterUpsell * (appliedPromo.percent / 100))
    : 0;

  const finalTotal = Math.max(0, afterUpsell - promoDiscountAmount);
  const totalSaved = upsellDiscountAmount + promoDiscountAmount;

  return {
    subtotal,
    itemCount,
    upsellUnlocked,
    amountNeededForUpsell,
    upsellProgressPercent,
    upsellDiscountAmount,
    promoDiscountAmount,
    appliedPromo,
    finalTotal,
    totalSaved,
  };
}

export interface SeriesProgressStatus {
  seriesId: string;
  totalCount: number;
  ownedCount: number;
  progressPercent: number;
  isComplete: boolean;
  missingDocs: AcademicDocument[];
  missingMasterOriginalTotal: number;
  missingMasterDiscountedTotal: number;
  savedAmount: number;
}

export function calculateSeriesProgress(
  series: LearningPathSeries,
  documents: AcademicDocument[],
  library: Record<string, LibraryEntry>,
  tier: PricingTier = 'master'
): SeriesProgressStatus {
  const seriesDocs = series.documentIds
    .map((id) => documents.find((d) => d.id === id))
    .filter((d): d is AcademicDocument => Boolean(d));

  const totalCount = seriesDocs.length;
  const ownedDocs = seriesDocs.filter((d) => Boolean(library[d.id]));
  const missingDocs = seriesDocs.filter((d) => !library[d.id]);
  const ownedCount = ownedDocs.length;

  const progressPercent = totalCount > 0 ? Math.round((ownedCount / totalCount) * 100) : 0;
  const isComplete = totalCount > 0 && ownedCount === totalCount;

  const missingMasterOriginalTotal = missingDocs.reduce(
    (acc, doc) => acc + getDocumentPrice(doc, tier),
    0
  );
  const discountRate = series.completionDiscountPercent / 100;
  const missingMasterDiscountedTotal = Math.round(missingMasterOriginalTotal * (1 - discountRate));
  const savedAmount = missingMasterOriginalTotal - missingMasterDiscountedTotal;

  return {
    seriesId: series.id,
    totalCount,
    ownedCount,
    progressPercent,
    isComplete,
    missingDocs,
    missingMasterOriginalTotal,
    missingMasterDiscountedTotal,
    savedAmount,
  };
}

export function filterAndSortDocuments(
  documents: AcademicDocument[],
  filters: FilterState,
  library: Record<string, LibraryEntry>
): AcademicDocument[] {
  const query = filters.searchQuery.trim().toLowerCase();

  const filtered = documents.filter((doc) => {
    if (query) {
      const haystack = [
        doc.title,
        doc.subtitle,
        doc.code,
        doc.category,
        doc.level,
        ...doc.authors,
        ...doc.keyTheorems,
        ...doc.formats,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }

    if (filters.category !== 'Tất cả' && doc.category !== filters.category) {
      return false;
    }

    if (filters.level !== 'Tất cả' && doc.level !== filters.level) {
      return false;
    }

    if (doc.difficulty < filters.minDifficulty || doc.difficulty > filters.maxDifficulty) {
      return false;
    }

    if (filters.format !== 'Tất cả' && !doc.formats.includes(filters.format)) {
      return false;
    }

    const libEntry = library[doc.id];
    if (filters.ownershipFilter === 'Chưa sở hữu' && libEntry) {
      return false;
    }
    if (filters.ownershipFilter === 'Đã mua' && !libEntry) {
      return false;
    }
    if (filters.ownershipFilter === 'Đang đọc' && (!libEntry || libEntry.status !== 'reading')) {
      return false;
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (filters.sortBy) {
      case 'popular':
        return b.downloadsCount - a.downloadsCount;
      case 'rating':
        return b.rating - a.rating || b.reviewsCount - a.reviewsCount;
      case 'difficulty-desc':
        return b.difficulty - a.difficulty;
      case 'price-asc':
        return a.standardPrice - b.standardPrice;
      default:
        return 0;
    }
  });
}

export interface VietQRPaymentDetails {
  bankName: string;
  bankBin: string;
  accountNumber: string;
  accountHolder: string;
  amount: number;
  transferCode: string;
  memo: string;
}

export function generateVietQRPayload(
  amount: number,
  sessionSeed: string = '8492'
): VietQRPaymentDetails {
  const cleanSeed = sessionSeed.replace(/[^A-Z0-9]/gi, '').toUpperCase().slice(0, 6) || '8492';
  const transferCode = `EULERIA ${cleanSeed}`;
  return {
    bankName: 'Techcombank (TCB)',
    bankBin: '970407',
    accountNumber: '1903 8899 2026 88',
    accountHolder: 'NXB HOC THUAT EULERIA PRESS',
    amount: Math.max(0, Math.round(amount)),
    transferCode,
    memo: `${transferCode} THANH TOAN CHUYEN KHAO`,
  };
}

export function getCompanionUpsellDoc(
  primaryDoc: AcademicDocument,
  allDocuments: AcademicDocument[],
  library: Record<string, LibraryEntry>,
  cart: CartItem[] = []
): AcademicDocument | null {
  if (library[primaryDoc.id]) {
    return null;
  }

  const cartDocIds = new Set(cart.map((c) => c.documentId));

  return (
    allDocuments.find(
      (d) =>
        primaryDoc.frequentlyBoughtWithIds.includes(d.id) &&
        d.id !== primaryDoc.id &&
        !library[d.id] &&
        !cartDocIds.has(d.id)
    ) ||
    allDocuments.find(
      (d) => d.id !== primaryDoc.id && !library[d.id] && !cartDocIds.has(d.id)
    ) ||
    allDocuments.find(
      (d) =>
        primaryDoc.frequentlyBoughtWithIds.includes(d.id) &&
        d.id !== primaryDoc.id &&
        !library[d.id]
    ) ||
    allDocuments.find((d) => d.id !== primaryDoc.id && !library[d.id]) ||
    null
  );
}

export function getCartUpsellDoc(
  documents: AcademicDocument[],
  library: Record<string, LibraryEntry>,
  cart: CartItem[]
): AcademicDocument | null {
  const cartDocIds = new Set(cart.map((c) => c.documentId));
  return documents.find((d) => !cartDocIds.has(d.id) && !library[d.id]) || null;
}

export function calculateReadingProgressFromPdfPage(
  pdfPage: number,
  totalPdfPages: number,
  totalBookPages: number
): {
  progressPercent: number;
  lastReadPage: number;
  status: ReadingStatus;
} {
  const safeBookPages = Math.max(1, Math.min(5000, Math.round(totalBookPages || 1)));
  if (totalPdfPages <= 1) {
    return {
      progressPercent: 100,
      lastReadPage: safeBookPages,
      status: 'completed',
    };
  }

  const clampedPdfPage = Math.max(1, Math.min(totalPdfPages, Math.round(pdfPage)));
  const progressPercent = Math.max(
    0,
    Math.min(100, Math.round(((clampedPdfPage - 1) / (totalPdfPages - 1)) * 100))
  );
  const lastReadPage = Math.max(
    1,
    Math.min(safeBookPages, Math.round((progressPercent / 100) * safeBookPages))
  );
  const status: ReadingStatus =
    progressPercent === 0 ? 'unread' : progressPercent >= 100 ? 'completed' : 'reading';

  return {
    progressPercent,
    lastReadPage,
    status,
  };
}

export function getInitialPdfPageFromProgress(
  progressPercent: number,
  totalPdfPages: number
): number {
  if (totalPdfPages <= 1) return 1;
  const clamped = Math.max(0, Math.min(100, progressPercent));
  return Math.max(
    1,
    Math.min(totalPdfPages, 1 + Math.round((clamped / 100) * (totalPdfPages - 1)))
  );
}

export function getInitialPdfPageFromEntry(
  entry: LibraryEntry | undefined,
  totalBookPages: number,
  totalPdfPages: number
): number {
  if (!entry || totalPdfPages <= 1) return 1;
  if (entry.progressPercent > 0) {
    return getInitialPdfPageFromProgress(entry.progressPercent, totalPdfPages);
  }
  if (entry.lastReadPage > 1 && totalBookPages > 1) {
    const derivedPercent = Math.max(
      0,
      Math.min(100, Math.round((entry.lastReadPage / totalBookPages) * 100))
    );
    return getInitialPdfPageFromProgress(derivedPercent, totalPdfPages);
  }
  return 1;
}


