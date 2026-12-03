# Đánh giá Kiến trúc Header & Logic Hiển thị theo Trạng thái Người dùng — Euleria Press

**Ngày đánh giá:** 03/12/2026  
**Phạm vi:** `components/Navbar.tsx`, `components/layout/StorefrontShell.tsx`, `components/providers/StoreProvider.tsx`  
**Tham chiếu chuẩn:** `docs/design/ui-ux/design-principles-and-checklist.md`, `AGENTS.md`

---

## 1. Tóm tắt Nhận định (Executive Summary)

Header hiện tại (`components/Navbar.tsx`, 195 dòng) đạt chuẩn về token màu sắc (*Warm Paper / Obsidian Scholar*), độ cao cố định (`h-16`) và điều hướng `<Link>` chuẩn Next.js App Router, **nhưng đang gặp vấn đề nghiêm trọng về Kiến trúc Thông tin (Information Architecture) và Logic Trạng thái Người dùng**:

1. **Không phân biệt Khách vãng lai (Guest) và Thành viên Đã đăng nhập (Authenticated User):** Toàn bộ hệ thống chưa có lớp xác thực/phiên người dùng (`Auth State`), nên mọi người truy cập đều bị mặc định coi như đã sở hữu sẵn `3` cuốn sách trong `INITIAL_LIBRARY` và có sẵn `1` cuốn trong giỏ hàng (`doc-nt-03` — `205.000 ₫`).
2. **Nhồi nhét lẫn lộn giữa Cửa hàng công khai và Không gian cá nhân:** Thanh điều hướng hiển thị đồng thời cửa hàng, lộ trình, thư viện cá nhân, bảng điều khiển thống kê, nút tìm kiếm `⌘K`, nút đổi theme và nút giỏ hàng kèm giá tiền — tạo cảm giác rối rắm, nhiều con số đếm cạnh tranh sự chú ý và sai mô hình tư duy (mental model) của một nhà xuất bản học thuật.

---

## 2. Kiểm kê Toàn bộ Các Item Đang Hiển thị trên Header

Hiện tại `<header>` chia làm **3 vùng trên Desktop (`lg: ≥ 1024px`)** và bổ sung thêm **thanh điều hướng phụ tầng 2 trên Mobile (`< 1024px`)**:

| Vị trí | Thành phần (Item) | Loại phần tử | Hành vi / Dữ liệu gắn kèm | Hiển thị theo thiết bị |
| :--- | :--- | :--- | :--- | :--- |
| **Zone 1 (Trái)** | `Euleria Press` | `<Link href="/">` | Quay về trang chủ | Mọi màn hình |
| **Zone 2 (Giữa — `<nav>`)** | `Khám phá Cửa hàng` | `<Link href="/">` | Active border Indigo | Desktop (`lg:flex`) |
| **Zone 2 (Giữa — `<nav>`)** | `Lộ trình Học thuật` | `<Link href="/lo-trinh">` | Active border Indigo | Desktop (`lg:flex`) |
| **Zone 2 (Giữa — `<nav>`)** | `Thư viện của tôi ({libraryCount})` | `<Link href="/thu-vien">` | Luôn hiện `(3)` theo dữ liệu khởi tạo | Desktop (`lg:flex`) |
| **Zone 2 (Giữa — `<nav>`)** | `Bảng điều khiển` | `<Link href="/bang-dieu-khien">` | Trỏ tới trang thống kê tiến độ đọc | Desktop (`lg:flex`) |
| **Zone 2 (Giữa — `<nav>`)** | `Tra cứu Định lý (⌘K)` | `<button>` | Mở `CommandModal` | Desktop (`lg:flex`) |
| **Zone 3 (Phải)** | Icon `Search` | `<button>` | Mở `CommandModal` | Chỉ `< 1024px` (`lg:hidden`) |
| **Zone 3 (Phải)** | Icon `Moon` / `Sun` | `<button>` | Đổi Light / Dark mode | Mọi màn hình |
| **Zone 3 (Phải)** | `Giỏ tài liệu ({cartCount}) \| {cartTotal}` | `<button>` | Mở `CartDrawerAndCheckout`, mặc định `(1) \| 205.000 ₫` | Mọi màn hình (`cartTotal` ẩn ở `< 640px`) |
| **Zone 3 (Phải)** | **Khu vực Tài khoản / Đăng nhập** | *(Không có)* | **Thiếu hoàn toàn** | Không tồn tại |
| **Tầng 2 (Mobile)** | `Cửa hàng` · `Lộ trình (30%)` · `Thư viện ({libraryCount})` · `Bảng điều khiển` | 4 `<Link>` | Thanh cuộn ngang dưới `h-16` | Chỉ `< 1024px` (`lg:hidden`) |

