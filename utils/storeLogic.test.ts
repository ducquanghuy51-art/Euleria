import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCartTotals,
  calculateSeriesProgress,
  filterAndSortDocuments,
  formatVND,
  generateVietQRPayload,
  getCartUpsellDoc,
  getCompanionUpsellDoc,
  getDocumentPrice,
} from './storeLogic';
import { AcademicDocument, FilterState, LearningPathSeries, LibraryEntry } from '../types/store';

const mockDocs: AcademicDocument[] = [
  {
    id: 'nt-1',
    code: 'MON-NT01',
    title: 'Số học Mô-đun & Thặng dư Bậc hai',
    subtitle: 'Từ Định lý Euler đến Luật Tương hỗ Gauss',
    authors: ['GS.TS. Nguyễn Minh Đức'],
    category: 'Số học',
    level: 'VMO',
    difficulty: 8,
    formats: ['PDF', 'LaTeX Source', 'Combo'],
    pages: 320,
    problemsCount: 185,
    fileSize: '18.4 MB',
    updatedAt: '2026-10-15',
    standardPrice: 190000,
    masterPrice: 290000,
    rating: 4.9,
    reviewsCount: 142,
    downloadsCount: 1240,
    seriesId: 'series-nt',
    moduleOrder: 1,
    coverImage: '/test.jpg',
    spineColor: '#1e1b4b',
    accentColor: '#f59e0b',
    keyTheorems: ['Định lý Fermat nhỏ', 'Bổ đề Hensel', 'Bậc p-adic (LTE)'],
    description: 'Chuyên khảo Số học.',
    masterBonusItems: ['File mã nguồn LaTeX'],
    frequentlyBoughtWithIds: ['nt-2'],
    chapters: [],
    previewPages: [],
    reviews: [],
  },
  {
    id: 'nt-2',
    code: 'MON-NT02',
    title: 'Phương trình Diophantine & Định lý LTE',
    subtitle: 'Kỹ thuật nâng lũy thừa p-adic trong Toán Olympic',
    authors: ['TS. Lê Hoàng Nam'],
    category: 'Số học',
    level: 'IMO',
    difficulty: 9,
    formats: ['PDF', 'LaTeX Source', 'Combo'],
    pages: 360,
    problemsCount: 210,
    fileSize: '22.1 MB',
    updatedAt: '2026-11-01',
    standardPrice: 220000,
    masterPrice: 340000,
    rating: 5.0,
    reviewsCount: 198,
    downloadsCount: 1580,
    seriesId: 'series-nt',
    moduleOrder: 2,
    coverImage: '/test2.jpg',
    spineColor: '#1e1b4b',
    accentColor: '#f59e0b',
    keyTheorems: ['Bổ đề Lifting The Exponent (LTE)', 'Định lý Zsigmondy'],
    description: 'Chuyên khảo Diophantine.',
    masterBonusItems: ['File mã nguồn LaTeX'],
    frequentlyBoughtWithIds: ['nt-1'],
    chapters: [],
    previewPages: [],
    reviews: [],
  },
];

test('formatVND formats currency accurately with Vietnamese locale', () => {
  assert.equal(formatVND(290000), '290.000đ');
  assert.equal(formatVND(0), '0đ');
});

test('getDocumentPrice returns standard vs master edition price accurately', () => {
  assert.equal(getDocumentPrice(mockDocs[0], 'standard'), 190000);
  assert.equal(getDocumentPrice(mockDocs[0], 'master'), 290000);
});

test('calculateCartTotals computes single item below upsell threshold and shows exact amount needed', () => {
  const res = calculateCartTotals([{ documentId: 'nt-1', tier: 'master' }], mockDocs);
  assert.equal(res.subtotal, 290000);
  assert.equal(res.upsellUnlocked, false);
  // Threshold is 380,000đ, so 380,000 - 290,000 = 90,000đ needed
  assert.equal(res.amountNeededForUpsell, 90000);
  assert.equal(res.finalTotal, 290000);
});

test('calculateCartTotals unlocks 20% discount when 2 items are in cart and stacks promo code', () => {
  const res = calculateCartTotals(
    [
      { documentId: 'nt-1', tier: 'standard' }, // 190,000
      { documentId: 'nt-2', tier: 'standard' }, // 220,000
    ],
    mockDocs,
    'IMO2026' // 10% promo
  );
  assert.equal(res.subtotal, 410000);
  assert.equal(res.upsellUnlocked, true);
  assert.equal(res.upsellDiscountAmount, 82000); // 20% of 410,000
  // After upsell: 328,000. 10% promo on 328,000 = 32,800
  assert.equal(res.promoDiscountAmount, 32800);
  assert.equal(res.finalTotal, 295200);
});

test('calculateSeriesProgress tracks owned modules and computes 30% bundle completion discount', () => {
  const series: LearningPathSeries = {
    id: 'series-nt',
    title: 'Bộ Số học Olympic',
    subtitle: 'Lộ trình từ VMO đến IMO',
    badgeText: 'Lộ trình Trọng điểm',
    categoryFocus: 'Số học',
    completionDiscountPercent: 30,
    description: 'Trọn bộ Số học',
    documentIds: ['nt-1', 'nt-2'],
  };

  const library: Record<string, LibraryEntry> = {
    'nt-1': {
      documentId: 'nt-1',
      purchasedTier: 'master',
      purchasedAt: '2026-10-10',
      status: 'reading',
      progressPercent: 65,
      lastReadPage: 208,
      personalNotes: 'Đang chứng minh bổ đề Hensel',
    },
  };

  const progress = calculateSeriesProgress(series, mockDocs, library);
  assert.equal(progress.ownedCount, 1);
  assert.equal(progress.totalCount, 2);
  assert.equal(progress.progressPercent, 50);
  assert.equal(progress.missingDocs.length, 1);
  assert.equal(progress.missingDocs[0].id, 'nt-2');
  assert.equal(progress.missingMasterOriginalTotal, 340000);
  assert.equal(progress.missingMasterDiscountedTotal, 238000); // 70% of 340,000
});

