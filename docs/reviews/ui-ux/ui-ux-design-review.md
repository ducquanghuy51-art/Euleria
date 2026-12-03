# Đánh giá Nguyên lý & Thiết kế UI/UX — Euleria Press

**Ngày đánh giá:** 03/12/2026  
**Phạm vi:** Toàn bộ giao diện người dùng, hệ thống thiết kế (Design System), luồng trải nghiệm (UX Flows), khả năng tiếp cận (Accessibility) và cơ chế chuyển đổi (CRO) trên nền tảng Next.js App Router (`app/`, `components/`, `types/`, `utils/`).  
**Ngữ cảnh hiện tại:** Ứng dụng đang vận hành ở chế độ bán ấn phẩm **PDF-only** (`ENABLE_LATEX_SALES = false` trong `types/store.ts`), bảo toàn toàn bộ logic & dữ liệu LaTeX/Master Edition ở tầng mã nguồn.

---

## 1. Tổng quan & Điểm số Đánh giá Tổng thể

| Hạng mục đánh giá | Điểm ( / 10 ) | Nhận định tóm tắt |
| :--- | :---: | :--- |
| **Thẩm mỹ & Hệ thống Thiết kế (Visual & Design System)** | **9.0** | Định vị "Modern Academic Luxury" rất rõ nét; phối màu Warm Paper / Obsidian Scholar và bộ 3 font Serif–Sans–Mono đạt độ chín cao. |
| **Kiến trúc Thông tin & Bố cục (IA & Layout)** | **8.2** | Phân tách Storefront, Bento Lộ trình, Danh mục 3D/Bảng, Thư viện và Bảng điều khiển hợp lý; thiếu đồng bộ URL route cho từng tab. |
| **Luồng Tương tác & CRO (Interaction & Conversion)** | **8.5** | Cài đặt đầy đủ 6 đòn bẩy tâm lý mua hàng (Đọc thử mờ dần, Tiến độ bộ sưu tập, Smart Upsell, VietQR); cần đồng bộ state động ở Hero và QR thực. |
| **Trải nghiệm Người dùng & Edge Cases (Usability)** | **7.4** | Thiếu lưu trữ bền vững (`localStorage`), thiếu Empty State cho bộ lọc trong Thư viện, thiếu render công thức toán chuẩn (KaTeX) trong trình đọc thử. |
| **Khả năng Tiếp cận & Phím tắt (A11y & Keyboard UX)** | **6.8** | Đã có `Cmd/Ctrl + K` và `aria-modal`, nhưng thiếu đóng modal bằng `Esc`, thiếu focus trap, và nhiều thẻ bấm dùng `<div onClick>` thay vì phần tử tương tác chuẩn. |

**Điểm trung bình tổng thể:** **8.0 / 10** — Giao diện có bản sắc thương hiệu học thuật cao cấp, độ hoàn thiện thị giác vượt trội và bám sát mục tiêu chuyển đổi; các điểm cần nâng cấp chủ yếu nằm ở chi tiết đồng bộ trạng thái (state consistency), tương tác bàn phím và tính chân thực của dữ liệu mô phỏng.

---

## 2. Đánh giá Hệ thống Thiết kế & Nguyên lý Thị giác (Design System & Visual Principles)

### 2.1. Bảng màu & Cơ chế Light/Dark Mode
- **Điểm mạnh:**
  - Bộ màu *Warm Paper* (`#FAF8F5` nền giấy kem ấm, `#FFFFFF` bề mặt thẻ, `#0F172A` mực đen sâu, `#475569` chữ phụ) tái hiện tốt cảm giác đọc ấn phẩm in cao cấp (Springer / MIT Press) mà vẫn giữ độ tương phản cao.
  - Chế độ *Obsidian Scholar* (`#090D16` / `#111827` với viền `border-white/10`) chuyển đổi mượt qua class `.dark` trên `<html>` (`StorefrontApp.tsx`, `@custom-variant dark` trong `app/globals.css`).
  - Phân vai màu nhấn có kỷ luật: Indigo (`#4F46E5`) nhất quán cho điều hướng, liên kết, thanh tìm kiếm và trạng thái đang đọc; Amber (`#D97706` / `#F59E0B`) dành riêng cho CTA mua hàng, ưu đãi bundle và nhãn bán chạy; Emerald (`#059669`) cho trạng thái đã sở hữu/hoàn thành.
