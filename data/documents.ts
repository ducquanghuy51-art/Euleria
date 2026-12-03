import {
  AcademicDocument,
  ENABLE_LATEX_SALES,
  LearningPathSeries,
  LibraryEntry,
} from '../types/store';

export const HERO_COLLECTION_IMAGE =
  '/images/hero_olympic_collection_1794026699996.jpg';
export const COVER_NUMBER_THEORY =
  '/images/cover_number_theory_1794026700853.jpg';
export const COVER_COMBINATORICS =
  '/images/cover_combinatorics_graph_1794026701628.jpg';
export const COVER_GEOMETRY =
  '/images/cover_euclidean_geometry_1794026702689.jpg';

export const LEARNING_PATH_SERIES: LearningPathSeries[] = [
  {
    id: 'series-number-theory',
    title: 'Bộ Số học Olympic Toàn diện',
    subtitle: 'Lộ trình 4 Chuyên đề từ Thặng dư Bậc hai đến Hình học Đại số Sơ cấp',
    badgeText: 'Lộ trình Trọng điểm VMO / IMO',
    categoryFocus: 'Số học',
    completionDiscountPercent: 30,
    description:
      'Hệ thống hóa toàn bộ kiến thức Số học hiện đại dành cho đội tuyển Quốc gia và Quốc tế: Số học mô-đun, Bậc p-adic (LTE), Định lý Zsigmondy, Đa thức số học và Phương trình Diophantine bậc cao.',
    documentIds: ['doc-nt-01', 'doc-nt-02', 'doc-nt-03', 'doc-nt-04'],
  },
  {
    id: 'series-analysis-algebra',
    title: 'Lộ trình Giải tích Dãy số & Đại số Hiện đại',
    subtitle: 'Phương trình Hàm, Đa thức Bất khả quy & Giới hạn Dãy số Thực',
    badgeText: 'Chuyên khảo Chọn lọc',
    categoryFocus: 'Đại số & Dãy số',
    completionDiscountPercent: 25,
    description:
      'Bộ chuyên khảo kép kết nối tư duy Giải tích cổ điển (Định lý Stolz-Cesàro, Dãy co Banach) với cấu trúc Đại số trừu tượng trong các kỳ thi IMO Shortlist.',
    documentIds: ['doc-seq-01', 'doc-alg-01'],
  },
  {
    id: 'series-comb-geom-latex',
    title: 'Tổ hợp Cực trị, Hình học Xạ ảnh & Chế bản LaTeX',
    subtitle: 'Tư duy Cấu trúc Rời rạc, Biến hình Hình học & Chuẩn xuất bản Toán học',
    badgeText: 'Tác giả & Nghiên cứu viên',
    categoryFocus: 'Tổ hợp · Hình học · LaTeX',
    completionDiscountPercent: 25,
    description:
      'Trang bị trọn vẹn cả chiều sâu giải toán Tổ hợp – Hình học phẳng IMO lẫn kỹ năng biên soạn chuyên khảo, vẽ hình TikZ/Asymptote xuất bản quốc tế.',
    documentIds: ['doc-comb-01', 'doc-geom-01', 'doc-latex-01'],
  },
];

export const INITIAL_LIBRARY: Record<string, LibraryEntry> = {
  'doc-nt-01': {
    documentId: 'doc-nt-01',
    purchasedTier: ENABLE_LATEX_SALES ? 'master' : 'standard',
    purchasedAt: '12/10/2026',
    status: 'completed',
    progressPercent: 100,
    lastReadPage: 284,
    personalNotes: ENABLE_LATEX_SALES
      ? 'Chương 3 về Luật tương hỗ bậc hai Gauss và Ký hiệu Jacobi trình bày cực kỳ chặt chẽ. Đã trích xuất macro LaTeX cho bài giảng đội tuyển tỉnh.'
      : 'Chương 3 về Luật tương hỗ bậc hai Gauss và Ký hiệu Jacobi trình bày cực kỳ chặt chẽ. Đã tổng hợp hệ thống bài tập vào chuyên đề giảng dạy đội tuyển tỉnh.',
  },
  'doc-nt-02': {
    documentId: 'doc-nt-02',
    purchasedTier: 'master',
    purchasedAt: '28/10/2026',
    status: 'reading',
    progressPercent: 65,
    lastReadPage: 208,
    personalNotes:
      'Đang nghiên cứu kỹ thuật kết hợp Bổ đề LTE (Lifting The Exponent) với Định lý Zsigmondy ở trang 205 (Bài toán IMO Shortlist 2022 N7).',
  },
  'doc-comb-01': {
    documentId: 'doc-comb-01',
    purchasedTier: 'standard',
    purchasedAt: '02/11/2026',
    status: 'unread',
    progressPercent: 0,
    lastReadPage: 1,
    personalNotes: 'Lên kế hoạch đọc Chương 2 (Định lý Turán & Đồ thị Cực trị) vào cuối tuần này.',
  },
};