test('filterAndSortDocuments filters by theorem keyword and ownership state', () => {
  const library: Record<string, LibraryEntry> = {
    'nt-1': {
      documentId: 'nt-1',
      purchasedTier: 'master',
      purchasedAt: '2026-10-10',
      status: 'reading',
      progressPercent: 65,
      lastReadPage: 208,
      personalNotes: '',
    },
  };

  const baseFilter: FilterState = {
    searchQuery: 'Zsigmondy',
    category: 'Tất cả',
    level: 'Tất cả',
    minDifficulty: 1,
    maxDifficulty: 10,
    format: 'Tất cả',
    ownershipFilter: 'Tất cả',
    sortBy: 'popular',
  };

  const byTheorem = filterAndSortDocuments(mockDocs, baseFilter, library);
  assert.equal(byTheorem.length, 1);
  assert.equal(byTheorem[0].id, 'nt-2');

  const readingOnly = filterAndSortDocuments(
    mockDocs,
    { ...baseFilter, searchQuery: '', ownershipFilter: 'Đang đọc' },
    library
  );
  assert.equal(readingOnly.length, 1);
  assert.equal(readingOnly[0].id, 'nt-1');
});

test('generateVietQRPayload creates deterministic transfer memo and positive amount', () => {
  const qr = generateVietQRPayload(295200, 'IMO99');
  assert.equal(qr.amount, 295200);
  assert.equal(qr.transferCode, 'EULERIA IMO99');
  assert.ok(qr.memo.includes('EULERIA IMO99'));
});

test('getCompanionUpsellDoc and getCartUpsellDoc exclude owned and carted documents', () => {
  const library: Record<string, LibraryEntry> = {
    'nt-2': {
      documentId: 'nt-2',
      purchasedTier: 'standard',
      purchasedAt: '03/12/2026',
      status: 'unread',
      progressPercent: 0,
      lastReadPage: 1,
      personalNotes: '',
    },
  };

  // nt-1 has frequentlyBoughtWithIds: ['nt-2'], but nt-2 is owned -> should return null
  assert.equal(getCompanionUpsellDoc(mockDocs[0], mockDocs, library, []), null);
  // nt-2 is owned -> should not show upsell when viewing nt-2
  assert.equal(getCompanionUpsellDoc(mockDocs[1], mockDocs, library, []), null);

  // If nt-1 is in cart and nt-2 is owned -> cart upsell should return null
  assert.equal(
    getCartUpsellDoc(mockDocs, library, [{ documentId: 'nt-1', tier: 'standard' }]),
    null
  );

  // If library is empty and nt-1 is in cart -> cart upsell returns nt-2
  assert.equal(
    getCartUpsellDoc(mockDocs, {}, [{ documentId: 'nt-1', tier: 'standard' }])?.id,
    'nt-2'
  );
});

import {
  calculateReadingProgressFromPdfPage,
  getInitialPdfPageFromEntry,
  getInitialPdfPageFromProgress,
} from './storeLogic';

test('PDF reading progress maps bijectively between 13 PDF pages and book progress', () => {
  const totalPdfPages = 13;
  const totalBookPages = 320;

  for (let pdfPage = 1; pdfPage <= totalPdfPages; pdfPage++) {
    const computed = calculateReadingProgressFromPdfPage(pdfPage, totalPdfPages, totalBookPages);
    const restoredPdfPage = getInitialPdfPageFromProgress(computed.progressPercent, totalPdfPages);
    assert.equal(restoredPdfPage, pdfPage);

    if (pdfPage === 1) {
      assert.equal(computed.status, 'unread');
      assert.equal(computed.progressPercent, 0);
      assert.equal(computed.lastReadPage, 1);
    } else if (pdfPage === totalPdfPages) {
      assert.equal(computed.status, 'completed');
      assert.equal(computed.progressPercent, 100);
      assert.equal(computed.lastReadPage, totalBookPages);
    } else {
      assert.equal(computed.status, 'reading');
      assert.ok(computed.lastReadPage >= 1 && computed.lastReadPage <= totalBookPages);
    }
  }
});

test('getInitialPdfPageFromEntry resumes accurately from saved progress or lastReadPage', () => {
  assert.equal(getInitialPdfPageFromEntry(undefined, 320, 13), 1);

  const inProgressEntry: LibraryEntry = {
    documentId: 'nt-2',
    purchasedTier: 'master',
    purchasedAt: '03/12/2026',
    status: 'reading',
    progressPercent: 65,
    lastReadPage: 208,
    personalNotes: '',
  };
  assert.equal(getInitialPdfPageFromEntry(inProgressEntry, 320, 13), 9);

  const pageOnlyEntry: LibraryEntry = {
    documentId: 'nt-2',
    purchasedTier: 'standard',
    purchasedAt: '03/12/2026',
    status: 'reading',
    progressPercent: 0,
    lastReadPage: 160,
    personalNotes: '',
  };
  assert.equal(getInitialPdfPageFromEntry(pageOnlyEntry, 320, 13), 7);
});