- **Hạn chế cần khắc phục:**
  - Trạng thái `isDark` hiện chỉ giữ trong `useState(false)` của `StorefrontApp.tsx`, chưa đọc `prefers-color-scheme` hoặc lưu vào `localStorage` nên người dùng tải lại trang sẽ bị đưa về Light Mode.

### 2.2. Typography & Nhịp điệu Thị giác (Typographic Hierarchy)
- **Điểm mạnh:**
  - Phối hợp 3 hệ chữ (`app/layout.tsx`) rất hợp ngữ cảnh chuyên khảo Toán học:
    - `Playfair Display` (`--font-serif`) cho tiêu đề trang, tên chuyên khảo, trang đọc thử tạo uy tín học thuật.
    - `Plus Jakarta Sans` (`--font-sans`) với `font-feature-settings: "cv02", "cv03", "cv04", "cv11"` giúp chữ tiếng Việt có dấu sắc nét ở kích thước nhỏ (`12px–14px`).
    - `JetBrains Mono` (`--font-mono`, `font-variant-numeric: tabular-nums`) giúp giá tiền VND, mã tài liệu (`EUL-NT101`), số trang, phần trăm và đồng hồ đếm ngược 10 phút thẳng hàng tuyệt đối.
  - Headline Hero dùng `clamp(2.15rem, 3.6vw, 3.35rem)` kết hợp `text-balance` và độ rộng đoạn mô tả giới hạn `max-w-[64ch]`, tuân thủ tốt chuẩn công thái học đọc trên màn hình rộng.

### 2.3. Kỷ luật Bố cục, 3D Book Mockup & Glassmorphism
- **Điểm mạnh:**
  - **Mockup sách 3D (`BookMockup3D.tsx`, `app/globals.css`):** Sử dụng `perspective: 1200px`, góc xoay mặc định `rotateY(-14deg) rotateX(3deg)`, gáy sách `.book-spine-crease`, mép giấy `.book-pages-edge` và đổ bóng đa tầng. Tương tác hover (`180ms cubic-bezier(0.16, 1, 0.3, 1)`) vừa đủ tinh tế, không gây mỏi mắt.
  - **Kỷ luật "Zero-Pill":** Thay vì rải quá nhiều badge/pill màu sắc quanh thẻ sản phẩm, ứng dụng dùng dấu phân cách typographic (`·`) cho metadata (`Số học · Cấp độ IMO · 320 trang · 180 bài toán`), giữ thẻ gọn và sang trọng.
  - **Bento Grid & Dual View (`LearningPathsBento.tsx`, `DocumentCatalog.tsx`):** Tổ hợp Bento 8/4 làm nổi bật lộ trình chủ lực, còn Catalog cho phép chuyển đổi giữa **Lưới Bìa 3D** (khám phá) và **Bảng Chi tiết** (tra cứu nhanh thông số, độ khó, đánh giá).
  - **Glassmorphism:** Dùng đúng chỗ ở Navbar dính (`backdrop-blur-md bg-[#FAF8F5]/85`), nền modal đọc thử và ngăn kéo giỏ hàng (`backdrop-blur-md`).

---

## 3. Đánh giá Kiến trúc Thông tin & Luồng Trải nghiệm (UX Flows)