Tổng cộng ở chế độ Desktop, người dùng nhìn thấy **8 điểm bấm tương tác khác nhau cùng lúc** trên một thanh ngang, kèm **3 nhóm số/ký hiệu phụ** (`(3)`, `(⌘K)`, `(1) | 205.000 ₫`). Trên màn hình `< 1024px`, header cao lên thành **2 tầng** với tổng cộng **8 nút/link**.

---

## 3. Đánh giá Sự Cần thiết, Tính Hợp lý & Logic của Từng Item

| STT | Item hiện tại | Mức độ cần thiết | Hợp lý hiện tại? | Phân tích chi tiết & Vấn đề |
| :---: | :--- | :--- | :---: | :--- |
| **1** | **Logo `Euleria Press`** | **Bắt buộc** | **Hợp lý** | Neo thương hiệu rõ ràng, dùng serif chuẩn học thuật, không nhồi badge/icon thừa. |
| **2** | **`Khám phá Cửa hàng`** (`/`) | **Cần thiết** | **Chưa tối ưu** | Tên 4 chữ hơi dài trên thanh ngang nhiều item; thực chất chỉ cần **`Chuyên khảo`** hoặc **`Cửa hàng`** để gọn và đúng tinh thần nhà xuất bản. |
| **3** | **`Lộ trình Học thuật`** (`/lo-trinh`) | **Cần thiết** | **Bất nhất** | Trên desktop ghi `Lộ trình Học thuật`, nhưng xuống mobile lại tự động biến thành **`Lộ trình (30%)`**. Nhãn `(30%)` rất tối nghĩa (dễ hiểu nhầm là tiến độ học thay vì mức giảm tối đa combo), gây rối và phản cảm trên mobile. |
| **4** | **`Thư viện của tôi ({libraryCount})`** (`/thu-vien`) | **Chỉ cần khi Đã đăng nhập** | **Bất hợp lý** | • **Với khách chưa đăng nhập:** Vô lý khi hiển thị `Thư viện của tôi (3)` như thể khách đã mua 3 cuốn sách.<br>• **Về thị giác:** Luôn gắn số đếm `(3)` ngay giữa thanh điều hướng công khai làm phân tán sự chú ý khỏi khu vực khám phá & mua sách. |
| **5** | **`Bảng điều khiển`** (`/bang-dieu-khien`) | **Thấp (không nên đứng cấp 1)** | **Sai vị trí & Sai tên** | • **Sai đối tượng:** Khách vãng lai bấm vào sẽ thấy số liệu cá nhân giả lập (`3/9 ấn phẩm`, `Số trang đã đọc`).<br>• **Sai ngữ nghĩa nhãn:** Từ *"Bảng điều khiển"* dễ bị hiểu là trang quản trị hệ thống (Admin Dashboard) hoặc cài đặt tài khoản, trong khi nội dung bên trong là *Thống kê tiến độ học tập*.<br>• **Thừa cấp điều hướng:** Tiến độ đọc thuộc về ngữ cảnh **Thư viện cá nhân** hoặc menu thả xuống của **Tài khoản**, không nên chiếm 1 slot cố định trên Header chính. |
| **6** | **`Tra cứu Định lý (⌘K)`** (Desktop) / Icon `Search` (Mobile) | **Rất cần thiết** | **Sai cấu trúc** | • Trên desktop, đây là một **nút hành động mở modal (`<button>`)** nhưng lại đặt bên trong `<nav aria-label="Điều hướng chính">` ngang hàng với các `<Link>` chuyển trang.<br>• Khi thu nhỏ xuống `< 1024px`, nút này đột ngột biến mất khỏi `<nav>` và nhảy sang Zone 3 bên phải dưới dạng icon `Search`. Nên **thống nhất vị trí ở Zone 3** cho mọi kích thước màn hình. |
| **7** | **Nút `Theme Toggle` (`Moon`/`Sun`)** | **Tiện ích phụ** | **Hơi nặng khung** | Hữu ích cho việc đọc tài liệu ban đêm, nhưng việc bọc khung viền (`border`) đứng cạnh nút Search có viền và nút Cart màu nổi khiến góc phải bị chia mảnh. Có thể giữ dạng icon tối giản (ghost button) hoặc đưa vào menu Tài khoản. |
| **8** | **`Giỏ tài liệu ({cartCount}) \| {cartTotal}`** | **Cần thiết (E-commerce)** | **Quá cồng kềnh & Sai mặc định** | • **Sai trạng thái khởi tạo:** `StoreProvider.tsx` đang gán sẵn `doc-nt-03` vào `cart`, khiến người mới vào chưa bấm mua gì đã thấy `Giỏ tài liệu (1) \| 205.000 ₫` sáng rực.<br>• **Thừa thông tin trên Header:** Hiển thị cả chữ dài `Giỏ tài liệu` + số lượng + đường gạch dọc + `205.000 ₫` làm nút quá rộng ở màn hình `1024px–1200px`. Tổng tiền chỉ cần hiển thị bên trong Cart Drawer. |
| **9** | **Trạng thái Đăng nhập / Tài khoản** | **Bắt buộc để phân tách logic** | **Thiếu hoàn toàn** | Vì không có nút `Đăng nhập` (cho Guest) hay `Avatar / Menu Tài khoản` (cho Member), toàn bộ chức năng riêng tư bị phơi bày hết ra Header chung. |

