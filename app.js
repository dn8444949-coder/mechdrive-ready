const INITIAL_COURSES = [
  {
    id: 1,
    title: 'Kỹ thuật Cơ khí',
    desc: 'Lập trình máy tiện CNC, phay MCT, AutoCAD, Cơ học máy và đề thi Vẽ kỹ thuật cơ khí.',
    instructor: 'Khoa Cơ khí',
    category: 'Cơ khí',
    level: 'Chuyên ngành',
    coverTheme: 'cover-orange',
    progress: 0,
    downloaded: false,
    version: '409 tài liệu',
    fileSize: '4.2 MB',
    categoryUrl: 'https://thuvienso.hyute.edu.vn/ky-thuat-co-khi/',
    refs: [
      { title: 'Đề thi cuối HK1 môn Vẽ kỹ thuật cơ khí (2025-2026)', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/de-thi-cuoi-hoc-ki-1-mon-ve-ky-thuat-co-khi-nam-2025-2026-d0cd3c3512e4d84.html' },
      { title: 'Tài liệu tự học Lập trình máy tiện CNC', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/tai-lieu-tu-hoc-lap-trinh-may-tien-cnc-d051fd057bfbf94.html' },
      { title: 'Tài liệu Lập trình máy phay MCT', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/tai-lieu-lap-trinh-may-phay-mct-d030075f4a5e484.html' },
      { title: 'Tài liệu 68 Tuyệt chiêu luyện AutoCAD', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/tai-lieu-68-tuyet-chieu-luyen-autocad-d04d58d829cad44.html' },
      { title: 'Cẩm nang Gia công kim loại Việt Nam', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/cam-nang-gia-cong-kim-loai-viet-nam-d0cf6a8222e8274.html' },
      { title: 'Bài giảng Cơ học máy: Chương 5 - TS. Phan Tấn Tùng', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/bai-giang-co-hoc-may-chuong-5-ts-phan-tan-tung-d0c785289225514.html' },
      { title: 'Thiết kế khuôn hai tấm đúc sản phẩm nhựa MD1-2025', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/thiet-ke-khuon-hai-tam-de-duc-san-pham-nhua-ma-so-md1-2025-00e5cb3b7e.html' },
      { title: 'Danh mục sách mới tại Kho mượn tầng 1 năm 2024', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/danh-muc-sach-moi-dua-vao-su-dung-tai-kho-muon-tang-1-nam-2024-90fbd856a5.html' }
    ],
    quiz: [
      {
        question: 'Lắp ghép H7/g6 trong bản vẽ cơ khí thuộc loại lắp ghép nào?',
        options: ['Lắp có độ dôi', 'Lắp trung gian', 'Lắp có độ hở', 'Lắp cố định'],
        answerIndex: 2
      },
      {
        question: 'Ứng suất pháp cực đại khi thanh chịu kéo đúng tâm là:',
        options: ['σ = N / A', 'σ = M / W', 'τ = T / Wp', 'σ = E · ε²'],
        answerIndex: 0
      }
    ]
  },
  {
    id: 2,
    title: 'Cơ - Điện - Điện tử',
    desc: 'Điện tử công suất, Kỹ thuật điện tử tương tự, xung số và hệ thống tự động.',
    instructor: 'Khoa Điện - Điện tử',
    category: 'Điện - Tự động',
    level: 'Chuyên ngành',
    coverTheme: 'cover-blue',
    progress: 0,
    downloaded: false,
    version: '456 tài liệu',
    fileSize: '6.8 MB',
    categoryUrl: 'https://thuvienso.hyute.edu.vn/co-dien-dien-tu/',
    refs: [
      { title: 'Tài liệu học tập môn Điện tử Công suất', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/tai-lieu-hoc-tap-mon-dien-tu-cong-suat-d08efe881bdefa4.html' },
      { title: 'Bài giảng Kỹ thuật điện tử (Phần 1: Kỹ thuật tương tự)', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/bai-giang-ky-thuat-dien-tu-phan-1-ky-thuat-tuong-tu-d0de9ca1b94e554.html' },
      { title: 'Bài giảng Kỹ thuật điện tử (Phần xung số)', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/bai-giang-ky-thuat-dien-tu-phan-xung-so-d0322aa4c92ead4.html' },
      { title: 'Nghiên cứu, thiết kế, chế tạo Robot 1 - Robocon Việt Nam 2025', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/nghien-cuu-thiet-ke-che-tao-robot-1-tham-gia-cuoc-thi-sang-tao-robocon-viet-nam-2025-0fc5929172.html' },
      { title: 'Hệ thống tự động lồng túi xốp bọc trái cây - Meca 2025', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/he-thong-tu-dong-long-tui-xop-boc-trai-cay-cuoc-thi-mitsubishi-electric-cup-meca-2025-077d7d4874.html' }
    ],
    quiz: [
      {
        question: 'Linh kiện bán dẫn thường dùng để chỉnh lưu có điều khiển là:',
        options: ['Diode thường', 'Thyristor (SCR)', 'Tụ điện hóa', 'Biến áp xung'],
        answerIndex: 1
      }
    ]
  },
  {
    id: 3,
    title: 'Cơ khí động lực',
    desc: 'Công nghệ chế tạo phụ tùng ô tô, Lý thuyết ô tô và Tính toán thiết kế ô tô.',
    instructor: 'Khoa Ô tô & Động lực',
    category: 'Ô tô',
    level: 'Chuyên ngành',
    coverTheme: 'cover-slate',
    progress: 0,
    downloaded: false,
    version: '243 tài liệu',
    fileSize: '5.1 MB',
    categoryUrl: 'https://thuvienso.hyute.edu.vn/co-khi-dong-luc/',
    refs: [
      { title: 'Tài liệu học tập Công nghệ chế tạo phụ tùng ô tô', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/tai-lieu-hoc-tap-cong-nghe-che-tao-phu-tung-o-to-d0eadec872656c4.html' },
      { title: 'Tài liệu học tập Lý thuyết ô tô', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/tai-lieu-hoc-tap-ly-thuyet-o-to-d012c37f4a87214.html' },
      { title: 'Tài liệu Tính toán thiết kế ô tô', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/tai-lieu-tinh-toan-thiet-ke-o-to-d06fe00885a76c4.html' }
    ],
    quiz: [
      {
        question: 'Chu trình lý tưởng của động cơ xăng 4 kỳ là chu trình:',
        options: ['Rankine', 'Brayton', 'Otto', 'Diesel'],
        answerIndex: 2
      }
    ]
  },
  {
    id: 4,
    title: 'Công nghệ thông tin',
    desc: 'Ứng dụng CNTT cơ bản, Kỹ năng số, Lập trình và Hệ thống thông tin.',
    instructor: 'Khoa CNTT',
    category: 'CNTT',
    level: 'Chuyên ngành',
    coverTheme: 'cover-teal',
    progress: 0,
    downloaded: false,
    version: '386 tài liệu',
    fileSize: '3.9 MB',
    categoryUrl: 'https://thuvienso.hyute.edu.vn/cong-nghe-thong-tin/',
    refs: [
      { title: 'Trắc nghiệm Ứng dụng CNTT cơ bản – Module 02', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/trac-nghiem-ung-dung-cong-nghe-thong-tin-co-ban-module-02-su-dung-may-tinh-co-ban-d0bf50b370f3ae4.html' },
      { title: 'Tài liệu hướng dẫn Khóa học kỹ năng số cơ bản', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/tai-lieu-huong-dan-khoa-hoc-ky-nang-so-co-ban-d052111d40e3c04.html' },
      { title: 'Tài liệu Tư duy cần có khi xây kênh', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/tai-lieu-tu-duy-can-co-khi-xay-kenh-d0105e0d009f524.html' },
      { title: 'Thiết kế video quảng bá, giới thiệu khoa CNTT 2025', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/thiet-ke-video-quang-ba-gioi-thieu-khoa-cong-nghe-thong-tin-2025-173e46eb85.html' }
    ],
    quiz: [
      {
        question: 'Giao thức chuẩn dùng để truyền tải trang web an toàn là:',
        options: ['FTP', 'HTTPS', 'SMTP', 'SNMP'],
        answerIndex: 1
      }
    ]
  },
  {
    id: 5,
    title: 'Kinh tế - Quản lý',
    desc: 'Đại cương logistics và chuỗi cung ứng, Quản trị thị trường và Kế toán.',
    instructor: 'Khoa Kinh tế',
    category: 'Kinh tế',
    level: 'Chuyên ngành',
    coverTheme: 'cover-orange',
    progress: 0,
    downloaded: false,
    version: '339 tài liệu',
    fileSize: '4.4 MB',
    categoryUrl: 'https://thuvienso.hyute.edu.vn/kinh-te-quan-ly/',
    refs: [
      { title: 'Đề cương ôn tập Đại cương logistics và chuỗi cung ứng', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/de-cuong-on-tap-dai-cuong-logistics-va-chuoi-cung-ung-d088d3f73646f34.html' },
      { title: 'Tài liệu Theo dõi thị trường bất động sản và tạo quỹ đất', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/tai-lieu-theo-doi-thi-truong-bat-dong-san-va-cac-phuong-phap-tao-quy-dat-d0b409d43edd074.html' },
      { title: 'Sổ tay Thị trường Việt Nam: Mạng lưới Savills toàn cầu', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/so-tay-thi-truong-viet-nam-2016-mang-luoi-savills-toan-cau-d088414c1a48324.html' }
    ],
    quiz: [
      {
        question: 'Hoạt động Logistics ngược (Reverse Logistics) tập trung vào:',
        options: ['Thu hồi, tái chế và xử lý hàng trả lại', 'Chỉ vận chuyển đường biển', 'Quảng cáo sản phẩm mới', 'Tuyển dụng nhân sự kho'],
        answerIndex: 0
      }
    ]
  },
  {
    id: 6,
    title: 'Công nghệ Hóa học - Môi trường',
    desc: 'An toàn hóa chất, Nguyên lý hóa công nghiệp và Công nghệ sản xuất vật liệu.',
    instructor: 'Khoa Hóa - Môi trường',
    category: 'Hóa - Môi trường',
    level: 'Chuyên ngành',
    coverTheme: 'cover-teal',
    progress: 0,
    downloaded: false,
    version: '201 tài liệu',
    fileSize: '4.6 MB',
    categoryUrl: 'https://thuvienso.hyute.edu.vn/cong-nghe-hoa-hoc-moi-truong/',
    refs: [
      { title: 'Sổ tay An toàn hóa chất', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/so-tay-an-toan-hoa-chat-d0cea49cb571214.html' },
      { title: 'Nguyên lý hóa công nghiệp', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/nguyen-ly-hoa-cong-nghiep-d01f918dfcdc024.html' },
      { title: 'Công nghệ sản xuất Phenol và Phenolfomandehyde', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/tai-lieu-cong-nghe-san-xuat-phenol-va-phenolfomandehyde-d077a2d7bb75324.html' }
    ],
    quiz: [
      {
        question: 'Tài liệu mô tả chi tiết tính chất nguy hiểm và cách xử lý hóa chất gọi là:',
        options: ['SOP', 'MSDS / SDS', 'ISO 9001', 'CAD'],
        answerIndex: 1
      }
    ]
  },
  {
    id: 7,
    title: 'Khoa học cơ bản',
    desc: 'Lý thuyết xác suất và thống kê, Toán cao cấp, Sinh học tế bào.',
    instructor: 'Khoa KHCB',
    category: 'Đại cương',
    level: 'Năm 1-2',
    coverTheme: 'cover-blue',
    progress: 0,
    downloaded: false,
    version: '140 tài liệu',
    fileSize: '3.5 MB',
    categoryUrl: 'https://thuvienso.hyute.edu.vn/khoa-hoc-co-ban/',
    refs: [
      { title: 'Tài liệu hướng dẫn Lý thuyết xác suất và thống kê', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/tai-lieu-huong-dan-ly-thuyet-xac-suat-va-thong-ke-d0e727e5905f1f4.html' },
      { title: 'Tài liệu học tập Chuyên đề tế bào', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/tai-lieu-hoc-tap-chuyen-de-te-bao-d08124fd9bf3a94.html' },
      { title: 'Đề cương ôn tập cuối kì môn Sinh học tế bào', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/de-cuong-on-tap-cuoi-ki-mon-sinh-hoc-te-bao-d05ae249aacb534.html' }
    ],
    quiz: [
      {
        question: 'Tổng xác suất của tất cả các biến cố trong không gian mẫu bằng:',
        options: ['0', '0.5', '1', '100'],
        answerIndex: 2
      }
    ]
  },
  {
    id: 8,
    title: 'Ngôn ngữ Anh',
    desc: 'Từ vựng TOEIC 550-700+, Cẩm nang IELTS A-Z và Tiếng Anh chuyên ngành.',
    instructor: 'Khoa Ngoại ngữ',
    category: 'Ngoại ngữ',
    level: 'Tất cả khóa',
    coverTheme: 'cover-slate',
    progress: 0,
    downloaded: false,
    version: '139 tài liệu',
    fileSize: '3.2 MB',
    categoryUrl: 'https://thuvienso.hyute.edu.vn/ngon-ngu-anh/',
    refs: [
      { title: 'Tài liệu Từ vựng TOEIC', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/tai-lieu-tu-vung-toeic-d0fcea30d226904.html' },
      { title: 'Tài liệu 1000+ từ vựng thường gặp trong TOEIC 550 - 700+', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/tai-lieu-1000-tu-vung-thuong-gap-nhat-trong-toeic-550-700-d0d8f6bfa373d14.html' },
      { title: 'Cẩm nang IELTS A-Z cho người mới bắt đầu', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/cam-nang-ielts-a-z-cho-nguoi-moi-bat-dau-d0ae01065b8dc44.html' }
    ],
    quiz: [
      {
        question: 'Bài thi TOEIC Listening & Reading có thang điểm tối đa là:',
        options: ['100', '500', '990', '1000'],
        answerIndex: 2
      }
    ]
  },
  {
    id: 9,
    title: 'Sư phạm công nghệ',
    desc: 'Kỹ năng làm việc môi trường kỹ thuật, Hệ thống thông tin giáo dục.',
    instructor: 'Khoa SPKT',
    category: 'Sư phạm',
    level: 'Chuyên ngành',
    coverTheme: 'cover-orange',
    progress: 0,
    downloaded: false,
    version: '94 tài liệu',
    fileSize: '2.9 MB',
    categoryUrl: 'https://thuvienso.hyute.edu.vn/su-pham-cong-nghe/',
    refs: [
      { title: 'Kỹ năng làm việc trong môi trường kỹ thuật', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/tai-lieu-hoc-tap-ky-nang-lam-viec-trong-moi-truong-ky-thuat-d08941d5f3116a4.html' },
      { title: 'Phân tích và thiết kế hệ thống thông tin giáo dục', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/bai-giang-phan-tich-va-thiet-ke-he-thong-thong-tin-giao-duc-d02fcc08fc14c34.html' },
      { title: 'Tài liệu Xanh hóa Giáo dục nghề nghiệp', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/tai-lieu-xanh-hoa-giao-duc-nghe-nghiep-d0f20be27b37b14.html' }
    ],
    quiz: [
      {
        question: 'Mục tiêu chính của giáo dục nghề nghiệp theo hướng xanh hóa là:',
        options: ['Phát triển kỹ năng gắn với bền vững môi trường', 'Giảm thời gian thực hành', 'Bỏ môn đại cương', 'Chỉ học trực tuyến'],
        answerIndex: 0
      }
    ]
  },
  {
    id: 10,
    title: 'Dệt may - Thời trang',
    desc: 'Thiết kế Veston nam, Sổ tay tra cứu thuốc nhuộm và Công nghệ sợi.',
    instructor: 'Khoa May & Thời trang',
    category: 'Dệt may',
    level: 'Chuyên ngành',
    coverTheme: 'cover-teal',
    progress: 0,
    downloaded: false,
    version: '40 tài liệu',
    fileSize: '3.1 MB',
    categoryUrl: 'https://thuvienso.hyute.edu.vn/det-may-thoi-trang/',
    refs: [
      { title: 'Tài liệu Thiết kế Veston nam', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/tai-lieu-thiet-ke-veston-nam-d07edc6e0b30634.html' },
      { title: 'Sổ tay Tra cứu thuốc nhuộm', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/so-tay-tra-cuu-thuoc-nhuom-d02d8bbac482754.html' },
      { title: 'Phát triển sản xuất cây gai xanh làm nguyên liệu sợi', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/tai-lieu-hoi-thao-phat-trien-san-xuat-cay-gai-xanh-lam-nguyen-lieu-che-bien-soi-phuc-vu-nganh-det-may-tai-mot-so-tinh-phia-bac-d03291d43c65974.html' }
    ],
    quiz: [
      {
        question: 'Thông số quan trọng nhất khi thiết kế rập áo Veston là:',
        options: ['Vòng ngực, rộng vai, dài áo', 'Cỡ giày', 'Độ dày chỉ vắt sổ', 'Màu cúc áo'],
        answerIndex: 0
      }
    ]
  },
  {
    id: 11,
    title: 'Lý luận chính trị - GDQP - Thể chất',
    desc: '240 câu hỏi trắc nghiệm Kinh tế chính trị Mác-Lênin, Lý luận GDTC.',
    instructor: 'Khoa LLCT & GDTC',
    category: 'Đại cương',
    level: 'Bắt buộc',
    coverTheme: 'cover-slate',
    progress: 0,
    downloaded: false,
    version: '153 tài liệu',
    fileSize: '2.7 MB',
    categoryUrl: 'https://thuvienso.hyute.edu.vn/ly-luan-chinh-tri-gdqp-the-chat/',
    refs: [
      { title: '240 câu hỏi trắc nghiệm môn Kinh tế chính trị Mác-Lênin', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/240-cau-hoi-trac-nghiem-mon-kinh-te-chinh-tri-mac-lenin-d0eaf1fb931ea24.html' },
      { title: 'Câu hỏi ôn tập Lý luận và phương pháp giáo dục thể chất', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/cau-hoi-on-tap-ly-luan-va-phuong-phap-giao-duc-the-chat-d067534450737e4.html' },
      { title: 'Tài liệu hướng dẫn: Giáo dục phòng tránh đuối nước', url: 'https://thuvienso.hyute.edu.vn/tai-lieu/tai-lieu-huong-dan-giao-duc-phong-tranh-duoi-nuoc-hoc-sinh-d09e214290ff514.html' }
    ],
    quiz: [
      {
        question: 'Hàng hóa có hai thuộc tính cơ bản là:',
        options: ['Giá trị sử dụng và Giá trị', 'Cung và Cầu', 'Tiền tệ và Vàng', 'Lợi nhuận và Thuế'],
        answerIndex: 0
      }
    ]
  }
];

const CERTIFICATES = [
  { name: 'Chứng chỉ Nền tảng Cơ khí Ứng dụng', status: 'Đã cấp', date: '12/2026', score: '8.8/10' },
  { name: 'Chứng chỉ An toàn & Đọc bản vẽ CAD', status: 'Đang học (72%)', date: 'Dự kiến 01/2027', score: '—' },
  { name: 'Chứng chỉ Thiết kế Chi tiết máy', status: 'Chưa mở khóa', date: 'Cần hoàn thành học phần 2', score: '—' }
];

const STORAGE_KEY = 'mech_ready_state_v23';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isSafeImageSrc(src) {
  if (!src || typeof src !== 'string') return false;
  return src.startsWith('blob:') || /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(src);
}

const draftImageUrls = {};
let demoOtpCode = null;
function safeUrl(url) {
  if (!url) return '';
  try {
    const parsed = new URL(String(url), window.location.origin);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed.href : '';
  } catch {
    return '';
  }
}

const CONTENT_MODERATION_RULES = {
  maxTitleLength: 120,
  maxDescLength: 300,
  maxEssayLength: 2000,
  blockedPatterns: [
    /<\s*script\b/i,
    /javascript\s*:/i,
    /\bon(error|load|click|mouseover)\s*=/i,
    /<\s*(iframe|object|embed)\b/i
  ],
  bannedKeywords: ['spam', 'scam', 'casino', 'cá độ', 'hack điểm', 'mua bán bằng']
};

/**
 * Kiểm duyệt nội dung đầu vào (tên học phần, mô tả, bài tự luận) theo quy tắc an toàn và chuẩn mực học thuật.
 */
function moderateContent(rawText, { maxLength = CONTENT_MODERATION_RULES.maxEssayLength, allowEmpty = false } = {}) {
  const text = String(rawText || '').trim();
  if (!allowEmpty && !text) {
    return { ok: false, reason: 'Nội dung không được để trống.', sanitized: '' };
  }
  if (text.length > maxLength) {
    return { ok: false, reason: `Nội dung vượt quá giới hạn ${maxLength} ký tự.`, sanitized: text };
  }
  if (CONTENT_MODERATION_RULES.blockedPatterns.some((re) => re.test(text))) {
    return { ok: false, reason: 'Nội dung chứa thẻ hoặc mã thực thi không được phép.', sanitized: text };
  }
  const lower = text.toLowerCase();
  const matchedKeyword = CONTENT_MODERATION_RULES.bannedKeywords.find((kw) => lower.includes(kw));
  if (matchedKeyword) {
    return { ok: false, reason: `Nội dung vi phạm quy tắc kiểm duyệt học thuật ("${matchedKeyword}").`, sanitized: text };
  }
  return { ok: true, sanitized: text };
}

const DEFAULT_ADMIN_EMAIL = 'dn8444949@gmail.com';
const DEFAULT_ADMIN_PASS = 'A9kP2xM7qR4vT8nZ3wL6yB5cH1jF9dS2gN4pV7mX3kQ8zR5tW1';

function normalizeIdentifier(raw) {
  const s = String(raw || '').trim();
  if (!s) return '';
  if (s.includes('@')) return s.toLowerCase();
  const compact = s.replace(/[\s().-]+/g, '');
  if (/^\+?84\d{8,11}$/.test(compact)) {
    return `0${compact.replace(/^\+?84/, '')}`;
  }
  if (/^0\d{8,11}$/.test(compact)) {
    return compact;
  }
  return s.toLowerCase();
}

function generateSecurityKey20() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let out = '';
  for (let i = 0; i < 20; i++) {
    out += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return out;
}

function isAdminPrivilege(role) {
  return role === 'admin' || role === 'moderator';
}

function ensureDefaultAdminUser(targetState) {
  if (!targetState) return;
  if (!Array.isArray(targetState.users)) targetState.users = [];
  if (!Array.isArray(targetState.announcements)) targetState.announcements = [];
  if (!Array.isArray(targetState.events)) targetState.events = [];
  if (!Array.isArray(targetState.recruitments)) targetState.recruitments = [];
  const adminNorm = normalizeIdentifier(DEFAULT_ADMIN_EMAIL);
  const existing = targetState.users.find((u) => u.normalizedId === adminNorm);
  if (!existing) {
    targetState.users.unshift({
      id: 'admin-root-1',
      name: 'Quản trị viên MechDrive',
      studentId: 'ADMIN-01',
      majorId: 1,
      identifier: DEFAULT_ADMIN_EMAIL,
      normalizedId: adminNorm,
      password: DEFAULT_ADMIN_PASS,
      role: 'admin',
      pin6: '000000',
      securityKey: 'MDRADMINROOTKEY00001',
      locked: false,
      cheatCount: 0,
      cheatLogs: [],
      completedCount: 0,
      avgScore: 0,
      createdAt: Date.now()
    });
  } else {
    existing.role = 'admin';
    existing.password = DEFAULT_ADMIN_PASS;
    existing.locked = false;
  }
  targetState.users.forEach((u) => {
    u.locked = Boolean(u.locked);
    u.cheatCount = Number(u.cheatCount) || 0;
    if (!Array.isArray(u.cheatLogs)) u.cheatLogs = [];
    u.completedCount = Number(u.completedCount) || 0;
    u.avgScore = Number(u.avgScore) || 0;
  });
}

function recordAccountCheatViolation(reason, contextLabel = 'Phòng thi') {
  if (!state.user || !state.user.loggedIn) return;
  const normCurrent = normalizeIdentifier(state.user.identifier);
  const rec = (state.users || []).find((u) => u.normalizedId === normCurrent);
  if (!rec) return;
  rec.cheatCount = (Number(rec.cheatCount) || 0) + 1;
  if (!Array.isArray(rec.cheatLogs)) rec.cheatLogs = [];
  rec.cheatLogs.push({
    reason: String(reason || 'Vi phạm quy chế'),
    context: contextLabel,
    at: new Date().toISOString()
  });
  if (rec.cheatLogs.length > 20) rec.cheatLogs = rec.cheatLogs.slice(-20);
  saveState();
}

function syncUserStatsToRoster() {
  if (!state.user || !state.user.loggedIn) return;
  const normCurrent = normalizeIdentifier(state.user.identifier);
  const rec = (state.users || []).find((u) => u.normalizedId === normCurrent);
  if (!rec) return;
  const comp = getStudentCompetency();
  const avgNum = parseFloat(comp.avgScore);
  rec.completedCount = comp.completedCount || 0;
  rec.avgScore = Number.isNaN(avgNum) ? 0 : avgNum;
  if (state.user.avatar) rec.avatar = state.user.avatar;
  if (state.isOnline && window.MechDriveStorage?.syncLeaderboardMember) {
    window.MechDriveStorage.syncLeaderboardMember({
      identifier: rec.normalizedId || rec.identifier,
      name: rec.name,
      avgScore: rec.avgScore,
      completedCount: rec.completedCount,
      locked: rec.locked,
      cheatCount: rec.cheatCount,
      avatar: rec.avatar || ''
    }).catch(() => {});
  }
}

function loadState() {
  try {
    Object.keys(localStorage).forEach((k) => {
      if (k.startsWith('mech_ready_state_') && k !== STORAGE_KEY) {
        localStorage.removeItem(k);
      }
    });
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      delete parsed.accounts;
      delete parsed.lastOtp;
      delete parsed.draftImages;
      if (!parsed.completedExercises) parsed.completedExercises = {};
      if (!parsed.careerAssessments) parsed.careerAssessments = [];
      if (!parsed.competencyExamScores) parsed.competencyExamScores = {};
      if (!parsed.draftMcqAnswers) parsed.draftMcqAnswers = {};
      if (!parsed.feedbackReports) parsed.feedbackReports = [];
      if (!parsed.errorLogs) parsed.errorLogs = [];
      if (isAdminPrivilege(parsed.user?.role) && !parsed.user?.accessToken && !sessionStorage.getItem('mechdrive_admin_session')) {
        parsed.user.role = 'student';
      }
      ensureDefaultAdminUser(parsed);
      parsed.isOnline = navigator.onLine !== false;
      return parsed;
    }
  } catch {
    // ignore
  }
  const fresh = {
    isOnline: navigator.onLine !== false,
    user: {
      loggedIn: false,
      role: 'guest',
      name: '',
      identifier: '',
      studentId: '',
      provider: '',
      id: '',
      accessToken: '',
      securityKey: ''
    },
    users: [],
    announcements: [],
    events: [],
    recruitments: [],
    pendingAttempts: [],
    courses: INITIAL_COURSES,
    drafts: {},
    draftMcqAnswers: {},
    completedExercises: {},
    careerAssessments: [],
    competencyExamScores: {},
    feedbackReports: [],
    errorLogs: []
  };
  ensureDefaultAdminUser(fresh);
  return fresh;
}

let state = loadState();
let currentPage = 0;
let searchQuery = '';
let filterCategory = 'all';
let filterStatus = 'all';
let filterDate = 'all';
let sortBy = 'default';
let uiStatus = 'ready'; // 'ready' | 'loading' | 'error' | 'empty'
let showAll = false;
const PAGE_SIZE = 4;

function recordRuntimeError(message, source = '') {
  try {
    if (!state.errorLogs) state.errorLogs = [];
    state.errorLogs.push({
      message: String(message || 'Unknown error').slice(0, 240),
      source: String(source || '').slice(0, 120),
      at: new Date().toISOString()
    });
    if (state.errorLogs.length > 30) {
      state.errorLogs = state.errorLogs.slice(-30);
    }
    saveState();
  } catch {
    // ignore
  }
}

window.onerror = (msg, src, line) => {
  recordRuntimeError(msg, `${src || ''}:${line || 0}`);
};

window.addEventListener('unhandledrejection', (e) => {
  const reason = e && e.reason ? e.reason.message || String(e.reason) : 'Unhandled Promise Rejection';
  recordRuntimeError(reason, 'unhandledrejection');
});

function syncCourseProgress(courseId) {
  const course = state.courses.find((c) => c.id === courseId);
  if (!course) return;
  const cMap = (state.completedExercises && state.completedExercises[courseId]) || {};
  const completedCount = Object.values(cMap).filter(Boolean).length;
  course.progress = Math.min(100, Math.round((completedCount / 10) * 100));
}

function resetLearningProgressState() {
  state.courses.forEach((c) => {
    c.progress = 0;
    c.downloaded = false;
    delete c.quizPassed;
  });
  state.completedExercises = {};
  state.competencyExamScores = {};
  state.careerAssessments = [];
  state.drafts = {};
  state.draftMcqAnswers = {};
  state.pendingAttempts = [];
  Object.keys(draftImageUrls).forEach((k) => {
    try {
      if (draftImageUrls[k] && draftImageUrls[k].startsWith('blob:')) URL.revokeObjectURL(draftImageUrls[k]);
    } catch {
      // ignore
    }
    delete draftImageUrls[k];
  });
  if (window.MechDriveStorage && typeof window.MechDriveStorage.openDB === 'function') {
    window.MechDriveStorage.openDB()
      .then((db) => {
        const stores = ['files', 'draft_images'].filter((s) => db.objectStoreNames.contains(s));
        if (stores.length === 0) return;
        const tx = db.transaction(stores, 'readwrite');
        stores.forEach((s) => tx.objectStore(s).clear());
      })
      .catch(() => {});
  }
}

function saveState() {
  try {
    delete state.accounts;
    delete state.lastOtp;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota / private mode errors
  }
}

const homeView = document.getElementById('homeView');
const subPageView = document.getElementById('subPageView');
const cardsTrack = document.getElementById('cardsTrack');
const paginationDots = document.getElementById('paginationDots');
const visibleCount = document.getElementById('visibleCount');
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const netStatusChip = document.getElementById('netStatusChip');
const netStatusText = document.getElementById('netStatusText');
const drawerNetLabel = document.getElementById('drawerNetLabel');
const metricDownloaded = document.getElementById('metricDownloaded');
const metricPendingInline = document.getElementById('metricPendingInline');
const metricProgress = document.getElementById('metricProgress');
const offlineCountBadge = document.getElementById('offlineCountBadge');
const pendingCountBadge = document.getElementById('pendingCountBadge');

const navDrawer = document.getElementById('navDrawer');
const drawerOverlay = document.getElementById('drawerOverlay');
const menuToggleBtn = document.getElementById('menuToggleBtn');
const closeDrawerBtn = document.getElementById('closeDrawerBtn');
const toastEl = document.getElementById('toast');

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2800);
}

let examTimerInterval = null;
let examMonitorCleanup = null;
let compExamTimerInterval = null;
let compExamMonitorCleanup = null;

function clearExamTimer() {
  if (examTimerInterval) {
    clearInterval(examTimerInterval);
    examTimerInterval = null;
  }
}

function clearExamMonitors() {
  if (typeof examMonitorCleanup === 'function') {
    examMonitorCleanup();
    examMonitorCleanup = null;
  }
}

function clearCompExamRuntime() {
  if (compExamTimerInterval) {
    clearInterval(compExamTimerInterval);
    compExamTimerInterval = null;
  }
  if (typeof compExamMonitorCleanup === 'function') {
    compExamMonitorCleanup();
    compExamMonitorCleanup = null;
  }
}

function showHome(fromPopState = false) {
  clearExamTimer();
  clearExamMonitors();
  clearCompExamRuntime();
  subPageView.classList.add('hidden');
  homeView.classList.remove('hidden');
  if (typeof syncNavActive === 'function') {
    syncNavActive(filterStatus === 'offline' ? 'offline' : 'home');
  }
  if (!fromPopState && window.location.hash === '#subpage') {
    history.replaceState(null, '', '#top');
  }
  window.scrollTo(0, 0);
}

function showSubPage(html, fromPopState = false) {
  clearExamTimer();
  clearExamMonitors();
  clearCompExamRuntime();
  homeView.classList.add('hidden');
  subPageView.innerHTML = html;
  subPageView.classList.remove('hidden');
  if (!fromPopState) {
    history.pushState({ view: 'subpage' }, '', '#subpage');
  }
  const focusTarget = subPageView.querySelector('h1, .back-btn');
  if (focusTarget) {
    if (!focusTarget.hasAttribute('tabindex') && focusTarget.tagName === 'H1') {
      focusTarget.setAttribute('tabindex', '-1');
    }
    focusTarget.focus({ preventScroll: true });
  }
  window.scrollTo(0, 0);
}

window.addEventListener('popstate', () => {
  if (!subPageView.classList.contains('hidden')) {
    showHome(true);
  }
});

function stripVietnamese(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

function getCourseYear(course) {
  if (course.updatedYear) return course.updatedYear;
  if (course.id <= 4) return '2026';
  if (course.id <= 8) return '2025';
  return '2024';
}

function getFilteredCourses() {
  if (uiStatus === 'empty') return [];
  let list = [...state.courses];
  if (filterStatus === 'offline') {
    list = list.filter((c) => c.downloaded);
  } else if (filterStatus === 'online') {
    list = list.filter((c) => !c.downloaded);
  }
  if (filterCategory !== 'all') {
    list = list.filter((c) => c.category === filterCategory);
  }
  if (filterDate !== 'all') {
    list = list.filter((c) => getCourseYear(c) === filterDate);
  }
  const q = stripVietnamese(searchQuery.trim());
  if (q) {
    list = list.filter(
      (c) =>
        stripVietnamese(c.title).includes(q) ||
        stripVietnamese(c.desc).includes(q) ||
        stripVietnamese(c.category).includes(q) ||
        (c.refs && c.refs.some((r) => stripVietnamese(r.title).includes(q))) ||
        String(c.id) === q
    );
  }
  if (sortBy === 'az') {
    list.sort((a, b) => a.title.localeCompare(b.title, 'vi'));
  } else if (sortBy === 'progress') {
    list.sort((a, b) => b.progress - a.progress);
  } else if (sortBy === 'newest') {
    list.sort((a, b) => Number(getCourseYear(b)) - Number(getCourseYear(a)));
  }
  return list;
}

function getRole() {
  if (!state.user || !state.user.loggedIn) return 'guest';
  if (isAdminPrivilege(state.user.role)) {
    if (!state.user.accessToken && !sessionStorage.getItem('mechdrive_admin_session')) {
      return 'student';
    }
    return state.user.role;
  }
  return state.user.role || 'student';
}

function getRoleLabel(role) {
  if (role === 'admin') return 'Admin';
  if (role === 'moderator') return 'Moderator';
  if (role === 'student' || role === 'user') return 'Học viên';
  return 'Khách';
}

function requireLoggedIn(actionName) {
  if (getRole() === 'guest') {
    showToast(`Khách không thể ${actionName}. Vui lòng đăng nhập.`);
    return false;
  }
  return true;
}

function renderMetrics() {
  const downloadedCount = state.courses.filter((c) => c.downloaded).length;
  const pendingCount = state.pendingAttempts.filter((a) => a.status === 'pending').length;
  const avgProgress = Math.round(state.courses.reduce((s, c) => s + c.progress, 0) / state.courses.length);
  const role = getRole();

  metricDownloaded.textContent = `${downloadedCount}/${state.courses.length} gói`;
  metricPendingInline.textContent = `${pendingCount} chờ đồng bộ`;
  metricProgress.textContent = `${avgProgress}%`;
  offlineCountBadge.textContent = String(downloadedCount);
  pendingCountBadge.textContent = String(pendingCount);

  const profileBtn = document.getElementById('profileBtn');
  const adminTopBtn = document.getElementById('adminTopBtn');
  const drawerAdminNav = document.getElementById('drawerAdminNav');
  const drawerAuthNav = document.getElementById('drawerAuthNav');

  if (profileBtn) {
    const label = role === 'guest' ? 'Đăng nhập / Hồ sơ' : `Hồ sơ: ${state.user.name}`;
    profileBtn.setAttribute('aria-label', label);
    profileBtn.setAttribute('title', label);
    if (role !== 'guest' && state.user?.avatar) {
      profileBtn.innerHTML = `<img src="${escapeHtml(state.user.avatar)}" alt="Ảnh đại diện" class="header-avatar-img" />`;
    } else {
      profileBtn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
          <circle cx="12" cy="7" r="4"></circle>
        </svg>
      `;
    }
  }
  const infoTitleEl = document.querySelector('.info-title');
  if (infoTitleEl) {
    infoTitleEl.textContent =
      role === 'guest'
        ? 'Phân tích yêu cầu tuyển dụng & Thiết kế kế hoạch phát triển năng lực nghề nghiệp'
        : `Xin chào ${state.user.name} — Phân tích yêu cầu tuyển dụng & Phát triển năng lực`;
  }
  if (adminTopBtn) adminTopBtn.classList.toggle('hidden', !isAdminPrivilege(role));
  if (drawerAdminNav) drawerAdminNav.classList.toggle('hidden', !isAdminPrivilege(role));
  if (drawerAuthNav) drawerAuthNav.textContent = role === 'guest' ? 'Đăng nhập / Đăng ký' : 'Chuyển tài khoản';
  syncUserStatsToRoster();
  renderHomePersonalHub();
  renderHomeBulletin();
  renderHomeLeaderboard();

  if (state.isOnline) {
    netStatusChip.classList.remove('offline');
    netStatusText.textContent = pendingCount > 0 ? `Online · ${pendingCount} chờ sync` : 'Online · Đã đồng bộ';
    drawerNetLabel.textContent = 'Online';
    drawerNetLabel.className = 'status-online';
  } else {
    netStatusChip.classList.add('offline');
    netStatusText.textContent = 'Offline · Dùng bản cục bộ';
    drawerNetLabel.textContent = 'Offline';
    drawerNetLabel.className = 'status-offline';
  }
}

let activeBulletinTab = 'announcements';

function renderHomeBulletin() {
  const host = document.getElementById('homeBulletinSection');
  if (!host) return;
  const isAdmin = isAdminPrivilege(getRole());
  const anns = state.announcements || [];
  const evts = state.events || [];
  const recs = state.recruitments || [];

  let itemsHtml = '';
  if (activeBulletinTab === 'announcements') {
    itemsHtml = anns.length
      ? anns
          .slice()
          .reverse()
          .map(
            (a) => `
          <div class="bulletin-card">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <span class="bulletin-level-badge">${escapeHtml(a.level || 'Thông báo')}</span>
              ${isAdmin ? `<button class="footer-link-btn bulletin-del-btn" data-kind="announcements" data-id="${escapeHtml(a.id)}" type="button" style="font-size:0.78rem;">Xóa</button>` : ''}
            </div>
            <strong style="font-size:0.95rem; color:var(--navy);">${escapeHtml(a.title)}</strong>
            <p style="margin:0; font-size:0.84rem; color:var(--muted);">${escapeHtml(a.content)}</p>
          </div>`
          )
          .join('')
      : `<p style="margin:8px 0 0; font-size:0.86rem; color:var(--muted);">Chưa có thông báo mới từ Quản trị viên.</p>`;
  } else if (activeBulletinTab === 'events') {
    itemsHtml = evts.length
      ? evts
          .slice()
          .reverse()
          .map(
            (ev) => `
          <div class="bulletin-card">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <span class="bulletin-level-badge">${escapeHtml(ev.time || 'Sắp diễn ra')}</span>
              ${isAdmin ? `<button class="footer-link-btn bulletin-del-btn" data-kind="events" data-id="${escapeHtml(ev.id)}" type="button" style="font-size:0.78rem;">Xóa</button>` : ''}
            </div>
            <strong style="font-size:0.95rem; color:var(--navy);">${escapeHtml(ev.name)}</strong>
            <div style="font-size:0.8rem; color:var(--navy);">${escapeHtml(ev.location || '')}</div>
            <p style="margin:0; font-size:0.84rem; color:var(--muted);">${escapeHtml(ev.description || '')}</p>
          </div>`
          )
          .join('')
      : `<p style="margin:8px 0 0; font-size:0.86rem; color:var(--muted);">Chưa có sự kiện nào được đăng.</p>`;
  } else {
    itemsHtml = recs.length
      ? recs
          .slice()
          .reverse()
          .map(
            (r) => `
          <div class="bulletin-card">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <span class="bulletin-level-badge">${escapeHtml(r.type || 'Tuyển dụng')}</span>
              ${isAdmin ? `<button class="footer-link-btn bulletin-del-btn" data-kind="recruitments" data-id="${escapeHtml(r.id)}" type="button" style="font-size:0.78rem;">Xóa</button>` : ''}
            </div>
            <strong style="font-size:0.95rem; color:var(--navy);">${escapeHtml(r.position)}</strong>
            <div style="font-size:0.82rem; font-weight:600; color:var(--navy);">${escapeHtml(r.company)}</div>
            <p style="margin:0; font-size:0.84rem; color:var(--muted);">${escapeHtml(r.salaryReq || '')}</p>
          </div>`
          )
          .join('')
      : `<p style="margin:8px 0 0; font-size:0.86rem; color:var(--muted);">Chưa có tin tuyển dụng nào.</p>`;
  }

  host.innerHTML = `
    <div class="section-header" style="margin-bottom:10px;">
      <div>
        <h2 class="section-title" style="margin-bottom:2px;">Bảng tin &amp; Cơ hội nghề nghiệp</h2>
        <p class="section-subtitle">Thông báo học vụ, sự kiện kỹ thuật và tin tuyển dụng từ Admin.</p>
      </div>
      ${isAdmin ? `<button id="bulletinQuickAddBtn" class="btn-outline-orange" type="button" style="height:34px; font-size:0.82rem;">+ Đăng nhanh</button>` : ''}
    </div>
    <div class="exercise-tabs" style="margin-bottom:10px;">
      <button class="exercise-tab bulletin-tab-btn ${activeBulletinTab === 'announcements' ? 'active' : ''}" data-btab="announcements" type="button">Thông báo (${anns.length})</button>
      <button class="exercise-tab bulletin-tab-btn ${activeBulletinTab === 'events' ? 'active' : ''}" data-btab="events" type="button">Sự kiện (${evts.length})</button>
      <button class="exercise-tab bulletin-tab-btn ${activeBulletinTab === 'recruitments' ? 'active' : ''}" data-btab="recruitments" type="button">Tuyển dụng (${recs.length})</button>
    </div>
    <div class="bulletin-grid">${itemsHtml}</div>
  `;

  host.querySelectorAll('.bulletin-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeBulletinTab = btn.dataset.btab;
      renderHomeBulletin();
    });
  });
  const quickAddBtn = host.querySelector('#bulletinQuickAddBtn');
  if (quickAddBtn) quickAddBtn.addEventListener('click', openAdminPage);
  host.querySelectorAll('.bulletin-del-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const kind = btn.dataset.kind;
      const itemId = btn.dataset.id;
      if (Array.isArray(state[kind])) {
        state[kind] = state[kind].filter((item) => String(item.id) !== String(itemId));
        saveState();
        renderHomeBulletin();
        showToast('Đã xóa mục khỏi bảng tin.');
      }
    });
  });
}

function renderHomePersonalHub() {
  const host = document.getElementById('homePersonalHub');
  if (!host) return;
  const role = getRole();
  const comp = getStudentCompetency();
  const downloadedCount = state.courses.filter((c) => c.downloaded).length;
  const pendingCount = state.pendingAttempts.filter((a) => a.status === 'pending').length;
  const nextCourse = state.courses.find((c) => (c.progress || 0) < 100) || state.courses[0];
  const quickCount = Object.keys(state.quickCompetencyScores || {}).length;

  const tier =
    comp.completedCount >= 14 ? 'Hạng Vàng' : comp.completedCount >= 7 ? 'Hạng Bạc' : 'Hạng Đồng';
  const badges = [
    { label: 'Khởi động', earned: comp.completedCount >= 1 || role !== 'guest' },
    { label: 'Sơ đồ 6 cạnh', earned: quickCount > 0 },
    { label: 'Chuyên cần (7+)', earned: comp.completedCount >= 7 },
    { label: 'Offline Ready', earned: downloadedCount >= 2 }
  ];

  host.innerHTML = `
    <div class="personal-hub-grid">
      <div class="hub-card hub-card-blue">
        <span class="hub-tag">Mục tiêu &amp; Tiến độ</span>
        <strong style="font-size:0.96rem; color:var(--navy);">Hoàn thành ${comp.completedCount} bài tập</strong>
        <div style="font-size:0.82rem; color:var(--muted);">Đã tải ${downloadedCount}/${state.courses.length} gói Offline · Điểm TB: <strong>${escapeHtml(comp.avgScore)}</strong></div>
        <div class="course-progress-track" style="margin-top:auto;">
          <div class="course-progress-fill" style="width:${Math.min(100, Math.round((comp.completedCount / 10) * 100))}%; background:var(--royal);"></div>
        </div>
      </div>

      <div class="hub-card hub-card-amber">
        <span class="hub-tag">Việc cần làm ngay</span>
        <strong style="font-size:0.96rem; color:var(--navy);">${
          pendingCount > 0
            ? `${pendingCount} bài đang chờ đồng bộ`
            : nextCourse
              ? `Ôn tập: ${escapeHtml(nextCourse.title)}`
              : 'Đánh giá năng lực 6 cạnh'
        }</strong>
        <div style="font-size:0.82rem; color:var(--muted);">${
          quickCount === 0
            ? 'Làm bài test nhanh 12 câu để vẽ sơ đồ lục giác của bạn.'
            : 'Tiếp tục hoàn thành học phần để mở khóa chứng chỉ MDR.'
        }</div>
        <div style="margin-top:auto;">
          <button id="hubActionBtn" class="btn-solid-orange" type="button" style="height:34px; font-size:0.82rem;">${
            quickCount === 0 ? 'Đánh giá 6 cạnh →' : 'Học tiếp ngay →'
          }</button>
        </div>
      </div>

      <div class="hub-card">
        <span class="hub-tag">Huy hiệu &amp; Hạng</span>
        <strong style="font-size:0.96rem; color:var(--navy);">${escapeHtml(tier)} · ${badges.filter((b) => b.earned).length}/${badges.length} huy hiệu</strong>
        <div class="hub-badge-list" style="margin-top:auto;">
          ${badges
            .map((b) => `<span class="hub-badge-pill ${b.earned ? 'earned' : ''}">${b.earned ? '✓ ' : ''}${escapeHtml(b.label)}</span>`)
            .join('')}
        </div>
      </div>
    </div>
  `;

  const actionBtn = host.querySelector('#hubActionBtn');
  if (actionBtn) {
    actionBtn.addEventListener('click', () => {
      if (quickCount === 0) {
        syncNavActive('competency');
        openCompetencyPage(1);
      } else if (nextCourse) {
        openCoursePage(nextCourse.id);
      }
    });
  }
}

let cloudLeaderboardRows = [];
let lastLeaderboardFetchAt = 0;

function refreshCloudLeaderboard(force = false) {
  if (!state.isOnline || !window.MechDriveStorage?.fetchPublicLeaderboard) return Promise.resolve(false);
  const now = Date.now();
  if (!force && now - lastLeaderboardFetchAt < 12000) return Promise.resolve(false);
  lastLeaderboardFetchAt = now;
  return window.MechDriveStorage.fetchPublicLeaderboard().then((res) => {
    if (res && res.ok && Array.isArray(res.rows)) {
      cloudLeaderboardRows = res.rows;
      renderHomeLeaderboard(true);
      return true;
    }
    return false;
  }).catch(() => false);
}

function renderHomeLeaderboard(skipCloudFetch = false) {
  const host = document.getElementById('homeLeaderboardSection');
  if (!host) return;
  if (!skipCloudFetch) refreshCloudLeaderboard();

  const localEligible = (state.users || [])
    .filter((u) => !u.locked)
    .map((u) => ({
      name: u.name,
      role: u.role,
      avgScore: Number(u.avgScore || 0),
      completedCount: Number(u.completedCount || 0),
      avatar: u.avatar || ''
    }));

  const mergedMap = new Map();
  cloudLeaderboardRows.forEach((row) => {
    const key = (row.full_name || '').trim().toLowerCase();
    if (!key) return;
    mergedMap.set(key, {
      name: row.full_name,
      role: row.role || 'user',
      avgScore: Number(row.avg_score || 0),
      completedCount: Number(row.completed_count || 0),
      avatar: row.avatar_url || ''
    });
  });
  localEligible.forEach((u) => {
    const key = (u.name || '').trim().toLowerCase();
    if (!key) return;
    const prev = mergedMap.get(key);
    if (!prev || u.completedCount >= prev.completedCount) {
      mergedMap.set(key, u);
    }
  });

  const eligible = Array.from(mergedMap.values())
    .sort((a, b) => b.avgScore - a.avgScore || b.completedCount - a.completedCount)
    .slice(0, 10);

  host.innerHTML = `
    <div class="section-header" style="margin-bottom:6px; gap:10px; align-items:flex-start;">
      <div>
        <h2 class="section-title" style="margin-bottom:2px;">Bảng xếp hạng học viên</h2>
        <p class="section-subtitle">Xếp hạng theo Điểm trung bình &amp; Số bài hoàn thành (${cloudLeaderboardRows.length ? 'Đã đồng bộ máy chủ chung' : 'Cục bộ'}).</p>
      </div>
      <button id="reloadLeaderboardBtn" class="btn-outline-orange" type="button" style="height:34px; padding:0 12px; font-size:0.82rem; white-space:nowrap; flex-shrink:0;" title="Tải lại bảng xếp hạng">↻ Làm mới</button>
    </div>
    ${
      eligible.length === 0
        ? `<p style="margin:8px 0 0; font-size:0.86rem; color:var(--muted);">Chưa có học viên nào trên bảng xếp hạng.</p>`
        : `<div class="leaderboard-list">
        ${eligible
          .map((u, idx) => {
            const rankClass = idx === 0 ? 'rank-1' : idx === 1 ? 'rank-2' : idx === 2 ? 'rank-3' : '';
            const rankText = idx === 0 ? 'Top 1' : idx === 1 ? 'Top 2' : idx === 2 ? 'Top 3' : `#${idx + 1}`;
            const initials = escapeHtml((u.name || 'HV').trim().slice(0, 2).toUpperCase());
            return `
            <div class="leaderboard-row">
              <div class="leaderboard-left">
                <span class="rank-badge ${rankClass}">${rankText}</span>
                <div class="lb-avatar">
                  ${u.avatar ? `<img src="${escapeHtml(u.avatar)}" alt="${escapeHtml(u.name)}" class="header-avatar-img" />` : initials}
                </div>
                <div>
                  <div style="font-weight:700; font-size:0.9rem; color:var(--navy);">${escapeHtml(u.name)}</div>
                  <div style="font-size:0.76rem; color:var(--muted);">${escapeHtml(getRoleLabel(u.role))}</div>
                </div>
              </div>
              <div style="display:flex; gap:14px; align-items:center; font-size:0.84rem;">
                <span>Điểm TB: <strong style="color:var(--orange);">${Number(u.avgScore || 0).toFixed(1)}/10</strong></span>
                <span>Hoàn thành: <strong>${Number(u.completedCount || 0)} bài</strong></span>
              </div>
            </div>`;
          })
          .join('')}
      </div>`
    }
  `;

  const reloadLbBtn = host.querySelector('#reloadLeaderboardBtn');
  if (reloadLbBtn) {
    reloadLbBtn.addEventListener('click', async () => {
      if (!state.isOnline) {
        showToast('Đang Offline, hiển thị bảng xếp hạng cục bộ.');
        return;
      }
      reloadLbBtn.disabled = true;
      reloadLbBtn.textContent = 'Đang tải...';
      const ok = await refreshCloudLeaderboard(true);
      if (document.body.contains(reloadLbBtn)) {
        reloadLbBtn.disabled = false;
        reloadLbBtn.textContent = '↻ Làm mới';
      }
      showToast(ok ? 'Đã cập nhật Bảng xếp hạng mới nhất.' : 'Không thể tải dữ liệu mới lúc này.');
    });
  }
}

function renderCourses() {
  if (uiStatus === 'loading') {
    cardsTrack.innerHTML = Array.from({ length: 4 })
      .map(
        () => `
      <div class="skeleton-card">
        <div class="skeleton-box" style="height:210px;"></div>
        <div style="padding:14px 16px; display:flex; flex-direction:column; gap:10px;">
          <div class="skeleton-box" style="height:14px; width:85%; border-radius:6px;"></div>
          <div class="skeleton-box" style="height:14px; width:60%; border-radius:6px;"></div>
        </div>
      </div>
    `
      )
      .join('');
    paginationDots.innerHTML = '';
    return;
  }

  if (uiStatus === 'error') {
    visibleCount.textContent = '0';
    cardsTrack.innerHTML = `
      <div class="state-box error">
        <h3>Không thể tải danh sách học phần</h3>
        <p>Đã xảy ra sự cố kết nối khi lấy dữ liệu từ máy chủ. Vui lòng kiểm tra mạng hoặc bấm Thử lại.</p>
        <button id="retryLoadBtn" class="btn-solid-orange" type="button">Thử lại</button>
      </div>
    `;
    document.getElementById('retryLoadBtn').addEventListener('click', () => {
      uiStatus = 'loading';
      renderCourses();
      setTimeout(() => {
        uiStatus = 'ready';
        renderCourses();
        showToast('Đã tải lại dữ liệu thành công.');
      }, 650);
    });
    paginationDots.innerHTML = '';
    return;
  }

  const filtered = getFilteredCourses();
  visibleCount.textContent = String(filtered.length);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  if (currentPage >= totalPages) currentPage = totalPages - 1;

  const pageItems = showAll ? filtered : filtered.slice(currentPage * PAGE_SIZE, currentPage * PAGE_SIZE + PAGE_SIZE);

  if (pageItems.length === 0) {
    const showAllSearchBtn = filterStatus === 'offline' && searchQuery.trim().length > 0;
    cardsTrack.innerHTML = `
      <div class="state-box">
        <h3>Chưa tìm thấy học phần phù hợp</h3>
        <p>Không có dữ liệu khớp với từ khóa hoặc bộ lọc hiện tại. Bạn có thể xóa bộ lọc để xem lại toàn bộ danh sách.</p>
        <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
          ${showAllSearchBtn ? `<button id="searchAllCoursesBtn" class="btn-solid-orange" type="button">Tìm trong tất cả ${state.courses.length} ngành</button>` : ''}
          <button id="clearAllFiltersBtn" class="btn-outline-orange" type="button">Xóa bộ lọc</button>
        </div>
      </div>
    `;
    const searchAllBtn = document.getElementById('searchAllCoursesBtn');
    if (searchAllBtn) {
      searchAllBtn.addEventListener('click', () => {
        filterStatus = 'all';
        document.getElementById('filterStatus').value = 'all';
        syncNavActive('home');
        currentPage = 0;
        renderCourses();
      });
    }
    document.getElementById('clearAllFiltersBtn').addEventListener('click', () => {
      resetFilters();
    });
  } else {
    cardsTrack.innerHTML = pageItems
      .map(
        (course) => `
      <article class="course-card" data-course-id="${course.id}" tabindex="0" role="button" aria-label="Mở ${escapeHtml(course.title)}">
        <div class="card-cover ${escapeHtml(course.coverTheme)}">
          <div class="cover-center-box">
            <div class="cover-course-title">${escapeHtml(course.title)}</div>
          </div>
        </div>

        <div class="card-body">
          <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.84rem; font-weight:700; color:var(--navy);">
            <span>Tiến độ</span>
            <span>${escapeHtml(course.progress)}%</span>
          </div>
          <div class="course-progress-track" aria-label="Tiến độ ${escapeHtml(course.progress)}%">
            <div class="course-progress-fill" style="width:${Math.max(0, Math.min(100, Number(course.progress) || 0))}%"></div>
          </div>
          <div class="course-action-link">Xem tài liệu &amp; thi →</div>
        </div>
      </article>
    `
      )
      .join('');
  }

  const dotCount = showAll ? 1 : totalPages;
  paginationDots.innerHTML = Array.from({ length: dotCount })
    .map(
      (_, idx) => `
    <button
      class="page-dot ${idx === currentPage ? 'active' : ''}"
      data-page="${idx}"
      role="tab"
      aria-selected="${idx === currentPage ? 'true' : 'false'}"
      aria-label="Trang ${idx + 1}"
    ></button>
  `
    )
    .join('');

  const bottomBar = document.querySelector('.cards-bottom-bar');
  if (bottomBar) bottomBar.classList.toggle('hidden', showAll);
  const prevBtn = document.getElementById('prevPageBtn');
  const nextBtn = document.getElementById('nextPageBtn');
  if (prevBtn) prevBtn.disabled = showAll || currentPage <= 0;
  if (nextBtn) nextBtn.disabled = showAll || currentPage >= totalPages - 1;
}

function handleDrawerKeydown(e) {
  if (e.key === 'Escape') {
    closeDrawer();
    return;
  }
  if (e.key !== 'Tab') return;
  const focusables = navDrawer.querySelectorAll(
    'button:not([disabled]):not(.hidden), [href], input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
  );
  if (focusables.length === 0) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

function openDrawer() {
  navDrawer.classList.add('open');
  navDrawer.removeAttribute('inert');
  navDrawer.setAttribute('aria-hidden', 'false');
  navDrawer.setAttribute('role', 'dialog');
  navDrawer.setAttribute('aria-modal', 'true');
  drawerOverlay.classList.remove('hidden');
  if (menuToggleBtn) menuToggleBtn.setAttribute('aria-expanded', 'true');
  document.addEventListener('keydown', handleDrawerKeydown);
  if (closeDrawerBtn) closeDrawerBtn.focus();
}

function closeDrawer() {
  navDrawer.classList.remove('open');
  navDrawer.setAttribute('inert', '');
  navDrawer.setAttribute('aria-hidden', 'true');
  navDrawer.removeAttribute('role');
  navDrawer.removeAttribute('aria-modal');
  drawerOverlay.classList.add('hidden');
  if (menuToggleBtn) {
    menuToggleBtn.setAttribute('aria-expanded', 'false');
    menuToggleBtn.focus();
  }
  document.removeEventListener('keydown', handleDrawerKeydown);
}

// Trang chi tiết ngành/học phần (Normal Page)
function openCoursePage(courseId) {
  syncNavActive('home');
  const course = state.courses.find((c) => c.id === courseId);
  if (!course) return;

  showSubPage(`
    <div class="subpage-topbar">
      <button id="backHomeBtn" class="back-btn" type="button">← Quay lại danh sách</button>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button id="goExamBtn" class="btn-solid-orange" type="button">Vào phòng thi môn này</button>
        ${
          safeUrl(course.categoryUrl)
            ? `<a href="${escapeHtml(safeUrl(course.categoryUrl))}" target="_blank" rel="noopener" class="btn-secondary">Mở trên Thư viện số HYUTE</a>`
            : ''
        }
      </div>
    </div>

    <div class="page-header-box">
      <div>
        <h1>${escapeHtml(course.title)}</h1>
        <p>${escapeHtml(course.instructor)} · ${escapeHtml(course.version)} · Dung lượng gói Offline: ${escapeHtml(course.fileSize)}</p>
      </div>
      <button id="downloadCourseBtn" class="btn-outline-orange" type="button">
        ${course.downloaded ? 'Đã lưu trong máy' : 'Lưu bộ đề ôn tập Offline'}
      </button>
    </div>

    <div class="two-col-layout">
      <div class="panel-card">
        <h2>Tài liệu &amp; Giáo trình từ Thư viện số HYUTE</h2>
        <ul class="doc-list">
          ${(course.refs || [])
            .map(
              (r) => {
                const href = safeUrl(r.url);
                return `
            <li class="doc-item">
              ${
                href
                  ? `<a href="${escapeHtml(href)}" target="_blank" rel="noopener">${escapeHtml(r.title)}</a>
              <a href="${escapeHtml(href)}" target="_blank" rel="noopener" class="btn-secondary" style="height:34px; padding:0 12px; font-size:0.82rem;">Mở</a>`
                  : `<span>${escapeHtml(r.title)}</span>`
              }
            </li>
          `;
              }
            )
            .join('')}
        </ul>
      </div>

      <div class="panel-card">
        <h3>Thông tin học phần</h3>
        <p style="color:var(--muted); line-height:1.6; margin:0 0 14px;">${escapeHtml(course.desc)}</p>
        <p style="margin:0 0 8px;"><strong>Tiến độ hiện tại:</strong> ${course.progress}%</p>
        <p style="margin:0 0 12px;"><strong>Trạng thái lưu trữ:</strong> ${course.downloaded ? 'Đã tải về bộ nhớ máy' : 'Chưa tải về máy'}</p>
        <p style="font-size:0.78rem; color:var(--muted); margin:0 0 14px; line-height:1.5;">
          Nguồn tham khảo: Các liên kết <code>thuvienso.hyute.edu.vn</code> thuộc bản quyền Thư viện số Trường ĐH Công nghệ Kỹ thuật Hưng Yên (HYUTE).
        </p>
        <button id="goExamBtn2" class="btn-solid-orange" type="button" style="width:100%; margin-bottom:10px;">Làm bài trắc nghiệm &amp; tự luận</button>
        <button id="toggleCourseFeedbackBtn" class="btn-secondary" type="button" style="width:100%;">Báo lỗi câu hỏi / Góp ý</button>
        <form id="courseFeedbackForm" class="hidden" style="margin-top:12px;">
          <textarea id="courseFeedbackInput" class="essay-area" style="min-height:80px;" placeholder="Nhập nội dung góp ý hoặc báo lỗi tài liệu..."></textarea>
          <button class="btn-solid-orange" type="submit" style="margin-top:8px; height:34px; padding:0 12px; font-size:0.82rem;">Gửi báo lỗi</button>
        </form>
      </div>
    </div>
  `);

  document.getElementById('backHomeBtn').addEventListener('click', showHome);
  document.getElementById('goExamBtn').addEventListener('click', () => openExamPage(course.id));
  document.getElementById('goExamBtn2').addEventListener('click', () => openExamPage(course.id));
  document.getElementById('toggleCourseFeedbackBtn').addEventListener('click', () => {
    document.getElementById('courseFeedbackForm').classList.toggle('hidden');
  });
  document.getElementById('courseFeedbackForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const mod = moderateContent(document.getElementById('courseFeedbackInput').value, { maxLength: 600 });
    if (!mod.ok) {
      showToast(mod.reason);
      return;
    }
    if (!state.feedbackReports) state.feedbackReports = [];
    state.feedbackReports.push({
      id: `fb-${Date.now()}`,
      target: course.title,
      message: mod.sanitized,
      user: state.user?.name || 'Khách',
      at: new Date().toISOString()
    });
    saveState();
    pushFeedbackToSupabase(course.id, 'suggestion', `[${course.title}] ${mod.sanitized}`);
    e.target.reset();
    e.target.classList.add('hidden');
    showToast('Cảm ơn bạn! Góp ý đã được ghi nhận.');
  });

  document.getElementById('downloadCourseBtn').addEventListener('click', async () => {
    if (!course.downloaded && !state.isOnline) {
      showToast('Đang Offline. Hãy bật mạng để tải tài liệu mới.');
      return;
    }
    course.downloaded = true;
    if (window.MechDriveStorage) {
      try {
        await window.MechDriveStorage.saveMaterialPackageLocally(course);
      } catch {
        // ignore IndexedDB error and keep local state updated
      }
    }
    saveState();
    renderMetrics();
    renderCourses();
    showToast(`Đã lưu tài liệu "${course.title}" vào bộ nhớ cục bộ.`);
    openCoursePage(course.id);
  });
}

function shuffleQuestionOptions(questionObj) {
  const opts = (questionObj.options || []).map((text, idx) => ({
    text,
    isCorrect: idx === questionObj.answerIndex
  }));
  for (let i = opts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [opts[i], opts[j]] = [opts[j], opts[i]];
  }
  return {
    question: questionObj.question,
    options: opts.map((o) => o.text),
    answerIndex: Math.max(0, opts.findIndex((o) => o.isCorrect)),
    explanation: questionObj.explanation || ''
  };
}

function getCourseExercises(course) {
  const bankQuestions = window.MECHDRIVE_QUESTION_BANK && Array.isArray(window.MECHDRIVE_QUESTION_BANK[course.id])
    ? window.MECHDRIVE_QUESTION_BANK[course.id]
    : null;
  const baseQuiz = course.quiz && course.quiz.length ? course.quiz : INITIAL_COURSES[0].quiz;
  const refs = course.refs && course.refs.length ? course.refs : [{ title: course.title }];
  const topicDimensions = [
    'Khái niệm nền tảng',
    'Quy trình kỹ thuật',
    'Thông số tiêu chuẩn',
    'Phân tích sai số & kiểm định',
    'An toàn & vận hành thực tế',
    'Ứng dụng phần mềm chuyên ngành',
    'Đọc hiểu tài liệu & bản vẽ',
    'Tối ưu hóa phương án thiết kế',
    'Xử lý sự cố thường gặp',
    'Tổng hợp & đánh giá học phần'
  ];

  return Array.from({ length: 10 }, (_, idx) => {
    const refTitle = refs[idx % refs.length].title;
    const quizList = [];
    if (bankQuestions && bankQuestions.length > 0) {
      const offset = (idx * 5) % bankQuestions.length;
      for (let qNum = 0; qNum < 50; qNum++) {
        const srcQ = bankQuestions[(offset + qNum) % bankQuestions.length];
        quizList.push(shuffleQuestionOptions(srcQ));
      }
    } else {
      for (let qNum = 0; qNum < 50; qNum++) {
      if (qNum < baseQuiz.length) {
        quizList.push(shuffleQuestionOptions(baseQuiz[qNum]));
      } else {
        const refItem = refs[(idx + qNum) % refs.length].title;
        const dim = topicDimensions[qNum % topicDimensions.length];
        const templateIdx = qNum % 4;
        let rawQ;
        if (templateIdx === 0) {
          rawQ = {
            question: `[${course.title} · Bài ${idx + 1} · Câu ${qNum + 1}] Nội dung "${dim}" trong "${refItem}" yêu cầu sinh viên ưu tiên điều gì?`,
            options: [
              `Nắm vững nguyên lý cốt lõi và đối chiếu chuẩn đầu ra ${course.category}`,
              'Bỏ qua bước kiểm tra thông số đầu vào',
              'Áp dụng máy móc không cần kiểm chứng điều kiện biên',
              'Chỉ ghi nhớ tên tài liệu mà không thực hành'
            ],
            answerIndex: 0
          };
        } else if (templateIdx === 1) {
          rawQ = {
            question: `[${course.title} · Bài ${idx + 1} · Câu ${qNum + 1}] Khi giải bài tập về "${refItem}" ở mức độ ${dim.toLowerCase()}, bước đầu tiên hợp lý là:`,
            options: [
              'Xác định giả thiết, dữ kiện đề bài và đơn vị tính chuẩn',
              'Chọn ngẫu nhiên kết quả rồi suy ngược lại',
              'Bỏ qua phần phân tích điều kiện làm việc',
              'Không cần lập sơ đồ hoặc dàn ý giải'
            ],
            answerIndex: 0
          };
        } else if (templateIdx === 2) {
          rawQ = {
            question: `[${course.title} · Bài ${idx + 1} · Câu ${qNum + 1}] Yếu tố nào giúp đảm bảo độ chính xác khi ôn tập "${refItem}" (${dim})?`,
            options: [
              'Kiểm tra chéo kết quả với lý thuyết và bài tập mẫu HYUTE',
              'Bỏ qua sai số cho phép của hệ thống',
              'Không cần đối chiếu tài liệu hướng dẫn',
              'Làm tắt mọi bước tính toán trung gian'
            ],
            answerIndex: 0
          };
        } else {
          rawQ = {
            question: `[${course.title} · Bài ${idx + 1} · Câu ${qNum + 1}] Trong học phần "${course.title}" (${dim}), chuẩn đầu ra quan trọng nhất gắn với "${refItem}" là:`,
            options: [
              `Vận dụng kiến thức ${course.category} để phân tích và giải quyết bài toán thực tế`,
              'Học thuộc lòng đáp án mà không hiểu bản chất',
              'Tách rời lý thuyết khỏi ứng dụng thực hành',
              'Bỏ qua yêu cầu an toàn và quy chuẩn kỹ thuật'
            ],
            answerIndex: 0
          };
        }
        quizList.push(shuffleQuestionOptions(rawQ));
      }
    }
    }

    return {
      index: idx,
      label: `Bài ${idx + 1}`,
      title: `Bài ${idx + 1}: Thực hành ${course.title} (${refTitle})`,
      quiz: quizList,
      essayPrompt: `Trình bày tóm tắt phương pháp giải quyết vấn đề trọng tâm trong ${refTitle} (Bài ${idx + 1}).`
    };
  });
}

function getStudentCompetency(courseId = null) {
  const map = state.completedExercises || {};
  const threshold = 7;
  let completedCount = 0;
  const scores = [];

  if (courseId !== null) {
    const cMap = map[courseId] || {};
    Object.values(cMap).forEach((entry) => {
      if (entry) {
        completedCount++;
        if (typeof entry.score === 'number') scores.push(entry.score);
      }
    });
  } else {
    Object.values(map).forEach((cMap) => {
      Object.values(cMap || {}).forEach((entry) => {
        if (entry) {
          completedCount++;
          if (typeof entry.score === 'number') scores.push(entry.score);
        }
      });
    });
  }

  const avgScoreNum = scores.length ? scores.reduce((s, v) => s + v, 0) / scores.length : 0;
  const avgScore = scores.length ? `${avgScoreNum.toFixed(1)}/10` : '—';
  let rating = 'Đang rèn luyện';
  if (completedCount >= 9 && avgScoreNum >= 8.5) rating = 'Xuất sắc';
  else if (completedCount >= 8 && avgScoreNum >= 7.0) rating = 'Khá';
  else if (completedCount >= threshold) rating = 'Đạt chuẩn (>= 7 bài)';

  return {
    completedCount,
    threshold,
    avgScore,
    rating,
    eligibleForCert: completedCount >= threshold
  };
}

// Trang Phòng luyện thi toàn màn hình (Normal Page)
function openExamPage(courseId = 1, exerciseIdx = 0, confirmed = false) {
  syncNavActive('exam');
  const course = state.courses.find((c) => c.id === courseId) || state.courses[0];
  const exercises = getCourseExercises(course);
  const safeExIdx = Math.max(0, Math.min(exercises.length - 1, Number(exerciseIdx) || 0));
  const currentEx = exercises[safeExIdx];
  const draftKey = `${course.id}_ex${safeExIdx}`;
  const savedDraft = state.drafts[draftKey] || state.drafts[course.id] || '';
  const questions = currentEx.quiz || [];
  const cachedImgSrc = isSafeImageSrc(draftImageUrls[draftKey]) ? draftImageUrls[draftKey] : '';
  const comp = getStudentCompetency(course.id);
  const courseDoneMap = (state.completedExercises && state.completedExercises[course.id]) || {};

  if (!confirmed) {
    const savedMcq = (state.draftMcqAnswers && state.draftMcqAnswers[draftKey]) || {};

  showSubPage(`
      <div class="subpage-topbar">
        <button id="backCourseBtn" class="back-btn" type="button">← Quay lại trang chủ</button>
        <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
          <label for="examCourseSelect" style="font-size:0.88rem; font-weight:600;">Chọn môn thi:</label>
          <select id="examCourseSelect" style="height:38px; border-radius:10px; border:1px solid var(--border); padding:0 12px;">
            ${state.courses.map((c) => `<option value="${escapeHtml(c.id)}" ${c.id === course.id ? 'selected' : ''}>${escapeHtml(c.title)}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="page-header-box">
        <div>
          <h1>Xác nhận vào thi: ${escapeHtml(course.title)}</h1>
          <p>${escapeHtml(currentEx.title)}</p>
        </div>
        <span class="cover-badge-status ${course.downloaded ? 'saved' : ''}" style="border:1px solid var(--border);">
          ${course.downloaded ? 'Sẵn sàng thi Offline' : 'Chế độ trực tuyến'}
        </span>
      </div>

      <div class="exercise-tabs" role="tablist" aria-label="Danh sách 10 bài tập theo ngành">
        ${exercises
          .map((ex) => {
            const isDone = Boolean(courseDoneMap[ex.index]);
            const isActive = ex.index === safeExIdx;
            return `<button class="exercise-tab ${isDone ? 'done' : ''} ${isActive ? 'active' : ''}" data-ex-idx="${ex.index}" type="button">${escapeHtml(ex.label)}${isDone ? ' ✓' : ''}</button>`;
          })
          .join('')}
      </div>

      <div class="panel-card" style="max-width:680px; margin:0 auto;">
        ${
          getRole() === 'guest'
            ? `<div class="guest-cta-banner">
                <span>Bạn đang ở chế độ Khách. Đăng nhập để lưu điểm và đồng bộ kết quả thi.</span>
                <button id="examGuestLoginBtn" class="btn-solid-orange" type="button" style="height:34px; padding:0 12px; font-size:0.82rem;">Đăng nhập ngay</button>
              </div>`
            : ''
        }
        <h2 style="margin-bottom:10px;">Thông tin &amp; Quy chế phòng thi</h2>
        <ul style="margin:0 0 16px 18px; padding:0; line-height:1.8; font-size:0.92rem;">
          <li><strong>Ngành / Học phần:</strong> ${escapeHtml(course.title)}</li>
          <li><strong>Bài tập:</strong> ${escapeHtml(currentEx.label)} / 10</li>
          <li><strong>Cấu trúc đề:</strong> ${questions.length} câu trắc nghiệm + Phần tự luận</li>
          <li><strong>Thời gian làm bài:</strong> 45:00 (45 phút, tự động nộp khi hết giờ)</li>
          <li><strong>Chế độ chống gian lận:</strong> Khóa chuột phải/sao chép câu hỏi trắc nghiệm; cảnh báo khi chuyển tab hoặc rời cửa sổ (tối đa 3 lần, vi phạm 3/3 tự động khóa &amp; nộp bài).</li>
        </ul>

        <label style="display:flex; align-items:flex-start; gap:10px; margin-bottom:16px; cursor:pointer; font-size:0.9rem; font-weight:600;">
          <input id="confirmExamRulesChk" type="checkbox" style="margin-top:3px;" />
          <span>Tôi đã đọc kỹ thông tin bài thi và đồng ý tuân thủ quy chế chống gian lận.</span>
        </label>

        <button id="startConfirmedExamBtn" class="btn-solid-orange" type="button">Xác nhận bắt đầu thi</button>
      </div>
    `);

    const guestLoginBtn = document.getElementById('examGuestLoginBtn');
    if (guestLoginBtn) guestLoginBtn.addEventListener('click', () => openAuthPage('login', 'email'));
    document.getElementById('backCourseBtn').addEventListener('click', showHome);
    document.getElementById('examCourseSelect').addEventListener('change', (e) => {
      openExamPage(Number(e.target.value), 0, false);
    });
    subPageView.querySelectorAll('.exercise-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        openExamPage(course.id, Number(tab.dataset.exIdx), false);
      });
    });
    document.getElementById('startConfirmedExamBtn').addEventListener('click', () => {
      const chk = document.getElementById('confirmExamRulesChk');
      if (!chk || !chk.checked) {
        showToast('Vui lòng tick xác nhận đồng ý quy chế thi trước khi bắt đầu.');
        return;
      }
      openExamPage(course.id, safeExIdx, true);
    });
    return;
  }

  const savedMcq = (state.draftMcqAnswers && state.draftMcqAnswers[draftKey]) || {};

  showSubPage(`
    <div class="subpage-topbar">
      <button id="backCourseBtn" class="back-btn" type="button">← Quay lại trang chủ</button>
      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
        <span id="examTimerDisplay" class="exam-timer-pill" role="timer" aria-live="off">⏱ 45:00</span>
        <label for="examCourseSelect" style="font-size:0.88rem; font-weight:600;">Chọn môn thi:</label>
        <select id="examCourseSelect" style="height:38px; border-radius:10px; border:1px solid var(--border); padding:0 12px;">
          ${state.courses.map((c) => `<option value="${escapeHtml(c.id)}" ${c.id === course.id ? 'selected' : ''}>${escapeHtml(c.title)}</option>`).join('')}
        </select>
      </div>
    </div>

    <div class="page-header-box">
      <div>
        <h1>Phòng luyện thi: ${escapeHtml(course.title)}</h1>
        <p>${escapeHtml(currentEx.title)} · ${questions.length} câu trắc nghiệm + Tự luận (45 phút/bài · ${state.isOnline ? 'Online' : 'Offline'})</p>
      </div>
      <span class="cover-badge-status ${course.downloaded ? 'saved' : ''}" style="border:1px solid var(--border);">
        ${course.downloaded ? 'Sẵn sàng thi Offline' : 'Chế độ trực tuyến'}
      </span>
    </div>

    <div class="exercise-tabs" role="tablist" aria-label="Danh sách 10 bài tập theo ngành">
      ${exercises
        .map((ex) => {
          const isDone = Boolean(courseDoneMap[ex.index]);
          const isActive = ex.index === safeExIdx;
          return `<button class="exercise-tab ${isDone ? 'done' : ''} ${isActive ? 'active' : ''}" data-ex-idx="${ex.index}" type="button">${escapeHtml(ex.label)}${isDone ? ' ✓' : ''}</button>`;
        })
        .join('')}
    </div>

    <div class="exam-layout">
      <div style="display:flex; flex-direction:column; gap:18px;">
        <div id="mcqQuestionsCard" class="panel-card">
          <h2>Phần 1: Trắc nghiệm (${questions.length} câu)</h2>
          ${questions
            .map(
              (q, qIdx) => `
            <div id="examQBlock_${qIdx}" style="padding:14px 0; border-bottom:1px solid var(--border);">
              <p style="margin:0 0 10px; font-weight:600;">Câu ${qIdx + 1}: ${escapeHtml(q.question)}</p>
              ${q.options
                .map(
                  (opt, oIdx) => `
                <label class="quiz-option">
                  <input type="radio" name="examQ_${qIdx}" value="${oIdx}" ${Number(savedMcq[qIdx]) === oIdx ? 'checked' : ''} />
                  <span>${escapeHtml(opt)}</span>
                </label>
              `
                )
                .join('')}
            </div>
          `
            )
            .join('')}
          <div style="margin-top:16px; display:flex; gap:12px; align-items:center; flex-wrap:wrap;">
            <button id="submitExamQuizBtn" class="btn-solid-orange" type="button">Nộp phần trắc nghiệm</button>
            <span id="examQuizFeedback" style="font-weight:600; font-size:0.9rem;"></span>
          </div>
          <div id="examQuizExplanations" class="hidden" style="margin-top:12px; padding:12px; background:var(--bg-soft); border:1px solid var(--border); border-radius:8px; font-size:0.84rem;"></div>
        </div>

        <div class="panel-card">
          <h2>Phần 2: Tự luận (Lưu nháp &amp; Nén ảnh cục bộ)</h2>
          <p style="font-size:0.86rem; color:var(--muted); margin:0 0 10px;">${escapeHtml(currentEx.essayPrompt)}</p>
          <textarea id="examEssayInput" class="essay-area" placeholder="Nhập lời giải tự luận hoặc ghi chú bài làm...">${escapeHtml(savedDraft)}</textarea>
          <div style="margin-top:12px;">
            <label for="examEssayImgInput" style="display:block; font-size:0.85rem; font-weight:600; margin-bottom:6px;">Đính kèm ảnh bài làm (tự động nén trước khi lưu/upload):</label>
            <input id="examEssayImgInput" type="file" accept="image/*" />
            <div id="essayImgPreviewBox" style="margin-top:10px;">
              ${
                cachedImgSrc
                  ? `<img src="${escapeHtml(cachedImgSrc)}" alt="Ảnh bài làm" class="essay-preview-img" title="Nhấn để phóng to/thu nhỏ" style="display:block; margin-bottom:6px;" />
                     <button id="removeEssayImgBtn" class="btn-secondary" type="button" style="height:32px; padding:0 10px; font-size:0.78rem;">Xóa ảnh</button>`
                  : ''
              }
            </div>
          </div>
          <div style="margin-top:12px; display:flex; gap:10px; flex-wrap:wrap;">
            <button id="saveExamEssayBtn" class="btn-outline-orange" type="button">Lưu nháp / Gửi bài tự luận</button>
          </div>
        </div>
      </div>

      <aside class="panel-card">
        <h3>Phiếu trả lời (${escapeHtml(currentEx.label)})</h3>
        <div id="cheatStatusBadge" class="cheat-badge">Chống gian lận: Bật · Vi phạm: 0/3</div>
        <p style="font-size:0.85rem; color:var(--muted); margin:0;">Trạng thái đồng bộ hiện tại: <strong>${state.isOnline ? 'Online' : 'Offline'}</strong></p>
        <div class="exam-q-nav">
          ${questions.map((_, idx) => `<button class="exam-q-chip" data-q="${idx}" type="button">${idx + 1}</button>`).join('')}
        </div>
        <button id="examSyncBtn" class="btn-secondary" type="button" style="width:100%; margin-bottom:8px;">Đồng bộ bài làm lên Cloud</button>
        <button id="toggleExamFeedbackBtn" class="btn-outline-orange" type="button" style="width:100%; height:36px; font-size:0.82rem;">Báo lỗi câu hỏi / Góp ý</button>
        <form id="examFeedbackForm" class="hidden" style="margin-top:10px;">
          <textarea id="examFeedbackInput" class="essay-area" style="min-height:74px;" placeholder="Mô tả câu hỏi lỗi hoặc góp ý..."></textarea>
          <button class="btn-solid-orange" type="submit" style="margin-top:6px; height:32px; padding:0 12px; font-size:0.8rem;">Gửi góp ý</button>
        </form>

        <div class="competency-box">
          <div style="font-weight:700; margin-bottom:6px;">Năng lực tổng quát sinh viên</div>
          <div>Hoàn thành: <strong>${comp.completedCount} / 10 bài</strong></div>
          <div>Ngưỡng chứng chỉ: <strong>${comp.threshold} / 10 bài</strong></div>
          <div>Điểm TB: <strong>${escapeHtml(comp.avgScore)}</strong></div>
          <div>Đánh giá: <strong>${escapeHtml(comp.rating)}</strong></div>
        </div>
      </aside>
    </div>
  `);

  const markExerciseCompleted = (scoreVal = null) => {
    if (!state.completedExercises) state.completedExercises = {};
    if (!state.completedExercises[course.id]) state.completedExercises[course.id] = {};
    const prev = state.completedExercises[course.id][safeExIdx] || {};
    state.completedExercises[course.id][safeExIdx] = {
      completedAt: Date.now(),
      score: typeof scoreVal === 'number' ? scoreVal : prev.score ?? null
    };
    syncCourseProgress(course.id);
  };

  let remainingSec = 2700;
  let cheatWarnings = 0;
  let examLocked = false;
  const timerEl = document.getElementById('examTimerDisplay');
  const cheatBadgeEl = document.getElementById('cheatStatusBadge');
  const mcqCardEl = document.getElementById('mcqQuestionsCard');
  const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  const lockExamInputs = () => {
    examLocked = true;
    subPageView.querySelectorAll('input[name^="examQ_"]').forEach((el) => {
      el.disabled = true;
    });
    const subBtn = document.getElementById('submitExamQuizBtn');
    if (subBtn) subBtn.disabled = true;
  };

  const submitQuizWork = async (isAuto = false) => {
    if (!isAuto && examLocked) {
      showToast('Bài thi đã bị khóa do vi phạm quy chế.');
      return;
    }
    if (!isAuto && !requireLoggedIn('nộp bài thi')) return;
    let correct = 0;
    let answered = 0;
    questions.forEach((q, qIdx) => {
      const sel = document.querySelector(`input[name="examQ_${qIdx}"]:checked`);
      if (sel) {
        answered++;
        if (Number(sel.value) === q.answerIndex) correct++;
      }
    });
    const fb = document.getElementById('examQuizFeedback');
    if (!isAuto && answered === 0) {
      fb.textContent = 'Vui lòng chọn ít nhất 1 đáp án.';
      fb.style.color = '#b45309';
      return;
    }
    const score = Math.round((correct / Math.max(1, questions.length)) * 100) / 10;
    if (fb) {
      fb.textContent = `Kết quả: Đúng ${correct}/${questions.length} câu (${score}/10) · Vi phạm: ${cheatWarnings}/3.`;
      fb.style.color = correct === questions.length ? '#15803d' : '#111827';
    }
    const expBox = document.getElementById('examQuizExplanations');
    if (expBox) {
      const explainedItems = questions
        .map((q, qIdx) => {
          const sel = document.querySelector(`input[name="examQ_${qIdx}"]:checked`);
          if (!sel || !q.explanation) return '';
          const ok = Number(sel.value) === q.answerIndex;
          return `<div style="margin-bottom:6px;"><strong style="color:${ok ? '#15803d' : '#b45309'};">Câu ${qIdx + 1} (${ok ? 'Đúng' : 'Sai'}):</strong> ${escapeHtml(q.explanation)}</div>`;
        })
        .filter(Boolean);
      if (explainedItems.length > 0) {
        expBox.innerHTML = `<div style="font-weight:700; margin-bottom:6px;">Giải thích đáp án:</div>${explainedItems.join('')}`;
        expBox.classList.remove('hidden');
      }
    }
    if (getRole() !== 'guest') {
      markExerciseCompleted(score);
      state.pendingAttempts.push({
        id: crypto.randomUUID ? crypto.randomUUID() : `att-${Date.now()}`,
        courseId: course.id,
        courseTitle: `${course.title} (${currentEx.label})`,
        type: 'Trắc nghiệm',
        note: `Đúng ${correct}/${questions.length} câu · Vi phạm: ${cheatWarnings}/3`,
        score,
        cheatWarnings,
        status: 'pending',
        client_updated_at: Date.now(),
        updatedAt: 'Vừa xong'
      });
      saveState();
      renderMetrics();
      renderCourses();
      if (state.isOnline) {
        await syncPending();
      } else if (!isAuto) {
        showToast('Đã chấm và lưu tạm (chờ đồng bộ) vì đang Offline.');
      }
    }
  };

  let lastViolationAt = 0;
  const recordCheatViolation = async (reason) => {
    if (examLocked) return;
    const now = Date.now();
    if (now - lastViolationAt < 800) return;
    lastViolationAt = now;
    cheatWarnings = Math.min(3, cheatWarnings + 1);
    if (cheatBadgeEl) {
      cheatBadgeEl.textContent = `Chống gian lận: Bật · Vi phạm: ${cheatWarnings}/3`;
      cheatBadgeEl.classList.add('warn');
    }
    if (cheatWarnings >= 3) {
      clearExamTimer();
      clearExamMonitors();
      lockExamInputs();
      recordAccountCheatViolation(reason, 'Phòng luyện thi');
      await submitQuizWork(true);
      showToast('Vi phạm chống gian lận 3/3! Bài thi đã bị khóa và tự động nộp.');
    } else {
      showToast(`Cảnh báo gian lận (${cheatWarnings}/3): ${reason}`);
    }
  };

  const onVisibilityChange = () => {
    if (document.hidden) recordCheatViolation('Bạn vừa chuyển tab/ẩn trình duyệt.');
  };
  const onWindowBlur = () => {
    recordCheatViolation('Bạn vừa rời khỏi cửa sổ phòng thi.');
  };
  const onDocumentKeydown = (e) => {
    const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
    const isInput = tag === 'INPUT' || tag === 'TEXTAREA';
    if (!isInput && (e.key === 'F12' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c'))) {
      e.preventDefault();
      showToast('Không được phép sao chép hoặc mở DevTools trong khi thi.');
    }
  };
  const onBlockMcqAction = (e) => {
    e.preventDefault();
    showToast('Chế độ chống gian lận: không cho phép sao chép nội dung câu hỏi.');
  };

  document.addEventListener('visibilitychange', onVisibilityChange);
  window.addEventListener('blur', onWindowBlur);
  document.addEventListener('keydown', onDocumentKeydown);
  if (mcqCardEl) {
    mcqCardEl.addEventListener('contextmenu', onBlockMcqAction);
    mcqCardEl.addEventListener('copy', onBlockMcqAction);
    mcqCardEl.addEventListener('cut', onBlockMcqAction);
  }
  examMonitorCleanup = () => {
    document.removeEventListener('visibilitychange', onVisibilityChange);
    window.removeEventListener('blur', onWindowBlur);
    document.removeEventListener('keydown', onDocumentKeydown);
    if (mcqCardEl) {
      mcqCardEl.removeEventListener('contextmenu', onBlockMcqAction);
      mcqCardEl.removeEventListener('copy', onBlockMcqAction);
      mcqCardEl.removeEventListener('cut', onBlockMcqAction);
    }
  };

  examTimerInterval = setInterval(async () => {
    remainingSec = Math.max(0, remainingSec - 1);
    if (timerEl) {
      timerEl.textContent = `⏱ ${formatTime(remainingSec)}`;
      timerEl.classList.toggle('urgent', remainingSec <= 30);
    }
    if (remainingSec === 0) {
      clearExamTimer();
      clearExamMonitors();
      lockExamInputs();
      const essayEl = document.getElementById('examEssayInput');
      if (essayEl && essayEl.value.trim()) {
        state.drafts[draftKey] = essayEl.value.trim();
        if (getRole() !== 'guest') markExerciseCompleted();
        saveState();
      }
      await submitQuizWork(true);
      showToast(`Hết giờ 45:00 cho ${currentEx.label}! Hệ thống đã tự động lưu/nộp bài.`);
    }
  }, 1000);

  const bindEssayImgActions = () => {
    const box = document.getElementById('essayImgPreviewBox');
    if (!box) return;
    const img = box.querySelector('.essay-preview-img');
    if (img) {
      img.addEventListener('click', () => img.classList.toggle('zoomed'));
    }
    const rmBtn = document.getElementById('removeEssayImgBtn');
    if (rmBtn) {
      rmBtn.addEventListener('click', async () => {
        delete draftImageUrls[draftKey];
        if (window.MechDriveStorage && typeof window.MechDriveStorage.deleteDraftImageBlob === 'function') {
          await window.MechDriveStorage.deleteDraftImageBlob(draftKey).catch(() => {});
        }
        box.innerHTML = '';
        showToast('Đã xóa ảnh bài làm.');
      });
    }
  };
  bindEssayImgActions();

  if (!cachedImgSrc && window.MechDriveStorage && typeof window.MechDriveStorage.getDraftImageObjectUrl === 'function') {
    window.MechDriveStorage.getDraftImageObjectUrl(draftKey).then((objUrl) => {
      if (!isSafeImageSrc(objUrl)) return;
      draftImageUrls[draftKey] = objUrl;
      const box = document.getElementById('essayImgPreviewBox');
      if (box) {
        box.innerHTML = `<img src="${escapeHtml(objUrl)}" alt="Ảnh bài làm" class="essay-preview-img" title="Nhấn để phóng to/thu nhỏ" style="display:block; margin-bottom:6px;" /><button id="removeEssayImgBtn" class="btn-secondary" type="button" style="height:32px; padding:0 10px; font-size:0.78rem;">Xóa ảnh</button>`;
        bindEssayImgActions();
      }
    }).catch(() => {});
  }

  subPageView.querySelectorAll('.exercise-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const essayEl = document.getElementById('examEssayInput');
      if (essayEl) {
        state.drafts[draftKey] = essayEl.value.trim();
        saveState();
      }
      openExamPage(course.id, Number(tab.dataset.exIdx));
    });
  });

  subPageView.querySelectorAll('.exam-q-chip[data-q]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const target = document.getElementById(`examQBlock_${chip.dataset.q}`);
      if (target) target.scrollIntoView({ behavior: 'auto', block: 'nearest' });
    });
  });

  const syncAnsweredChips = () => {
    if (!state.draftMcqAnswers) state.draftMcqAnswers = {};
    if (!state.draftMcqAnswers[draftKey]) state.draftMcqAnswers[draftKey] = {};
    questions.forEach((_, qIdx) => {
      const sel = document.querySelector(`input[name="examQ_${qIdx}"]:checked`);
      const checked = Boolean(sel);
      if (checked) {
        state.draftMcqAnswers[draftKey][qIdx] = Number(sel.value);
      }
      const chip = subPageView.querySelector(`.exam-q-chip[data-q="${qIdx}"]`);
      if (chip) chip.classList.toggle('answered', checked);
    });
    saveState();
  };
  subPageView.querySelectorAll('input[name^="examQ_"]').forEach((inp) => {
    inp.addEventListener('change', syncAnsweredChips);
  });
  syncAnsweredChips();

  document.getElementById('backCourseBtn').addEventListener('click', showHome);
  document.getElementById('examCourseSelect').addEventListener('change', (e) => {
    const essayEl = document.getElementById('examEssayInput');
    if (essayEl) {
      state.drafts[draftKey] = essayEl.value.trim();
      saveState();
    }
    openExamPage(Number(e.target.value), 0);
  });

  document.getElementById('submitExamQuizBtn').addEventListener('click', () => submitQuizWork(false));

  const essayImgInput = document.getElementById('examEssayImgInput');
  if (essayImgInput) {
    essayImgInput.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file || !window.MechDriveStorage) return;
      try {
        const res = await window.MechDriveStorage.compressImageFile(file);
        let imgSrc = '';
        if (res.blob && typeof window.MechDriveStorage.saveDraftImageBlob === 'function') {
          await window.MechDriveStorage.saveDraftImageBlob(draftKey, res.blob);
          imgSrc = URL.createObjectURL(res.blob);
        } else if (res.previewUrl) {
          imgSrc = res.previewUrl;
        } else if (res.dataUrl) {
          imgSrc = res.dataUrl;
        }
        if (!isSafeImageSrc(imgSrc)) {
          showToast('Định dạng ảnh không hợp lệ.');
          return;
        }
        draftImageUrls[draftKey] = imgSrc;
        document.getElementById('essayImgPreviewBox').innerHTML = `
          <img src="${escapeHtml(imgSrc)}" alt="Ảnh bài làm đã nén" class="essay-preview-img" title="Nhấn để phóng to/thu nhỏ" style="display:block; margin-bottom:6px;" />
          <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
            <span style="font-size:0.8rem; color:#15803d;">Đã nén: ${(res.originalBytes / 1024).toFixed(0)} KB → ${(res.compressedBytes / 1024).toFixed(0)} KB</span>
            <button id="removeEssayImgBtn" class="btn-secondary" type="button" style="height:32px; padding:0 10px; font-size:0.78rem;">Xóa ảnh</button>
          </div>
        `;
        bindEssayImgActions();
      } catch (err) {
        showToast(err.message);
      }
    });
  }

  document.getElementById('saveExamEssayBtn').addEventListener('click', async () => {
    if (!requireLoggedIn('lưu và gửi bài tự luận')) return;
    const rawText = document.getElementById('examEssayInput').value;
    const hasImage = isSafeImageSrc(draftImageUrls[draftKey]);
    const mod = moderateContent(rawText, {
      maxLength: CONTENT_MODERATION_RULES.maxEssayLength,
      allowEmpty: hasImage
    });
    if (!mod.ok) {
      showToast(mod.reason);
      return;
    }
    const text = mod.sanitized;
    state.drafts[draftKey] = text;
    markExerciseCompleted();
    state.pendingAttempts.push({
      id: (crypto.randomUUID ? crypto.randomUUID() : `att-${Date.now()}`),
      courseId: course.id,
      courseTitle: `${course.title} (${currentEx.label})`,
      type: 'Tự luận',
      draftKey,
      note: text || 'Bài làm đính kèm ảnh',
      status: 'pending',
      client_updated_at: Date.now(),
      updatedAt: 'Vừa xong'
    });
    saveState();
    renderMetrics();
    if (state.isOnline) {
      await syncPending();
    } else {
      showToast('Đã lưu nháp tự luận vào máy (chờ đồng bộ).');
    }
  });

  document.getElementById('examSyncBtn').addEventListener('click', syncPending);
  document.getElementById('toggleExamFeedbackBtn').addEventListener('click', () => {
    document.getElementById('examFeedbackForm').classList.toggle('hidden');
  });
  document.getElementById('examFeedbackForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const mod = moderateContent(document.getElementById('examFeedbackInput').value, { maxLength: 600 });
    if (!mod.ok) {
      showToast(mod.reason);
      return;
    }
    if (!state.feedbackReports) state.feedbackReports = [];
    state.feedbackReports.push({
      id: `fb-${Date.now()}`,
      target: `${course.title} (${currentEx.label})`,
      message: mod.sanitized,
      user: state.user?.name || 'Khách',
      at: new Date().toISOString()
    });
    saveState();
    pushFeedbackToSupabase(course.id, 'question_error', `[${course.title} - ${currentEx.label}] ${mod.sanitized}`);
    e.target.reset();
    e.target.classList.add('hidden');
    showToast('Đã gửi báo lỗi câu hỏi / góp ý.');
  });
}

async function pushFeedbackToSupabase(courseId, category, message) {
  const cfg = window.MechDriveStorage?.getSupabaseConfig?.();
  if (!cfg || !cfg.url || !cfg.anonKey || !state.isOnline || !state.user?.accessToken) return;
  try {
    await fetch(`${cfg.url.replace(/\/$/, '')}/rest/v1/feedback_reports`, {
      method: 'POST',
      headers: {
        apikey: cfg.anonKey,
        Authorization: `Bearer ${state.user.accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        user_id: state.user.id || null,
        course_id: courseId || null,
        category,
        message
      })
    });
  } catch {
    // fallback already saved locally in state.feedbackReports
  }
}

function computeCertificates() {
  const c1 = state.courses[0] || { id: 1, title: 'Cơ khí Ứng dụng', progress: 0 };
  const c2 = state.courses[1] || { id: 2, title: 'Điện - Tự động', progress: 0 };
  const c3 = state.courses[2] || { id: 3, title: 'Cơ khí động lực', progress: 0 };

  const buildCert = (id, name, course) => {
    const comp = getStudentCompetency(course.id);
    const earned = comp.completedCount >= 7;
    return {
      id,
      name,
      courseIds: [course.id],
      primaryCourseId: course.id,
      earned,
      status: earned ? 'Đủ điều kiện nhận chứng chỉ' : `${comp.completedCount}/7 bài`,
      date: earned ? 'Đạt chuẩn (>= 7 bài)' : `Cần thêm ${Math.max(0, 7 - comp.completedCount)} bài`,
      score: comp.avgScore
    };
  };

  return [
    buildCert('cert-1', `Chứng chỉ Nền tảng ${c1.title}`, c1),
    buildCert('cert-2', `Chứng chỉ Thực hành ${c2.title}`, c2),
    buildCert('cert-3', `Chứng chỉ Chuyên sâu ${c3.title}`, c3)
  ];
}

// Trang Chứng chỉ (Normal Page)
function getVietnamDateStr() {
  return new Intl.DateTimeFormat('vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }).format(new Date());
}

function getFixedCertCode(cert, idx) {
  return cert?.code || `MDR-2026-00${idx + 1}`;
}

function openCertificatesPage(initialVerifyCode = '') {
  syncNavActive('certificates');
  const certs = computeCertificates();

  showSubPage(`
    <div class="subpage-topbar">
      <button id="backHomeCertBtn" class="back-btn" type="button">← Quay lại trang chủ</button>
    </div>

    <div class="page-header-box">
      <div>
        <h1>Chứng chỉ MechDrive Ready</h1>
        <p>Theo dõi tiến độ hoàn thành học phần, xem chi tiết điều kiện và tải chứng chỉ.</p>
      </div>
    </div>

    <div class="doc-list">
      ${certs
        .map(
          (cert, idx) => `
        <div class="doc-item" style="flex-direction:column; align-items:stretch; gap:12px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
            <div>
              <div style="font-weight:700; font-size:1rem; margin-bottom:4px;">${escapeHtml(cert.name)}</div>
              <div style="font-size:0.86rem; color:var(--muted);">Thời gian: ${escapeHtml(cert.date)} · Điểm TB: ${escapeHtml(cert.score)}</div>
            </div>
            <span class="badge-pill">${escapeHtml(cert.status)}</span>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn-secondary cert-detail-btn" data-cert-idx="${idx}" type="button" style="height:36px; padding:0 12px; font-size:0.84rem;">Xem chi tiết</button>
            <button class="btn-outline-orange cert-open-course-btn" data-course-id="${escapeHtml(cert.primaryCourseId)}" type="button" style="height:36px; padding:0 12px; font-size:0.84rem;">${cert.earned ? 'Mở môn học' : 'Học tiếp'}</button>
            <button class="btn-solid-orange cert-print-btn" data-cert-idx="${idx}" type="button" style="height:36px; padding:0 12px; font-size:0.84rem;">Chỉnh sửa &amp; Tải chứng chỉ</button>
          </div>
          <div id="certDetail_${idx}" class="hidden" style="background:var(--bg-soft); border:1px solid var(--border); border-radius:8px; padding:10px 12px; font-size:0.85rem;">
            <strong>Học phần yêu cầu:</strong>
            <ul style="margin:6px 0 0 18px; padding:0;">
              ${cert.courseIds
                .map((cid) => {
                  const c = state.courses.find((item) => item.id === cid);
                  return c ? `<li>${escapeHtml(c.title)} — Tiến độ: <strong>${escapeHtml(c.progress)}%</strong></li>` : '';
                })
                .join('')}
            </ul>
          </div>
        </div>
      `
        )
        .join('')}
    </div>

  <section id="certStudioSection" class="cert-studio">
    <div class="cert-studio-header">
      <div>
        <h2 style="margin:0 0 4px; font-size:1.15rem;">Mẫu Chứng Chỉ MechDrive Ready</h2>
        <p style="margin:0; font-size:0.86rem; color:var(--muted);">Chọn ngành, chỉnh sửa họ tên người nhận rồi lưu về dạng ảnh PNG hoặc PDF.</p>
      </div>
    </div>

    <div id="certSyllabusBox" style="margin-bottom:18px;">
      ${window.MECHDRIVE_SYLLABUS ? window.MECHDRIVE_SYLLABUS.renderSyllabusHtml(certs[0]?.id || 'cert-1', state, escapeHtml) : ''}
    </div>

    <div class="cert-studio-grid">
      <div class="cert-form">
        <label>
          Chọn ngành / chứng chỉ
          <select id="certTrackSelect">
            ${certs
              .map((c, idx) => `<option value="${idx}">${escapeHtml(c.name)}</option>`)
              .join('')}
          </select>
        </label>
        <label>
          Họ và tên trên chứng chỉ
          <input id="certHolderInput" type="text" value="${escapeHtml(state.user?.name || 'Nguyễn Văn A')}" placeholder="Nhập họ và tên..." />
        </label>
        <label>
          Ngày cấp
          <input id="certDateInput" type="text" value="${escapeHtml(getVietnamDateStr())}" readonly aria-readonly="true" />
        </label>
        <label>
          Mã chứng chỉ
          <input id="certCodeInput" type="text" value="${escapeHtml(getFixedCertCode(certs[0], 0))}" readonly aria-readonly="true" />
        </label>
        <div class="cert-actions">
          <div id="certGateNotice" style="font-size:0.8rem; padding:8px 10px; border-radius:8px; background:#fff7ed; border:1px solid #fed7aa; color:#9a3412;"></div>
          <button id="certDownloadPngBtn" class="btn-solid-orange" type="button" style="height:40px;">Tải ảnh PNG</button>
          <button id="certPrintPdfBtn" class="btn-secondary" type="button" style="height:40px;">In / Lưu PDF</button>
        </div>
      </div>

      <div class="cert-paper-wrap">
        <div id="certPaperPreview" class="cert-paper">
          <div id="certSampleWatermark" class="cert-watermark hidden">MẪU XEM THỬ · SAMPLE</div>
          <div class="cert-paper-top">
            <img src="logo-mdr.jpg" alt="MDR Logo" class="cert-paper-logo" onerror="this.style.display='none'" />
            <div class="cert-paper-brand">
              <strong>MECHDRIVE READY · HYUTE</strong>
              <span>HỆ THỐNG ĐÀO TẠO &amp; ĐÁNH GIÁ NĂNG LỰC CƠ KHÍ</span>
            </div>
          </div>

          <div>
            <div class="cert-paper-title">CHỨNG NHẬN HOÀN THÀNH</div>
            <div class="cert-paper-subtitle">Certificate of Completion</div>
          </div>

          <div>
            <div style="font-size:0.86rem; color:#475569;">Trân trọng trao tặng học viên</div>
            <div id="certPreviewHolder" class="cert-paper-holder">${escapeHtml(state.user?.name || 'Nguyễn Văn A')}</div>
            <div style="font-size:0.86rem; color:#475569; margin-top:4px;">Đã hoàn thành chương trình đào tạo</div>
            <div id="certPreviewTrack" class="cert-paper-track">${escapeHtml(certs[0]?.name || '')}</div>
            <div id="certPreviewMeta" class="cert-paper-meta"></div>
          </div>

          <div class="cert-paper-footer">
            <div style="text-align:left;">
              <div>Ngày cấp: <strong id="certPreviewDate"></strong></div>
              <div>Mã số: <strong id="certPreviewCode"></strong></div>
            </div>
            <div id="certSealBadge" class="cert-seal">
              <span>MDR</span>
              <span>VERIFIED</span>
            </div>
            <div style="display:flex; align-items:flex-end; justify-content:flex-end; gap:12px;">
              <div style="text-align:right;">
                <div style="font-weight:700;">Ban Đào Tạo MechDrive Ready</div>
                <div style="color:#64748b; font-size:0.75rem;">Khoa Cơ Khí · HYUTE</div>
              </div>
              <div id="certQrBox" aria-label="Mã QR xác thực chứng chỉ" style="background:#fff; padding:4px; border:1px solid var(--border); border-radius:6px;"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="cert-verify-box">
    <h2 style="margin:0 0 4px; font-size:1.05rem;">Tra cứu &amp; Xác thực Chứng chỉ</h2>
    <p style="margin:0; font-size:0.85rem; color:var(--muted);">Nhập mã chứng chỉ (ví dụ: <code>MDR-2026-001</code>) để kiểm tra tính hợp lệ và thông tin cấp phát.</p>
    <div class="cert-verify-row">
      <input id="certVerifyInput" type="text" placeholder="Nhập mã chứng chỉ (VD: MDR-2026-001)..." />
      <button id="certVerifyBtn" class="btn-solid-orange" type="button" style="height:40px; padding:0 18px;">Xác thực mã</button>
    </div>
    <div id="certVerifyResult" style="margin-top:10px; font-size:0.88rem;"></div>
  </section>
  `);

  const trackSelect = document.getElementById('certTrackSelect');
  const holderInput = document.getElementById('certHolderInput');
  const dateInput = document.getElementById('certDateInput');
  const codeInput = document.getElementById('certCodeInput');
  const previewHolder = document.getElementById('certPreviewHolder');
  const previewTrack = document.getElementById('certPreviewTrack');
  const previewMeta = document.getElementById('certPreviewMeta');
  const previewDate = document.getElementById('certPreviewDate');
  const previewCode = document.getElementById('certPreviewCode');
  const gateNoticeEl = document.getElementById('certGateNotice');
  const watermarkEl = document.getElementById('certSampleWatermark');
  const sealBadgeEl = document.getElementById('certSealBadge');
  const qrBoxEl = document.getElementById('certQrBox');
  const syllabusBoxEl = document.getElementById('certSyllabusBox');

  const syncCertPreview = () => {
    const idx = Number(trackSelect.value) || 0;
    const cert = certs[idx] || certs[0];
    const holder = holderInput.value.trim() || 'Học viên MechDrive Ready';
    const dateVal = getVietnamDateStr();
    const codeVal = getFixedCertCode(cert, idx);
    dateInput.value = dateVal;
    codeInput.value = codeVal;
    previewHolder.textContent = holder;
    previewTrack.textContent = cert.name;
    previewMeta.textContent = `Điểm trung bình: ${cert.score} · Trạng thái: ${cert.status}`;
    previewDate.textContent = dateVal;
    previewCode.textContent = codeVal;

    if (qrBoxEl && window.MechDriveQR && typeof window.MechDriveQR.createQrSvg === 'function') {
      qrBoxEl.innerHTML = window.MechDriveQR.createQrSvg(`https://mechdrive-ready.github.io/?verify=${encodeURIComponent(codeVal)}`, 84);
    }
    if (syllabusBoxEl && window.MECHDRIVE_SYLLABUS && typeof window.MECHDRIVE_SYLLABUS.renderSyllabusHtml === 'function') {
      syllabusBoxEl.innerHTML = window.MECHDRIVE_SYLLABUS.renderSyllabusHtml(cert.id, state, escapeHtml);
    }

    if (cert.earned) {
      gateNoticeEl.style.background = '#f0fdf4';
      gateNoticeEl.style.borderColor = '#86efac';
      gateNoticeEl.style.color = '#166534';
      gateNoticeEl.textContent = 'Đã đạt chuẩn (7/7 bài). Sẵn sàng xuất chứng chỉ chính thức MDR VERIFIED.';
      watermarkEl.classList.add('hidden');
      sealBadgeEl.innerHTML = '<span>MDR</span><span>VERIFIED</span>';
    } else {
      gateNoticeEl.style.background = '#fff7ed';
      gateNoticeEl.style.borderColor = '#fed7aa';
      gateNoticeEl.style.color = '#9a3412';
      gateNoticeEl.textContent = `Chế độ Xem thử (${cert.status}). Hoàn thành đủ 7/7 bài để mở khóa bản chính thức không watermark.`;
      watermarkEl.classList.remove('hidden');
      sealBadgeEl.innerHTML = '<span>SAMPLE</span><span>PREVIEW</span>';
    }
  };

  trackSelect.addEventListener('change', () => {
    syncCertPreview();
  });
  holderInput.addEventListener('input', syncCertPreview);
  syncCertPreview();

  document.getElementById('backHomeCertBtn').addEventListener('click', showHome);
  subPageView.querySelectorAll('.cert-detail-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const panel = document.getElementById(`certDetail_${btn.dataset.certIdx}`);
      if (panel) panel.classList.toggle('hidden');
    });
  });
  subPageView.querySelectorAll('.cert-open-course-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openCoursePage(Number(btn.dataset.courseId));
    });
  });
  subPageView.querySelectorAll('.cert-print-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.certIdx) || 0;
      trackSelect.value = String(idx);
      codeInput.value = `MDR-2026-00${idx + 1}`;
      syncCertPreview();
      document.getElementById('certStudioSection')?.scrollIntoView({ behavior: 'auto', block: 'start' });
      holderInput.focus();
      holderInput.select();
    });
  });

  document.getElementById('certDownloadPngBtn').addEventListener('click', () => {
    const idx = Number(trackSelect.value) || 0;
    const cert = certs[idx] || certs[0];
    const holder = holderInput.value.trim() || 'Học viên MechDrive Ready';
    const dateVal = getVietnamDateStr();
    const codeVal = getFixedCertCode(cert, idx);

    const canvas = document.createElement('canvas');
    canvas.width = 1600;
    canvas.height = 1131;
    const ctx = canvas.getContext('2d');

    const drawAndSave = (logoImg) => {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Outer navy border & inner orange frame
      ctx.strokeStyle = '#18273e';
      ctx.lineWidth = 18;
      ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

      ctx.strokeStyle = '#f77f00';
      ctx.lineWidth = 4;
      ctx.strokeRect(48, 48, canvas.width - 96, canvas.height - 96);

      // Header logo + brand
      if (logoImg) {
        ctx.drawImage(logoImg, 540, 102, 84, 84);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#18273e';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('MECHDRIVE READY · HYUTE', 642, 138);
        ctx.fillStyle = '#64748b';
        ctx.font = '600 18px sans-serif';
        ctx.fillText('HỆ THỐNG ĐÀO TẠO & ĐÁNH GIÁ NĂNG LỰC CƠ KHÍ', 642, 170);
      } else {
        ctx.textAlign = 'center';
        ctx.fillStyle = '#18273e';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('MECHDRIVE READY · HYUTE', 800, 145);
      }

      ctx.textAlign = 'center';
      ctx.fillStyle = '#18273e';
      ctx.font = 'bold 58px sans-serif';
      ctx.fillText('CHỨNG NHẬN HOÀN THÀNH', 800, 295);

      ctx.fillStyle = '#f77f00';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText('CERTIFICATE OF COMPLETION', 800, 338);

      ctx.fillStyle = '#475569';
      ctx.font = '26px sans-serif';
      ctx.fillText('Trân trọng trao tặng học viên', 800, 425);

      ctx.fillStyle = '#18273e';
      ctx.font = 'bold 68px Georgia, serif';
      ctx.fillText(holder, 800, 520);

      // Underline under name
      const nameWidth = Math.min(900, Math.max(360, ctx.measureText(holder).width + 80));
      ctx.strokeStyle = '#f77f00';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(800 - nameWidth / 2, 545);
      ctx.lineTo(800 + nameWidth / 2, 545);
      ctx.stroke();

      ctx.fillStyle = '#475569';
      ctx.font = '26px sans-serif';
      ctx.fillText('Đã hoàn thành chương trình đào tạo', 800, 620);

      ctx.fillStyle = '#f77f00';
      ctx.font = 'bold 40px sans-serif';
      ctx.fillText(cert.name, 800, 685);

      ctx.fillStyle = '#475569';
      ctx.font = '24px sans-serif';
      ctx.fillText(`Điểm trung bình: ${cert.score}  ·  Trạng thái: ${cert.status}`, 800, 745);

      // Footer divider
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(110, 845);
      ctx.lineTo(1490, 845);
      ctx.stroke();

      // Seal
      ctx.strokeStyle = '#f77f00';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(800, 955, 64, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#f77f00';
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText(cert.earned ? 'MDR' : 'SAMPLE', 800, 950);
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText(cert.earned ? 'VERIFIED' : 'PREVIEW', 800, 976);

      if (!cert.earned) {
        ctx.save();
        ctx.translate(800, 565);
        ctx.rotate(-0.42);
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(24, 39, 62, 0.09)';
        ctx.font = 'bold 76px sans-serif';
        ctx.fillText('MẪU XEM THỬ · SAMPLE', 0, 0);
        ctx.restore();
      }

      if (cert.earned) {
        if (!state.issuedCertificates) state.issuedCertificates = {};
        state.issuedCertificates[codeVal.toUpperCase()] = {
          code: codeVal.toUpperCase(),
          holder,
          track: cert.name,
          date: dateVal,
          score: cert.score
        };
        saveState();
        if (window.MechDriveStorage && typeof window.MechDriveStorage.issueCertificateToSupabase === 'function' && state.user?.accessToken) {
          window.MechDriveStorage.issueCertificateToSupabase(
            {
              courseId: cert.primaryCourseId,
              certificateCode: codeVal.toUpperCase(),
              title: cert.name,
              score: parseFloat(cert.score) || 0
            },
            state.user.accessToken
          ).catch(() => {});
        }
      }

      // QR Code on Canvas
      if (window.MechDriveQR && typeof window.MechDriveQR.drawQrOnCanvas === 'function') {
        window.MechDriveQR.drawQrOnCanvas(ctx, `https://mechdrive-ready.github.io/?verify=${encodeURIComponent(codeVal)}`, 110, 865, 110);
      }

      // Left & Right footer text
      ctx.textAlign = 'left';
      ctx.fillStyle = '#18273e';
      ctx.font = '24px sans-serif';
      ctx.fillText(`Ngày cấp: ${dateVal}`, 240, 915);
      ctx.fillText(`Mã số: ${codeVal}`, 240, 955);

      ctx.textAlign = 'right';
      ctx.font = 'bold 25px sans-serif';
      ctx.fillText('Ban Đào Tạo MechDrive Ready', 1490, 935);
      ctx.fillStyle = '#64748b';
      ctx.font = '22px sans-serif';
      ctx.fillText('Khoa Cơ Khí · HYUTE', 1490, 975);

      const link = document.createElement('a');
      const slug = holder.toLowerCase().replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'hoc-vien';
      link.download = `Chung-chi-MDR-${slug}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      showToast('Đã tải ảnh chứng chỉ PNG!');
    };

    const img = new Image();
    img.onload = () => drawAndSave(img);
    img.onerror = () => drawAndSave(null);
    img.src = 'logo-mdr.jpg';
  });

  document.getElementById('certPrintPdfBtn').addEventListener('click', () => {
    const idx = Number(trackSelect.value) || 0;
    const cert = certs[idx] || certs[0];
    const holder = escapeHtml(holderInput.value.trim() || 'Học viên MechDrive Ready');
    const dateVal = escapeHtml(getVietnamDateStr());
    const rawCode = getFixedCertCode(cert, idx);
    const codeVal = escapeHtml(rawCode);
    const qrSvg = window.MechDriveQR ? window.MechDriveQR.createQrSvg(`https://mechdrive-ready.github.io/?verify=${encodeURIComponent(rawCode)}`, 84) : '';
    const isNativeApp = Boolean(window.Capacitor?.isNativePlatform?.());
    const win = isNativeApp ? null : window.open('', '_blank', 'width=1024,height=740');
    if (!win) {
      document.getElementById('certDownloadPngBtn')?.click();
      showToast('Thiết bị không hỗ trợ cửa sổ in PDF — đã tự động tải ảnh chứng chỉ PNG.');
      return;
    }
    win.document.write(`<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><title>${escapeHtml(cert.name)}</title><style>@page{size:A4 landscape;margin:0;}body{margin:0;padding:24px;font-family:sans-serif;background:#fff;color:#18273e;display:flex;justify-content:center;align-items:center;min-height:100vh;box-sizing:border-box;}.frame{position:relative;width:100%;max-width:1040px;aspect-ratio:1.414/1;border:8px solid #18273e;outline:3px solid #c2410c;outline-offset:-18px;padding:42px 54px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;text-align:center;}.holder{font-family:Georgia,serif;font-size:40px;font-weight:700;border-bottom:3px solid #c2410c;display:inline-block;padding:6px 24px;margin:10px auto;}.track{font-size:24px;font-weight:800;color:#c2410c;}.footer{display:flex;justify-content:space-between;align-items:flex-end;border-top:1px solid #cbd5e1;padding-top:14px;font-size:15px;}.seal{width:78px;height:78px;border-radius:50%;border:2px dashed #c2410c;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#c2410c;font-weight:800;font-size:12px;}.wm{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:44px;font-weight:800;color:rgba(24,39,62,0.08);transform:rotate(-24deg);pointer-events:none;}</style></head><body><div class="frame">${cert.earned ? '' : '<div class="wm">MẪU XEM THỬ · SAMPLE</div>'}<div><strong style="letter-spacing:2px;">MECHDRIVE READY · HYUTE</strong><div style="font-size:12px;color:#64748b;margin-top:4px;">HỆ THỐNG ĐÀO TẠO &amp; ĐÁNH GIÁ NĂNG LỰC CƠ KHÍ</div></div><div><h1 style="margin:0;font-size:34px;letter-spacing:2px;">CHỨNG NHẬN HOÀN THÀNH</h1><div style="color:#c2410c;font-weight:700;letter-spacing:3px;font-size:13px;margin-top:4px;">CERTIFICATE OF COMPLETION</div></div><div><div>Trân trọng trao tặng học viên</div><div class="holder">${holder}</div><div style="margin-top:8px;">Đã hoàn thành chương trình đào tạo</div><div class="track">${escapeHtml(cert.name)}</div><div style="margin-top:6px;font-size:14px;color:#475569;">Điểm trung bình: ${escapeHtml(cert.score)} · Trạng thái: ${escapeHtml(cert.status)}</div></div><div class="footer"><div style="text-align:left;"><div>Ngày cấp: <strong>${dateVal}</strong></div><div>Mã số: <strong>${codeVal}</strong></div></div><div class="seal"><span>${cert.earned ? 'MDR' : 'SAMPLE'}</span><span>${cert.earned ? 'VERIFIED' : 'PREVIEW'}</span></div><div style="display:flex;align-items:flex-end;gap:12px;"><div style="text-align:right;"><strong>Ban Đào Tạo MechDrive Ready</strong><div style="color:#64748b;font-size:13px;">Khoa Cơ Khí · HYUTE</div></div>${qrSvg}</div></div></div><script>window.onload=function(){window.print();};</script></body></html>`);
    win.document.close();
  });

  const verifyInput = document.getElementById('certVerifyInput');
  const verifyResult = document.getElementById('certVerifyResult');
  const runCertVerify = async () => {
    const code = (verifyInput.value || '').trim().toUpperCase();
    if (!code) {
      verifyResult.innerHTML = '<span style="color:#b91c1c;">Vui lòng nhập mã chứng chỉ cần tra cứu.</span>';
      return;
    }
    if (window.MechDriveStorage && typeof window.MechDriveStorage.verifyCertificateOnSupabase === 'function' && state.isOnline) {
      try {
        const sbRes = await window.MechDriveStorage.verifyCertificateOnSupabase(code);
        if (sbRes && sbRes.valid) {
          verifyResult.innerHTML = `<div style="padding:10px 12px; border-radius:8px; background:#f0fdf4; border:1px solid #86efac; color:#166534;"><strong>Hợp lệ trên Cloud (MDR VERIFIED)</strong> · Học viên: <strong>${escapeHtml(sbRes.holder_name || '')}</strong> · Ngành: <strong>${escapeHtml(sbRes.title || '')}</strong> · Mã: ${escapeHtml(sbRes.code || code)}</div>`;
          return;
        }
      } catch {
        // fallback to local registry
      }
    }
    const issued = state.issuedCertificates?.[code];
    if (issued) {
      verifyResult.innerHTML = `<div style="padding:10px 12px; border-radius:8px; background:#f0fdf4; border:1px solid #86efac; color:#166534;"><strong>Hợp lệ (MDR VERIFIED)</strong> · Học viên: <strong>${escapeHtml(issued.holder)}</strong> · Ngành: <strong>${escapeHtml(issued.track)}</strong> · Ngày cấp: ${escapeHtml(issued.date)}</div>`;
      return;
    }
    const matchIdx = /^MDR-2026-00([1-3])$/.exec(code);
    if (matchIdx) {
      const c = certs[Number(matchIdx[1]) - 1];
      verifyResult.innerHTML = `<div style="padding:10px 12px; border-radius:8px; background:#fff7ed; border:1px solid #fed7aa; color:#9a3412;"><strong>Mã mẫu hệ thống (${escapeHtml(code)})</strong> · ${escapeHtml(c.name)} · Trạng thái hiện tại: <strong>${escapeHtml(c.status)}</strong> (Chưa đủ điều kiện cấp chính thức).</div>`;
      return;
    }
    verifyResult.innerHTML = `<div style="padding:10px 12px; border-radius:8px; background:#fef2f2; border:1px solid #fca5a5; color:#b91c1c;">Không tìm thấy chứng chỉ mang mã <strong>${escapeHtml(code)}</strong> trên hệ thống.</div>`;
  };
  document.getElementById('certVerifyBtn').addEventListener('click', runCertVerify);
  if (initialVerifyCode) {
    verifyInput.value = initialVerifyCode;
    runCertVerify();
  }
}

const COMPETENCY_DIMENSIONS = [
  { key: 'knowledge', label: 'Kiến thức' },
  { key: 'softSkills', label: 'Kỹ năng mềm' },
  { key: 'digitalSkills', label: 'Kỹ năng số' },
  { key: 'foreignLang', label: 'Ngoại ngữ' },
  { key: 'experience', label: 'Kinh nghiệm' },
  { key: 'attitude', label: 'Thái độ' }
];

function getJobPostingsForMajor(course) {
  const cTitle = course.title;
  const cat = course.category;
  return [
    {
      id: `${course.id}-jd1`,
      title: `Kỹ sư / Chuyên viên ${cTitle} (Fresher)`,
      company: 'Tập đoàn Công nghiệp & Sản xuất HYUTE Partner',
      roleType: 'Full-time · Fresher',
      targets: { knowledge: 78, softSkills: 70, digitalSkills: 75, foreignLang: 65, experience: 55, attitude: 88 }
    },
    {
      id: `${course.id}-jd2`,
      title: `Chuyên viên R&D / Thiết kế ${cat}`,
      company: 'Trung tâm Đổi mới Sáng tạo & Công nghệ',
      roleType: 'Full-time · Junior',
      targets: { knowledge: 85, softSkills: 75, digitalSkills: 88, foreignLang: 75, experience: 70, attitude: 90 }
    },
    {
      id: `${course.id}-jd3`,
      title: `Kỹ sư Quản lý Chất lượng (QA/QC) - ${cat}`,
      company: 'Nhà máy Liên doanh FDI Bắc Bộ',
      roleType: 'Full-time · 0-2 năm KN',
      targets: { knowledge: 80, softSkills: 78, digitalSkills: 72, foreignLang: 80, experience: 68, attitude: 92 }
    },
    {
      id: `${course.id}-jd4`,
      title: `Chuyên viên Triển khai & Vận hành Dự án ${cTitle}`,
      company: 'Công ty Giải pháp Kỹ thuật & Dịch vụ',
      roleType: 'Full-time · Hybrid',
      targets: { knowledge: 76, softSkills: 84, digitalSkills: 80, foreignLang: 72, experience: 65, attitude: 86 }
    },
    {
      id: `${course.id}-jd5`,
      title: `Thực tập sinh Tiềm năng (Management Trainee) - ${cat}`,
      company: 'Tập đoàn Đa ngành Việt Nam',
      roleType: 'Trainee · Sinh viên năm cuối',
      targets: { knowledge: 72, softSkills: 82, digitalSkills: 76, foreignLang: 78, experience: 50, attitude: 94 }
    }
  ];
}

function renderHexagonRadarSvg(targets, currents) {
  const size = 340;
  const cx = size / 2;
  const cy = size / 2;
  const radius = 112;
  const n = COMPETENCY_DIMENSIONS.length;

  const getPoint = (idx, value) => {
    const angle = (-Math.PI / 2) + (2 * Math.PI * idx) / n;
    const r = (Math.max(0, Math.min(100, value)) / 100) * radius;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  };

  const gridPolygons = [20, 40, 60, 80, 100]
    .map((pct) => {
      const pts = COMPETENCY_DIMENSIONS.map((_, i) => getPoint(i, pct).map((v) => v.toFixed(1)).join(',')).join(' ');
      return `<polygon points="${pts}" fill="none" stroke="#e2e8f0" stroke-width="1" />`;
    })
    .join('');

  const axes = COMPETENCY_DIMENSIONS.map((_, i) => {
    const [x2, y2] = getPoint(i, 100);
    return `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#cbd5e1" stroke-width="1" />`;
  }).join('');

  const labels = COMPETENCY_DIMENSIONS.map((dim, i) => {
    const angle = (-Math.PI / 2) + (2 * Math.PI * i) / n;
    const lx = cx + (radius + 26) * Math.cos(angle);
    const ly = cy + (radius + 22) * Math.sin(angle);
    const anchor = Math.abs(Math.cos(angle)) < 0.2 ? 'middle' : Math.cos(angle) > 0 ? 'start' : 'end';
    return `<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="${anchor}" font-size="11.5" font-weight="700" fill="#0f172a">${escapeHtml(dim.label)}</text>`;
  }).join('');

  const targetPts = COMPETENCY_DIMENSIONS.map((dim, i) => getPoint(i, targets[dim.key] || 0).map((v) => v.toFixed(1)).join(',')).join(' ');
  const currentPts = COMPETENCY_DIMENSIONS.map((dim, i) => getPoint(i, currents[dim.key] || 0).map((v) => v.toFixed(1)).join(',')).join(' ');

  return `
    <svg viewBox="-70 -10 ${size + 140} ${size + 20}" width="100%" style="max-width:440px; height:auto;" role="img" aria-label="Sơ đồ lục giác đánh giá năng lực">
      ${gridPolygons}
      ${axes}
      <polygon points="${targetPts}" fill="rgba(24, 39, 62, 0.08)" stroke="#18273e" stroke-width="2" stroke-dasharray="5,4" />
      <polygon points="${currentPts}" fill="rgba(194, 65, 12, 0.24)" stroke="#c2410c" stroke-width="2.4" />
      ${labels}
    </svg>
    <div style="display:flex; gap:16px; font-size:0.82rem; font-weight:600; flex-wrap:wrap; justify-content:center;">
      <span style="color:#18273e;">--- Yêu cầu JD mục tiêu</span>
      <span style="color:#c2410c;">■ Năng lực hiện tại của bạn</span>
    </div>
  `;
}

function createSeededRng(seedStr) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng(arr, rng) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const COMP_EXAM_CODES = ['101', '202', '303', '404'];

function getCompetencyExamQuestions(course, dimKey, examIdx, examCode = '101') {
  const dim = COMPETENCY_DIMENSIONS.find((d) => d.key === dimKey) || COMPETENCY_DIMENSIONS[0];
  const chapterIdx = Math.floor(Math.max(0, Math.min(29, examIdx)) / 3);
  const examInChapter = (examIdx % 3) + 1;
  const refs = course.refs && course.refs.length ? course.refs : [{ title: course.title }];
  const chapterTopics = {
    knowledge: [
      'Cơ sở lý thuyết chuyên ngành',
      'Nguyên lý & định luật cốt lõi',
      'Quy chuẩn & tiêu chuẩn kỹ thuật',
      'Phân tích mô hình & tham số',
      'Đọc hiểu tài liệu & bản vẽ',
      'Tính toán thiết kế cơ bản',
      'Kiểm định & đánh giá sai số',
      'Vật liệu & công nghệ ứng dụng',
      'Tối ưu hóa hệ thống',
      'Tổng hợp kiến thức ngành'
    ],
    softSkills: [
      'Giao tiếp kỹ thuật hiệu quả',
      'Làm việc nhóm đa ngành',
      'Thuyết trình & bảo vệ đồ án',
      'Quản lý thời gian & tiến độ',
      'Giải quyết xung đột nhóm',
      'Tư duy phản biện',
      'Đàm phán & phối hợp dự án',
      'Viết báo cáo chuyên môn',
      'Lắng nghe & phản hồi',
      'Lãnh đạo nhóm nhỏ'
    ],
    digitalSkills: [
      'Tìm kiếm & khai thác học liệu số',
      'Xử lý bảng tính & dữ liệu',
      'Phần mềm mô phỏng chuyên ngành',
      'Quản lý phiên bản & lưu trữ đám mây',
      'An toàn thông tin cơ bản',
      'Tự động hóa quy trình văn phòng',
      'Trực quan hóa dữ liệu kỹ thuật',
      'Cộng tác trực tuyến',
      'Công cụ AI hỗ trợ học tập có trách nhiệm',
      'Chuyển đổi số trong doanh nghiệp'
    ],
    foreignLang: [
      'Từ vựng chuyên ngành cốt lõi',
      'Đọc hiểu datasheet & manual',
      'Viết email công việc chuẩn mực',
      'Nghe hiểu hướng dẫn kỹ thuật',
      'Thuyết trình ngắn bằng tiếng Anh',
      'Thuật ngữ an toàn & quy trình',
      'Đọc hiểu tiêu chuẩn quốc tế',
      'Trao đổi qua cuộc họp trực tuyến',
      'Viết tóm tắt báo cáo tiếng Anh',
      'Ôn tập chứng chỉ ngoại ngữ đầu ra'
    ],
    experience: [
      'An toàn phòng thí nghiệm & xưởng',
      'Lập kế hoạch thực tập cơ sở',
      'Ghi chép nhật ký thực hành',
      'Phân tích tình huống sản xuất',
      'Quy trình kiểm tra chất lượng',
      'Xử lý sự cố thiết bị thực tế',
      'Đánh giá hiệu quả phương án',
      'Phối hợp với kỹ sư hướng dẫn',
      'Tổng kết bài học kinh nghiệm',
      'Chuẩn bị hồ sơ năng lực (Portfolio)'
    ],
    attitude: [
      'Tính trung thực trong học thuật',
      'Kỷ luật giờ giấc & cam kết',
      'Tinh thần chủ động học hỏi',
      'Trách nhiệm với sản phẩm nhóm',
      'Tuân thủ quy trình an toàn',
      'Cầu thị trước góp ý phản biện',
      'Kiên trì khi gặp bài toán khó',
      'Đạo đức nghề nghiệp kỹ sư',
      'Ý thức bảo vệ môi trường & tiết kiệm',
      'Tư duy phát triển bền vững'
    ]
  };
  const topicList = chapterTopics[dim.key] || chapterTopics.knowledge;
  const chapterTopic = topicList[chapterIdx % topicList.length];
  const rng = createSeededRng(`${course.id}:${dim.key}:${examIdx}:${examCode}`);

  const quickScenarios = {
    knowledge: [
      {
        q: 'Khi đọc bản vẽ lắp chi tiết cơ khí, ký hiệu dung sai lắp ghép H7/g6 biểu thị điều gì?',
        opts: ['Lắp lỏng (clearance fit) giữa lỗ chuẩn H7 và trục g6', 'Lắp chặt (interference fit) dùng cho bạc lót cố định', 'Lắp trung gian không cần gia công tinh bề mặt', 'Độ nhám bề mặt Ra = 0.6 µm theo chuẩn ISO'],
        a: 0
      },
      {
        q: 'Trong truyền động bánh răng trụ răng thẳng, mô-đun (m) của hai bánh răng ăn khớp nhau phải thỏa mãn điều kiện nào?',
        opts: ['Mô-đun hai bánh răng phải bằng nhau', 'Mô-đun bánh dẫn lớn gấp đôi bánh bị dẫn', 'Tổng số răng phải chia hết cho mô-đun', 'Chỉ cần đường kính đỉnh răng bằng nhau'],
        a: 0
      },
      {
        q: 'Mục đích chính của nhiệt luyện tôi kết hợp ram đối với thép chế tạo trục truyền động là gì?',
        opts: ['Đạt độ cứng bề mặt cao đồng thời giảm ứng suất dư và tăng độ dai va đập', 'Làm mềm hoàn toàn phôi để dễ cắt gọt thô', 'Tăng khối lượng riêng của thép trước khi đúc', 'Loại bỏ hoàn toàn lớp oxit mà không cần mài'],
        a: 0
      },
      {
        q: 'Theo tiêu chuẩn bản vẽ kỹ thuật TCVN/ISO, đường tâm và đường trục đối xứng được vẽ bằng loại nét nào?',
        opts: ['Nét gạch chấm mảnh', 'Nét liền đậm', 'Nét đứt mảnh', 'Nét lượn sóng'],
        a: 0
      }
    ],
    softSkills: [
      {
        q: 'Trong buổi họp nhóm thiết kế đồ án bị trễ tiến độ gia công, bước xử lý chuyên nghiệp nhất là gì?',
        opts: ['Rà soát điểm nghẽn, phân bổ lại đầu việc theo thế mạnh và chốt mốc kiểm tra mới', 'Giữ nguyên lịch cũ và tự làm bù toàn bộ phần việc của thành viên khác', 'Báo cáo hủy hạng mục đó mà không trao đổi với nhóm', 'Chờ đến sát ngày nộp mới thông báo với giảng viên'],
        a: 0
      },
      {
        q: 'Khi nhận phản biện trái chiều về phương án thiết kế cơ cấu, kỹ sư nên phản hồi thế nào?',
        opts: ['Lắng nghe lập luận, đối chiếu số liệu tính toán và giải trình dựa trên bằng chứng kỹ thuật', 'Bảo vệ quan điểm cá nhân ngay lập tức để giữ uy tín', 'Sửa lại toàn bộ bản vẽ theo ý người hỏi mà không kiểm tra lại tải trọng', 'Chuyển câu hỏi sang thành viên khác trả lời'],
        a: 0
      },
      {
        q: 'Một báo cáo kỹ thuật chuyên nghiệp gửi cho trưởng nhóm hoặc khách hàng cần ưu tiên cấu trúc nào?',
        opts: ['Tóm tắt kết luận/số liệu chính ở đầu, sau đó mới trình bày phương pháp và phụ lục chi tiết', 'Đưa toàn bộ log tính toán thô lên trang đầu để chứng minh đã làm việc', 'Chỉ gửi ảnh chụp màn hình CAD không kèm thuyết minh thông số', 'Viết dài dòng theo trình tự thời gian cá nhân thực hiện'],
        a: 0
      }
    ],
    digitalSkills: [
      {
        q: 'Khi quản lý phiên bản file thiết kế CAD 3D (STEP/SLDPRT) trong nhóm nhiều người, cách làm nào tránh ghi đè mất dữ liệu?',
        opts: ['Quy ước đặt tên theo mã phiên bản (v1.0, v1.1) hoặc dùng kho lưu trữ có lịch sử phiên bản (Git/PDM)', 'Gửi đè trực tiếp file qua nhóm chat với cùng một tên file duy nhất', 'Lưu toàn bộ vào thư mục Desktop cá nhân rồi chép USB cuối kỳ', 'Xuất sang file ảnh JPG để chỉnh sửa tiếp'],
        a: 0
      },
      {
        q: 'Trong mô phỏng phần tử hữu hạn (FEA) kiểm bền chi tiết máy, bước kiểm tra nào giúp kết quả ứng suất đáng tin cậy?',
        opts: ['Kiểm tra hội tụ lưới (mesh convergence) và gán đúng điều kiện biên/tải trọng thực tế', 'Tăng hệ số an toàn hiển thị lên tối đa để màu luôn xanh', 'Giảm số lượng phần tử lưới xuống mức thô nhất để chạy nhanh', 'Bỏ qua tiếp xúc giữa các chi tiết lắp ghép'],
        a: 0
      },
      {
        q: 'Khi dùng công cụ AI để tra cứu công thức hoặc viết mã xử lý dữ liệu đo đạc, nguyên tắc bắt buộc là gì?',
        opts: ['Kiểm chứng lại công thức, đơn vị đo và chạy thử trên tập dữ liệu kiểm chuẩn trước khi áp dụng', 'Dán trực tiếp kết quả của AI vào báo cáo mà không cần đọc lại', 'Nhập toàn bộ dữ liệu mật của doanh nghiệp lên công cụ công khai', 'Tin tưởng tuyệt đối mọi con số AI sinh ra'],
        a: 0
      }
    ],
    foreignLang: [
      {
        q: 'Trong tài liệu kỹ thuật (Datasheet) tiếng Anh của động cơ điện, thuật ngữ "Rated Torque" có nghĩa là gì?',
        opts: ['Mô-men xoắn định mức', 'Tốc độ quay không tải tối đa', 'Điện trở cách điện cuộn dây', 'Nhiệt độ môi trường bảo quản'],
        a: 0
      },
      {
        q: 'Cụm từ "Emergency Stop (E-Stop) must be latched until manually reset" trên bảng điều khiển máy CNC yêu cầu điều gì?',
        opts: ['Nút dừng khẩn cấp phải giữ trạng thái khóa cho đến khi được nhả/đặt lại thủ công', 'Máy tự động khởi động lại sau 5 giây mất điện', 'Chỉ cần chạm nhẹ là máy tự chạy tiếp chu trình cũ', 'Nút dừng khẩn cấp chỉ dùng để tắt đèn chiếu sáng'],
        a: 0
      },
      {
        q: 'Khi viết email tiếng Anh gửi nhà cung cấp hỏi báo giá vòng bi công nghiệp, cách mở đầu và nội dung nào chuẩn mực nhất?',
        opts: ['Nêu rõ mã vòng bi, số lượng, yêu cầu chứng chỉ CO/CQ và thời hạn giao hàng mong muốn', 'Chỉ viết một dòng "Send me price ASAP" không kèm mã sản phẩm', 'Dùng ngôn ngữ thân mật như nhắn tin bạn bè', 'Đính kèm file trống và yêu cầu đối tác tự đoán thông số'],
        a: 0
      }
    ],
    experience: [
      {
        q: 'Trước khi vận hành máy tiện/phay CNC trong xưởng thực hành, thao tác an toàn đầu tiên cần kiểm tra là gì?',
        opts: ['Kiểm tra bảo hộ cá nhân (kính, quần áo gọn), kẹp chặt phôi/dao và chạy thử không tải (dry run)', 'Bật tốc độ trục chính tối đa ngay để làm nóng máy', 'Đeo găng tay vải dày khi đứng sát trục quay hở', 'Tắt cảm biến cửa an toàn để quan sát phoi bắn cho rõ'],
        a: 0
      },
      {
        q: 'Khi phát hiện sản phẩm gia công hàng loạt bị lệch kích thước ngoài dung sai cho phép, quy trình xử lý đúng là gì?',
        opts: ['Dừng máy kiểm tra độ mòn dao/gá đặt, hiệu chỉnh bù dao (offset) và đo kiểm lại mẫu đầu', 'Tiếp tục chạy hết lô hàng rồi cuối ca mới báo cáo', 'Tự ý nới rộng dung sai trên bản vẽ cho vừa với sản phẩm lỗi', 'Trộn sản phẩm lỗi vào thùng hàng đạt chuẩn'],
        a: 0
      },
      {
        q: 'Tài liệu nào quan trọng nhất cần lưu giữ trong hồ sơ thực tập/kinh nghiệm kỹ thuật (Portfolio)?',
        opts: ['Nhật ký xử lý sự cố, bản vẽ đã tham gia, số liệu đo kiểm trước-sau và bài học rút ra', 'Chỉ lưu ảnh chụp check-in trước cổng nhà máy', 'Danh sách các phần mềm đã từng cài đặt trên máy tính', 'Số giờ có mặt tại xưởng mà không cần kết quả đầu ra'],
        a: 0
      }
    ],
    attitude: [
      {
        q: 'Khi số liệu thí nghiệm thực tế sai lệch so với tính toán lý thuyết ban đầu, thái độ đúng đắn của người làm kỹ thuật là gì?',
        opts: ['Ghi nhận trung thực số liệu đo, phân tích nguyên nhân sai số (thiết bị, giả thiết, thao tác)', 'Tự sửa lại số liệu đo cho khớp với lý thuyết để báo cáo đẹp', 'Xóa bỏ các lần đo bị lệch và chỉ giữ 1 lần đo đẹp nhất', 'Đổ lỗi hoàn toàn cho thiết bị đo mà không kiểm tra lại quy trình'],
        a: 0
      },
      {
        q: 'Trong môi trường sản xuất công nghiệp, việc tuân thủ quy trình 5S và khóa nguồn an toàn (LOTO) khi bảo trì thể hiện điều gì?',
        opts: ['Ý thức kỷ luật nghề nghiệp và trách nhiệm bảo vệ an toàn cho bản thân cùng đồng nghiệp', 'Thủ tục hình thức làm chậm tiến độ sửa chữa', 'Việc chỉ dành cho nhân viên mới vào xưởng', 'Quy định chỉ áp dụng khi có đoàn thanh tra'],
        a: 0
      },
      {
        q: 'Nếu phát hiện một lỗi thiết kế nhỏ có thể gây mất an toàn sau thời gian dài sử dụng, kỹ sư nên làm gì?',
        opts: ['Báo cáo ngay cho nhóm kỹ thuật để đánh giá rủi ro và khắc phục triệt để trước khi xuất xưởng', 'Bỏ qua vì máy vẫn chạy bình thường trong ngày nghiệm thu', 'Chờ khách hàng phản ánh rồi mới tìm cách xử lý', 'Che giấu thông tin để tránh bị trừ điểm đánh giá'],
        a: 0
      }
    ]
  };

  const bank = quickScenarios[dim.key] || quickScenarios.knowledge;
  const baseItems = Array.from({ length: 10 }, (_, qIdx) => {
    const template = bank[(chapterIdx + qIdx) % bank.length];
    const refTitle = refs[(chapterIdx + qIdx) % refs.length].title;
    const opts = template.opts.map((text, idx) => ({ text, isCorrect: idx === template.a }));
    const shuffledOpts = shuffleWithRng(opts, rng);
    return {
      question: `[Mã ${examCode} · ${dim.label} · Ch.${chapterIdx + 1} · Bài ${examInChapter} · Câu ${qIdx + 1}] (${course.title} — ${refTitle}): ${template.q}`,
      options: shuffledOpts.map((o) => o.text),
      answerIndex: Math.max(0, shuffledOpts.findIndex((o) => o.isCorrect))
    };
  });

  return shuffleWithRng(baseItems, rng);
}

function seededShuffle(arr, seed) {
  const copy = arr.slice();
  let s = seed || 1;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) % 4294967296;
    const j = s % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getQuickCompetencyQuestions(course, examCode = '101') {
  const items = [];
  const seedBase = Number(String(examCode).replace(/\D/g, '')) || 101;
  COMPETENCY_DIMENSIONS.forEach((dim, dIdx) => {
    const qs = getCompetencyExamQuestions(course, dim.key, 0, String(examCode)).slice(0, 2);
    qs.forEach((q, idx) => {
      const indexedOpts = q.options.map((text, oIdx) => ({ text, isCorrect: oIdx === q.answerIndex }));
      const shuffledOpts = seededShuffle(indexedOpts, seedBase + (course?.id || 1) * 31 + dIdx * 17 + idx * 7);
      items.push({
        dimKey: dim.key,
        dimLabel: dim.label,
        question: `[${dim.label} · Câu ${idx + 1}/2] ${q.question.replace(/^\[[^\]]+\]\s*/, '')}`,
        options: shuffledOpts.map((o) => o.text),
        answerIndex: shuffledOpts.findIndex((o) => o.isCorrect)
      });
    });
  });
  return seededShuffle(items, seedBase + (course?.id || 1) * 97);
}

function getCompetencyPartStats(courseId) {
  const courseScores = (state.competencyExamScores && state.competencyExamScores[courseId]) || {};
  const quickScores = (state.quickCompetencyScores && state.quickCompetencyScores[courseId]) || {};
  const stats = {};
  const currents = {};
  COMPETENCY_DIMENSIONS.forEach((dim) => {
    const dimMap = courseScores[dim.key] || {};
    const vals = Object.values(dimMap).filter((v) => typeof v === 'number');
    const avg = vals.length ? Math.round(vals.reduce((s, v) => s + v, 0) / vals.length) : null;
    const quickVal = typeof quickScores[dim.key] === 'number' ? quickScores[dim.key] : null;
    const effective = avg !== null ? avg : quickVal !== null ? quickVal : 0;
    const sourceLabel = avg !== null ? 'Thi chính thức' : quickVal !== null ? 'Đánh giá nhanh' : 'Chưa đánh giá';
    stats[dim.key] = {
      completedCount: vals.length,
      totalExams: 30,
      avgScore: effective,
      sourceLabel,
      scoresMap: dimMap
    };
    currents[dim.key] = effective;
  });
  return { stats, currents };
}

// Module Đánh giá năng lực nghề nghiệp & Khoảng cách kỹ năng (6 phần thi × 10 chương × 3 bài = 180 bài, Chống gian lận)
function renderCompetencyModule(containerEl, courseId = 1, activeDimKey = 'knowledge', activeExamIdx = 0, selectedJdIds = null, examCode = '101', confirmed = false, compMode = 'exam') {
  if (!containerEl) return;
  clearCompExamRuntime();
  const course = state.courses.find((c) => c.id === courseId) || state.courses[0];
  const jds = getJobPostingsForMajor(course);
  const chosenIds = Array.isArray(selectedJdIds) ? selectedJdIds : jds.slice(0, 3).map((j) => j.id);
  const selectedJds = jds.filter((j) => chosenIds.includes(j.id));

  const aggregatedTargets = {};
  COMPETENCY_DIMENSIONS.forEach((dim) => {
    const list = selectedJds.length >= 3 ? selectedJds : jds.slice(0, 3);
    aggregatedTargets[dim.key] = Math.round(list.reduce((s, jd) => s + (jd.targets[dim.key] || 0), 0) / list.length);
  });

  const safeDimKey = COMPETENCY_DIMENSIONS.some((d) => d.key === activeDimKey) ? activeDimKey : 'knowledge';
  const safeExamIdx = Math.max(0, Math.min(29, Number(activeExamIdx) || 0));
  const safeCode = COMP_EXAM_CODES.includes(String(examCode)) ? String(examCode) : COMP_EXAM_CODES[0];
  const activeChapterIdx = Math.floor(safeExamIdx / 3);
  const activeDim = COMPETENCY_DIMENSIONS.find((d) => d.key === safeDimKey);
  const questions = getCompetencyExamQuestions(course, safeDimKey, safeExamIdx, safeCode);
  const safeMode = compMode === 'quick' ? 'quick' : 'exam';
  const quickQuestions = safeMode === 'quick' && confirmed ? getQuickCompetencyQuestions(course, safeCode) : [];
  const { stats, currents } = getCompetencyPartStats(course.id);

  const gaps = COMPETENCY_DIMENSIONS.map((dim) => ({
    label: dim.label,
    gap: (aggregatedTargets[dim.key] || 0) - (currents[dim.key] || 0)
  })).sort((a, b) => b.gap - a.gap);

  const recommendations = gaps
    .filter((g) => g.gap > 0)
    .slice(0, 3)
    .map((g) => `Ưu tiên luyện tập phần "${g.label}" (thiếu ${g.gap} điểm so với chuẩn JD) để nâng điểm trung bình trên sơ đồ lục giác.`);
  if (recommendations.length === 0) {
    recommendations.push(`Xuất sắc! Điểm trung bình 6 phần thi của bạn đã đạt toàn bộ chuẩn JD ngành ${course.title}.`);
  }

  containerEl.innerHTML = `
    <div class="section-header" style="margin-bottom:18px;">
      <div>
        <h2 class="section-title">Phân tích yêu cầu tuyển dụng &amp; Thiết kế kế hoạch phát triển năng lực nghề nghiệp</h2>
        <p class="section-subtitle">1. Chọn 3–5 tin tuyển dụng ngành học · 2. Phân tích kiến thức, kỹ năng mềm, kỹ năng số, ngoại ngữ, kinh nghiệm &amp; thái độ · 3. Chỉ rõ khoảng cách năng lực và đề xuất kế hoạch học tập.</p>
      </div>
    </div>

    <div class="panel-card" style="margin-bottom:20px;">
      <div class="form-group" style="max-width:420px;">
        <label for="compMajorSelect">Ngành học đối chiếu</label>
        <select id="compMajorSelect" class="form-input">
          ${state.courses.map((c) => `<option value="${escapeHtml(c.id)}" ${c.id === course.id ? 'selected' : ''}>${escapeHtml(c.title)}</option>`).join('')}
        </select>
      </div>
      <details class="comp-jd-details">
        <summary class="comp-jd-summary">Đã chọn ${selectedJds.length}/5 tin tuyển dụng mục tiêu</summary>
        <div class="jd-grid" style="margin-top:12px; margin-bottom:0;">
          ${jds
            .map((jd) => {
              const checked = chosenIds.includes(jd.id);
              return `
            <label class="jd-card ${checked ? 'selected' : ''}">
              <input type="checkbox" class="jd-checkbox" value="${escapeHtml(jd.id)}" ${checked ? 'checked' : ''} style="margin-top:4px;" />
              <div>
                <div style="font-weight:700; font-size:0.9rem;">${escapeHtml(jd.title)}</div>
                <div style="font-size:0.78rem; color:var(--muted); margin-top:2px;">Chuẩn: KT ${jd.targets.knowledge} · KNS ${jd.targets.digitalSkills} · NN ${jd.targets.foreignLang}</div>
              </div>
            </label>
          `;
            })
            .join('')}
        </div>
      </details>
    </div>

    <div class="panel-card" style="margin-bottom:16px;">
      <div class="comp-mode-header">
        <h3 style="margin:0;">2. Chọn chế độ đánh giá năng lực</h3>
        <div class="exercise-tabs comp-mode-tabs">
          <button id="compModeExamBtn" class="exercise-tab ${safeMode === 'exam' ? 'active' : ''}" type="button">Thi bình thường · 6 phần × 10 chương</button>
          <button id="compModeQuickBtn" class="exercise-tab ${safeMode === 'quick' ? 'active' : ''}" type="button">Đánh giá nhanh Sơ đồ 6 cạnh · 12 câu</button>
        </div>
      </div>

      ${
        safeMode === 'quick'
          ? !confirmed
            ? `
        <div style="background:var(--bg-soft); border:1px solid var(--border); border-radius:var(--radius-md); padding:16px;">
          <h4 style="margin:0 0 8px;">Xác nhận quy chế thi Đánh giá nhanh Sơ đồ 6 cạnh</h4>
          <ul style="margin:0 0 12px 18px; padding:0; font-size:0.86rem; color:var(--muted); line-height:1.6;">
            <li>Thời gian làm bài: <strong>05:00</strong> cho 12 câu tổng hợp (2 câu/trục năng lực).</li>
            <li>Hệ thống tự động phát ngẫu nhiên mã đề, thứ tự câu hỏi và xáo trộn đáp án.</li>
            <li>Chống gian lận: khóa chuột phải/copy và ghi nhận vi phạm nếu chuyển tab hoặc rời cửa sổ (tối đa 3/3 sẽ tự động khóa &amp; nộp bài).</li>
          </ul>
          <label style="display:flex; align-items:flex-start; gap:8px; font-size:0.88rem; font-weight:600; margin-bottom:12px; cursor:pointer;">
            <input id="compQuickConfirmRulesChk" type="checkbox" style="margin-top:3px;" />
            <span>Tôi đồng ý tuân thủ quy chế phòng thi và bật giám sát chống gian lận.</span>
          </label>
          <button id="startQuickCompBtn" class="btn-solid-orange" type="button">Bắt đầu thi đánh giá 6 cạnh</button>
        </div>
      `
            : `
        <div style="background:var(--bg-soft); border:1px solid var(--border); border-radius:var(--radius-md); padding:14px; margin-bottom:14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
            <div>
              <strong>Đánh giá nhanh Sơ đồ 6 cạnh (12 câu · Ngành ${escapeHtml(course.title)}) · <span style="color:var(--orange);">Mã đề ${escapeHtml(safeCode)}</span></strong>
              <div style="font-size:0.84rem; color:var(--muted); margin-top:2px;">Mỗi trục năng lực gồm 2 câu tổng hợp. Nộp bài để vẽ ngay Sơ đồ lục giác và đối chiếu với chuẩn JD.</div>
            </div>
            <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
              <span id="compQuickTimer" class="exam-timer-pill" role="timer" aria-live="off">⏱ 05:00</span>
              <span id="compQuickCheatBadge" class="cheat-badge" style="margin-bottom:0;">Chống gian lận: Bật · Vi phạm: 0/3</span>
            </div>
          </div>
        </div>
        <form id="compQuickForm">
          ${quickQuestions
            .map(
              (q, qIdx) => `
            <div style="padding:12px 0; border-bottom:1px solid var(--border);">
              <p style="margin:0 0 8px; font-weight:600; font-size:0.92rem;">Câu ${qIdx + 1}/12: ${escapeHtml(q.question)}</p>
              ${q.options
                .map(
                  (opt, oIdx) => `
                <label class="quiz-option">
                  <input type="radio" name="quickQ_${qIdx}" value="${oIdx}" />
                  <span>${escapeHtml(opt)}</span>
                </label>
              `
                )
                .join('')}
            </div>
          `
            )
            .join('')}
          <div style="margin-top:14px; display:flex; gap:12px; align-items:center; flex-wrap:wrap;">
            <button id="submitQuickCompBtn" class="btn-solid-orange" type="submit">Chấm điểm &amp; Vẽ Sơ đồ 6 cạnh</button>
          </div>
        </form>
      `
          : `
      <div class="comp-select-row">
        <div class="form-group" style="margin-bottom:0;">
          <label for="compPartSelect">Phần năng lực</label>
          <select id="compPartSelect" class="form-input">
            ${COMPETENCY_DIMENSIONS.map((dim) => `<option value="${escapeHtml(dim.key)}" ${dim.key === safeDimKey ? 'selected' : ''}>${escapeHtml(dim.label)} (${stats[dim.key].avgScore}/100)</option>`).join('')}
          </select>
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label for="compChapterSelect">Chương học</label>
          <select id="compChapterSelect" class="form-input">
            ${Array.from({ length: 10 }, (_, chIdx) => `<option value="${chIdx}" ${chIdx === activeChapterIdx ? 'selected' : ''}>Chương ${chIdx + 1}</option>`).join('')}
          </select>
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label for="compExamSelect">Bài kiểm tra</label>
          <select id="compExamSelect" class="form-input">
            ${Array.from({ length: 3 }, (_, bIdx) => {
              const exIdx = activeChapterIdx * 3 + bIdx;
              const prevScore = stats[safeDimKey].scoresMap[exIdx];
              return `<option value="${exIdx}" ${exIdx === safeExamIdx ? 'selected' : ''}>Bài ${bIdx + 1}${typeof prevScore === 'number' ? ` (${prevScore}đ)` : ''}</option>`;
            }).join('')}
          </select>
        </div>
        <span class="badge-pill" style="height:40px; display:inline-flex; align-items:center;">${stats[safeDimKey].completedCount}/30 bài</span>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin:12px 0 8px;">
        <h4 style="margin:0;">Phần đang chọn: ${escapeHtml(activeDim.label)} — Chương ${activeChapterIdx + 1} · Bài ${(safeExamIdx % 3) + 1} · <span style="color:var(--orange);">Mã đề ${escapeHtml(safeCode)}</span></h4>
        ${
          confirmed
            ? `<div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
                <span id="compTimerDisplay" class="exam-timer-pill" role="timer" aria-live="off">⏱ 03:00</span>
                <span id="compCheatBadge" class="cheat-badge" style="margin-bottom:0;">Chống gian lận: Bật · Vi phạm: 0/3</span>
              </div>`
            : ''
        }
      </div>

      ${
        !confirmed
          ? `
        <div class="panel-card" style="background:var(--bg-soft); margin-top:10px;">
          ${
            getRole() === 'guest'
              ? `<div class="guest-cta-banner">
                  <span>Bạn đang ở chế độ Khách. Đăng nhập để lưu điểm lên Sơ đồ lục giác và đồng bộ.</span>
                  <button id="compGuestLoginBtn" class="btn-solid-orange" type="button" style="height:34px; padding:0 12px; font-size:0.82rem;">Đăng nhập ngay</button>
                </div>`
              : ''
          }
          <h4 style="margin:0 0 8px;">Xác nhận vào thi (Thi bình thường · Chống gian lận)</h4>
          <p style="font-size:0.86rem; color:var(--muted); margin:0 0 12px;">
            Phần <strong>${escapeHtml(activeDim.label)}</strong> · Chương ${activeChapterIdx + 1} · Bài ${(safeExamIdx % 3) + 1} · 10 câu (03:00). Mã đề sẽ được hệ thống <strong>phát ngẫu nhiên</strong> khi bạn bấm bắt đầu thi.
          </p>
          <label style="display:flex; align-items:flex-start; gap:10px; margin-bottom:14px; cursor:pointer; font-size:0.88rem; font-weight:600;">
            <input id="compConfirmRulesChk" type="checkbox" style="margin-top:3px;" />
            <span>Tôi đồng ý tuân thủ quy chế phòng thi (hệ thống tự cấp mã đề ngẫu nhiên, khóa sao chép, cảnh báo rời tab tối đa 3 lần, tự động nộp khi hết giờ).</span>
          </label>
          <button id="startCompExamBtn" class="btn-solid-orange" type="button">Bắt đầu thi ngay</button>
        </div>
      `
            : `
        <form id="compExamForm">
          ${questions
            .map(
              (q, qIdx) => `
            <div style="padding:12px 0; border-bottom:1px solid var(--border);">
              <p style="margin:0 0 8px; font-weight:600; font-size:0.92rem;">Câu ${qIdx + 1}/10: ${escapeHtml(q.question)}</p>
              ${q.options
                .map(
                  (opt, oIdx) => `
                <label class="quiz-option">
                  <input type="radio" name="compQ_${qIdx}" value="${oIdx}" />
                  <span>${escapeHtml(opt)}</span>
                </label>
              `
                )
                .join('')}
            </div>
          `
            )
            .join('')}
          <div style="margin-top:14px; display:flex; gap:12px; align-items:center; flex-wrap:wrap;">
            <button id="submitCompExamBtn" class="btn-solid-orange" type="submit">Nộp bài &amp; Cập nhật sơ đồ lục giác</button>
          </div>
        </form>
      `
      }
    `
      }
    </div>

    <div class="panel-card">
      <div class="two-col-layout" style="gap:28px; align-items:center;">
        <div class="radar-wrap">
          <h3 style="align-self:flex-start; margin:0 0 8px;">3. Sơ đồ lục giác năng lực</h3>
          ${renderHexagonRadarSvg(aggregatedTargets, currents)}
        </div>

        <div>
          <h3 style="margin:0 0 8px;">Khoảng cách năng lực</h3>
          <div style="overflow-x:auto;">
            <table class="gap-table">
              <thead>
                <tr>
                  <th>Tiêu chí</th>
                  <th>JD Mục tiêu</th>
                  <th>Điểm hiện tại</th>
                  <th>Khoảng cách</th>
                </tr>
              </thead>
              <tbody>
                ${COMPETENCY_DIMENSIONS.map((dim) => {
                  const t = aggregatedTargets[dim.key] || 0;
                  const c = currents[dim.key] || 0;
                  const gap = t - c;
                  return `
                    <tr>
                      <td><strong>${escapeHtml(dim.label)}</strong><div style="font-size:0.74rem; color:var(--muted);">${escapeHtml(stats[dim.key]?.sourceLabel || '')}</div></td>
                      <td>${t}</td>
                      <td>${c}</td>
                      <td><span class="gap-badge ${gap <= 0 ? 'ok' : 'warn'}">${gap <= 0 ? 'Đạt chuẩn' : `Thiếu ${gap}đ`}</span></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>

          <h4 style="margin:16px 0 6px;">Đề xuất kế hoạch học tập</h4>
          <ul style="margin:6px 0 14px 18px; padding:0; line-height:1.7; font-size:0.88rem;">
            ${recommendations.map((rec) => `<li>${escapeHtml(rec)}</li>`).join('')}
          </ul>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button id="compOpenCourseBtn" class="btn-outline-orange" type="button">Mở tài liệu ${escapeHtml(course.title)}</button>
            <button id="compOpenExamBtn" class="btn-secondary" type="button">Phòng luyện thi ngành</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const getValidJdIds = () => Array.from(containerEl.querySelectorAll('.jd-checkbox:checked')).map((el) => el.value);

  containerEl.querySelector('#compMajorSelect').addEventListener('change', (e) => {
    renderCompetencyModule(containerEl, Number(e.target.value), safeDimKey, 0, null, safeCode, false, safeMode);
  });

  const modeExamBtn = containerEl.querySelector('#compModeExamBtn');
  const modeQuickBtn = containerEl.querySelector('#compModeQuickBtn');
  if (modeExamBtn) {
    modeExamBtn.addEventListener('click', () => {
      renderCompetencyModule(containerEl, course.id, safeDimKey, safeExamIdx, getValidJdIds(), safeCode, false, 'exam');
    });
  }
  if (modeQuickBtn) {
    modeQuickBtn.addEventListener('click', () => {
      renderCompetencyModule(containerEl, course.id, safeDimKey, safeExamIdx, getValidJdIds(), safeCode, false, 'quick');
    });
  }

  containerEl.querySelectorAll('.jd-checkbox').forEach((chk) => {
    chk.addEventListener('change', () => {
      const checked = getValidJdIds();
      if (checked.length < 3 || checked.length > 5) {
        chk.checked = !chk.checked;
        showToast('Cần giữ từ 3 đến 5 tin tuyển dụng mục tiêu.');
        return;
      }
      renderCompetencyModule(containerEl, course.id, safeDimKey, safeExamIdx, checked, safeCode, false, safeMode);
    });
  });

  const partSel = containerEl.querySelector('#compPartSelect');
  if (partSel) {
    partSel.addEventListener('change', (e) => {
      renderCompetencyModule(containerEl, course.id, e.target.value, 0, getValidJdIds(), safeCode, false, safeMode);
    });
  }
  const chSel = containerEl.querySelector('#compChapterSelect');
  if (chSel) {
    chSel.addEventListener('change', (e) => {
      renderCompetencyModule(containerEl, course.id, safeDimKey, Number(e.target.value) * 3, getValidJdIds(), safeCode, false, safeMode);
    });
  }
  const exSel = containerEl.querySelector('#compExamSelect');
  if (exSel) {
    exSel.addEventListener('change', (e) => {
      renderCompetencyModule(containerEl, course.id, safeDimKey, Number(e.target.value), getValidJdIds(), safeCode, false, safeMode);
    });
  }

  const attachCompRuntime = ({ formEl, timerEl, cheatEl, initialSeconds, inputSelector, submitBtnEl, onSubmit, timeUpMsg }) => {
    let remaining = initialSeconds;
    let cheatWarnings = 0;
    let locked = false;
    const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

    const lockExam = () => {
      locked = true;
      containerEl.querySelectorAll(inputSelector).forEach((el) => {
        el.disabled = true;
      });
      if (submitBtnEl) submitBtnEl.disabled = true;
    };

    let lastViolation = 0;
    const recordViolation = async (reason) => {
      if (locked) return;
      const now = Date.now();
      if (now - lastViolation < 800) return;
      lastViolation = now;
      cheatWarnings = Math.min(3, cheatWarnings + 1);
      if (cheatEl) {
        cheatEl.textContent = `Chống gian lận: Bật · Vi phạm: ${cheatWarnings}/3`;
        cheatEl.classList.add('warn');
      }
      if (cheatWarnings >= 3) {
        clearCompExamRuntime();
        lockExam();
        recordAccountCheatViolation(reason, 'Đánh giá năng lực');
        await onSubmit(true, cheatWarnings);
        showToast('Vi phạm chống gian lận 3/3! Bài thi năng lực đã tự động khóa & nộp.');
      } else {
        showToast(`Cảnh báo gian lận (${cheatWarnings}/3): ${reason}`);
      }
    };

    const onVis = () => {
      if (document.hidden) recordViolation('Bạn vừa chuyển tab/ẩn trình duyệt.');
    };
    const onBlur = () => {
      recordViolation('Bạn vừa rời khỏi cửa sổ làm bài.');
    };
    const onKey = (e) => {
      const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
      const isInput = tag === 'INPUT' || tag === 'TEXTAREA';
      if (!isInput && (e.key === 'F12' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c'))) {
        e.preventDefault();
        showToast('Không được phép sao chép hoặc mở DevTools trong khi thi.');
      }
    };
    const onBlock = (e) => {
      e.preventDefault();
      showToast('Chế độ chống gian lận: không cho phép sao chép câu hỏi.');
    };

    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('blur', onBlur);
    document.addEventListener('keydown', onKey);
    if (formEl) {
      formEl.addEventListener('contextmenu', onBlock);
      formEl.addEventListener('copy', onBlock);
      formEl.addEventListener('cut', onBlock);
      formEl.addEventListener('submit', (e) => {
        e.preventDefault();
        if (locked) {
          showToast('Bài thi đã bị khóa do vi phạm quy chế.');
          return;
        }
        onSubmit(false, cheatWarnings);
      });
    }

    compExamMonitorCleanup = () => {
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('keydown', onKey);
      if (formEl) {
        formEl.removeEventListener('contextmenu', onBlock);
        formEl.removeEventListener('copy', onBlock);
        formEl.removeEventListener('cut', onBlock);
      }
    };

    compExamTimerInterval = setInterval(async () => {
      remaining = Math.max(0, remaining - 1);
      if (timerEl) {
        timerEl.textContent = `⏱ ${fmt(remaining)}`;
        timerEl.classList.toggle('urgent', remaining <= 30);
      }
      if (remaining === 0) {
        clearCompExamRuntime();
        lockExam();
        await onSubmit(true, cheatWarnings);
        showToast(timeUpMsg);
      }
    }, 1000);
  };

  if (safeMode === 'quick') {
    if (!confirmed) {
      const startQuickBtn = containerEl.querySelector('#startQuickCompBtn');
      if (startQuickBtn) {
        startQuickBtn.addEventListener('click', () => {
          const chk = containerEl.querySelector('#compQuickConfirmRulesChk');
          if (!chk || !chk.checked) {
            showToast('Vui lòng tick xác nhận đồng ý quy chế phòng thi.');
            return;
          }
          const randomCode = COMP_EXAM_CODES[Math.floor(Math.random() * COMP_EXAM_CODES.length)] || '101';
          renderCompetencyModule(containerEl, course.id, safeDimKey, safeExamIdx, getValidJdIds(), randomCode, true, 'quick');
        });
      }
    } else {
      const submitQuickAssessment = (isAuto = false, cheatWarnings = 0) => {
        let answered = 0;
        const perAxis = {};
        COMPETENCY_DIMENSIONS.forEach((d) => {
          perAxis[d.key] = { correct: 0, total: 0 };
        });
        quickQuestions.forEach((q, qIdx) => {
          perAxis[q.dimKey].total++;
          const sel = containerEl.querySelector(`input[name="quickQ_${qIdx}"]:checked`);
          if (sel) {
            answered++;
            if (Number(sel.value) === q.answerIndex) perAxis[q.dimKey].correct++;
          }
        });
        if (!isAuto && answered < 6) {
          showToast('Vui lòng trả lời ít nhất 6/12 câu để vẽ sơ đồ 6 cạnh chính xác.');
          return;
        }
        clearCompExamRuntime();
        if (!state.quickCompetencyScores) state.quickCompetencyScores = {};
        if (!state.quickCompetencyScores[course.id]) state.quickCompetencyScores[course.id] = {};
        COMPETENCY_DIMENSIONS.forEach((d) => {
          const { correct, total } = perAxis[d.key];
          state.quickCompetencyScores[course.id][d.key] = total ? Math.round((correct / total) * 100) : 0;
        });
        saveState();
        showToast(`Đã hoàn thành Đánh giá nhanh (Mã ${safeCode}) · Vi phạm: ${cheatWarnings}/3. Sơ đồ 6 cạnh đã được cập nhật.`);
        renderCompetencyModule(containerEl, course.id, safeDimKey, safeExamIdx, getValidJdIds(), safeCode, false, 'quick');
        containerEl.querySelector('.radar-wrap')?.scrollIntoView({ behavior: 'auto', block: 'nearest' });
      };

      attachCompRuntime({
        formEl: containerEl.querySelector('#compQuickForm'),
        timerEl: containerEl.querySelector('#compQuickTimer'),
        cheatEl: containerEl.querySelector('#compQuickCheatBadge'),
        initialSeconds: 300,
        inputSelector: 'input[name^="quickQ_"]',
        submitBtnEl: containerEl.querySelector('#submitQuickCompBtn'),
        onSubmit: submitQuickAssessment,
        timeUpMsg: `Hết giờ 05:00 (Mã ${safeCode})! Hệ thống đã tự động nộp bài đánh giá 6 cạnh.`
      });
    }
  } else if (!confirmed) {
    const compGuestBtn = containerEl.querySelector('#compGuestLoginBtn');
    if (compGuestBtn) compGuestBtn.addEventListener('click', () => openAuthPage('login', 'email'));
    const startBtn = containerEl.querySelector('#startCompExamBtn');
    if (startBtn) {
      startBtn.addEventListener('click', () => {
        const chk = containerEl.querySelector('#compConfirmRulesChk');
        if (!chk || !chk.checked) {
          showToast('Vui lòng tick xác nhận đồng ý quy chế phòng thi.');
          return;
        }
        const randomCode = COMP_EXAM_CODES[Math.floor(Math.random() * COMP_EXAM_CODES.length)] || '101';
        renderCompetencyModule(containerEl, course.id, safeDimKey, safeExamIdx, getValidJdIds(), randomCode, true, 'exam');
      });
    }
  } else {
    const submitCompExam = async (isAuto = false, compCheatWarnings = 0) => {
      let correct = 0;
      let answered = 0;
      questions.forEach((q, qIdx) => {
        const sel = containerEl.querySelector(`input[name="compQ_${qIdx}"]:checked`);
        if (sel) {
          answered++;
          if (Number(sel.value) === q.answerIndex) correct++;
        }
      });
      if (!isAuto && answered === 0) {
        showToast('Vui lòng chọn ít nhất 1 đáp án trước khi nộp.');
        return;
      }
      clearCompExamRuntime();
      const score100 = Math.round((correct / 10) * 100);
      if (!state.competencyExamScores) state.competencyExamScores = {};
      if (!state.competencyExamScores[course.id]) state.competencyExamScores[course.id] = {};
      if (!state.competencyExamScores[course.id][safeDimKey]) state.competencyExamScores[course.id][safeDimKey] = {};
      state.competencyExamScores[course.id][safeDimKey][safeExamIdx] = score100;

      if (getRole() !== 'guest') {
        state.pendingAttempts.push({
          id: crypto.randomUUID ? crypto.randomUUID() : `comp-${Date.now()}`,
          courseId: course.id,
          courseTitle: `${course.title} (${activeDim.label} · Ch.${activeChapterIdx + 1} Bài ${(safeExamIdx % 3) + 1} · Mã ${safeCode})`,
          type: 'Đánh giá NL',
          note: `Mã đề ${safeCode} · Đúng ${correct}/10 câu (${score100}/100) · Vi phạm: ${compCheatWarnings}/3`,
          score: Math.round((score100 / 10) * 10) / 10,
          examCode: safeCode,
          cheatWarnings: compCheatWarnings,
          status: 'pending',
          client_updated_at: Date.now(),
          updatedAt: 'Vừa xong'
        });
      }
      saveState();
      renderMetrics();
      if (getRole() !== 'guest' && state.isOnline) {
        await syncPending();
      }
      showToast(`Đã chấm ${activeDim.label} (Mã ${safeCode}): ${score100}/100 · Vi phạm: ${compCheatWarnings}/3.`);
      renderCompetencyModule(containerEl, course.id, safeDimKey, safeExamIdx, getValidJdIds(), safeCode, false);
    };

    attachCompRuntime({
      formEl: containerEl.querySelector('#compExamForm'),
      timerEl: containerEl.querySelector('#compTimerDisplay'),
      cheatEl: containerEl.querySelector('#compCheatBadge'),
      initialSeconds: 180,
      inputSelector: 'input[name^="compQ_"]',
      submitBtnEl: containerEl.querySelector('#submitCompExamBtn'),
      onSubmit: submitCompExam,
      timeUpMsg: `Hết giờ 03:00 (Mã ${safeCode})! Hệ thống đã tự động nộp bài.`
    });
  }

  containerEl.querySelector('#compOpenCourseBtn').addEventListener('click', () => openCoursePage(course.id));
  containerEl.querySelector('#compOpenExamBtn').addEventListener('click', () => openExamPage(course.id, 0, false));
}

function openCompetencyPage(courseId = 1) {
  syncNavActive('competency');

  showSubPage(`
    <div class="subpage-topbar">
      <button id="backHomeCompBtn" class="back-btn" type="button">← Quay lại trang chủ</button>
      <span class="badge-pill">Đánh giá năng lực nghề nghiệp</span>
    </div>
    <div id="competencyPageMount" class="panel-card"></div>
  `);
  document.getElementById('backHomeCompBtn').addEventListener('click', showHome);
  renderCompetencyModule(document.getElementById('competencyPageMount'), courseId, 'knowledge', 0, null);
}

// Trang Đăng nhập / Đăng ký / Quên mật khẩu (Normal Page)
function openAuthPage(mode = 'login', method = 'email') {
  syncNavActive('auth');
  const isLogin = mode === 'login';
  const isRegister = mode === 'register';
  const isForgot = mode === 'forgot';
  const rememberedId = localStorage.getItem('mechdrive_remember_id') || '';

  showSubPage(`
    <div class="subpage-topbar">
      <button id="backHomeAuthBtn" class="back-btn" type="button">← Quay lại trang chủ</button>
    </div>

    <div class="panel-card auth-shell">
      <div class="auth-tabs">
        <button class="auth-tab ${isLogin ? 'active' : ''}" data-mode="login" type="button">Đăng nhập</button>
        <button class="auth-tab ${isRegister ? 'active' : ''}" data-mode="register" type="button">Đăng ký</button>
        <button class="auth-tab ${isForgot ? 'active' : ''}" data-mode="forgot" type="button">Quên mật khẩu</button>
      </div>

      <div id="authErrorBox" class="auth-alert hidden" role="alert"></div>

      ${
        isLogin
          ? `
        <h1 style="font-size:1.35rem; margin:0 0 6px;">Đăng nhập MechDrive Ready</h1>
        <p style="margin:0 0 16px; color:var(--muted); font-size:0.88rem;">Chọn đăng nhập bằng Email/Mật khẩu, SĐT (OTP) hoặc tài khoản liên kết.</p>

        <div class="auth-tabs" style="border-bottom:none; padding-bottom:0; margin-bottom:14px;">
          <button class="auth-tab ${method === 'email' ? 'active' : ''}" data-method="email" type="button">Email / Mật khẩu</button>
          <button class="auth-tab ${method === 'otp' ? 'active' : ''}" data-method="otp" type="button">SĐT (OTP)</button>
        </div>

        ${
          method === 'email'
            ? `
          <form id="loginEmailForm">
            <div class="form-group">
              <label for="loginIdentifier">Email hoặc Mã sinh viên</label>
              <input id="loginIdentifier" class="form-input" type="text" autocomplete="username" value="${escapeHtml(rememberedId)}" placeholder="Nhập email hoặc mã sinh viên" required />
            </div>
            <div class="form-group">
              <label for="loginPassword">Mật khẩu</label>
              <div class="password-wrap">
                <input id="loginPassword" class="form-input" type="password" autocomplete="current-password" placeholder="Nhập mật khẩu (tối thiểu 6 ký tự)" required />
                <button class="pw-toggle-btn" data-target="loginPassword" type="button" aria-label="Hiện hoặc ẩn mật khẩu">Hiện</button>
              </div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; gap:10px; flex-wrap:wrap;">
              <label class="auth-check-row">
                <input id="rememberMeChk" type="checkbox" ${rememberedId ? 'checked' : ''} />
                <span>Ghi nhớ tài khoản</span>
              </label>
              <button id="goForgotLink" type="button" style="border:none; background:transparent; color:var(--orange); font-weight:600; cursor:pointer; padding:0;">Quên mật khẩu?</button>
            </div>
            <button class="btn-solid-orange" type="submit" style="width:100%;">Đăng nhập</button>
          </form>
        `
            : `
          <div id="otpNoticeBox" class="state-box" style="padding:18px; text-align:left;">
            <p style="margin:0 0 12px; font-weight:600; color:var(--navy);">Tính năng gửi mã OTP sẽ được cập nhật trong phiên bản sau. Vui lòng sử dụng Email (Gmail) và mật khẩu.</p>
            <button id="switchToEmailMethodBtn" class="btn-solid-orange" type="button">Quay lại Email / Mật khẩu</button>
          </div>
        `
        }

        <div style="margin-top:18px; padding-top:16px; border-top:1px solid var(--border);">
          <div style="font-size:0.84rem; color:var(--muted); text-align:center;">Hoặc đăng nhập nhanh qua</div>
          <div class="social-row">
            <button class="social-btn" data-social="Google" type="button">Google</button>
            <button class="social-btn" data-social="Apple" type="button">Apple</button>
            <button class="social-btn" data-social="Facebook" type="button">Facebook</button>
          </div>
        </div>
      `
          : ''
      }

      ${
        isRegister
          ? `
        <h1 style="font-size:1.35rem; margin:0 0 6px;">Đăng ký tài khoản mới</h1>
        <p style="margin:0 0 16px; color:var(--muted); font-size:0.88rem;">Tạo tài khoản học viên để lưu nháp bài thi, đồng bộ Cloud và theo dõi chứng chỉ.</p>
        <form id="registerForm">
          <div class="form-group">
            <label for="authNameInput">Họ và tên</label>
            <input id="authNameInput" class="form-input" type="text" autocomplete="name" minlength="2" maxlength="60" placeholder="Nguyễn Văn A" required />
          </div>
          <div class="auth-two-col" style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
            <div class="form-group">
              <label for="regStudentId">Mã sinh viên</label>
              <input id="regStudentId" class="form-input" type="text" placeholder="VD: 10426045" required />
            </div>
            <div class="form-group">
              <label for="regMajor">Ngành học</label>
              <select id="regMajor" class="form-input">
                ${state.courses.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.title)}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="form-group">
            <label for="regIdentifier">Email hoặc Số điện thoại</label>
            <input id="regIdentifier" class="form-input" type="text" autocomplete="username" placeholder="example@hyute.edu.vn" required />
          </div>
          <div class="form-group">
            <label for="regPassword">Mật khẩu</label>
            <div class="password-wrap">
              <input id="regPassword" class="form-input" type="password" autocomplete="new-password" placeholder="Tối thiểu 6 ký tự" required />
              <button class="pw-toggle-btn" data-target="regPassword" type="button" aria-label="Hiện hoặc ẩn mật khẩu">Hiện</button>
            </div>
          </div>
          <div class="form-group">
            <label for="regConfirmPassword">Xác nhận mật khẩu</label>
            <div class="password-wrap">
              <input id="regConfirmPassword" class="form-input" type="password" autocomplete="new-password" placeholder="Nhập lại mật khẩu" required />
              <button class="pw-toggle-btn" data-target="regConfirmPassword" type="button" aria-label="Hiện hoặc ẩn mật khẩu">Hiện</button>
            </div>
          </div>
          <label class="auth-check-row" style="margin-bottom:14px; align-items:flex-start;">
            <input id="regConsentChk" type="checkbox" style="margin-top:3px;" />
            <span>Tôi đồng ý với <button id="regOpenPrivacyBtn" type="button" style="border:none; background:transparent; color:var(--orange); font-weight:600; cursor:pointer; padding:0; text-decoration:underline;">Chính sách bảo mật &amp; Điều khoản sử dụng</button></span>
          </label>
          <button class="btn-solid-orange" type="submit" style="width:100%;">Tạo tài khoản &amp; Đăng nhập</button>
        </form>
      `
          : ''
      }

      ${
        isForgot
          ? `
        <h1 style="font-size:1.35rem; margin:0 0 6px;">Khôi phục mật khẩu</h1>
        <p style="margin:0 0 16px; color:var(--muted); font-size:0.88rem;">Tính năng gửi mã OTP qua Email/SMS đang tạm đóng. Bạn có thể đặt lại mật khẩu bằng Mã PIN 6 số hoặc Key bảo mật 20 ký tự.</p>
        <form id="forgotForm">
          <div class="form-group">
            <label for="forgotTarget">Email hoặc Số điện thoại đã đăng ký</label>
            <div style="display:flex; gap:8px;">
              <input id="forgotTarget" class="form-input" style="flex:1;" type="text" autocomplete="username" placeholder="Nhập email hoặc số điện thoại" required />
              <button id="sendResetOtpBtn" class="btn-outline-orange" type="button">Gửi OTP</button>
            </div>
          </div>
          <div class="form-group">
            <label for="forgotOtp">Mã PIN 6 số hoặc Key bảo mật 20 ký tự</label>
            <input id="forgotOtp" class="form-input" type="text" placeholder="Nhập mã PIN 6 số hoặc Key 20 ký tự" required />
          </div>
          <div class="form-group">
            <label for="forgotNewPass">Mật khẩu mới</label>
            <div class="password-wrap">
              <input id="forgotNewPass" class="form-input" type="password" autocomplete="new-password" placeholder="Tối thiểu 6 ký tự" required />
              <button class="pw-toggle-btn" data-target="forgotNewPass" type="button" aria-label="Hiện hoặc ẩn mật khẩu">Hiện</button>
            </div>
          </div>
          <button class="btn-solid-orange" type="submit" style="width:100%;">Xác nhận đặt lại mật khẩu</button>
        </form>
      `
          : ''
      }
    </div>
  `);

  const setAuthError = (msg) => {
    const box = document.getElementById('authErrorBox');
    if (!box) return;
    if (!msg) {
      box.textContent = '';
      box.classList.add('hidden');
    } else {
      box.textContent = msg;
      box.classList.remove('hidden');
    }
  };

  subPageView.querySelectorAll('.pw-toggle-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);
      if (!target) return;
      const isHidden = target.type === 'password';
      target.type = isHidden ? 'text' : 'password';
      btn.textContent = isHidden ? 'Ẩn' : 'Hiện';
    });
  });

  document.getElementById('backHomeAuthBtn').addEventListener('click', showHome);
  subPageView.querySelectorAll('.auth-tab[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => openAuthPage(btn.dataset.mode, method));
  });
  subPageView.querySelectorAll('.auth-tab[data-method]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.method === 'otp') {
        showToast('Tính năng gửi mã OTP sẽ được cập nhật trong phiên bản sau. Vui lòng sử dụng Email (Gmail) và mật khẩu.');
      }
      openAuthPage('login', btn.dataset.method);
    });
  });

  const switchToEmailMethodBtn = document.getElementById('switchToEmailMethodBtn');
  if (switchToEmailMethodBtn) {
    switchToEmailMethodBtn.addEventListener('click', () => openAuthPage('login', 'email'));
  }

  const goForgotLink = document.getElementById('goForgotLink');
  if (goForgotLink) goForgotLink.addEventListener('click', () => openAuthPage('forgot'));

  const loginEmailForm = document.getElementById('loginEmailForm');
  if (loginEmailForm) {
    loginEmailForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      setAuthError('');
      const rawId = document.getElementById('loginIdentifier').value.trim();
      const pw = document.getElementById('loginPassword').value;
      const remember = document.getElementById('rememberMeChk')?.checked;
      if (!rawId) {
        setAuthError('Vui lòng nhập Email, Số điện thoại hoặc Mã sinh viên.');
        return;
      }
      if (pw.length < 6) {
        setAuthError('Mật khẩu phải có ít nhất 6 ký tự.');
        return;
      }
      if (remember) {
        localStorage.setItem('mechdrive_remember_id', rawId);
      } else {
        localStorage.removeItem('mechdrive_remember_id');
      }

      const normId = normalizeIdentifier(rawId);
      const matched = (state.users || []).find(
        (u) => u.normalizedId === normId || (u.studentId && u.studentId.toLowerCase() === rawId.toLowerCase())
      );

      if (!matched || matched.password !== pw) {
        setAuthError('Email/SĐT chưa tồn tại trên hệ thống hoặc mật khẩu không đúng.');
        return;
      }
      if (matched.locked === true) {
        setAuthError('Tài khoản đã bị khóa do vi phạm quy chế/gian lận. Vui lòng liên hệ Admin.');
        return;
      }

      if (isAdminPrivilege(matched.role)) {
        sessionStorage.setItem('mechdrive_admin_session', '1');
      } else {
        sessionStorage.removeItem('mechdrive_admin_session');
      }

      state.user = {
        loggedIn: true,
        id: matched.id,
        role: matched.role || 'student',
        name: matched.name,
        identifier: matched.identifier,
        studentId: matched.studentId || '',
        majorId: Number(matched.majorId) || 1,
        securityKey: matched.securityKey || '',
        avatar: matched.avatar || '',
        provider: 'local',
        accessToken: ''
      };
      saveState();
      renderMetrics();
      showToast(`Đăng nhập thành công (${getRoleLabel(matched.role)}).`);
      showHome();
    });
  }

  subPageView.querySelectorAll('.social-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const provider = btn.dataset.social;
      const cfg = window.MechDriveStorage?.getSupabaseConfig?.();
      if (cfg && cfg.url && cfg.anonKey && state.isOnline) {
        window.open(`${cfg.url}/auth/v1/authorize?provider=${encodeURIComponent(provider.toLowerCase())}`, '_blank', 'noopener');
        return;
      }
      state.user = {
        loggedIn: true,
        id: '',
        role: 'user',
        name: `Tài khoản ${provider} (Thử nghiệm)`,
        identifier: `user@${provider.toLowerCase()}.com`,
        studentId: provider.toUpperCase(),
        majorId: 1,
        provider: provider.toLowerCase(),
        accessToken: ''
      };
      saveState();
      renderMetrics();
      showToast(`Đăng nhập nhanh qua ${provider} (phiên thử nghiệm cục bộ).`);
      showHome();
    });
  });

  const regPrivacyBtn = document.getElementById('regOpenPrivacyBtn');
  if (regPrivacyBtn) regPrivacyBtn.addEventListener('click', openPrivacyPage);

  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      setAuthError('');
      const consentChk = document.getElementById('regConsentChk');
      if (!consentChk || !consentChk.checked) {
        setAuthError('Vui lòng đồng ý với Chính sách bảo mật & Điều khoản sử dụng.');
        return;
      }
      const nameMod = moderateContent(document.getElementById('authNameInput').value, { maxLength: 60 });
      if (!nameMod.ok) {
        setAuthError(nameMod.reason);
        return;
      }
      const name = nameMod.sanitized;
      if (name.length < 2 || name.length > 60) {
        setAuthError('Họ và tên phải có từ 2 đến 60 ký tự.');
        return;
      }
      const studentId = document.getElementById('regStudentId').value.trim();
      const majorId = Number(document.getElementById('regMajor').value) || 1;
      const identifier = document.getElementById('regIdentifier').value.trim();
      const password = document.getElementById('regPassword').value;
      const confirmPassword = document.getElementById('regConfirmPassword').value;

      if (!studentId || studentId.length < 4) {
        setAuthError('Mã sinh viên phải có ít nhất 4 ký tự.');
        return;
      }
      if (!identifier.includes('@') && !/^[0-9+\s]{9,15}$/.test(identifier)) {
        setAuthError('Vui lòng nhập Email hợp lệ hoặc Số điện thoại 9–15 số.');
        return;
      }
      if (password.length < 6) {
        setAuthError('Mật khẩu phải có ít nhất 6 ký tự.');
        return;
      }
      if (password !== confirmPassword) {
        setAuthError('Xác nhận mật khẩu chưa khớp.');
        return;
      }

      const normId = normalizeIdentifier(identifier);
      const duplicate = (state.users || []).some((u) => u.normalizedId === normId);
      if (duplicate) {
        setAuthError('Email hoặc số điện thoại này đã được đăng ký, vui lòng đăng nhập.');
        return;
      }

      // Bước bắt buộc nhập mã PIN 6 chữ số để sinh Key bảo mật 20 ký tự
      const overlay = document.createElement('div');
      overlay.className = 'pin-key-overlay';
      overlay.innerHTML = `
        <div class="pin-key-modal" role="dialog" aria-modal="true" aria-labelledby="pinModalTitle">
          <div id="pinStepBox">
            <h2 id="pinModalTitle" style="margin:0 0 6px; font-size:1.15rem;">Thiết lập mã PIN 6 chữ số</h2>
            <p style="margin:0 0 12px; font-size:0.86rem; color:var(--muted);">Nhập mã PIN gồm đúng 6 chữ số để hệ thống tạo Key bảo mật 20 ký tự cho tài khoản của bạn.</p>
            <input id="regPin6Input" class="form-input" type="text" inputmode="numeric" maxlength="6" placeholder="Nhập đúng 6 chữ số (VD: 123456)" />
            <div id="regPinError" style="color:#b91c1c; font-size:0.82rem; margin-top:6px;" class="hidden"></div>
            <div style="display:flex; gap:8px; margin-top:14px;">
              <button id="confirmPin6Btn" class="btn-solid-orange" type="button" style="flex:1;">Xác nhận PIN &amp; Tạo Key</button>
              <button id="cancelPin6Btn" class="btn-secondary" type="button">Hủy</button>
            </div>
          </div>
          <div id="keyStepBox" class="hidden">
            <h2 style="margin:0 0 6px; font-size:1.15rem;">Key bảo mật tài khoản (20 ký tự)</h2>
            <p style="margin:0 0 8px; font-size:0.86rem; color:var(--muted);">Hãy lưu lại Key này. Bạn sẽ cần nhập đúng Key 20 ký tự nếu muốn xóa tài khoản sau này.</p>
            <div id="generatedSecurityKeyText" class="security-key-box"></div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button id="copySecurityKeyBtn" class="btn-outline-orange" type="button" style="flex:1;">Sao chép Key</button>
              <button id="finishRegisterKeyBtn" class="btn-solid-orange" type="button" style="flex:1;">Hoàn tất &amp; Vào trang chủ</button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(overlay);

      const pinInput = overlay.querySelector('#regPin6Input');
      const pinErr = overlay.querySelector('#regPinError');
      pinInput.focus();

      overlay.querySelector('#cancelPin6Btn').addEventListener('click', () => {
        overlay.remove();
      });

      overlay.querySelector('#confirmPin6Btn').addEventListener('click', () => {
        const pin6 = pinInput.value.trim();
        if (!/^\d{6}$/.test(pin6)) {
          pinErr.textContent = 'Mã PIN bắt buộc phải gồm đúng 6 chữ số (0–9).';
          pinErr.classList.remove('hidden');
          return;
        }
        const securityKey = generateSecurityKey20();
        const newUser = {
          id: crypto.randomUUID ? crypto.randomUUID() : `u-${Date.now()}`,
          name,
          studentId,
          majorId,
          identifier,
          normalizedId: normId,
          password,
          role: 'student',
          pin6,
          securityKey,
          locked: false,
          cheatCount: 0,
          cheatLogs: [],
          completedCount: 0,
          avgScore: 0,
          createdAt: Date.now()
        };
        if (!Array.isArray(state.users)) state.users = [];
        state.users.push(newUser);
        resetLearningProgressState();
        sessionStorage.removeItem('mechdrive_admin_session');
        state.user = {
          loggedIn: true,
          id: newUser.id,
          role: 'student',
          name: newUser.name,
          identifier: newUser.identifier,
          studentId: newUser.studentId,
          majorId: newUser.majorId,
          securityKey: newUser.securityKey,
          provider: 'local',
          accessToken: ''
        };
        saveState();
        renderMetrics();
        renderCourses();
        if (state.isOnline && window.MechDriveStorage?.syncLeaderboardMember) {
          window.MechDriveStorage.syncLeaderboardMember({
            identifier: newUser.normalizedId,
            name: newUser.name,
            avgScore: 0,
            completedCount: 0,
            locked: false,
            cheatCount: 0,
            avatar: ''
          }).then(() => {
            lastLeaderboardFetchAt = 0;
            refreshCloudLeaderboard();
          }).catch(() => {});
        }

        overlay.querySelector('#pinStepBox').classList.add('hidden');
        overlay.querySelector('#keyStepBox').classList.remove('hidden');
        overlay.querySelector('#generatedSecurityKeyText').textContent = securityKey;

        overlay.querySelector('#copySecurityKeyBtn').addEventListener('click', () => {
          if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(securityKey).catch(() => {});
          } else {
            const ta = document.createElement('textarea');
            ta.value = securityKey;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            try {
              document.execCommand('copy');
            } catch {
              // ignore
            }
            ta.remove();
          }
          showToast('Đã sao chép Key bảo mật 20 ký tự!');
        });
        overlay.querySelector('#finishRegisterKeyBtn').addEventListener('click', () => {
          overlay.remove();
          showToast(`Đăng ký thành công tài khoản "${name}".`);
          showHome();
        });
      });
    });
  }

  const sendResetOtpBtn = document.getElementById('sendResetOtpBtn');
  if (sendResetOtpBtn) {
    sendResetOtpBtn.addEventListener('click', () => {
      showToast('Tính năng gửi mã OTP sẽ được cập nhật trong phiên bản sau. Vui lòng sử dụng Email (Gmail) và mật khẩu.');
    });
  }

  const forgotForm = document.getElementById('forgotForm');
  if (forgotForm) {
    forgotForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      setAuthError('');
      const target = document.getElementById('forgotTarget').value.trim();
      const verifySecret = document.getElementById('forgotOtp').value.trim();
      const newPass = document.getElementById('forgotNewPass').value;
      if (newPass.length < 6) {
        setAuthError('Mật khẩu mới tối thiểu 6 ký tự.');
        return;
      }
      const normTarget = normalizeIdentifier(target);
      const matched = (state.users || []).find((u) => u.normalizedId === normTarget);
      if (!matched) {
        setAuthError('Không tìm thấy tài khoản với Email hoặc Số điện thoại này.');
        return;
      }
      if (verifySecret !== matched.pin6 && verifySecret !== matched.securityKey) {
        setAuthError('Mã PIN 6 số hoặc Key bảo mật 20 ký tự không chính xác.');
        return;
      }
      matched.password = newPass;
      saveState();
      showToast('Đã đặt lại mật khẩu thành công. Vui lòng đăng nhập lại.');
      openAuthPage('login', 'email');
    });
  }
}

// Trang Quản trị RBAC (Chỉ Admin / Moderator)
function openAdminPage() {
  syncNavActive('admin');
  if (!isAdminPrivilege(getRole())) {
    showToast('Chỉ Admin / Moderator mới có quyền truy cập trang Quản trị.');
    return;
  }
  const attemptsList = state.pendingAttempts.slice(-10).reverse();
  const usersList = state.users || [];

  showSubPage(`
    <div class="subpage-topbar">
      <button id="backHomeAdminBtn" class="back-btn" type="button">← Quay lại trang chủ</button>
      <span class="role-pill role-admin">${escapeHtml(getRoleLabel(getRole()))}</span>
    </div>

    <div class="page-header-box">
      <div>
        <h1>Bảng điều khiển Quản trị</h1>
        <p>Quản lý tài khoản &amp; phân quyền, đăng Bảng tin (Thông báo / Sự kiện / Tuyển dụng), học phần và chấm điểm tự luận.</p>
      </div>
    </div>

    <div class="two-col-layout" style="margin-bottom:18px;">
      <div class="panel-card">
        <h3>1. Quản lý toàn bộ tài khoản &amp; Chống gian lận (${usersList.length})</h3>
        <p style="margin:0 0 8px; font-size:0.78rem; color:var(--muted);">Danh sách tài khoản lưu cục bộ trên thiết bị này; Bảng xếp hạng được đồng bộ lên máy chủ chung khi có mạng.</p>
        <input id="adminUserSearchInput" class="form-input" type="search" placeholder="Tìm theo tên, email hoặc số điện thoại..." aria-label="Tìm tài khoản theo tên, email hoặc số điện thoại" style="margin-bottom:10px;" />
        <div id="adminUsersListBox" class="doc-list" style="max-height:320px; overflow-y:auto;">
          ${usersList
            .map((u) => {
              const isRootAdmin = u.normalizedId === normalizeIdentifier(DEFAULT_ADMIN_EMAIL);
              const isSelf =
                state.user &&
                (String(u.id) === String(state.user.id) ||
                  u.normalizedId === normalizeIdentifier(state.user.identifier));
              const lastLog = Array.isArray(u.cheatLogs) && u.cheatLogs.length ? u.cheatLogs[u.cheatLogs.length - 1] : null;
              const searchKey = stripVietnamese(`${u.name || ''} ${u.identifier || ''} ${u.studentId || ''}`);
              return `
            <div class="doc-item admin-user-row" data-search="${escapeHtml(searchKey)}" style="gap:8px; flex-wrap:wrap; align-items:center;">
              <div style="flex:1; min-width:180px;">
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                  <strong style="font-size:0.86rem;">${escapeHtml(u.name)}</strong>
                  <span class="${u.locked ? 'status-pill-locked' : 'status-pill-active'}">${u.locked ? 'Đã khóa' : 'Hoạt động'}</span>
                </div>
                <div style="font-size:0.78rem; color:var(--muted);">${escapeHtml(u.identifier)} · Vai trò: ${escapeHtml(u.role)} · Vi phạm gian lận: <strong>${Number(u.cheatCount) || 0}</strong></div>
                ${lastLog ? `<div style="font-size:0.74rem; color:#b91c1c;">Gần nhất: ${escapeHtml(lastLog.context)} — ${escapeHtml(lastLog.reason)}</div>` : ''}
              </div>
              <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
                <select class="form-input admin-user-role-select" data-user-id="${escapeHtml(u.id)}" style="height:34px; width:auto; font-size:0.82rem;" ${isRootAdmin ? 'disabled' : ''}>
                  <option value="student" ${u.role === 'student' || u.role === 'user' ? 'selected' : ''}>student</option>
                  <option value="moderator" ${u.role === 'moderator' ? 'selected' : ''}>moderator</option>
                  <option value="admin" ${u.role === 'admin' ? 'selected' : ''}>admin</option>
                </select>
                <button class="btn-solid-orange admin-save-role-btn" data-user-id="${escapeHtml(u.id)}" type="button" style="height:34px; padding:0 10px; font-size:0.8rem;" ${isRootAdmin ? 'disabled' : ''}>Lưu quyền</button>
                ${
                  isRootAdmin
                    ? `<span style="font-size:0.74rem; color:var(--muted);">Admin gốc</span>`
                    : `<button class="btn-outline-orange admin-toggle-lock-btn" data-user-id="${escapeHtml(u.id)}" type="button" style="height:34px; padding:0 10px; font-size:0.8rem; border-color:${u.locked ? '#16a34a' : '#dc2626'}; color:${u.locked ? '#16a34a' : '#dc2626'};">${u.locked ? 'Mở khóa' : 'Khóa tài khoản'}</button>
                       ${isSelf ? '' : `<button class="btn-outline-orange admin-delete-user-btn" data-user-id="${escapeHtml(u.id)}" type="button" style="height:34px; padding:0 10px; font-size:0.8rem; border-color:#dc2626; color:#dc2626;">Xóa tài khoản</button>`}`
                }
              </div>
            </div>`;
            })
            .join('')}
          <p id="adminUserEmptyMsg" class="hidden" style="margin:6px 0 0; font-size:0.84rem; color:var(--muted);">Không tìm thấy tài khoản phù hợp.</p>
        </div>
      </div>

      <div class="panel-card">
        <h3>2. Tạo Thông báo trang chủ</h3>
        <form id="adminAnnForm">
          <div class="form-group">
            <label for="annTitle">Tiêu đề thông báo</label>
            <input id="annTitle" class="form-input" type="text" placeholder="VD: Lịch thi giữa kỳ HK2" required />
          </div>
          <div class="form-group">
            <label for="annLevel">Mức độ</label>
            <select id="annLevel" class="form-input">
              <option value="Bình thường">Bình thường</option>
              <option value="Quan trọng">Quan trọng</option>
              <option value="Khẩn cấp">Khẩn cấp</option>
            </select>
          </div>
          <div class="form-group">
            <label for="annContent">Nội dung</label>
            <textarea id="annContent" class="form-input" rows="2" placeholder="Nhập nội dung thông báo..." required></textarea>
          </div>
          <button class="btn-solid-orange" type="submit">Đăng Thông báo</button>
        </form>
      </div>
    </div>

    <div class="two-col-layout" style="margin-bottom:18px;">
      <div class="panel-card">
        <h3>3. Tạo Sự kiện</h3>
        <form id="adminEventForm">
          <div class="form-group">
            <label for="evtName">Tên sự kiện</label>
            <input id="evtName" class="form-input" type="text" placeholder="VD: Workshop CAD/CAM 2026" required />
          </div>
          <div class="form-group">
            <label for="evtTime">Thời gian</label>
            <input id="evtTime" class="form-input" type="text" placeholder="VD: 08:30 · 15/01/2027" required />
          </div>
          <div class="form-group">
            <label for="evtLocation">Địa điểm / Link</label>
            <input id="evtLocation" class="form-input" type="text" placeholder="Hội trường A / Google Meet" required />
          </div>
          <div class="form-group">
            <label for="evtDesc">Mô tả</label>
            <textarea id="evtDesc" class="form-input" rows="2" placeholder="Mô tả ngắn về sự kiện..." required></textarea>
          </div>
          <button class="btn-solid-orange" type="submit">Đăng Sự kiện</button>
        </form>
      </div>

      <div class="panel-card">
        <h3>4. Tạo Thông tin tuyển dụng</h3>
        <form id="adminRecruitForm">
          <div class="form-group">
            <label for="recRole">Vị trí tuyển dụng</label>
            <input id="recRole" class="form-input" type="text" placeholder="VD: Kỹ sư Thiết kế Cơ khí" required />
          </div>
          <div class="form-group">
            <label for="recCompany">Doanh nghiệp</label>
            <input id="recCompany" class="form-input" type="text" placeholder="VD: Công ty TNHH ABC" required />
          </div>
          <div class="form-group">
            <label for="recType">Hình thức</label>
            <select id="recType" class="form-input">
              <option value="Full-time">Full-time</option>
              <option value="Thực tập">Thực tập</option>
              <option value="Part-time">Part-time</option>
            </select>
          </div>
          <div class="form-group">
            <label for="recSalary">Mức lương / Yêu cầu</label>
            <input id="recSalary" class="form-input" type="text" placeholder="VD: 12-18 triệu · Thành thạo SolidWorks" required />
          </div>
          <button class="btn-solid-orange" type="submit">Đăng Tuyển dụng</button>
        </form>
      </div>
    </div>

    <div class="two-col-layout">
      <div class="panel-card">
        <h3 id="adminFormHeading">Thêm học phần / tài liệu mới</h3>
        <form id="adminAddCourseForm">
          <input id="adminEditCourseId" type="hidden" value="" />
          <div class="form-group">
            <label for="adminCourseTitle">Tên học phần / ngành</label>
            <input id="adminCourseTitle" class="form-input" type="text" placeholder="Ví dụ: Thủy lực & Khí nén" required />
          </div>
          <div class="form-group">
            <label for="adminCourseDesc">Mô tả ngắn</label>
            <input id="adminCourseDesc" class="form-input" type="text" placeholder="Đề cương PDF & câu hỏi trắc nghiệm..." required />
          </div>
          <p style="font-size:0.8rem; color:var(--muted); margin:0 0 12px;">
            Kiểm duyệt tự động: chặn thẻ HTML/script, giới hạn ${CONTENT_MODERATION_RULES.maxTitleLength}/${CONTENT_MODERATION_RULES.maxDescLength} ký tự và lọc từ khóa vi phạm.
          </p>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button id="adminSubmitCourseBtn" class="btn-solid-orange" type="submit">Thêm vào danh sách</button>
            <button id="adminCancelEditBtn" class="btn-secondary hidden" type="button">Hủy sửa</button>
          </div>
        </form>

        <h3 style="margin-top:20px;">Danh sách học phần (${state.courses.length})</h3>
        <div class="doc-list" style="max-height:260px; overflow-y:auto;">
          ${state.courses
            .map(
              (c) => `
            <div class="doc-item" style="gap:8px; flex-wrap:wrap;">
              <span style="font-size:0.84rem;"><strong>${escapeHtml(c.title)}</strong> · ${escapeHtml(c.category)}</span>
              <div style="display:flex; gap:6px;">
                <button class="btn-secondary admin-edit-course-btn" data-course-id="${escapeHtml(c.id)}" type="button" style="height:32px; padding:0 10px; font-size:0.78rem;">Sửa</button>
                <button class="btn-outline-orange admin-del-course-btn" data-course-id="${escapeHtml(c.id)}" type="button" style="height:32px; padding:0 10px; font-size:0.78rem;">Xóa</button>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="panel-card">
        <h3>Danh sách bài nộp gần đây (${state.pendingAttempts.length})</h3>
        ${
          attemptsList.length === 0
            ? `<div class="state-box" style="padding:18px;"><p style="margin:0; color:var(--muted);">Chưa có bài nộp nào của học viên.</p></div>`
            : `<div class="doc-list">
          ${attemptsList
            .map(
              (a) => `
            <div class="doc-item" style="flex-direction:column; align-items:stretch; gap:8px;">
              <div style="display:flex; justify-content:space-between; gap:8px;">
                <span style="font-size:0.85rem;"><strong>${escapeHtml(a.courseTitle)}</strong> · ${escapeHtml(a.type)}</span>
                <span style="font-size:0.82rem; font-weight:700;">${escapeHtml(a.status)}${typeof a.score === 'number' ? ` (${escapeHtml(a.score)}/10)` : ''}</span>
              </div>
              <div style="font-size:0.8rem; color:var(--muted);">${escapeHtml(a.note || '')}</div>
              ${a.feedback ? `<div style="font-size:0.8rem; color:var(--navy);"><strong>Nhận xét:</strong> ${escapeHtml(a.feedback)}</div>` : ''}
              ${a.draftKey ? `<div class="admin-essay-img-slot" data-draft-key="${escapeHtml(a.draftKey)}"></div>` : ''}
              ${
                a.type === 'Tự luận'
                  ? `<div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
                      <input type="number" min="0" max="10" step="0.5" class="form-input admin-essay-score-input" data-attempt-id="${escapeHtml(a.id)}" value="${typeof a.score === 'number' ? escapeHtml(a.score) : ''}" placeholder="Điểm 0-10" style="width:100px; height:34px;" />
                      <input type="text" class="form-input admin-essay-feedback-input" data-attempt-id="${escapeHtml(a.id)}" value="${escapeHtml(a.feedback || '')}" placeholder="Nhận xét bài làm..." style="flex:1; min-width:140px; height:34px;" />
                      <button class="btn-solid-orange admin-grade-essay-btn" data-attempt-id="${escapeHtml(a.id)}" type="button" style="height:34px; padding:0 12px; font-size:0.8rem;">Lưu điểm</button>
                    </div>`
                  : ''
              }
            </div>
          `
            )
            .join('')}
        </div>`
        }
      </div>
    </div>

    <div class="two-col-layout" style="margin-top:18px;">
      <div class="panel-card">
        <h3>Báo lỗi câu hỏi &amp; Góp ý (${(state.feedbackReports || []).length})</h3>
        ${
          (state.feedbackReports || []).length === 0
            ? `<p style="font-size:0.85rem; color:var(--muted); margin:0;">Chưa có báo lỗi hoặc góp ý nào.</p>`
            : `<div class="doc-list">${state.feedbackReports
                .slice(-8)
                .reverse()
                .map(
                  (f) => `<div class="doc-item" style="flex-direction:column; align-items:flex-start; gap:4px;">
                    <span style="font-size:0.84rem;"><strong>${escapeHtml(f.target)}</strong> · ${escapeHtml(f.user)}</span>
                    <span style="font-size:0.82rem; color:var(--muted);">${escapeHtml(f.message)}</span>
                  </div>`
                )
                .join('')}</div>`
        }
      </div>

      <div class="panel-card">
        <h3>Nhật ký lỗi hệ thống (${(state.errorLogs || []).length}/30)</h3>
        ${
          (state.errorLogs || []).length === 0
            ? `<p style="font-size:0.85rem; color:var(--muted); margin:0;">Chưa ghi nhận lỗi runtime nào.</p>`
            : `<div class="doc-list">${state.errorLogs
                .slice(-8)
                .reverse()
                .map(
                  (err) => `<div class="doc-item" style="flex-direction:column; align-items:flex-start; gap:4px;">
                    <span style="font-size:0.82rem; color:#b91c1c;"><strong>${escapeHtml(err.message)}</strong></span>
                    <span style="font-size:0.76rem; color:var(--muted);">${escapeHtml(err.source)} · ${escapeHtml(err.at)}</span>
                  </div>`
                )
                .join('')}</div>`
        }
      </div>
    </div>
  `);

  document.getElementById('backHomeAdminBtn').addEventListener('click', showHome);
  const adminUserSearchInput = document.getElementById('adminUserSearchInput');
  if (adminUserSearchInput) {
    adminUserSearchInput.addEventListener('input', () => {
      const q = stripVietnamese(adminUserSearchInput.value.trim());
      const rows = subPageView.querySelectorAll('.admin-user-row');
      let visible = 0;
      rows.forEach((row) => {
        const hay = row.dataset.search || '';
        const match = !q || hay.includes(q);
        row.classList.toggle('hidden', !match);
        if (match) visible++;
      });
      const emptyMsg = document.getElementById('adminUserEmptyMsg');
      if (emptyMsg) emptyMsg.classList.toggle('hidden', visible > 0);
    });
  }
  subPageView.querySelectorAll('.admin-save-role-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const uid = btn.dataset.userId;
      const sel = subPageView.querySelector(`.admin-user-role-select[data-user-id="${CSS.escape(uid)}"]`);
      const newRole = sel ? sel.value : 'student';
      const target = (state.users || []).find((u) => String(u.id) === String(uid));
      if (!target || target.normalizedId === normalizeIdentifier(DEFAULT_ADMIN_EMAIL)) return;
      target.role = newRole;
      if (state.user && String(state.user.id) === String(uid)) {
        state.user.role = newRole;
        if (isAdminPrivilege(newRole)) sessionStorage.setItem('mechdrive_admin_session', '1');
        else sessionStorage.removeItem('mechdrive_admin_session');
      }
      saveState();
      renderMetrics();
      showToast(`Đã cập nhật quyền của ${target.name} thành ${newRole}.`);
      openAdminPage();
    });
  });

  subPageView.querySelectorAll('.admin-toggle-lock-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const uid = btn.dataset.userId;
      const target = (state.users || []).find((u) => String(u.id) === String(uid));
      if (!target || target.normalizedId === normalizeIdentifier(DEFAULT_ADMIN_EMAIL)) return;
      target.locked = !target.locked;
      saveState();
      if (state.isOnline && window.MechDriveStorage?.syncLeaderboardMember) {
        window.MechDriveStorage.syncLeaderboardMember({
          identifier: target.normalizedId || target.identifier,
          name: target.name,
          avgScore: target.avgScore || 0,
          completedCount: target.completedCount || 0,
          locked: target.locked,
          cheatCount: target.cheatCount || 0,
          avatar: target.avatar || ''
        }).then(() => {
          lastLeaderboardFetchAt = 0;
          refreshCloudLeaderboard();
        }).catch(() => {});
      }
      renderHomeLeaderboard();
      showToast(target.locked ? `Đã khóa tài khoản ${target.name}.` : `Đã mở khóa tài khoản ${target.name}.`);
      openAdminPage();
    });
  });

  subPageView.querySelectorAll('.admin-delete-user-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const uid = btn.dataset.userId;
      const target = (state.users || []).find((u) => String(u.id) === String(uid));
      const isSelf =
        target &&
        state.user &&
        (String(target.id) === String(state.user.id) ||
          target.normalizedId === normalizeIdentifier(state.user.identifier));
      if (!target || target.normalizedId === normalizeIdentifier(DEFAULT_ADMIN_EMAIL) || isSelf) return;

      const overlay = document.createElement('div');
      overlay.className = 'pin-key-overlay';
      overlay.innerHTML = `
        <div class="pin-key-modal" role="dialog" aria-modal="true" aria-labelledby="adminDelUserTitle">
          <h2 id="adminDelUserTitle" style="margin:0 0 8px; font-size:1.1rem; color:#b91c1c;">Xác nhận xóa tài khoản</h2>
          <p style="margin:0 0 8px; font-size:0.9rem;">Bạn sắp xóa tài khoản <strong>${escapeHtml(target.name)}</strong> (${escapeHtml(target.identifier)}).</p>
          <p style="margin:0 0 14px; font-size:0.84rem; color:#b91c1c;">Cảnh báo: Hành động này không thể hoàn tác. Tài khoản sẽ bị xóa khỏi hệ thống và không thể đăng nhập lại.</p>
          <div style="display:flex; gap:8px; justify-content:flex-end;">
            <button id="cancelAdminDeleteUserBtn" class="btn-secondary" type="button">Hủy</button>
            <button id="confirmAdminDeleteUserBtn" class="btn-solid-orange" type="button" style="background:#dc2626;">Xác nhận xóa</button>
          </div>
        </div>
      `;
      document.body.appendChild(overlay);
      overlay.querySelector('#cancelAdminDeleteUserBtn').addEventListener('click', () => overlay.remove());
      overlay.querySelector('#confirmAdminDeleteUserBtn').addEventListener('click', () => {
        state.users = (state.users || []).filter((u) => String(u.id) !== String(uid));
        if (state.isOnline && window.MechDriveStorage?.syncLeaderboardMember) {
          window.MechDriveStorage.syncLeaderboardMember({
            identifier: target.normalizedId || target.identifier,
            name: target.name,
            avgScore: target.avgScore || 0,
            completedCount: target.completedCount || 0,
            locked: true,
            cheatCount: target.cheatCount || 0,
            avatar: target.avatar || ''
          }).catch(() => {});
        }
        saveState();
        renderHomeLeaderboard();
        overlay.remove();
        showToast('Đã xóa tài khoản khỏi hệ thống');
        openAdminPage();
      });
    });
  });

  document.getElementById('adminAnnForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('annTitle').value.trim();
    const level = document.getElementById('annLevel').value;
    const content = document.getElementById('annContent').value.trim();
    if (!title || !content) return;
    if (!Array.isArray(state.announcements)) state.announcements = [];
    state.announcements.push({ id: `ann-${Date.now()}`, title, level, content, createdAt: Date.now() });
    saveState();
    renderHomeBulletin();
    showToast('Đã đăng Thông báo lên Trang chủ!');
    e.target.reset();
  });

  document.getElementById('adminEventForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('evtName').value.trim();
    const time = document.getElementById('evtTime').value.trim();
    const location = document.getElementById('evtLocation').value.trim();
    const description = document.getElementById('evtDesc').value.trim();
    if (!name) return;
    if (!Array.isArray(state.events)) state.events = [];
    state.events.push({ id: `evt-${Date.now()}`, name, time, location, description, createdAt: Date.now() });
    saveState();
    renderHomeBulletin();
    showToast('Đã đăng Sự kiện lên Trang chủ!');
    e.target.reset();
  });

  document.getElementById('adminRecruitForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const position = document.getElementById('recRole').value.trim();
    const company = document.getElementById('recCompany').value.trim();
    const type = document.getElementById('recType').value;
    const salaryReq = document.getElementById('recSalary').value.trim();
    if (!position || !company) return;
    if (!Array.isArray(state.recruitments)) state.recruitments = [];
    state.recruitments.push({ id: `rec-${Date.now()}`, position, company, type, salaryReq, createdAt: Date.now() });
    saveState();
    renderHomeBulletin();
    showToast('Đã đăng Tin tuyển dụng lên Trang chủ!');
    e.target.reset();
  });
  document.getElementById('adminCancelEditBtn').addEventListener('click', () => {
    document.getElementById('adminEditCourseId').value = '';
    document.getElementById('adminCourseTitle').value = '';
    document.getElementById('adminCourseDesc').value = '';
    document.getElementById('adminFormHeading').textContent = 'Thêm học phần / tài liệu mới';
    document.getElementById('adminSubmitCourseBtn').textContent = 'Thêm vào danh sách';
    document.getElementById('adminCancelEditBtn').classList.add('hidden');
  });

  subPageView.querySelectorAll('.admin-edit-course-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const c = state.courses.find((item) => item.id === Number(btn.dataset.courseId));
      if (!c) return;
      document.getElementById('adminEditCourseId').value = String(c.id);
      document.getElementById('adminCourseTitle').value = c.title;
      document.getElementById('adminCourseDesc').value = c.desc;
      document.getElementById('adminFormHeading').textContent = `Chỉnh sửa học phần #${c.id}`;
      document.getElementById('adminSubmitCourseBtn').textContent = 'Lưu thay đổi';
      document.getElementById('adminCancelEditBtn').classList.remove('hidden');
    });
  });

  subPageView.querySelectorAll('.admin-del-course-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cid = Number(btn.dataset.courseId);
      state.courses = state.courses.filter((c) => c.id !== cid);
      saveState();
      renderMetrics();
      renderCourses();
      showToast('Đã xóa học phần.');
      openAdminPage();
    });
  });

  if (window.MechDriveStorage && typeof window.MechDriveStorage.getDraftImageObjectUrl === 'function') {
    subPageView.querySelectorAll('.admin-essay-img-slot').forEach((slot) => {
      const dk = slot.dataset.draftKey;
      if (!dk) return;
      window.MechDriveStorage.getDraftImageObjectUrl(dk).then((url) => {
        if (!isSafeImageSrc(url)) return;
        slot.innerHTML = `<img src="${escapeHtml(url)}" alt="Ảnh bài làm học viên" class="essay-preview-img" style="max-width:140px;" />`;
        const img = slot.querySelector('img');
        if (img) img.addEventListener('click', () => img.classList.toggle('zoomed'));
      }).catch(() => {});
    });
  }

  subPageView.querySelectorAll('.admin-grade-essay-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const aid = btn.dataset.attemptId;
      const inp = subPageView.querySelector(`.admin-essay-score-input[data-attempt-id="${CSS.escape(aid)}"]`);
      const fbInp = subPageView.querySelector(`.admin-essay-feedback-input[data-attempt-id="${CSS.escape(aid)}"]`);
      const val = Number(inp?.value);
      if (Number.isNaN(val) || val < 0 || val > 10) {
        showToast('Điểm tự luận phải từ 0 đến 10.');
        return;
      }
      const attempt = state.pendingAttempts.find((a) => String(a.id) === String(aid));
      if (!attempt) return;
      attempt.score = Math.round(val * 10) / 10;
      attempt.feedback = fbInp ? fbInp.value.trim() : '';
      attempt.status = 'graded';
      saveState();
      renderMetrics();
      showToast(`Đã chấm điểm tự luận: ${attempt.score}/10.`);
      openAdminPage();
    });
  });

  document.getElementById('adminAddCourseForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const titleMod = moderateContent(document.getElementById('adminCourseTitle').value, {
      maxLength: CONTENT_MODERATION_RULES.maxTitleLength
    });
    if (!titleMod.ok) {
      showToast(`Tên học phần: ${titleMod.reason}`);
      return;
    }
    const descMod = moderateContent(document.getElementById('adminCourseDesc').value, {
      maxLength: CONTENT_MODERATION_RULES.maxDescLength
    });
    if (!descMod.ok) {
      showToast(`Mô tả học phần: ${descMod.reason}`);
      return;
    }
    const title = titleMod.sanitized;
    const desc = descMod.sanitized;
    const editId = Number(document.getElementById('adminEditCourseId').value);
    if (editId) {
      const existing = state.courses.find((c) => c.id === editId);
      if (existing) {
        existing.title = title;
        existing.desc = desc;
      }
      saveState();
      renderMetrics();
      renderCourses();
      showToast(`Đã cập nhật học phần "${title}".`);
      openAdminPage();
      return;
    }
    const nextId = Math.max(0, ...state.courses.map((c) => c.id)) + 1;
    state.courses.unshift({
      id: nextId,
      title,
      desc,
      instructor: 'Admin cập nhật',
      category: 'Mới',
      level: 'Chuyên ngành',
      coverTheme: 'cover-orange',
      progress: 0,
      downloaded: false,
      version: 'Mới thêm',
      fileSize: '2.0 MB',
      refs: [],
      quiz: [
        {
          question: `Mục tiêu chính khi ôn tập học phần "${title}" là gì?`,
          options: ['Nắm vững kiến thức nền tảng & thực hành', 'Bỏ qua bài tập lớn', 'Không cần đọc đề cương', 'Chỉ học thuộc lòng tiêu đề'],
          answerIndex: 0
        }
      ]
    });
    saveState();
    renderMetrics();
    renderCourses();
    showToast(`Đã thêm học phần "${title}".`);
    openAdminPage();
  });
}

