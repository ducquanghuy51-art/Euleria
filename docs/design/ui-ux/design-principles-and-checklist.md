# Nguyên lý Thiết kế UI/UX & Bộ Tiêu chí Kiểm tra Tuân thủ — Euleria Press

Tài liệu này quy định các nguyên lý thiết kế UI/UX chuẩn mực cho toàn bộ ứng dụng **Euleria Press** (Nhà xuất bản số chuyên khảo Toán Olympic & Ấn phẩm Học thuật) và cung cấp quy trình kiểm tra cụ thể (audit checklist) để xác minh mọi component mới hoặc chỉnh sửa đều tuân thủ đúng chuẩn thiết kế.

---

## Phần I. Các Nguyên lý Thiết kế UI/UX Cốt lõi

### 1. Định vị Thẩm mỹ: "Modern Academic Luxury"
Giao diện mang khí chất của một nhà xuất bản học thuật quốc tế (Springer, MIT Press, AMS) kết hợp với trải nghiệm web hiện đại:
- **Sạch sẽ, điềm tĩnh, đáng tin cậy:** Ưu tiên khoảng thở (whitespace), đường phân cách mảnh (`1px`), và phân cấp chữ rõ ràng thay vì hiệu ứng trang trí rườm rà.
- **Tôn vinh nội dung chuyên khảo:** Bìa sách 3D, định lý toán học, chứng minh và mục lục là trung tâm thị giác.

---

### 2. Hệ thống Màu sắc & Hai Chế độ Sáng/Tối

#### 2.1. Bảng màu Bề mặt & Văn bản (Surface & Ink Tokens)
| Vai trò | Light Mode (*Warm Paper*) | Dark Mode (*Obsidian Scholar*) | Ghi chú sử dụng |
| :--- | :--- | :--- | :--- |
| **Nền chính trang** | `#FAF8F5` | `#090D16` | Tái hiện giấy in ấm (Light) và màn đêm nghiên cứu (Dark) |
| **Bề mặt thẻ / Panel** | `#FFFFFF` | `#111827` | Dùng cho Card, Filter bar, Modal body |
| **Nền sân khấu sách 3D** | `#F4F1EA` | `bg-slate-900/90` | Vùng nền trung tính phía sau `BookMockup3D` |
| **Chữ chính (Primary Ink)** | `#0F172A` | `#F8FAFC` | Tiêu đề, số tiền, tên định lý |
| **Chữ phụ (Secondary Ink)** | `#475569` | `slate-300` / `slate-400` | Mô tả, metadata, nhãn phụ |
| **Viền phân tách (Border)** | `border-slate-200/80` hoặc `/90` | `border-white/10` | Không dùng viền dày hoặc bóng đổ nặng để chia khối |

- **Cơ chế kích hoạt Dark Mode:** Dùng class `.dark` trên phần tử `<html>` kết hợp `@custom-variant dark (&:where(.dark, .dark *));` trong `app/globals.css`. Mọi màu sắc trong component bắt buộc phải khai báo cặp Light + `dark:...`.

#### 2.2. Kỷ luật Phân vai Màu nhấn (Strict Accent Roles)
Tuyệt đối chỉ sử dụng 3 nhóm màu nhấn theo đúng ngữ nghĩa:
1. **Indigo (`#4F46E5` / `indigo-600`, Dark: `indigo-400`):**
   - Điều hướng đang chọn (active tab), liên kết tương tác, nút **Giỏ tài liệu**, thanh tìm kiếm (`Cmd/Ctrl + K`), trạng thái **Đang đọc**, nút đọc thử (`Xem trước 5 trang`).
2. **Amber (`#D97706` / `amber-600`, Dark: `amber-400`):**
   - Hành động chuyển đổi mua hàng (**Mua ngay**, **Hoàn thiện Bộ (-30%)**), ưu đãi bundle/tiết kiệm, nhãn **Bán chạy nhất tuần**, điểm đánh giá sao.
