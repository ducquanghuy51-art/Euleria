# Báo cáo Đánh giá Tuân thủ Dự án theo `AGENTS.md` — Euleria Press

**Ngày đánh giá:** 03/12/2026  
**Tài liệu đối chiếu:** `AGENTS.md`, `docs/design/ui-ux/design-principles-and-checklist.md`  
**Phạm vi kiểm tra:** Toàn bộ mã nguồn tại `app/`, `components/`, `data/`, `types/`, `utils/` (19 file, 6.545 dòng mã) và kết quả chạy kiểm thử/lint/build thực tế.

---

## 1. Tổng quan Kết quả Tuân thủ

| Hạng mục trong `AGENTS.md` | Mức độ tuân thủ | Điểm ( / 10 ) | Tóm tắt đánh giá |
| :--- | :---: | :---: | :--- |
| **§1. Cấu trúc Thư mục & Phân tách Trách nhiệm** | **Đạt (PASS)** | **9.5** | Phân tầng `app/`, `components/`, `data/`, `types/`, `utils/`, `docs/` rõ ràng, đúng vai trò. |
| **§2. Module hóa & Chống Chồng chéo** | **Đạt một phần (PARTIAL)** | **7.2** | Import một chiều sạch và pure functions đạt chuẩn; nhưng 5 component vượt ngưỡng ~350 dòng và còn hardcode số liệu dẫn xuất ở Hero/Checkout/Analytics. |
| **§3. Nguyên tắc Thiết kế UI/UX (`docs/design`)** | **Đạt một phần (PARTIAL)** | **7.6** | Màu sắc Warm Paper/Obsidian Scholar, 3 font chữ, Zero-Pill và Book 3D rất chuẩn; còn lỗi A11y (`div onClick`, thiếu `Escape`, thiếu `prefers-reduced-motion`) và edge-case state. |
| **§4. Kiểm thử, Build & Vận hành** | **Đạt (PASS)** | **10.0** | `npm run lint`, `npm run build` (`standalone`) và `7/7` unit tests trong `utils/storeLogic.test.ts` đều PASS; dev server chạy đúng cổng `3000` (`0.0.0.0`). |

**Đánh giá tổng thể:** **8.6 / 10 (Đạt một phần — cần xử lý các điểm tồn đọng P0/P1 về module hóa kích thước file, đồng bộ state động và A11y bàn phím).**

---

## 2. Đánh giá Chi tiết từng Quy tắc trong `AGENTS.md`

### 2.1. Cấu trúc Thư mục & Phân tách Trách nhiệm (`AGENTS.md` §1) — PASS
- `app/` (`layout.tsx` 60 dòng, `page.tsx` 16 dòng, `template.tsx` 15 dòng, `globals.css` 72 dòng) chỉ đảm nhận cấu hình font, metadata, theme gốc và mount `StorefrontApp`.
- `types/store.ts` (126 dòng) giữ tập trung toàn bộ interfaces và feature flag `ENABLE_LATEX_SALES = false`.
- `utils/storeLogic.ts` (244 dòng) chứa toàn bộ hàm thuần tính giá, lộ trình, lọc/sắp xếp, VietQR payload; đi kèm `utils/storeLogic.test.ts` (192 dòng).
- `data/documents.ts` (1.888 dòng) tách riêng dữ liệu tĩnh và seed `INITIAL_LIBRARY`.

### 2.2. Quy tắc Module hóa & Chống Chồng chéo (`AGENTS.md` §2) — PARTIAL

#### Điểm đạt chuẩn
1. **Import một chiều (Acyclic Imports — §2.3):** Kiểm tra toàn bộ `import` cho thấy không có import vòng hay import ngược:
   - `types/store.ts`: không import từ module nội bộ nào.
   - `utils/storeLogic.ts`: chỉ import từ `../types/store`.
   - `data/documents.ts`: chỉ import từ `../types/store`.
   - `components/*`: chỉ import từ `../types/store`, `../utils/storeLogic`, `./BookMockup3D` (riêng `HeroSection.tsx` import `HERO_COLLECTION_IMAGE` từ `../data/documents`). Không file nào trong `components/` import từ `app/`.