---

## 4. Phân tích 5 Bất hợp lý Cốt lõi Gây Cảm giác "Rối rắm"

### 4.1. Trộn lẫn 3 lớp chức năng khác bản chất trên cùng một thanh ngang
Một header chuẩn mực chỉ nên phục vụ điều hướng cấp 1 và các tác vụ toàn cục thiết yếu. Header hiện tại đang gom chung:
- **Lớp Khám phá & Mua hàng (Storefront):** `Khám phá Cửa hàng`, `Lộ trình Học thuật`, `Giỏ tài liệu`.
- **Lớp Không gian Cá nhân (Member Workspace):** `Thư viện của tôi (3)`, `Bảng điều khiển`.
- **Lớp Công cụ (Utilities):** `Tra cứu Định lý (⌘K)`, `Đổi Theme`.

Hệ quả là người dùng nhìn vào thanh `<nav>` không phân biệt được đâu là **danh mục sản phẩm để mua**, đâu là **khu vực cá nhân sau khi mua**, và đâu là **công cụ tìm kiếm**.

### 4.2. Nghịch lý "Chưa đăng nhập nhưng đã có 3 sách & 1 món trong giỏ"
Do `StoreProvider` nạp trực tiếp `INITIAL_LIBRARY` (3 cuốn) và `cart` mặc định (1 cuốn) bất kể danh tính người dùng:
- Khách lần đầu ghé thăm thấy ngay `Thư viện của tôi (3)` và `Giỏ tài liệu (1) | 205.000 ₫`.
- Điều này phá vỡ niềm tin trải nghiệm (trông giống trạng thái đang dùng nhờ tài khoản người khác hoặc dữ liệu demo bị rò rỉ ra giao diện chính).

### 4.3. Ô nhiễm con số & Ký hiệu trong ngoặc trên Header
Trên một diện tích hẹp `h-16` (`64px`), Header đang có tới **3 cặp dấu ngoặc và số đếm** nằm rải rác:
- `Thư viện của tôi (3)`
- `Tra cứu Định lý (⌘K)`
- `Giỏ tài liệu (1) | 205.000 ₫`
- Và trên Mobile còn thêm `Lộ trình (30%)`!

Việc gắn ngoặc đơn và số liệu ở quá nhiều vị trí làm mất tinh thần **"Modern Academic Luxury"** (sạch sẽ, điềm tĩnh, tiết chế) được quy định trong `docs/design/ui-ux/design-principles-and-checklist.md`.

