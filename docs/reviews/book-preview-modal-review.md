# Đánh giá Toàn diện Modal Chi tiết & Trình đọc Chuyên khảo — Euleria Press

**Ngày đánh giá:** 03/12/2026  
**Phạm vi:** `components/ProductPreviewModal.tsx` và các thành phần liên quan (`components/preview/PreviewReaderSheet.tsx`, `components/preview/PurchaseSidebar.tsx`, `components/preview/DocumentSpecsAndReviews.tsx`, `components/providers/StoreProvider.tsx`, `components/pages/LibraryPageClient.tsx`, `components/MyLibraryView.tsx`, `components/CommandModal.tsx`).

---

## 1. Kết luận Nhanh về 2 Vấn đề Trọng tâm Người dùng Phản ánh

Cả 2 hiện tượng người dùng gặp phải khi bấm vào một cuốn sách **đều xuất phát trực tiếp từ lỗi kiến trúc hiện tại trong mã nguồn**:

1. **Sách hiển thị "Đã sở hữu" nhưng mở Modal ra vẫn thấy "Thêm vào Giỏ hàng", "Mua ngay 1 chạm":**
   - `ProductPreviewModal.tsx` (dòng 76) có tính `const isOwned = Boolean(library[doc.id]);`, nhưng **chỉ truyền `isOwned` sang `PreviewReaderSheet` và `DocumentSpecsAndReviews`**, hoàn toàn **không truyền sang `PurchaseSidebar`** (dòng 169–177).
   - `PurchaseSidebar.tsx` không nhận `isOwned` hay `ownedEntry`, nên luôn mặc định hiển thị khung giá bán (`185.000đ`), nút cam **`Mua ngay 1 chạm`**, nút xanh **`Thêm vào Giỏ hàng`**, gói mua kèm và cam kết **`quét mã VietQR`** kể cả với sách đã sở hữu.
   - `StoreProvider.tsx` (`addToCart`, `openCheckoutDirect`) cũng chưa chặn trường hợp sách đã nằm trong `library[doc.id]`, dẫn đến rủi ro người dùng **mua trùng sách đã sở hữu**.

2. **Phần "Đọc sách" thực chất chỉ là các thẻ HTML mô phỏng, không phải file PDF thật:**
   - Thư mục `public/` hiện chỉ có `public/images/`, **không tồn tại bất kỳ tệp `.pdf` nào** trong dự án.
   - `PreviewReaderSheet.tsx` (dòng 92–164) chỉ dựng 5 trang mẫu bằng **HTML/CSS thuần** (`<div>`, `<h3>`, `<p>`, `<pre>`) lấy dữ liệu chữ thô từ mảng `doc.previewPages` trong `data/documents.ts`.
   - Khi người dùng ở trang `/thu-vien` bấm nút **"Đọc trực tuyến"** (`LibraryPageClient.tsx` dòng 51 → `openPreview(doc, 'preview')`), hệ thống mở lại chính modal HTML 5 trang mẫu này chứ không có trình đọc PDF thật cho toàn bộ cuốn sách (200–390 trang).
   - Tương tự, nút **"Tải bản PDF (16.8 MB)"** trong `MyLibraryView.tsx` (dòng 50–59) chỉ bật một thông báo `toast` giả lập trong 3,2 giây chứ **không hề tải xuống file `.pdf` thật**.

---

## 2. Phân tích Chi tiết Từng Thành phần Trong & Liên quan tới Modal

### 2.1. `ProductPreviewModal.tsx` (Khung vỏ Modal & Điều phối Trạng thái)
- **Đang làm được:** Hỗ trợ phím `Escape` đóng modal, khôi phục focus khi đóng, chia 2 cột `8/4` cuộn độc lập trên `lg+`.
- **Các điểm bất hợp lý:**
  1. **Không phân biệt chế độ "Xem trước để Mua" và chế độ "Đọc sách đã Sở hữu":**
     - Kể cả khi `isOwned === true`, tab vẫn ghi cứng **`Xem trước 5 trang & Mục lục`** (dòng 124).
     - Không truyền `isOwned`, `ownedEntry`, `onOpenInLibrary`, `onUpdateProgress` hay `onDownloadPdf` xuống `PurchaseSidebar` và `PreviewReaderSheet`.
  2. **Thiếu Focus Trap chuẩn WCAG:** Khi modal mở (`role="dialog" aria-modal="true"`), người dùng nhấn `Tab` nhiều lần vẫn có thể di chuyển tiêu điểm ra ngoài nền tối phía sau.
  3. **Trải nghiệm Mobile/Tablet nặng nề:** Trên màn hình `< lg`, người dùng phải cuộn hết toàn bộ vùng đọc thử và thanh điều hướng trang mới tới được `PurchaseSidebar` (hoặc thông tin sở hữu) nằm tuốt bên dưới.