2. **Container điều phối tập trung (§2.1):** `components/StorefrontApp.tsx` giữ toàn bộ state gốc (`isDark`, `activeTab`, `library`, `cart`, `promoCode`, `filters`, modals) và truyền xuống qua props tường minh.
3. **CSS không chồng chéo (§2.3):** Chỉ `app/globals.css` định nghĩa quy tắc 3D chuyên biệt (`.book-perspective`, `.book-3d`, `.book-spine-crease`, `.book-pages-edge`). Chỉ có 6 chỗ dùng `style={{ ... }}` nhưng đều hợp lệ cho giá trị động (`width: ${progressPercent}%`, `document.spineColor`, `clamp(...)`).

#### Điểm vi phạm / chưa đạt
1. **Kích thước component vượt ngưỡng ~300–350 dòng (§2.1):**
   - `components/ProductPreviewModal.tsx`: **678 dòng** — gộp chung Modal Header, Interactive TOC (5 chương), Simulated Academic Page + Blur Overlay, Tab Thông số & Đánh giá, và Cột chọn gói + Smart Upsell.
   - `components/DocumentCatalog.tsx`: **584 dòng** — gộp chung Smart Filter Bar, Empty State, 3D Grid View và Compact Table View.
   - `components/CartDrawerAndCheckout.tsx`: **579 dòng** — gộp chung Giỏ hàng + Upsell + Promo, Giao diện VietQR + Countdown, và Biên nhận Thành công.
   - `components/StorefrontApp.tsx`: **428 dòng** — gộp state điều phối, Footer và gắn các Modal/Drawer.
   - `components/MyLibraryView.tsx`: **373 dòng** — gộp bộ lọc trạng thái, thanh kéo tiến độ, hộp ghi chú inline và nút tải.
   - *Đạt ngưỡng:* `AnalyticsView.tsx` (156 dòng), `BookMockup3D.tsx` (106 dòng), `Navbar.tsx` (193 dòng), `CommandModal.tsx` (249 dòng), `HeroSection.tsx` (265 dòng), `LearningPathsBento.tsx` (321 dòng — sát ngưỡng).

2. **Hardcode số liệu dẫn xuất trong UI (§2.2 — Vi phạm):**
   - `components/HeroSection.tsx` (dòng 28–29, 80–97): Gán cứng `bundleOriginalPrice = 440000`, `bundleDiscountedPrice = 308000` và text tĩnh `"Bạn đã sở hữu 2/4 chuyên đề"`. Khi người dùng đã mua đủ 4/4 quyển Bộ Số học, Hero vẫn hiển thị `2/4` và nút `"Hoàn thiện Bộ Số học (-30%)"` bấm vào không còn tác dụng. Cần tính động bằng `calculateSeriesProgress()` giống `LearningPathsBento.tsx`.
   - `components/StorefrontApp.tsx` (dòng 186): Gán cứng ngày mua `const today = '06/11/2026'` trong `handleCompletePurchase` thay vì lấy ngày hiện tại.
   - `components/AnalyticsView.tsx` (dòng 94): Gán cứng giá trị mục tiêu `"IMO / TST (9.0)"` thay vì tổng hợp từ độ khó thực tế các tài liệu đã sở hữu/hoàn thành.

3. **Chưa có Persistence (`localStorage`) & Hydration Guard (§2.3):**
   - `StorefrontApp.tsx` (dòng 53–58) khởi tạo `isDark`, `library`, `cart` thuần bằng `useState`, chưa lưu `localStorage` kèm hydration guard nên khi tải lại trang bị mất toàn bộ giỏ hàng, thư viện vừa thanh toán và tùy chọn Dark Mode.

---

### 2.3. Tuân thủ Nguyên tắc Thiết kế (`AGENTS.md` §3 & `docs/design/ui-ux/design-principles-and-checklist.md`) — PARTIAL

#### A. Bảng đối chiếu theo Bộ Tiêu chí Kiểm tra (`design-principles-and-checklist.md`)

