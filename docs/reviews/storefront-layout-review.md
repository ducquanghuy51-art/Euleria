# Đánh giá Bố cục Trang Chuyên khảo (`/`) & Từng Thành phần — Euleria Press

**Ngày đánh giá:** 03/12/2026  
**Phạm vi:** Trang chủ Chuyên khảo (`app/page.tsx` → `components/pages/StorefrontHomePage.tsx`) và 3 phân khu cấu thành (`HeroSection`, `LearningPathsBento`, `DocumentCatalog` cùng các sub-component).

---

## 1. Đánh giá Tổng quan Bố cục Trang Chuyên khảo (`/`)

Trang Chuyên khảo (`/`) là điểm chạm đầu tiên của độc giả, nhưng bố cục hiện tại đang mắc **4 vấn đề lớn** khiến giao diện bị **rối mắt, dài dòng, thiếu trung thực về số liệu và khó nắm bắt thông điệp chính**:

| Vấn đề | Thực trạng hiện tại | Tác động tiêu cực |
| :--- | :--- | :--- |
| **1. Số liệu tĩnh sai lệch & thổi phồng** | `HeroSection.tsx` gán cứng `2.330+ trang`, `1.350+ bài toán`, `4.95 / 5.0 ★`, `1.620+ học sinh đội tuyển` và slogan `CHUẨN CHẾ BẢN SPRINGER & MIT PRESS`. | • **Không trung thực với dữ liệu thực:** Tổng số liệu thực tế của 8 chuyên khảo hiện hành là **2.676 trang** và **1.545 bài toán** (và trung bình đánh giá là **4.94** từ `1.480` lượt, không phải `4.95` hay `1.620+`).<br>• Dùng dấu `+` và khẩu hiệu so sánh với NXB quốc tế làm mất đi sự điềm tĩnh, chuẩn xác của một nhà xuất bản học thuật. |
| **2. Trùng lặp nặng nề giữa Hero, Bento và `/lo-trinh`** | Trang `/` xếp chồng: Hero (đã có hộp `VIP BUNDLE`) → `LearningPathsBento` (~700px với 9 module lồng trong 3 box lớn + 2 progress bar) → `DocumentCatalog`. | • Người dùng vào trang Chuyên khảo nhưng phải cuộn qua **gần 2 màn hình** mới thấy danh mục sách.<br>• Lặp lại nguyên khối `LearningPathsBento` đã có riêng tại route `/lo-trinh`. |
| **3. Bộ lọc rối cho danh mục chỉ có 8 sách** | `CatalogFilterBar` + `DocumentCatalog` có ~15 điều khiển nhỏ (6 tab chuyên đề, ô tìm kiếm, 4 nút trạng thái sở hữu kể cả khi chưa đăng nhập, cấp độ, thanh trượt độ khó, đặt lại, sắp xếp, đổi góc nhìn). | • Quá tải nhận thức so với quy mô 8 ấn phẩm.<br>• Khách chưa đăng nhập vẫn thấy nút lọc `Đã mua`, `Đang đọc` gây khó hiểu. |
| **4. Thẻ sách quá nhiều tầng chữ nhỏ** | Mỗi `CatalogGridCard` chứa **9 lớp thông tin** (kicker 2 vế + sách 3D + thanh gợi ý đọc thử & sao + dòng metadata + tiêu đề + mô tả + dòng định lý + nhãn giá + 2 nút). | • Tổng cộng hơn **70 dòng chữ nhỏ** chen chúc trong vùng lưới 8 thẻ, làm mắt khó quét nhanh tiêu đề, giá và hành động chính. |

---

## 2. Đánh giá Chi tiết Từng Phần trong Trang Chuyên khảo

