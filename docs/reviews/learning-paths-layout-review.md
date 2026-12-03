# Đánh giá Bố cục Trang Lộ trình Học thuật (`/lo-trinh`) & Từng Thành phần — Euleria Press

**Ngày đánh giá:** 03/12/2026  
**Phạm vi:** Route `app/lo-trinh/page.tsx` → `components/pages/LearningPathsPage.tsx` và 2 phân khu cấu thành (`LearningPathsBento.tsx`, `LearningPathComparison.tsx`) cùng dữ liệu hiển thị từ `VISIBLE_LEARNING_PATH_SERIES` (`data/documents.ts`).

---

## 1. Đánh giá Tổng quan Bố cục Trang Lộ trình Học thuật (`/lo-trinh`)

Khác với Trang chủ `/` (đã được tinh gọn bằng dải tóm tắt `LearningPathsStrip`), trang chuyên biệt `/lo-trinh` hiện đóng vai trò là nơi học sinh, giáo viên xem chi tiết 3 lộ trình học thuật (`Bộ Số học Olympic Toàn diện` — 4 cuốn/1.316 trang, `Lộ trình Giải tích Dãy số & Đại số Hiện đại` — 2 cuốn/644 trang, `Lộ trình Tổ hợp Cực trị & Hình học Xạ ảnh IMO` — 2 cuốn/716 trang).

Tuy nhiên, bố cục hiện tại của `/lo-trinh` đang mắc **5 vấn đề lớn** khiến giao diện bị **rối mắt, trùng lặp thông tin, thiếu đồng nhất thị giác và khó nắm bắt mạch học tập**:

| Vấn đề | Thực trạng hiện tại | Tác động tiêu cực |
| :--- | :--- | :--- |
| **1. Bố cục Bento 8/4 bất đối xứng tạo 2 chuẩn giao diện trái ngược** | Cột trái (`lg:col-span-8`) dùng card to 5 tầng với lưới 2×2 module lớn và nút màu cam (`#D97706`), trong khi cột phải (`lg:col-span-4`) ép 2 lộ trình kia vào danh sách hẹp mini và dùng nút màu xanh (`#4F46E5`). | • Người dùng phải giải mã **2 kiểu thẻ, 2 cấu trúc module và 2 màu nút CTA** trong cùng một khung nhìn.<br>• Cột phải quá hẹp nên tên chuyên khảo bị cắt cụt (`truncate`), làm 2 lộ trình Giải tích và Tổ hợp–Hình học bị cảm giác như "phụ lục hạng hai". |
| **2. Trùng lặp trạng thái & số liệu dày đặc trên cùng 1 trang** | • Trong `LearningPathsBento`, tiến độ `0/4 (0%)` lặp lại **3 lần** trong cùng 1 box trái + 4 nhãn `Chưa sở hữu` trên từng module.<br>• Section 02 (`LearningPathComparison`) ở ngay dưới lại lặp ~80% nội dung đã có ở Section 01 (tên lộ trình, trọng tâm, tiến độ, tiền tiết kiệm, giá còn lại, nút Hoàn thiện). | • Mắt bị quá tải bởi hàng chục con số, nhãn trạng thái và khung viền chồng lớp.<br>• Bảng 8 cột ở cuối trang gần như không bổ sung quyết định mới mà chỉ lặp lại nút bán hàng. |
| **3. Ép hiển thị trạng thái "0/4 (0%)" và thanh tiến độ cho Guest** | `LearningPathsPage.tsx` chưa phân biệt trạng thái đăng nhập (`isAuthenticated`). Khách chưa đăng nhập vào `/lo-trinh` vẫn thấy đầy màn hình: `Đã sở hữu 0/4 (0%)`, `Tiến độ bộ sưu tập: 0%`, 4 biểu tượng khóa `Chưa sở hữu` và bảng "khấu trừ Thư viện cá nhân". | • Tạo cảm giác trống rỗng, thúc ép mua hàng (`gamified upsell`) hơn là một lộ trình học thuật điềm tĩnh.<br>• Thanh progress bar `0%` chiếm diện tích nhưng vô nghĩa với người mới ghé thăm. |
| **4. Mất mạch sư phạm tuần tự (`Module 1 → 2 → 3 → 4`)** | Giao diện hiện nhấn mạnh vào "đã mua / chưa mua / tiết kiệm tiền" thay vì làm rõ: *học theo thứ tự nào, từ trình độ nào đến trình độ nào, và mỗi module giải quyết khâu nào trong kỳ thi VMO/IMO*. | • Độc giả khó nắm bắt nhanh: "Nên chọn lộ trình nào trước nếu đang ôn VMO?" hay "Giáo viên cần tài liệu dạy đội tuyển nên đọc cuốn nào?". |
| **5. Bất nhất tương tác & thiếu phân cấp đầu trang** | • Click vào module ở Lộ trình 1 mở tab `'details'`, nhưng click module ở Lộ trình 2 & 3 lại mở tab `'preview'`.<br>• Trang vào thẳng `01. LỘ TRÌNH HỌC THUẬT...` không có phần tóm tắt phạm vi hay thanh nhảy nhanh giữa 3 lộ trình. | • Trải nghiệm đọc thử thiếu nhất quán.<br>• Trên màn hình nhỏ/mobile, người dùng phải cuộn dài qua khối Số học (4 thẻ dọc) mới thấy 2 lộ trình còn lại và bảng đối chiếu ngang phải kéo ngang 8 cột. |