### 2.2. `PurchaseSidebar.tsx` (Cột Phải 4/12 — Thanh Mua hàng)
- **Vấn đề nghiêm trọng nhất:**
  - Giao diện hoàn toàn "mù" trước trạng thái sở hữu (`isOwned`). Dù sách đã có trong Firestore `users/{uid}/library/{docId}`, cột phải vẫn hiển thị:
    - Tiêu đề *"Thông tin Ấn bản Điện tử PDF"* + giá tiền.
    - Nút **`Mua ngay 1 chạm · ...`**
    - Nút **`Thêm vào Giỏ hàng (Ấn bản PDF)`**
    - Dòng *"Kích hoạt tải file PDF tức thì sau khi quét mã VietQR"*
  - Nếu người dùng mở từ **Thư viện (`/thu-vien`)** bằng nút **"Đọc trực tuyến"**, việc bị chào mời mua lại chính cuốn sách đó gây mất tin tưởng nghiêm trọng.
- **Thiếu bảng điều khiển dành cho Chủ sở hữu:** Không có nút **"Tải PDF trọn bộ"**, không có nút **"Mở trang Thư viện"**, và không hiển thị hay cho cập nhật nhanh tiến độ đọc / ghi chú cá nhân của chính cuốn sách đang mở.

### 2.3. `PreviewReaderSheet.tsx` (Cột Trái 8/12 — Trình đọc Mô phỏng HTML)
- **Bản chất kỹ thuật hiện tại:**
  - Dựng giao diện giống trang giấy bằng JSX (`div.bg-[#FDFBF7]`) với 4 khối cố định: Header trang → Tên mục → Hộp định lý → Đoạn chứng minh → Hộp bài toán Olympic.
  - **Không phải PDF:** Không dùng `PDF.js`, `<iframe type="application/pdf">`, hay file `.pdf` vector. Chữ và ký hiệu toán học chỉ là Unicode thô (`≡`, `²`, `∑`), không có công thức toán chuẩn kiểu LaTeX/PDF, không zoom được, không chọn/tải trang PDF thật được.
- **Hạn chế đối với người đã sở hữu sách:**
  - Dù đã mua trọn bộ 284–392 trang, người dùng bấm **"Đọc trực tuyến"** vẫn chỉ thấy đúng **5 trang mẫu HTML** (`Trang mẫu 1 / 5` ... `5 / 5`), nhãn vẫn ghi **"Trang mẫu trước / Trang mẫu tiếp"**, và 5 nút mục lục chỉ ánh xạ cứng vào 5 trang mẫu đó (`idx = 0..4`), hoàn toàn không đọc được phần nội dung đầy đủ của ấn phẩm.
  - Khi sang trang `5 / 5`, code chỉ ẩn lớp mờ khóa (`isFinalPreviewPage && !isOwned`), chứ không cung cấp trình xem PDF đầy đủ hay công cụ chuyển tới trang bất kỳ trong cuốn sách.

### 2.4. Các điểm Rò rỉ Trạng thái Liên đới Ngoài Modal
| Vị trí | Hiện tượng | Nguyên nhân kỹ thuật |
| :--- | :--- | :--- |
| **`StoreProvider.tsx`** (dòng 213–248) | Có thể thêm sách **đã sở hữu** vào giỏ hàng | `addToCart` và `openCheckoutDirect` không kiểm tra `library[doc.id]`. |
| **`CommandModal.tsx`** (dòng 250–264) | Sách `✓ Đã sở hữu` vẫn hiện giá bán + nút `Đọc thử 5 trang` | Chỉ gắn nhãn xanh `Đã sở hữu`, không đổi cụm nút hành động sang `Đọc ngay` / `Mở thư viện`. |
| **`MyLibraryView.tsx`** (dòng 50–59) | Bấm **`Tải bản PDF`** chỉ hiện thanh thông báo rồi tắt | `handleTriggerDownload` chỉ dùng `setTimeout` giả lập chuỗi thông báo, không tạo/tải file `.pdf`. |
| **`LibraryPageClient.tsx`** (dòng 51) | Bấm **`Đọc trực tuyến`** mở nhầm modal đọc thử | Gọi thẳng `openPreview(doc, 'preview')` dùng chung modal bán hàng. |