### Phần 1: `HeroSection.tsx` (Khối Mở đầu)
- **Đang có:**
  - Cột trái (7 cột): Kicker 2 vế (`CHUẨN CHẾ BẢN SPRINGER & MIT PRESS`), Tiêu đề `h1`, Đoạn mô tả 4 dòng, **Hộp `VIP BUNDLE`** (nền trắng, viền khung, chữ *"Bạn đã sở hữu 0/4 chuyên đề..."*, giá gạch ngang + giá giảm), và hàng 3 nút CTA.
  - Cột phải (5 cột): Ảnh nền tối, header 2 dòng, 3 sách 3D xếp lớp chồng chéo, caption đáy + nút `Xem mục lục`.
  - Dải dưới: 4 cột KPI cứng (`2.330+ trang`, `1.350+ bài toán`, `4.95 / 5.0 ★`, `100% PDF Vector`).
- **Điểm bất hợp lý:**
  1. **Không trung thực:** Toàn bộ dải KPI bị hardcode sai với dữ liệu thật trong `data/documents.ts`.
  2. **Quá nhiều điểm nhấn:** Hộp `VIP BUNDLE` ngay giữa Hero vừa chiếm chỗ, vừa lặp y hệt thông điệp lộ trình ở Section ngay bên dưới, lại hiển thị câu *"Bạn đã sở hữu 0/4"* vô nghĩa với khách chưa đăng nhập.
- **Hướng cải tiến:**
  - Bỏ hộp `VIP BUNDLE` khỏi Hero; thay kicker bằng nhãn điềm tĩnh `EULERIA PRESS · CHUYÊN KHẢO TOÁN OLYMPIC`.
  - Giữ tối đa **2 hành động rõ ràng** (`Khám phá Chuyên khảo` + `Đọc thử 5 trang`).
  - **Dải KPI 4 cột tính động 100% từ `documents` & `seriesList` (trung thực, không dùng `+` thổi phồng):**
    - `{documents.length} chuyên khảo` (Danh mục VMO & IMO chọn lọc)
    - `{totalPages.toLocaleString('vi-VN')} trang` (Biên soạn chuẩn PDF Vector sắc nét)
    - `{totalProblems.toLocaleString('vi-VN')} bài toán` (Kèm lời giải và bình luận phương pháp)
    - `{seriesList.length} lộ trình` (Hệ thống hóa theo chuyên đề trọng tâm)

### Phần 2: Khu vực Lộ trình trên Trang chủ (`LearningPathsBento` → Chuyển thành `LearningPathsStrip`)
- **Đang có:** Khối Bento 8/4 cao ~700px chứa 3 box lớn, 9 nút module con chi tiết, 2 thanh tiến độ, giá gạch ngang và nút mua lộ trình.
- **Điểm bất hợp lý:** Đã có trang chuyên biệt `/lo-trinh` (gồm cả `LearningPathsBento` + bảng đối chiếu `LearningPathComparison`), nên việc bê nguyên khối đồ sộ này đặt lên trang chủ `/` làm trang bị nặng nề, rối mắt và trùng lặp.
- **Hướng cải tiến:**
  - Thay `LearningPathsBento` trên trang chủ `/` bằng **`LearningPathsStrip`** — dải tóm tắt 3 cột ngang gọn gàng (~260px): mỗi thẻ chỉ nêu tên lĩnh vực, tiêu đề lộ trình, tổng số chuyên đề/trang thực tế, mức ưu đãi combo và liên kết `Xem chi tiết lộ trình →` dẫn sang `/lo-trinh`.
  - Giữ nguyên `LearningPathsBento` đầy đủ trên trang `/lo-trinh`.

### Phần 3: `DocumentCatalog.tsx` (`CatalogFilterBar`, `CatalogGridCard`, `CatalogTableView`)
- **Đang có:**
  - `CatalogFilterBar`: 2 tầng lọc dày đặc (~15 control) kể cả thanh kéo độ khó và bộ lọc `Đã mua / Đang đọc` hiện cả khi khách chưa đăng nhập.
  - `CatalogGridCard`: 9 lớp thông tin dày đặc, có nhãn `BÁN CHẠY NHẤT TUẦN` và dòng `Xem trước 5 trang & Mục lục` lặp lại trên mọi card.
  - `CatalogTableView`: Cột `Đánh giá` đang hiển thị nhầm `doc.downloadsCount` thay vì `doc.reviewsCount`.
