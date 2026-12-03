# Đánh giá Kiến trúc Trang (Pages) & Component Cấp 1 — Euleria Press

**Ngày đánh giá:** 03/12/2026  
**Phạm vi:** Toàn bộ định tuyến Next.js App Router (`app/`) và kiến trúc phân trang ảo bên trong `components/StorefrontApp.tsx`.

---

## 1. Danh sách Toàn bộ Các Trang (Pages) & Component Cấp 1

Hiện tại ứng dụng **chỉ có 1 trang vật lý duy nhất** trên Next.js App Router (`/`), đóng vai trò vỏ bọc cho **4 màn hình / trang ảo (Virtual Pages)** được chuyển đổi bằng state `activeTab` trong `StorefrontApp`.

### 1.1. Cấp độ Định tuyến Vật lý (Next.js App Router — `app/`)

| STT | Đường dẫn (URL) | File Page | Component Cấp 1 sử dụng |
| :---: | :--- | :--- | :--- |
| **1** | `/` | `app/page.tsx` (`HomePage`) | `StorefrontApp` |

*(Ngoài `app/page.tsx`, thư mục `app/` chỉ có `app/layout.tsx` và `app/template.tsx` bọc `{children}`, không có thêm bất kỳ thư mục route con nào.)*

---

### 1.2. Cấp độ Trang ảo / Màn hình điều hướng (`activeTab` trong `StorefrontApp.tsx`)

#### Khung dùng chung (Persistent Shell & Overlays — hiển thị ở mọi tab)
Các component cấp 1 luôn được mount bên trong `StorefrontApp.tsx` độc lập với `activeTab`:
- `Navbar`
- `StorefrontFooter`
- `CommandModal`
- `ProductPreviewModal`
- `CartDrawerAndCheckout`

#### Danh sách 4 Trang ảo (Views) & Component Cấp 1 trực tiếp của từng trang

| STT | Mã View (`activeTab`) | Tên hiển thị trên Navbar | Component Cấp 1 (trong `<main>`) |
| :---: | :--- | :--- | :--- |
| **1** | `storefront` *(mặc định)* | **Khám phá Cửa hàng** | • `HeroSection`<br>• `LearningPathsBento`<br>• `DocumentCatalog` |
| **2** | `paths` | **Lộ trình Học thuật** | • `LearningPathsBento` |
| **3** | `library` | **Thư viện của tôi** | • `MyLibraryView` |
| **4** | `analytics` | **Bảng điều khiển** | • `AnalyticsView` |

---

## 2. Đánh giá Sự Hợp lý (Điểm Mạnh)

1. **Đồng bộ State Phía Client Tức thì (Zero-Latency UX):**
   - Vì ứng dụng đang vận hành bằng dữ liệu tĩnh (`data/documents.ts`) kết hợp `localStorage` (chưa có backend API/Database), việc gom 4 view vào cùng một client tree (`StorefrontApp`) giúp mọi thay đổi trên `library`, `cart`, `promoCode`, `isDark` được phản ánh ngay lập tức giữa Cửa hàng, Lộ trình, Thư viện và Bảng điều khiển mà không cần đồng bộ qua server hay dựng thêm global store phức tạp.
2. **Khung Overlay Toàn cục Đặt Đúng Tầng:**
   - `CommandModal` (`⌘K`), `ProductPreviewModal` (đọc thử 5 trang), và `CartDrawerAndCheckout` (giỏ hàng + VietQR) được đặt ở tầng shell của `StorefrontApp`, cho phép người dùng tra cứu định lý, đọc thử sách hoặc thanh toán từ bất kỳ tab nào mà không bị mất ngữ cảnh.
3. **Phân tách Tối giản ở `app/page.tsx`:**
   - `app/page.tsx` (Server Component, 16 dòng) chỉ nạp dữ liệu và truyền vào `StorefrontApp`, giữ ranh giới Server/Client sạch sẽ, không đẩy `'use client'` lên `app/layout.tsx`.

---

## 3. Đánh giá Sự Bất hợp lý (Điểm Yếu & Vấn đề Kiến trúc)