// Trang Hồ sơ & Đồng bộ (Normal Page)
function openProfilePage() {
  syncNavActive('profile');
  const role = getRole();
  if (role === 'guest') {
    openAuthPage('login', 'email');
    return;
  }
  const pendingCount = state.pendingAttempts.filter((a) => a.status === 'pending').length;

  showSubPage(`
    <div class="subpage-topbar">
      <button id="backHomeProfileBtn" class="back-btn" type="button">← Quay lại trang chủ</button>
      <span class="role-pill role-${role}">${getRoleLabel(role)}</span>
    </div>

    <div class="page-header-box">
      <div>
        <h1>Hồ sơ &amp; Trạng thái Đồng bộ</h1>
        <p>Quản lý tài khoản, đổi mật khẩu, phân quyền và hàng đợi đồng bộ Online / Offline.</p>
      </div>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button id="pageSyncBtn" class="btn-solid-orange" type="button">Đồng bộ ngay</button>
      </div>
    </div>

    <div class="two-col-layout">
      <div style="display:flex; flex-direction:column; gap:18px;">
        <div class="panel-card">
          <h3>Tài khoản học viên</h3>
          <div class="profile-avatar-row">
            <div id="profileAvatarPreview" class="profile-avatar-preview">
              ${
                state.user?.avatar
                  ? `<img src="${escapeHtml(state.user.avatar)}" alt="Ảnh đại diện" class="header-avatar-img" />`
                  : `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`
              }
            </div>
            <div style="display:flex; flex-direction:column; gap:6px;">
              <label for="profileAvatarInput" class="btn-outline-orange" style="height:36px; display:inline-flex; align-items:center; width:fit-content;">Tải ảnh hồ sơ</label>
              <input id="profileAvatarInput" type="file" accept="image/*" class="hidden" />
              ${state.user?.avatar ? `<button id="removeAvatarBtn" type="button" class="footer-link-btn" style="text-align:left; font-size:0.78rem;">Xóa ảnh đại diện</button>` : `<span style="font-size:0.78rem; color:var(--muted);">Ảnh PNG/JPG sẽ tự động nén gọn</span>`}
            </div>
          </div>
          <p style="margin:0 0 8px;"><strong>Loại tài khoản:</strong> ${escapeHtml(getRoleLabel(role))}</p>
          <p style="margin:0 0 8px;"><strong>Họ tên:</strong> ${escapeHtml(state.user.name)}</p>
          <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center; margin:8px 0 10px;">
            <input id="profileRenameInput" class="form-input" type="text" minlength="2" maxlength="60" value="${escapeHtml(state.user.name)}" placeholder="Đổi họ và tên (2–60 ký tự)..." aria-label="Đổi họ và tên" style="flex:1; min-width:180px;" />
            <button id="profileRenameBtn" class="btn-solid-orange" type="button">Lưu tên mới</button>
          </div>
          <p style="margin:0 0 8px;"><strong>Tài khoản:</strong> ${escapeHtml(state.user.identifier || state.user.studentId)}</p>
          <p style="margin:0 0 14px;"><strong>Kết nối hiện tại:</strong> ${state.isOnline ? 'Online' : 'Offline'}</p>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button id="pageLogoutBtn" class="btn-outline-orange" type="button">Đăng xuất</button>
            ${isAdminPrivilege(role) ? `<button id="pageOpenAdminBtn" class="btn-secondary" type="button">Mở Quản trị</button>` : ''}
          </div>
        </div>

        <div class="panel-card">
          <h3>Năng lực tổng quát sinh viên</h3>
          ${(() => {
            const comp = getStudentCompetency();
            return `
              <p style="margin:0 0 6px;"><strong>Tổng bài đã hoàn thành:</strong> ${comp.completedCount} bài (ngưỡng chứng chỉ: ${comp.threshold} bài/ngành)</p>
              <p style="margin:0 0 6px;"><strong>Điểm trung bình:</strong> ${escapeHtml(comp.avgScore)}</p>
              <p style="margin:0;"><strong>Đánh giá năng lực:</strong> ${escapeHtml(comp.rating)}</p>
            `;
          })()}
        </div>

        <div class="panel-card">
          <h3>Kích hoạt toàn bộ bài bằng Admin Key</h3>
          <p style="margin:0 0 10px; font-size:0.84rem; color:var(--muted);">Nhập mã kích hoạt 50 ký tự để mở khóa và hoàn thành 100% bài tập cùng chứng chỉ của cả 3 ngành.</p>
          <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
            <input id="adminUnlockCodeInput" class="form-input" type="text" maxlength="80" autocomplete="off" placeholder="Dán mã Admin Key (50 ký tự)..." style="flex:1; min-width:220px;" />
            <button id="adminUnlockCodeBtn" class="btn-solid-orange" type="button">Xác nhận mã</button>
          </div>
        </div>

        <div class="panel-card">
          <h3>Đổi mật khẩu</h3>
          ${
            ['google', 'apple', 'facebook', 'otp'].includes(state.user?.provider)
              ? `<p style="margin:0; font-size:0.88rem; color:var(--muted);">Tài khoản đăng nhập qua <strong>${escapeHtml(state.user.provider.toUpperCase())}</strong> quản lý thông tin xác thực trực tiếp tại nhà cung cấp.</p>`
              : `<form id="changePasswordForm">
            <div class="form-group">
              <label for="oldPassInput">Mật khẩu hiện tại</label>
              <input id="oldPassInput" class="form-input" type="password" autocomplete="current-password" required />
            </div>
            <div class="form-group">
              <label for="newPassInput">Mật khẩu mới</label>
              <input id="newPassInput" class="form-input" type="password" autocomplete="new-password" required />
            </div>
            <button class="btn-solid-orange" type="submit">Cập nhật mật khẩu</button>
          </form>`
          }
        </div>
      </div>

      <div class="panel-card">
        <h3>Hàng đợi đồng bộ (${pendingCount} chờ đồng bộ)</h3>
        <div class="doc-list" style="margin-bottom:16px;">
          ${state.pendingAttempts
            .slice(-8)
            .reverse()
            .map(
              (a) => `
            <div class="doc-item">
              <span style="font-size:0.86rem;"><strong>${escapeHtml(a.courseTitle)}</strong> · ${escapeHtml(a.type)} (${escapeHtml(a.note)})</span>
              <span style="color:${a.status === 'synced' ? '#15803d' : '#b45309'}; font-weight:700; font-size:0.84rem;">${escapeHtml(a.status === 'pending' ? 'chờ đồng bộ' : a.status)}</span>
            </div>
          `
            )
            .join('')}
        </div>

        <h3>Xóa tài khoản</h3>
        <p style="font-size:0.84rem; color:var(--muted); margin:0 0 8px;">Nhập đúng Key bảo mật 20 ký tự đã được cấp khi đăng ký để xóa vĩnh viễn tài khoản khỏi hệ thống.</p>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:16px;">
          <input id="deleteAccountKeyInput" class="form-input" type="text" maxlength="32" autocomplete="off" placeholder="Nhập Key bảo mật 20 ký tự..." style="flex:1; min-width:200px;" />
          <button id="deleteAccountBtn" class="btn-outline-orange" type="button" style="border-color:#dc2626; color:#dc2626;">Xóa tài khoản</button>
        </div>

        <h3>Quyền riêng tư &amp; Dữ liệu cá nhân</h3>
        <p id="usageReportText" style="font-size:0.84rem; color:var(--muted); margin:0 0 12px;">Đang kiểm tra dung lượng bộ nhớ cục bộ...</p>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
          <button id="exportMyDataBtn" class="btn-secondary" type="button" style="height:36px; padding:0 12px; font-size:0.82rem;">Xuất dữ liệu cá nhân</button>
          <button id="deleteMyDataBtn" class="btn-outline-orange" type="button" style="height:36px; padding:0 12px; font-size:0.82rem;">Xóa toàn bộ dữ liệu cá nhân</button>
        </div>

        ${
          role === 'admin'
            ? `<details style="margin-top:8px;">
          <summary style="cursor:pointer; font-size:0.86rem; font-weight:600; color:var(--navy);">Cài đặt nâng cao: Kết nối Lưu trữ đám mây</summary>
          <form id="supabaseConfigForm" style="margin-top:12px;">
            <div class="form-group">
              <label for="sbUrlInput">Supabase Project URL</label>
              <input id="sbUrlInput" class="form-input" type="url" placeholder="https://xyz.supabase.co" />
            </div>
            <div class="form-group">
              <label for="sbKeyInput">Supabase Anon Key</label>
              <input id="sbKeyInput" class="form-input" type="password" placeholder="eyJ..." />
            </div>
            <button class="btn-secondary" type="submit">Lưu cấu hình Cloud</button>
          </form>
        </details>`
            : ''
        }
      </div>
    </div>
  `);

  document.getElementById('backHomeProfileBtn').addEventListener('click', showHome);
  const renameBtn = document.getElementById('profileRenameBtn');
  const renameInput = document.getElementById('profileRenameInput');
  if (renameBtn && renameInput) {
    renameBtn.addEventListener('click', () => {
      const mod = moderateContent(renameInput.value, { maxLength: 60 });
      if (!mod.ok) {
        showToast(mod.reason);
        return;
      }
      const newName = mod.sanitized;
      if (newName.length < 2 || newName.length > 60) {
        showToast('Họ và tên phải có từ 2 đến 60 ký tự.');
        return;
      }
      state.user.name = newName;
      const normCurrent = normalizeIdentifier(state.user.identifier);
      const userRec = (state.users || []).find((u) => u.normalizedId === normCurrent);
      if (userRec) userRec.name = newName;
      saveState();
      renderMetrics();
      showToast('Đã cập nhật tên thành công');
      openProfilePage();
    });
  }
  document.getElementById('pageSyncBtn').addEventListener('click', async () => {
    await syncPending();
    openProfilePage();
  });
  const avatarInput = document.getElementById('profileAvatarInput');
  if (avatarInput) {
    avatarInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) {
        showToast('Vui lòng chọn tệp hình ảnh hợp lệ.');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const size = 160;
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          const minSide = Math.min(img.width, img.height);
          const sx = (img.width - minSide) / 2;
          const sy = (img.height - minSide) / 2;
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
          state.user.avatar = canvas.toDataURL('image/jpeg', 0.8);
          saveState();
          renderMetrics();
          showToast('Đã cập nhật ảnh hồ sơ!');
          openProfilePage();
        };
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
    });
  }
  const removeAvatarBtn = document.getElementById('removeAvatarBtn');
  if (removeAvatarBtn) {
    removeAvatarBtn.addEventListener('click', () => {
      delete state.user.avatar;
      saveState();
      renderMetrics();
      showToast('Đã xóa ảnh đại diện.');
      openProfilePage();
    });
  }
  const adminUnlockBtn = document.getElementById('adminUnlockCodeBtn');
  const adminUnlockInput = document.getElementById('adminUnlockCodeInput');
  if (adminUnlockBtn && adminUnlockInput) {
    adminUnlockBtn.addEventListener('click', () => {
      const ADMIN_UNLOCK_KEY = 'MDR2026ADMIN9X7K4P2M8Q5V3N6W1Z8R4T9Y2L7H5J3C6F8B1D';
      const entered = adminUnlockInput.value.trim();
      if (entered !== ADMIN_UNLOCK_KEY) {
        showToast('Admin Key không hợp lệ');
        return;
      }
      if (!state.completedExercises) state.completedExercises = {};
      const now = Date.now();
      state.courses.slice(0, 3).forEach((course) => {
        if (!state.completedExercises[course.id]) state.completedExercises[course.id] = {};
        for (let idx = 0; idx < 10; idx++) {
          state.completedExercises[course.id][idx] = { score: 9.0, completedAt: now };
        }
        syncCourseProgress(course.id);
      });
      saveState();
      renderMetrics();
      renderCourses();
      showToast('Đã kích hoạt thành công! Hoàn thành 100% bài tập & mở khóa cả 3 chứng chỉ.');
      openProfilePage();
    });
  }
  document.getElementById('pageLogoutBtn').addEventListener('click', () => {
    sessionStorage.removeItem('mechdrive_admin_session');
    state.user = { loggedIn: false, id: '', role: 'guest', name: 'Khách', identifier: '', studentId: '', provider: '', accessToken: '' };
    demoOtpCode = null;
    saveState();
    renderMetrics();
    showToast('Đã đăng xuất. Hiện tại bạn đang ở chế độ Guest.');
    showHome();
  });
  const adminBtn = document.getElementById('pageOpenAdminBtn');
  if (adminBtn) adminBtn.addEventListener('click', openAdminPage);

  const changePassForm = document.getElementById('changePasswordForm');
  if (changePassForm) changePassForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const newPass = document.getElementById('newPassInput').value;
    if (newPass.length < 6) {
      showToast('Mật khẩu mới tối thiểu 6 ký tự.');
      return;
    }
    const cfg = window.MechDriveStorage?.getSupabaseConfig?.();
    if (cfg && cfg.url && cfg.anonKey && state.user?.accessToken && state.isOnline) {
      try {
        const res = await fetch(`${cfg.url}/auth/v1/user`, {
          method: 'PUT',
          headers: {
            apikey: cfg.anonKey,
            Authorization: `Bearer ${state.user.accessToken}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ password: newPass })
        });
        if (!res.ok) {
          showToast('Không thể cập nhật mật khẩu trên Supabase.');
          return;
        }
        showToast('Đã cập nhật mật khẩu trên Supabase thành công.');
        e.target.reset();
        return;
      } catch {
        showToast('Lỗi kết nối khi đổi mật khẩu.');
        return;
      }
    }
    showToast('Đã cập nhật mật khẩu cho phiên hiện tại.');
    e.target.reset();
  });

  if (window.MechDriveStorage) {
    const cfg = window.MechDriveStorage.getSupabaseConfig();
    const urlEl = document.getElementById('sbUrlInput');
    const keyEl = document.getElementById('sbKeyInput');
    if (urlEl) urlEl.value = cfg.url || '';
    if (keyEl) keyEl.value = cfg.anonKey || '';

    ensureOfflinePackagesSeeded().then(() => window.MechDriveStorage.getUsageReport()).then((rep) => {
      const txt = document.getElementById('usageReportText');
      if (txt) {
        txt.textContent = `Bộ nhớ cục bộ: ${rep.localUsedMB} MB / ${rep.localQuotaMB} MB · Đã cache: ${rep.cachedPackages} gói · Giới hạn đồng bộ: ${rep.cooldownSec}s/lần`;
      }
    });

    const sbForm = document.getElementById('supabaseConfigForm');
    if (sbForm) {
      sbForm.addEventListener('submit', (e) => {
        e.preventDefault();
        try {
          window.MechDriveStorage.saveSupabaseConfig(urlEl.value, keyEl.value);
          showToast('Đã lưu cấu hình Cloud.');
        } catch (err) {
          showToast(err.message || 'Cấu hình Cloud URL không hợp lệ.');
        }
      });
    }
  }

  document.getElementById('exportMyDataBtn').addEventListener('click', () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      user: { ...state.user, accessToken: undefined },
      pendingAttempts: state.pendingAttempts,
      completedExercises: state.completedExercises,
      careerAssessments: state.careerAssessments,
      competencyExamScores: state.competencyExamScores,
      drafts: state.drafts
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mechdrive-data-${Date.now()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Đã xuất dữ liệu cá nhân dạng JSON.');
  });

  const deleteAccountBtn = document.getElementById('deleteAccountBtn');
  const deleteAccountKeyInput = document.getElementById('deleteAccountKeyInput');
  if (deleteAccountBtn && deleteAccountKeyInput) {
    deleteAccountBtn.addEventListener('click', () => {
      const enteredKey = deleteAccountKeyInput.value.trim();
      const normCurrent = normalizeIdentifier(state.user?.identifier);
      const userRecord = (state.users || []).find((u) => u.normalizedId === normCurrent);
      const expectedKey = userRecord?.securityKey || state.user?.securityKey || '';
      if (!expectedKey || enteredKey !== expectedKey) {
        showToast('Key bảo mật 20 ký tự không chính xác. Không thể xóa tài khoản.');
        return;
      }
      state.users = (state.users || []).filter((u) => u.normalizedId !== normCurrent);
      sessionStorage.removeItem('mechdrive_admin_session');
      state.user = { loggedIn: false, id: '', role: 'guest', name: 'Khách', identifier: '', studentId: '', provider: '', accessToken: '', securityKey: '' };
      saveState();
      renderMetrics();
      renderCourses();
      showToast('Đã xóa tài khoản khỏi hệ thống.');
      showHome();
    });
  }

  document.getElementById('deleteMyDataBtn').addEventListener('click', () => {
    const keepUsers = state.users || [];
    const keepAnns = state.announcements || [];
    const keepEvts = state.events || [];
    const keepRecs = state.recruitments || [];
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem('mechdrive_admin_session');
    state = {
      isOnline: navigator.onLine !== false,
      user: { loggedIn: false, id: '', role: 'guest', name: 'Khách', identifier: '', studentId: '', provider: '', accessToken: '', securityKey: '' },
      users: keepUsers,
      announcements: keepAnns,
      events: keepEvts,
      recruitments: keepRecs,
      pendingAttempts: [],
      courses: INITIAL_COURSES,
      drafts: {},
      draftMcqAnswers: {},
      completedExercises: {},
      careerAssessments: [],
      competencyExamScores: {}
    };
    ensureDefaultAdminUser(state);
    saveState();
    renderMetrics();
    renderCourses();
    showToast('Đã xóa toàn bộ dữ liệu cá nhân trên thiết bị.');
    showHome();
  });
}

function openPrivacyPage() {
  syncNavActive('privacy');
  showSubPage(`
    <div class="subpage-topbar">
      <button id="backHomePrivacyBtn" class="back-btn" type="button">← Quay lại trang chủ</button>
      <span class="badge-pill">Nghị định 13/2023/NĐ-CP</span>
    </div>

    <div class="page-header-box">
      <div>
        <h1>Chính sách bảo mật &amp; Điều khoản sử dụng</h1>
        <p>Tuân thủ quy định bảo vệ dữ liệu cá nhân theo Nghị định 13/2023/NĐ-CP.</p>
      </div>
    </div>

    <div class="panel-card" style="line-height:1.75; font-size:0.92rem;">
      <h3>1. Mục đích xử lý dữ liệu</h3>
      <p>MechDrive Ready chỉ lưu trữ thông tin học tập (bài làm trắc nghiệm, nháp tự luận, ảnh bài làm, kết quả đánh giá năng lực) để phục vụ ôn luyện Offline và đồng bộ lên tài khoản học viên.</p>
      <h3>2. Quyền của chủ thể dữ liệu</h3>
      <p>Bạn có toàn quyền xem, xuất dữ liệu dạng JSON hoặc xóa toàn bộ dữ liệu cá nhân bất kỳ lúc nào tại mục <strong>Hồ sơ &amp; Đồng bộ</strong>.</p>
      <h3>3. Bảo mật &amp; Lưu trữ</h3>
      <p>Dữ liệu ảnh được nén và lưu cục bộ trong IndexedDB; mật khẩu không bao giờ được lưu dưới dạng văn bản thuần trên trình duyệt.</p>
      <h3>4. Nguồn học liệu &amp; Bản quyền HYUTE</h3>
      <p>Các liên kết tài liệu tham khảo (<code>thuvienso.hyute.edu.vn</code>) thuộc quyền sở hữu của <strong>Trường Đại học Công nghệ Kỹ thuật Hưng Yên (HYUTE)</strong> và được dẫn nguồn phục vụ mục đích học tập, tra cứu.</p>
    </div>
  `);
  document.getElementById('backHomePrivacyBtn').addEventListener('click', showHome);
}

async function syncPending() {
  if (!requireLoggedIn('đồng bộ dữ liệu lên Cloud')) return;
  if (!state.isOnline) {
    showToast('Không thể đồng bộ khi đang Offline.');
    return;
  }
  if (window.MechDriveStorage) {
    const res = await window.MechDriveStorage.syncAttemptsOrdered(state.pendingAttempts, state.isOnline, {
      userId: state.user?.id || state.user?.studentId || '',
      accessToken: state.user?.accessToken || ''
    });
    if (!res.ok) {
      if (res.reason === 'cooldown') {
        showToast(`Vui lòng đợi ${res.waitSec}s trước lần đồng bộ tiếp theo (chống quá tải hạn mức).`);
      } else {
        showToast(`Lỗi đồng bộ: ${res.error || res.reason}`);
      }
      return;
    }
    saveState();
    renderMetrics();
    showToast(res.syncedCount > 0 ? `Đã đồng bộ ${res.syncedCount} bản ghi theo thứ tự thời gian (${res.cloudMode}).` : 'Mọi dữ liệu đã được đồng bộ.');
    return;
  }
  let count = 0;
  state.pendingAttempts.forEach((a) => {
    if (a.status === 'pending') {
      a.status = 'synced';
      count++;
    }
  });
  saveState();
  renderMetrics();
  showToast(count > 0 ? `Đã đồng bộ thành công ${count} bản ghi chờ đồng bộ.` : 'Mọi dữ liệu đã được đồng bộ.');
}

async function autoSyncOnReconnect() {
  if (!state.isOnline || getRole() === 'guest') return;
  syncUserStatsToRoster();
  const hasPending = (state.pendingAttempts || []).some((a) => a.status === 'pending');
  if (hasPending) {
    await syncPending();
  }
}

async function checkRealConnectivity() {
  const wasOffline = !state.isOnline;
  const proto = window.location.protocol;
  const isNative = Boolean(window.Capacitor?.isNativePlatform?.());
  if (proto === 'file:') {
    const ok = navigator.onLine !== false;
    if (ok !== state.isOnline) {
      state.isOnline = ok;
      saveState();
      renderMetrics();
      if (ok && wasOffline) autoSyncOnReconnect();
    }
    return ok;
  }
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), 2500) : null;
  let reachable = navigator.onLine !== false;
  if (reachable) {
    try {
      const cfg = window.MechDriveStorage?.getSupabaseConfig?.();
      const probeUrl = isNative && cfg?.url ? `${cfg.url}/auth/v1/health` : `./manifest.webmanifest?ping=${Date.now()}`;
      const res = await fetch(probeUrl, {
        method: isNative ? 'GET' : 'HEAD',
        headers: isNative && cfg?.anonKey ? { apikey: cfg.anonKey } : undefined,
        cache: 'no-store',
        signal: ctrl ? ctrl.signal : undefined
      });
      reachable = isNative ? res.status < 500 : res.ok;
    } catch {
      reachable = false;
    } finally {
      if (timer) clearTimeout(timer);
    }
  } else if (timer) {
    clearTimeout(timer);
  }
  if (reachable !== state.isOnline) {
    state.isOnline = reachable;
    saveState();
    renderMetrics();
    if (reachable && wasOffline) autoSyncOnReconnect();
  }
  return reachable;
}

menuToggleBtn.addEventListener('click', openDrawer);
closeDrawerBtn.addEventListener('click', closeDrawer);
drawerOverlay.addEventListener('click', closeDrawer);
document.getElementById('syncNowBtn').addEventListener('click', syncPending);
const heroCompBtn = document.getElementById('heroCompetencyBtn');
if (heroCompBtn) {
  heroCompBtn.addEventListener('click', () => {
    syncNavActive('competency');
    openCompetencyPage(1);
  });
}

document.getElementById('certBtn').addEventListener('click', openCertificatesPage);
document.getElementById('profileBtn').addEventListener('click', openProfilePage);
document.getElementById('adminTopBtn').addEventListener('click', openAdminPage);
const privacyBtn = document.getElementById('openPrivacyBtn');
if (privacyBtn) privacyBtn.addEventListener('click', openPrivacyPage);
document.getElementById('brandHomeBtn').addEventListener('click', (e) => {
  e.preventDefault();
  filterStatus = 'all';
  syncNavActive('home');
  showHome();
  renderCourses();
});

document.getElementById('viewAllBtn').addEventListener('click', (e) => {
  showAll = !showAll;
  e.target.textContent = showAll ? 'Thu gọn' : 'Xem tất cả';
  currentPage = 0;
  renderCourses();
});

function syncNavActive(view) {
  document.querySelectorAll('.top-nav-link').forEach((b) => b.classList.toggle('active', b.dataset.nav === view));
  document.querySelectorAll('.nav-item').forEach((b) => b.classList.toggle('active', b.dataset.view === view));
  document.querySelectorAll('.bottom-tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === view));
  const statusEl = document.getElementById('filterStatus');
  if (statusEl && (view === 'home' || view === 'offline')) {
    statusEl.value = view === 'offline' ? 'offline' : 'all';
    filterStatus = statusEl.value;
  }
}

document.querySelectorAll('.top-nav-link').forEach((btn) => {
  btn.addEventListener('click', () => {
    const nav = btn.dataset.nav;
    syncNavActive(nav);
    if (nav === 'exam') {
      openExamPage(1);
      return;
    }
    if (nav === 'competency') {
      openCompetencyPage(1, 1);
      return;
    }
    filterStatus = nav === 'offline' ? 'offline' : 'all';
    currentPage = 0;
    showHome();
    renderCourses();
  });
});

let searchDebounceTimer = null;
searchInput.addEventListener('input', (e) => {
  const val = e.target.value;
  clearSearchBtn.classList.toggle('hidden', !val);
  clearTimeout(searchDebounceTimer);
  searchDebounceTimer = setTimeout(() => {
    searchQuery = val;
    currentPage = 0;
    showHome();
    renderCourses();
  }, 250);
});

clearSearchBtn.addEventListener('click', () => {
  clearTimeout(searchDebounceTimer);
  searchQuery = '';
  searchInput.value = '';
  clearSearchBtn.classList.add('hidden');
  currentPage = 0;
  renderCourses();
});

cardsTrack.addEventListener('click', (e) => {
  const card = e.target.closest('.course-card');
  if (card) openCoursePage(Number(card.dataset.courseId));
});

cardsTrack.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const card = e.target.closest('.course-card');
  if (!card) return;
  e.preventDefault();
  openCoursePage(Number(card.dataset.courseId));
});

paginationDots.addEventListener('click', (e) => {
  const dot = e.target.closest('.page-dot');
  if (!dot) return;
  const targetPage = Number(dot.dataset.page);
  const totalPages = Math.max(1, Math.ceil(getFilteredCourses().length / PAGE_SIZE));
  currentPage = Math.min(targetPage, totalPages - 1);
  renderCourses();
});

document.getElementById('prevPageBtn').addEventListener('click', () => {
  if (currentPage > 0) {
    currentPage--;
    renderCourses();
  }
});

document.getElementById('nextPageBtn').addEventListener('click', () => {
  const totalPages = Math.max(1, Math.ceil(getFilteredCourses().length / PAGE_SIZE));
  if (currentPage < totalPages - 1) {
    currentPage++;
    renderCourses();
  }
});

document.querySelectorAll('.nav-item').forEach((btn) => {
  btn.addEventListener('click', () => {
    const view = btn.dataset.view;
    syncNavActive(view);
    closeDrawer();
    if (view === 'certificates') openCertificatesPage();
    else if (view === 'profile') openProfilePage();
    else if (view === 'admin') openAdminPage();
    else if (view === 'auth') openAuthPage('login', 'email');
    else if (view === 'exam') openExamPage(1);
    else if (view === 'competency') openCompetencyPage(1, 1);
    else if (view === 'offline') {
      filterStatus = 'offline';
      currentPage = 0;
      showHome();
      renderCourses();
    } else {
      filterStatus = 'all';
      currentPage = 0;
      showHome();
      renderCourses();
    }
  });
});

function runSplashChecks() {
  const splash = document.getElementById('splashScreen');
  if (!splash) return;
  const bar = document.getElementById('splashProgressBar');
  const statusLine = document.getElementById('splashStatusLine');
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let closed = false;
  const finishSplash = () => {
    if (closed) return;
    closed = true;
    sessionStorage.setItem('mechdrive_splashed', '1');
    splash.classList.add('fade-out');
  };

  splash.addEventListener('click', finishSplash, { once: true });
  checkRealConnectivity();

  if (reducedMotion) {
    if (bar) bar.style.width = '100%';
    setTimeout(finishSplash, 250);
    return;
  }

  requestAnimationFrame(() => {
    if (bar) bar.style.width = '50%';
    if (statusLine) statusLine.textContent = 'SYNCING';
  });
  setTimeout(() => {
    if (bar) bar.style.width = '100%';
    if (statusLine) statusLine.textContent = 'READY';
  }, 480);
  setTimeout(finishSplash, 920);
}

window.addEventListener('online', () => {
  checkRealConnectivity().then((ok) => {
    if (ok) {
      showToast('Đã có kết nối mạng trở lại.');
      autoSyncOnReconnect();
    }
  });
});

window.addEventListener('focus', () => {
  checkRealConnectivity();
});

setInterval(() => {
  checkRealConnectivity();
}, 15000);

window.addEventListener('offline', () => {
  state.isOnline = false;
  saveState();
  renderMetrics();
  showToast('Mất kết nối mạng. Đã chuyển sang chế độ Offline.');
});

function resetFilters() {
  uiStatus = 'ready';
  searchQuery = '';
  filterCategory = 'all';
  filterStatus = 'all';
  filterDate = 'all';
  sortBy = 'default';
  if (searchInput) searchInput.value = '';
  if (clearSearchBtn) clearSearchBtn.classList.add('hidden');
  document.getElementById('filterCategory').value = 'all';
  document.getElementById('filterStatus').value = 'all';
  document.getElementById('filterDate').value = 'all';
  document.getElementById('sortCourses').value = 'default';
  document.querySelectorAll('.kw-chip').forEach((c) => c.classList.remove('active'));
  currentPage = 0;
  renderCourses();
}

document.querySelectorAll('.kw-chip').forEach((chip) => {
  chip.setAttribute('aria-pressed', 'false');
  chip.addEventListener('click', () => {
    const kw = chip.dataset.kw;
    const isSame = searchQuery === kw;
    document.querySelectorAll('.kw-chip').forEach((c) => {
      c.classList.remove('active');
      c.setAttribute('aria-pressed', 'false');
    });
    if (isSame) {
      searchQuery = '';
      searchInput.value = '';
      clearSearchBtn.classList.add('hidden');
    } else {
      chip.classList.add('active');
      chip.setAttribute('aria-pressed', 'true');
      searchQuery = kw;
      searchInput.value = kw;
      clearSearchBtn.classList.remove('hidden');
    }
    uiStatus = 'ready';
    currentPage = 0;
    showHome();
    renderCourses();
  });
});

document.getElementById('filterCategory').addEventListener('change', (e) => {
  filterCategory = e.target.value;
  uiStatus = 'ready';
  currentPage = 0;
  renderCourses();
});

document.getElementById('filterStatus').addEventListener('change', (e) => {
  filterStatus = e.target.value;
  syncNavActive(e.target.value === 'offline' ? 'offline' : 'home');
  uiStatus = 'ready';
  currentPage = 0;
  renderCourses();
});

document.getElementById('filterDate').addEventListener('change', (e) => {
  filterDate = e.target.value;
  uiStatus = 'ready';
  currentPage = 0;
  renderCourses();
});

document.getElementById('sortCourses').addEventListener('change', (e) => {
  sortBy = e.target.value;
  uiStatus = 'ready';
  currentPage = 0;
  renderCourses();
});

document.querySelectorAll('.bottom-tab').forEach((tabBtn) => {
  tabBtn.addEventListener('click', () => {
    const tab = tabBtn.dataset.tab;
    syncNavActive(tab);
    if (tab === 'certificates') openCertificatesPage();
    else if (tab === 'profile') openProfilePage();
    else if (tab === 'exam') openExamPage(1);
    else if (tab === 'competency') openCompetencyPage(1);
    else if (tab === 'offline') {
      filterStatus = 'offline';
      currentPage = 0;
      showHome();
      renderCourses();
    } else {
      filterStatus = 'all';
      currentPage = 0;
      showHome();
      renderCourses();
    }
  });
});

if (
  'serviceWorker' in navigator &&
  !window.Capacitor?.isNativePlatform?.() &&
  (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')
) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // ignore if offline/blocked
    });
  });
}

let offlineSeedPromise = null;
function ensureOfflinePackagesSeeded() {
  if (!window.MechDriveStorage || typeof window.MechDriveStorage.saveMaterialPackageLocally !== 'function') {
    return Promise.resolve();
  }
  if (!offlineSeedPromise) {
    const downloadedCourses = state.courses.filter((c) => c.downloaded);
    offlineSeedPromise = Promise.all(
      downloadedCourses.map((c) => window.MechDriveStorage.saveMaterialPackageLocally(c).catch(() => {}))
    );
  }
  return offlineSeedPromise;
}

function initPullToRefresh() {
  const indicator = document.getElementById('pullRefreshIndicator');
  if (!indicator) return;
  let startY = 0;
  let pullDist = 0;
  let pulling = false;
  let refreshing = false;

  const resetIndicator = () => {
    indicator.style.transform = 'translate(-50%, -110%)';
    indicator.classList.remove('visible', 'ready');
    indicator.setAttribute('aria-hidden', 'true');
  };

  document.addEventListener(
    'touchstart',
    (e) => {
      if (refreshing || window.scrollY > 0 || !e.touches || e.touches.length !== 1) return;
      if (navDrawer?.classList.contains('open') || document.querySelector('.pin-key-overlay')) return;
      startY = e.touches[0].clientY;
      pullDist = 0;
      pulling = true;
    },
    { passive: true }
  );

  document.addEventListener(
    'touchmove',
    (e) => {
      if (!pulling || refreshing || !e.touches || e.touches.length !== 1) return;
      if (window.scrollY > 0) {
        pulling = false;
        resetIndicator();
        return;
      }
      const dy = e.touches[0].clientY - startY;
      if (dy <= 8) {
        pullDist = 0;
        resetIndicator();
        return;
      }
      pullDist = Math.min(115, dy * 0.65);
      indicator.classList.add('visible');
      indicator.setAttribute('aria-hidden', 'false');
      indicator.style.transform = `translate(-50%, ${Math.min(14, pullDist - 42)}px)`;
      if (pullDist >= 70) {
        indicator.textContent = 'Thả tay để làm mới';
        indicator.classList.add('ready');
      } else {
        indicator.textContent = 'Kéo xuống để làm mới';
        indicator.classList.remove('ready');
      }
    },
    { passive: true }
  );

  document.addEventListener('touchend', async () => {
    if (!pulling || refreshing) return;
    pulling = false;
    if (pullDist >= 70) {
      refreshing = true;
      indicator.textContent = 'Đang cập nhật...';
      indicator.classList.add('visible', 'ready');
      indicator.style.transform = 'translate(-50%, 10px)';
      try {
        await checkRealConnectivity();
        lastLeaderboardFetchAt = 0;
        refreshCloudLeaderboard();
        renderMetrics();
        renderCourses();
        showToast('Đã cập nhật dữ liệu mới nhất.');
      } finally {
        setTimeout(() => {
          refreshing = false;
          resetIndicator();
        }, 420);
      }
    } else {
      resetIndicator();
    }
  });
}

initPullToRefresh();
ensureOfflinePackagesSeeded();
renderMetrics();
renderCourses();
runSplashChecks();
renderCompetencyModule(document.getElementById('homeCompetencySection'), 1, 'knowledge', 0, null);

const verifyParam = new URLSearchParams(window.location.search).get('verify');
if (verifyParam) {
  openCertificatesPage(verifyParam);
}