- **Hướng cải tiến:**
  - **`CatalogFilterBar`:** Tinh gọn còn 1–2 dòng thoáng: Tabs chuyên đề + Ô tìm kiếm tức thì + Chọn `Cấp độ`. Chỉ hiển thị nhóm lọc `Trạng thái` (`Chưa sở hữu / Đã mua / Đang đọc`) **khi người dùng đã đăng nhập**; nút `Đặt lại` chỉ xuất hiện khi có bộ lọc đang kích hoạt.
  - **`CatalogGridCard`:** Rút gọn xuống **4 lớp thông tin rõ ràng** (Sân khấu sách 3D với mã `EUL-* · Cấp độ` sạch sẽ → 1 dòng metadata phẳng `Chuyên đề · Số trang · Bài toán` → Tiêu đề + mô tả ngắn 2 dòng → Giá + nút `Đọc thử` / `Mua ngay`), bỏ bớt nhãn `BÁN CHẠY NHẤT TUẦN`, dòng `Định lý:` thừa và thanh gợi ý lặp lại trong khung ảnh.
  - **`CatalogTableView`:** Sửa đúng cột `Đánh giá` hiển thị `★ {doc.rating.toFixed(1)} ({doc.reviewsCount})` khớp với dữ liệu thật.

---

## 3. Tóm tắt Kết quả Kỳ vọng Sau Tái cấu trúc Trang `/`

- **Chiều cao trang chủ giảm ~35–40%**, người dùng tiếp cận danh mục chuyên khảo nhanh và mạch lạc hơn.
- **100% số liệu hiển thị trên Hero, Lộ trình và Thẻ sách được tính trực tiếp từ dữ liệu thật**, loại bỏ hoàn toàn số liệu cứng lỗi thời (`2.330+`, `1.350+`, `4.95/5.0`, `1.620+`).
- **Tách bạch vai trò trang:** `/` tập trung vào **khám phá & chọn mua chuyên khảo**, còn `/lo-trinh` đảm nhận **phân tích & đối chiếu chuyên sâu các lộ trình**.

---

## 4. Đề xuất Lộ trình Giải quyết Vấn đề (Actionable Roadmap)

Để khắc phục triệt để các vấn đề về độ trung thực số liệu, độ dài trang và sự rối mắt theo thứ tự ưu tiên từ rủi ro cao nhất đến tối ưu dài hạn, lộ trình thực hiện được chia làm **4 giai đoạn**:

| Giai đoạn | Mức ưu tiên | Mục tiêu cốt lõi | Phạm vi file ảnh hưởng | Trạng thái |
| :--- | :---: | :--- | :--- | :---: |
| **Giai đoạn 1** | **P0** | Sửa toàn bộ số liệu sai lệch/thổi phồng và giải phóng Hero | `HeroSection.tsx`, `CatalogTableView.tsx` | Đã triển khai |
| **Giai đoạn 2** | **P1** | Chống trùng lặp `/` vs `/lo-trinh` bằng dải tóm tắt gọn | `LearningPathsStrip.tsx`, `StorefrontHomePage.tsx` | Đã triển khai |
| **Giai đoạn 3** | **P1** | Tinh gọn bộ lọc và thẻ sách từ 9 lớp xuống 4 lớp | `CatalogFilterBar.tsx`, `CatalogGridCard.tsx`, `DocumentCatalog.tsx` | Đã triển khai |
| **Giai đoạn 4** | **P2** | Chuyển đánh giá/lượt tải của từng sách sang dữ liệu thực | `firestore.rules`, `lib/firebase.ts`, `StoreProvider`, `ProductPreviewModal`, `ReviewSubmissionForm` | Đã triển khai |