### 3.1. Điều hướng & Kiến trúc Đa góc nhìn (`Navbar.tsx`, `StorefrontApp.tsx`)
- **Hiện trạng:** Navbar gồm 3 vùng rõ ràng (Wordmark `Euleria Press`, 4 tab chính + nút mở Command Bar `⌘K`, cụm tiện ích Theme + Giỏ tài liệu có tổng tiền theo thời gian thực). Trên màn hình nhỏ (`< lg`), có thanh tab phụ cuộn ngang ngay dưới header.
- **Vấn đề UX:**
  1. **Không đồng bộ URL:** Chuyển đổi giữa `storefront`, `paths`, `library`, `analytics` chỉ đổi state React (`activeTab`). Người dùng không thể bấm nút **Back/Forward** của trình duyệt để quay lại tab trước đó, không thể bookmark hoặc chia sẻ URL trực tiếp đến Thư viện hay Lộ trình.
  2. **Trùng lặp điểm chạm trên trang chủ:** Trong tab `storefront`, mục `LearningPathsBento` đã hiển thị ngay dưới Hero, nhưng trên Navbar lại có thêm tab riêng `Lộ trình Học thuật` chỉ render lại đúng `LearningPathsBento`. Nên bổ sung thêm bối cảnh hoặc bảng so sánh lợi ích lộ trình khi người dùng vào tab riêng, hoặc cuộn mượt/focus rõ mục đích hơn.

### 3.2. Smart Command Bar (`CommandModal.tsx`)
- **Điểm mạnh:** Mở nhanh bằng `Cmd/Ctrl + K`, tự động focus ô tìm kiếm, có các chip từ khóa định lý thực tế (`Bổ đề LTE`, `Định lý Zsigmondy`, `Luật Tương hỗ Gauss`, `Stolz–Cesàro`, `Định lý Turán`, `Phép Nghịch đảo`), phân biệt được tài liệu đã sở hữu và mở thẳng sang tab `Đọc thử 5 trang` hoặc `Chi tiết`.
- **Điểm thiếu:**
  - Chưa hỗ trợ điều hướng danh sách kết quả bằng phím mũi tên (`↑` / `↓`), phím `Enter` để mở nhanh, và phím `Esc` để đóng bảng tìm kiếm.

### 3.3. Trình Đọc thử Tương tác & Chi tiết Sản phẩm (`ProductPreviewModal.tsx`)
- **Điểm mạnh:**
  - Kết nối trực tiếp Mục lục 5 chương với 5 trang mẫu. Khi bấm từng chương, tóm tắt chương và nội dung trang sách giả lập cập nhật ngay lập tức.
  - Trang sách mẫu trình bày chuẩn mực (Header chạy đầu trang, Khung Định lý viền mảnh, Phần Chứng minh kết thúc bằng `∎`, Bài toán Olympic kèm Gợi ý).
  - Lớp phủ mờ dần (`backdrop-blur-md` + gradient) ở trang 5/5 đánh trúng tâm lý tò mò ngay tại điểm cao trào.
- **Điểm cần cải thiện:**
  1. **Hiển thị công thức Toán học:** Hiện tại các công thức trong trang đọc thử đang ở dạng chuỗi ký tự Unicode/plain text (`v_p(x^n - y^n)` hoặc ký hiệu rời). Với sản phẩm Toán Olympic cao cấp, việc tích hợp **KaTeX** để render công thức chuẩn xuất bản ngay trong modal đọc thử sẽ tăng niềm tin chất lượng ấn phẩm lên rất nhiều.
  2. **Hành vi cuộn 2 cột trên Desktop:** Container `overflow-y-auto` áp lên cả grid 12 cột (`ProductPreviewModal.tsx:152`), khiến cột mua hàng bên phải (`lg:col-span-4`) bị cuộn trôi theo nội dung dài ở cột trái (`lg:col-span-8`). Nên cho phép cuộn độc lập từng cột trên màn hình `lg+` để nút CTA **"Mua ngay 1 chạm"** luôn nằm trong tầm mắt.
  3. **Hộp lựa chọn phiên bản khi `ENABLE_LATEX_SALES = false`:** Do chế độ hiện tại chỉ bán PDF, `role="radiogroup"` chỉ còn 1 thẻ `Standard PDF` duy nhất nhưng vẫn giữ style thẻ radio có thể bấm chọn (`border-2 border-indigo-600`). Nên chuyển hiển thị sang dạng **Summary Card tĩnh** (bỏ `role="radio"` đơn độc) để tránh người dùng hiểu nhầm rằng có thêm lựa chọn bị ẩn hoặc bị lỗi không chọn được bản khác.