3. **Emerald (`#059669` / `emerald-600`):**
   - Trạng thái **Đã sở hữu / Đã mua**, **Đã hoàn thành**, xác nhận thanh toán thành công.

> **Cấm:** Thêm các màu nhấn ngoài hệ thống (như hồng neon, tím cầu vồng, xanh lá mạ, gradient đa sắc lòe loẹt) làm phá vỡ tính học thuật.

---

### 3. Hệ thống Typography & Công thái học Đọc
Dự án sử dụng đúng 3 họ chữ được cấu hình trong `app/layout.tsx` và `app/globals.css`:

1. **Serif học thuật (`--font-serif` — `Playfair Display`, class `.font-serif-academic`):**
   - Dùng cho: Wordmark `Euleria Press`, tiêu đề Hero (`h1`), tiêu đề mục (`h2`), tên chuyên khảo (`h3`/`h4`), và nội dung trang đọc thử.
   - Headline Hero sử dụng `clamp(2.15rem, 3.6vw, 3.35rem)`, `leading-[1.12]`, `tracking-tight`, `text-balance`.
2. **Sans giao diện (`--font-sans` — `Plus Jakarta Sans`):**
   - Bật `font-feature-settings: "cv02", "cv03", "cv04", "cv11"` giúp dấu tiếng Việt sắc nét ở cỡ chữ nhỏ (`12px–14px`).
   - Đoạn mô tả giới hạn độ rộng tối đa `max-w-[64ch]` và `leading-relaxed` để tối ưu công thái học đọc.
3. **Monospace số liệu (`--font-mono` — `JetBrains Mono`, class `.font-mono-tabular`):**
   - Bắt buộc bật `font-variant-numeric: tabular-nums`.
   - Dùng cho: Mọi giá tiền VND, mã tài liệu (`EUL-NT101`), số trang, số bài toán, độ khó (`9/10`), phần trăm (`%`), số thứ tự mục (`02.`), thời lượng đếm ngược (10 phút) và đoạn mã LaTeX.

---

### 4. Kỷ luật Bố cục, "Zero-Pill" & Book Mockup 3D

#### 4.1. Kỷ luật "Zero-Pill" (Không lạm dụng nhãn viên thuốc)
- **Không** đặt nhiều thẻ badge/pill bo tròn có nền màu (`rounded-full bg-...`) vây quanh thẻ sản phẩm.
- **Thay thế bằng:** Văn bản phẳng (unboxed text) phân tách bằng dấu chấm giữa typographic `·` (kèm `aria-hidden="true"` khi cần).
  - *Đúng:* `Số học · Cấp độ IMO · 320 trang · 180 bài toán`
  - *Sai:* `[Số học] [IMO] [320 trang] [180 bài]` với 4 khung viền/nền màu khác nhau.

#### 4.2. Cơ chế Sách 3D (`BookMockup3D.tsx` & `app/globals.css`)
- Bắt buộc tái sử dụng component `BookMockup3D` cho mọi hình ảnh bìa sách, không tự chế card ảnh phẳng thay thế.
- Cấu trúc chuẩn:
  - Lớp ngoài `.book-perspective` (`perspective: 1200px`).
  - Thân sách `.book-3d` nghiêng mặc định `rotateY(-14deg) rotateX(3deg)` và phản hồi hover mượt (`180ms cubic-bezier(0.16, 1, 0.3, 1)`).
  - Gáy sách `.book-spine-crease`, mép giấy xếp lớp `.book-pages-edge`, lớp phủ tương phản (contrast scrim) và fallback gradient khi ảnh lỗi (`onError`).

#### 4.3. Kiến trúc Khung lưới & Glassmorphism
- **Khung chứa chuẩn:** `max-w-[1360px] mx-auto px-4 sm:px-8`.
- **Bento Grid & Dual View:** Lộ trình học thuật dùng bố cục Bento bất đối xứng (8/4 cột trên desktop); Danh mục tài liệu hỗ trợ chuyển đổi 2 góc nhìn (**Lưới Bìa 3D** để khám phá và **Bảng Chi tiết** để tra cứu nhanh thông số).
- **Glassmorphism có kiểm soát:** Chỉ áp dụng `backdrop-blur-md` cho thanh Navbar dính (`bg-[#FAF8F5]/85 dark:bg-[#090D16]/85`), nền phủ modal/drawer và lớp phủ mờ dần trang cuối của phần đọc thử.