### Giai đoạn 1 (P0) — Trung thực hóa Số liệu & Giải phóng Khối Mở đầu (`HeroSection`)
- **Hành động:**
  1. Gỡ bỏ toàn bộ chuỗi số liệu cứng mang tính quảng cáo thổi phồng (`2.330+ trang`, `1.350+ bài toán`, `4.95 / 5.0 ★`, `1.620+ học sinh`, `CHUẨN CHẾ BẢN SPRINGER & MIT PRESS`).
  2. Tính động 4 chỉ số tổng hợp trực tiếp từ `documents` và `seriesList` (`8 chuyên khảo`, `2.676 trang`, `1.545 bài toán`, `3 lộ trình`).
  3. Loại bỏ hộp `VIP BUNDLE` trên Hero để giữ tối đa 2 nút hành động chính (`Khám phá chuyên khảo` và `Đọc thử`) cùng 1 liên kết phụ sang `/lo-trinh`.
  4. Sửa cột `Đánh giá` trong `CatalogTableView.tsx` để hiển thị `doc.reviewsCount` thay vì `doc.downloadsCount`.
- **Tiêu chí nghiệm thu:** Không còn con số `+` hardcode sai thực tế trong `components/`; mọi chỉ số tổng khớp chính xác tuyệt đối với `data/documents.ts`.

### Giai đoạn 2 (P1) — Tách bạch Vai trò Trang chủ (`/`) và Trang Lộ trình (`/lo-trinh`)
- **Hành động:**
  1. Tạo `components/paths/LearningPathsStrip.tsx` gồm 3 thẻ tóm tắt ngang bằng nhau (lĩnh vực, tiêu đề, số chuyên đề/trang/bài toán thực tế, mức ưu đãi, nút `Chọn trọn bộ`) thay cho `LearningPathsBento` (~700px) trên trang `/`.
  2. Đặt liên kết điều hướng rõ ràng từ dải tóm tắt sang `/lo-trinh`, nơi giữ trọn vẹn `LearningPathsBento` 9 module và bảng đối chiếu `LearningPathComparison`.
- **Tiêu chí nghiệm thu:** Trang `/` giảm mạnh chiều cao trước danh mục sách và không lặp nguyên khối Bento với `/lo-trinh`.

### Giai đoạn 3 (P1) — Tinh gọn Bộ lọc & Thẻ Sản phẩm (`DocumentCatalog`)
- **Hành động:**
  1. Gọn hóa `CatalogFilterBar.tsx`: giữ 1 hàng điều khiển cho khách chưa đăng nhập (Tabs chuyên đề + Tìm kiếm + Cấp độ); ẩn nút `Đặt lại` khi chưa lọc; chỉ hiển thị nhóm lọc `Thư viện` (`Chưa sở hữu / Đã mua / Đang đọc`) khi người dùng đã đăng nhập.
  2. Chuẩn hóa `CatalogGridCard.tsx` về đúng **4 lớp thông tin** (Sân khấu sách 3D sạch với mã & cấp độ → 1 dòng metadata phẳng `Chuyên đề · Số trang · Bài toán` → Tiêu đề & mô tả ngắn → Giá & 2 nút hành động), bỏ nhãn `BÁN CHẠY NHẤT TUẦN` và dòng `Định lý:` thừa ở chế độ lưới.
- **Tiêu chí nghiệm thu:** Từng thẻ sách thoáng, đồng đều chiều cao, tuân thủ kỷ luật Zero-Pill và không lộ trạng thái cá nhân cho Guest.

### Giai đoạn 4 (P2 — Đã triển khai) — Đồng bộ Đánh giá Thực tế từ Độc giả
- **Hành động:**
  1. Thay các trường `rating`, `reviewsCount`, `downloadsCount` tĩnh trong `data/documents.ts` bằng dữ liệu tổng hợp trực tiếp từ Firestore (`/reviews/{reviewId}`), kết hợp luật bảo mật `firestore.rules` chỉ cho phép tài khoản đã xác minh sở hữu ấn phẩm (`users/{uid}/library/{docId}`) gửi hoặc cập nhật đánh giá.
  2. Hiển thị rõ số lượt đánh giá thật hoặc trạng thái trống trung thực khi ấn phẩm chưa có đánh giá thực tế từ cộng đồng.
- **Tiêu chí nghiệm thu:** Mọi phản hồi và điểm đánh giá trên trang Chuyên khảo và Modal Chi tiết đều có nguồn gốc dữ liệu thực tế từ tài khoản đã xác thực sở hữu.

