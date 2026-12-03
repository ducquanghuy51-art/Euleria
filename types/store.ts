// Feature flag: Keep all LaTeX sales code/data intact, but hide from UI when false (PDF-only mode)
export const ENABLE_LATEX_SALES = false;

export type AcademicCategory =
  | 'Số học'
  | 'Dãy số & Giải tích'
  | 'Đại số'
  | 'Tổ hợp'
  | 'Hình học'
  | 'Tài liệu LaTeX';

export type AcademicLevel = 'Cơ bản' | 'VMO' | 'IMO' | 'Đại học';

export type FileFormat = 'PDF' | 'LaTeX Source' | 'Combo';

export type PricingTier = 'standard' | 'master';

export type ReadingStatus = 'unread' | 'reading' | 'completed';

export interface ChapterItem {
  number: string;
  title: string;
  pageRange: string;
  summary: string;
  keyTheorems: string[];
  previewPageIndex: number; // 0 to 4 (maps to the 5 preview pages)
}

export interface PreviewPage {
  pageNumber: number;
  headerTitle: string;
  sectionHeading: string;
  theoremTitle: string;
  theoremStatement: string;
  proofOrDerivation: string;
  latexSnippet: string;
  olympiadProblem: {
    source: string;
    statement: string;
    hint: string;
  };
}

export interface BuyerReview {
  id: string;
  documentId?: string;
  authorId?: string;
  reviewerName: string;
  role: string;
  organization: string;
  rating: number;
  date: string;
  verifiedTier: PricingTier;
  comment: string;
  outcome: string;
}

export interface ReviewSubmissionInput {
  authorName: string;
  role: string;
  organization: string;
  rating: number;
  comment: string;
  outcome: string;
}

export interface AcademicDocument {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  authors: string[];
  category: AcademicCategory;
  level: AcademicLevel;
  difficulty: number; // 1 - 10
  formats: FileFormat[];
  pages: number;
  problemsCount: number;
  fileSize: string;
  updatedAt: string;
  standardPrice: number; // VND
  masterPrice: number; // VND
  rating: number;
  reviewsCount: number;
  downloadsCount: number;
  isBestSeller?: boolean;
  isFeatured?: boolean;
  seriesId: string;
  moduleOrder: number; // e.g. Module 1, Module 2...
  coverImage: string;
  spineColor: string;
  accentColor: string;
  keyTheorems: string[];
  description: string;
  masterBonusItems: string[];
  frequentlyBoughtWithIds: string[];
  chapters: ChapterItem[];
  previewPages: PreviewPage[];
  reviews: BuyerReview[];
}

export interface LearningPathSeries {
  id: string;
  title: string;
  subtitle: string;
  badgeText: string;
  categoryFocus: string;
  completionDiscountPercent: number; // e.g., 30%
  description: string;
  documentIds: string[];
}

export interface CartItem {
  documentId: string;
  tier: PricingTier;
}

export interface LibraryEntry {
  documentId: string;
  purchasedTier: PricingTier;
  purchasedAt: string;
  status: ReadingStatus;
  progressPercent: number; // 0 to 100
  lastReadPage: number;
  personalNotes: string;
}

export interface FilterState {
  searchQuery: string;
  category: AcademicCategory | 'Tất cả';
  level: AcademicLevel | 'Tất cả';
  minDifficulty: number;
  maxDifficulty: number;
  format: FileFormat | 'Tất cả';
  ownershipFilter: 'Tất cả' | 'Chưa sở hữu' | 'Đã mua' | 'Đang đọc';
  sortBy: 'popular' | 'rating' | 'difficulty-desc' | 'price-asc';
}

export interface AuthUser {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string | null;
}