### 3.4. Giỏ hàng Trượt & Thanh toán VietQR (`CartDrawerAndCheckout.tsx`)
- **Điểm mạnh:**
  - Tích hợp mượt mà 3 bước (`cart` -> `vietqr` -> `success`) ngay trong 1 ngăn kéo bên phải, không chuyển trang gây rớt đơn.
  - Thanh tiến độ Smart Upsell 20% tính toán chính xác theo thời gian thực (`calculateCartTotals`) kèm gợi ý thêm nhanh 1 tài liệu ngay bên dưới.
  - Giao diện thanh toán VietQR rõ ràng: đồng hồ đếm ngược 10 phút, số tiền, mã đối soát tự động (`EULERIA 1M2026`), nút sao chép nhanh STK & Nội dung CK.
- **Điểm cần cải thiện:**
  1. **Mã QR giả lập:** Hiện chỉ hiển thị icon `<QrCode />` phóng to (`w-36 h-36`) chứ chưa phải mã QR động phản ánh payload chuyển khoản thực tế (hoặc SVG QR sinh từ chuỗi `memo` + `amount`). Người dùng quét thử bằng điện thoại sẽ không đọc được mã.
  2. **Thiếu nút xóa mã khuyến mãi (Clear Promo):** Người dùng bấm chip mã giảm giá xong muốn bỏ mã phải tự xóa tay trong `<input>`.
  3. **Không lưu giỏ hàng & thư viện:** Khi reload trang, các đơn hàng vừa thanh toán qua VietQR và trạng thái giỏ hàng bị mất vì thiếu `localStorage` persistence; đồng thời `purchasedAt` đang gán cứng `'06/11/2026'` trong `StorefrontApp.tsx:186`.

### 3.5. Thư viện Cá nhân & Bảng điều khiển (`MyLibraryView.tsx`, `AnalyticsView.tsx`)
- **Điểm mạnh:**
  - Cho phép cập nhật trạng thái đọc (`Chưa đọc` / `Đang nghiên cứu` / `Đã hoàn thành`), kéo thanh trượt phần trăm đồng bộ số trang, và ghi chú học tập cá nhân trực tiếp trên từng đầu sách.
- **Điểm cần cải thiện:**
  1. **Thiếu Empty State khi lọc trạng thái:** Nếu người dùng lọc tab `Đã hoàn thành` hoặc `Chưa đọc` mà không có sách nào khớp (ví dụ sau khi đọc xong hết hoặc mới mua), danh sách chỉ trống trơn mà không có thông báo hướng dẫn như `DocumentCatalog`.
  2. **Tính năng Tải PDF:** Bấm "Tải bản PDF" hiện chỉ bật thông báo toast 3.2 giây rồi tắt, chưa kích hoạt tải file mẫu thực hoặc mở trình đọc toàn màn hình.
  3. **Số liệu trong `AnalyticsView`:** Chỉ số mục tiêu `IMO / TST (9.0)` đang là chuỗi tĩnh, chưa phản ánh độ khó trung bình các tài liệu người dùng đang sở hữu/hoàn thành.

---

## 4. Đánh giá 6 Đòn bẩy Tâm lý Chuyển đổi (CRO Audit)