1. **Lạm dụng Single-Page State thay cho Next.js App Router Thực thụ:**
   - Dù sử dụng Next.js App Router (`app/`), ứng dụng lại không tạo các route thật như `/`, `/lo-trinh`, `/thu-vien`, `/bang-dieu-khien`.
   - **Hệ quả:**
     - **Mất lịch sử trình duyệt & Deep-link:** Người dùng không thể bấm nút **Back / Forward** của trình duyệt để quay lại màn hình trước đó; không thể bookmark hay chia sẻ đường dẫn trực tiếp đến Thư viện hoặc Lộ trình.
     - **Mất Code-splitting tự nhiên theo Route:** Khi người dùng vào `/`, trình duyệt phải tải mã của cả 4 view (`AnalyticsView`, `MyLibraryView`, v.v.) cùng lúc thay vì tách chunk tự động theo từng `page.tsx`.
     - **SEO & Metadata đơn điệu:** Mọi màn hình dùng chung duy nhất một `<title>` và `description` ở `app/layout.tsx`.

2. **Chồng chéo Trang Chủ (`storefront`) và Trang Lộ trình (`paths`):**
   - Tab `storefront` render `HeroSection` + `LearningPathsBento` + `DocumentCatalog`.
   - Tab `paths` chỉ render lại **đúng một component `LearningPathsBento` giống hệt** phần giữa của trang chủ, không có thêm bảng so sánh lộ trình, lộ trình chi tiết theo cấp lớp (VMO vs IMO) hay ngữ cảnh bổ sung nào.
   - Việc tách thành một mục riêng trên Navbar nhưng nội dung trùng 100% với trang chủ gây cảm giác thừa và làm người dùng hụt hẫng khi bấm chuyển trang.

3. **Dư thừa & Trùng lặp Hiệu ứng giữa `app/template.tsx` và `StorefrontApp.tsx`:**
   - `app/template.tsx` (15 dòng) được tạo sẵn để tạo hiệu ứng fade-in (`motion.div initial={{ opacity: 0, y: 6 }}`) khi chuyển route App Router.
   - Tuy nhiên vì ứng dụng chỉ có 1 route `/`, `app/template.tsx` gần như không có tác dụng chuyển trang, trong khi `StorefrontApp.tsx` (dòng 330–335) phải tự bọc thêm một `<motion.div key={activeTab} initial={{ opacity: 0, y: 6 }}>` khác — dẫn đến **chồng chéo animation lúc khởi tạo trang `/`**.

4. **`StorefrontApp.tsx` trở thành "God Component" (456 dòng):**
   - Vì `app/page.tsx` chỉ gọi duy nhất 1 component cấp 1 (`StorefrontApp`), file này phải gánh cùng lúc 6 trách nhiệm: lưu trữ `localStorage`, điều khiển Dark Mode, lắng nghe phím tắt `⌘K`, xử lý toàn bộ nghiệp vụ giỏ hàng/mua combo/VietQR, quản lý bộ lọc danh mục và render cả shell + 4 màn hình.
   - Điều này làm `StorefrontApp.tsx` trở thành điểm nghẽn duy nhất vượt ngưỡng kích thước mong muốn (~350 dòng) trong `AGENTS.md`.

---

## 4. Đề xuất Tái cấu trúc Kiến trúc Trang (Nếu Nâng cấp Giai đoạn Tiếp theo)

Để tận dụng đúng sức mạnh của Next.js App Router và giải quyết triệt để các bất hợp lý trên:

1. **Tách Shared Store Provider (`components/providers/StoreProvider.tsx`):**
   - Đưa state `library`, `cart`, `promoCode`, `isDark` + `localStorage` và 3 overlay (`CommandModal`, `ProductPreviewModal`, `CartDrawerAndCheckout`) vào Context Provider đặt trong `app/layout.tsx` (hoặc một Shell component gọn nhẹ).
2. **Chuyển 4 Tab ảo thành 4 Route/Page App Router Thực thụ:**
   - `app/page.tsx` (`/`): Chỉ render `HeroSection` + `LearningPathsBento` (bản tóm tắt) + `DocumentCatalog`.
   - `app/lo-trinh/page.tsx` (`/lo-trinh`): Render `LearningPathsBento` kèm bảng so sánh lộ trình/mục tiêu VMO–IMO để tạo giá trị khác biệt thực sự với trang chủ (hoặc gộp thẳng vào `#learning-paths` trên `/` nếu không cần trang riêng).
   - `app/thu-vien/page.tsx` (`/thu-vien`): Chỉ render `MyLibraryView` (kèm metadata riêng).
   - `app/bang-dieu-khien/page.tsx` (`/bang-dieu-khien`): Chỉ render `AnalyticsView` (kèm metadata riêng).
3. **Loại bỏ trùng lặp `motion.div`:**
   - Khi đã có các route thật, giữ `app/template.tsx` làm hiệu ứng chuyển trang duy nhất của Next.js và bỏ `<motion.div key={activeTab}>` bên trong `StorefrontApp`.