| Mã tiêu chí | Nội dung kiểm tra | Trạng thái | Bằng chứng thực tế trong mã nguồn |
| :---: | :--- | :---: | :--- |
| **C1** | Màu nền *Warm Paper* (`#FAF8F5`/`#FFFFFF`) & *Obsidian Scholar* (`#090D16`/`#111827`) | **PASS** | `app/layout.tsx:54`, `StorefrontApp.tsx:71`, đồng bộ trên cả 11 component; sân khấu 3D dùng `#F4F1EA` / `dark:bg-slate-900/90`. |
| **C2** | Phân vai màu nhấn Indigo / Amber / Emerald | **PASS** | Indigo cho Navbar/Search/Đọc thử, Amber `#D97706` cho CTA mua hàng/Bundle, Emerald `#059669` cho Đã sở hữu/Thành công. |
| **C3** | Viền mảnh và phân cấp rõ ràng | **PASS** | Dùng nhất quán `border-slate-200/80 dark:border-white/10`, không lạm dụng shadow nặng. |
| **T1** | 3 hệ chữ Serif / Sans / Mono (`tabular-nums`) | **PASS** | `Playfair Display`, `Plus Jakarta Sans` (`cv02–cv11`), `JetBrains Mono` (`tabular-nums`) cấu hình tại `app/layout.tsx` & `app/globals.css`; mọi `formatVND`, mã `EUL-*`, `%`, countdown đều dùng `.font-mono-tabular`. |
| **T2** | Công thái học đọc (`clamp`, `max-w-[64ch]`, `text-balance`) | **PASS** | `HeroSection.tsx:46-47` dùng `clamp(2.15rem, 3.6vw, 3.35rem)` + `text-balance`; dòng 54 dùng `max-w-[64ch]`. |
| **L1** | Kỷ luật **Zero-Pill** (metadata nối bằng `·`) | **PASS** | `DocumentCatalog.tsx:379-389`, `CommandModal.tsx:160-175`, `ProductPreviewModal.tsx:101-106` dùng văn bản phẳng nối dấu `·`, không rải pill màu. |
| **L2** | Tái sử dụng `BookMockup3D` cho mọi bìa sách | **PASS** | Dùng `<BookMockup3D />` tại `HeroSection.tsx:175,184,193`, `DocumentCatalog.tsx:362`, `MyLibraryView.tsx:180` với đầy đủ fallback `onError`. |
| **L3** | Khung `max-w-[1360px]`, không vỡ/gãy nút trên mobile | **PASS** | Toàn bộ section dùng `max-w-[1360px] mx-auto px-4 sm:px-8`; các nút CTA dùng `whitespace-nowrap shrink-0`. |
| **S1** | Không hardcode số liệu dẫn xuất | **FAIL** | `HeroSection.tsx:28-29, 80-97` hardcode `2/4` và `440.000đ / 308.000đ`; `StorefrontApp.tsx:186` hardcode `'06/11/2026'`. |
| **S2** | Tương thích `ENABLE_LATEX_SALES = false` | **PARTIAL** | Ẩn tốt các nút/tab LaTeX; **nhưng** `ProductPreviewModal.tsx:476-585` vẫn giữ `role="radiogroup"` và `role="radio" aria-checked="true"` cho 1 lựa chọn duy nhất `Standard PDF`. |
| **S3** | Lọc sách đã sở hữu khỏi Upsell & có Empty State | **FAIL** | • `ProductPreviewModal.tsx:67-69` và `CartDrawerAndCheckout.tsx:96-99` không lọc `!library[d.id]` (có thể gợi ý mua lại sách đã sở hữu).<br>• `MyLibraryView.tsx:163-359` thiếu Empty State khi `filteredDocs.length === 0`. |
| **A1** | Semantic HTML cho phần tử tương tác (không `div`/`h3` gắn `onClick` trần) | **FAIL** | Phát hiện **8 vị trí** gắn `onClick` lên thẻ non-semantic mà thiếu `role="button"`, `tabIndex={0}` và `onKeyDown`:<br>• `HeroSection.tsx:170, 179, 188` (`<div>` bọc `BookMockup3D`)<br>• `LearningPathsBento.tsx:135, 266` (`<div>` thẻ module & dòng compact)<br>• `DocumentCatalog.tsx:344, 392, 504` (`<div>` stage 3D, `<h3>` tiêu đề, `<div>` tên sách trong bảng) |
| **A2** | Modal/Drawer hỗ trợ `Escape`, focus management & keyboard nav | **FAIL** | `CommandModal.tsx`, `ProductPreviewModal.tsx`, `CartDrawerAndCheckout.tsx` đều có `role="dialog"` và `aria-modal="true"`, nhưng **cả 3 đều thiếu listener phím `Escape`** và focus trap. `CommandModal.tsx` thiếu `↑`/`↓`/`Enter`. |
| **A3** | Tôn trọng `prefers-reduced-motion` | **FAIL** | `app/globals.css` chưa có `@media (prefers-reduced-motion: reduce)` để tắt chuyển động `.book-3d`. |