---

## 2. Đánh giá Chi tiết Từng Phần trong Trang Lộ trình Học thuật

### Phần 0 (Đang thiếu): Đầu trang Định hướng & Bộ chọn Lộ trình (`Page Header & Quick Nav`)
- **Hiện trạng:** `LearningPathsPage.tsx` chỉ render thẳng `LearningPathsBento` và `LearningPathComparison`, không có dải đầu trang giới thiệu phạm vi hay neo điều hướng.
- **Hướng cải tiến:**
  - Bổ sung **Header trang tinh gọn** ở đầu `/lo-trinh`:
    - Kicker điềm tĩnh: `EULERIA PRESS · CHƯƠNG TRÌNH ĐÀO TẠO THEO CHUYÊN ĐỀ`.
    - Tiêu đề `h1` rõ ràng: **Lộ trình Học thuật Toán Olympic (VMO → IMO)**.
    - Mô tả 1–2 dòng giải thích lợi ích học theo hệ thống khép kín và chính sách ưu đãi combo (`-25%` đến `-30%`).
    - Thanh **3 nút neo chuyển nhanh (Jump Tabs / Anchor Links)** tới từng lộ trình (`01. Số học (4 cuốn)` · `02. Đại số & Dãy số (2 cuốn)` · `03. Tổ hợp & Hình học (2 cuốn)`), giúp người dùng nắm ngay toàn trang chỉ gồm **3 lộ trình rõ ràng** ngay từ màn hình đầu tiên.
    - Chỉ khi `isAuthenticated === false`, đặt 1 dòng gợi ý nhẹ nhàng (inline link): *"Đăng nhập Google để đồng bộ các chuyên khảo đã sở hữu và tự động khấu trừ học phí lộ trình."*

---

### Phần 1: `LearningPathsBento.tsx` (Khối 3 Lộ trình & 8 Module Chuyên khảo)
- **Đang có:**
  - Header section dài + mô tả phải nhắc `25% - 30%`.
  - Lưới Bento 12 cột (`8 + 4`):
    - **Box trái (8 cột):** Kicker 2 vế + câu `Đã sở hữu 0/4 (0%)` → Title + description → Hộp xám `Progress Banner` lặp lại câu *"Bạn đã sở hữu 0/4..."* + chữ *"Tiến độ bộ sưu tập: 0%"* + thanh progress gradient → Lưới 2×2 chứa 4 thẻ Module (mỗi thẻ có 6 điểm dữ liệu + icon khóa `Chưa sở hữu`) → Footer giá gạch ngang, giá giảm, tiền tiết kiệm + nút cam `Hoàn thiện 4 chuyên đề (-30%)`.
    - **Box phải (4 cột):** 2 card xếp chồng, mỗi card chứa kicker 2 vế, tiêu đề, mô tả, progress bar mảnh, 2 hàng module mini bị `truncate` tên sách + nút `Đọc thử`, và footer dùng nút xanh Indigo `Mua trọn lộ trình`.