### 4.4. Sai ngữ nghĩa HTML & Responsive nhảy vị trí ở nút Tìm kiếm
- Ở Desktop, `Tra cứu Định lý (⌘K)` nằm trong `<nav aria-label="Điều hướng chính">` dù nó **không chuyển trang** mà mở một modal overlay (`CommandModal`).
- Ở Tablet/Mobile (`< 1024px`), nút này biến mất khỏi `<nav>` và chuyển sang Zone 3 bên phải. Việc đổi chỗ một chức năng cốt lõi theo breakpoint làm giảm khả năng ghi nhớ vị trí của người dùng.

### 4.5. Thanh Mobile Navigation 2 tầng chật chội & sai copy
Thanh phụ bên dưới Header trên mobile (`lg:hidden`) cố nhồi đủ 4 link bằng pill nền xanh đậm (`bg-indigo-600 text-white`), vừa chiếm thêm chiều cao màn hình nhỏ, vừa tự đổi tên thành `Lộ trình (30%)` (hardcode chuỗi `30%` trái với nguyên tắc không hiển thị số liệu dẫn xuất/gây hiểu nhầm).

---

## 5. Đề xuất Kiến trúc Header Mới (Tách bạch Rõ Guest vs. Đã đăng nhập)

Để Header gọn gàng, logic và phản ánh đúng trạng thái người dùng, cần tái cấu trúc theo nguyên tắc: **Tối đa 2–3 mục điều hướng công khai ở giữa; toàn bộ tác vụ cá nhân đi qua trạng thái Tài khoản; gom công cụ sang cụm phải thống nhất.**

### 5.1. Ma trận Hiển thị theo Trạng thái Người dùng

| Thành phần | Khách chưa đăng nhập (Guest) | Thành viên đã đăng nhập (Member) |
| :--- | :--- | :--- |
| **Zone 1 (Trái)** | `Euleria Press` | `Euleria Press` |
| **Zone 2 (`<nav>` — Điều hướng trang)** | • `Chuyên khảo` (`/`)<br>• `Lộ trình` (`/lo-trinh`) | • `Chuyên khảo` (`/`)<br>• `Lộ trình` (`/lo-trinh`)<br>• `Thư viện` (`/thu-vien`) *(tùy chọn, hoặc đặt trong Account Menu)* |
| **Zone 3 (Phải — Công cụ & Tài khoản)** | • Nút `Tra cứu` kèm hint `⌘K` *(thống nhất mọi màn hình)*<br>• Nút `Theme` *(icon ghost gọn)*<br>• Nút `Giỏ hàng` *(icon + badge số khi `> 0`, mặc định `0`)*<br>• Nút **`Đăng nhập`** *(hoặc `Tài khoản`)* | • Nút `Tra cứu` kèm hint `⌘K`<br>• Nút `Theme` *(icon ghost gọn)*<br>• Nút `Giỏ hàng` *(icon + badge số khi `> 0`)*<br>• **Avatar / Menu Tài khoản** (Dropdown) |
| **Bên trong Menu Tài khoản (Dropdown)** | *(Chưa mở được — bấm `Đăng nhập` để mở luồng Auth / Chế độ Demo)* | • Tên & Email độc giả<br>• `Thư viện của tôi ({libraryCount})` → `/thu-vien`<br>• `Tiến độ học tập` *(thay cho "Bảng điều khiển")* → `/bang-dieu-khien`<br>• `Đăng xuất` |

### 5.2. Mô phỏng Bố cục Trực quan Sau Cải tiến

**1. Trạng thái Chưa đăng nhập (Guest — Sạch, tập trung khám phá & mua hàng):**
```text
[ Euleria Press ]        Chuyên khảo    Lộ trình        [🔍 ⌘K]  [☾]  [🛍]  [ Đăng nhập ]
```
- **Giảm từ 8 item rối rắm xuống còn 2 link điều hướng + 1 cụm công cụ gọn gàng.**
- Không còn `Thư viện của tôi (3)`, không còn `Bảng điều khiển`, không còn `205.000 ₫` ép hiện sẵn trên thanh đầu trang.