---

## 3. Lộ trình Giải quyết Triệt để (3 Giai đoạn)

Để xử lý tận gốc cả **logic sở hữu/bán hàng** lẫn **trải nghiệm đọc & tải PDF thật**, lộ trình triển khai được chia làm 3 giai đoạn rõ ràng:

| Giai đoạn | Mức ưu tiên | Mục tiêu cốt lõi | Thành phần / Hệ thống ảnh hưởng | Trạng thái |
| :--- | :---: | :--- | :--- | :---: |
| **Giai đoạn 1** | **P0** | Chặn triệt để hiển thị "Mua ngay / Thêm vào giỏ" & chặn mua trùng cho sách **Đã sở hữu** | `ProductPreviewModal.tsx`, `PurchaseSidebar.tsx`, `PreviewReaderSheet.tsx`, `StoreProvider.tsx`, `CommandModal.tsx` | Kế hoạch tiếp theo |
| **Giai đoạn 2** | **P1** | Thay trình đọc HTML mô phỏng bằng **API sinh/phục vụ file PDF thật + Trình xem PDF trực tuyến (`PDF.js` / Native PDF Viewer)** | `app/api/documents/[id]/pdf/route.ts` (mới), `components/preview/PdfViewerPanel.tsx` (mới), `PreviewReaderSheet.tsx`, `MyLibraryView.tsx` | Kế hoạch tiếp theo |
| **Giai đoạn 3** | **P2** | Tách chế độ Đọc tập trung (Focused Reader) cho chủ sở hữu, đồng bộ tiến độ trang tự động & hoàn thiện Focus Trap | `ProductPreviewModal.tsx`, `useStoreAuthLibrary.ts`, `LibraryBookCard.tsx` | Kế hoạch tiếp theo |

---

### Giai đoạn 1 (P0) — Sửa Triệt để Trạng thái Sở hữu & Chặn Mua trùng
- **Mục tiêu:** Khi `isOwned === true`, tuyệt đối không còn bất kỳ nút mua hàng, giá bán hay thông báo đọc thử 5 trang nào xuất hiện trong Modal và Tìm kiếm nhanh.
- **Hành động cụ thể:**
  1. **`PurchaseSidebar.tsx`:** Truyền thêm `ownedEntry?: LibraryEntry`, `onOpenLibrary?: () => void`, `onDownloadPdf?: (doc: AcademicDocument) => void`.
     - Nếu `ownedEntry` tồn tại: **ẩn toàn bộ** hộp chọn phiên bản, nút `Mua ngay 1 chạm`, nút `Thêm vào Giỏ hàng`, khối Upsell và cam kết VietQR.
     - Thay bằng **Khối Trạng thái Chủ sở hữu**: hiển thị huy hiệu `✓ Đã sở hữu ấn phẩm`, ngày sở hữu, tiến độ đọc hiện tại (`Trang X / Y · Z%`), nút **`Mở trang Thư viện`** và nút **`Tải xuống PDF`**.
  2. **`ProductPreviewModal.tsx` & `PreviewReaderSheet.tsx`:**
     - Khi `isOwned === true`, đổi tiêu đề tab từ `Xem trước 5 trang & Mục lục` → **`Nội dung & Mục lục`** (hoặc **`Đọc trực tuyến & Mục lục`**).
     - Thay các chuỗi `Trang mẫu 1 / 5`, `Trang mẫu trước`, `Trang mẫu tiếp` bằng ngữ cảnh phù hợp cho chủ sở hữu.
  3. **`StoreProvider.tsx` & `CommandModal.tsx`:**
     - Thêm kiểm tra `if (library[doc.id])` trong `addToCart` và `openCheckoutDirect` để chặn tuyệt đối việc đưa sách đã sở hữu vào giỏ hàng (thay vào đó mở Thư viện hoặc mở chế độ đọc).
     - Trong `CommandModal.tsx`, với sách `isOwned`, ẩn giá bán và đổi nút `Đọc thử 5 trang` → **`Đọc ngay`**.
- **Tiêu chí nghiệm thu:** Mở bất kỳ sách nào đang hiển thị `Đã sở hữu` từ Trang chủ, Lộ trình, Tìm kiếm hay Thư viện đều không thấy nút `Mua ngay 1 chạm` hoặc `Thêm vào Giỏ hàng`.