export const ACADEMIC_DOCUMENTS: AcademicDocument[] = [
  {
    id: 'doc-nt-01',
    code: 'EUL-NT101',
    title: 'Thặng dư Bậc hai & Luật Tương hỗ Gauss',
    subtitle: 'Cấu trúc nhóm nhân mô-đun, Ký hiệu Legendre–Jacobi và Ứng dụng Olympic',
    authors: ['GS.TSKH. Vũ Đình Hòa', 'TS. Trần Nam Dũng'],
    category: 'Số học',
    level: 'VMO',
    difficulty: 7,
    formats: ['PDF', 'LaTeX Source', 'Combo'],
    pages: 284,
    problemsCount: 165,
    fileSize: '16.8 MB',
    updatedAt: '15/10/2026',
    standardPrice: 185000,
    masterPrice: 285000,
    rating: 4.9,
    reviewsCount: 184,
    downloadsCount: 1920,
    isBestSeller: true,
    seriesId: 'series-number-theory',
    moduleOrder: 1,
    coverImage: COVER_NUMBER_THEORY,
    spineColor: '#1E1B4B',
    accentColor: '#D97706',
    keyTheorems: [
      'Luật Tương hỗ Bậc hai Gauss',
      'Tiêu chuẩn Euler',
      'Bổ đề Gauss',
      'Ký hiệu Legendre & Jacobi',
      'Định lý Dirichlet về cấp số cộng',
    ],
    description:
      'Chuyên khảo mở đầu trong Bộ Số học Olympic, xây dựng nền tảng vững chắc về cấu trúc nhóm thặng dư thu gọn, căn nguyên thủy và tính chất đối xứng sâu sắc của Luật tương hỗ bậc hai Gauss trong các bài toán chia hết và ước nguyên tố.',
    masterBonusItems: [
      'Toàn bộ mã nguồn LaTeX (.tex) + gói macro định lý chuẩn Springer',
      'Bộ 50 bài toán Thặng dư bậc hai chọn lọc từ China TST & IMO Shortlist có lời giải chi tiết',
      'Sơ đồ tư duy phân loại phương pháp chứng minh ước nguyên tố dạng p ≡ 1 (mod 4)',
    ],
    frequentlyBoughtWithIds: ['doc-nt-02', 'doc-nt-03'],
    chapters: [
      {
        number: 'Chương 01',
        title: 'Căn nguyên thủy & Chỉ số mô-đun (Discrete Logarithm)',
        pageRange: 'Tr. 01 – 64',
        summary:
          'Khảo sát cấp của phần tử trong nhóm nhân (Z/nZ)*, định lý tồn tại căn nguyên thủy modulo p^k và kỹ thuật lấy chỉ số để tuyến tính hóa đồng dư thức mũ.',
        keyTheorems: ['Định lý cấp của phần tử', 'Định lý tồn tại căn nguyên thủy modulo p^k'],
        previewPageIndex: 0,
      },
      {
        number: 'Chương 02',
        title: 'Thặng dư Bậc hai, Tiêu chuẩn Euler & Bổ đề Gauss',
        pageRange: 'Tr. 65 – 128',
        summary:
          'Định nghĩa ký hiệu Legendre, chứng minh đại số và tổ hợp cho Tiêu chuẩn Euler, cùng Bổ đề Gauss để đánh giá thặng dư của 2 và -1.',
        keyTheorems: ['Tiêu chuẩn Euler', 'Bổ đề Gauss'],
        previewPageIndex: 1,
      },
      {
        number: 'Chương 03',
        title: 'Luật Tương hỗ Bậc hai Gauss & Mở rộng Ký hiệu Jacobi',
        pageRange: 'Tr. 129 – 196',
        summary:
          'Trình bày 3 phép chứng minh độc lập cho Luật tương hỗ Gauss (đếm điểm nguyên Eisenstein, tổng Gauss trong trường hữu hạn, và bổ đề Zolotarev).',
        keyTheorems: ['Luật tương hỗ Gauss', 'Tổng bậc hai Gauss'],
        previewPageIndex: 2,
      },
      {
        number: 'Chương 04',
        title: 'Ứng dụng trong Phương trình Số học & Ước Nguyên tố Dãy số',
        pageRange: 'Tr. 197 – 248',
        summary:
          'Khai thác ký hiệu Jacobi để chứng minh sự tồn tại hoặc vô nghiệm của phương trình Diophantine và bài toán mật độ ước nguyên tố.',
        keyTheorems: ['Định lý Schur về ước nguyên tố đa thức', 'Bất đẳng thức Polya–Vinogradov'],
        previewPageIndex: 3,
      },
      {
        number: 'Chương 05',
        title: 'Tuyển tập 60 Bài toán VMO, IMO Shortlist & Lời giải Bình luận',
        pageRange: 'Tr. 249 – 284',
        summary:
          'Hệ thống lời giải đa chiều, phân tích sai lầm thường gặp và hướng mở rộng thành bài toán nghiên cứu mới.',
        keyTheorems: ['Kỹ thuật bước nhảy Vieta kết hợp Thặng dư bậc hai'],
        previewPageIndex: 4,
      },
    ],
    previewPages: [
      {
        pageNumber: 14,
        headerTitle: 'CHƯƠNG 1. CĂN NGUYÊN THỦY & CẤU TRÚC NHÓM THẶNG DƯ',
        sectionHeading: '1.2. Cấp của phần tử và Định lý tồn tại Căn nguyên thủy',
        theoremTitle: 'Định lý 1.4 (Cấu trúc căn nguyên thủy modulo p^α)',
        theoremStatement:
          'Cho p là số nguyên tố lẻ và α ≥ 1. Nếu g là một căn nguyên thủy modulo p sao cho g^(p-1) ≢ 1 (mod p²), thì g cũng là căn nguyên thủy modulo p^α với mọi số nguyên dương α ≥ 1.',
        proofOrDerivation:
          'Đặt d = ord_{p^α}(g). Vì g^d ≡ 1 (mod p^α) nên g^d ≡ 1 (mod p), suy ra (p - 1) | d. Mặt khác d | φ(p^α) = p^(α-1)(p - 1), do đó d = p^k(p - 1) với 0 ≤ k ≤ α - 1. Áp dụng bổ đề nâng lũy thừa p-adic, ta chứng minh được k = α - 1.',
        latexSnippet: `\\begin{theorem}[Căn nguyên thủy modulo $p^\\alpha$]
  Cho $p > 2$ nguyên tố. Nếu $g$ là căn nguyên thủy $\\pmod p$ và
  $g^{p-1} \\not\\equiv 1 \\pmod{p^2}$, thì $\\operatorname{ord}_{p^\\alpha}(g) = \\varphi(p^\\alpha), \\forall \\alpha \\ge 1$.
\\end{theorem}`,
        olympiadProblem: {
          source: 'IMO Shortlist 2019, N4',
          statement:
            'Tìm tất cả các hàm số f: Z+ -> Z+ sao cho với mọi số nguyên dương a, b, ta có a + f(b) chia hết cho a^2 + b f(a).',
          hint: 'Sử dụng căn nguyên thủy modulo p lớn để ép giá trị f(p).',
        },
      },
      {
        pageNumber: 78,
        headerTitle: 'CHƯƠNG 2. THẶNG DƯ BẬC HAI & TIÊU CHUẨN EULER',
        sectionHeading: '2.3. Ký hiệu Legendre và Phép ghép cặp trên Trường Hữu hạn',
        theoremTitle: 'Định lý 2.7 (Tiêu chuẩn Euler & Phân hoạch nhóm nhân)',
        theoremStatement:
          'Cho p là số nguyên tố lẻ và a là số nguyên không chia hết cho p. Khi đó ký hiệu Legendre (a/p) thỏa mãn đồng dư thức: (a/p) ≡ a^((p-1)/2) (mod p).',
        proofOrDerivation:
          'Xét phương trình x^2 ≡ a (mod p). Nếu a là bất thặng dư bậc hai, tập {1, 2, ..., p-1} phân hoạch thành (p-1)/2 cặp {x, y} phân biệt sao cho xy ≡ a (mod p). Nhân tất cả lại kết hợp Định lý Wilson (p-1)! ≡ -1 (mod p) ta thu được điều phải chứng minh.',
        latexSnippet: `\\left( \\frac{a}{p} \\right) \\equiv a^{\\frac{p-1}{2}} \\pmod p, \\quad \\forall \\gcd(a,p)=1.`,
        olympiadProblem: {
          source: 'VMO 2021, Bài 6 (Ngày 2)',
          statement:
            'Cho số nguyên tố p ≡ 3 (mod 4). Chứng minh rằng nếu p | (a^2 + b^2) thì p | a và p | b.',
          hint: 'Giả sử phản chứng và xét ký hiệu Legendre (-1/p) = (-1)^((p-1)/2) = -1.',
        },
      },
      {
        pageNumber: 134,
        headerTitle: 'CHƯƠNG 3. LUẬT TƯƠNG HỖ BẬC HAI GAUSS',
        sectionHeading: '3.1. Chứng minh Hình học thông qua Lưới điểm nguyên Eisenstein',
        theoremTitle: 'Định lý 3.2 (Luật Tương hỗ Bậc hai Gauss — Theorema Aureum)',
        theoremStatement:
          'Với mọi cặp số nguyên tố lẻ phân biệt p và q, ta luôn có hệ thức đối xứng kỳ diệu: (p/q) · (q/p) = (-1)^(((p-1)/2) · ((q-1)/2)).',
        proofOrDerivation:
          'Bằng cách đếm số điểm nguyên bên trong hình chữ nhật R = (0, p/2) × (0, q/2) bị chia đôi bởi đường chéo qx = py, không có điểm nguyên nào nằm trên đường chéo do gcd(p, q) = 1. Tổng số điểm ở hai tam giác đối xứng bằng ((p-1)/2)((q-1)/2).',
        latexSnippet: `\\left(\\frac{p}{q}\\right)\\left(\\frac{q}{p}\\right) = (-1)^{\\frac{p-1}{2}\\cdot\\frac{q-1}{2}}`,
        olympiadProblem: {
          source: 'Korea MO Final 2023',
          statement:
            'Xác định tất cả các số nguyên tố p sao cho 5 là thặng dư bậc hai modulo p và p + 2 là lũy thừa của 3.',
          hint: 'Áp dụng trực tiếp Luật tương hỗ Gauss cho (5/p) = (p/5) chỉ phụ thuộc p mod 5.',
        },
      },
      {
        pageNumber: 204,
        headerTitle: 'CHƯƠNG 4. ƯỚC NGUYÊN TỐ CỦA DÃY ĐA THỨC SỐ HỌC',
        sectionHeading: '4.2. Mở rộng Định lý Euclid theo phong cách Schur',
        theoremTitle: 'Định lý 4.5 (Định lý Schur cho Đa thức Hệ số Nguyên)',
        theoremStatement:
          'Cho P(x) ∈ Z[x] là đa thức khác hằng số. Tập hợp các ước nguyên tố p của dãy {P(n)}_{n ≥ 1} là một tập vô hạn.',
        proofOrDerivation:
          'Giả sử chỉ có hữu hạn ước nguyên tố p_1, ..., p_k. Chọn x = c · n! · P(0) với n đủ lớn, khi đó P(x)/P(0) ≡ 1 (mod p_1 ... p_k), dẫn tới tồn tại ước nguyên tố mới nằm ngoài tập đã cho.',
        latexSnippet: `\\mathcal{P}(P) = \\{ p \\text{ nguyên tố} : \\exists n \\in \\mathbb{Z}^+, p \\mid P(n) \\} \\text{ là tập vô hạn.}`,
        olympiadProblem: {
          source: 'USA TSTST 2022',
          statement:
            'Chứng minh rằng tồn tại vô hạn số nguyên tố p dạng 8k + 7 là ước của dãy a_n = 4^n + 2^n + 1.',
          hint: 'Phân tích nhân tử cyclotomic và sử dụng ký hiệu Jacobi (2/p).',
        },
      },
      {
        pageNumber: 250,
        headerTitle: 'CHƯƠNG 5. TUYỂN TẬP LỜI GIẢI & BÌNH LUẬN CHUYÊN SÂU',
        sectionHeading: '5.1. Kỹ thuật Bước nhảy Vieta kết hợp Thặng dư Bậc hai',
        theoremTitle: 'Phân tích Bài toán IMO 1988 P6 & Mở rộng p-adic',
        theoremStatement:
          'Nếu a, b là hai số nguyên dương sao cho ab + 1 chia hết a^2 + b^2, thì thương số k = (a^2 + b^2)/(ab + 1) bắt buộc phải là một số chính phương.',
        proofOrDerivation:
          'Giả sử k không chính phương. Ngoài phép cực tiểu hóa nghiệm nguyên dương (Vieta Jumping), ta có thể sử dụng ký hiệu Jacobi (k/p) với ước nguyên tố p | (ab + 1) để chỉ ra mâu thuẫn về thặng dư ngay lập tức...',
        latexSnippet: `k = \\frac{a^2 + b^2}{ab + 1} \\in \\mathbb{Z}^+ \\implies k = m^2 \\quad (m \\in \\mathbb{Z}^+).`,
        olympiadProblem: {
          source: 'Bài tập Mở rộng Tự luyện 5.18',
          statement:
            'Tìm tất cả các cặp số nguyên dương (x, y) sao cho x^3 + y^3 chia hết cho xy - 1.',
          hint: 'Xem lời giải đầy đủ 4 trang kèm sơ đồ cây nghiệm trong bản đầy đủ.',
        },
      },
    ],
    reviews: [
      {
        id: 'rev-1',
        reviewerName: 'ThS. Nguyễn Hoàng Anh',
        role: 'Giáo viên bồi dưỡng Đội tuyển HSG Quốc gia',
        organization: 'THPT Chuyên Khoa học Tự nhiên',
        rating: 5,
        date: '18/10/2026',
        verifiedTier: 'master',
        comment:
          'Bản Master Edition thực sự đáng giá từng đồng. File mã nguồn LaTeX được biên soạn chuẩn mực đến từng khoảng trắng, tôi có thể trích xuất ngay các định lý và bài tập vào giáo án giảng dạy đội tuyển VMO.',
        outcome: 'Rút ngắn 70% thời gian chuẩn bị chuyên đề Số học cho đội tuyển.',
      },
      {
        id: 'rev-2',
        reviewerName: 'Lê Minh Quân',
        role: 'Huy chương Vàng VMO 2026',
        organization: 'Đội tuyển dự thi IMO',
        rating: 5,
        date: '25/10/2026',
        verifiedTier: 'master',
        comment:
          'Phần bình luận sau mỗi bài toán ở Chương 4 và Chương 5 giúp mình hiểu rõ tại sao lại nghĩ ra cách chọn mô-đun như vậy chứ không chỉ đọc lời giải có sẵn.',
        outcome: 'Hoàn thành trọn vẹn câu Số học ngày 2 kỳ thi chọn đội tuyển.',
      },
    ],
  },
  {
    id: 'doc-nt-02',
    code: 'EUL-NT102',
    title: 'Định giá p-adic, Bổ đề LTE & Định lý Zsigmondy',
    subtitle: 'Phân tích số mũ đúng v_p(n) trong Phương trình Mũ Diophantine',
    authors: ['TS. Lê Bá Khánh Trình', 'ThS. Phạm Văn Thuận'],
    category: 'Số học',
    level: 'IMO',
    difficulty: 9,
    formats: ['PDF', 'LaTeX Source', 'Combo'],
    pages: 340,
    problemsCount: 210,
    fileSize: '21.4 MB',
    updatedAt: '28/10/2026',
    standardPrice: 210000,
    masterPrice: 320000,
    rating: 5.0,
    reviewsCount: 236,
    downloadsCount: 2450,
    isBestSeller: true,
    isFeatured: true,
    seriesId: 'series-number-theory',
    moduleOrder: 2,
    coverImage: COVER_NUMBER_THEORY,
    spineColor: '#1E1B4B',
    accentColor: '#F59E0B',
    keyTheorems: [
      'Bổ đề Lifting The Exponent (LTE)',
      'Định lý Zsigmondy (Ước nguyên tố nguyên thủy)',
      'Công thức Legendre cho v_p(n!)',
      'Định lý Lucas & Kummer về Hệ số Nhị thức',
      'Bổ đề Hensel trên Vành p-adic',
    ],
    description:
      'Chuyên khảo thứ 2 trong Bộ Số học Olympic, đi sâu vào kỹ thuật định giá p-adic v_p(x), phân tích triệt để Bổ đề nâng lũy thừa (LTE) cho cả trường hợp p = 2 và p lẻ, kết hợp Định lý Zsigmondy để giải quyết dứt điểm lớp phương trình mũ cổ điển và hiện đại.',
    masterBonusItems: [
      'Mã nguồn LaTeX toàn văn + Bảng tra cứu nhanh các ngoại lệ của Định lý Zsigmondy',
      'Chuyên đề phụ lục 45 trang: Bổ đề Hensel và Đa thức trên trường số p-adic Q_p',
      'Bộ 80 bài toán IMO Shortlist (2000–2026) phân loại theo kỹ thuật v_p',
    ],
    frequentlyBoughtWithIds: ['doc-nt-03', 'doc-nt-04'],
    chapters: [
      {
        number: 'Chương 01',
        title: 'Hàm định giá p-adic v_p(n) & Công thức Legendre–Kummer',
        pageRange: 'Tr. 01 – 72',
        summary:
          'Tính chất cộng tính của định giá p-adic, biểu diễn tổng chữ số trong hệ cơ số p và định lý Kummer về số mũ nguyên tố của C(m+n, m).',
        keyTheorems: ['Công thức Legendre', 'Định lý Kummer', 'Định lý Lucas'],
        previewPageIndex: 0,
      },
      {
        number: 'Chương 02',
        title: 'Bổ đề Nâng Lũy thừa (Lifting The Exponent Lemma — LTE)',
        pageRange: 'Tr. 73 – 154',
        summary:
          'Chứng minh đầy đủ các dạng LTE cho v_p(x^n ± y^n), xử lý tinh tế trường hợp đặc biệt p = 2 và mở rộng cho tổng lũy thừa đối xứng.',
        keyTheorems: ['Bổ đề LTE cho p lẻ', 'Bổ đề LTE mở rộng cho p = 2'],
        previewPageIndex: 1,
      },
      {
        number: 'Chương 03',
        title: 'Ước Nguyên tố Nguyên thủy & Định lý Zsigmondy–Birkhoff–Vandiver',
        pageRange: 'Tr. 155 – 228',
        summary:
          'Cấu trúc đa thức chia đường tròn Φ_n(x, y), chứng minh hoàn chỉnh Định lý Zsigmondy và cách xử lý 3 trường hợp ngoại lệ kinh điển.',
        keyTheorems: ['Định lý Zsigmondy', 'Tính chất đa thức Cyclotomic Φ_n(x)'],
        previewPageIndex: 2,
      },
      {
        number: 'Chương 04',
        title: 'Phương trình Diophantine Mũ: Catalan, Nagell–Ljunggren & IMO',
        pageRange: 'Tr. 229 – 295',
        summary:
          'Phối hợp nhịp nhàng cấp mô-đun, LTE và Zsigmondy để chặn trên số mũ trong các phương trình Diophantine phức tạp.',
        keyTheorems: ['Phương trình Mihăilescu (Catalan)', 'Kỹ thuật ép ước nguyên thủy'],
        previewPageIndex: 3,
      },
      {
        number: 'Chương 05',
        title: 'Bổ đề Hensel & Góc nhìn Giải tích p-adic Hiện đại',
        pageRange: 'Tr. 296 – 340',
        summary:
          'Nâng nghiệm của đa thức từ modulo p lên modulo p^k và giới thiệu chuẩn p-adic |x|_p trong các bài toán Olympic nâng cao.',
        keyTheorems: ['Bổ đề Hensel dạng đạo hàm đơn', 'Định lý Ostrowski'],
        previewPageIndex: 4,
      },
    ],
    previewPages: [
      {
        pageNumber: 18,
        headerTitle: 'CHƯƠNG 1. ĐỊNH GIÁ P-ADIC & ĐỊNH LÝ KUMMER',
        sectionHeading: '1.3. Biểu diễn p-adic và Định lý Kummer cho Hệ số Nhị thức',
        theoremTitle: 'Định lý 1.8 (Định lý Kummer, 1852)',
        theoremStatement:
          'Với mọi số nguyên dương m, n và số nguyên tố p, số mũ đúng v_p(C(m+n, m)) chính bằng số lần nhớ (carries) khi thực hiện phép cộng m + n trong hệ cơ số p.',
        proofOrDerivation:
          'Áp dụng công thức Legendre v_p(k!) = (k - s_p(k))/(p - 1), ta có v_p(C(m+n, m)) = (s_p(m) + s_p(n) - s_p(m+n))/(p - 1). Mỗi phép nhớ ở hàng thứ i làm giảm tổng các chữ số đi đúng (p - 1) đơn vị.',
        latexSnippet: `v_p\\!\\left(\\binom{m+n}{m}\\right) = \\frac{s_p(m) + s_p(n) - s_p(m+n)}{p - 1}`,
        olympiadProblem: {
          source: 'IMO Shortlist 2020, N5',
          statement:
            'Tìm tất cả các hàm cộng tính hoàn toàn f: Z+ -> Z+ sao cho v_p(f(C(2n, n))) ≥ v_p(C(2n, n)) với mọi n và mọi nguyên tố p.',
          hint: 'Khai thác tổng chữ số s_p(2n) khi nhân đôi trong hệ cơ số p.',
        },
      },
      {
        pageNumber: 82,
        headerTitle: 'CHƯƠNG 2. BỔ ĐỀ NÂNG LŨY THỪA (LTE)',
        sectionHeading: '2.1. Định lý LTE chính quy và trường hợp biên p = 2',
        theoremTitle: 'Định lý 2.2 (Bổ đề Lifting The Exponent — LTE)',
        theoremStatement:
          'Cho p là số nguyên tố lẻ, x và y là hai số nguyên không chia hết cho p sao cho p | (x - y). Khi đó với mọi số nguyên dương n, ta luôn có đẳng thức: v_p(x^n - y^n) = v_p(x - y) + v_p(n).',
        proofOrDerivation:
          'Bằng quy nạp theo v_p(n), bước cơ sở chỉ cần chứng minh với n = p: xét khai triển x = y + kp, ta thấy (x^p - y^p)/(x - y) = p·y^(p-1) + p^2·(...) chia hết cho p nhưng không chia hết cho p^2 do p ∤ y.',
        latexSnippet: `p \\mid (x - y), \\; p \\nmid xy \\implies v_p(x^n - y^n) = v_p(x - y) + v_p(n).`,
        olympiadProblem: {
          source: 'IMO 2000, Bài 5',
          statement:
            'Tồn tại hay không số nguyên dương n có đúng 2000 ước nguyên tố phân biệt và n chia hết 2^n + 1?',
          hint: 'Dùng bổ đề LTE với p = 3 và quy nạp từng bước thêm ước nguyên tố mới.',
        },
      },
      {
        pageNumber: 162,
        headerTitle: 'CHƯƠNG 3. ĐỊNH LÝ ZSIGMONDY & ĐA THỨC CHIA ĐƯỜNG TRÒN',
        sectionHeading: '3.2. Sự tồn tại Ước nguyên tố nguyên thủy và 3 Ngoại lệ',
        theoremTitle: 'Định lý 3.4 (Định lý Zsigmondy, 1892)',
        theoremStatement:
          'Cho a > b ≥ 1 là hai số nguyên nguyên tố cùng nhau và n ≥ 2. Khi đó a^n - b^n luôn có ít nhất một ước nguyên tố nguyên thủy (tức là ước nguyên tố p không chia hết a^k - b^k với mọi 1 ≤ k < n), ngoại trừ: (i) n = 2, a + b = 2^m; và (ii) n = 6, a = 2, b = 1.',
        proofOrDerivation:
          'Phân tích a^n - b^n = Π_{d|n} Φ_d(a, b). Nhờ tính chất ước chung lớn nhất gcd(Φ_n(a,b), a^d - b^d) chỉ có thể là ước nguyên tố lớn nhất của n với số mũ tối đa là 1 (theo LTE), ta đánh giá Φ_n(a, b) > p.',
        latexSnippet: `a^n - b^n = \\prod_{d \\mid n} \\Phi_d(a, b), \\quad \\gcd(\\Phi_n(a,b), a^d - b^d) \\mid n.`,
        olympiadProblem: {
          source: 'Balkan MO 2021',
          statement:
            'Giải phương trình trên tập số nguyên dương: 3^x - 5^y = z^2.',
          hint: 'Xét modulo 4 suy ra x chẵn, áp dụng Định lý Zsigmondy cho 3^x - z^2.',
        },
      },
      {
        pageNumber: 240,
        headerTitle: 'CHƯƠNG 4. PHƯƠNG TRÌNH MŨ DIOPHANTINE HIỆN ĐẠI',
        sectionHeading: '4.3. Kết hợp Cấp phần tử (Order) với Định giá p-adic',
        theoremTitle: 'Mệnh đề 4.6 (Ràng buộc đối xứng trong chia hết lũy thừa)',
        theoremStatement:
          'Nếu a^n + b^n chia hết cho a^m + b^m với gcd(a, b) = 1 và n > m ≥ 1, thì n bắt buộc phải là bội lẻ của m (n = k·m với k lẻ) ngoại trừ một số bộ nghiệm nhỏ kiểm tra trực tiếp.',
        proofOrDerivation:
          'Nếu m ≥ 2 và tồn tại ước nguyên tố nguyên thủy p của a^(2m) - b^(2m), thì p | (a^m + b^m) nên p | (a^n + b^n) ⇒ p | (a^(2n) - b^(2n)). Do ord_p(a/b) = 2m nên 2m | 2n nhưng 2m ∤ n, suy ra n/m là số lẻ.',
        latexSnippet: `(a^m + b^m) \\mid (a^n + b^n) \\implies \\operatorname{ord}_p(a b^{-1}) = 2m \\mid 2n.`,
        olympiadProblem: {
          source: 'IMO Shortlist 2022, N7',
          statement:
            'Tìm tất cả các bộ số nguyên dương (a, b, p) với p nguyên tố sao cho a^p + b^p = p!.',
          hint: 'Dùng LTE tại ước nguyên tố p và Zsigmondy để chặn a + b.',
        },
      },
      {
        pageNumber: 302,
        headerTitle: 'CHƯƠNG 5. BỔ ĐỀ HENSEL & PHƯƠNG PHÁP P-ADIC',
        sectionHeading: '5.1. Nâng nghiệm Đa thức modulo p^k',
        theoremTitle: 'Định lý 5.1 (Bổ đề Hensel cho Đa thức hệ số nguyên)',
        theoremStatement:
          'Cho P(x) ∈ Z[x] và r_1 là nghiệm của P(x) ≡ 0 (mod p) sao cho đạo hàm P\'(r_1) ≢ 0 (mod p). Khi đó với mọi k ≥ 1, tồn tại duy nhất r_k (mod p^k) sao cho P(r_k) ≡ 0 (mod p^k) và r_k ≡ r_1 (mod p).',
        proofOrDerivation:
          'Sử dụng khai triển Taylor bậc nhất: P(r_k + t·p^k) ≡ P(r_k) + t·p^k·P\'(r_k) (mod p^(k+1)). Vì gcd(P\'(r_1), p) = 1 nên tồn tại duy nhất t ∈ {0, ..., p-1} triệt tiêu phần dư...',
        latexSnippet: `r_{k+1} \\equiv r_k - P(r_k) \\cdot [P'(r_1)]^{-1} \\pmod{p^{k+1}}.`,
        olympiadProblem: {
          source: 'Romania Master in Mathematics (RMM) 2024',
          statement:
            'Chứng minh đa thức P(x) = x^5 - x - 1 có nghiệm modulo 5^k với mọi k ≥ 1 nhưng không có nghiệm hữu tỉ.',
          hint: 'Mở khóa toàn bộ 340 trang chuyên khảo để xem lời giải chi tiết và file .tex.',
        },
      },
    ],
    reviews: [
      {
        id: 'rev-nt2-1',
        reviewerName: 'TS. Đặng Hùng Thắng',
        role: 'Giảng viên Toán Lý thuyết Số',
        organization: 'Đại học Quốc gia Hà Nội',
        rating: 5,
        date: '01/11/2026',
        verifiedTier: 'master',
        comment:
          'Cuốn chuyên khảo viết về LTE và Zsigmondy đầy đủ và chuẩn xác nhất bằng tiếng Việt hiện nay. Cách trình bày bằng LaTeX sang trọng không thua kém sách của Springer.',
        outcome: 'Tài liệu tham khảo chính cho học phần Lý thuyết Số nâng cao.',
      },
      {
        id: 'rev-nt2-2',
        reviewerName: 'Trần Gia Bảo',
        role: 'Huy chương Bạc IMO 2025',
        organization: 'THPT Chuyên Phan Bội Châu',
        rating: 5,
        date: '03/11/2026',
        verifiedTier: 'master',
        comment:
          'Nhờ cuốn này mà mình nắm vững cách kết hợp Zsigmondy với cấp phần tử (ord_p). Bộ bài tập IMO Shortlist đi kèm bản Master cực kỳ chất lượng.',
        outcome: 'Giải trọn vẹn các bài Diophantine mức độ 8-9/10.',
      },
    ],
  },
  {
    id: 'doc-nt-03',
    code: 'EUL-NT103',
    title: 'Đa thức Số học & Trường Số Đại số Sơ cấp',
    subtitle: 'Bất khả quy, Đa thức Chia đường tròn & Số nguyên Gauss Z[i]',
    authors: ['GS.TS. Nguyễn Hữu Điển', 'TS. Lê Anh Vinh'],
    category: 'Số học',
    level: 'IMO',
    difficulty: 9,
    formats: ['PDF', 'LaTeX Source', 'Combo'],
    pages: 312,
    problemsCount: 175,
    fileSize: '19.2 MB',
    updatedAt: '01/11/2026',
    standardPrice: 205000,
    masterPrice: 315000,
    rating: 4.9,
    reviewsCount: 118,
    downloadsCount: 1410,
    seriesId: 'series-number-theory',
    moduleOrder: 3,
    coverImage: COVER_NUMBER_THEORY,
    spineColor: '#1E1B4B',
    accentColor: '#4F46E5',
    keyTheorems: [
      'Định lý Lagrange & Thặng dư Đa thức',
      'Tiêu chuẩn Eisenstein & Perron',
      'Vành số nguyên Gauss Z[i] & Eisenstein Z[ω]',
      'Đa thức Cyclotomic Φ_n(x)',
      'Tính chất chia hết a - b | P(a) - P(b)',
    ],
    description:
      'Chuyên đề thứ 3 trong Bộ Số học Olympic, tập trung vào giao thoa giữa Đại số Đa thức và Lý thuyết Số: từ tính chất cơ bản a - b | P(a) - P(b) đến sự phân tích duy nhất trong vành số nguyên Gauss Z[i] để giải các bài toán tổng hai chính phương và phương trình Bachet–Mordell.',
    masterBonusItems: [
      'Mã nguồn LaTeX (.tex) + Thư viện hình vẽ lưới số nguyên Gauss Z[i] bằng TikZ',
      'Tuyển tập 45 bài toán Đa thức Số học từ All-Russian Olympiad & China MO',
      'Bản tóm tắt 12 trang các vành Euclid Z[√d] ứng dụng trực tiếp trong phòng thi',
    ],
    frequentlyBoughtWithIds: ['doc-nt-04', 'doc-alg-01'],
    chapters: [
      {
        number: 'Chương 01',
        title: 'Tính chất Số học Cơ sở của Đa thức Hệ số Nguyên Z[x]',
        pageRange: 'Tr. 01 – 68',
        summary:
          'Bổ đề hiệu a - b | P(a) - P(b), điểm bất động chu kỳ của đa thức nguyên và định lý Polya–Szegö.',
        keyTheorems: ['Bổ đề a - b | P(a) - P(b)', 'Định lý chu kỳ nghiệm nguyên'],
        previewPageIndex: 0,
      },
      {
        number: 'Chương 02',
        title: 'Đa thức Modulo p, Định lý Lagrange & Wolstenholme',
        pageRange: 'Tr. 69 – 132',
        summary:
          'Số nghiệm tối đa của đồng dư thức đa thức, đồng nhất thức hệ số và ứng dụng chứng minh Định lý Wolstenholme bậc 3.',
        keyTheorems: ['Định lý Lagrange', 'Định lý Wolstenholme'],
        previewPageIndex: 1,
      },
      {
        number: 'Chương 03',
        title: 'Đa thức Chia đường tròn (Cyclotomic Polynomials) trong Số học',
        pageRange: 'Tr. 133 – 198',
        summary:
          'Tính bất khả quy của Φ_n(x) trên Q[x], cấu trúc ước nguyên tố của Φ_n(a) và ứng dụng tìm ước nguyên tố dạng kn + 1.',
        keyTheorems: ['Tính chất ước nguyên tố p | Φ_n(a) ⇒ p ≡ 1 (mod n)'],
        previewPageIndex: 2,
      },
      {
        number: 'Chương 04',
        title: 'Vành Số nguyên Gauss Z[i] & Định lý Tổng Hai Chính phương',
        pageRange: 'Tr. 199 – 260',
        summary:
          'Phép chia Euclid trên Z[i], phân loại phần tử nguyên tố Gauss và ứng dụng giải phương trình x^2 + y^2 = z^n.',
        keyTheorems: ['Định lý Fermat–Euler về tổng hai bình phương', 'Tính chất UFD của Z[i]'],
        previewPageIndex: 3,
      },
      {
        number: 'Chương 05',
        title: 'Bài toán Phối hợp Đa thức – Số học trong Đề thi IMO gần đây',
        pageRange: 'Tr. 261 – 312',
        summary:
          'Phân tích sâu 50 bài toán kết hợp phương trình hàm trên tập đa thức và điều kiện chia hết số học.',
        keyTheorems: ['Định lý Kobayashi–Hilbert cho tập ước nguyên tố'],
        previewPageIndex: 4,
      },
    ],
    previewPages: [
      {
        pageNumber: 12,
        headerTitle: 'CHƯƠNG 1. ĐA THỨC HỆ SỐ NGUYÊN Z[X]',
        sectionHeading: '1.1. Bổ đề Chia hết Hiệu và Quỹ đạo Tuần hoàn',
        theoremTitle: 'Định lý 1.2 (Độ dài chu kỳ của điểm nguyên dưới ánh xạ P ∈ Z[x])',
        theoremStatement:
          'Cho đa thức P(x) ∈ Z[x] và dãy số nguyên xác định bởi a_{k+1} = P(a_k). Nếu a_n = a_0 với n ≥ 1 nhỏ nhất, thì n chỉ có thể bằng 1 hoặc 2.',
        proofOrDerivation:
          'Ta có a_{k+1} - a_k | P(a_{k+1}) - P(a_k) = a_{k+2} - a_{k+1}. Chuỗi chia hết vòng quanh suy ra |a_{k+1} - a_k| = d không đổi với mọi k. Vì tổng đại số các hiệu bằng 0 nên nếu n > 2 sẽ dẫn đến hai phần tử trùng nhau sớm hơn.',
        latexSnippet: `a_1 - a_0 \\mid a_2 - a_1 \\mid \\dots \\mid a_0 - a_{n-1} \\mid a_1 - a_0 \\implies n \\in \\{1, 2\\}.`,
        olympiadProblem: {
          source: 'IMO 2006, Bài 5',
          statement:
            'Cho đa thức P(x) bậc n > 1 hệ số nguyên. Hỏi đa thức Q(x) = P(P(...P(x)...)) - x có tối đa bao nhiêu nghiệm nguyên?',
          hint: 'Mỗi nghiệm nguyên của Q(x) = 0 tạo thành chu kỳ độ dài 1 hoặc 2 của P(x).',
        },
      },
      {
        pageNumber: 74,
        headerTitle: 'CHƯƠNG 2. ĐỒNG DƯ ĐA THỨC & ĐỊNH LÝ WOLSTENHOLME',
        sectionHeading: '2.2. Khai triển Đa thức đối xứng sơ cấp modulo p^3',
        theoremTitle: 'Định lý 2.5 (Định lý Wolstenholme, 1862)',
        theoremStatement:
          'Với mọi số nguyên tố p ≥ 5, tổng nghịch đảo điều hòa H_{p-1} = 1 + 1/2 + ... + 1/(p-1) luôn chia hết cho p^2 (theo nghĩa tử số tối giản chia hết cho p^2).',
        proofOrDerivation:
          'Xét đa thức f(x) = (x-1)(x-2)...(x-(p-1)) - (x^(p-1) - 1) trên Z_p[x]. Kết hợp biến đổi Vieta và thay x = p vào đồng nhất thức nguyên, ta thu được hệ số bậc nhất chia hết cho p^3.',
        latexSnippet: `\\sum_{k=1}^{p-1} \\frac{1}{k} \\equiv 0 \\pmod{p^2}, \\quad \\binom{2p-1}{p-1} \\equiv 1 \\pmod{p^3}.`,
        olympiadProblem: {
          source: 'ELMO Shortlist 2023',
          statement:
            'Cho p ≥ 5 nguyên tố. Chứng minh rằng tổng 1/(k^2) với k chạy từ 1 đến p-1 chia hết cho p.',
          hint: 'Xem xét hệ số bậc 2 của đa thức f(x) modulo p^2.',
        },
      },
      {
        pageNumber: 145,
        headerTitle: 'CHƯƠNG 3. ĐA THỨC CHIA ĐƯỜNG TRÒN Φ_N(X)',
        sectionHeading: '3.3. Cấu trúc Ước nguyên tố của Giá trị Đa thức Cyclotomic',
        theoremTitle: 'Định lý 3.6 (Ước nguyên tố của Φ_n(a))',
        theoremStatement:
          'Cho số nguyên dương n ≥ 1 và số nguyên a. Nếu p là ước nguyên tố của Φ_n(a), thì hoặc p | n, hoặc p ≡ 1 (mod n). Hơn nữa, nếu p | n thì p là ước nguyên tố lớn nhất của n và v_p(Φ_n(a)) ≤ 1 (với n > 2).',
        proofOrDerivation:
          'Gọi d = ord_p(a). Vì p | Φ_n(a) | (a^n - 1) nên d | n. Nếu d = n thì n | (p - 1) theo Fermat nhỏ, tức p ≡ 1 (mod n). Nếu d < n, dùng LTE cho a^n - 1 = (a^d - 1)^... suy ra p | (n/d).',
        latexSnippet: `p \\mid \\Phi_n(a) \\implies p \\mid n \\quad \\text{hoặc} \\quad p \\equiv 1 \\pmod n.`,
        olympiadProblem: {
          source: 'Japan MO Final 2022',
          statement:
            'Chứng minh với mọi số nguyên dương n, tồn tại vô hạn số nguyên tố p sao cho p ≡ 1 (mod n).',
          hint: 'Xét ước nguyên tố của Φ_n(k·n!) khi k thay đổi.',
        },
      },
      {
        pageNumber: 210,
        headerTitle: 'CHƯƠNG 4. VÀNH SỐ NGUYÊN GAUSS Z[I]',
        sectionHeading: '4.1. Phân tích nhân tử duy nhất và Phương trình Mordell',
        theoremTitle: 'Định lý 4.3 (Tính chất nguyên tố cùng nhau trong Z[i])',
        theoremStatement:
          'Nếu x là số nguyên chẵn và gcd(x, y) = 1 sao cho x^2 + 1 = y^3, thì hai nhân tử (x + i) và (x - i) nguyên tố cùng nhau trong vành Euclid Z[i].',
        proofOrDerivation:
          'Giả sử phần tử nguyên tố Gauss π chia hết cả x + i và x - i. Khi đó π | 2i = (1 + i)^2. Nhưng N(x + i) = x^2 + 1 là số lẻ do x chẵn, mâu thuẫn với N(π) = 2. Do đó x + i = (a + bi)^3 trong Z[i].',
        latexSnippet: `x + i = (a + bi)^3 \\implies 1 = b(3a^2 - b^2) \\implies b = \\pm 1, a = 0.`,
        olympiadProblem: {
          source: 'Taiwan TST 2024',
          statement:
            'Tìm tất cả các nghiệm nguyên của phương trình x^2 + 4 = y^5.',
          hint: 'Tách nhân tử (x + 2i)(x - 2i) = y^5 trong Z[i] và xét tính chẵn lẻ của x.',
        },
      },
      {
        pageNumber: 268,
        headerTitle: 'CHƯƠNG 5. PHƯƠNG TRÌNH HÀM ĐA THỨC – SỐ HỌC',
        sectionHeading: '5.2. Định lý Kobayashi và Ràng buộc Tập Ước Nguyên tố',
        theoremTitle: 'Định lý 5.4 (Ứng dụng Định lý Kobayashi trong IMO)',
        theoremStatement:
          'Nếu S là tập hữu hạn các số nguyên tố và P(x) ∈ Z[x] có ít nhất 2 nghiệm phân biệt trong C, thì tập các số nguyên n sao cho mọi ước nguyên tố của P(n) đều thuộc S là một tập hữu hạn.',
        proofOrDerivation:
          'Đây là hệ quả trực tiếp từ Định lý Thue–Siegel–Roth–Ridout. Trong phạm vi toán sơ cấp Olympic, ta có thể thay thế bằng kỹ thuật chọn bội của lũy thừa nguyên tố p^M với M lớn...',
        latexSnippet: `\\operatorname{rad}(P(n)) \\mid \\prod_{p \\in S} p \\implies |\\{n \\in \\mathbb{Z}\\}| < \\infty.`,
        olympiadProblem: {
          source: 'IMO 2023, Bài 4',
          statement:
            'Bài toán tổng hợp kết nối dãy đa thức và tập ước nguyên tố sinh bởi phép lặp.',
          hint: 'Mở khóa toàn bộ 312 trang chuyên khảo để xem lời giải sơ cấp và mở rộng.',
        },
      },
    ],
    reviews: [
      {
        id: 'rev-nt3-1',
        reviewerName: 'PGS.TS. Phan Thị Hà Dương',
        role: 'Nghiên cứu viên Cao cấp',
        organization: 'Viện Toán học Việt Nam (VAST)',
        rating: 5,
        date: '02/11/2026',
        verifiedTier: 'master',
        comment:
          'Chương 4 về Vành số nguyên Gauss Z[i] viết cực kỳ sư phạm, giúp học sinh phổ thông tiếp cận tư tưởng Đại số Giao hoán một cách tự nhiên mà không bị ngợp bởi lý thuyết.',
        outcome: 'Đưa vào danh mục tài liệu bồi dưỡng Trường Đông Toán học.',
      },
    ],
  },
  {
    id: 'doc-nt-04',
    code: 'EUL-NT104',
    title: 'Phương trình Diophantine Bậc cao & Đường cong Elliptic Sơ cấp',
    subtitle: 'Phương pháp Cực hạn Fermat, Bước nhảy Vieta & Điểm Hữu tỉ trên Đường cong Bậc ba',
    authors: ['TS. Trần Nam Dũng', 'TS. Nguyễn Chu Gia Vượng'],
    category: 'Số học',
    level: 'Đại học',
    difficulty: 10,
    formats: ['PDF', 'LaTeX Source', 'Combo'],
    pages: 380,
    problemsCount: 195,
    fileSize: '24.6 MB',
    updatedAt: '04/11/2026',
    standardPrice: 235000,
    masterPrice: 355000,
    rating: 5.0,
    reviewsCount: 162,
    downloadsCount: 1690,
    isFeatured: true,
    seriesId: 'series-number-theory',
    moduleOrder: 4,
    coverImage: COVER_NUMBER_THEORY,
    spineColor: '#1E1B4B',
    accentColor: '#D97706',
    keyTheorems: [
      'Phương pháp Cực hạn Vô hạn Fermat (Infinite Descent)',
      'Kỹ thuật Bước nhảy Vieta (Vieta Jumping & Root Flipping)',
      'Phương trình Pell Loại I & Loại II',
      'Phép cộng dây cung–tiếp tuyến trên Đường cong Elliptic',
      'Định lý Mordell–Weil sơ cấp',
    ],
    description:
      'Mảnh ghép đỉnh cao hoàn thiện Bộ 4 Chuyên khảo Số học Olympic. Đi từ nghệ thuật Bước nhảy Vieta, hệ phương trình Pell kép đến phương pháp hình học tiếp tuyến–dây cung tìm điểm hữu tỉ trên đường cong bậc ba trong các đề thi IMO bài 3 và bài 6.',
    masterBonusItems: [
      'Mã nguồn LaTeX (.tex) + Toàn bộ hình vẽ đường cong đại số bằng Asymptote vector',
      'Phụ lục độc quyền: Giải tích Diophantine và Định lý Baker về Dạng tuyến tính Logarit',
      'Lời giải chi tiết 35 bài Số học khó nhất lịch sử IMO (P3 & P6 từ 1988 đến 2026)',
    ],
    frequentlyBoughtWithIds: ['doc-nt-01', 'doc-nt-02', 'doc-nt-03'],
    chapters: [
      {
        number: 'Chương 01',
        title: 'Phương pháp Cực hạn Fermat & Bước nhảy Vieta (Root Flipping)',
        pageRange: 'Tr. 01 – 86',
        summary:
          'Phân tích hình học của Bước nhảy Vieta như phép phản xạ qua đường tiệm cận của hyperbol và mở rộng cho bậc 3.',
        keyTheorems: ['Nguyên lý Cực hạn Fermat', 'Bổ đề Phản xạ Nghiệm Vieta'],
        previewPageIndex: 0,
      },
      {
        number: 'Chương 02',
        title: 'Phương trình Pell, Liên phân số & Dãy Lucas–Lehmer',
        pageRange: 'Tr. 87 – 164',
        summary:
          'Cấu trúc nhóm nghiệm của x^2 - dy^2 = 1, phương trình Pell tổng quát x^2 - dy^2 = k và bài toán hệ hai phương trình Pell đồng thời.',
        keyTheorems: ['Định lý Lagrange về liên phân số tuần hoàn', 'Cấu trúc nghiệm Pell'],
        previewPageIndex: 1,
      },
      {
        number: 'Chương 03',
        title: 'Phương trình Bậc Ba & Phép Cộng Điểm trên Đường cong Elliptic',
        pageRange: 'Tr. 165 – 252',
        summary:
          'Phương pháp cát tuyến và tiếp tuyến (Chord-and-Tangent Method) để sinh vô hạn nghiệm hữu tỉ hoặc nguyên từ một nghiệm cơ sở.',
        keyTheorems: ['Luật nhóm trên Đường cong Weierstrass y^2 = x^3 + ax + b'],
        previewPageIndex: 2,
      },
      {
        number: 'Chương 04',
        title: 'Đánh giá Khoảng cách Nghiệm & Bất đẳng thức Số học',
        pageRange: 'Tr. 253 – 320',
        summary:
          'Kỹ thuật kẹp giữa hai lũy thừa liên tiếp (Bounding between consecutive powers) và ứng dụng xấp xỉ Diophantine.',
        keyTheorems: ['Định lý Dirichlet về xấp xỉ hữu tỉ', 'Bất đẳng thức Liouville'],
        previewPageIndex: 3,
      },
      {
        number: 'Chương 05',
        title: 'Đại tuyển tập 35 Bài toán Số học P3/P6 Lịch sử IMO',
        pageRange: 'Tr. 321 – 380',
        summary:
          'Phân tích chiến thuật phòng thi, cách kiếm điểm từng phần (partial marks) và lời giải hoàn chỉnh cho các bài toán huyền thoại.',
        keyTheorems: ['Tổng hợp toàn bộ kỹ thuật Số học Olympic hiện đại'],
        previewPageIndex: 4,
      },
    ],
    previewPages: [
      {
        pageNumber: 22,
        headerTitle: 'CHƯƠNG 1. BƯỚC NHẢY VIETA & HÌNH HỌC HYPERBOL',
        sectionHeading: '1.2. Bản chất Hình học của Vieta Jumping trên Mặt phẳng Tọa độ',
        theoremTitle: 'Định lý 1.5 (Nhóm Tự đẳng cấu của Dạng Toàn phương Nhị nguyên)',
        theoremStatement:
          'Cho phương trình x^2 - kxy + y^2 = c với k, c ∈ Z+. Phép biến đổi tuyến tính T(x, y) = (y, ky - x) là một phép đối hợp bảo toàn giá trị c và đưa mọi nghiệm nguyên dương về một nghiệm cơ sở nằm trong miền cơ bản 0 ≤ x ≤ y ≤ √(c/(2-k)).',
        proofOrDerivation:
          'Trên đồ thị đường cong bậc hai x^2 - kxy + y^2 = c, việc cố định y và thay x bằng nghiệm còn lại x\' = ky - x chính là phép lấy giao điểm thứ hai của đường thẳng ngang với nhánh hyperbol đối diện.',
        latexSnippet: `T: (x, y) \\longmapsto (y, ky - x), \\quad T^2 = \\operatorname{Id}, \\quad \\det(T) = -1.`,
        olympiadProblem: {
          source: 'IMO 2007, Bài 5',
          statement:
            'Cho a, b là hai số nguyên dương sao cho 4ab - 1 chia hết (4a^2 - 1)^2. Chứng minh rằng a = b.',
          hint: 'Đưa về phương trình bậc hai đối xứng theo a, b sau khi biến đổi đồng dư.',
        },
      },
      {
        pageNumber: 96,
        headerTitle: 'CHƯƠNG 2. PHƯƠNG TRÌNH PELL & DÃY TUẦN HOÀN',
        sectionHeading: '2.3. Hệ Phương trình Pell Kép và Kỹ thuật Đồng dư Nội tại',
        theoremTitle: 'Định lý 2.8 (Tính chất đồng dư của Dãy nghiệm Pell)',
        theoremStatement:
          'Cho (x_n, y_n) là dãy nghiệm nguyên dương của phương trình Pell x^2 - dy^2 = 1 sinh bởi nghiệm cơ sở (x_1, y_1). Khi đó với mọi k ≥ 1, ta có x_{2k} ≡ -1 (mod x_k) và y_{2k+1} ≡ (-1)^k (mod x_1 + 1).',
        proofOrDerivation:
          'Sử dụng biểu diễn ma trận hoặc công thức Moivre trên vành Z[√d]: x_n + y_n√d = (x_1 + y_1√d)^n. Từ đó khai triển nhị thức theo lũy thừa của x_k giúp khử các số hạng bậc cao.',
        latexSnippet: `x_n + y_n\\sqrt{d} = (x_1 + y_1\\sqrt{d})^n \\implies x_{2k} = 2x_k^2 - 1 \\equiv -1 \\pmod{x_k}.`,
        olympiadProblem: {
          source: 'Vietnam TST 2023',
          statement:
            'Tìm tất cả các số nguyên dương n sao cho cả 2n + 1 và 3n + 1 đều là các số chính phương và 5n + 3 là số nguyên tố.',
          hint: 'Biểu diễn nghiệm qua dãy Pell của u^2 - 6v^2 = 1 và phân tích nhân tử 5n + 3.',
        },
      },
      {
        pageNumber: 178,
        headerTitle: 'CHƯƠNG 3. PHÉP CỘNG ĐIỂM TRÊN ĐƯỜNG CONG BẬC BA',
        sectionHeading: '3.1. Phương pháp Cát tuyến – Tiếp tuyến (Chord and Tangent)',
        theoremTitle: 'Định lý 3.3 (Sinh vô hạn Nghiệm Hữu tỉ trên Đường cong Elliptic)',
        theoremStatement:
          'Cho đường cong bậc ba C: y^2 = x^3 + ax + b với hệ số hữu tỉ và P(x_0, y_0) ∈ C(Q) là điểm hữu tỉ không phải điểm uốn. Tiếp tuyến với C tại P cắt C tại một điểm hữu tỉ thứ hai P\' = -2P có tọa độ tính tường minh qua đạo hàm.',
        proofOrDerivation:
          'Phương trình tiếp tuyến tại P có hệ số góc λ = (3x_0^2 + a)/(2y_0) ∈ Q. Thay y = λ(x - x_0) + y_0 vào phương trình bậc ba, vì x_0 là nghiệm kép nên theo định lý Vieta, nghiệm thứ ba x_1 = λ^2 - 2x_0 tất yếu là số hữu tỉ.',
        latexSnippet: `\\lambda = \\frac{3x_0^2 + a}{2y_0}, \\quad x_1 = \\lambda^2 - 2x_0 \\in \\mathbb{Q}.`,
        olympiadProblem: {
          source: 'USAJMO / Putnam Classic',
          statement:
            'Chứng minh rằng phương trình x^3 + y^3 = 9 có vô số nghiệm hữu tỉ dương (x, y).',
          hint: 'Xuất phát từ nghiệm (2, 1) và lặp lại phép kẻ tiếp tuyến trên đường cong bậc 3.',
        },
      },
      {
        pageNumber: 264,
        headerTitle: 'CHƯƠNG 4. PHƯƠNG PHÁP KẸP GIỮA HAI LŨY THỪA LIÊN TIẾP',
        sectionHeading: '4.2. Kỹ thuật Đánh giá Bất đẳng thức trong Số học',
        theoremTitle: 'Mệnh đề 4.4 (Nguyên lý Khoảng trống Lũy thừa)',
        theoremStatement:
          'Nếu P(x) là đa thức monic bậc m ≥ 2 hệ số nguyên sao cho P(x) không phải là lũy thừa m của một đa thức bậc nhất, thì với mọi x đủ lớn, P(x) bị kẹp chặt giữa (x + c)^m và (x + c + 1)^m nên không thể là lũy thừa bậc m.',
        proofOrDerivation:
          'Khai triển tiệm cận (x + a_1/m)^m và so sánh hệ số bậc m - 2. Khoảng cách từ P(x) đến lũy thừa bậc m gần nhất có bậc O(x^(m-2)), nhỏ hơn bước nhảy O(x^(m-1)) khi x đủ lớn.',
        latexSnippet: `(x + c)^m < P(x) < (x + c + 1)^m \\quad \\forall x > X_0.`,
        olympiadProblem: {
          source: 'IMO 2006, Bài 4',
          statement:
            'Tìm tất cả các cặp số nguyên (x, y) thỏa mãn 1 + 2^x + 2^(2x+1) = y^2.',
          hint: 'Kẹp y giữa hai biểu thức dạng 2^(x) + k kết hợp phân tích định giá 2-adic.',
        },
      },
      {
        pageNumber: 325,
        headerTitle: 'CHƯƠNG 5. ĐẠI TUYỂN TẬP P3/P6 LỊCH SỬ IMO',
        sectionHeading: '5.1. Giải phẫu các Bài toán Huyền thoại IMO 1988 – 2026',
        theoremTitle: 'Tổng quan Chiến thuật Chinh phục Bài toán Số 6 IMO',
        theoremStatement:
          'Thống kê 38 năm IMO cho thấy 82% bài toán Số học ở vị trí Bài 3 hoặc Bài 6 đều quy về sự kết hợp giữa: (1) Xét ước nguyên tố lớn nhất p | A, (2) So sánh định giá v_p hai vế, và (3) Xây dựng dãy nghiệm giảm vô hạn.',
        proofOrDerivation:
          'Trong chương cuối này, mỗi bài toán được trình bày theo cấu trúc 3 tầng: Ý tưởng trực giác (Motivation) -> Lời giải chuẩn mực chấm thi (Official Solution) -> Bình luận mở rộng (Generalization)...',
        latexSnippet: `\\text{IMO P6 Strategy: } \\quad p_{\\max} \\mid \\Phi_n(x) \\;\\longrightarrow\\; v_p(\\text{LHS}) = v_p(\\text{RHS}).`,
        olympiadProblem: {
          source: 'IMO 2022, Bài 5',
          statement:
            'Tìm tất cả các bộ số nguyên dương (a, b, p) với p nguyên tố sao cho a^p = b! + p.',
          hint: 'Mở khóa toàn bộ 380 trang để sở hữu trọn bộ 4 chuyên đề Số học Olympic.',
        },
      },
    ],
    reviews: [
      {
        id: 'rev-nt4-1',
        reviewerName: 'GS.TSKH. Hà Huy Khoái',
        role: 'Chủ tịch Hội đồng Khoa học',
        organization: 'Viện Nghiên cứu Cao cấp về Toán (VIASM)',
        rating: 5,
        date: '05/11/2026',
        verifiedTier: 'master',
        comment:
          'Một công trình biên soạn công phu hiếm có. Việc đưa ý tưởng hình học của đường cong Elliptic và Hyperbol vào giải thích các bài toán Olympic giúp học sinh nhìn thấy vẻ đẹp thống nhất của Toán học.',
        outcome: 'Ấn phẩm học thuật tiêu biểu của năm.',
      },
    ],
  },
  {
    id: 'doc-seq-01',
    code: 'EUL-AN201',
    title: 'Giải tích Dãy số Thực, Định lý Stolz–Cesàro & Sai phân Hữu hạn',
    subtitle: 'Tốc độ Hội tụ, Dãy co Banach & Cực trị Giải tích trong Kỳ thi VMO / IMO',
    authors: ['PGS.TS. Lê Mậu Hải', 'TS. Nguyễn Tài Chung'],
    category: 'Dãy số & Giải tích',
    level: 'VMO',
    difficulty: 8,
    formats: ['PDF', 'LaTeX Source', 'Combo'],
    pages: 296,
    problemsCount: 180,
    fileSize: '17.5 MB',
    updatedAt: '22/10/2026',
    standardPrice: 195000,
    masterPrice: 295000,
    rating: 4.9,
    reviewsCount: 154,
    downloadsCount: 1780,
    isBestSeller: true,
    seriesId: 'series-analysis-algebra',
    moduleOrder: 1,
    coverImage: COVER_GEOMETRY,
    spineColor: '#0F172A',
    accentColor: '#4F46E5',
    keyTheorems: [
      'Định lý Stolz–Cesàro & Bổ đề Toeplitz',
      'Định lý Điểm bất động Banach (Dãy co)',
      'Định lý Giá trị Trung bình Lagrange cho Dãy truy hồi',
      'Khai triển Tiệm cận bậc hai của Dãy số',
      'Định lý Weierstrass về Dãy đơn điệu bị chặn',
    ],
    description:
      'Giải quyết triệt để câu hỏi Dãy số – Giới hạn luôn xuất hiện trong Ngày 1 kỳ thi HSG Quốc gia (VMO): từ kỹ thuật chia dãy con chẵn lẻ, nguyên lý ánh xạ co Lagrange đến thuật toán tìm tốc độ hội tụ chính xác bằng Định lý Stolz–Cesàro.',
    masterBonusItems: [
      'File mã nguồn LaTeX (.tex) + Đồ thị hội tụ mạng nhện (Cobweb Plot) vẽ bằng PGFPlots',
      'Tuyển tập 100 câu Dãy số từ Đề thi Chọn Đội tuyển các tỉnh/thành & VMO 2010–2026',
      'Bảng công thức khử sai phân chuẩn hóa cho 12 dạng dãy truy hồi phi tuyến',
    ],
    frequentlyBoughtWithIds: ['doc-alg-01', 'doc-latex-01'],
    chapters: [
      {
        number: 'Chương 01',
        title: 'Dãy Đơn điệu, Định lý Weierstrass & Phân tách Dãy con Chẵn–Lẻ',
        pageRange: 'Tr. 01 – 64',
        summary:
          'Xét dấu hiệu x_{n+1} - x_n qua hàm đại diện f(x), kỹ thuật xét hàm nghịch biến qua hai dãy con đơn điệu ngược chiều {x_{2n}} và {x_{2n+1}}.',
        keyTheorems: ['Định lý Weierstrass', 'Định lý hội tụ qua hai dãy con đơn điệu'],
        previewPageIndex: 0,
      },
      {
        number: 'Chương 02',
        title: 'Ánh xạ Co Banach & Ứng dụng Định lý Lagrange trên Đoạn Đóng',
        pageRange: 'Tr. 65 – 126',
        summary:
          'Sử dụng đánh giá |f\'(x)| ≤ q < 1 để chứng minh hội tụ toàn cục và ước lượng sai số cấp số nhân.',
        keyTheorems: ['Nguyên lý ánh xạ co Banach', 'Định lý Lagrange'],
        previewPageIndex: 1,
      },
      {
        number: 'Chương 03',
        title: 'Định lý Stolz–Cesàro & Khai triển Tiệm cận Bậc Cao',
        pageRange: 'Tr. 127 – 198',
        summary:
          'Tìm giới hạn dạng vô định 0/0 và ∞/∞ của dãy số, phương pháp lũy thừa hóa x_{n+1}^k - x_n^k để tìm tốc độ hội tụ chính xác.',
        keyTheorems: ['Định lý Stolz–Cesàro', 'Bổ đề trung bình Cesàro'],
        previewPageIndex: 2,
      },
      {
        number: 'Chương 04',
        title: 'Phương trình Sai phân Tuyến tính, Chuỗi Vô hạn & Tích Vô hạn',
        pageRange: 'Tr. 199 – 250',
        summary:
          'Kỹ thuật biểu diễn phần tử tổng quát thành hiệu sai phân (Telescoping Sum/Product) để tính tổng và giới hạn tích.',
        keyTheorems: ['Phương pháp Abel (Summation by Parts)'],
        previewPageIndex: 3,
      },
      {
        number: 'Chương 05',
        title: 'Giải chi tiết 50 Bài toán Dãy số VMO & TST Chọn lọc',
        pageRange: 'Tr. 251 – 296',
        summary:
          'Phân tích từng bước tìm hàm phụ và số mũ tiệm cận α trong bài toán lim n^α x_n.',
        keyTheorems: ['Quy tắc xác định số mũ tiệm cận α từ khai triển Taylor'],
        previewPageIndex: 4,
      },
    ],
    previewPages: [
      {
        pageNumber: 15,
        headerTitle: 'CHƯƠNG 1. DÃY TRUY HỒI HỘI TỤ & HÀM NGHỊCH BIẾN',
        sectionHeading: '1.2. Kỹ thuật Cặp Dãy con Đơn điệu Ngược chiều',
        theoremTitle: 'Định lý 1.3 (Tiêu chuẩn Hội tụ cho Hàm Truy hồi Nghịch biến)',
        theoremStatement:
          'Cho hàm số f: I -> I liên tục và nghịch biến trên khoảng đóng I, và dãy số x_{n+1} = f(x_n) với x_0 ∈ I. Khi đó hai dãy con {x_{2n}} và {x_{2n+1}} đơn điệu ngược chiều nhau. Dãy {x_n} hội tụ khi và chỉ khi phương trình f(f(x)) = x có nghiệm duy nhất trên đoạn giới hạn.',
        proofOrDerivation:
          'Vì f nghịch biến nên hàm hợp g(x) = f(f(x)) đồng biến trên I. Do đó dãy chẵn x_{2n+2} = g(x_{2n}) và dãy lẻ x_{2n+3} = g(x_{2n+1}) đều là các dãy đơn điệu bị chặn, hội tụ lần lượt về u và v thỏa mãn f(u) = v, f(v) = u.',
        latexSnippet: `f \\text{ nghịch biến} \\implies g(x) = f(f(x)) \\text{ đồng biến} \\implies \\{x_{2n}\\}, \\{x_{2n+1}\\} \\text{ đơn điệu.}`,
        olympiadProblem: {
          source: 'VMO 2023, Bài 1',
          statement:
            'Cho dãy số thực dương x_{n+1} = 1 + 2 / (x_n^2 + 1). Chứng minh dãy số hội tụ và tìm giới hạn đó.',
          hint: 'Khảo sát hiệu g(x) - x = f(f(x)) - x trên khoảng (1, 3).',
        },
      },
      {
        pageNumber: 72,
        headerTitle: 'CHƯƠNG 2. ÁNH XẠ CO & ĐỊNH LÝ LAGRANGE',
        sectionHeading: '2.1. Đánh giá Đạo hàm trên Miền Bất biến Thu hẹp',
        theoremTitle: 'Định lý 2.1 (Định lý Điểm bất động Banach trên R)',
        theoremStatement:
          'Nếu tồn tại đoạn đóng [a, b] sao cho f([a, b]) ⊆ [a, b] và |f\'(x)| ≤ q < 1 với mọi x ∈ [a, b], thì phương trình f(x) = x có duy nhất nghiệm L ∈ [a, b] và |x_n - L| ≤ q^n |x_0 - L|.',
        proofOrDerivation:
          'Áp dụng định lý giá trị trung bình Lagrange trên đoạn nối x_{n-1} và L: |x_n - L| = |f(x_{n-1}) - f(L)| = |f\'(c_n)| · |x_{n-1} - L| ≤ q |x_{n-1} - L|. Lặp lại n lần suy ra tốc độ hội tụ hàm mũ.',
        latexSnippet: `|x_n - L| = |f(x_{n-1}) - f(L)| \\le q |x_{n-1} - L| \\le q^n |x_0 - L|.`,
        olympiadProblem: {
          source: 'VMO 2020, Bài 1',
          statement:
            'Xét sự hội tụ của dãy x_{n+1} = ln(e + x_n^2) / 2 với x_1 = 2020.',
          hint: 'Chứng minh từ n ≥ 3 trở đi, x_n rơi vào đoạn [1, 2] nơi |f\'(x)| ≤ 2/(e+1) < 1.',
        },
      },
      {
        pageNumber: 138,
        headerTitle: 'CHƯƠNG 3. ĐỊNH LÝ STOLZ–CESÀRO & TỐC ĐỘ HỘI TỤ',
        sectionHeading: '3.2. Kỹ thuật Lũy thừa hóa Tìm Tiệm cận Dãy dừng',
        theoremTitle: 'Định lý 3.5 (Công thức Tiệm cận Tổng quát cho Dãy Tiếp xúc)',
        theoremStatement:
          'Giả sử dãy dương x_n -> 0 thỏa mãn khai triển x_{n+1} = x_n - c · x_n^(k+1) + o(x_n^(k+1)) với c > 0 và k > 0. Khi đó ta luôn có giới hạn: lim_{n->∞} (n · x_n^k) = 1 / (k · c).',
        proofOrDerivation:
          'Xét hiệu nghịch đảo lũy thừa: 1/x_{n+1}^k - 1/x_n^k = (1/x_n^k) · [(1 - c x_n^k + o(x_n^k))^(-k) - 1] = k·c + o(1) khi n -> ∞. Áp dụng định lý Stolz–Cesàro cho dãy (1/x_n^k) chia cho n ta được kết quả.',
        latexSnippet: `x_{n+1} = x_n - c x_n^{k+1} + o(x_n^{k+1}) \\implies \\lim_{n\\to\\infty} n x_n^k = \\frac{1}{kc}.`,
        olympiadProblem: {
          source: 'VMO 2024, Bài 1',
          statement:
            'Cho x_1 = 1 và x_{n+1} = sin(x_n) với mọi n ≥ 1. Tính giới hạn lim_{n->∞} (√n · x_n).',
          hint: 'Khai triển sin(x) = x - x^3/6 + o(x^3), áp dụng Định lý 3.5 với k = 2, c = 1/6.',
        },
      },
      {
        pageNumber: 205,
        headerTitle: 'CHƯƠNG 4. PHÉP BIẾN ĐỔI ABEL & SAI PHÂN HỮU HẠN',
        sectionHeading: '4.1. Tổng từng phần Abel (Summation by Parts)',
        theoremTitle: 'Định lý 4.2 (Đồng nhất thức Tổng từng phần Abel)',
        theoremStatement:
          'Với hai dãy số thực {a_k} và {b_k}, đặt B_k = b_1 + b_2 + ... + b_k. Khi đó tổng Σ_{k=1}^n a_k b_k = a_n B_n - Σ_{k=1}^{n-1} B_k (a_{k+1} - a_k).',
        proofOrDerivation:
          'Thay b_k = B_k - B_{k-1} (với B_0 = 0) vào tổng và nhóm lại các hệ số của B_k. Đây là phiên bản rời rạc hoàn hảo của công thức tích phân từng phần trong giải tích.',
        latexSnippet: `\\sum_{k=1}^n a_k b_k = a_n B_n - \\sum_{k=1}^{n-1} B_k (a_{k+1} - a_k).`,
        olympiadProblem: {
          source: 'Putnam Mathematical Competition',
          statement:
            'Chứng minh sự hội tụ và ước lượng tổng Σ sin(k)/k thông qua tiêu chuẩn Dirichlet.',
          hint: 'Chặn dãy tổng riêng B_k = Σ sin(j) bằng nhân tử sin(1/2).',
        },
      },
      {
        pageNumber: 256,
        headerTitle: 'CHƯƠNG 5. TUYỂN TẬP LỜI GIẢI DÃY SỐ VMO & TST',
        sectionHeading: '5.1. Chiến lược 3 Bước Lấy Trọn Điểm Câu Giải tích Ngày 1',
        theoremTitle: 'Phân tích Sai lầm Thường gặp khi Áp dụng Định lý Stolz',
        theoremStatement:
          'Để áp dụng Định lý Stolz–Cesàro cho thương A_n / B_n, điều kiện bắt buộc là mẫu số {B_n} phải đơn điệu tăng nghiêm ngặt và tiến ra +∞ (hoặc cả tử và mẫu tiến về 0 và B_n đơn điệu nghiêm ngặt).',
        proofOrDerivation:
          'Trong bài thi VMO, rất nhiều thí sinh bị trừ điểm trình bày vì quên kiểm tra tính đơn điệu nghiêm ngặt của mẫu số hoặc áp dụng ngược chiều...',
        latexSnippet: `\\lim_{n\\to\\infty} \\frac{A_{n+1} - A_n}{B_{n+1} - B_n} = L \\implies \\lim_{n\\to\\infty} \\frac{A_n}{B_n} = L.`,
        olympiadProblem: {
          source: 'Đề luyện tập VMO 2026 — Đề số 08',
          statement:
            'Cho dãy số a_{n+1} = a_n + a_n^2 / n^2. Chứng minh dãy có giới hạn hữu hạn và tìm tiệm cận của L - a_n.',
          hint: 'Mở khóa toàn bộ 296 trang chuyên khảo để đọc lời giải và tải file LaTeX.',
        },
      },
    ],
    reviews: [
      {
        id: 'rev-seq-1',
        reviewerName: 'Thầy Võ Quốc Bá Cẩn',
        role: 'Chuyên gia Bồi dưỡng Toán Olympic',
        organization: 'CLB Toán học Hà Nội',
        rating: 5,
        date: '26/10/2026',
        verifiedTier: 'master',
        comment:
          'Chương 3 về Định lý Stolz–Cesàro và kỹ thuật lũy thừa hóa được hệ thống hóa cực kỳ rõ ràng. Học sinh đọc xong có thể giải quyết ngay mọi bài tìm lim n^α x_n trong đề VMO.',
        outcome: '100% học sinh trong nhóm đội tuyển làm trọn điểm câu Dãy số.',
      },
    ],
  },
  {
    id: 'doc-alg-01',
    code: 'EUL-AL202',
    title: 'Phương trình Hàm & Đa thức trên Trường Số Thực',
    subtitle: 'Phép thế Độc đạo, Tính Đơn ánh–Toàn ánh, Phương trình Cauchy & Đa thức Bất khả quy',
    authors: ['TS. Nguyễn Trọng Tuấn', 'ThS. Lê Phúc Lữ'],
    category: 'Đại số',
    level: 'IMO',
    difficulty: 9,
    formats: ['PDF', 'LaTeX Source', 'Combo'],
    pages: 348,
    problemsCount: 225,
    fileSize: '20.8 MB',
    updatedAt: '30/10/2026',
    standardPrice: 215000,
    masterPrice: 325000,
    rating: 4.9,
    reviewsCount: 172,
    downloadsCount: 1840,
    seriesId: 'series-analysis-algebra',
    moduleOrder: 2,
    coverImage: COVER_GEOMETRY,
    spineColor: '#1E293B',
    accentColor: '#D97706',
    keyTheorems: [
      'Phương trình hàm Cauchy & Định lý Darboux',
      'Kỹ thuật Khử Đối xứng & Đạo hàm Sai phân',
      'Định lý Cơ bản của Đại số & Công thức Nội suy Lagrange',
      'Định lý Mason–Stothers cho Đa thức',
      'Biểu diễn Đa thức Dương (Định lý Pólya & Hilbert 17)',
    ],
    description:
      'Chuyên khảo Đại số toàn diện cho cấp độ VMO và IMO: giải mã nghệ thuật biến đổi Phương trình Hàm trên R, Q, Z+ (từ kỹ thuật khai thác tính đơn ánh, toàn ánh, điểm bất động đến phương pháp sai phân bậc hai) cùng lý thuyết Đa thức nâng cao.',
    masterBonusItems: [
      'Mã nguồn LaTeX (.tex) + Bảng phân loại 36 mô-típ Phương trình Hàm IMO (1990–2026)',
      'Bộ đề 75 bài toán Phương trình Hàm có nghiệm kỳ dị (Pathological Solutions & Hamel Basis)',
      'Sổ tay tra cứu nhanh Công thức Nội suy Lagrange & Đa thức Chebyshev T_n(x)',
    ],
    frequentlyBoughtWithIds: ['doc-seq-01', 'doc-nt-03'],
    chapters: [
      {
        number: 'Chương 01',
        title: 'Kỹ thuật Cơ bản: Tính Đơn ánh, Toàn ánh, Đối hợp & Điểm Bất động',
        pageRange: 'Tr. 01 – 74',
        summary:
          'Cách nhận diện phép thế triệt tiêu biến, ép tính đơn ánh f(a)=f(b)=>a=b để khử hàm lồng nhau f(f(x)).',
        keyTheorems: ['Bổ đề composition đơn ánh – toàn ánh', 'Phương trình đối hợp f(f(x)) = x'],
        previewPageIndex: 0,
      },
      {
        number: 'Chương 02',
        title: 'Phương trình Hàm Cauchy & Các Điều kiện Chính quy (Bị chặn, Đơn điệu)',
        pageRange: 'Tr. 75 – 148',
        summary:
          'Mở rộng từ Q lên R bằng tính đơn điệu, tính dương trên nửa trục hoặc điều kiện f(x^2) = f(x)^2.',
        keyTheorems: ['Định lý Darboux–Ostrowski', 'Định lý tự đồng cấu cứng của trường R'],
        previewPageIndex: 1,
      },
      {
        number: 'Chương 03',
        title: 'Kỹ thuật Sai phân Đối xứng & Tuyến tính hóa Phương trình Hàm',
        pageRange: 'Tr. 149 – 216',
        summary:
          'Sử dụng biểu thức D(x, y) = f(x + y) - f(x) - f(y) và tính chất bắc cầu để quy phương trình phi tuyến về hàm cộng tính.',
        keyTheorems: ['Bổ đề Hosszú–Gluskin', 'Phương pháp đạo hàm rời rạc'],
        previewPageIndex: 2,
      },
      {
        number: 'Chương 04',
        title: 'Đa thức Chebyshev, Nội suy Lagrange & Cực trị Đa thức',
        pageRange: 'Tr. 217 – 288',
        summary:
          'Ứng dụng công thức nội suy Lagrange tại các nút cos(kπ/n) để chặn hệ số đa thức theo chuẩn sup.',
        keyTheorems: ['Định lý cực trị Chebyshev', 'Công thức nội suy Lagrange'],
        previewPageIndex: 3,
      },
      {
        number: 'Chương 05',
        title: 'Phương trình Hàm Đa thức & Tuyển tập IMO Shortlist Algebra',
        pageRange: 'Tr. 289 – 348',
        summary:
          'Phân tích bậc, hệ số cao nhất, tập nghiệm phức và định lý Mason–Stothers cho phương trình P(x) + Q(x) = R(x).',
        keyTheorems: ['Định lý Mason–Stothers (ABC cho đa thức)'],
        previewPageIndex: 4,
      },
    ],
    previewPages: [
      {
        pageNumber: 20,
        headerTitle: 'CHƯƠNG 1. ĐƠN ÁNH, TOÀN ÁNH & HÀM LỒNG NHAU',
        sectionHeading: '1.3. Chiến thuật Phá vỡ Hàm Hợp f(g(x)) bằng Tính Đơn ánh',
        theoremTitle: 'Mệnh đề 1.6 (Nguyên lý Truyền Tính chất qua Hàm Hợp)',
        theoremStatement:
          'Cho hàm số f: R -> R. Nếu f(u(x, y)) = v(x, y) mà vế phải v(x, y) là toàn ánh trên R, thì f là toàn ánh. Ngược lại, nếu từ f(a) = f(b) suy ra được biểu thức đối xứng buộc a = b, thì f là đơn ánh.',
        proofOrDerivation:
          'Khi f đã đơn ánh, mọi đẳng thức dạng f(A(x, y)) = f(B(x, y)) lập tức suy biến thành phương trình đại số tường minh A(x, y) = B(x, y) không còn bóng dáng hàm lồng nhau.',
        latexSnippet: `f \\text{ đơn ánh} \\implies \\big[ f(A(x,y)) = f(B(x,y)) \\iff A(x,y) = B(x,y) \\big].`,
        olympiadProblem: {
          source: 'IMO 2017, Bài 2',
          statement:
            'Tìm tất cả các hàm số f: R -> R sao cho f(f(x)f(y)) + f(x + y) = f(xy), ∀x, y ∈ R.',
          hint: 'Tìm điểm không z sao cho f(z) = 0 trước khi xét tính đơn ánh tại 0.',
        },
      },
      {
        pageNumber: 88,
        headerTitle: 'CHƯƠNG 2. PHƯƠNG TRÌNH CAUCHY & TÍNH CHÍNH QUY',
        sectionHeading: '2.2. Sự Cứng nhắc của Trường Số thực R (Rigidity of R)',
        theoremTitle: 'Định lý 2.4 (Tự đồng cấu của Trường Số thực R)',
        theoremStatement:
          'Nếu hàm số f: R -> R đồng thời cộng tính f(x + y) = f(x) + f(y) và nhân tính f(xy) = f(x)f(y) với mọi x, y ∈ R, thì hoặc f(x) ≡ 0, hoặc f(x) = x với mọi x ∈ R (không cần giả thiết liên tục).',
        proofOrDerivation:
          'Với mọi u ≥ 0, tồn tại t ∈ R sao cho u = t^2. Khi đó f(u) = f(t^2) = [f(t)]^2 ≥ 0. Do f cộng tính nên x > y kéo theo f(x) - f(y) = f(x - y) ≥ 0, tức f là hàm đồng biến trên R, kết hợp f(q) = q trên Q suy ra f(x) = x.',
        latexSnippet: `x \\ge y \\implies x - y = t^2 \\implies f(x) - f(y) = [f(t)]^2 \\ge 0.`,
        olympiadProblem: {
          source: 'IMO 2015, Bài 5',
          statement:
            'Tìm tất cả các hàm f: R -> R thỏa mãn f(x + f(x + y)) + f(xy) = x + f(x + y) + yf(x).',
          hint: 'Chứng minh f(0) = 0, f(1) = 1 và kiểm tra hai nghiệm f(x) = x, f(x) = 2 - x.',
        },
      },
      {
        pageNumber: 158,
        headerTitle: 'CHƯƠNG 3. KỸ THUẬT SAI PHÂN ĐỐI XỨNG',
        sectionHeading: '3.1. Toán tử Sai phân Cauchy D(x, y) = f(x+y) - f(x) - f(y)',
        theoremTitle: 'Bổ đề 3.2 (Đồng nhất thức Bắc cầu Cocycle)',
        theoremStatement:
          'Với mọi hàm số f: R -> R, toán tử sai phân hai biến D(x, y) = f(x + y) - f(x) - f(y) luôn thỏa mãn hệ thức bắc cầu: D(x, y) + D(x + y, z) = D(y, z) + D(x, y + z).',
        proofOrDerivation:
          'Cả hai vế khi khai triển đều bằng đúng f(x + y + z) - f(x) - f(y) - f(z). Kỹ thuật này cực kỳ lợi hại khi giả thiết bài toán cho phép đánh giá D(x, y) phụ thuộc vào tích xy.',
        latexSnippet: `D(x, y) + D(x+y, z) = D(y, z) + D(x, y+z) = f(x+y+z) - f(x) - f(y) - f(z).`,
        olympiadProblem: {
          source: 'IMO Shortlist 2021, A6',
          statement:
            'Tìm tất cả các hàm f: R -> R sao cho f(x + y) - f(x) - f(y) chỉ nhận giá trị trong tập {0, 1}.',
          hint: 'Sử dụng đồng nhất thức cocycle và phép nhân đôi đối số.',
        },
      },
      {
        pageNumber: 226,
        headerTitle: 'CHƯƠNG 4. ĐA THỨC CHEBYSHEV & NỘI SUY LAGRANGE',
        sectionHeading: '4.2. Định lý Cực trị Chebyshev trên Đoạn [-1, 1]',
        theoremTitle: 'Định lý 4.5 (Tính chất Cực tiểu Chuẩn của Đa thức Chebyshev)',
        theoremStatement:
          'Trong tất cả các đa thức thực bậc n có hệ số cao nhất bằng 1, đa thức chuẩn hóa 2^(1-n) T_n(x) có giá trị tuyệt đối lớn nhất trên đoạn [-1, 1] đạt mức nhỏ nhất, bằng đúng 2^(1-n).',
        proofOrDerivation:
          'Giả sử tồn tại đa thức monic P(x) có max_{[-1,1]} |P(x)| < 2^(1-n). Xét hiệu Q(x) = 2^(1-n) T_n(x) - P(x) có bậc ≤ n - 1 nhưng đổi dấu đan xen tại n + 1 điểm cực trị cos(kπ/n), suy ra Q(x) có ít nhất n nghiệm (vô lý).',
        latexSnippet: `\\max_{x \\in [-1, 1]} |P(x)| \\ge \\frac{1}{2^{n-1}}, \\quad \\forall P(x) = x^n + a_{n-1}x^{n-1} + \\dots + a_0.`,
        olympiadProblem: {
          source: 'VMO 2019, Bài 5',
          statement:
            'Cho đa thức P(x) bậc 3 thỏa mãn |P(x)| ≤ 1 với mọi x ∈ [-1, 1]. Chứng minh hệ số bậc ba |a| ≤ 4.',
          hint: 'Nội suy tại 4 điểm cos(kπ/3) là x = -1, -1/2, 1/2, 1.',
        },
      },
      {
        pageNumber: 294,
        headerTitle: 'CHƯƠNG 5. ĐỊNH LÝ MASON–STOTHERS CHO ĐA THỨC',
        sectionHeading: '5.1. Giả thuyết ABC trên Vành Đa thức C[x]',
        theoremTitle: 'Định lý 5.2 (Định lý Mason–Stothers, 1981)',
        theoremStatement:
          'Cho A(x), B(x), C(x) ∈ C[x] là ba đa thức khác hằng số, nguyên tố cùng nhau từng đôi một sao cho A(x) + B(x) = C(x). Khi đó max{deg A, deg B, deg C} ≤ deg(rad(A·B·C)) - 1.',
        proofOrDerivation:
          'Lấy đạo hàm логарит của đồng nhất thức A/C + B/C = 1 và sử dụng định thức Wronskian W(A, B) = A\'B - AB\' chia hết cho nhân tử lặp của A, B, C...',
        latexSnippet: `\\max(\\deg A, \\deg B, \\deg C) \\le n_0(ABC) - 1.`,
        olympiadProblem: {
          source: 'Putnam & IMO Shortlist Classic',
          statement:
            'Chứng minh định lý lớn Fermat cho đa thức: P(x)^n + Q(x)^n = R(x)^n không có nghiệm đa thức khác hằng khi n ≥ 3.',
          hint: 'Mở khóa toàn bộ 348 trang chuyên khảo để đọc lời giải và tải mã nguồn LaTeX.',
        },
      },
    ],
    reviews: [
      {
        id: 'rev-alg-1',
        reviewerName: 'ThS. Trần Quốc Luật',
        role: 'Giáo viên Chuyên Toán',
        organization: 'THPT Chuyên Hà Tĩnh',
        rating: 5,
        date: '02/11/2026',
        verifiedTier: 'master',
        comment:
          'Bảng phân loại 36 mô-típ Phương trình Hàm đi kèm bản Master cực kỳ giá trị. Các phép thế được giải thích rõ cơ sở tư duy chứ không phải "từ trên trời rơi xuống".',
        outcome: 'Tài liệu gối đầu giường cho mảng Đại số Olympic.',
      },
    ],
  },
  {
    id: 'doc-comb-01',
    code: 'EUL-CB301',
    title: 'Tổ hợp Cực trị, Lý thuyết Đồ thị & Phương pháp Đại số hóa',
    subtitle: 'Định lý Turán, Ramsey, Bất biến–Đơn biến & Đa thức Tổ hợp Alon',
    authors: ['GS.TSKH. Vũ Đình Hòa', 'TS. Phạm Tuấn Huy'],
    category: 'Tổ hợp',
    level: 'IMO',
    difficulty: 9,
    formats: ['PDF', 'LaTeX Source', 'Combo'],
    pages: 364,
    problemsCount: 205,
    fileSize: '23.0 MB',
    updatedAt: '02/11/2026',
    standardPrice: 225000,
    masterPrice: 335000,
    rating: 4.9,
    reviewsCount: 209,
    downloadsCount: 2150,
    isBestSeller: true,
    seriesId: 'series-comb-geom-latex',
    moduleOrder: 1,
    coverImage: COVER_COMBINATORICS,
    spineColor: '#090D16',
    accentColor: '#F59E0B',
    keyTheorems: [
      'Định lý Mantel–Turán về Đồ thị Không chứa K_{r+1}',
      'Bất đẳng thức Kövári–Sós–Turán (Đồ thị không chứa C_4)',
      'Định lý Tổ hợp Nullstellensatz (Noga Alon)',
      'Phương pháp Đếm bằng Hai cách & Kỳ vọng Tuyến tính',
      'Nguyên lý Bất biến (Invariants) & Đơn biến (Monovariants)',
    ],
    description:
      'Chuyên khảo Tổ hợp hiện đại giải quyết bài toán khó nhất trong các kỳ thi Olympic: từ kỹ thuật Đếm bằng hai cách (Double Counting) kết hợp Jensen, Lý thuyết Đồ thị cực trị Turán–Ramsey đến công cụ sắc bén Combinatorial Nullstellensatz và Phương pháp Xác suất.',
    masterBonusItems: [
      'Mã nguồn LaTeX (.tex) + Bộ 60 hình vẽ Đồ thị & Lưới ô vuông bằng TikZ',
      'Chuyên đề chuyên sâu: Phương pháp Xác suất (Probabilistic Method — Paul Erdős)',
      'Lời giải 65 bài Tổ hợp IMO & RMM kèm phân tích cách xây dựng cấu hình chặt',
    ],
    frequentlyBoughtWithIds: ['doc-geom-01', 'doc-latex-01'],
    chapters: [
      {
        number: 'Chương 01',
        title: 'Đếm Bằng Hai Cách (Double Counting) & Đánh giá Toàn phương–Jensen',
        pageRange: 'Tr. 01 – 76',
        summary:
          'Xây dựng bảng liên thuộc (Incidence Matrix) giữa hai tập hợp và đếm số cặp (v, e) hoặc bộ ba anh em (cherries) trong cấu hình tổ hợp.',
        keyTheorems: ['Bất đẳng thức Cauchy–Schwarz cho tổng bậc', 'Bổ đề Corrádi'],
        previewPageIndex: 0,
      },
      {
        number: 'Chương 02',
        title: 'Lý thuyết Đồ thị Cực trị: Định lý Mantel, Turán & Zarankiewicz',
        pageRange: 'Tr. 77 – 156',
        summary:
          'Chặn số cạnh tối đa của đồ thị không chứa đồ thị con cấm (Forbidden Subgraphs), chứng minh quy nạp, Zykov symmetrization và xác suất.',
        keyTheorems: ['Định lý Turán', 'Định lý Kövári–Sós–Turán'],
        previewPageIndex: 1,
      },
      {
        number: 'Chương 03',
        title: 'Bất biến, Đơn biến & Trò chơi Tổ hợp trên Bảng Ô vuông',
        pageRange: 'Tr. 157 – 228',
        summary:
          'Thiết kế hàm thế năng (Potential Function), tô màu đa thức và lát gạch bằng nghiệm phức của đơn vị.',
        keyTheorems: ['Nguyên lý Đơn biến Hữu hạn', 'Định lý Conway về lát gạch'],
        previewPageIndex: 2,
      },
      {
        number: 'Chương 04',
        title: 'Phương pháp Đa thức & Định lý Combinatorial Nullstellensatz',
        pageRange: 'Tr. 229 – 302',
        summary:
          'Biến bài toán tổ hợp và phủ siêu phẳng thành bài toán kiểm tra hệ số bậc cao nhất của đa thức nhiều biến khác 0.',
        keyTheorems: ['Định lý Alon (Combinatorial Nullstellensatz)', 'Định lý Cauchy–Davenport'],
        previewPageIndex: 3,
      },
      {
        number: 'Chương 05',
        title: 'Phương pháp Xác suất & Kỳ vọng Tuyến tính trong Toán Olympic',
        pageRange: 'Tr. 303 – 364',
        summary:
          'Chứng minh sự tồn tại của cấu hình tốt bằng cách chỉ ra kỳ vọng E[X] ≥ k hoặc xác suất P(A) > 0.',
        keyTheorems: ['Bất đẳng thức Caro–Wei', 'Phương pháp Xóa bỏ (Alteration Method)'],
        previewPageIndex: 4,
      },
    ],
    previewPages: [
      {
        pageNumber: 19,
        headerTitle: 'CHƯƠNG 1. ĐẾM BẰNG HAI CÁCH & MA TRẬN LIÊN THUỘC',
        sectionHeading: '1.2. Đếm Bộ ba Liên thuộc và Bất đẳng thức Kövári–Sós–Turán',
        theoremTitle: 'Định lý 1.4 (Chặn trên Số cạnh của Đồ thị Không chứa Chu trình C_4)',
        theoremStatement:
          'Nếu đồ thị đơn G có n đỉnh không chứa bất kỳ chu trình độ dài 4 (C_4) nào, thì số cạnh e(G) thỏa mãn bất đẳng thức: e(G) ≤ (n/4) · (1 + √(4n - 3)).',
        proofOrDerivation:
          'Đếm số bộ ba (u, {v, w}) trong đó u kề với cả v và w. Do G không chứa C_4 nên mỗi cặp đỉnh {v, w} có tối đa 1 đỉnh chung u. Do đó Σ_{u∈V} C(deg(u), 2) ≤ C(n, 2). Áp dụng bất đẳng thức Jensen cho hàm lồi f(x) = x(x-1)/2 ta suy ra đpcm.',
        latexSnippet: `\\sum_{u \\in V} \\binom{d(u)}{2} \\le \\binom{n}{2} \\implies e(G) \\le \\frac{n}{4}\\left(1 + \\sqrt{4n-3}\\right).`,
        olympiadProblem: {
          source: 'IMO 1998, Bài 2',
          statement:
            'Trong một cuộc thi có a thí sinh và b giám khảo (b ≥ 3 lẻ). Biết mỗi cặp giám khảo chấm giống nhau tối đa k thí sinh. Chứng minh k/a ≥ (b-1)/(2b).',
          hint: 'Đếm số bộ ba (thí sinh, giám khảo 1, giám khảo 2) có cùng kết quả chấm.',
        },
      },
      {
        pageNumber: 92,
        headerTitle: 'CHƯƠNG 2. ĐỒ THỊ CỰC TRỊ & ĐỊNH LÝ TURÁN',
        sectionHeading: '2.1. Định lý Turán và Phép Đối xứng hóa Zykov',
        theoremTitle: 'Định lý 2.3 (Định lý Turán, 1941)',
        theoremStatement:
          'Trong tất cả các đồ thị đơn n đỉnh không chứa đồ thị đầy đủ K_{r+1}, đồ thị phân r-phía cân bằng T(n, r) có số cạnh lớn nhất. Cụ thể: e(G) ≤ (1 - 1/r) · (n^2 / 2).',
        proofOrDerivation:
          'Sử dụng phương pháp xác suất Caro–Wei: chọn một hoán vị ngẫu nhiên các đỉnh và lấy tập độc lập I gồm các đỉnh xuất hiện trước mọi hàng xóm của nó. Trong K_{r+1}-free, bằng quy nạp theo r hoặc bất đẳng thức Cauchy, ta thu được chặn chặt.',
        latexSnippet: `G \\not\\supset K_{r+1} \\implies e(G) \\le e(T(n,r)) \\le \\left(1 - \\frac{1}{r}\\right)\\frac{n^2}{2}.`,
        olympiadProblem: {
          source: 'VMO 2022, Bài 7',
          statement:
            'Cho đồ thị G có 2n đỉnh không chứa K_4. Tìm số lượng tam giác lớn nhất có thể có trong G.',
          hint: 'Phân hoạch theo bậc lớn nhất và quy về đồ thị Turán 3-phía T(2n, 3).',
        },
      },
      {
        pageNumber: 170,
        headerTitle: 'CHƯƠNG 3. BẤT BIẾN & HÀM THẾ NĂNG ĐƠN BIẾN',
        sectionHeading: '3.3. Thiết kế Hàm Trọng số Bất biến trên Lưới Vô hạn',
        theoremTitle: 'Bài toán Kinh điển: Quân Cờ Phản xã (Kontsevich Pebbling)',
        theoremStatement:
          'Trên góc phần tư nguyên không âm Z_{≥0}^2, ban đầu có 1 quân cờ tại (0, 0), (1, 0), (0, 1). Mỗi bước cho phép nhảy một quân tại (x, y) thành hai quân tại (x+1, y) và (x, y+1) nếu cả hai ô này đang trống. Chứng minh không bao giờ giải phóng hết cả 3 ô ban đầu.',
        proofOrDerivation:
          'Gán cho mỗi ô (x, y) trọng số w(x, y) = 2^(-x-y). Khi đó mỗi phép biến đổi giữ nguyên tổng trọng số w(x, y) = w(x+1, y) + w(x, y+1). Tổng trọng số toàn bộ bảng là Σ 2^(-x-y) = 4, trong khi 3 ô đầu đã chiếm 1 + 1/2 + 1/2 = 2...',
        latexSnippet: `w(x,y) = 2^{-(x+y)} \\implies w(x,y) = w(x+1,y) + w(x,y+1), \\quad \\sum_{x,y\\ge 0} w(x,y) = 4.`,
        olympiadProblem: {
          source: 'IMO 2021, Bài 5',
          statement:
            'Bài toán hai con sóc phân bổ hạt dẻ trên vòng tròn theo thứ tự khoảng cách.',
          hint: 'Xây dựng bất biến thứ tự tương đối trên các cung tròn.',
        },
      },
      {
        pageNumber: 244,
        headerTitle: 'CHƯƠNG 4. COMBINATORIAL NULLSTELLENSATZ',
        sectionHeading: '4.1. Định lý Không điểm Tổ hợp của Noga Alon (1999)',
        theoremTitle: 'Định lý 4.1 (Combinatorial Nullstellensatz)',
        theoremStatement:
          'Cho F là một trường và P(x_1, ..., x_n) ∈ F[x_1, ..., x_n] có bậc bằng t_1 + ... + t_n, trong đó hệ số của đơn thức x_1^(t_1) ... x_n^(t_n) khác 0. Khi đó với mọi tập con S_i ⊆ F có |S_i| > t_i, luôn tồn tại (s_1, ..., s_n) ∈ S_1 × ... × S_n sao cho P(s_1, ..., s_n) ≠ 0.',
        proofOrDerivation:
          'Bằng phép chia đa thức cho g_i(x_i) = Π_{s∈S_i} (x_i - s), nếu P triệt tiêu trên toàn bộ lưới S_1 × ... × S_n thì phần dư sau khi hạ bậc phải đồng nhất bằng 0, mâu thuẫn với hệ số bậc cao nhất khác 0.',
        latexSnippet: `[x_1^{t_1}\\cdots x_n^{t_n}] P \\ne 0, \\; |S_i| > t_i \\implies \\exists s \\in \\prod S_i : P(s) \\ne 0.`,
        olympiadProblem: {
          source: 'IMO 2007, Bài 6',
          statement:
            'Tìm số mặt phẳng ít nhất trong không gian R^3 phủ toàn bộ lưới điểm {0, 1, ..., n}^3 ngoại trừ gốc tọa độ (0, 0, 0).',
          hint: 'Áp dụng Combinatorial Nullstellensatz cho đa thức tích các phương trình mặt phẳng.',
        },
      },
      {
        pageNumber: 312,
        headerTitle: 'CHƯƠNG 5. PHƯƠNG PHÁP XÁC SUẤT TRONG TỔ HỢP',
        sectionHeading: '5.2. Bất đẳng thức Caro–Wei cho Tập Độc lập Đồ thị',
        theoremTitle: 'Định lý 5.3 (Định lý Caro–Wei, 1979)',
        theoremStatement:
          'Mọi đồ thị đơn G = (V, E) luôn chứa một tập đỉnh độc lập I có kích thước α(G) ≥ Σ_{v∈V} 1 / (deg(v) + 1).',
        proofOrDerivation:
          'Xét một hoán vị ngẫu nhiên phân bố đều π của V. Đỉnh v được đưa vào tập I nếu v đứng trước tất cả các đỉnh kề với nó trong π. Xác suất sự kiện này bằng đúng 1/(deg(v) + 1). Nhờ tính tuyến tính của kỳ vọng E[|I|] = Σ 1/(deg(v) + 1)...',
        latexSnippet: `\\alpha(G) \\ge \\mathbb{E}[|I|] = \\sum_{v \\in V} \\frac{1}{d(v) + 1}.`,
        olympiadProblem: {
          source: 'IMO Shortlist 2023, C7',
          statement:
            'Bài toán chọn tập con độc lập trên siêu đồ thị 3-đồng nhất không chứa chu trình ngắn.',
          hint: 'Mở khóa toàn bộ 364 trang chuyên khảo Tổ hợp để xem lời giải và tải file LaTeX.',
        },
      },
    ],
    reviews: [
      {
        id: 'rev-comb-1',
        reviewerName: 'Phạm Tuấn Huy',
        role: 'Hai lần Huy chương Vàng IMO',
        organization: 'Stanford University Alumni',
        rating: 5,
        date: '03/11/2026',
        verifiedTier: 'master',
        comment:
          'Tổ hợp thường là phần học sinh sợ nhất vì thiếu phương pháp luận rõ ràng. Cuốn chuyên khảo này đã lấp đầy khoảng trống đó bằng cách phân loại cực kỳ khoa học các kỹ thuật đại số hóa và xác suất.',
        outcome: 'Chuyển hóa bài toán Tổ hợp từ cảm tính sang quy trình chặt chẽ.',
      },
    ],
  },
  {
    id: 'doc-geom-01',
    code: 'EUL-GM302',
    title: 'Hình học Phẳng Xạ ảnh, Nghịch đảo & Biến hình Đẳng giác',
    subtitle: 'Chùm Điều hòa, Cực và Đường Đối cực, Điểm Phối cảnh & Số Phức trong Hình học IMO',
    authors: ['TS. Nguyễn Minh Hà', 'ThS. Trần Quang Hùng'],
    category: 'Hình học',
    level: 'IMO',
    difficulty: 9,
    formats: ['PDF', 'LaTeX Source', 'Combo'],
    pages: 352,
    problemsCount: 190,
    fileSize: '25.2 MB',
    updatedAt: '03/11/2026',
    standardPrice: 220000,
    masterPrice: 330000,
    rating: 5.0,
    reviewsCount: 245,
    downloadsCount: 2310,
    isBestSeller: true,
    isFeatured: true,
    seriesId: 'series-comb-geom-latex',
    moduleOrder: 2,
    coverImage: COVER_GEOMETRY,
    spineColor: '#334155',
    accentColor: '#4F46E5',
    keyTheorems: [
      'Định lý Desargues, Pascal & Brianchon',
      'Cực – Đối cực (Pole & Polar) và Định lý Brocard',
      'Phép Nghịch đảo kết hợp Đối xứng ( √bc Inversion )',
      'Phép Liên hợp Đẳng giác & Tâm Đường tròn Bàng tiếp–Nội tiếp',
      'Bổ đề Điểm Miquel & Phép Vị tự Quay (Spiral Similarity)',
    ],
    description:
      'Tuyệt phẩm Hình học phẳng Olympic: kết hợp vẻ đẹp cổ điển của Hình học Xạ ảnh (Tỷ số kép, Chùm điều hòa, Định lý Pascal–Brianchon), Phép nghịch đảo √bc và Phép vị tự quay để giải gọn gàng các bài Hình học IMO trong 10 dòng.',
    masterBonusItems: [
      'Mã nguồn LaTeX (.tex) + Toàn bộ 190 hình vẽ vector siêu nét bằng Asymptote & TikZ-Euclide',
      'Bộ file tương tác GeoGebra (.ggb) cho tất cả các cấu hình tâm đẳng giác và điểm Miquel',
      'Phụ lục: Phương pháp Số phức và Tọa độ Tỷ cự (Barycentric Coordinates) trong phòng thi',
    ],
    frequentlyBoughtWithIds: ['doc-comb-01', 'doc-latex-01'],
    chapters: [
      {
        number: 'Chương 01',
        title: 'Tỷ số Kép, Hàng Điểm Điều hòa & Chùm Đường thẳng Điều hòa',
        pageRange: 'Tr. 01 – 74',
        summary:
          'Bất biến tỷ số kép qua phép chiếu xuyên tâm, hệ thức Newton – Maclaurin và cách chứng minh đồng quy, thẳng hàng không cần tính góc.',
        keyTheorems: ['Hệ thức Newton & Maclaurin', 'Định lý Pappus & Desargues'],
        previewPageIndex: 0,
      },
      {
        number: 'Chương 02',
        title: 'Cực và Đường Đối cực, Định lý Brocard & Định lý Pascal–Brianchon',
        pageRange: 'Tr. 75 – 148',
        summary:
          'Đối ngẫu điểm – đường thẳng đối với đường tròn, tứ giác nội tiếp có hai đường chéo vuông góc tại tâm Brocard và lục giác suy biến Pascal.',
        keyTheorems: ['Định lý La Hire', 'Định lý Brocard', 'Định lý Pascal'],
        previewPageIndex: 1,
      },
      {
        number: 'Chương 03',
        title: 'Phép Nghịch đảo & Kỹ thuật Phép biến hình √bc (Root-bc Inversion)',
        pageRange: 'Tr. 149 – 218',
        summary:
          'Biến đường tròn đi qua tâm thành đường thẳng, hoán đổi đường tròn nội tiếp và đường tròn mixtilinear bằng phép nghịch đảo hợp với phân giác.',
        keyTheorems: ['Tính chất bảo giác của phép nghịch đảo', 'Bổ đề đường tròn Mixtilinear'],
        previewPageIndex: 2,
      },
      {
        number: 'Chương 04',
        title: 'Phép Vị tự Quay, Điểm Miquel & Liên hợp Đẳng giác (Isogonal Conjugates)',
        pageRange: 'Tr. 219 – 288',
        summary:
          'Sự tồn tại tâm vị tự quay của hai đoạn thẳng bất kỳ, tứ giác toàn phần Miquel và tính chất tiêu điểm elip nội tiếp tam giác.',
        keyTheorems: ['Định lý Miquel 4 đường tròn', 'Định lý Poncelet–Steiner'],
        previewPageIndex: 3,
      },
      {
        number: 'Chương 05',
        title: 'Số Phức trên Đường tròn Đơn vị & Tuyển tập Hình học IMO (2015–2026)',
        pageRange: 'Tr. 289 – 352',
        summary:
          'Công thức trực tâm h = a + b + c, dây cung trên đường tròn đơn vị |z| = 1 và lời giải song song (Tổng hợp vs Tọa độ) cho 40 bài IMO.',
        keyTheorems: ['Phương trình dây cung trên |z| = 1', 'Định lý Feuerbach'],
        previewPageIndex: 4,
      },
    ],
    previewPages: [
      {
        pageNumber: 16,
        headerTitle: 'CHƯƠNG 1. TỶ SỐ KÉP & CHÙM ĐIỀU HÒA',
        sectionHeading: '1.2. Phép Chiếu Xuyên tâm và Bổ đề Tia Phân giác Vuông góc',
        theoremTitle: 'Định lý 1.5 (Đặc trưng Góc của Chùm Điều hòa)',
        theoremStatement:
          'Cho chùm bốn đường thẳng đồng quy O(A, B; C, D). Nếu(OA, OB; OC, OD) = -1 và hai tia OC ⊥ OD, thì OC và OD chính là hai đường phân giác trong và ngoài của góc ∠AOB.',
        proofOrDerivation:
          'Kẻ đường thẳng qua C song song với OD cắt OA, OB tại M, N. Vì (M, N; C, ∞) = -1 nên C là trung điểm của MN. Do OC ⊥ MN tại trung điểm C nên tam giác OMN cân tại O, suy ra OC là phân giác ∠AOB.',
        latexSnippet: `(OA, OB; OC, OD) = -1 \\;\\wedge\\; OC \\perp OD \\iff OC, OD \\text{ là phân giác } \\widehat{AOB}.`,
        olympiadProblem: {
          source: 'IMO 2019, Bài 2',
          statement:
            'Trong tam giác ABC, đường thẳng qua A1, B1 cắt đường tròn ngoại tiếp tại P, Q. Chứng minh các điểm cùng thuộc một đường tròn.',
          hint: 'Sử dụng phép chiếu xuyên tâm trên đường tròn ngoại tiếp để bảo toàn tỷ số kép.',
        },
      },
      {
        pageNumber: 84,
        headerTitle: 'CHƯƠNG 2. CỰC – ĐỐI CỰC & ĐỊNH LÝ BROCARD',
        sectionHeading: '2.2. Định lý Brocard cho Tứ giác Nội tiếp Đường tròn (O)',
        theoremTitle: 'Định lý 2.4 (Định lý Brocard & Trực tâm Tam giác Đường chéo)',
        theoremStatement:
          'Cho tứ giác ABCD nội tiếp đường tròn (O). Gọi P = AB ∩ CD, Q = AD ∩ BC và R = AC ∩ BD. Khi đó O chính là trực tâm của tam giác PQR, và đường đối cực của P, Q, R đối với (O) lần lượt là các cạnh đối diện QR, RP, PQ.',
        proofOrDerivation:
          'Theo tính chất điều hòa của tứ giác toàn phần, đường đối cực của P đi qua cả Q và R nên chính là đường thẳng QR. Do OP vuông góc với đường đối cực của P nên OP ⊥ QR; tương tự OQ ⊥ PR, suy ra O là trực tâm ∆PQR.',
        latexSnippet: `\\operatorname{polar}_{(O)}(P) = QR \\implies OP \\perp QR, \\; OQ \\perp PR \\implies O = H_{\\triangle PQR}.`,
        olympiadProblem: {
          source: 'IMO 2023, Bài 2',
          statement:
            'Bài toán hình học phẳng về tiếp tuyến và giao điểm đường cao trong tam giác nhọn.',
          hint: 'Nhận diện tam giác tự liên hợp (Self-polar Triangle) qua Định lý Brocard.',
        },
      },
      {
        pageNumber: 156,
        headerTitle: 'CHƯƠNG 3. PHÉP NGHỊCH ĐẢO √BC (ROOT-BC INVERSION)',
        sectionHeading: '3.2. Hoán vị Đường tròn Nội tiếp và Đường tròn Bàng tiếp',
        theoremTitle: 'Định lý 3.3 (Bất biến của Phép Nghịch đảo Hợp Đối xứng Phân giác)',
        theoremStatement:
          'Trong tam giác ABC, phép biến hình Ψ là hợp của phép nghịch đảo tâm A phương tích AB·AC và phép đối xứng trục qua phân giác trong góc ∠BAC sẽ biến B thành C, C thành B, và biến đường tròn ngoại tiếp (ABC) thành đường thẳng BC.',
        proofOrDerivation:
          'Dưới ánh xạ Ψ, đường tròn (I) tiếp xúc AB, AC và đường tròn Mixtilinear trong tiếp xúc AB, AC, (ABC) sẽ biến thành đường tròn tiếp xúc AB, AC và đường thẳng BC, tức là đường tròn bàng tiếp góc A!',
        latexSnippet: `\\Psi = \\mathcal{S}_{\\text{phân giác } A} \\circ \\mathcal{I}(A, b\\cdot c) : \\; (ABC) \\longleftrightarrow BC.`,
        olympiadProblem: {
          source: 'USAJMO / IMO Shortlist G5',
          statement:
            'Chứng minh đường thẳng nối tâm nội tiếp I và tiếp điểm của đường tròn Mixtilinear với (ABC) đi qua tiếp điểm bàng tiếp.',
          hint: 'Tác động phép biến hình Ψ tâm A lên toàn bộ cấu hình.',
        },
      },
      {
        pageNumber: 230,
        headerTitle: 'CHƯƠNG 4. PHÉP VỊ TỰ QUAY & ĐIỂM MIQUEL',
        sectionHeading: '4.1. Cặp Phép Vị tự Quay Đôi (Dual Spiral Similarities)',
        theoremTitle: 'Định lý 4.2 (Định lý Tâm Vị tự Quay của Tứ giác Toàn phần)',
        theoremStatement:
          'Bốn đường tròn ngoại tiếp bốn tam giác tạo bởi một tứ giác toàn phần (ABCD, P, Q) luôn đồng quy tại một điểm duy nhất M gọi là Điểm Miquel. Hơn nữa M là tâm vị tự quay chung biến AB -> DC và AD -> BC.',
        proofOrDerivation:
          'Vì phép vị tự quay tâm M biến đoạn AB thành DC nên theo tính chất đối ngẫu của vị tự quay, nó cũng biến tam giác MAD thành tam giác MBC. Bốn tâm đường tròn ngoại tiếp cùng với M nằm trên một đường tròn gọi là đường tròn Miquel.',
        latexSnippet: `\\mathcal{S}(M, k, \\theta): AB \\mapsto DC \\iff \\mathcal{S}(M, k', \\theta'): AD \\mapsto BC.`,
        olympiadProblem: {
          source: 'IMO 2024, Bài 4',
          statement:
            'Bài toán cấu hình điểm đối xứng tâm nội tiếp và giao điểm trên đường tròn ngoại tiếp.',
          hint: 'Xác định điểm Miquel của tứ giác toàn phần tạo bởi các tiếp tuyến.',
        },
      },
      {
        pageNumber: 298,
        headerTitle: 'CHƯƠNG 5. PHƯƠNG PHÁP SỐ PHỨC TRÊN ĐƯỜNG TRÒN ĐƠN VỊ',
        sectionHeading: '5.1. Từ điển Chuyển đổi Hình học – Đại số Phức',
        theoremTitle: 'Công thức 5.1 (Giao điểm Hai Dây cung và Tiếp tuyến trên |z| = 1)',
        theoremStatement:
          'Đặt tâm đường tròn ngoại tiếp tam giác ABC tại gốc tọa độ với |a| = |b| = |c| = 1. Khi đó phương trình dây cung AB là z + ab·z̄ = a + b, và giao điểm hai tiếp tuyến tại A, B là z_T = 2ab / (a + b).',
        proofOrDerivation:
          'Vì z thuộc đường tròn đơn vị nên liên hợp phức z̄ = 1/z. Thay vào phương trình tuyến tính ta thu được công thức đối xứng thuần nhất theo a, b, c, cho phép kiểm tra ba điểm thẳng hàng bằng định thức...',
        latexSnippet: `z \\in AB \\iff z + ab\\bar{z} = a + b, \\quad z_{\\text{tiếp tuyến } A \\cap B} = \\frac{2ab}{a+b}.`,
        olympiadProblem: {
          source: 'Romania Master in Mathematics 2025',
          statement:
            'Chứng minh sự đồng quy của ba đường thẳng Euler của các tam giác con trên đường tròn đơn vị.',
          hint: 'Mở khóa toàn bộ 352 trang chuyên khảo Hình học kèm mã nguồn Asymptote/TikZ.',
        },
      },
    ],
    reviews: [
      {
        id: 'rev-geom-1',
        reviewerName: 'ThS. Trần Quang Hùng',
        role: 'Tác giả chuyên mục Hình học Olympic',
        organization: 'Tạp chí Crux Mathematicorum & AoPS',
        rating: 5,
        date: '04/11/2026',
        verifiedTier: 'master',
        comment:
          'Hình vẽ trong cuốn sách này đạt chuẩn nghệ thuật chế bản cao nhất hiện nay. Bộ code TikZ và Asymptote đính kèm trong bản Master là kho báu cho bất kỳ giáo viên hay tác giả viết sách Toán nào.',
        outcome: 'Tiết kiệm hàng trăm giờ vẽ hình chính xác cho các bài báo quốc tế.',
      },
    ],
  },
  {
    id: 'doc-latex-01',
    code: 'EUL-TX401',
    title: 'Nghệ thuật Chế bản Toán học với LaTeX, TikZ & Asymptote',
    subtitle: 'Thiết kế Chuyên khảo Học thuật Chuẩn Springer, MIT Press & Tự động hóa Đề thi Olympic',
    authors: ['TS. Nguyễn Hữu Điển', 'KS. Đỗ Minh Dương'],
    category: 'Tài liệu LaTeX',
    level: 'Đại học',
    difficulty: 6,
    formats: ['PDF', 'LaTeX Source', 'Combo'],
    pages: 268,
    problemsCount: 95,
    fileSize: '34.5 MB',
    updatedAt: '05/11/2026',
    standardPrice: 175000,
    masterPrice: 275000,
    rating: 5.0,
    reviewsCount: 312,
    downloadsCount: 3420,
    isBestSeller: true,
    seriesId: 'series-comb-geom-latex',
    moduleOrder: 3,
    coverImage: COVER_COMBINATORICS,
    spineColor: '#0F172A',
    accentColor: '#10B981',
    keyTheorems: [
      'Kiến trúc Lớp tài liệu (Document Class) chuẩn Springer & AMS-LaTeX',
      'Hệ thống Môi trường Định lý tcolorbox & thmtools Sang trọng',
      'Vẽ Hình học Phẳng & Đồ thị 3D Chính xác Tuyệt đối bằng TikZ / Asymptote',
      'Đồ thị Hàm số & Hội tụ Dãy số Tự động với PGFPlots',
      'Quản lý Ngân hàng Đề thi & Tự động Trộn Đề / Ẩn Hiện Lời giải',
    ],
    description:
      'Cẩm nang thực chiến dành cho Giáo viên Chuyên Toán, Giảng viên Đại học và Học sinh Đội tuyển muốn làm chủ LaTeX ở đẳng cấp xuất bản quốc tế: từ thiết kế typography toán học tinh tế, hộp định lý tcolorbox nghệ thuật đến lập trình hình vẽ TikZ-Euclide và Asymptote.',
    masterBonusItems: [
      'Bộ 15 Template LaTeX Thương mại hoàn chỉnh (Sách Chuyên khảo, Đề thi VMO/IMO, Luận văn, Slide Beamer)',
      'Thư viện 250+ hình vẽ Toán Olympic (Hình học phẳng, Đồ thị Ramsey, Lưới ô vuông, Không gian 3D) sẵn sàng copy-paste',
      'Gói Macro độc quyền euleria-press.sty dùng để chế bản toàn bộ các ấn phẩm trên hệ thống này',
    ],
    frequentlyBoughtWithIds: ['doc-geom-01', 'doc-comb-01'],
    chapters: [
      {
        number: 'Chương 01',
        title: 'Typography Toán học Cao cấp: AMS-Math, Microtype & Font Học thuật',
        pageRange: 'Tr. 01 – 56',
        summary:
          'Quy tắc căn chỉnh khoảng cách toán tử (\\DeclareMathOperator), dấu ngoặc tự co giãn chuẩn quang học và lựa chọn bộ font STIX Two / Libertinus.',
        keyTheorems: ['Chuẩn chế bản ISO-80000-2 cho ký hiệu Toán học'],
        previewPageIndex: 0,
      },
      {
        number: 'Chương 02',
        title: 'Thiết kế Hệ thống Hộp Định lý, Bổ đề & Lời giải với tcolorbox',
        pageRange: 'Tr. 57 – 112',
        summary:
          'Tạo môi trường Theorem, Lemma, Problem có thể tự động ngắt trang mượt mà (breakable), đánh số theo chương và tổng hợp mục lục định lý.',
        keyTheorems: ['Kiến trúc tcolorbox + thmtools đa giao diện'],
        previewPageIndex: 1,
      },
      {
        number: 'Chương 03',
        title: 'Lập trình Hình học Phẳng Olympic với TikZ-Euclide & Giao điểm Tự động',
        pageRange: 'Tr. 113 – 176',
        summary:
          'Xác định tâm nội tiếp, bàng tiếp, trực tâm, tâm chín điểm Euler, phép nghịch đảo và tiếp tuyến chung hoàn toàn bằng thuật toán tọa độ tự động.',
        keyTheorems: ['Thuật toán dựng hình chính xác tkz-euclide v5'],
        previewPageIndex: 2,
      },
      {
        number: 'Chương 04',
        title: 'Đồ thị Hàm số PGFPlots & Hình học Không gian Vector với Asymptote',
        pageRange: 'Tr. 177 – 228',
        summary:
          'Vẽ đồ thị hội tụ dãy số, miền nghiệm bất đẳng thức và mặt đa diện 3D có đổ bóng ánh sáng vector chuẩn xuất bản.',
        keyTheorems: ['Hệ thống chiếu phối cảnh 3D trong Asymptote'],
        previewPageIndex: 3,
      },
      {
        number: 'Chương 05',
        title: 'Tự động hóa Đề thi, Quản lý Lời giải Ẩn/Hiện & Quy trình Xuất bản Sách',
        pageRange: 'Tr. 229 – 268',
        summary:
          'Sử dụng gói xsim/answers để xuất tự động 2 phiên bản (Bản Đề bài cho học sinh & Bản Lời giải chi tiết cho giáo viên) chỉ từ 1 file nguồn duy nhất.',
        keyTheorems: ['Quy trình biên dịch LuaLaTeX + Biber tốc độ cao'],
        previewPageIndex: 4,
      },
    ],
    previewPages: [
      {
        pageNumber: 10,
        headerTitle: 'CHƯƠNG 1. TYPOGRAPHY TOÁN HỌC CHUẨN QUỐC TẾ',
        sectionHeading: '1.2. Khoảng cách Vi mô (Micro-spacing) trong Công thức Toán',
        theoremTitle: 'Quy tắc 1.3 (Phân biệt Toán tử Đứng và Biến số Nghiêng)',
        theoremStatement:
          'Trong chế bản toán học chuyên nghiệp, mọi hằng số định danh (e, i, π), toán tử hàm (ord, gcd, lcm, rad, Tr, Im) và vi phân (dx) bắt buộc phải đặt ở kiểu chữ đứng (upright roman) kèm khoảng cách mỏng \\, trước vi phân.',
        proofOrDerivation:
          'Việc gõ $ord_p(a)$ thay vì $\\operatorname{ord}_p(a)$ khiến LaTeX hiểu nhầm là tích của ba biến số o, r, d rời rạc, làm hỏng hoàn toàn khoảng cách kerning giữa các chữ cái.',
        latexSnippet: `\\newcommand{\\ord}{\\operatorname{ord}}
\\newcommand{\\rad}{\\operatorname{rad}}
\\newcommand{\\dd}{\\,\\mathrm{d}} % Dùng trong \\int_0^1 f(x)\\dd x`,
        olympiadProblem: {
          source: 'Bài tập Thực hành Chế bản 1.4',
          statement:
            'Tối ưu hóa đoạn mã công thức Định lý Tương hỗ Gauss và Bổ đề LTE sao cho khoảng cách dòng và kích thước ngoặc đạt thẩm mỹ Springer.',
          hint: 'Sử dụng \\DeclarePairedDelimiter từ gói mathtools.',
        },
      },
      {
        pageNumber: 64,
        headerTitle: 'CHƯƠNG 2. HỆ THỐNG ĐỊNH LÝ TCOLORBOX SANG TRỌNG',
        sectionHeading: '2.1. Cấu hình Khung Định lý Tự động Ngắt trang (Breakable Boxes)',
        theoremTitle: 'Mẫu Thiết kế 2.2 (Khung Định lý Modern Academic Luxury)',
        theoremStatement:
          'Bằng cách kết hợp thư viện skins và breakable của gói tcolorbox, ta tạo được khung Định lý có nền màu giấy kem ấm (#FAF8F5), viền mảnh tinh tế và tự động chia trang mượt mà khi chứng minh kéo dài sang trang tiếp theo.',
        proofOrDerivation:
          'Khác với \\fbox hay mdframed thế hệ cũ thường gây lỗi tràn lề dưới (Overfull \\vbox), tcolorbox xử lý hoàn hảo cả footnote và công thức align bên trong hộp.',
        latexSnippet: `\\newtcbtheorem[number within=chapter]{theorem}{Định lý}{
  enhanced, breakable,
  colback= cream!40, colframe= indigo!25,
  fonttitle=\\bfseries\\scshape, coltitle=indigo!90!black
}{thm}`,
        olympiadProblem: {
          source: 'Template Chuyên khảo Euleria Press',
          statement:
            'Thiết lập bộ 4 hộp: Định lý (Indigo), Bổ đề (Slate), Bài toán Olympic (Amber) và Lời giải ẩn/hiện.',
          hint: 'Đã tích hợp sẵn trong file euleria-press.sty của gói Master Edition.',
        },
      },
      {
        pageNumber: 124,
        headerTitle: 'CHƯƠNG 3. DỰNG HÌNH HỌC PHẲNG OLYMPIC VỚI TIKZ-EUCLIDE',
        sectionHeading: '3.2. Dựng Tâm Nội tiếp, Bàng tiếp và Đường tròn Chín điểm Euler',
        theoremTitle: 'Kỹ thuật 3.5 (Tính toán Tọa độ Giao điểm Tự động Không Sai số)',
        theoremStatement:
          'Với gói tkz-euclide, người vẽ chỉ cần khai báo tọa độ 3 đỉnh tam giác A, B, C. Toàn bộ trực tâm H, tâm ngoại tiếp O, tâm nội tiếp I, tiếp điểm Gergonne và điểm Miquel đều được LaTeX giải hệ phương trình tọa độ chính xác đến 5 chữ số thập phân.',
        proofOrDerivation:
          'Điều này đảm bảo khi phóng to file PDF lên 800%, các đường thẳng đồng quy và đường tròn tiếp xúc nhau tuyệt đối, không bao giờ xảy ra hiện tượng "lệch nét" như khi vẽ tay bằng phần mềm đồ họa thông thường.',
        latexSnippet: `\\begin{tikzpicture}[scale=1.1]
  \\tkzDefPoints{0/0/B, 6/0/C, 1.8/4.5/A}
  \\tkzDefTriangleCenter[in](A,B,C)    \\tkzGetPoint{I}
  \\tkzDefTriangleCenter[circum](A,B,C)\\tkzGetPoint{O}
  \\tkzDrawCircle[in](A,B,C) \\tkzDrawPolygon(A,B,C)
\\end{tikzpicture}`,
        olympiadProblem: {
          source: 'Hình vẽ Bài toán IMO 2023 P2',
          statement:
            'Dựng tự động cấu hình tiếp tuyến đường tròn ngoại tiếp và đường đối cực Brocard bằng 12 dòng code TikZ.',
          hint: 'Sử dụng lệnh \\tkzDefLine[tangent from = P](O,A).',
        },
      },
      {
        pageNumber: 185,
        headerTitle: 'CHƯƠNG 4. ĐỒ THỊ PGFPLOTS & ĐỒ THỊ MẠNG NHỆN DÃY SỐ',
        sectionHeading: '4.1. Biểu diễn Trực quan Quỹ đạo Dãy số Truy hồi x_{n+1} = f(x_n)',
        theoremTitle: 'Thuật toán 4.2 (Vòng lặp \\foreach Tự động Vẽ Đường Gấp khúc Cobweb)',
        theoremStatement:
          'Sử dụng vòng lặp tính toán thực trong PGFMath, ta có thể truyền bất kỳ hàm truy hồi f(x) nào vào môi trường axis để LaTeX tự động vẽ đường bậc thang hội tụ về điểm bất động giao giữa y = f(x) và y = x.',
        proofOrDerivation:
          'Hình ảnh trực quan này giúp người đọc nhận ra ngay lập tức dãy số hội tụ đơn điệu (hình bậc thang) hay hội tụ xoắn ốc qua hai dãy con chẵn–lẻ (hình mạng nhện).',
        latexSnippet: `\\begin{axis}[domain=0:3, samples=120, axis lines=middle]
  \\addplot[indigo, thick] {1 + 2/(x^2 + 1)};
  \\addplot[slate, dashed] {x};
\\end{axis}`,
        olympiadProblem: {
          source: 'Minh họa Chuyên khảo Dãy số VMO',
          statement:
            'Tạo đồ thị so sánh tốc độ hội tụ của sin(x_n) với đường cong tiệm cận √(3/n).',
          hint: 'Xem toàn bộ mã nguồn PGFPlots trong thư mục /figures của bản Master.',
        },
      },
      {
        pageNumber: 234,
        headerTitle: 'CHƯƠNG 5. QUẢN LÝ NGÂN HÀNG ĐỀ THI & XUẤT BẢN SÁCH',
        sectionHeading: '5.1. Xuất Đồng thời Bản Học sinh và Bản Giáo viên từ 1 File Nguồn',
        theoremTitle: 'Kiến trúc 5.1 (Hệ thống Biên dịch Đa mục tiêu với gói xsim)',
        theoremStatement:
          'Bằng cách đặt mỗi bài toán Olympic và lời giải trong cặp môi trường \\begin{exercise} ... \\begin{solution}, chỉ cần đổi 1 biến cờ \\booltrue{printsolutions} ở đầu file để kết xuất Bản Đề bài tinh gọn hoặc Bản Chuyên khảo có đầy đủ lời giải ở cuối chương.',
        proofOrDerivation:
          'Hệ thống còn tự động gắn nhãn metadata (Nguồn đề thi, Năm, Cấp độ khó, Chuyên đề) để lọc tự động ra đề kiểm tra đội tuyển trong 5 giây...',
        latexSnippet: `\\DeclareExerciseProperty{olympiad-source}
\\DeclareExerciseProperty{difficulty}
% Tự động in lời giải ở cuối mỗi chương:
\\printsolutions[chapter=true, headings=false]`,
        olympiadProblem: {
          source: 'Dự án Cuối khóa Chế bản Sách Toán',
          statement:
            'Biên dịch hoàn chỉnh 1 cuốn sách chuyên khảo 300 trang có Mục lục, Chỉ mục Định lý (Index) và Tài liệu tham khảo BibLaTeX.',
          hint: 'Mở khóa Bản Chuyên gia để tải ngay trọn bộ 15 Template LaTeX thương mại.',
        },
      },
    ],
    reviews: [
      {
        id: 'rev-latex-1',
        reviewerName: 'ThS. Lê Phúc Lữ',
        role: 'Tác giả & Giảng viên Toán Tổ hợp',
        organization: 'ĐHQG TP. Hồ Chí Minh',
        rating: 5,
        date: '05/11/2026',
        verifiedTier: 'master',
        comment:
          'Bộ 15 Template LaTeX và 250 hình vẽ TikZ đi kèm cuốn này là khoản đầu tư hời nhất trong năm của tôi. Chỉ riêng file style euleria-press.sty đã giúp sách chuyên đề của tôi lột xác hoàn toàn.',
        outcome: 'Xuất bản 2 chuyên khảo mới với thời gian dàn trang giảm một nửa.',
      },
      {
        id: 'rev-latex-2',
        reviewerName: 'Nguyễn Minh Đức',
        role: 'Giáo viên Toán THPT Chuyên',
        organization: 'THPT Chuyên Lam Sơn',
        rating: 5,
        date: '06/11/2026',
        verifiedTier: 'master',
        comment:
          'Hướng dẫn vẽ hình bằng tkz-euclide cực kỳ chi tiết và dễ hiểu. Từ một người chỉ biết gõ công thức cơ bản, giờ mình đã tự vẽ được mọi hình phẳng IMO sắc nét.',
        outcome: 'Tự động hóa hoàn toàn ngân hàng đề thi đội tuyển của trường.',
      },
    ],
  },
];