---

### 5. Nguyên lý State, Feature Flags & Chuyển đổi (UX & CRO)
1. **Một nguồn sự thật (Single Source of Truth):**
   - Mọi số liệu tính toán (giá bundle, số quyển đã sở hữu `X/Y`, tiết kiệm, ngưỡng giảm 20%, ngày mua) phải tính động từ `utils/storeLogic.ts` và state thực tế — không hardcode giá trị tĩnh trong UI.
2. **Tôn trọng Feature Flag `ENABLE_LATEX_SALES` (`types/store.ts`):**
   - Khi `ENABLE_LATEX_SALES = false` (chế độ PDF-only): Ẩn hoàn toàn lựa chọn/bộ lọc/nhãn bán mã nguồn LaTeX; khối chọn phiên bản trong modal chi tiết chỉ hiển thị dạng **Summary Card tĩnh** cho bản PDF (không render `role="radiogroup"` chỉ có 1 lựa chọn).
3. **Upsell thông minh không gây phiền:**
   - Gợi ý *"Thường được mua cùng nhau"* hoặc gợi ý thêm để đạt giảm 20% trong giỏ hàng phải **loại trừ** tài liệu người dùng đã sở hữu (`library[doc.id]`) hoặc đã có trong giỏ (`cart`).
4. **Phản hồi đầy đủ mọi trạng thái (Edge Cases):**
   - Mọi danh sách có bộ lọc (Catalog, Thư viện cá nhân, Command Bar) đều phải có **Empty State** rõ ràng kèm nút khôi phục bộ lọc.

---

### 6. Khả năng Tiếp cận (Accessibility) & Chuyển động
1. **HTML Ngữ nghĩa & Điều hướng Bàn phím:**
   - Mọi vùng bấm tương tác phải dùng `<button type="button">` hoặc `<a href>` chuẩn (hoặc nếu bắt buộc bọc container thì phải có `role="button"`, `tabIndex={0}`, xử lý `Enter`/`Space` và `focus-visible:outline`). **Không** gắn `onClick` trần lên `<div>` hay `<h3>`.
2. **Quy chuẩn Modal & Drawer:**
   - Có `role="dialog"`, `aria-modal="true"`, `aria-label` rõ ràng.
   - Hỗ trợ đóng nhanh bằng phím `Escape` và quản lý focus hợp lý khi mở/đóng.
   - Các nút chỉ có icon (Theme toggle, Search, Đóng modal, Xóa item) bắt buộc có `aria-label` tiếng Việt mô tả đúng hành động.
3. **Tôn trọng `prefers-reduced-motion`:**
   - Hiệu ứng nghiêng 3D (`.book-3d`) và chuyển động `motion` cần tắt hoặc rút gọn khi người dùng bật chế độ giảm chuyển động trên hệ điều hành.

---

## Phần II. Quy trình & Bảng kiểm Đánh giá Thành phần (Audit Checklist)

Trước khi hoàn tất việc tạo mới hoặc chỉnh sửa bất kỳ component nào trong `components/` hoặc `app/`, người phát triển cần kiểm tra theo 5 bước dưới đây. Một component chỉ đạt chuẩn khi **tất cả** các mục liên quan đều đạt **PASS**.