---

### Giai đoạn 2 (P1) — Thay Đọc HTML Giả lập bằng File PDF Thật & Trình đọc PDF Trực tuyến
- **Mục tiêu:** Người dùng đọc và tải xuống được **tệp `.pdf` chuẩn (`application/pdf`) thật sự**, không còn cảnh đọc bằng các thẻ HTML mô phỏng hay tải giả bằng toast.
- **Hành động cụ thể:**
  1. **Xây dựng lớp Phân phối & Sinh PDF Vector thật (`/api/documents/[id]/pdf`):**
     - Sử dụng thư viện tạo PDF (`pdf-lib` + nhúng font tiếng Việt Unicode/DejaVu/Noto hoặc file `.pdf` biên soạn sẵn trong thư mục bảo mật/Storage).
     - Hỗ trợ 2 chế độ rõ ràng:
       - `mode=preview`: trả file PDF đọc thử (5 trang mẫu + bìa + mục lục + dấu trang watermark đọc thử) cho mọi người dùng.
       - `mode=full`: **yêu cầu xác thực** (kiểm tra Firebase ID token gửi qua header `Authorization: Bearer ...` và xác minh tài liệu nằm trong `users/{uid}/library/{docId}` trên Firestore, hoặc tải bản full đã cấp quyền) rồi mới trả file PDF đầy đủ để xem hoặc tải về (`Content-Disposition: attachment` khi `download=1`).
  2. **Tích hợp Trình xem PDF Trực tuyến (`PdfViewerPanel.tsx`) thay cho HTML mock:**
     - Sử dụng trình render PDF thật (như `pdfjs-dist` render `<canvas>` từng trang có zoom, chuyển trang, mục lục bookmark, chọn văn bản — kèm chế độ fallback `<object>`/`<iframe>` PDF native của trình duyệt khi cần).
     - Giữ lại **Mục lục tương tác** bên trên hoặc bên cạnh để bấm vào chương nào sẽ nhảy thẳng tới đúng trang PDF tương ứng.
  3. **Kết nối nút Tải PDF thật trong `MyLibraryView.tsx` & `PurchaseSidebar.tsx`:**
     - Thay thế `setTimeout` toast giả lập trong `handleTriggerDownload` bằng hàm tải tệp `.pdf` thật từ `/api/documents/[id]/pdf?mode=full&download=1`, trình duyệt tải xuống đúng file `EUL-xxx.pdf` mở được bằng Adobe Acrobat / Chrome / Preview.
- **Tiêu chí nghiệm thu:** Trong Modal đọc sách và nút Tải về ở Thư viện, nội dung hiển thị và file tải về đều là định dạng `.pdf` thực thụ (`application/pdf`), đọc mượt và sắc nét.

---

### Giai đoạn 3 (P2) — Chế độ Đọc Tập trung, Đồng bộ Tiến độ & Hoàn thiện A11y
- **Mục tiêu:** Nâng tầm trải nghiệm đọc cho người sở hữu ngang chuẩn phòng đọc chuyên khảo số.
- **Hành động cụ thể:**
  1. **Tự động lưu trang đang đọc:** Khi chủ sở hữu lật trang trong trình đọc PDF, tự động cập nhật `lastReadPage` và `progressPercent` lên Firestore (`updateLibraryProgress`) theo dạng debounced, giúp lần sau mở lại đúng trang đang đọc dở.
  2. **Chế độ Đọc Toàn màn hình / Thu gọn Sidebar:** Cho phép ẩn cột phải để mở rộng vùng đọc PDF chiếm 100% chiều rộng modal; tích hợp chỉnh sửa nhanh `personalNotes` ngay cạnh trang PDF.
  3. **Focus Trap & Responsive Modal:** Khóa vòng lặp `Tab` / `Shift+Tab` bên trong modal theo chuẩn WAI-ARIA Dialog; trên mobile đưa thanh trạng thái sở hữu/hành động chính lên đầu hoặc dạng thanh neo gọn gàng để không phải cuộn hết trang mới thấy.
- **Tiêu chí nghiệm thu:** Đọc sách từ `/thu-vien` tự động mở đúng trang đã lưu trước đó, không cần kéo thanh trượt tiến độ thủ công; toàn bộ thao tác bàn phím giữ focus an toàn trong modal.