1. **Interactive Look Inside (Đọc thử 5 trang có mờ dần):** Hiệu quả rất cao nhờ kết hợp Mục lục tương tác + Trang sách giả lập + Blur Fade-out kèm 2 nút CTA trực tiếp ("Mở khóa ngay" và "Thêm vào giỏ hàng") ngay trên màn hình khóa.
2. **Gamified Learning Path & Collection Tracker:** Trực quan hóa `2/4` chuyên đề đã sở hữu với thanh tiến độ gradient Indigo → Amber và hiển thị rõ số tiền tiết kiệm được (`Tiết kiệm 132.000đ`).  
   - **Lỗi đồng bộ state nghiêm trọng cần sửa:** Tại `HeroSection.tsx` (dòng 28–29 và 80–97), hộp *"VIP BUNDLE · BỘ 4 CHUYÊN ĐỀ SỐ HỌC OLYMPIC"* đang **hardcode** số liệu `2/4`, giá gốc `440.000đ` và giá giảm `308.000đ`. Nếu người dùng vừa mua xong bộ Số học qua VietQR (sở hữu thành `4/4`), banner ở Hero vẫn báo *"Bạn đã sở hữu 2/4 chuyên đề"* và vẫn cho bấm nút *"Hoàn thiện Bộ Số học (-30%)"* (lúc này bấm vào không có tác dụng vì `missingDocs` đã rỗng). Hero cần dùng trực tiếp `calculateSeriesProgress()` từ `utils/storeLogic.ts` giống `LearningPathsBento`.
3. **Smart Upsell & Bundle Builder:** Hoạt động tốt trong cả `ProductPreviewModal` ("Thường được mua cùng nhau") lẫn `CartDrawerAndCheckout` (thanh tiến độ đạt ngưỡng giảm 20% theo số lượng ≥ 2 hoặc giá trị ≥ 380.000đ). Lưu ý nhỏ: khi người dùng đã sở hữu `companionDoc` trong `library`, hệ thống vẫn có thể gợi ý mua lại cuốn đó nếu không lọc bỏ `library[d.id]` ở `ProductPreviewModal.tsx:68` và `CartDrawerAndCheckout.tsx:98`.
4. **Tiered Pricing (Định giá phân tầng):** Logic tính giá và UI 2 tầng (`Standard PDF` vs `Master Edition`) được tách sạch qua cờ `ENABLE_LATEX_SALES`. Khi tắt cờ, giao diện không bị rối bởi các lựa chọn thừa, nhưng như đã nêu ở mục 3.3, cần bỏ vỏ `radiogroup` khi chỉ còn 1 gói.
5. **Social Proof & Authority:** Số lượt tải, điểm sao (`4.95 / 5.0`), trích dẫn đánh giá gắn tổ chức uy tín (ĐHQG, Trường Chuyên, AoPS) và "Kết quả thực tế" rất thuyết phục đúng tệp khách hàng học thuật.
6. **Instant VietQR Checkout:** Đồng hồ giữ ưu đãi 10 phút tạo cảm giác khẩn trương nhẹ nhàng (không gây phản cảm), kết hợp nút "Mua ngay 1 chạm" mở thẳng bước QR giúp rút ngắn tối đa số bước thanh toán.

---

## 5. Đánh giá Khả năng Tiếp cận (Accessibility) & Responsive

- **Những điểm đã làm tốt:**
  - Các modal/drawer đều có `role="dialog"`, `aria-modal="true"`, `aria-label` tiếng Việt đầy đủ.
  - Các nút chỉ có icon (Theme toggle, Đóng modal, Xóa khỏi giỏ) đều có `aria-label`.
  - Bố cục responsive linh hoạt từ 1 cột (mobile) → 2 cột (tablet) → 3 cột / 12-col grid (desktop `max-w-[1360px]`).
- **Những điểm cần bổ sung:**
  - **Semantic HTML cho thẻ bấm:** Trong `HeroSection.tsx` (bìa sách 3D), `LearningPathsBento.tsx` (thẻ module & dòng danh sách), và `DocumentCatalog.tsx` (vùng bìa 3D & `<h3>` tiêu đề), tương tác click đang gắn lên `<div>` / `<h3>` mà thiếu `role="button"`, `tabIndex={0}` và xử lý phím `Enter`/`Space`. Người dùng bàn phím hoặc screen reader sẽ không tab tới được.
  - **Phím `Escape` & Focus Trap:** Cả 3 lớp phủ (`CommandModal`, `ProductPreviewModal`, `CartDrawerAndCheckout`) chưa lắng nghe phím `Escape` để đóng nhanh và chưa khóa vòng lặp `Tab` bên trong dialog.
  - **Tôn trọng `prefers-reduced-motion`:** Nên thêm media query `@media (prefers-reduced-motion: reduce)` trong `app/globals.css` để tắt chuyển động nghiêng 3D (`.book-3d`) cho người dùng nhạy cảm với chuyển động.