### Quy trình Kiểm tra 5 Bước
1. **Kiểm tra Token Màu & Theme:** Chuyển đổi qua lại Light Mode (*Warm Paper*) và Dark Mode (*Obsidian Scholar*), đối chiếu không có màu lệch chuẩn hoặc chữ mất tương phản.
2. **Kiểm tra Typography & Zero-Pill:** Soát lại font (`font-serif-academic`, `font-mono-tabular`, sans mặc định) và cách trình bày metadata bằng dấu `·`.
3. **Kiểm tra Logic, Flag & Edge Cases:** Kiểm tra trạng thái khi `ENABLE_LATEX_SALES = false/true`, khi bộ lọc ra 0 kết quả, khi người dùng đã sở hữu toàn bộ bộ sưu tập.
4. **Kiểm tra Bàn phím & A11y:** Thử thao tác toàn bộ component chỉ bằng `Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape` (không dùng chuột).
5. **Kiểm tra Responsive & Build:** Kiểm tra trên 3 độ rộng (`375px` mobile, `768px` tablet, `1280px+` desktop) và chạy `npm run lint`.

---

### Bảng Kiểm Chi tiết (Component Verification Rubric)

| Nhóm | Mã | Tiêu chí kiểm tra | Cách xác minh cụ thể | Trạng thái mẫu (Pass / Fail) |
| :--- | :---: | :--- | :--- | :--- |
| **Màu sắc & Theme** | **C1** | Sử dụng đúng nền Warm Paper (`#FAF8F5`/`#FFFFFF`) và Obsidian Scholar (`#090D16`/`#111827`). | Kiểm tra class màu nền/chữ trên cả 2 mode; không dùng màu xám lạnh `#F8FAFC` làm nền trang Light hoặc `#000000` thuần cho Dark. | **Pass:** `bg-white dark:bg-[#111827]`<br>**Fail:** Quên class `dark:` hoặc dùng nền đen `#000`. |
| **Màu sắc & Theme** | **C2** | Tuân thủ đúng vai trò 3 màu nhấn Indigo / Amber / Emerald. | Kiểm tra nút CTA mua hàng dùng Amber (`#D97706`), điều hướng/tìm kiếm dùng Indigo (`#4F46E5`), đã sở hữu dùng Emerald (`#059669`). | **Pass:** Nút "Mua ngay" màu `#D97706`.<br>**Fail:** Nút "Mua ngay" dùng xanh lá hoặc tím hồng. |
| **Màu sắc & Theme** | **C3** | Viền mảnh và phân cấp rõ ràng. | Dùng `border-slate-200/80 dark:border-white/10`, tránh `shadow-xl` nặng nề trên thẻ thường. | **Pass:** Viền `1px` mảnh.<br>**Fail:** Nhiều lớp shadow dày cộm quanh mọi card. |
| **Typography** | **T1** | Dùng `font-serif-academic` cho tiêu đề sách/mục, `font-mono-tabular` cho mọi con số/giá/mã. | Soát mọi giá tiền, mã `EUL-*`, số trang, `%`, bộ đếm xem đã gắn `.font-mono-tabular` chưa. | **Pass:** `<span className="font-mono-tabular">{formatVND(price)}</span>`<br>**Fail:** Giá tiền dùng font sans thường khiến cột số bị lệch. |
| **Typography** | **T2** | Đảm bảo độ dễ đọc của đoạn văn bản dài. | Kiểm tra mô tả dài có `leading-relaxed` và giới hạn chiều rộng (`max-w-[64ch]` hoặc `max-w-md`/`lg`). | **Pass:** Đoạn giới thiệu có `max-w-[64ch]`.<br>**Fail:** Chữ trải dài hết `1360px` trên 1–2 dòng. |
| **Bố cục & Mockup** | **L1** | Tuân thủ kỷ luật **Zero-Pill**. | Đếm số pill/badge bo tròn trên mỗi card; metadata liệt kê dạng text nối bằng `·`. | **Pass:** `Số học · Cấp độ IMO · 320 trang`<br>**Fail:** 3–4 thẻ `<span className="rounded-full bg-...">` trên một card. |
| **Bố cục & Mockup** | **L2** | Sử dụng `BookMockup3D` đúng chuẩn khi hiển thị bìa sách. | Kiểm tra component dùng `<BookMockup3D />` với `size` phù hợp (`sm`/`md`/`lg`), không cắt mất mép giấy hay gáy sách. | **Pass:** Dùng `<BookMockup3D document={doc} size="md" />`.<br>**Fail:** Render thẻ `<img>` phẳng thông thường. |
| **Bố cục & Mockup** | **L3** | Nút/text không bị xuống dòng vỡ layout ở mọi độ rộng. | Kiểm tra các nút CTA, tab, badge header có `whitespace-nowrap shrink-0` và không tràn ngang trên `375px`. | **Pass:** `whitespace-nowrap shrink-0` trên nút.<br>**Fail:** Chữ "Mua ngay" bị gãy thành 2 dòng trên mobile. |
| **State & Logic** | **S1** | Không hardcode số liệu dẫn xuất hoặc ngày tháng cố định. | Rà soát JSX xem có con số tĩnh (`2/4`, `308.000đ`, `'06/11/2026'`) thay vì tính từ `utils/storeLogic.ts` hay không. | **Pass:** Lấy từ `calculateSeriesProgress(...)`.<br>**Fail:** Ghi cứng `"Bạn đã sở hữu 2/4 chuyên đề"` khi thư viện đã mua đủ `4/4`. |
| **State & Logic** | **S2** | Tương thích cờ `ENABLE_LATEX_SALES` ở cả `true` và `false`. | Chuyển đổi thử giá trị `ENABLE_LATEX_SALES`; khi `false`, không lộ text LaTeX và không render `radiogroup` đơn độc 1 lựa chọn. | **Pass:** Card tóm tắt PDF tĩnh khi flag `false`.<br>**Fail:** Radio group chỉ có 1 nút `Standard PDF`. |
| **State & Logic** | **S3** | Lọc bỏ tài liệu đã sở hữu khỏi gợi ý Upsell & có Empty State. | Kiểm tra logic lọc gợi ý có kiểm tra `!library[d.id]` và mọi view lọc có màn hình trống thân thiện. | **Pass:** Gợi ý chỉ hiện sách chưa có trong `library` & `cart`.<br>**Fail:** Gợi ý mua lại chính cuốn người dùng vừa thanh toán. |
| **A11y & Phím tắt** | **A1** | Không gắn `onClick` trần lên `<div>` / `<h3>` không có ngữ nghĩa tương tác. | Tìm `onClick=` trong file; mọi phần tử bấm được phải là `<button>` / `<a>` hoặc có `role="button" tabIndex={0} onKeyDown`. | **Pass:** `<button type="button" onClick={...}>`<br>**Fail:** `<div onClick={() => onOpenPreview(doc)}>`. |
| **A11y & Phím tắt** | **A2** | Modal/Drawer có `role="dialog"`, `aria-modal="true"`, hỗ trợ `Escape` & `aria-label`. | Nhấn `Esc` để đóng modal; kiểm tra nút icon có `aria-label` tiếng Việt rõ ràng. | **Pass:** `role="dialog" aria-modal="true"` + listener `Escape`.<br>**Fail:** Bấm `Esc` không đóng được modal. |
| **A11y & Phím tắt** | **A3** | Hỗ trợ `prefers-reduced-motion`. | Kiểm tra chuyển động `.book-3d` hoặc Framer `motion` có tôn trọng chế độ giảm chuyển động. | **Pass:** `@media (prefers-reduced-motion: reduce)` tắt transform hover. |

---

### Lệnh Kiểm tra Nhanh trên Mã nguồn (Dev Quick Audit)
Khi review một component mới hoặc sửa component cũ, có thể chạy nhanh các kiểm tra sau trước khi mở trình duyệt:

```bash
# 1. Kiểm tra lỗi TypeScript và Next.js route types
npm run lint

# 2. Tìm các phần tử non-semantic có onClick (cần chuyển sang <button> hoặc bổ sung keyboard handler)
grep -rnE "<(div|h[1-6]|span)[^>]*onClick" components/

# 3. Kiểm tra các vùng hiển thị giá/tiền có quên font-mono-tabular hay không
grep -rn "formatVND" components/

# 4. Đảm bảo không còn phụ thuộc cứng khi ENABLE_LATEX_SALES = false
grep -rn "ENABLE_LATEX_SALES" components/ types/
```