---

### 2.4. Quy chuẩn Kiểm thử, Build & Vận hành (`AGENTS.md` §4) — PASS
Kết quả chạy kiểm chứng trực tiếp trên codebase hiện tại:
- `npm run lint` (`next typegen && tsc --noEmit`): **PASS** (0 lỗi).
- `npm run build` (`next build` với `output: 'standalone'`): **PASS**.
- `npx tsx --test utils/storeLogic.test.ts`: **PASS (7/7 tests)**.
- Dev server: Chạy cổng `3000` (`0.0.0.0`) ổn định trong môi trường AI Studio.

---

## 3. Kế hoạch Khắc phục Đề xuất (Ưu tiên từ Cao đến Thấp)

### P0 — Sửa ngay Lỗi Logic & Tính nhất quán State
1. **Đồng bộ dữ liệu động cho Hero VIP Bundle (`components/HeroSection.tsx`):** Truyền `seriesList[0]` và `library` (hoặc `SeriesProgressStatus`) để tính động số quyển đã sở hữu, giá gốc/giá giảm qua `calculateSeriesProgress()`, xử lý trạng thái khi đã hoàn tất `4/4`.
2. **Loại trừ tài liệu đã sở hữu khỏi gợi ý Upsell (`components/ProductPreviewModal.tsx`, `components/CartDrawerAndCheckout.tsx`):** Lọc `!library[d.id]` (và loại trừ item đã nằm trong `cart`) trước khi chọn `companionDoc` / `suggestedUpsellDoc`.
3. **Bỏ `radiogroup` đơn lựa chọn khi `ENABLE_LATEX_SALES = false` (`components/ProductPreviewModal.tsx`):** Chuyển thẻ `Standard PDF` sang Summary Card tĩnh (bỏ `role="radiogroup"`, `role="radio"`, `aria-checked`) khi chỉ bán PDF.
4. **Sửa ngày mua động (`components/StorefrontApp.tsx:186`):** Thay `'06/11/2026'` bằng ngày thực tế định dạng `vi-VN`.

### P1 — Chuẩn hóa A11y & Tách Module các File Phình to
5. **Thay `div`/`h3` gắn `onClick` bằng phần tử tương tác chuẩn (8 điểm ở `HeroSection`, `LearningPathsBento`, `DocumentCatalog`):** Dùng `<button type="button">` hoặc bổ sung `role="button"`, `tabIndex={0}`, `onKeyDown` (`Enter`/`Space`) và `focus-visible:outline`.
6. **Thêm phím `Escape` cho 3 Overlay & `↑`/`↓`/`Enter` cho `CommandModal`:** Bổ sung `useEffect` lắng nghe `Escape` và quản lý focus trong `CommandModal`, `ProductPreviewModal`, `CartDrawerAndCheckout`; thêm `@media (prefers-reduced-motion: reduce)` trong `app/globals.css`.
7. **Bổ sung Empty State cho `MyLibraryView.tsx` & Persistence `localStorage`:** Hiển thị thông báo khi lọc tab trạng thái không có sách khớp; đồng bộ `isDark`, `library`, `cart` vào `localStorage` kèm hydration guard.
8. **Tách nhỏ 3 component > 500 dòng để giữ mỗi file ≤ 350 dòng (`AGENTS.md` §2.1):**
   - `ProductPreviewModal.tsx` → tách `PreviewReaderSheet.tsx`, `DocumentSpecsAndReviews.tsx`, `PurchaseSidebar.tsx`.
   - `DocumentCatalog.tsx` → tách `CatalogFilterBar.tsx`, `CatalogGridCard.tsx`, `CatalogTableView.tsx`.
   - `CartDrawerAndCheckout.tsx` → tách `CartItemsStep.tsx`, `VietQRCheckoutStep.tsx`, `CheckoutSuccessStep.tsx`.