---

## 6. Đề xuất Lộ trình Cải tiến (Actionable Roadmap)

### Ưu tiên Cao (P0 — Sửa lỗi Logic & Tính nhất quán State)
1. **Đồng bộ dữ liệu động cho Hero VIP Bundle (`HeroSection.tsx`):** Thay thế số liệu cứng `2/4` và `440.000đ / 308.000đ` bằng kết quả từ `calculateSeriesProgress(seriesList[0], documents, library, activeTier)`; hiển thị trạng thái *"Đã hoàn tất bộ sưu tập 4/4"* hoặc chuyển sang lộ trình kế tiếp chưa hoàn thành khi bộ Số học đã mua đủ.
2. **Loại trừ tài liệu đã sở hữu khỏi gợi ý Upsell (`ProductPreviewModal.tsx`, `CartDrawerAndCheckout.tsx`):** Ưu tiên gợi ý tài liệu người dùng chưa có trong `library` và chưa có trong `cart` để tránh gợi ý mua trùng ấn phẩm đã sở hữu.
3. **Đóng gói lại khối `Standard PDF` khi `ENABLE_LATEX_SALES = false` (`ProductPreviewModal.tsx`):** Chuyển từ `role="radiogroup"` đơn lựa chọn sang thẻ thông tin gói PDF duy nhất (bỏ `aria-checked`), giữ code radio 2 tầng chỉ render khi `ENABLE_LATEX_SALES = true`.

### Ưu tiên Trung bình (P1 — Nâng cấp Trải nghiệm & Độ tin cậy Sản phẩm)
4. **Hoàn thiện A11y & Keyboard UX:**
   - Thêm listener phím `Escape` và focus management cho `CommandModal`, `ProductPreviewModal`, `CartDrawerAndCheckout`.
   - Bổ sung phím `↑`/`↓`/`Enter` trong `CommandModal`.
   - Thay `<div onClick>` trên các thẻ sách/module bằng `<button>` lồng chuẩn hoặc `<a>` / thẻ có `tabIndex={0}` và focus ring rõ ràng.
5. **Cuộn độc lập 2 cột trong `ProductPreviewModal`:** Tách cột trái (đọc thử) và cột phải (chọn mua + upsell) thành 2 vùng cuộn riêng trên màn hình `lg+` để giữ nút Mua ngay luôn cố định.
6. **Lưu trữ bền vững phía client (`localStorage`) & Empty State Thư viện:** Lưu `isDark`, `library`, `cart` vào `localStorage` (có hydration guard an toàn cho Next.js SSR), dùng ngày thực tế khi hoàn tất giao dịch, và bổ sung Empty State khi bộ lọc trong `MyLibraryView` không có kết quả.

### Ưu tiên Mở rộng (P2 — Nâng tầm "World-Class Academic Luxury")
7. **Render công thức Toán học với KaTeX trong bản đọc thử:** Nâng cấp `PreviewPage` để hiển thị ký hiệu toán học ($\nu_p(a^n - b^n)$, $\sum$, phân số, ma trận) sắc nét đúng chuẩn chuyên khảo xuất bản.
8. **Sinh mã VietQR chuẩn EMVCo/SVG thực & Đồng bộ URL Route:** Tạo SVG QR động theo số tiền + nội dung chuyển khoản thực tế; đồng bộ `activeTab` với URL query/route (`/lo-trinh`, `/thu-vien`, `/thong-ke`) để hỗ trợ nút Back của trình duyệt và chia sẻ liên kết.