// Visible filtered projections when ENABLE_LATEX_SALES is false (LaTeX items kept in source but hidden from UI)
export const VISIBLE_ACADEMIC_DOCUMENTS: AcademicDocument[] = ENABLE_LATEX_SALES
  ? ACADEMIC_DOCUMENTS
  : ACADEMIC_DOCUMENTS.filter((doc) => doc.category !== 'Tài liệu LaTeX').map((doc) => ({
      ...doc,
      formats: doc.formats.filter((f) => f !== 'LaTeX Source'),
      frequentlyBoughtWithIds: doc.frequentlyBoughtWithIds.filter((id) => id !== 'doc-latex-01'),
      previewPages: doc.previewPages.map((pg) => ({
        ...pg,
        olympiadProblem: {
          ...pg.olympiadProblem,
          hint: pg.olympiadProblem.hint
            .replace(/mã nguồn LaTeX/gi, 'bản PDF chất lượng cao')
            .replace(/file LaTeX/gi, 'file PDF chất lượng cao')
            .replace(/kèm mã nguồn Asymptote\/TikZ/gi, 'bản PDF vector sắc nét'),
        },
      })),
      reviews: doc.reviews.map((rev) => ({
        ...rev,
        verifiedTier: 'standard',
        comment: rev.comment
          .replace(/File LaTeX đi kèm[^.]*\./gi, 'Bản PDF vector sắc nét giúp in ấn và giảng dạy cho đội tuyển cực kỳ thuận tiện.')
          .replace(/Bộ code TikZ và Asymptote đính kèm trong bản Master/gi, 'Hệ thống hình vẽ vector siêu nét trong ấn bản PDF')
          .replace(/đi kèm bản Master/gi, 'trong chuyên khảo PDF'),
      })),
    }));

export const VISIBLE_LEARNING_PATH_SERIES: LearningPathSeries[] = ENABLE_LATEX_SALES
  ? LEARNING_PATH_SERIES
  : LEARNING_PATH_SERIES.map((series) =>
      series.id === 'series-comb-geom-latex'
        ? {
            ...series,
            title: 'Lộ trình Tổ hợp Cực trị & Hình học Xạ ảnh IMO',
            subtitle: 'Tư duy Cấu trúc Rời rạc, Đồ thị Cực trị & Phép Biến hình Hình học Phẳng',
            categoryFocus: 'Tổ hợp · Hình học',
            description:
              'Trang bị trọn vẹn chiều sâu phương pháp giải toán Tổ hợp cực trị (Turán, Ramsey, Nullstellensatz) và Hình học phẳng IMO (Xạ ảnh, Nghịch đảo √bc, Điểm Miquel).',
            documentIds: series.documentIds.filter((id) => id !== 'doc-latex-01'),
          }
        : series
    );