**2. Trạng thái Đã đăng nhập (Member — Đầy đủ nhưng vẫn có trật tự):**
```text
[ Euleria Press ]        Chuyên khảo    Lộ trình    Thư viện        [🔍 ⌘K]  [☾]  [🛍 1]  [👤 Độc giả ▾]
                                                                                          ├─ Thư viện của tôi (3)
                                                                                          ├─ Tiến độ học tập
                                                                                          └─ Đăng xuất
```
- `Bảng điều khiển` được đổi tên chuẩn ngữ nghĩa thành **`Tiến độ học tập`** và đặt bên trong Menu Tài khoản (hoặc truy cập trực tiếp từ tab phụ bên trong trang `/thu-vien`), không chiếm chỗ trên Header chính.
- Người dùng vẫn có thể bấm nút `Giỏ` khi đã chọn sách, nhưng **chỉ hiện badge số lượng nhỏ** (thay vì chuỗi dài `Giỏ tài liệu (1) | 205.000 ₫`).

**3. Trên Mobile (`< 1024px`):**
```text
[ Euleria Press ]                                      [🔍]  [🛍 1]  [☰ Menu]
```
- Giữ Header **đúng 1 hàng (`h-16`)**, bỏ thanh pill 2 tầng có chữ `Lộ trình (30%)`.
- Bấm `☰ Menu` mở ngăn kéo (Mobile Drawer) hiển thị rõ: Điều hướng (`Chuyên khảo`, `Lộ trình`), Trạng thái tài khoản (`Đăng nhập` hoặc `Thư viện` + `Tiến độ học tập`), và nút đổi `Chế độ Sáng/Tối`.

### 5.3. Xử lý các Route Cá nhân (`/thu-vien`, `/bang-dieu-khien`) & Footer khi Chưa Đăng nhập
- **Khi người dùng Guest truy cập trực tiếp URL `/thu-vien` hoặc `/bang-dieu-khien`:** Không mở trắng dữ liệu cá nhân giả lập ngay lập tức, mà hiển thị màn hình cổng (Auth Gate) giải thích rõ: *"Đăng nhập để đồng bộ thư viện sách và tiến độ đọc của bạn"* kèm lựa chọn **Đăng nhập** hoặc nút **Xem bản Demo (Dữ liệu mẫu)** có gắn nhãn phân biệt rõ ràng.
- **`StorefrontFooter.tsx`:** Đồng bộ lại nhóm liên kết ở chân trang theo đúng phân quyền hiển thị (không gắn cứng `Thư viện Cá nhân (3)` khi người dùng đang ở trạng thái Guest).

---

## 6. Lộ trình Thực hiện Đề xuất (2 Bước Rõ ràng)

1. **Bước 1 — Dọn gọn Header & Sửa Logic Hiển thị (Làm ngay, ít rủi ro):**
   - Rút nút `Tra cứu (⌘K)` ra khỏi `<nav>`, đặt cố định ở Zone 3 cho cả Desktop và Mobile.
   - Rút gọn nút Giỏ hàng trên Header thành icon + badge số lượng (bỏ hiển thị giá `formatVND(cartTotal)` trên thanh bar), và khởi tạo giỏ hàng mặc định là rỗng `[]` cho khách mới.
   - Bỏ chữ `(30%)` sai ngữ cảnh trên Mobile bar; thay thế thanh 2 tầng trên mobile bằng nút Menu Drawer gọn.
   - Chuyển `Bảng điều khiển` khỏi `<nav>` cấp 1 (đổi tên thành *Tiến độ học tập* và gắn vào menu Tài khoản hoặc liên kết từ bên trong `/thu-vien`).
2. **Bước 2 — Tích hợp Trạng thái Tài khoản / Xác thực (Guest vs. Authenticated):**
   - Bổ sung `user` / `isAuthenticated` vào `StoreProvider` (hoặc tích hợp hệ thống Auth thực tế như Firebase Auth theo quy chuẩn dự án).
   - Chỉ nạp `library` cá nhân và mở mục `Thư viện` / `Tiến độ học tập` trong Menu Tài khoản khi đã đăng nhập; khi chưa đăng nhập, hiển thị nút `Đăng nhập` rõ ràng thay cho các mục cá nhân giả lập.