- **Điểm bất hợp lý cốt lõi:**
  1. **Không gian bị bóp nghẹt ở cột phải và phình to ở cột trái:** Hai lộ trình Đại số–Dãy số và Tổ hợp–Hình học vốn có giá trị học thuật ngang hàng với Số học, nhưng bị thu nhỏ thành danh sách mini khó đọc.
  2. **Nhiễu thị giác do lặp tiến độ 3 lần & gắn nhãn khóa trên mọi sách:** Với người chưa sở hữu cuốn nào, 4 chiếc khóa `Chưa sở hữu` màu vàng và 3 dòng `0/4 (0%)` tạo ra rất nhiều tiếng ồn thị giác không cần thiết.
  3. **Thiếu thống nhất hành động & màu sắc CTA:** Cùng một hành động là "chọn mua trọn lộ trình", bên trái dùng nút cam (`onSelectDocument(doc, 'details')`), bên phải dùng nút xanh (`onSelectDocument(doc, 'preview')`).
- **Hướng cải tiến (Chuyển sang Cấu trúc 3 Dải Lộ trình Đồng chuẩn — Unified Roadmap Bands):**
  - **Thay lưới Bento 8/4 bằng 3 khối Lộ trình xếp dọc đồng nhất thiết kế** (mỗi khối có cùng ngữ pháp thị giác, khoảng thở rộng rãi và thanh lịch):
    1. **Thanh tiêu đề Lộ trình (1 hàng thoáng):**
       - Trái: Nhãn chuyên đề + Mục tiêu (`LỘ TRÌNH 01 · SỐ HỌC · VMO → IMO`) + Tiêu đề `h2` + Mô tả 2 dòng súc tích.
       - Phải (1 khối tóm tắt duy nhất, không lặp): Tổng dung lượng thực (`4 chuyên khảo · 1.316 trang · 745 bài toán`). **Chỉ hiển thị thanh tiến độ khi `isAuthenticated` và người dùng đã sở hữu ít nhất 1 cuốn (`ownedCount > 0`)**; ngược lại chỉ hiển thị gọn mức ưu đãi combo `-30%`.
    2. **Dải các Bước học Tuần tự (`Bước 01 → 02 → ...`):**
       - Dùng lưới đều nhau (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` cho bộ 4 cuốn; `grid-cols-1 sm:grid-cols-2` cho bộ 2 cuốn — thẻ rộng rãi, không cắt cụt tên sách).
       - **Chuẩn hóa mỗi thẻ Module về đúng 4 lớp tối giản (Zero-Pill):**
         1. Dòng trên: `Bước 01 · EUL-NT101` (trái) và chỉ hiện nhãn xanh `✓ Đã sở hữu` nếu user thật sự có sách (không gắn icon khóa `Chưa sở hữu` trên sách chưa mua).
         2. Tên chuyên khảo (`font-serif-academic`, tối đa 2 dòng trọn vẹn).
         3. 1 dòng thông số phẳng: `284 trang · 165 bài · Cấp độ VMO` (hoặc 1–2 định lý tiêu biểu nếu cần).
         4. Giá lẻ (`185.000đ`) + hành động đồng nhất `Đọc thử 5 trang` (hoặc `Mở trong thư viện` nếu đã sở hữu).
    3. **Chân Lộ trình (1 dòng hành động duy nhất):**
       - Trái: Thông tin giá minh bạch — hiển thị tổng giá lẻ gạch ngang (`835.000đ`) → Giá trọn bộ sau ưu đãi (`584.500đ`) + số tiền tiết kiệm (`Tiết kiệm 250.500đ`). Nếu đã sở hữu một phần, hiển thị rõ *"Khấu trừ các cuốn đã có — chỉ còn N chuyên đề"*.
       - Phải: **1 nút CTA thống nhất màu cam hổ phách (`#D97706`)** trên cả 3 lộ trình (`Chọn trọn lộ trình (-30%)` hoặc `Hoàn thiện N cuốn còn lại`), giúp nhất quán tuyệt đối ngôn ngữ màu thương mại của toàn app.

---

### Phần 2: `LearningPathComparison.tsx` (Khối Đối chiếu Cuối trang)
- **Đang có:**
  - Bảng HTML 8 cột (`Lộ trình Chuyên khảo`, `Trọng tâm`, `Tổng dung lượng`, `Bài toán`, `Tiến độ của bạn`, `Tiết kiệm`, `Chi phí còn lại`, `Hành động`) lặp lại toàn bộ số liệu và nút `Hoàn thiện` của Phần 1.
- **Điểm bất hợp lý:**
  - **Dư thừa chức năng:** Sau khi Phần 1 đã đồng chuẩn hóa 3 lộ trình với đầy đủ tổng số trang, bài toán, giá và nút mua, bảng 8 cột này trở thành bản sao kém trực quan hơn (vì phải cuộn ngang trên màn hình nhỏ).
  - **Không trả lời được câu hỏi "Tôi nên chọn lộ trình nào?":** Bảng chỉ liệt kê số trang và tiền, không phân tích đối tượng phù hợp hay thứ tự ôn tập.
- **Hướng cải tiến:**
  - **Thu gọn & nâng cấp thành Khối "Định hướng Chọn Lộ trình Phù hợp"** gồm 3 cột thẻ đối chiếu nhẹ nhàng (hoặc bảng 4 cột sạch không cần cuộn ngang trên desktop):
    - **Đối tượng & Mục tiêu thi đấu** (ví dụ: *Nền tảng VMO vững chắc*, *Bứt phá điểm IMO Shortlist*, *Hoàn thiện kỹ năng Tổ hợp & Hình học phẳng*).
    - **Trọng tâm phương pháp** (2–3 kỹ thuật lõi thay vì lặp con số tiền/trang).
    - **Liên kết 1 chạm** cuộn mượt lên đúng lộ trình ở Phần 1 (`Xem các chuyên đề →`) thay vì lặp lại nút thanh toán.

---

## 3. Tóm tắt Kết quả Kỳ vọng Sau Cải tiến `/lo-trinh`

1. **Giảm >50% nhiễu chữ và trạng thái lặp:** Xóa bỏ tình trạng lặp `0/4 (0%)` 3 lần liên tiếp, xóa bỏ các ổ khóa `Chưa sở hữu` dày đặc với khách vãng lai và bỏ bảng lặp 8 cột dư thừa ở cuối trang.
2. **Thị giác đồng nhất & mượt mà:** Cả 3 lộ trình dùng chung 1 cấu trúc phân cấp rõ ràng (`Tiêu đề lộ trình → Các bước học Bước 01..0N → Giá & 1 nút CTA cam`), tên sách không bị cắt cụt, tương tác `Đọc thử` đồng bộ trên toàn trang.
3. **Thông minh theo ngữ cảnh người dùng:** Khách chưa đăng nhập thấy lộ trình học thuật sạch sẽ, dễ hiểu mục tiêu VMO/IMO; người dùng đã đăng nhập và có sách trong thư viện mới thấy tiến độ sở hữu và mức khấu trừ cá nhân hóa.

---

## 4. Đề xuất Lộ trình Triển khai (Actionable Roadmap)

| Giai đoạn | Mức ưu tiên | Mục tiêu cốt lõi | Phạm vi file ảnh hưởng | Trạng thái |
| :--- | :---: | :--- | :--- | :---: |
| **Giai đoạn 1** | **P0** | Bổ sung Header định hướng + Neo chọn nhanh 3 lộ trình & phân tách ngữ cảnh Guest vs Auth | `LearningPathsPage.tsx`, `LearningPathsHeader.tsx`, `LearningPathsBento.tsx`, `LearningPathComparison.tsx` | Đã triển khai |
| **Giai đoạn 2** | **P1** | Thay thế Bento 8/4 bất đối xứng bằng cấu trúc Dải Lộ trình Đồng chuẩn (`Unified Roadmap Bands`) 4 lớp tối giản | `LearningPathsBento.tsx`, `LearningPathModuleCard.tsx` | Đã triển khai |
| **Giai đoạn 3** | **P1** | Chuyển hóa bảng lặp 8 cột thành khối Gợi ý Chọn Lộ trình Theo Mục tiêu gọn sạch, responsive | `LearningPathComparison.tsx`, `LearningPathsPage.tsx` | Đã triển khai |

### Giai đoạn 1 (P0 — Đã triển khai) — Header Định hướng & Ngữ cảnh Khách / Độc giả
- **Hành động:**
  1. Tạo `LearningPathsHeader.tsx` ở đầu `/lo-trinh` hiển thị tổng quan thực (`3 lộ trình · 8 chuyên khảo · 2.676 trang · 1.545 bài toán`) và 3 nút neo cuộn mượt tới từng lộ trình.
  2. Truyền `isAuthenticated` từ `useStore()` xuống `LearningPathsPage.tsx`: ẩn các thanh tiến độ `0%`, câu nhắc *"Bạn đã sở hữu 0/4"* và bảng khấu trừ cá nhân khi người dùng chưa đăng nhập hoặc chưa sở hữu cuốn nào trong lộ trình.
- **Tiêu chí nghiệm thu:** Khách lần đầu vào `/lo-trinh` không bị rối bởi các thanh `0%` và nắm được ngay toàn trang có 3 lộ trình gì trong 3 giây đầu.

### Giai đoạn 2 (P1 — Đã triển khai) — Chuẩn hóa 3 Khối Lộ trình Đồng nhất (Loại bỏ Bento 8/4)
- **Hành động:**
  1. Tái cấu trúc `LearningPathsBento.tsx` thành 3 khối xếp dọc cùng chuẩn thiết kế (bỏ lưới 8/4 lệch tỷ lệ và bỏ hộp `Progress Banner` lặp chữ).
  2. Tách thẻ module con (`LearningPathModuleCard.tsx`) gọn còn 4 lớp thông tin (`Bước 0x · Mã`, `Tiêu đề 2 dòng không cắt chữ`, `Trang · Bài toán · Cấp độ`, `Giá & nút Đọc thử`), đồng nhất màu CTA trọn bộ (`#D97706`) và hành vi click mở tab `'preview'` trên cả 3 lộ trình.
- **Tiêu chí nghiệm thu:** Cả 3 lộ trình có cùng ngôn ngữ thiết kế, không cắt cụt tên sách trên desktop/tablet, giảm tối thiểu 40% mật độ nhãn thừa.

### Giai đoạn 3 (P1 — Đã triển khai) — Tinh gọn Khối Đối chiếu Cuối trang
- **Hành động:**
  1. Tái thiết kế `LearningPathComparison.tsx` từ bảng 8 cột lặp dữ liệu thành khối 3 thẻ định hướng mục tiêu (`Ai nên học`, `Thứ tự khuyên dùng`, `Trọng tâm định lý` + nút cuộn lên lộ trình tương ứng).
- **Tiêu chí nghiệm thu:** Không còn bảng cuộn ngang chật chội trên mobile và không lặp lại nút bán hàng hay con số đã có ở Phần 1.
