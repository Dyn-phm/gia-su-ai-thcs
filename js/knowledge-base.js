/* ============================================================================
 * GIA SƯ AI THCS — KHO TRI THỨC SƯ PHẠM LỚP 6–9 (CHUẨN GDPT 2018)
 * Gồm 50+ bài học cốt lõi đủ 7 nhóm môn + Mẹo nhớ + Lỗi hay sai + Quiz tương tác
 * + Bộ tìm kiếm thông minh không phân biệt dấu tiếng Việt & từ đồng nghĩa.
 * ============================================================================ */

(function (global) {
  'use strict';

  const SUBJECTS = [
    {
      id: 'all',
      label: 'Tất cả môn',
      icon: '🎓',
      color: 'indigo',
      promptsByGrade: {
        '6': ['Tìm ƯCLN và BCNN của 24 và 36', 'Quy tắc cộng trừ số nguyên âm', 'Cách dùng thì hiện tại đơn', 'Tế bào là gì?'],
        '7': ['Tỉ lệ thức là gì?', 'Cách phân biệt ẩn dụ và hoán dụ', 'Tính tốc độ khi s = 90 km, t = 1.5 giờ', 'Quá trình quang hợp diễn ra thế nào?'],
        '8': ['Giải 3(x - 2) = x + 8', '7 hằng đẳng thức đáng nhớ', 'Cân bằng Al + HCl -> AlCl3 + H2', 'Định lý Pytago là gì?'],
        '9': ['Giải x^2 - 5x + 6 = 0', 'Giải hệ 2x + y = 5 và x - y = 1', 'Định luật Ôm là gì?', 'Cách viết bài văn nghị luận xã hội']
      }
    },
    {
      id: 'toan',
      label: 'Toán học',
      icon: '📐',
      color: 'blue',
      promptsByGrade: {
        '6': ['Tìm ƯCLN và BCNN của 24 và 36', 'Dấu hiệu chia hết cho 2, 3, 5, 9', 'Quy tắc cộng trừ số nguyên âm', 'Tính 2/3 + 5/6'],
        '7': ['Tỉ lệ thức là gì?', 'Tam giác bằng nhau (c.c.c, c.g.c, g.c.g)', 'Đại lượng tỉ lệ thuận và tỉ lệ nghịch', 'Giải 2x + 5 = 17'],
        '8': ['7 hằng đẳng thức đáng nhớ', 'Định lý Pytago là gì?', 'Phân tích đa thức thành nhân tử', 'Giải 3(x - 2) = x + 8'],
        '9': ['Giải x^2 - 5x + 6 = 0', 'Tỉ số lượng giác sin cos tan cot', 'Giải hệ 2x + y = 5 và x - y = 1', 'Căn bậc hai và hằng đẳng thức']
      }
    },
    {
      id: 'van',
      label: 'Ngữ văn',
      icon: '📖',
      color: 'rose',
      promptsByGrade: {
        '6': ['Phân biệt ẩn dụ và hoán dụ', 'Từ đơn, từ ghép và từ láy', 'Cách viết bài văn kể chuyện (tự sự)', 'Các biện pháp tu từ thường gặp'],
        '7': ['Phân biệt ẩn dụ và hoán dụ', 'Các thành phần câu (chủ ngữ, vị ngữ, trạng ngữ)', 'Cách viết bài văn biểu cảm', 'Cách phân tích một bài thơ'],
        '8': ['Cách viết bài văn nghị luận xã hội', 'Cách phân tích một bài thơ', 'Cách viết bài văn thuyết minh', 'Các biện pháp tu từ thường gặp'],
        '9': ['Cách viết bài văn nghị luận xã hội', 'Cách phân tích nhân vật trong truyện', 'Cách phân tích một bài thơ', 'Kỹ năng làm bài đọc hiểu văn bản']
      }
    },
    {
      id: 'anh',
      label: 'Tiếng Anh',
      icon: '🇬🇧',
      color: 'sky',
      promptsByGrade: {
        '6': ['Cách dùng thì hiện tại đơn', 'Thì hiện tại tiếp diễn', 'Giới từ in, on, at dùng thế nào?', 'So sánh hơn và so sánh nhất'],
        '7': ['Thì quá khứ đơn dùng khi nào?', 'Quá khứ của động từ go là gì?', 'Thì tương lai đơn và be going to', 'Cách phát âm đuôi s/es và ed'],
        '8': ['Phân biệt quá khứ đơn và hiện tại hoàn thành', 'Câu điều kiện loại 1 và 2', 'Thì quá khứ tiếp diễn', 'Cách đổi sang câu bị động'],
        '9': ['Cách đổi sang câu bị động', 'Câu tường thuật (gián tiếp)', 'Mệnh đề quan hệ who which that', 'Câu điều kiện loại 1 và 2']
      }
    },
    {
      id: 'khtn',
      label: 'KHTN (Lý-Hóa-Sinh)',
      icon: '🔬',
      color: 'emerald',
      promptsByGrade: {
        '6': ['Tế bào là gì?', 'Lực và trọng lực là gì?', 'Các thể của chất (rắn, lỏng, khí)', 'Đổi đơn vị đo độ dài và khối lượng'],
        '7': ['Nguyên tử và hóa trị là gì?', 'Quá trình quang hợp diễn ra thế nào?', 'Tốc độ và công thức v = s/t', 'Tính tốc độ khi s = 120 km, t = 2 giờ'],
        '8': ['Cân bằng Fe + O2 -> Fe3O4', 'Tính phân tử khối của H2SO4', 'Phân biệt axit, bazơ, muối', 'Khối lượng riêng và áp suất'],
        '9': ['Định luật Ôm là gì?', 'U = 12V, R = 4 ôm, tính I', 'Công và công suất điện', 'Di truyền Menđen và DNA là gì?']
      }
    },
    {
      id: 'su_dia',
      label: 'Lịch sử & Địa lý',
      icon: '🌍',
      color: 'amber',
      promptsByGrade: {
        '6': ['Cách đọc và tính tỉ lệ bản đồ', 'Thời đại dựng nước Văn Lang - Âu Lạc', 'Chuyển động của Trái Đất (ngày đêm và các mùa)', 'Kinh tuyến và vĩ tuyến là gì?'],
        '7': ['Chiến thắng Bạch Đằng năm 938', 'Ba lần kháng chiến chống quân Mông Nguyên', 'Khởi nghĩa Lam Sơn của Lê Lợi', 'Đặc điểm tự nhiên các châu lục'],
        '8': ['Quang Trung đại phá quân Thanh 1789', 'Đặc điểm khí hậu Việt Nam', 'Đặc điểm địa hình và sông ngòi Việt Nam', 'Cách mạng công nghiệp là gì?'],
        '9': ['Ý nghĩa Cách mạng tháng Tám 1945', 'Chiến thắng Điện Biên Phủ 1954', 'Đại thắng mùa Xuân 1975', 'Các vùng kinh tế Việt Nam']
      }
    },
    {
      id: 'tin',
      label: 'Tin học',
      icon: '💻',
      color: 'violet',
      promptsByGrade: {
        '6': ['Thông tin, dữ liệu và đơn vị Bit, Byte', 'Thuật toán và sơ đồ khối là gì?', 'Cách giữ an toàn trên mạng', 'Mạng máy tính và Internet'],
        '7': ['Hàm SUM, AVERAGE và IF trong Excel', 'Cách giữ an toàn trên mạng', 'Thuật toán tìm kiếm và sắp xếp', 'Hệ điều hành và phần mềm'],
        '8': ['Vòng lặp for trong Python', 'Cấu trúc rẽ nhánh if-else trong Python', 'Thuật toán và sơ đồ khối là gì?', 'Hàm SUM, AVERAGE và IF trong Excel'],
        '9': ['Vòng lặp for trong Python', 'Hàm SUM, AVERAGE và IF trong Excel', 'Cách giữ an toàn trên mạng', 'Thuật toán và sơ đồ khối là gì?']
      }
    },
    {
      id: 'gdcd',
      label: 'GDCD',
      icon: '⚖️',
      color: 'teal',
      promptsByGrade: {
        '6': ['Quyền và bổn phận của trẻ em', 'Tôn trọng sự thật và yêu thương con người', 'Tự lập và tiết kiệm là gì?', 'Cách phòng chống bạo lực học đường'],
        '7': ['Cách phòng chống bạo lực học đường', 'Quyền và bổn phận của trẻ em', 'Bảo vệ môi trường học đường', 'Quản lý tiền và kế hoạch chi tiêu'],
        '8': ['Sống liêm khiết và tôn trọng lẽ phải', 'Cách phòng chống bạo lực học đường', 'Bảo vệ môi trường học đường', 'Phòng chống tệ nạn xã hội'],
        '9': ['Sống có lý tưởng và khoan dung', 'Sống liêm khiết và tôn trọng lẽ phải', 'Phòng chống tệ nạn xã hội', 'Quyền và nghĩa vụ công dân']
      }
    }
  ];

  // ==========================================================================
  // KHO TRI THỨC 50+ BÀI HỌC CỐT LÕI THCS (LỚP 6–9)
  // ==========================================================================

  const LESSONS = [
    // ======================== TOÁN HỌC ========================
    {
      id: 'toan-dau-hieu-chia-het',
      subject: 'toan',
      subjectName: 'Toán học • Lớp 6',
      grades: [6],
      keywords: ['dấu hiệu chia hết', 'chia hết cho 2', 'chia hết cho 3', 'chia hết cho 5', 'chia hết cho 9', 'chia het'],
      title: 'Dấu hiệu chia hết cho 2, 3, 5 và 9 (Toán 6)',
      quick: 'Em không cần đặt phép chia dài dòng — chỉ cần liếc mắt nhìn chữ số tận cùng (cho 2 và 5) hoặc cộng các chữ số lại (cho 3 và 9) là biết ngay số đó có chia hết hay không!',
      simpleAnalogy: 'Giống như nhìn biển số xe: muốn biết chia hết cho 2 hay 5 chỉ cần nhìn "đuôi xe" (số cuối); muốn biết chia hết cho 3 hay 9 thì cộng tất cả các số trên biển lại!',
      steps: [
        'Chia hết cho 2: Chữ số tận cùng là số chẵn (0, 2, 4, 6, 8).',
        'Chia hết cho 5: Chữ số tận cùng là 0 hoặc 5. (Nếu chia hết cho cả 2 và 5 → tận cùng bắt buộc là 0).',
        'Chia hết cho 3: Tổng tất cả các chữ số của nó chia hết cho 3.',
        'Chia hết cho 9: Tổng tất cả các chữ số của nó chia hết cho 9.'
      ],
      example: 'Xét số 2.340:\n• Tận cùng là 0 → Chia hết cho cả 2 và 5.\n• Tổng các chữ số = 2 + 3 + 4 + 0 = 9 (chia hết cho 3 và 9) → Số 2.340 chia hết cho cả 2, 3, 5 và 9!',
      mistake: 'Đừng nhầm: Mọi số chia hết cho 9 ĐỀU chia hết cho 3, nhưng số chia hết cho 3 CHƯA CHẮC chia hết cho 9 (ví dụ số 12 chia hết cho 3 nhưng không chia hết cho 9).',
      tip: 'Mẹo nhớ 2 nhóm: Nhóm "Nhìn đuôi" (2 và 5) — Nhóm "Cộng tổng" (3 và 9).',
      quiz: {
        q: 'Số nào dưới đây chia hết cho CẢ 2, 3, 5 và 9?',
        options: ['1.230', '2.520', '3.105', '4.110'],
        correct: 1,
        explain: '2.520 tận cùng là 0 (chia hết cho 2 và 5) và tổng chữ số = 2+5+2+0 = 9 (chia hết cho 3 và 9)!'
      }
    },
    {
      id: 'toan-so-nguyen',
      subject: 'toan',
      subjectName: 'Toán học • Lớp 6',
      grades: [6],
      keywords: ['số nguyên', 'số nguyên âm', 'cộng trừ số nguyên', 'nhân số âm', 'quy tắc dấu ngoặc', 'so am'],
      title: 'Quy tắc Cộng, Trừ, Nhân, Chia Số nguyên (Lớp 6)',
      quick: 'Hãy tưởng tượng số DƯƠNG (+) là tiền mình đang có, còn số ÂM (-) là tiền mình đang nợ — em sẽ cộng trừ số nguyên chuẩn xác 100% mà không bao giờ loạn dấu!',
      simpleAnalogy: 'Có 5 nghìn (+5) mà nợ 8 nghìn (-8) → Trả hết 5 nghìn vẫn còn nợ 3 nghìn (-3). Vậy 5 + (-8) = -3! Siêu dễ hình dung đúng không?',
      steps: [
        'Cộng 2 số CÙNG dấu: Cộng phần số tự nhiên rồi giữ nguyên dấu chung. Vd: (-4) + (-6) = -10.',
        'Cộng 2 số TRÁI dấu: Lấy số lớn trừ số bé rồi đặt dấu của số lớn hơn. Vd: (-9) + 4 = -(9 - 4) = -5.',
        'Phép trừ: Trừ đi một số = Cộng với số đối của nó: a - b = a + (-b). Đặc biệt: a - (-b) = a + b.',
        'Nhân / Chia: CÙNG dấu ra DƯƠNG (+); TRÁI dấu ra ÂM (-). Vd: (-3) × (-4) = +12; (-3) × 4 = -12.'
      ],
      example: '• (-7) + (-3) = -10 (nợ 7 thêm nợ 3 thành nợ 10)\n• (-12) + 5 = -7 (nợ 12 trả 5 còn nợ 7)\n• 6 - (-4) = 6 + 4 = 10\n• (-5) × (-2) = +10',
      mistake: 'Sai nhiều nhất: Nghĩ (-3) + (-2) = +5 (nhầm sang quy tắc nhân!). Nhớ kỹ: Cộng 2 số âm vẫn là số ÂM; chỉ khi NHÂN hoặc CHIA 2 số âm mới thành DƯƠNG!',
      tip: 'Thần chú nhân chia: "Cùng dấu thành Cộng (+), Trái dấu thành Trừ (-)". Khi bỏ ngoặc có dấu "-" đằng trước → ĐỔI DẤU tất cả số hạng bên trong!',
      quiz: {
        q: 'Kết quả của phép tính (-8) - (-5) + (-2) là:',
        options: ['-15', '-5', '-1', '+5'],
        correct: 1,
        explain: '(-8) - (-5) + (-2) = -8 + 5 - 2 = -3 - 2 = -5.'
      }
    },
    {
      id: 'toan-ucln-bcnn',
      subject: 'toan',
      subjectName: 'Toán học • Lớp 6',
      grades: [6],
      keywords: ['ưcln', 'ucln', 'bcnn', 'ước chung lớn nhất', 'bội chung nhỏ nhất', 'thừa số nguyên tố', 'số nguyên tố'],
      title: 'Cách tìm ƯCLN và BCNN (Toán 6)',
      quick: 'ƯCLN là số lớn nhất cùng chia hết các số đã cho (dùng khi chia đều đồ vật thành nhiều nhóm nhất). BCNN là số nhỏ nhất khác 0 chia hết cho tất cả các số đó (dùng khi quy đồng mẫu số hoặc tìm ngày gặp lại nhau).',
      simpleAnalogy: 'Ước giống như "miếng bánh cắt nhỏ ra" (nhỏ hơn hoặc bằng số gốc). Bội giống như "chồng nhiều cái bánh lên" (lớn hơn hoặc bằng số gốc).',
      steps: [
        'Bước 1: Phân tích mỗi số ra thừa số nguyên tố (2, 3, 5, 7, 11...).',
        'Bước 2 (Tìm ƯCLN): Chỉ chọn các thừa số nguyên tố CHUNG, mỗi thừa số lấy với số mũ NHỎ NHẤT rồi nhân lại.',
        'Bước 3 (Tìm BCNN): Chọn các thừa số nguyên tố CHUNG VÀ RIÊNG, mỗi thừa số lấy với số mũ LỚN NHẤT rồi nhân lại.'
      ],
      example: 'Tìm ƯCLN và BCNN của 24 và 36:\n• 24 = 2³ × 3\n• 36 = 2² × 3²\n→ ƯCLN(24, 36) = 2² × 3 = 12\n→ BCNN(24, 36) = 2³ × 3² = 8 × 9 = 72.',
      mistake: 'Học sinh rất dễ nhớ ngược: Thấy chữ "Lớn nhất" ở ƯCLN lại chọn mũ lớn nhất! Hãy nhớ ngược lại: ƯCLN lấy mũ BÉ, BCNN lấy mũ TO.',
      tip: 'Mẹo gửi bài trực tiếp: Em có thể gõ ngay "Tìm ƯCLN và BCNN của 18 và 45" để gia sư tự động phân tích và tính cho em!',
      quiz: {
        q: 'Cho 12 = 2² × 3 và 18 = 2 × 3². Vậy ƯCLN(12, 18) và BCNN(12, 18) lần lượt là:',
        options: ['6 và 36', '12 và 18', '3 và 72', '6 và 18'],
        correct: 0,
        explain: 'ƯCLN = 2¹ × 3¹ = 6; BCNN = 2² × 3² = 4 × 9 = 36.'
      }
    },
    {
      id: 'toan-luy-thua',
      subject: 'toan',
      subjectName: 'Toán học • Lớp 6–7',
      grades: [6, 7],
      keywords: ['lũy thừa', 'số mũ', 'cơ số', 'nhân hai lũy thừa', 'chia hai lũy thừa'],
      title: 'Lũy thừa với số mũ tự nhiên (Toán 6–7)',
      quick: 'Lũy thừa aⁿ chỉ đơn giản là cách viết gọn của phép nhân n thừa số a giống nhau: aⁿ = a × a × ... × a (n lần).',
      simpleAnalogy: 'Giống như phép nhân là viết gọn của phép cộng (3 + 3 + 3 + 3 = 3 × 4), thì lũy thừa là viết gọn của phép nhân (3 × 3 × 3 × 3 = 3⁴)!',
      steps: [
        'Nhân hai lũy thừa cùng cơ số (GIỮ nguyên cơ số, CỘNG số mũ): aᵐ · aⁿ = aᵐ⁺ⁿ.',
        'Chia hai lũy thừa cùng cơ số (GIỮ nguyên cơ số, TRỪ số mũ): aᵐ : aⁿ = aᵐ⁻ⁿ (a ≠ 0).',
        'Lũy thừa của lũy thừa (NHÂN số mũ): (aᵐ)ⁿ = aᵐ·ⁿ.',
        'Quy ước đặc biệt: a⁰ = 1 (với mọi a ≠ 0) và a¹ = a.'
      ],
      example: '• 2³ · 2⁴ = 2³⁺⁴ = 2⁷ = 128\n• 5⁶ : 5⁴ = 5⁶⁻⁴ = 5² = 25\n• 2026⁰ = 1.',
      mistake: 'Lỗi kinh điển số 1: Tính 2³ = 2 × 3 = 6 (SAI!). Phải là 2 × 2 × 2 = 8! Và nhớ 5⁰ = 1 chứ KHÔNG phải bằng 0 nhé!',
      tip: 'Câu thần chú: "Nhân thì CỘNG mũ, Chia thì TRỪ mũ, Mũ chồng mũ thì NHÂN mũ!"',
      quiz: {
        q: 'Giá trị của biểu thức 3⁵ : 3² + 2⁰ là:',
        options: ['10', '28', '27', '19'],
        correct: 1,
        explain: '3⁵ : 3² = 3³ = 27; 2⁰ = 1 → 27 + 1 = 28.'
      }
    },
    {
      id: 'toan-ti-le-thuc',
      subject: 'toan',
      subjectName: 'Toán học • Lớp 7',
      grades: [7],
      keywords: ['tỉ lệ thức', 'dãy tỉ số bằng nhau', 'ti le thuc', 'tỉ lệ thuận', 'tỉ lệ nghịch'],
      title: 'Tỉ lệ thức & Tính chất dãy tỉ số bằng nhau (Toán 7)',
      quick: 'Tỉ lệ thức là sự bằng nhau của hai tỉ số (phân số): a/b = c/d. Tính chất quyền năng nhất là "nhân chéo bằng nhau": a·d = b·c.',
      simpleAnalogy: 'Pha nước chanh: 1 thìa đường pha với 2 cốc nước sẽ có độ ngọt y hệt 3 thìa đường pha với 6 cốc nước (1/2 = 3/6). Đó chính là tỉ lệ thức!',
      steps: [
        'Tính chất nhân chéo: Nếu a/b = c/d thì a·d = b·c (giúp tìm x trong 1 nốt nhạc!).',
        'Tính chất dãy tỉ số bằng nhau: Nếu x/a = y/b thì x/a = y/b = (x + y)/(a + b) = (x - y)/(a - b).',
        'Phân biệt Tỉ lệ thuận vs Tỉ lệ nghịch: Tỉ lệ thuận thì y = k·x (x tăng thì y tăng theo); Tỉ lệ nghịch thì x·y = a (x tăng thì y giảm đi).'
      ],
      example: 'Tìm x, y biết x/2 = y/3 và x + y = 20:\n→ Áp dụng dãy tỉ số bằng nhau: x/2 = y/3 = (x + y)/(2 + 3) = 20/5 = 4.\n→ Suy ra x = 4 × 2 = 8 ; y = 4 × 3 = 12.',
      mistake: 'Khi áp dụng dãy tỉ số bằng nhau, tử số cộng thì mẫu số PHẢI cộng, tử số trừ thì mẫu số PHẢI trừ theo đúng thứ tự tương ứng!',
      tip: 'Gặp dạng "biết x/a = y/b và x + y = S" → Đặt luôn bằng (x + y)/(a + b), ra 1 con số k rồi nhân lên là xong!',
      quiz: {
        q: 'Tìm x, y biết x/3 = y/5 và x + y = 24:',
        options: ['x = 6, y = 18', 'x = 9, y = 15', 'x = 8, y = 16', 'x = 10, y = 14'],
        correct: 1,
        explain: 'x/3 = y/5 = (x+y)/(3+5) = 24/8 = 3 → x = 3×3 = 9, y = 3×5 = 15.'
      }
    },
    {
      id: 'toan-tam-giac-bang-nhau',
      subject: 'toan',
      subjectName: 'Toán học • Lớp 7',
      grades: [7],
      keywords: ['tam giác bằng nhau', 'c.c.c', 'c.g.c', 'g.c.g', 'tổng 3 góc', 'tam giac bang nhau'],
      title: '3 Trường hợp bằng nhau của Tam giác (Toán 7)',
      quick: 'Hai tam giác bằng nhau là hai tam giác có thể đặt chồng khít lên nhau (3 cạnh tương ứng bằng nhau và 3 góc tương ứng bằng nhau). Ta chỉ cần kiểm tra 3 yếu tố theo 1 trong 3 trường hợp chuẩn là đủ chứng minh!',
      simpleAnalogy: 'Giống như 2 chiếc bánh cắt từ cùng một khuôn: chỉ cần kiểm tra đủ 3 kích thước khớp nhau là chắc chắn 2 chiếc giống hệt nhau 100%.',
      steps: [
        '1. Cạnh – Cạnh – Cạnh (c.c.c): 3 cạnh của tam giác này bằng 3 cạnh của tam giác kia.',
        '2. Cạnh – Góc – Cạnh (c.g.c): 2 cạnh và GÓC XEN GIỮA của tam giác này bằng 2 cạnh và góc xen giữa của tam giác kia.',
        '3. Góc – Cạnh – Góc (g.c.g): 1 cạnh và 2 GÓC KỀ cạnh đó bằng nhau.',
        'Lưu ý Tổng 3 góc trong mọi tam giác luôn bằng 180° (Â + B̂ + Ĉ = 180°).'
      ],
      example: 'Tam giác ABC có Â = 50°, B̂ = 60° → Ĉ = 180° - (50° + 60°) = 70°.',
      mistake: 'Bẫy cực lớn: KHÔNG CÓ trường hợp "cạnh - cạnh - góc" (góc không xen giữa) hay "góc - góc - góc"! Trong c.g.c, góc BẮT BUỘC phải kẹp ở giữa hai cạnh đó.',
      tip: 'Khi viết ΔABC = ΔMNP, phải viết đúng thứ tự các đỉnh tương ứng (đỉnh A ứng với M, B ứng với N, C ứng với P) để suy ra ngay cạnh/góc tương ứng không bao giờ nhầm!',
      quiz: {
        q: 'Trường hợp nào sau đây KHÔNG đủ để kết luận hai tam giác thường bằng nhau?',
        options: ['cạnh - cạnh - cạnh (c.c.c)', 'cạnh - góc xen giữa - cạnh (c.g.c)', 'góc - góc - góc (g.g.g)', 'góc - cạnh xen giữa - góc (g.c.g)'],
        correct: 2,
        explain: 'Ba góc bằng nhau chỉ giúp hai tam giác ĐỒNG DẠNG (cùng hình dạng nhưng kích thước có thể to nhỏ khác nhau), chưa chắc bằng nhau!'
      }
    },
    {
      id: 'toan-hang-dang-thuc',
      subject: 'toan',
      subjectName: 'Toán học • Lớp 8',
      grades: [8, 9],
      keywords: ['hằng đẳng thức', '7 hằng đẳng thức', 'bình phương của một tổng', 'hiệu hai bình phương', 'hang dang thuc'],
      title: '7 Hằng đẳng thức đáng nhớ (Toán 8)',
      quick: '7 Hằng đẳng thức giống như 7 "chiêu thức rút gọn" giúp em khai triển, tính nhẩm nhanh và phân tích đa thức thành nhân tử siêu tốc suốt từ lớp 8 lên lớp 12.',
      simpleAnalogy: 'Thay vì đi đường vòng nhân từng hạng tử mất 4 dòng, hằng đẳng thức là "đường cao tốc" đưa em tới kết quả chỉ trong 1 dòng!',
      steps: [
        '1. (A + B)² = A² + 2AB + B²  (Bình phương của một tổng)',
        '2. (A - B)² = A² - 2AB + B²  (Bình phương của một hiệu)',
        '3. A² - B² = (A - B)(A + B)  (Hiệu hai bình phương — ra thi nhiều nhất!)',
        '4. (A + B)³ = A³ + 3A²B + 3AB² + B³',
        '5. (A - B)³ = A³ - 3A²B + 3AB² - B³',
        '6. A³ + B³ = (A + B)(A² - AB + B²)',
        '7. A³ - B³ = (A - B)(A² + AB + B²)'
      ],
      example: 'Tính nhanh không cần máy tính:\n• 99² = (100 - 1)² = 100² - 2·100·1 + 1² = 10.000 - 200 + 1 = 9.801.\n• 53² - 47² = (53 - 47)(53 + 47) = 6 × 100 = 600.',
      mistake: 'Lỗi 90% học sinh hay mắc: Viết (x + 3)² = x² + 9 (QUÊN mất số 2AB = 6x ở giữa!). Phải là x² + 6x + 9 nhé!',
      tip: 'Ở hằng đẳng thức 6 và 7, ngoặc đầu CÙNG dấu với đề bài, ngoặc sau chỉ có AB (KHÔNG có số 2) và dấu TRÁI với ngoặc đầu!',
      quiz: {
        q: 'Khai triển đúng của (2x - 3)² là:',
        options: ['4x² - 9', '2x² - 12x + 9', '4x² - 12x + 9', '4x² - 6x + 9'],
        correct: 2,
        explain: '(2x - 3)² = (2x)² - 2·(2x)·3 + 3² = 4x² - 12x + 9.'
      }
    },
    {
      id: 'toan-phan-tich-da-thuc',
      subject: 'toan',
      subjectName: 'Toán học • Lớp 8',
      grades: [8, 9],
      keywords: ['phân tích đa thức thành nhân tử', 'đặt nhân tử chung', 'nhóm hạng tử', 'da thuc thanh nhan tu'],
      title: 'Phân tích đa thức thành nhân tử (Toán 8)',
      quick: 'Phân tích đa thức thành nhân tử là biến một tổng/hiệu (cộng trừ rời rạc) thành một TÍCH các đa thức nhân với nhau.',
      simpleAnalogy: 'Giống như xếp gọn 3 túi táo 3x + 3y thành 3·(x + y) — gom phần giống nhau ra ngoài ngoặc!',
      steps: [
        'Ưu tiên 1 — Đặt nhân tử chung: Luôn nhìn xem tất cả các hạng tử có chung số hoặc biến nào không (vd: 6x² + 9x = 3x(2x + 3)).',
        'Ưu tiên 2 — Dùng Hằng đẳng thức: Kiểm tra xem có dạng A² - B², A² ± 2AB + B² hay không.',
        'Ưu tiên 3 — Nhóm hạng tử: Ghép 2 nhóm lại để xuất hiện nhân tử chung mới.',
        'Ưu tiên 4 — Tách hạng tử (với tam thức bậc 2 ax² + bx + c): Tách bx thành 2 số có tổng bằng b và tích bằng a·c.'
      ],
      example: 'Phân tích: x² - 5x + 6\n• Tách -5x = -2x - 3x (vì (-2) + (-3) = -5 và (-2)·(-3) = 6)\n• = (x² - 2x) - (3x - 6) = x(x - 2) - 3(x - 2) = (x - 2)(x - 3).',
      mistake: 'Đặt nhân tử chung chưa triệt để (vd: phân tích x² - 4 = x² - 2² nhưng quên tách tiếp thành (x - 2)(x + 2)), hoặc quên kiểm tra dấu khi đưa vào ngoặc có dấu trừ!',
      tip: 'Thứ tự vàng 3 bước thử: "Chung trước → Hằng đẳng thức sau → Nhóm / Tách cuối cùng!"',
      quiz: {
        q: 'Phân tích đa thức 2x² - 8 thành nhân tử tối giản ta được:',
        options: ['2(x² - 4)', '2(x - 2)²', '2(x - 2)(x + 2)', '(2x - 4)(x + 2)'],
        correct: 2,
        explain: 'Bước 1 đặt nhân tử chung 2: 2(x² - 4). Bước 2 dùng hằng đẳng thức hiệu 2 bình phương: 2(x - 2)(x + 2).'
      }
    },
    {
      id: 'toan-pytago',
      subject: 'toan',
      subjectName: 'Toán học • Lớp 8',
      grades: [8, 9],
      keywords: ['pytago', 'pythagore', 'cạnh huyền', 'tam giác vuông', 'định lý pytago', 'định lí pytago'],
      title: 'Định lý Pytago (Hình học THCS)',
      quick: 'Trong mọi tam giác vuông, bình phương cạnh dài nhất (cạnh huyền) luôn bằng tổng bình phương hai cạnh góc vuông còn lại: c² = a² + b².',
      simpleAnalogy: 'Nếu em dựng 3 hình vuông bám vào 3 cạnh của một tam giác vuông, thì diện tích hình vuông lớn nhất (trên cạnh huyền) bằng đúng tổng diện tích 2 hình vuông nhỏ cộng lại!',
      steps: [
        'Bước 1: Xác định đúng cạnh huyền c (cạnh đối diện góc vuông 90°, luôn là cạnh dài nhất).',
        'Bước 2: Nếu tìm cạnh huyền → c = √(a² + b²).',
        'Bước 3: Nếu tìm cạnh góc vuông → a = √(c² - b²).',
        'Định lý Pytago đảo: Nếu 1 tam giác có c² = a² + b² thì tam giác đó là tam giác vuông!'
      ],
      example: 'Tam giác vuông có hai cạnh góc vuông a = 6 cm, b = 8 cm.\n→ c² = 6² + 8² = 36 + 64 = 100 → c = √100 = 10 cm.',
      mistake: 'Tìm cạnh góc vuông lại bấm dấu CỘNG thay vì dấu TRỪ, hoặc tính ra c² = 25 rồi quên lấy căn bậc hai để ra c = 5!',
      tip: 'Thuộc nằm lòng 4 bộ ba Pytago siêu đẹp hay ra thi: (3–4–5), (6–8–10), (5–12–13), (8–15–17).',
      quiz: {
        q: 'Một tam giác vuông có cạnh huyền bằng 13 cm và một cạnh góc vuông bằng 5 cm. Cạnh góc vuông còn lại dài:',
        options: ['8 cm', '10 cm', '12 cm', '14 cm'],
        correct: 2,
        explain: 'a² = 13² - 5² = 169 - 25 = 144 ⇒ a = √144 = 12 cm.'
      }
    },
    {
      id: 'toan-thales-dong-dang',
      subject: 'toan',
      subjectName: 'Toán học • Lớp 8',
      grades: [8, 9],
      keywords: ['thales', 'ta lét', 'talét', 'tam giác đồng dạng', 'đồng dạng', 'ti le doan thang'],
      title: 'Định lý Thalès & Tam giác đồng dạng (Toán 8)',
      quick: 'Một đường thẳng song song với một cạnh của tam giác và cắt hai cạnh còn lại sẽ tạo ra các đoạn thẳng tỉ lệ và một tam giác nhỏ ĐỒNG DẠNG (cùng hình dạng, chỉ thu nhỏ lại) với tam giác lớn.',
      simpleAnalogy: 'Hai tam giác đồng dạng giống như một bức ảnh gốc và bức ảnh được zoom nhỏ lại 50%: các góc giữ nguyên y hệt, còn tất cả các cạnh đều co lại cùng một tỉ lệ k!',
      steps: [
        'Định lý Thalès: Trong ΔABC, nếu MN // BC (M ∈ AB, N ∈ AC) thì AM/AB = AN/AC = MN/BC.',
        '3 trường hợp đồng dạng của 2 tam giác: (c.c.c) 3 cạnh tỉ lệ; (c.g.c) 2 cạnh tỉ lệ và góc xen giữa bằng nhau; (g.g) chỉ cần 2 GÓC bằng nhau (dùng nhiều nhất!).',
        'Tỉ số diện tích của 2 tam giác đồng dạng bằng BÌNH PHƯƠNG tỉ số đồng dạng (k²).'
      ],
      example: 'ΔABC có MN // BC với AM = 2 cm, AB = 6 cm, BC = 9 cm.\n→ Theo hệ quả Thalès: MN/BC = AM/AB = 2/6 = 1/3 → MN = 9 × 1/3 = 3 cm.',
      mistake: 'Khi viết tỉ số đồng dạng, lấy sai đỉnh tương ứng hoặc quên bình phương k khi tính tỉ số diện tích (S₁/S₂ = k², không phải k)!',
      tip: 'Gặp đề chứng minh đồng dạng, 80% các bài chỉ cần tìm 2 cặp góc bằng nhau (góc chung, so le trong, đồng vị, góc vuông 90°) để dùng trường hợp (g.g)!',
      quiz: {
        q: 'Hai tam giác đồng dạng theo tỉ số k = 3. Khi đó tỉ số diện tích của chúng là:',
        options: ['3', '6', '9', '1/3'],
        correct: 2,
        explain: 'Tỉ số diện tích bằng bình phương tỉ số đồng dạng: k² = 3² = 9.'
      }
    },
    {
      id: 'toan-can-bac-hai',
      subject: 'toan',
      subjectName: 'Toán học • Lớp 9',
      grades: [9],
      keywords: ['căn bậc hai', 'can bac hai', 'hằng đẳng thức căn', 'điều kiện xác định căn', 'trục căn thức'],
      title: 'Căn bậc hai & Hằng đẳng thức √(A²) = |A| (Toán 9)',
      quick: 'Căn bậc hai số học của số không âm a là số không âm x sao cho x² = a (ký hiệu √a). Căn chỉ có nghĩa khi biểu thức bên trong ≥ 0.',
      simpleAnalogy: 'Bình phương là "đóng gói" (5 → 25), còn lấy căn bậc hai là "mở gói" ngược lại (25 → 5), nhưng kết quả của dấu √ luôn phải là số KHÔNG ÂM!',
      steps: [
        'Điều kiện xác định: √A có nghĩa ⇔ A ≥ 0.',
        'Hằng đẳng thức quan trọng nhất: √(A²) = |A| (bằng A nếu A ≥ 0; bằng -A nếu A < 0).',
        'Phép nhân & chia căn: √(A·B) = √A · √B  và  √(A/B) = √A / √B (với A ≥ 0, B > 0).',
        'Trục căn thức ở mẫu: Nhân cả tử và mẫu với √B hoặc biểu thức liên hợp (√A ∓ √B).'
      ],
      example: 'Rút gọn √((2 - √5)²):\n• = |2 - √5|.\n• Vì 2 = √4 < √5 nên (2 - √5) < 0 → Phải đổi dấu: |2 - √5| = √5 - 2.',
      mistake: 'Lỗi kinh điển thi vào 10: Viết √(A²) = A (bỏ qua dấu giá trị tuyệt đối |A|) làm sai dấu khi A âm, hoặc viết √(a + b) = √a + √b (SAI HOÀN TOÀN!).',
      tip: 'Cứ thấy √(biểu_thức²) là đặt ngay dấu | | trước rồi mới xét âm dương để phá dấu tuyệt đối!',
      quiz: {
        q: 'Giá trị của √((-4)²) + √9 bằng bao nhiêu?',
        options: ['-1', '7', '-7', '1'],
        correct: 1,
        explain: '√((-4)²) = |-4| = 4 và √9 = 3 → 4 + 3 = 7.'
      }
    },
    {
      id: 'toan-luong-giac',
      subject: 'toan',
      subjectName: 'Toán học • Lớp 9',
      grades: [9],
      keywords: ['lượng giác', 'sin', 'cos', 'tan', 'cot', 'tỉ số lượng giác', 'goc nhon'],
      title: 'Tỉ số lượng giác của góc nhọn (Sin – Cos – Tan – Cot)',
      quick: 'Trong một tam giác vuông, chỉ cần biết 1 góc nhọn và 1 cạnh, em có thể tính ra tất cả các cạnh còn lại nhờ 4 tỉ số lượng giác Sin, Cos, Tan, Cot.',
      simpleAnalogy: 'Đứng tại góc nhọn α nhìn sang phía trước là cạnh ĐỐI, ngay sát chân mình là cạnh KỀ, còn cạnh dài nhất đối diện góc 90° luôn là cạnh HUYỀN.',
      steps: [
        'sin α = Đối / Huyền',
        'cos α = Kề / Huyền',
        'tan α = Đối / Kề = sin α / cos α',
        'cot α = Kề / Đối = 1 / tan α',
        'Hệ thức đẹp: sin²α + cos²α = 1; nếu α + β = 90° (phụ nhau) thì sin α = cos β và tan α = cot β.'
      ],
      example: 'Tam giác vuông có cạnh đối = 3, cạnh kề = 4, cạnh huyền = 5:\n• sin α = 3/5 = 0,6 ; cos α = 4/5 = 0,8 ; tan α = 3/4 = 0,75.',
      mistake: 'Nhầm lẫn giữa cạnh ĐỐI và cạnh KỀ khi đổi sang xét góc nhọn kia của tam giác vuông!',
      tip: 'Bài thơ bất tử học thuộc trong 5 giây:\n"Sin đi học (Đối/Huyền)\nCos không hư (Kề/Huyền)\nTan đoàn kết (Đối/Kề)\nCot kết đoàn (Kề/Đối)"',
      quiz: {
        q: 'Trong tam giác vuông, tỉ số giữa cạnh KỀ và cạnh HUYỀN là:',
        options: ['sin α', 'cos α', 'tan α', 'cot α'],
        correct: 1,
        explain: 'Cos không hư = Kề / Huyền!'
      }
    },
    {
      id: 'toan-phuong-trinh-bac-2-viet',
      subject: 'toan',
      subjectName: 'Toán học • Lớp 9',
      grades: [9],
      keywords: ['phương trình bậc hai', 'phương trình bậc 2', 'delta', 'vi ét', 'vi-ét', 'viet', 'định lý vi ét'],
      title: 'Phương trình bậc hai & Hệ thức Vi-ét (Toán 9 — Ôn thi vào 10)',
      quick: 'Phương trình bậc hai ax² + bx + c = 0 (a ≠ 0) được giải chuẩn 100% bằng biệt thức Delta (Δ = b² - 4ac). Hệ thức Vi-ét cho biết ngay tổng và tích 2 nghiệm mà không cần giải nghiệm!',
      simpleAnalogy: 'Delta (Δ) giống như "đèn giao thông": Δ > 0 (đèn xanh: 2 nghiệm), Δ = 0 (đèn vàng: 1 nghiệm kép), Δ < 0 (đèn đỏ: vô nghiệm).',
      steps: [
        'Bước 1: Xác định đúng hệ số a, b, c và tính Δ = b² - 4ac.',
        'Bước 2: Nếu Δ > 0 → 2 nghiệm x₁,₂ = (-b ± √Δ) / (2a). Nếu Δ = 0 → nghiệm kép x = -b/(2a). Nếu Δ < 0 → vô nghiệm.',
        'Bước 3 (Hệ thức Vi-ét khi Δ ≥ 0): S = x₁ + x₂ = -b/a  và  P = x₁·x₂ = c/a.',
        'Mẹo biến đổi đối xứng thi vào 10: x₁² + x₂² = (x₁ + x₂)² - 2x₁x₂ = S² - 2P.'
      ],
      example: 'Với x² - 5x + 6 = 0 (a=1, b=-5, c=6):\n• Δ = (-5)² - 4·1·6 = 25 - 24 = 1 > 0.\n• x₁ = (5 + 1)/2 = 3 ; x₂ = (5 - 1)/2 = 2.\n• Theo Vi-ét: x₁ + x₂ = 5 (= -b/a), x₁·x₂ = 6 (= c/a).',
      mistake: 'Khi làm bài tham số m dùng Vi-ét, rất hay QUÊN đặt điều kiện Δ ≥ 0 (để phương trình có nghiệm) trước khi tính x₁ + x₂ và x₁·x₂!',
      tip: 'Em gõ bất kỳ phương trình bậc 2 nào (vd: "Giải 2x^2 - 7x + 3 = 0") vào khung chat, gia sư sẽ tính Delta và giải từng bước chính xác cho em ngay!',
      quiz: {
        q: 'Không giải phương trình, tổng (x₁ + x₂) và tích (x₁·x₂) hai nghiệm của x² - 7x + 10 = 0 là:',
        options: ['Tổng = -7, Tích = 10', 'Tổng = 7, Tích = 10', 'Tổng = 7, Tích = -10', 'Tổng = 10, Tích = 7'],
        correct: 1,
        explain: 'Theo Vi-ét: x₁ + x₂ = -b/a = -(-7)/1 = 7; x₁·x₂ = c/a = 10/1 = 10.'
      }
    },

    // ======================== NGỮ VĂN ========================
    {
      id: 'van-tu-don-tu-phuc',
      subject: 'van',
      subjectName: 'Ngữ văn • Lớp 6',
      grades: [6, 7],
      keywords: ['từ đơn', 'từ phức', 'từ ghép', 'từ láy', 'tu lay', 'tu ghep'],
      title: 'Phân biệt Từ đơn, Từ ghép và Từ láy (Ngữ văn 6)',
      quick: 'Từ đơn chỉ có 1 tiếng (nhà, học). Từ phức có từ 2 tiếng trở lên, chia làm Từ ghép (ghép theo NGHĨA) và Từ láy (lặp lại ÂM/VẦN tạo nhạc điệu).',
      simpleAnalogy: 'Từ ghép giống như 2 mảnh lego mỗi mảnh đều mang nghĩa riêng ghép lại ("quần + áo = quần áo"); còn từ láy giống như tiếng vang lặp lại âm thanh cho sinh động ("long lanh", "rì rào")!',
      steps: [
        'Từ đơn: Gồm 1 tiếng có nghĩa (sách, bút, chạy, đẹp).',
        'Từ ghép: Tạo từ 2 tiếng trở lên có quan hệ về NGHĨA (vd: xe đạp, học sinh, bàn ghế, hoa hồng).',
        'Từ láy: Các tiếng lặp lại âm đầu, vần hoặc cả tiếng (vd: lung linh, lấp lánh, xanh xao, đo đỏ) — thường chỉ có 1 tiếng có nghĩa hoặc cả 2 tiếng đứng riêng đều vô nghĩa.'
      ],
      example: 'Phân biệt cực chuẩn:\n• "tươi tốt", "đi đứng", "máu mủ" → TỪ GHÉP (dù lặp âm đầu t/đ/m nhưng CẢ HAI tiếng đều có nghĩa riêng!).\n• "tươi tắn", "nhỏ nhắn", "xinh xắn" → TỪ LÁY (tiếng "tắn", "nhắn", "xắn" đứng một mình không mang nghĩa đó).',
      mistake: 'Bẫy đề thi hay lừa nhất: Thấy 2 tiếng giống âm đầu như "tươi tốt", "chùa chiền", "học hành" liền chọn Từ láy — SAI! Nếu cả 2 tiếng đều có nghĩa rõ ràng thì đó là Từ ghép!',
      tip: 'Mẹo kiểm tra 3 giây: Tách đôi 2 tiếng ra. Nếu cả 2 tiếng đều giải thích được nghĩa → Từ ghép; nếu có tiếng không đứng riêng được mà nghe vần/lặp âm → Từ láy!',
      quiz: {
        q: 'Từ nào sau đây là TỪ LÁY?',
        options: ['Tươi tốt', 'Bàn ghế', 'Lung linh', 'Máu mủ'],
        correct: 2,
        explain: '"Lung linh" là từ láy âm đầu l, cả 2 tiếng đứng riêng đều không có nghĩa chỉ ánh sáng; còn "tươi tốt", "máu mủ", "bàn ghế" là từ ghép.'
      }
    },
    {
      id: 'van-bien-phap-tu-tu',
      subject: 'van',
      subjectName: 'Ngữ văn • Lớp 6–9',
      grades: [6, 7, 8, 9],
      keywords: ['ẩn dụ', 'hoán dụ', 'biện pháp tu từ', 'so sánh', 'nhân hóa', 'điệp ngữ', 'an du', 'hoan du', 'tu tu'],
      title: 'Phân biệt nhanh các Biện pháp tu từ (Đặc biệt: Ẩn dụ & Hoán dụ)',
      quick: 'Biện pháp tu từ là "gia vị nghệ thuật" giúp câu văn, câu thơ giàu hình ảnh và cảm xúc. Khó phân biệt nhất ở THCS là Ẩn dụ (dựa vào nét GIỐNG NHAU) và Hoán dụ (dựa vào quan hệ GẦN GŨI/ĐI LIỀN).',
      simpleAnalogy: 'Gọi Bác Hồ là "Người cha" → Ẩn dụ (vì tình thương GIỐNG như người cha). Gọi bộ đội là "Áo xanh" → Hoán dụ (vì chiếc áo mặc ĐI LIỀN trên người bộ đội, không phải vì người giống cái áo!).',
      steps: [
        'So sánh: Có từ so sánh (như, tựa, là, giống...). Vd: "Trẻ em như búp trên cành".',
        'Nhân hóa: Gọi/tả vật bằng từ ngữ của con người (biết cười, buồn, thì thầm). Vd: "Ông mặt trời thức dậy".',
        'Ẩn dụ (Tương đồng — GIỐNG NHAU về đặc điểm/phẩm chất): Vd: "Thuyền về có nhớ bến chăng?" (Thuyền = người đi xa, Bến = người ở lại).',
        'Hoán dụ (Tương cận — GẦN GŨI: bộ phận chỉ toàn thể, trang phục chỉ người, vật chứa chỉ vật bị chứa): Vd: "Bàn tay ta làm nên tất cả", "Cả lớp im lặng".',
        'Điệp ngữ: Lặp lại từ/cụm từ để nhấn mạnh cảm xúc và tạo nhịp điệu.'
      ],
      example: 'So sánh trực tiếp:\n• "Mặt trời của bắp thì nằm trên đồi / Mặt trời của mẹ, em nằm trên lưng" → "Mặt trời của mẹ" là ẨN DỤ (em bé mang lại ánh sáng, niềm vui giống mặt trời).\n• "Áo chàm đưa buổi phân ly" → "Áo chàm" là HOÁN DỤ (trang phục quen thuộc chỉ đồng bào Việt Bắc).',
      mistake: 'Khi làm bài đọc hiểu, nhiều bạn chỉ gọi đúng tên biện pháp tu từ mà QUÊN nêu tác dụng (làm hình ảnh sinh động hơn + thể hiện tình cảm gì của tác giả) nên mất nửa số điểm!',
      tip: 'Mẹo 3 giây: Ẩn dụ = GIỐNG NHAU (So sánh ngầm); Hoán dụ = GẦN NHAU / ĐI LIỀN NHAU (Bộ phận — Trang phục — Vật chứa).',
      quiz: {
        q: 'Câu "Cả sân trường vỗ tay reo hò nồng nhiệt" sử dụng biện pháp tu từ nào?',
        options: ['So sánh', 'Ẩn dụ', 'Hoán dụ', 'Nói giảm nói tránh'],
        correct: 2,
        explain: '"Cả sân trường" (vật chứa đựng) được dùng để chỉ toàn thể học sinh đang đứng trong sân trường → Đây là HOÁN DỤ!'
      }
    },
    {
      id: 'van-thanh-phan-cau',
      subject: 'van',
      subjectName: 'Ngữ văn • Lớp 6–8',
      grades: [6, 7, 8],
      keywords: ['thành phần câu', 'chủ ngữ', 'vị ngữ', 'trạng ngữ', 'thanh phan cau'],
      title: 'Các thành phần câu: Chủ ngữ, Vị ngữ và Trạng ngữ',
      quick: 'Một câu tiếng Việt hoàn chỉnh có 2 thành phần chính không thể thiếu (Chủ ngữ + Vị ngữ) và thành phần phụ giúp câu rõ bối cảnh hơn (Trạng ngữ).',
      simpleAnalogy: 'Câu văn giống như một bộ phim: Trạng ngữ là "bối cảnh" (lúc nào? ở đâu?), Chủ ngữ là "nhân vật chính" (ai? cái gì?), Vị ngữ là "hành động/trạng thái" (làm gì? thế nào?).',
      steps: [
        'Trạng ngữ (thành phần phụ, thường đứng đầu câu cách bởi dấu phẩy): Trả lời câu hỏi Khi nào? Ở đâu? Vì sao? Bằng cách nào?',
        'Chủ ngữ (thành phần chính): Trả lời câu hỏi Ai? Con gì? Cái gì?',
        'Vị ngữ (thành phần chính): Trả lời câu hỏi Làm gì? Như thế nào? Là gì?'
      ],
      example: 'Phân tích câu: "Mùa xuân, / những chồi non / khẽ vươn mình đón nắng."\n• Trạng ngữ: Mùa xuân (chỉ thời gian)\n• Chủ ngữ: những chồi non (Cái gì?)\n• Vị ngữ: khẽ vươn mình đón nắng (Làm gì?).',
      mistake: 'Nhầm trạng ngữ dài đứng đầu câu thành chủ ngữ! Hãy nhớ: Trạng ngữ thường có giới từ (Trong, Trên, Khi, Vì, Nhờ...) và tách biệt bằng dấu phẩy.',
      tip: 'Cách tìm cực nhanh: Che phần trước dấu phẩy đi (nếu là thời gian/nơi chốn → Trạng ngữ). Phần còn lại đặt câu hỏi "Ai/Cái gì?" → Chủ ngữ; phần sau là Vị ngữ!',
      quiz: {
        q: 'Trong câu "Trên cành cao, đàn chim sâu hót líu lo", cụm từ "Trên cành cao" là thành phần gì?',
        options: ['Chủ ngữ', 'Vị ngữ', 'Trạng ngữ chỉ nơi chốn', 'Bổ ngữ'],
        correct: 2,
        explain: '"Trên cành cao" trả lời câu hỏi "Ở đâu?" và đứng trước dấu phẩy → Trạng ngữ chỉ nơi chốn.'
      }
    },
    {
      id: 'van-nghi-luan-xa-hoi',
      subject: 'van',
      subjectName: 'Ngữ văn • Lớp 8–9',
      grades: [8, 9],
      keywords: ['nghị luận xã hội', 'nghị luận', 'dàn ý nghị luận', 'viết đoạn văn nghị luận', 'nghi luan'],
      title: 'Công thức 5 bước viết bài / đoạn văn Nghị luận xã hội điểm cao',
      quick: 'Văn nghị luận xã hội là trình bày quan điểm của em về một vấn đề đời sống (tự học, lòng biết ơn, tình bạn, bảo vệ môi trường...) bằng lý lẽ sắc bén và dẫn chứng có thật.',
      simpleAnalogy: 'Viết nghị luận giống như làm luật sư thuyết phục ban giám khảo: phải giải thích rõ khái niệm, đưa ra lý do thuyết phục, có nhân chứng/bằng chứng thật, và rút ra bài học!',
      steps: [
        '1. Mở bài / Câu chủ đề (2–3 câu): Dẫn dắt ngắn gọn → Nêu thẳng vấn đề cần bàn luận.',
        '2. Giải thích (Là gì?): Giải thích ngắn gọn, dễ hiểu từ khóa chính của đề bài.',
        '3. Bàn luận & Ý nghĩa (Tại sao quan trọng? Biểu hiện ra sao?): Nêu 2–3 lợi ích đối với cá nhân và xã hội.',
        '4. Dẫn chứng thực tế (Bằng chứng?): Đưa 1–2 tấm gương cụ thể, ngắn gọn, chính xác (vd: thầy Nguyễn Ngọc Ký, Nick Vujicic, các học sinh vượt khó...).',
        '5. Phản đề & Bài học bản thân (Ngược lại thì sao? Mình làm gì?): Phê phán nhẹ nhàng biểu hiện trái ngược và nêu hành động cụ thể của học sinh.'
      ],
      example: 'Đề: Vai trò của tinh thần tự học.\n• Giải thích: Tự học là chủ động tìm tòi, rèn luyện mà không cần người khác ép buộc.\n• Ý nghĩa: Giúp hiểu sâu bản chất, rèn tính tự lập và tiến bộ bền vững.\n• Dẫn chứng: Trạng nguyên Nguyễn Hiền nhà nghèo tự học từ lá chuối; hay Bác Hồ tự học nhiều ngoại ngữ trên tàu.',
      mistake: 'Sa đà kể lể dài dòng dẫn chứng như viết văn kể chuyện, hoặc quên mất phần Phản đề (mặt trái) và Liên hệ bản thân!',
      tip: 'Công thức 5 chữ vàng thuộc lòng đi thi: "LÀ GÌ → TẠI SAO → BẰNG CHỨNG → PHẢN ĐỀ → BÀI HỌC".',
      quiz: {
        q: 'Yếu tố nào giúp bài văn nghị luận xã hội tăng tính thuyết phục rõ rệt nhất?',
        options: ['Dùng thật nhiều từ ngữ hoa mỹ dài dòng', 'Kết hợp lý lẽ chặt chẽ với dẫn chứng thực tế tiêu biểu', 'Chỉ kể một câu chuyện dài từ đầu đến cuối', 'Viết mở bài thật dài chiếm nửa trang giấy'],
        correct: 1,
        explain: 'Linh hồn của văn nghị luận là lý lẽ rõ ràng đi kèm dẫn chứng thực tế xác thực!'
      }
    },
    {
      id: 'van-phan-tich-tho',
      subject: 'van',
      subjectName: 'Ngữ văn • Lớp 7–9',
      grades: [7, 8, 9],
      keywords: ['phân tích thơ', 'phân tích một bài thơ', 'cảm nhận thơ', 'đoạn thơ', 'phan tich tho'],
      title: 'Cách phân tích một bài thơ / đoạn thơ dễ đạt điểm cao',
      quick: 'Phân tích thơ TUYỆT ĐỐI KHÔNG phải là "dịch thơ ra văn xuôi" (kể lại nội dung), mà là chỉ ra từ ngữ, hình ảnh, biện pháp tu từ nào ĐẮT GIÁ và nó gợi lên cảm xúc gì của nhà thơ.',
      simpleAnalogy: 'Giống như khen một món ăn ngon: đừng chỉ nói "món này ngon", hãy chỉ rõ "nhờ vị chua nhẹ của chanh hòa với mùi thơm lá chanh nên ăn rất thanh mát"!',
      steps: [
        'Bước 1 (Mở bài): Giới thiệu tác giả, tên bài thơ, thể thơ và cảm xúc bao trùm của đoạn thơ.',
        'Bước 2 (Soi tín hiệu nghệ thuật): Gạch chân từ láy, động từ mạnh, hình ảnh biểu tượng, biện pháp tu từ (ẩn dụ, nhân hóa, điệp ngữ, nhịp thơ).',
        'Bước 3 (Triển khai theo công thức "Trích thơ → Chỉ nghệ thuật → Bình nội dung/cảm xúc"): Đọc đến câu nào, chỉ ra nghệ thuật câu đó và giải thích nó thể hiện vẻ đẹp/tâm trạng gì.',
        'Bước 4 (Đánh giá & Kết bài): Khẳng định tài năng nghệ thuật của nhà thơ và dư âm bài thơ để lại trong lòng người đọc.'
      ],
      example: 'Khi phân tích câu "Mùa xuân người cầm súng / Lộc giắt đầy trên lưng" (Thanh Hải):\n• Tín hiệu nghệ thuật: Từ "lộc" vừa mang nghĩa tả thực (cành lá non ngụy trang), vừa mang nghĩa ẩn dụ (sức sống, niềm tin mùa xuân).\n• Nội dung: Cho thấy vẻ đẹp hào hùng mà lãng mạn của người chiến sĩ bảo vệ Tổ quốc.',
      mistake: 'Lỗi "diễn xuôi thơ" (chép lại câu thơ rồi viết lại ý y hệt mà không hề phân tích từ ngữ hay biện pháp tu từ nào)!',
      tip: 'Cứ áp dụng khung câu: "Qua hình ảnh / từ láy / biện pháp [X] trong câu thơ \'...\', tác giả đã khắc họa sinh động [Y], qua đó bộc lộ sâu sắc tình cảm [Z]."',
      quiz: {
        q: 'Điều nào cần TRÁNH NHẤT khi làm bài văn phân tích một đoạn thơ?',
        options: ['Trích dẫn chính xác các câu thơ cần phân tích', 'Chỉ ra tác dụng của từ láy, hình ảnh và biện pháp tu từ', 'Chỉ kể lại nội dung bài thơ bằng văn xuôi mà không bình nghệ thuật', 'Nêu được cảm xúc, thông điệp của nhà thơ'],
        correct: 2,
        explain: 'Diễn xuôi thơ mà không phân tích nghệ thuật (từ ngữ, hình ảnh, tu từ) là lỗi khiến bài văn bị điểm thấp nhất.'
      }
    },
    {
      id: 'van-ke-chuyen-tu-su',
      subject: 'van',
      subjectName: 'Ngữ văn • Lớp 6–7',
      grades: [6, 7],
      keywords: ['kể chuyện', 'tự sự', 'trải nghiệm', 'kể lại một trải nghiệm', 'van tu su', 'biểu cảm'],
      title: 'Cách viết bài văn Kể lại một trải nghiệm đáng nhớ (Ngữ văn 6–7)',
      quick: 'Bài văn kể trải nghiệm dùng ngôi kể thứ nhất (xưng "tôi" hoặc "em"), kể lại một câu chuyện có thật của bản thân theo trình tự thời gian kết hợp miêu tả chi tiết và bộc lộ cảm xúc chân thật.',
      simpleAnalogy: 'Hãy viết như đang kể cho người bạn thân nghe một kỷ niệm mình nhớ mãi — có mở đầu, có lúc hồi hộp nhất (cao trào), và có điều mình học được sau hôm đó!',
      steps: [
        'Mở bài: Giới thiệu khái quát trải nghiệm đó là gì, xảy ra khi nào, ở đâu và ấn tượng ban đầu.',
        'Thân bài: (1) Bối cảnh câu chuyện; (2) Diễn biến các sự việc theo trình tự hợp lý; (3) Đỉnh điểm cảm xúc (khoảnh khắc bất ngờ/xúc động nhất — tả thật kỹ nét mặt, lời nói, suy nghĩ lúc đó!).',
        'Kết bài: Nêu suy nghĩ, bài học trưởng thành và ý nghĩa của trải nghiệm đó đối với bản thân hiện tại.'
      ],
      example: 'Đề: Kể lại một lần mắc lỗi khiến em nhớ mãi.\n• Đừng chỉ viết "Hôm đó em làm vỡ cốc rồi xin lỗi mẹ".\n• Hãy thêm cảm xúc & chi tiết: "Tiếng choang vang lên khiến tim tôi thắt lại, hai bàn tay run run nhìn những mảnh sứ trắng nằm lăn lóc trên sàn..."',
      mistake: 'Kể quá nhanh, liệt kê sự việc như "bản báo cáo" (Sáng em đi... rồi em thấy... rồi em về) mà thiếu chi tiết miêu tả và suy nghĩ nội tâm.',
      tip: 'Bí quyết bài văn có hồn: Luôn đan xen 3 yếu tố "Sự việc + Hình ảnh/Âm thanh + Cảm xúc trong lòng mình".',
      quiz: {
        q: 'Bài văn kể lại một trải nghiệm của bản thân nên sử dụng ngôi kể nào?',
        options: ['Ngôi thứ nhất (xưng "tôi" hoặc "em")', 'Ngôi thứ ba (gọi tên nhân vật khách quan)', 'Không cần ngôi kể', 'Dùng ngôi thứ hai (xưng "bạn")'],
        correct: 0,
        explain: 'Ngôi thứ nhất (xưng "tôi/em") giúp người viết trực tiếp bộc lộ cảm xúc chân thật nhất về trải nghiệm của chính mình.'
      }
    },

    // ======================== TIẾNG ANH ========================
    {
      id: 'anh-hien-tai-don',
      subject: 'anh',
      subjectName: 'Tiếng Anh • Lớp 6–9',
      grades: [6, 7, 8, 9],
      keywords: ['hiện tại đơn', 'present simple', 'thì hiện tại đơn', 'do does', 'them s es'],
      title: 'Thì Hiện tại đơn (Present Simple)',
      quick: 'Dùng để nói về thói quen lặp đi lặp lại hằng ngày, sở thích, lịch trình cố định hoặc sự thật luôn đúng (như mặt trời mọc hướng Đông).',
      simpleAnalogy: 'Cứ việc gì diễn ra như "cơm bữa" (every day, always, usually) hoặc sự thật hiển nhiên 100% thì dùng Hiện tại đơn!',
      steps: [
        'Với động từ TO BE: I + am | He/She/It/Số ít + is | You/We/They/Số nhiều + are.',
        'Với động từ thường (+): I/You/We/They + V nguyên mẫu | He/She/It + V(s/es).',
        'Phủ định (-): S + don\'t / doesn\'t + V nguyên mẫu (BỎ s/es!).',
        'Nghi vấn (?): Do / Does + S + V nguyên mẫu?',
        'Dấu hiệu: always, usually, often, sometimes, rarely, never, every day/week.'
      ],
      example: '• (+) She watches TV every evening. (watch → watches vì chủ ngữ She)\n• (-) She doesn\'t watch TV in the morning. (đã có doesn\'t nên watch nguyên mẫu!)\n• (?) Does she watch TV every day?',
      mistake: 'Đã dùng "doesn\'t" hoặc "Does" rồi mà vẫn giữ đuôi s/es ở động từ (vd: "She doesn\'t goes" → SAI! Phải là "She doesn\'t go").',
      tip: 'Mẹo nhớ từ thêm "-es": "Ông Sáu Chạy Xe SH Zỏm" (từ kết thúc bằng o, s, ch, x, sh, z → thêm -es)!',
      quiz: {
        q: 'Chọn đáp án đúng: "My brother _____ football every Sunday afternoon."',
        options: ['play', 'plays', 'playing', 'is play'],
        correct: 1,
        explain: '"Every Sunday" là dấu hiệu Hiện tại đơn; chủ ngữ "My brother" (số ít = He) → động từ thêm s: plays.'
      }
    },
    {
      id: 'anh-hien-tai-tiep-dien',
      subject: 'anh',
      subjectName: 'Tiếng Anh • Lớp 6–7',
      grades: [6, 7],
      keywords: ['hiện tại tiếp diễn', 'present continuous', 'v-ing', 'now', 'at the moment'],
      title: 'Thì Hiện tại tiếp diễn (Present Continuous)',
      quick: 'Dùng để tả hành động ĐANG diễn ra ngay lúc nói (như em đang đọc dòng chữ này!) hoặc kế hoạch đã chắc chắn sắp xảy ra.',
      simpleAnalogy: 'Hãy tưởng tượng em đang quay một đoạn video trực tiếp (livestream) — mọi thứ đang xảy ra trước mắt ngay lúc này đều dùng "am/is/are + V-ing"!',
      steps: [
        'Khẳng định (+): S + am / is / are + V-ing.',
        'Phủ định (-): S + am / is / are + not + V-ing.',
        'Nghi vấn (?): Am / Is / Are + S + V-ing?',
        'Dấu hiệu nhận biết: now, right now, at the moment, at present, hoặc câu mệnh lệnh có dấu chấm than: Look!, Listen!, Be quiet!'
      ],
      example: '• Listen! The birds are singing in the garden.\n• I am doing my homework right now.\n• She isn\'t sleeping at the moment.',
      mistake: 'Quên động từ "to be" (viết "She studying now" thay vì "She IS studying now"), hoặc dùng V-ing với động từ chỉ cảm giác/trạng thái như like, love, know, want!',
      tip: 'Thấy "Look! / Listen! / now / at the moment" → Chọn ngay công thức: BE (am/is/are) + V-ing!',
      quiz: {
        q: 'Chọn đáp án đúng: "Be quiet! The baby _____ in the next room."',
        options: ['sleeps', 'sleep', 'is sleeping', 'are sleeping'],
        correct: 2,
        explain: '"Be quiet!" báo hiệu hành động đang diễn ra ngay lúc nói; "The baby" là số ít → is sleeping.'
      }
    },
    {
      id: 'anh-qua-khu-don-htht',
      subject: 'anh',
      subjectName: 'Tiếng Anh • Lớp 7–9',
      grades: [7, 8, 9],
      keywords: ['quá khứ đơn', 'hiện tại hoàn thành', 'past simple', 'present perfect', 'since', 'for', 'yesterday'],
      title: 'Thì Quá khứ đơn & Hiện tại hoàn thành (Cách phân biệt cực chuẩn)',
      quick: 'Quá khứ đơn = Việc ĐÃ KẾT THÚC HẲN tại một mốc thời gian rõ ràng trong quá khứ. Hiện tại hoàn thành = Việc xảy ra từ quá khứ nhưng CÒN LIÊN QUAN / KÉO DÀI đến hiện tại (hoặc nhấn mạnh trải nghiệm).',
      simpleAnalogy: 'Quá khứ đơn giống như một bức ảnh cũ có ghi rõ ngày tháng (yesterday, in 2022). Hiện tại hoàn thành giống như sợi dây nối từ quá khứ kéo dài tới tận tay em hôm nay (since 2022, for 3 years)!',
      steps: [
        'Quá khứ đơn: S + V2/ed  |  Phủ định: S + didn\'t + V1  |  Hỏi: Did + S + V1?',
        'Dấu hiệu Quá khứ đơn: yesterday, last (week/month/year), ... ago, in + năm cũ (in 2020).',
        'Hiện tại hoàn thành: S + have / has + V3/ed.',
        'Dấu hiệu Hiện tại hoàn thành: since (+ mốc thời gian), for (+ khoảng thời gian), already, yet, just, ever, never, recently, so far.'
      ],
      example: '• I visited Ha Long Bay in 2023. (Quá khứ đơn — có mốc "in 2023")\n• I have visited Ha Long Bay twice. (Hiện tại hoàn thành — kể trải nghiệm, không nêu mốc cụ thể)\n• She has studied English for 5 years. (Học từ 5 năm trước và nay vẫn đang học)',
      mistake: 'Dùng "since" với khoảng thời gian (vd: "since 3 years" → SAI! Phải là "for 3 years", còn "since 2023").',
      tip: 'Mẹo nhớ SINCE vs FOR: SINCE + mốc thời điểm (như 2020, Monday, I was 6); FOR + con số độ dài (3 years, 2 hours, a long time).',
      quiz: {
        q: 'Chọn đáp án đúng: "We _____ each other since Grade 6."',
        options: ['know', 'knew', 'have known', 'are knowing'],
        correct: 2,
        explain: 'Có "since Grade 6" (từ lớp 6 đến nay) → dùng Hiện tại hoàn thành: have known (V3 của know là known).'
      }
    },
    {
      id: 'anh-cau-bi-dong',
      subject: 'anh',
      subjectName: 'Tiếng Anh • Lớp 8–9',
      grades: [8, 9],
      keywords: ['câu bị động', 'passive voice', 'bị động', 'bi dong'],
      title: 'Cách chuyển sang Câu bị động (Passive Voice)',
      quick: 'Câu chủ động nhấn mạnh AI là người làm (Nam lau bảng). Câu bị động nhấn mạnh CÁI GÌ được làm (Cái bảng được lau bởi Nam). Mọi câu bị động đều có khung xương bất biến: BE + V3/ed.',
      simpleAnalogy: 'Giống như đổi vai diễn chính trong câu: đưa "nạn nhân / đối tượng" ở cuối câu lên ngồi ghế đầu làm Chủ ngữ mới!',
      steps: [
        'Bước 1: Lấy Tân ngữ (O) của câu chủ động đưa lên làm Chủ ngữ mới.',
        'Bước 2: Chia động từ TO BE theo ĐÚNG THÌ của câu gốc (HTĐ: am/is/are; QKĐ: was/were; TLĐ: will be; HTHT: have/has been; Modal: can/must be).',
        'Bước 3: Chuyển động từ chính sang cột 3 (V3/ed).',
        'Bước 4: Đưa chủ ngữ cũ xuống cuối thành "by + O" (BỎ đi nếu là people, someone, they, nobody...). Nhớ trật tự: Nơi chốn + by O + Thời gian!'
      ],
      example: '• HTĐ: Lan waters the flowers every morning. → The flowers are watered by Lan every morning.\n• QKĐ: They built this school in 1995. → This school was built in 1995. (bỏ "by them")',
      mistake: 'Quên chia "to be" cho hợp với chủ ngữ mới (số ít / số nhiều), hoặc đặt "by O" sai vị trí với trạng từ chỉ nơi chốn/thời gian!',
      tip: 'Công thức kiểm tra: Nếu câu bị động của em THIẾU "BE" hoặc THIẾU "V3/ed" thì chắc chắn bị sai — phải có đủ cặp BE + V3/ed!',
      quiz: {
        q: 'Chuyển sang bị động: "My grandfather planted this tree ten years ago."',
        options: [
          'This tree is planted by my grandfather ten years ago.',
          'This tree was planted by my grandfather ten years ago.',
          'This tree planted by my grandfather ten years ago.',
          'This tree was planting by my grandfather ten years ago.'
        ],
        correct: 1,
        explain: 'Câu gốc ở Quá khứ đơn (planted, ten years ago) và chủ ngữ mới "This tree" số ít → was planted!'
      }
    },
    {
      id: 'anh-cau-dieu-kien',
      subject: 'anh',
      subjectName: 'Tiếng Anh • Lớp 8–9',
      grades: [8, 9],
      keywords: ['câu điều kiện', 'conditional', 'if', 'dieu kien loai 1', 'dieu kien loai 2'],
      title: 'Câu điều kiện Loại 1 và Loại 2 (Conditional Sentences)',
      quick: 'Câu điều kiện (If = Nếu...) có 2 vế: vế Điều kiện (chứa If) và vế Kết quả. Loại 1 nói về điều CÓ THẬT dễ xảy ra; Loại 2 nói về điều KHÔNG CÓ THẬT ở hiện tại (giả sử/ước mơ).',
      simpleAnalogy: 'Loại 1: "Nếu mai nắng, tớ sẽ đi đá bóng" (rất có thể xảy ra). Loại 2: "Nếu tớ là siêu nhân, tớ sẽ bay đi học" (chỉ giả sử vui thôi!).',
      steps: [
        'Loại 1 (Có thể xảy ra): If + S + V(Hiện tại đơn), S + will / can / may + V1.',
        'Loại 2 (Không có thật ở hiện tại): If + S + V2/ed (riêng TO BE dùng WERE cho mọi ngôi!), S + would / could + V1.',
        'Mở rộng: Unless = If ... not (Trừ khi / Nếu không).'
      ],
      example: '• Loại 1: If you study hard, you will pass the exam.\n• Loại 2: If I were you, I would read the instructions carefully.',
      mistake: 'Dùng "will" ngay trong mệnh đề If (vd: "If it will rain..." → SAI! Sau If loại 1 luôn dùng Hiện tại đơn: "If it rains").',
      tip: 'Mẹo nhớ cực dễ: Loại 2 chỉ cần LÙI 1 THÌ so với Loại 1 (Hiện tại đơn → Quá khứ đơn; will/can → would/could)!',
      quiz: {
        q: 'Hoàn thành câu điều kiện loại 2: "If I _____ wings, I would fly around the world."',
        options: ['have', 'had', 'will have', 'having'],
        correct: 1,
        explain: 'Vế sau có "would fly" → Câu điều kiện loại 2 → Mệnh đề If chia Quá khứ đơn (have → had).'
      }
    },
    {
      id: 'anh-gioi-tu-in-on-at',
      subject: 'anh',
      subjectName: 'Tiếng Anh • Lớp 6–8',
      grades: [6, 7, 8],
      keywords: ['giới từ', 'in on at', 'in, on, at', 'preposition'],
      title: 'Cách dùng Giới từ IN – ON – AT không bao giờ nhầm',
      quick: 'Hãy nhớ theo "Kim tự tháp thu hẹp dần": IN dùng cho khoảng LỚN (năm, tháng, mùa, đất nước), ON dùng cho mức VỪA (ngày, thứ, bề mặt), AT dùng cho điểm CHÍNH XÁC (giờ cụ thể, địa điểm cụ thể).',
      simpleAnalogy: 'IN = rộng mênh mông (trong năm 2026, trong Việt Nam); ON = vừa vặn 1 ngày (thứ Hai, ngày 20/11, trên mặt bàn); AT = chấm một điểm nhỏ xíu (lúc 7 giờ, tại cổng trường)!',
      steps: [
        'IN (Lớn): Năm (in 2026), Tháng (in May), Mùa (in summer), Buổi trong ngày (in the morning/afternoon/evening), Thành phố/Quốc gia (in Hanoi).',
        'ON (Vừa): Thứ (on Monday), Ngày cụ thể (on September 2nd), Ngày lễ có chữ Day (on Teachers\' Day), Trên bề mặt (on the table).',
        'AT (Chính xác): Giờ giấc (at 7:30 a.m.), Dịp đặc biệt (at night, at noon, at weekends, at Tet), Địa điểm cụ thể (at school, at home, at the bus stop).'
      ],
      example: 'I always wake up AT 6 a.m. ON Monday mornings IN September.',
      mistake: 'Viết "in night" hoặc "on the morning" — nhớ nhé: in the morning/afternoon/evening, nhưng riêng ban đêm là AT night; còn nếu có thêm thứ phía trước như "ON Monday morning" thì đổi sang ON!',
      tip: 'Mẹo 3 từ khóa: "IN năm tháng mùa — ON ngày thứ — AT giờ giấc!"',
      quiz: {
        q: 'Chọn giới từ đúng: "My birthday is _____ October 15th."',
        options: ['in', 'on', 'at', 'to'],
        correct: 1,
        explain: 'Có ngày cụ thể (October 15th) nên phải dùng ON (chỉ khi có mỗi tháng "in October" mới dùng IN).'
      }
    },
    {
      id: 'anh-so-sanh',
      subject: 'anh',
      subjectName: 'Tiếng Anh • Lớp 6–9',
      grades: [6, 7, 8, 9],
      keywords: ['so sánh hơn', 'so sánh nhất', 'comparative', 'superlative', 'more', 'most'],
      title: 'So sánh hơn & So sánh nhất trong Tiếng Anh',
      quick: 'Tùy theo tính từ NGẮN (1 âm tiết như tall, big) hay tính từ DÀI (từ 2 âm tiết trở lên như beautiful, expensive) mà ta thêm đuôi -er/-est hay thêm more/the most.',
      simpleAnalogy: 'Từ ngắn thì thêm đuôi cho gọn (taller, tallest); từ đã dài sẵn rồi mà kéo thêm đuôi sẽ mỏi miệng nên ta đặt chữ "more / the most" ở đằng trước!',
      steps: [
        'Tính từ NGẮN: So sánh hơn = adj-er + than (taller than); So sánh nhất = the + adj-est (the tallest).',
        'Tính từ DÀI: So sánh hơn = more + adj + than (more interesting than); So sánh nhất = the most + adj (the most interesting).',
        'Trường hợp đặc biệt (phải học thuộc!): good → better → the best | bad → worse → the worst | far → farther/further → the farthest/furthest.'
      ],
      example: '• Nam is taller than Minh, but Huy is the tallest boy in my class.\n• Math is more difficult than Art, and Physics is the most difficult subject for me.',
      mistake: 'Dùng cả "more" lẫn đuôi "-er" cùng lúc (vd: "more better" hoặc "more taller" → SAI!). Và đừng quên chữ "the" trước so sánh nhất!',
      tip: 'Tính từ 2 âm tiết kết thúc bằng -y (happy, easy, friendly) được tính như tính từ ngắn: đổi y → i rồi thêm -er/-est (happier, the happiest)!',
      quiz: {
        q: 'Chọn đáp án đúng: "Mount Fansipan is _____ mountain in Vietnam."',
        options: ['higher', 'the highest', 'the most high', 'highest'],
        correct: 1,
        explain: '"High" là tính từ ngắn và so sánh nhất luôn phải có "the" → the highest!'
      }
    },
    {
      id: 'anh-menh-de-quan-he',
      subject: 'anh',
      subjectName: 'Tiếng Anh • Lớp 9',
      grades: [9],
      keywords: ['mệnh đề quan hệ', 'relative clause', 'who', 'which', 'that', 'whose', 'whom'],
      title: 'Mệnh đề quan hệ (Relative Clauses: who, which, that, whose)',
      quick: 'Mệnh đề quan hệ dùng để nối 2 câu thành 1 câu mượt mà hơn và giải thích rõ thêm cho danh từ đứng ngay phía trước nó.',
      simpleAnalogy: 'Đại từ quan hệ giống như "chiếc móc khóa" nối 2 câu lại với nhau: móc cho NGƯỜI dùng who, móc cho VẬT dùng which, móc SỞ HỮU dùng whose!',
      steps: [
        'WHO: Thay cho danh từ chỉ NGƯỜI (làm chủ ngữ hoặc tân ngữ). Vd: The girl who sits next to me is Lan.',
        'WHICH: Thay cho danh từ chỉ VẬT / SỰ VIỆC. Vd: The book which I bought yesterday is great.',
        'WHOSE + Danh từ: Chỉ sự SỞ HỮU (của ai/của cái gì). Vd: The boy whose bike was stolen is sad.',
        'THAT: Có thể thay cho who/which trong mệnh đề xác định (KHÔNG dùng THAT sau dấu phẩy "," hoặc sau giới từ!).'
      ],
      example: 'Nối 2 câu: "I like the teacher. She teaches us Math."\n→ I like the teacher who (that) teaches us Math.',
      mistake: 'Dùng "that" ngay sau dấu phẩy (vd: "Hanoi, that is the capital..." → SAI! Phải dùng "which": "Hanoi, which is the capital...").',
      tip: 'Mẹo 3 giây chọn đại từ quan hệ: Nhìn từ ngay TRƯỚC chỗ trống: Người → who; Vật → which; Thấy danh từ sở hữu phía sau → whose; Có dấu phẩy → cấm chọn that!',
      quiz: {
        q: 'Điền từ đúng: "This is the dictionary _____ helped me learn English."',
        options: ['who', 'which', 'whose', 'where'],
        correct: 1,
        explain: '"The dictionary" là đồ vật và cần làm chủ ngữ cho động từ "helped" → chọn which.'
      }
    },
    {
      id: 'anh-phat-am-ed-s',
      subject: 'anh',
      subjectName: 'Tiếng Anh • Lớp 7–9',
      grades: [7, 8, 9],
      keywords: ['phát âm đuôi ed', 'phát âm đuôi s', 'phát âm s es', 'duoi ed', 'duoi s es'],
      title: 'Mẹo phát âm đuôi -ED và -S/-ES đúng 100% (Thi vào 10)',
      quick: 'Câu phát âm đuôi -ed và -s/-es gần như năm nào cũng có trong đề kiểm tra & thi vào 10 — chỉ cần thuộc 2 câu thần chú tiếng Việt là em ăn trọn điểm trong 5 giây!',
      simpleAnalogy: 'Chỉ cần nhìn âm CUỐI CÙNG của từ gốc trước khi thêm -ed hoặc -s/-es là biết ngay cách đọc!',
      steps: [
        '--- PHÁT ÂM ĐUÔI -ED (3 cách) ---',
        '1. Đọc /ɪd/: Khi từ kết thúc bằng âm /t/, /d/ → Thần chú: "Tiền Đô" (wanted, needed, decided).',
        '2. Đọc /t/: Khi kết thúc bằng âm vô thanh /p, k, f, s, ʃ, tʃ/ → Thần chú: "Khi Sang Sông Phải Chờ Thu Phí" (k, s, sh, p, ch, th, f/gh).',
        '3. Đọc /d/: Tất cả các âm còn lại (played, lived, cleaned).',
        '--- PHÁT ÂM ĐUÔI -S/-ES (3 cách) ---',
        '1. Đọc /s/: Khi kết thúc bằng /p, k, t, f, θ/ → Thần chú: "Thời Phong Kiến Phương Tây" (t, p, k, f, th).',
        '2. Đọc /ɪz/: Khi kết thúc bằng /s, z, ʃ, tʃ, dʒ/ → Thần chú: "Sóng Gió Chẳng Sợ Zì" (s, x, sh, ch, ge, ce, z).',
        '3. Đọc /z/: Các âm còn lại.'
      ],
      example: '• watched (đuôi ch → /t/) | needed (đuôi d → /ɪd/) | played (còn lại → /d/).\n• books (đuôi k → /s/) | watches (đuôi ch → /ɪz/) | pens (còn lại → /z/).',
      mistake: 'Chú ý nhìn ÂM ĐỌC chứ không chỉ mặt chữ: "laughed" viết đuôi gh nhưng đọc là /f/ → thuộc nhóm /t/! "naked" là ngoại lệ đọc /ɪd/.',
      tip: 'Ghi 2 câu thần chú ra góc vở: Đuôi -ed nhóm /ɪd/ = "Tiền Đô (t, d)"; Đuôi -s nhóm /s/ = "Thời Phong Kiến Phương Tây (t, p, k, f, th)"!',
      quiz: {
        q: 'Từ nào có phần gạch chân -ed phát âm KHÁC với các từ còn lại?',
        options: ['wanted', 'needed', 'decided', 'worked'],
        correct: 3,
        explain: 'wanted, needed, decided kết thúc bằng t/d nên đọc /ɪd/; riêng worked kết thúc bằng /k/ nên đọc /t/!'
      }
    },

    // ======================== KHTN (LÝ - HÓA - SINH) ========================
    {
      id: 'khtn-te-bao',
      subject: 'khtn',
      subjectName: 'KHTN (Sinh học) • Lớp 6',
      grades: [6],
      keywords: ['tế bào', 'te bao', 'nhân sơ', 'nhân thực', 'tế bào thực vật', 'tế bào động vật'],
      title: 'Tế bào — Đơn vị cơ bản của sự sống (KHTN 6)',
      quick: 'Mọi cơ thể sống (từ vi khuẩn nhỏ xíu đến cây cổ thụ hay con người) đều được xây nên từ hàng tỉ "viên gạch sống" siêu nhỏ gọi là TẾ BÀO.',
      simpleAnalogy: 'Nếu cơ thể người là một ngôi nhà, thì mỗi tế bào là một viên gạch sống biết ăn (hấp thụ chất), biết lớn lên và biết sinh sản (phân chia)!',
      steps: [
        '3 thành phần chính của mọi tế bào: (1) Màng tế bào (bảo vệ & kiểm soát chất ra vào); (2) Tế bào chất (nơi diễn ra hoạt động sống); (3) Nhân hoặc Vùng nhân (chứa vật chất di truyền, điều khiển mọi hoạt động).',
        'Tế bào Nhân sơ (vi khuẩn): CHƯA có màng nhân bao bọc (chỉ có vùng nhân).',
        'Tế bào Nhân thực (thực vật, động vật, nấm): CÓ nhân hoàn chỉnh với màng nhân bao bọc.',
        'Điểm khác biệt nổi bật: Tế bào THỰC VẬT có thêm Thành tế bào (cứng cáp), Lục lạp (quang hợp màu xanh) và Không bào trung tâm lớn; còn tế bào ĐỘNG VẬT thì KHÔNG có thành tế bào và lục lạp!'
      ],
      example: 'Nhờ có thành tế bào cứng cáp mà thân cây đứng thẳng được mà không cần bộ xương như động vật; và nhờ có lục lạp mà lá cây có màu xanh và tự quang hợp được.',
      mistake: 'Nhầm lẫn rằng tế bào động vật có lục lạp hoặc tế bào vi khuẩn có nhân hoàn chỉnh!',
      tip: 'Mẹo nhớ 3 thứ ĐỘC QUYỀN của Tế bào Thực vật: "Thành (thành tế bào) – Lục (lục lạp) – Không (không bào lớn)".',
      quiz: {
        q: 'Thành phần nào giúp tế bào thực vật có khả năng quang hợp mà tế bào động vật KHÔNG có?',
        options: ['Màng tế bào', 'Tế bào chất', 'Lục lạp', 'Nhân tế bào'],
        correct: 2,
        explain: 'Lục lạp chứa sắc tố diệp lục màu xanh giúp thực vật hấp thụ ánh sáng để quang hợp!'
      }
    },
    {
      id: 'khtn-luc-trong-luc',
      subject: 'khtn',
      subjectName: 'KHTN (Vật lý) • Lớp 6',
      grades: [6],
      keywords: ['lực', 'trọng lực', 'trọng lượng', 'lực ma sát', 'khối lượng', 'newton'],
      title: 'Lực, Trọng lực & Phân biệt Khối lượng với Trọng lượng (KHTN 6)',
      quick: 'Lực là tác dụng đẩy hoặc kéo của vật này lên vật khác (đơn vị Newton — N). Trọng lực là lực hút của Trái Đất khiến mọi vật rơi xuống đất.',
      simpleAnalogy: 'Khối lượng (kg) là "lượng thịt xương/vật chất" trong người em (lên Mặt Trăng vẫn giữ nguyên!). Trọng lượng (N) là "lực kéo xuống" của hành tinh (lên Mặt Trăng nhẹ đi 6 lần!).',
      steps: [
        'Tác dụng của lực: Làm biến đổi chuyển động (nhanh lên, chậm đi, đổi hướng) hoặc làm biến dạng vật (móp, dãn lò xo).',
        'Công thức liên hệ Khối lượng m (kg) và Trọng lượng P (N): P = 10 × m.',
        'Trọng lực luôn có phương THẲNG ĐỨNG và chiều HƯỚNG VỀ TÂM TRÁI ĐẤT (từ trên xuống dưới).',
        'Lực ma sát cản trở chuyển động trượt/lăn (ma sát trượt, ma sát lăn, ma sát nghỉ — nhờ ma sát nghỉ ta mới đi lại không bị trượt ngã!).'
      ],
      example: 'Một bạn học sinh lớp 6 có khối lượng m = 40 kg.\n→ Trọng lượng của bạn trên Trái Đất là: P = 10 × 40 = 400 N.',
      mistake: 'Nói "trọng lượng của em là 40 kg" — sai về vật lý! Khối lượng tính bằng kg (40 kg), còn Trọng lượng tính bằng Newton (400 N).',
      tip: 'Cứ nhớ công thức siêu gọn: P = 10·m (đổi kg → N thì nhân 10; đổi g → kg trước khi nhân 10 nhé!).',
      quiz: {
        q: 'Một túi gạo có khối lượng 5 kg thì có trọng lượng gần đúng trên Trái Đất là:',
        options: ['5 N', '50 N', '500 N', '0,5 N'],
        correct: 1,
        explain: 'Áp dụng P = 10 × m = 10 × 5 = 50 N.'
      }
    },
    {
      id: 'khtn-toc-do',
      subject: 'khtn',
      subjectName: 'KHTN (Vật lý) • Lớp 7',
      grades: [7],
      keywords: ['tốc độ', 'vận tốc', 'quãng đường', 'thời gian', 'v = s/t', 'toc do'],
      title: 'Tốc độ chuyển động & Đổi đơn vị km/h ↔ m/s (KHTN 7)',
      quick: 'Tốc độ cho biết vật chuyển động nhanh hay chậm — được tính bằng quãng đường đi được trong một đơn vị thời gian: v = s / t.',
      simpleAnalogy: 'Nếu xe A đi được 60 km trong 1 giờ, xe B đi được 40 km trong 1 giờ thì xe A nhanh hơn (tốc độ 60 km/h > 40 km/h).',
      steps: [
        'Công thức gốc: v = s / t  (v: tốc độ, s: quãng đường, t: thời gian).',
        'Suy ra nhanh: s = v × t  và  t = s / v.',
        'Đổi đơn vị cực quan trọng: 1 m/s = 3,6 km/h. (Từ km/h → m/s thì CHIA 3,6; từ m/s → km/h thì NHÂN 3,6).'
      ],
      example: 'Một ô tô đi quãng đường s = 108 km trong thời gian t = 2 giờ.\n→ Tốc độ: v = 108 / 2 = 54 km/h = 54 / 3,6 = 15 m/s.',
      mistake: 'Lấy quãng đường (km) chia trực tiếp cho thời gian (phút) mà không đổi phút ra giờ (nhớ: 30 phút = 0,5 giờ; 15 phút = 0,25 giờ)!',
      tip: 'Tam giác s–v–t: chữ s ở đỉnh, v và t ở đáy. Che chữ cần tìm là ra ngay công thức! Và em có thể gõ thẳng bài tập như "s = 90 km, t = 1.5 giờ, tính tốc độ" để gia sư tự giải!',
      quiz: {
        q: 'Tốc độ 36 km/h tương đương với bao nhiêu m/s?',
        options: ['10 m/s', '3,6 m/s', '100 m/s', '129,6 m/s'],
        correct: 0,
        explain: 'Đổi từ km/h sang m/s ta chia cho 3,6: 36 / 3,6 = 10 m/s.'
      }
    },
    {
      id: 'khtn-quang-hop',
      subject: 'khtn',
      subjectName: 'KHTN (Sinh học) • Lớp 7',
      grades: [7],
      keywords: ['quang hợp', 'lục lạp', 'hô hấp tế bào', 'cây xanh', 'diệp lục', 'quang hop'],
      title: 'Quá trình Quang hợp & Hô hấp tế bào (KHTN 7)',
      quick: 'Quang hợp là "nhà bếp năng lượng mặt trời" của cây xanh: lấy Nước + CO₂ + Ánh sáng → nấu thành Đường (Glucose) và nhả khí O₂. Hô hấp tế bào làm ngược lại để giải phóng năng lượng!',
      simpleAnalogy: 'Quang hợp giống như "sạc pin" bằng ánh sáng ban ngày; còn Hô hấp tế bào giống như "xài pin" diễn ra cả ngày lẫn đêm ở mọi sinh vật!',
      steps: [
        'Phương trình Quang hợp (diễn ra ở lục lạp, cần ánh sáng): Nước + Carbon dioxide (CO₂) —(Ánh sáng, Diệp lục)→ Glucose + Oxygen (O₂).',
        'Phương trình Hô hấp tế bào (diễn ra ở ti thể, cả ngày & đêm): Glucose + Oxygen (O₂) → Nước + Carbon dioxide (CO₂) + Năng lượng (ATP).',
        'Ý nghĩa: Quang hợp tạo thức ăn và duy trì lượng khí O₂ giúp sinh vật trên Trái Đất tồn tại.'
      ],
      example: 'Vì ban đêm cây KHÔNG quang hợp nhưng vẫn HÔ HẤP (hút O₂ và nhả CO₂), nên ta không nên để quá nhiều chậu cây xanh trong phòng ngủ đóng kín cửa vào ban đêm.',
      mistake: 'Nghĩ rằng cây xanh chỉ quang hợp mà không hô hấp — SAI! Cây xanh hô hấp liên tục 24/24 giờ giống động vật.',
      tip: 'Mẹo đối lập dễ nhớ: Quang hợp = Hút CO₂, nhả O₂ (cần nắng). Hô hấp = Hút O₂, nhả CO₂ (cả ngày đêm).',
      quiz: {
        q: 'Khí nào được cây xanh giải phóng ra môi trường trong quá trình quang hợp?',
        options: ['Carbon dioxide (CO₂)', 'Oxygen (O₂)', 'Nitrogen (N₂)', 'Hydrogen (H₂)'],
        correct: 1,
        explain: 'Quang hợp hấp thụ CO₂ và nước để tạo chất hữu cơ (glucose) đồng thời giải phóng khí O₂.'
      }
    },
    {
      id: 'khtn-nguyen-tu-hoa-tri',
      subject: 'khtn',
      subjectName: 'KHTN (Hóa học) • Lớp 7–8',
      grades: [7, 8],
      keywords: ['nguyên tử', 'hóa trị', 'quy tắc hóa trị', 'proton', 'electron', 'neutron', 'hoa tri'],
      title: 'Cấu tạo Nguyên tử & Quy tắc Hóa trị (KHTN 7)',
      quick: 'Nguyên tử gồm Hạt nhân mang điện dương (gồm Proton + và Neutron không mang điện) và Vỏ chứa Electron mang điện âm (-) chuyển động xung quanh. Hóa trị cho biết khả năng liên kết của nguyên tử.',
      simpleAnalogy: 'Nguyên tử giống như Hệ Mặt Trời thu nhỏ: Hạt nhân là Mặt Trời nặng ở giữa, còn các Electron nhẹ tênh bay vòng quanh như các hành tinh!',
      steps: [
        'Trung hòa về điện: Trong mọi nguyên tử, Số Proton (p) = Số Electron (e). Khối lượng nguyên tử tập trung gần hết ở hạt nhân (≈ p + n amu).',
        'Quy tắc hóa trị cho hợp chất AₓBᵧ (hóa trị a và b): a × x = b × y (Tích chỉ số và hóa trị của nguyên tố này bằng tích chỉ số và hóa trị của nguyên tố kia).',
        'Cách lập nhanh công thức hóa học (Quy tắc chéo): Đưa hóa trị của A làm chỉ số của B, hóa trị của B làm chỉ số của A rồi rút gọn tối giản!'
      ],
      example: 'Lập công thức của Aluminium (Al, hóa trị III) và Oxygen (O, hóa trị II):\n• Quy tắc chéo: Al₂O₃.\n• Kiểm tra: III × 2 = II × 3 = 6 (Đúng!).',
      mistake: 'Khi lập công thức bằng quy tắc chéo (vd: C(IV) và O(II) → C₂O₄) mà QUÊN RÚT GỌN tối giản thành CO₂!',
      tip: 'Nhớ hóa trị hay dùng nhất: H, Na, K, Cl, Ag (I); O, Mg, Ca, Zn, Cu, Ba (II); Al (III); Fe (II và III).',
      quiz: {
        q: 'Biết Iron (Fe) có hóa trị III và Oxygen (O) có hóa trị II. Công thức hóa học đúng của Iron(III) oxide là:',
        options: ['FeO', 'Fe₂O₃', 'Fe₃O₂', 'FeO₃'],
        correct: 1,
        explain: 'Áp dụng quy tắc chéo: III × 2 = II × 3 → Công thức là Fe₂O₃.'
      }
    },
    {
      id: 'khtn-can-bang-pthh',
      subject: 'khtn',
      subjectName: 'KHTN (Hóa học) • Lớp 8',
      grades: [8, 9],
      keywords: ['cân bằng phương trình', 'phương trình hóa học', 'pthh', 'bảo toàn khối lượng', 'can bang'],
      title: 'Cách cân bằng Phương trình hóa học (KHTN 8)',
      quick: 'Theo Định luật bảo toàn khối lượng, tổng khối lượng các chất tham gia bằng tổng khối lượng sản phẩm → Số nguyên tử mỗi nguyên tố ở hai vế PHẢI BẰNG NHAU.',
      simpleAnalogy: 'Giống như lắp ghép lego: em dùng bao nhiêu mảnh lego đỏ và xanh trước phản ứng thì sau khi lắp thành mô hình mới vẫn phải có ĐÚNG chừng đó mảnh đỏ và xanh!',
      steps: [
        'Bước 1: Viết sơ đồ phản ứng với công thức hóa học ĐÚNG của từng chất.',
        'Bước 2: Chọn nguyên tố có số nguyên tử lẻ/chẵn khác nhau (hoặc nhóm nguyên tử như SO₄, NO₃, OH) để đặt hệ số trước công thức cho cân bằng.',
        'Bước 3: Hoàn tất các nguyên tố còn lại và đếm kiểm tra số nguyên tử từng nguyên tố ở cả 2 vế.'
      ],
      example: 'Cân bằng: Al + O₂ → Al₂O₃\n• Vế trái có 2 O, vế phải có 3 O → BCNN(2,3) = 6 → đặt 3 trước O₂, 2 trước Al₂O₃.\n• Vế phải có 2 × 2 = 4 Al → đặt 4 trước Al.\n• Kết quả: 4Al + 3O₂ → 2Al₂O₃.',
      mistake: 'Sửa chỉ số nhỏ dưới chân công thức (vd: sửa O₂ thành O₃) — TUYỆT ĐỐI CẤM! Chỉ được đặt hệ số lớn ở ĐẰNG TRƯỚC công thức.',
      tip: 'Thử ngay: Em hãy gõ bất kỳ phương trình hóa học nào vào khung chat (vd: "Fe + O2 -> Fe3O4" hoặc "Al + H2SO4 -> Al2(SO4)3 + H2"), gia sư sẽ cân bằng tự động chính xác 100%!',
      quiz: {
        q: 'Phương trình nào dưới đây đã được cân bằng ĐÚNG?',
        options: ['Fe + O₂ → Fe₃O₄', '2Al + 3HCl → 2AlCl₃ + 3H₂', '2Mg + O₂ → 2MgO', 'H₂ + O₂ → H₂O'],
        correct: 2,
        explain: '2Mg + O₂ → 2MgO có 2 Mg và 2 O ở cả hai vế — hoàn toàn cân bằng!'
      }
    },
    {
      id: 'khtn-axit-bazo-muoi',
      subject: 'khtn',
      subjectName: 'KHTN (Hóa học) • Lớp 8',
      grades: [8, 9],
      keywords: ['axit', 'acid', 'bazơ', 'base', 'muối', 'oxide', 'oxit', 'quỳ tím', 'thang ph', 'ph'],
      title: 'Phân biệt Acid, Base, Oxide, Muối & Thang pH (KHTN 8)',
      quick: 'Chỉ cần nhìn "đầu" và "đuôi" công thức hóa học là em phân loại được ngay 4 loại hợp chất vô cơ quan trọng nhất của Hóa THCS.',
      simpleAnalogy: 'Mỗi loại hợp chất đều mặc "đồng phục" riêng: Acid mặc áo chữ H ở đầu, Base mang giày nhóm OH ở đuôi, Oxide chỉ có 2 nguyên tố trong đó có O!',
      steps: [
        'Acid (Axit): Đầu có nguyên tử H + gốc acid (HCl, H₂SO₄, HNO₃) → Làm quỳ tím hóa ĐỎ, có pH < 7.',
        'Base (Bazơ): Kim loại + nhóm OH ở cuối (NaOH, KOH, Ca(OH)₂) → Dung dịch kiềm (base tan) làm quỳ tím hóa XANH, phenolphthalein hóa HỒNG, có pH > 7.',
        'Oxide (Oxit): Hợp chất của 2 nguyên tố, trong đó có 1 nguyên tố là Oxygen (CO₂, SO₂, CaO, Fe₂O₃).',
        'Muối: Kim loại + gốc acid (NaCl, CuSO₄, CaCO₃). Nước tinh khiết trung tính có pH = 7.'
      ],
      example: '• H₂SO₄ → Acid (quỳ hóa đỏ, pH < 7)\n• NaOH → Base tan / Kiềm (quỳ hóa xanh, pH > 7)\n• CaO → Basic oxide (Oxit bazơ)\n• NaCl → Muối ăn.',
      mistake: 'Nhớ rằng chỉ có BASE TAN (kiềm như NaOH, KOH, Ba(OH)₂, Ca(OH)₂) mới làm quỳ tím hóa xanh; base không tan như Cu(OH)₂ hay Fe(OH)₃ KHÔNG làm đổi màu quỳ tím!',
      tip: 'Thần chú quỳ tím & pH: "A-Đỏ (pH < 7), Ba-Xanh (pH > 7), Trung tính 7!". Và 4 kiềm tan nhớ theo câu: "Khi (K) Nào (Na) Bạn (Ba) Cần (Ca)"!',
      quiz: {
        q: 'Dung dịch nào dưới đây làm giấy quỳ tím chuyển sang màu XANH và có pH > 7?',
        options: ['HCl', 'NaOH', 'NaCl', 'H₂SO₄'],
        correct: 1,
        explain: 'NaOH là dung dịch base tan (kiềm) nên có pH > 7 và làm quỳ tím hóa xanh!'
      }
    },
    {
      id: 'khtn-khoi-luong-rieng-ap-suat',
      subject: 'khtn',
      subjectName: 'KHTN (Vật lý) • Lớp 8',
      grades: [8],
      keywords: ['khối lượng riêng', 'áp suất', 'ác si mét', 'acsimet', 'lực đẩy', 'khoi luong rieng', 'ap suat'],
      title: 'Khối lượng riêng, Áp suất & Lực đẩy Ác-si-mét (KHTN 8)',
      quick: 'Khối lượng riêng (D = m/V) cho biết 1 đơn vị thể tích chất đó nặng bao nhiêu. Áp suất (p = F/S) cho biết lực ép mạnh thế nào trên 1 đơn vị diện tích. Lực đẩy Ác-si-mét (F_A = d·V) là lực đẩy từ dưới lên của chất lỏng.',
      simpleAnalogy: 'Vì sao dao càng sắc (diện tích lưỡi S nhỏ xíu) càng dễ cắt? Vì cùng lực tay F, diện tích S càng nhỏ thì ÁP SUẤT p = F/S càng lớn!',
      steps: [
        'Khối lượng riêng: D = m / V  (đơn vị kg/m³ hoặc g/cm³; nhớ 1 g/cm³ = 1.000 kg/m³).',
        'Áp suất chất rắn: p = F / S  (F là áp lực [N], S là diện tích bị ép [m²], p tính bằng Pa hoặc N/m²).',
        'Lực đẩy Ác-si-mét: F_A = d × V  (d là trọng lượng riêng chất lỏng [N/m³], V là thể tích phần chất lỏng bị vật chiếm chỗ [m³]).',
        'Điều kiện nổi/chìm: Vật chìm khi d_vật > d_lỏng; vật nổi lên mặt thoáng khi d_vật < d_lỏng.'
      ],
      example: 'Một người nặng 500 N đứng trên diện tích 2 bàn chân S = 0,02 m².\n→ Áp suất tác dụng lên mặt sàn: p = F / S = 500 / 0,02 = 25.000 Pa.',
      mistake: 'Quên đổi diện tích từ cm² sang m² khi tính áp suất (nhớ: 1 m² = 10.000 cm², nên đổi cm² → m² phải chia cho 10.000)!',
      tip: 'Muốn TĂNG áp suất → giảm diện tích tiếp xúc (làm mũi đinh nhọn, lưỡi dao sắc). Muốn GIẢM áp suất → tăng diện tích tiếp xúc (làm quai cặp bản to, bánh xe tăng có xích rộng)!',
      quiz: {
        q: 'Vì sao dây đeo của ba lô đi học thường được thiết kế bản to thay vì dây nhỏ mảnh?',
        options: ['Để tăng áp lực lên vai', 'Để tăng diện tích tiếp xúc, từ đó GIẢM áp suất lên vai đỡ đau', 'Để ba lô nhẹ khối lượng hơn', 'Để tăng ma sát'],
        correct: 1,
        explain: 'Theo p = F/S, khi giữ nguyên trọng lượng F mà tăng diện tích S (quai bản to) thì áp suất p tác dụng lên vai sẽ giảm xuống!'
      }
    },
    {
      id: 'khtn-dinh-luat-om',
      subject: 'khtn',
      subjectName: 'KHTN (Vật lý) • Lớp 9',
      grades: [9],
      keywords: ['định luật ôm', 'điện trở', 'cường độ dòng điện', 'hiệu điện thế', 'nối tiếp', 'song song', 'cong suat dien'],
      title: 'Định luật Ôm, Mạch nối tiếp/song song & Công suất điện (KHTN 9)',
      quick: 'Dòng điện giống như dòng nước chảy trong ống: Hiệu điện thế U là lực đẩy của máy bơm, Điện trở R là độ hẹp cản trở của ống, còn Cường độ dòng điện I là lượng nước chảy qua mỗi giây.',
      simpleAnalogy: 'Máy bơm càng mạnh (U lớn) nước chảy càng mạnh (I lớn); ống càng hẹp (R lớn) nước chảy càng yếu (I nhỏ) → I = U / R!',
      steps: [
        'Định luật Ôm: I = U / R  (I: Ampe [A], U: Vôn [V], R: Ôm [Ω]). Suy ra: U = I·R và R = U/I.',
        'Đoạn mạch NỐI TIẾP: I = I₁ = I₂  |  U = U₁ + U₂  |  R_tđ = R₁ + R₂.',
        'Đoạn mạch SONG SONG: U = U₁ = U₂  |  I = I₁ + I₂  |  1/R_tđ = 1/R₁ + 1/R₂  (với 2 điện trở: R_tđ = (R₁·R₂)/(R₁+R₂)).',
        'Công suất điện: P = U × I = I²·R = U²/R (đơn vị Watt - W). Điện năng tiêu thụ: A = P × t.'
      ],
      example: 'Đặt U = 12 V vào điện trở R = 4 Ω:\n• I = U / R = 12 / 4 = 3 A.\n• Công suất tỏa nhiệt P = U × I = 12 × 3 = 36 W.',
      mistake: 'Khi tính R tương đương mạch song song theo 1/R = 1/R₁ + 1/R₂, rất nhiều bạn tính ra giá trị 1/R xong QUÊN NGHỊCH ĐẢO lại để ra R!',
      tip: 'Mẹo nhớ cực chất: Nối tiếp thì I bằng nhau (chỉ có 1 con đường nước chảy); Song song thì U bằng nhau (2 nhánh chung 2 đầu)! Em có thể gõ "U = 12V, R = 6 ôm, tính I" để gia sư tự giải!',
      quiz: {
        q: 'Hai điện trở R₁ = 6 Ω và R₂ = 6 Ω mắc SONG SONG với nhau thì điện trở tương đương R_tđ bằng:',
        options: ['12 Ω', '3 Ω', '6 Ω', '36 Ω'],
        correct: 1,
        explain: 'Mắc song song: R_tđ = (R₁·R₂)/(R₁+R₂) = (6×6)/(6+6) = 36/12 = 3 Ω (nhỏ hơn mỗi điện trở thành phần!).'
      }
    },
    {
      id: 'khtn-di-truyen-dna',
      subject: 'khtn',
      subjectName: 'KHTN (Sinh học) • Lớp 9',
      grades: [9],
      keywords: ['di truyền', 'menđen', 'menden', 'dna', 'adn', 'rna', 'arn', 'đột biến', 'gen'],
      title: 'Di truyền học Mendel & Cấu trúc DNA (KHTN 9)',
      quick: 'DNA (ADN) là "cuốn sách công thức di truyền" nằm trong nhân tế bào quyết định màu mắt, nhóm máu, chiều cao của mỗi người. Các quy luật của Mendel giải thích cách tính trạng truyền từ bố mẹ sang con.',
      simpleAnalogy: 'DNA giống như một chiếc thang dây xoắn ốc: mỗi bậc thang là một cặp chữ cái bắt cặp nghiêm ngặt theo nguyên tắc bổ sung A–T và G–C!',
      steps: [
        'Cấu trúc DNA: Gồm 2 mạch xoắn kép song song, cấu tạo từ 4 loại nucleotide: A (Adenine), T (Thymine), G (Guanine), C (Cytosine).',
        'Nguyên tắc bổ sung (NTBS) cực quan trọng: A luôn liên kết với T (bằng 2 liên kết hiđrô), G luôn liên kết với C (bằng 3 liên kết hiđrô) → Trong DNA luôn có: A = T và G = C.',
        'Khác biệt của RNA (ARN): Chỉ có 1 mạch đơn và thay T bằng U (Uracil) → A, U, G, C.',
        'Quy luật phân li của Mendel: Khi lai 2 cơ thể bố mẹ thuần chủng khác nhau về 1 cặp tính trạng (AA × aa) → F₁ đồng tính (100% Aa, biểu hiện tính trạng trội) → F₂ phân li kiểu hình theo tỉ lệ 3 Trội : 1 Lặn.'
      ],
      example: 'Một đoạn mạch 1 của DNA có trình tự: -A-T-G-C-A-G-\n→ Mạch bổ sung (mạch 2) tương ứng là: -T-A-C-G-T-C-.',
      mistake: 'Nhầm lẫn viết chữ T trong RNA (nhớ: DNA có T, còn RNA có U — không bao giờ có T trong RNA!).',
      tip: 'Mẹo nhớ Nguyên tắc bổ sung DNA: "Anh – Tuấn (A–T), Gặp – Chị (G–C)"! Tổng số nucleotide N = 2A + 2G.',
      quiz: {
        q: 'Một phân tử DNA có 600 nucleotide loại A và 400 nucleotide loại G. Số nucleotide loại T và C lần lượt là:',
        options: ['400 và 600', '600 và 400', '300 và 200', '1000 và 1000'],
        correct: 1,
        explain: 'Theo nguyên tắc bổ sung trong DNA mạch kép: A = T = 600 và G = C = 400!'
      }
    },

    // ======================== LỊCH SỬ & ĐỊA LÝ ========================
    {
      id: 'su-van-lang-au-lac',
      subject: 'su_dia',
      subjectName: 'Lịch sử • Lớp 6',
      grades: [6],
      keywords: ['văn lang', 'âu lạc', 'vua hùng', 'an dương vương', 'cổ loa', 'van lang', 'au lac'],
      title: 'Nhà nước Văn Lang – Âu Lạc (Lịch sử 6)',
      quick: 'Văn Lang (của các Vua Hùng) là nhà nước đầu tiên trong lịch sử Việt Nam, mở đầu thời đại dựng nước. Tiếp nối là nhà nước Âu Lạc của An Dương Vương với thành Cổ Loa và nỏ thần.',
      simpleAnalogy: 'Văn Lang là "ngôi nhà chung đầu tiên" của người Việt cổ bên bờ sông Hồng; sau này Âu Lạc hợp nhất người Lạc Việt và Âu Việt thành ngôi nhà lớn hơn, vững chắc hơn!',
      steps: [
        'Nhà nước Văn Lang (khoảng thế kỷ VII TCN): Đứng đầu là Hùng Vương, đóng đô ở Phong Châu (Phú Thọ). Biểu tượng rực rỡ: Trống đồng Đông Sơn, trồng lúa nước, bánh chưng bánh giầy.',
        'Nhà nước Âu Lạc (khoảng 208 – 179 TCN): Thục Phán (An Dương Vương) lập nên sau khi đánh thắng quân Tần, dời đô về Cổ Loa (Đông Anh, Hà Nội).',
        'Bài học lịch sử sâu sắc: An Dương Vương xây thành Cổ Loa kiên cố, chế nỏ Liên Châu nhưng do mất cảnh giác trước mưu kế của Triệu Đà (chuyện Mị Châu – Trọng Thủy) nên nước Âu Lạc rơi vào ách đô hộ phương Bắc.'
      ],
      example: 'Hằng năm vào ngày Giỗ Tổ Hùng Vương (mùng 10 tháng 3 âm lịch), nhân dân cả nước tưởng nhớ công lao dựng nước của các Vua Hùng.',
      mistake: 'Nhầm kinh đô của Văn Lang (Phong Châu — Phú Thọ) với kinh đô của Âu Lạc (Cổ Loa — Hà Nội)!',
      tip: 'Nhớ cặp đôi chuẩn: "Văn Lang – Vua Hùng – Phong Châu" và "Âu Lạc – An Dương Vương – Cổ Loa".',
      quiz: {
        q: 'Kinh đô của nhà nước Văn Lang dưới thời các Vua Hùng đặt ở đâu?',
        options: ['Cổ Loa (Hà Nội)', 'Phong Châu (Phú Thọ)', 'Hoa Lư (Ninh Bình)', 'Thăng Long (Hà Nội)'],
        correct: 1,
        explain: 'Nhà nước Văn Lang đóng đô ở Phong Châu (Phú Thọ); còn Cổ Loa là kinh đô của nhà nước Âu Lạc!'
      }
    },
    {
      id: 'su-bach-dang-938',
      subject: 'su_dia',
      subjectName: 'Lịch sử • Lớp 6–7',
      grades: [6, 7],
      keywords: ['bạch đằng', '938', 'ngô quyền', 'bach dang', 'ngo quyen'],
      title: 'Chiến thắng Bạch Đằng năm 938 (Ngô Quyền)',
      quick: 'Trận thủy chiến lừng lẫy trên sông Bạch Đằng năm 938 do Ngô Quyền lãnh đạo đã đánh tan quân Nam Hán, chấm dứt hơn 1.000 năm Bắc thuộc, mở ra kỷ nguyên độc lập lâu dài cho dân tộc ta.',
      simpleAnalogy: 'Ngô Quyền đã biến chính dòng sông và quy luật thủy triều lên – xuống thành "bẫy tự nhiên khổng lồ" khiến chiến thuyền to lớn của địch tự đâm vào cọc sắt mà chìm!',
      steps: [
        'Bối cảnh: Năm 938, quân Nam Hán (do Lưu Hoằng Tháo chỉ huy) kéo đại quân thủy vào cửa sông Bạch Đằng.',
        'Kế sách thiên tài: Ngô Quyền cho đẽo cọc gỗ đầu bịt sắt nhọn đóng ngầm dưới lòng sông gần cửa biển.',
        'Diễn biến: Khi nước triều LÊN (che khuất bãi cọc), ta cho thuyền nhẹ ra khiêu chiến rồi giả thua nhử địch vào sâu. Khi triều RÚT mạnh, quân ta phản công dữ dội — thuyền lớn của địch mắc kẹt, đâm vào cọc vỡ tan, Lưu Hoằng Tháo tử trận.',
        'Ý nghĩa: Kết thúc hơn 1.000 năm Bắc thuộc; năm 939 Ngô Quyền xưng Vương, đóng đô ở Cổ Loa.'
      ],
      example: 'Nghệ thuật "bãi cọc Bạch Đằng" của Ngô Quyền sau này còn được Lê Hoàn (981) và Trần Hưng Đạo (1288) kế thừa lập nên những chiến công vang dội!',
      mistake: 'Nhầm lẫn Ngô Quyền (938 — chống Nam Hán) với Trần Hưng Đạo (1288 — chống quân Nguyên trên sông Bạch Đằng)!',
      tip: 'Nhớ 3 mốc Bạch Đằng huyền thoại: 938 (Ngô Quyền) → 981 (Lê Hoàn) → 1288 (Trần Hưng Đạo).',
      quiz: {
        q: 'Chiến thắng Bạch Đằng năm 938 của Ngô Quyền có ý nghĩa lịch sử to lớn nhất là gì?',
        options: [
          'Đánh tan quân xâm lược Mông – Nguyên',
          'Chấm dứt hơn 1.000 năm Bắc thuộc, mở ra kỷ nguyên độc lập tự chủ lâu dài',
          'Lập ra triều đại nhà Lý',
          'Dời đô về Thăng Long'
        ],
        correct: 1,
        explain: 'Chiến thắng Bạch Đằng 938 đập tan mộng xâm lược của nhà Nam Hán, mở ra kỷ nguyên độc lập tự chủ lâu dài của nước ta!'
      }
    },
    {
      id: 'su-mong-nguyen-lam-son-quang-trung',
      subject: 'su_dia',
      subjectName: 'Lịch sử • Lớp 7–8',
      grades: [7, 8],
      keywords: ['mông nguyên', 'trần hưng đạo', 'lam sơn', 'lê lợi', 'quang trung', 'ngọc hồi đống đa', '1789'],
      title: 'Những chiến công chống ngoại xâm tiêu biểu thời Phong kiến (Lớp 7–8)',
      quick: 'Lịch sử phong kiến Việt Nam ghi dấu những chiến thắng oanh liệt nhờ tinh thần đoàn kết toàn dân và nghệ thuật quân sự tài tình: Nhà Trần 3 lần thắng Mông – Nguyên, Lê Lợi thắng quân Minh, Quang Trung đại phá quân Thanh.',
      simpleAnalogy: 'Điểm chung của cả 3 chiến công vĩ đại: Ta luôn "lấy ít địch nhiều, lấy yếu thắng mạnh" bằng trí tuệ và lòng yêu nước đồng lòng từ vua đến dân!',
      steps: [
        '1. Ba lần kháng chiến chống Mông – Nguyên (1258, 1285, 1288 — Nhà Trần & Trần Hưng Đạo): Kế sách "Vườn không nhà trống", Hội nghị Diên Hồng, Hịch tướng sĩ, chiến thắng Chương Dương – Hàm Tử – Bạch Đằng 1288.',
        '2. Khởi nghĩa Lam Sơn (1418–1427 — Lê Lợi & Nguyễn Trãi): Đánh đuổi quân Minh đô hộ suốt 10 năm; chiến thắng Tốt Động – Chúc Động, Chi Lăng – Xương Giang; Nguyễn Trãi viết "Bình Ngô đại cáo".',
        '3. Quang Trung đại phá quân Thanh (Tết Kỷ Dậu 1789): Hành quân thần tốc ra Bắc chỉ trong hơn 1 tháng, chiến thắng vang dội ở Ngọc Hồi – Đống Đa chỉ trong 5 ngày Tết (mùng 5 Tết vào Thăng Long).'
      ],
      example: 'Bản "Bình Ngô đại cáo" của Nguyễn Trãi (1428) được coi là bản Tuyên ngôn độc lập thứ hai của dân tộc Việt Nam.',
      mistake: 'Nhầm lẫn kẻ thù của từng cuộc kháng chiến (Trần đánh Mông–Nguyên; Lê Lợi đánh Minh; Quang Trung đánh Xiêm 1785 và đánh Thanh 1789).',
      tip: 'Nhớ nhanh bộ 3: "Trần – Mông Nguyên (1288)" | "Lê Lợi – Minh (1427)" | "Quang Trung – Thanh (Tết 1789)".',
      quiz: {
        q: 'Chiến thắng Ngọc Hồi – Đống Đa vào Tết Kỷ Dậu năm 1789 gắn liền với vị anh hùng dân tộc nào?',
        options: ['Trần Hưng Đạo', 'Lê Lợi', 'Quang Trung (Nguyễn Huệ)', 'Lý Thường Kiệt'],
        correct: 2,
        explain: 'Hoàng đế Quang Trung (Nguyễn Huệ) đã chỉ huy cuộc hành quân thần tốc đại phá 29 vạn quân Thanh vào Tết Kỷ Dậu 1789!'
      }
    },
    {
      id: 'su-cach-mang-1945-1954-1975',
      subject: 'su_dia',
      subjectName: 'Lịch sử • Lớp 9',
      grades: [9],
      keywords: ['cách mạng tháng tám', '1945', 'tuyên ngôn độc lập', 'điện biên phủ', '1954', '1975', 'thống nhất'],
      title: '3 Mốc son chói lọi thế kỷ XX: 1945 – 1954 – 1975 (Lịch sử 9)',
      quick: 'Lịch sử Việt Nam hiện đại nổi bật với 3 mốc vàng: Cách mạng tháng Tám 1945 (khai sinh nước Việt Nam mới), Điện Biên Phủ 1954 (kết thúc kháng chiến chống Pháp), Đại thắng mùa Xuân 1975 (thống nhất đất nước).',
      simpleAnalogy: '1945 = Giành độc lập lập nước; 1954 = Đánh thắng thực dân Pháp; 1975 = Non sông thu về một mối Bắc – Nam sum họp!',
      steps: [
        '1. Cách mạng tháng Tám 1945: Chớp thời cơ Nhật đầu hàng Đồng minh, tổng khởi nghĩa thành công trong 15 ngày (Hà Nội 19/8 → Huế 23/8 → Sài Gòn 25/8). Ngày 2/9/1945, Bác Hồ đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình.',
        '2. Chiến thắng Điện Biên Phủ (7/5/1954): "Lừng lẫy năm châu, chấn động địa cầu" sau 56 ngày đêm (Đại tướng Võ Nguyên Giáp chỉ huy), buộc Pháp ký Hiệp định Giơ-ne-vơ 1954.',
        '3. Đại thắng mùa Xuân 1975 (30/4/1975): Qua 3 chiến dịch lớn (Tây Nguyên → Huế–Đà Nẵng → Chiến dịch Hồ Chí Minh lịch sử), giải phóng hoàn toàn miền Nam, thống nhất đất nước.'
      ],
      example: 'Ngày 2/9 hằng năm là Ngày Quốc khánh, còn ngày 30/4 hằng năm là Ngày Giải phóng miền Nam, thống nhất đất nước.',
      mistake: 'Nhầm thứ tự ngày giành chính quyền tháng 8/1945: luôn nhớ đi từ Bắc vào Nam: Hà Nội (19/8) → Huế (23/8) → Sài Gòn (25/8).',
      tip: 'Ghi nhớ 3 mốc ngày vàng: "2/9/1945 – 7/5/1954 – 30/4/1975".',
      quiz: {
        q: 'Chiến thắng Điện Biên Phủ "lừng lẫy năm châu, chấn động địa cầu" giành thắng lợi hoàn toàn vào ngày tháng năm nào?',
        options: ['19/8/1945', '2/9/1945', '7/5/1954', '30/4/1975'],
        correct: 2,
        explain: 'Chiều ngày 7/5/1954, lá cờ Quyết chiến Quyết thắng tung bay trên nóc hầm tướng Đờ Cát-xtơ-ri!'
      }
    },
    {
      id: 'dia-ban-do-trai-dat',
      subject: 'su_dia',
      subjectName: 'Địa lý • Lớp 6',
      grades: [6],
      keywords: ['tỉ lệ bản đồ', 'bản đồ', 'kinh tuyến', 'vĩ tuyến', 'chuyển động của trái đất', 'ngày đêm', 'các mùa'],
      title: 'Kinh – Vĩ tuyến, Tỉ lệ bản đồ & Chuyển động Trái Đất (Địa lý 6)',
      quick: 'Kinh tuyến là đường dọc nối 2 cực; Vĩ tuyến là vòng tròn nằm ngang song song Xích đạo. Tỉ lệ bản đồ cho biết bản đồ thu nhỏ thực tế bao nhiêu lần. Trái Đất tự quay quanh trục sinh ra ngày đêm, quay quanh Mặt Trời sinh ra 4 mùa.',
      simpleAnalogy: 'Kinh – Vĩ tuyến giống như lưới ô bàn cờ giúp định vị bất kỳ điểm nào trên Trái Đất (giống tọa độ GPS trên điện thoại!).',
      steps: [
        'Kinh tuyến (đọc dọc — Đông/Tây): Kinh tuyến gốc 0° đi qua đài thiên văn Greenwich (Anh). Vĩ tuyến (nằm ngang — Bắc/Nam): Vĩ tuyến gốc 0° là đường Xích đạo.',
        'Tính khoảng cách thực tế theo Tỉ lệ bản đồ: Thực tế = Đo trên bản đồ (cm) × Mẫu số tỉ lệ, rồi đổi cm → km bằng cách BỎ 5 SỐ 0!',
        'Trái Đất tự quay quanh trục (từ Tây sang Đông, 24 giờ/vòng) → Sinh ra Ngày & Đêm luân phiên và giờ khu vực (24 múi giờ).',
        'Trái Đất quay quanh Mặt Trời (365 ngày 6 giờ, trục nghiêng không đổi) → Sinh ra 4 mùa Xuân – Hạ – Thu – Đông.'
      ],
      example: 'Bản đồ tỉ lệ 1 : 500.000. Đo được 4 cm giữa 2 thành phố.\n→ Bỏ 5 số 0 ở 500.000 còn 5 km → Thực tế = 4 × 5 = 20 km!',
      mistake: 'Nhầm giữa nguyên nhân sinh ra NGÀY ĐÊM (do tự quay quanh trục) và nguyên nhân sinh ra CÁC MÙA (do quay quanh Mặt Trời với trục nghiêng)!',
      tip: 'Mẹo đổi cm → km trên bản đồ: "Cắt phăng 5 số 0 ở mẫu số tỉ lệ trước rồi mới nhân!" (1:200.000 → 1 cm = 2 km).',
      quiz: {
        q: 'Trên bản đồ tỉ lệ 1 : 300.000, khoảng cách giữa hai địa điểm đo được là 5 cm. Khoảng cách thực tế ngoài đời là:',
        options: ['1,5 km', '15 km', '150 km', '30 km'],
        correct: 1,
        explain: 'Bỏ 5 số 0 ở 300.000 ta được 3 km (1 cm = 3 km) → 5 cm × 3 = 15 km!'
      }
    },
    {
      id: 'dia-khi-hau-viet-nam',
      subject: 'su_dia',
      subjectName: 'Địa lý • Lớp 8–9',
      grades: [8, 9],
      keywords: ['khí hậu việt nam', 'nhiệt đới ẩm gió mùa', 'địa hình việt nam', 'sông ngòi việt nam', 'vùng kinh tế'],
      title: 'Đặc điểm Khí hậu & Tự nhiên Việt Nam (Địa lý 8)',
      quick: 'Khí hậu Việt Nam có tên gọi chung là "Nhiệt đới ẩm gió mùa" (nắng nóng quanh năm, mưa nhiều độ ẩm cao, có 2 mùa gió trái ngược nhau). Địa hình nước ta có 3/4 là đồi núi (chủ yếu đồi núi thấp).',
      simpleAnalogy: 'Tách đúng 3 cụm từ trong tên gọi: Nhiệt đới (nóng) + Ẩm (giáp Biển Đông nên mưa nhiều) + Gió mùa (mùa đông gió Đông Bắc lạnh, mùa hạ gió Tây Nam mưa nhiều)!',
      steps: [
        '1. Tính chất Nhiệt đới: Nằm trong vùng nội chí tuyến Bắc bán cầu → Nhiệt độ trung bình năm > 20°C, số giờ nắng cao.',
        '2. Tính chất Ẩm: Giáp Biển Đông rộng lớn → Lượng mưa trung bình 1.500–2.000 mm/năm, độ ẩm không khí > 80%.',
        '3. Tính chất Gió mùa: Gió mùa Đông Bắc (tháng 11–4: miền Bắc có mùa đông lạnh) và Gió mùa Tây Nam (tháng 5–10: nóng ẩm, mưa lớn khắp cả nước).',
        'Địa hình & Sông ngòi: 3/4 diện tích là đồi núi; mạng lưới sông ngòi dày đặc (2 hệ thống sông lớn nhất: Sông Hồng và Sông Mê Kông/Cửu Long).'
      ],
      example: 'Nhờ khí hậu nhiệt đới ẩm gió mùa mà Việt Nam trồng được 2–3 vụ lúa/năm và có nhiều loại trái cây phong phú, nhưng cũng hay chịu bão và lũ lụt.',
      mistake: 'Nhầm tỉ lệ đồi núi của Việt Nam: Đồi núi chiếm 3/4 diện tích (75%), còn đồng bằng chỉ chiếm 1/4 diện tích (25%)!',
      tip: 'Học Địa lý Việt Nam cực nhàn: Luôn bám 3 chữ khóa "Nhiệt đới — Ẩm — Gió mùa" và "3/4 đồi núi, 1/4 đồng bằng"!',
      quiz: {
        q: 'Tính chất chung của khí hậu nước ta là gì?',
        options: ['Ôn đới hải dương', 'Cận nhiệt đới khô hạn', 'Nhiệt đới ẩm gió mùa', 'Hàn đới gió mùa'],
        correct: 2,
        explain: 'Khí hậu Việt Nam mang tính chất nhiệt đới ẩm gió mùa và phân hóa đa dạng theo Bắc–Nam và độ cao.'
      }
    },

    // ======================== TIN HỌC ========================
    {
      id: 'tin-thong-tin-don-vi',
      subject: 'tin',
      subjectName: 'Tin học • Lớp 6',
      grades: [6],
      keywords: ['thông tin', 'dữ liệu', 'bit', 'byte', 'kb', 'mb', 'gb', 'nhị phân'],
      title: 'Thông tin, Dữ liệu & Đơn vị đo dung lượng (Tin học 6)',
      quick: 'Thông tin là những gì đem lại hiểu biết cho con người; Dữ liệu là thông tin được chứa dưới dạng chữ, số, hình ảnh, âm thanh. Trong máy tính, mọi thứ đều mã hóa thành dãy số 0 và 1 (Bit).',
      simpleAnalogy: 'Tấm biển báo đỏ có hình mũi tên là DỮ LIỆU; hiểu biết "đường này cấm đi ngược chiều" trong đầu em chính là THÔNG TIN!',
      steps: [
        'Bit (b): Đơn vị nhỏ nhất biểu diễn thông tin (chỉ có giá trị 0 hoặc 1).',
        'Byte (B): 1 Byte = 8 Bit (lưu được khoảng 1 ký tự chữ cái tiếng Anh).',
        'Bậc tăng đơn vị (mỗi bậc lớn hơn bậc trước 1.024 lần, xấp xỉ 1.000 lần): Byte → KB (Kilobyte) → MB (Megabyte) → GB (Gigabyte) → TB (Terabyte).'
      ],
      example: '1 KB = 1.024 Byte | 1 MB = 1.024 KB | 1 GB = 1.024 MB.\nMột bức ảnh chụp điện thoại thường nặng khoảng 2–5 MB; một chiếc USB 16 GB chứa được hơn 3.000 bức ảnh!',
      mistake: 'Nhầm 1 Byte = 10 Bit (SAI! Phải là 8 Bit) và nhầm thứ tự KB – MB – GB – TB!',
      tip: 'Thứ tự tăng dần siêu dễ nhớ: "B – K – M – G – T" (Byte → KB → MB → GB → TB). Mỗi bước nhảy là 1.024!',
      quiz: {
        q: '1 Byte bằng bao nhiêu Bit?',
        options: ['2 Bit', '4 Bit', '8 Bit', '1024 Bit'],
        correct: 2,
        explain: '1 Byte gồm đúng 8 Bit (ví dụ dãy 01000001 biểu diễn chữ A).'
      }
    },
    {
      id: 'tin-thuat-toan',
      subject: 'tin',
      subjectName: 'Tin học • Lớp 6–8',
      grades: [6, 7, 8],
      keywords: ['thuật toán', 'sơ đồ khối', 'lưu đồ', 'cấu trúc điều khiển', 'tuần tự', 'rẽ nhánh', 'thuat toan'],
      title: 'Thuật toán & Sơ đồ khối (Tin học 6–8)',
      quick: 'Thuật toán là dãy hữu hạn các bước làm theo thứ tự rõ ràng để giải quyết một bài toán (từ Đầu vào → Xử lý → Đầu ra).',
      simpleAnalogy: 'Thuật toán y hệt công thức nấu mì tôm: Input (gói mì, nước sôi) → Các bước làm tuần tự → Output (bát mì thơm ngon)!',
      steps: [
        '3 cấu trúc điều khiển cơ bản: (1) Tuần tự (làm lần lượt từng bước); (2) Rẽ nhánh (Nếu đúng thì làm A, sai thì làm B); (3) Lặp (lặp lại đến khi thỏa điều kiện).',
        'Quy ước hình vẽ Sơ đồ khối: Hình bầu dục = Bắt đầu / Kết thúc | Hình bình hành = Nhập / Xuất dữ liệu | Hình chữ nhật = Bước xử lý tính toán | Hình thoi = Điều kiện kiểm tra (Đúng/Sai).'
      ],
      example: 'Thuật toán kiểm tra số chẵn/lẻ:\n1. Nhập số nguyên N (Hình bình hành).\n2. Kiểm tra N chia 2 dư 0? (Hình thoi).\n   • Đúng → In "Số chẵn".\n   • Sai → In "Số lẻ".',
      mistake: 'Vẽ sai hình trong sơ đồ khối (nhầm hình chữ nhật với hình bình hành hoặc hình thoi)!',
      tip: 'Mẹo nhớ 4 hình sơ đồ khối: "Bầu dục Mở/Đóng — Bình hành Nhập/Xuất — Chữ nhật Tính toán — Hình thoi Hỏi điều kiện (Đúng/Sai)!"',
      quiz: {
        q: 'Trong sơ đồ khối (lưu đồ thuật toán), HÌNH THOI được dùng để biểu diễn thao tác nào?',
        options: ['Bắt đầu hoặc Kết thúc', 'Nhập hoặc Xuất dữ liệu', 'Phép tính xử lý', 'Kiểm tra điều kiện (Đúng / Sai)'],
        correct: 3,
        explain: 'Hình thoi luôn có 2 nhánh đi ra (Đúng / Sai) dùng để kiểm tra điều kiện rẽ nhánh hoặc lặp!'
      }
    },
    {
      id: 'tin-excel',
      subject: 'tin',
      subjectName: 'Tin học • Lớp 7–9',
      grades: [7, 8, 9],
      keywords: ['excel', 'sum', 'average', 'hàm if', 'max', 'min', 'countif', 'bảng tính'],
      title: 'Các hàm quan trọng nhất trong Excel (Tin học 7–9)',
      quick: 'Mọi công thức và hàm trong Excel BẮT BUỘC bắt đầu bằng dấu "=" (ví dụ =SUM(A1:A5)), giúp tính tổng, trung bình, tìm lớn nhất/nhỏ nhất và xếp loại tự động.',
      simpleAnalogy: 'Hàm Excel giống như một trợ lý tính nhẩm thần tốc: chỉ cần chỉ vùng ô (A1:A10), nó tính xong trong 0,001 giây và tự cập nhật mỗi khi em sửa điểm!',
      steps: [
        '=SUM(A1:A5): Tính TỔNG các ô từ A1 đến A5.',
        '=AVERAGE(A1:A5): Tính TRUNG BÌNH CỘNG các ô từ A1 đến A5.',
        '=MAX(A1:A5) và =MIN(A1:A5): Tìm giá trị LỚN NHẤT và NHỎ NHẤT.',
        '=IF(điều_kiện, giá_trị_nếu_đúng, giá_trị_nếu_sai): Kiểm tra điều kiện để xếp loại.',
        '=COUNTIF(vùng, điều_kiện): Đếm số ô thỏa mãn điều kiện (Tin học 9).'
      ],
      example: 'Xếp loại Đạt / Chưa đạt dựa vào điểm TB ở ô E2:\n=IF(E2>=5, "Đạt", "Chưa đạt")\nĐếm số bạn đạt loại Giỏi ở cột F2:F40:\n=COUNTIF(F2:F40, "Giỏi")',
      mistake: 'Quên gõ dấu "=" ở đầu công thức, quên dấu ngoặc kép "" quanh chữ trong hàm IF/COUNTIF, hoặc dùng dấu chấm phẩy/dấu phẩy sai theo cài đặt máy!',
      tip: 'Nhớ ký hiệu địa chỉ vùng: dấu hai chấm ":" nghĩa là "từ ô này ĐẾN ô kia" (A1:A5 gồm 5 ô); dấu phẩy "," nghĩa là "và" (A1,A5 chỉ có 2 ô)!',
      quiz: {
        q: 'Để tính điểm trung bình cộng của 4 ô từ B2 đến E2 trong Excel, công thức nào viết ĐÚNG?',
        options: ['AVERAGE(B2:E2)', '=AVERAGE(B2:E2)', '=SUM(B2:E2)', '=AVERAGE(B2,E2)'],
        correct: 1,
        explain: 'Phải bắt đầu bằng dấu "=" và dùng dấu hai chấm ":" để chọn cả vùng liên tiếp từ B2 đến E2!'
      }
    },
    {
      id: 'tin-python',
      subject: 'tin',
      subjectName: 'Tin học • Lớp 8–9',
      grades: [8, 9],
      keywords: ['python', 'vòng lặp', 'for', 'while', 'if else', 'rẽ nhánh', 'biến trong python'],
      title: 'Lập trình Python cơ bản: Biến, if–else & Vòng lặp for (Tin học 8–9)',
      quick: 'Python là ngôn ngữ lập trình siêu dễ đọc, gần giống tiếng Anh. Chỉ cần nắm 3 trụ cột: Biến (lưu giá trị), if–else (ra quyết định) và vòng lặp for (lặp lại việc nhàm chán).',
      simpleAnalogy: 'Biến giống chiếc hộp dán nhãn tên (x = 10); if-else là ngã tư đường; vòng lặp for giống robot tự làm đi làm lại đúng N lần!',
      steps: [
        'Nhập & Xuất: n = int(input("Nhập n: "))  |  print("Kết quả:", n).',
        'Rẽ nhánh if–elif–else: Nhớ dấu hai chấm (:) cuối dòng điều kiện và thụt lề 4 dấu cách cho khối lệnh bên trong.',
        'Vòng lặp for: for i in range(start, stop): → i chạy từ start đến (stop - 1)!'
      ],
      example: 'Tính tổng các số từ 1 đến 10 bằng Python:\ntong = 0\nfor i in range(1, 11):\n    tong = tong + i\nprint("Tổng =", tong)  # In ra: Tổng = 55',
      mistake: '2 lỗi 99% bạn mới học Python hay dính: (1) Quên dấu hai chấm ":" cuối dòng if/for; (2) Nghĩ range(1, 5) chạy đến 5 — THỰC TẾ nó chỉ chạy 1, 2, 3, 4 (dừng trước số cuối 1 đơn vị)!',
      tip: 'Muốn chạy từ 1 đến N trong Python, luôn viết range(1, N + 1)! Và dùng "==" để so sánh bằng (còn "=" là gán giá trị).',
      quiz: {
        q: 'Đoạn lệnh Python "for i in range(1, 5): print(i)" sẽ in ra những số nào?',
        options: ['1, 2, 3, 4, 5', '0, 1, 2, 3, 4', '1, 2, 3, 4', '1, 5'],
        correct: 2,
        explain: 'range(1, 5) bắt đầu từ 1 và dừng trước 5 một đơn vị → in ra 1, 2, 3, 4!'
      }
    },
    {
      id: 'tin-an-toan-mang',
      subject: 'tin',
      subjectName: 'Tin học • Lớp 6–9',
      grades: [6, 7, 8, 9],
      keywords: ['an toàn trên mạng', 'an toàn mạng', 'mật khẩu', 'lừa đảo', 'bắt nạt qua mạng', 'internet'],
      title: 'An toàn thông tin & Đạo đức trên Internet (Tin học THCS)',
      quick: 'Không gian mạng mang lại kho tri thức khổng lồ nhưng cũng tiềm ẩn rủi ro lộ thông tin, lừa đảo và bắt nạt trực tuyến. Học sinh thông minh luôn biết tự bảo vệ mình.',
      simpleAnalogy: 'Dùng Internet giống như đi ra phố: em không đưa chìa khóa nhà (mật khẩu) cho người lạ và không nhận quà miễn phí đáng ngờ từ người không quen!',
      steps: [
        'Bảo mật thông tin: Tuyệt đối không đăng công khai địa chỉ nhà, số điện thoại, lịch trình đi vắng, mật khẩu hay mã OTP.',
        'Mật khẩu mạnh: Tối thiểu 8 ký tự, kết hợp CHỮ HOA + chữ thường + số + ký tự đặc biệt (vd: HocGioi#2026!).',
        'Phòng chống lừa đảo: Không bấm link nhận quà/nhận robux miễn phí, không tải phần mềm lậu chứa virus.',
        'Ứng xử văn minh: Không bình luận xúc phạm, không chia sẻ tin giả (fake news); khi bị đe dọa trên mạng, chụp màn hình lại và báo ngay cho bố mẹ/thầy cô!'
      ],
      example: 'Nếu nhận được tin nhắn "Chúc mừng bạn trúng iPhone, hãy bấm link và nhập mật khẩu Facebook để nhận" → Đây là lừa đảo chiếm đoạt tài khoản (Phishing), xóa ngay lập tức!',
      mistake: 'Đặt mật khẩu là "12345678", ngày sinh hoặc dùng chung 1 mật khẩu cho mọi tài khoản.',
      tip: 'Quy tắc 3K an toàn số: "Không chia sẻ thông tin riêng — Không bấm link lạ — Không im lặng khi bị bắt nạt!"',
      quiz: {
        q: 'Mật khẩu nào dưới đây được đánh giá là AN TOÀN NHẤT?',
        options: ['123456789', 'nguyenminh2014', 'MatKhau@7B2!', 'abcdefg'],
        correct: 2,
        explain: '"MatKhau@7B2!" có độ dài > 8 ký tự và kết hợp đầy đủ chữ hoa, chữ thường, chữ số và ký tự đặc biệt!'
      }
    },

    // ======================== GDCD ========================
    {
      id: 'gdcd-bao-luc-hoc-duong',
      subject: 'gdcd',
      subjectName: 'GDCD • Lớp 7–8',
      grades: [6, 7, 8],
      keywords: ['bạo lực học đường', 'bắt nạt', 'bao luc hoc duong', 'tổng đài 111'],
      title: 'Phòng chống Bạo lực học đường (GDCD THCS)',
      quick: 'Bạo lực học đường không chỉ là đánh nhau gây thương tích (thể chất) mà còn gồm chửi bới, miệt thị ngoại hình, cô lập, nói xấu trên mạng xã hội (tinh thần).',
      simpleAnalogy: 'Một lời chê bai ác ý hay hành động cô lập bạn đôi khi làm tổn thương lâu hơn cả một vết bầm — tôn trọng và yêu thương nhau là cách xây dựng lớp học hạnh phúc!',
      steps: [
        'Phòng ngừa: Học cách kiềm chế cơn nóng giận (hít sâu đếm từ 1 đến 10), lắng nghe, tôn trọng sự khác biệt và kết bạn lành mạnh.',
        'Khi bị hoặc chứng kiến bạo lực: (1) Giữ bình tĩnh, tránh kích động; (2) Rời đến nơi đông người an toàn; (3) Không quay clip tung lên mạng hùa theo; (4) Báo ngay cho thầy cô, bố mẹ hoặc Tổng đài Quốc gia 111 (miễn phí 24/7).'
      ],
      example: 'Thấy một bạn trong lớp bị chế ảnh trêu chọc trong nhóm chat, em lên tiếng khuyên các bạn dừng lại và báo với giáo viên chủ nhiệm để kịp thời hỗ trợ bạn.',
      mistake: 'Im lặng chịu đựng một mình vì sợ bị trả thù, hoặc đứng xem cổ vũ/quay video chia sẻ lên mạng xã hội.',
      tip: 'Số điện thoại cần nhớ suốt đời: Tổng đài Quốc gia Bảo vệ Trẻ em miễn phí 24/7 là 111!',
      quiz: {
        q: 'Hành vi nào sau đây CŨNG là một biểu hiện của bạo lực học đường?',
        options: ['Góp ý chân thành giúp bạn tiến bộ', 'Cố tình cô lập, đặt biệt danh xấu và chế giễu bạn trên mạng xã hội', 'Thi đua học tập cùng nhau', 'Nhắc nhở bạn giữ vệ sinh lớp học'],
        correct: 1,
        explain: 'Cô lập và chế giễu trên mạng là hình thức bạo lực tinh thần / bạo lực mạng rất nghiêm trọng.'
      }
    },
    {
      id: 'gdcd-quyen-bon-phan-liem-khiet',
      subject: 'gdcd',
      subjectName: 'GDCD • Lớp 6–9',
      grades: [6, 7, 8, 9],
      keywords: ['quyền trẻ em', 'bổn phận', 'liêm khiết', 'môi trường', 'tệ nạn xã hội', 'tôn trọng sự thật', 'tự lập'],
      title: 'Quyền, Bổn phận học sinh & Phẩm chất Công dân (GDCD 6–9)',
      quick: 'Mỗi học sinh vừa được pháp luật bảo vệ 4 nhóm quyền cơ bản (Sống còn, Bảo vệ, Phát triển, Tham gia), vừa cần rèn luyện các phẩm chất đẹp: Trung thực, Liêm khiết, Tự lập, Bảo vệ môi trường và tránh xa tệ nạn xã hội.',
      simpleAnalogy: 'Quyền và Bổn phận giống như 2 cánh của một chú chim — có đủ cả hai cánh thì em mới bay cao và trở thành công dân tốt được!',
      steps: [
        'Quyền trẻ em (dưới 16 tuổi): Được yêu thương, học tập, vui chơi, chăm sóc sức khỏe và bày tỏ ý kiến.',
        'Bổn phận: Hiếu thảo với ông bà cha mẹ, chăm chỉ học tập, tôn trọng nội quy nhà trường và pháp luật.',
        'Sống liêm khiết & tôn trọng lẽ phải: Trong sạch, không tham lam của người khác, không gian lận quay cóp trong thi cử.',
        'Bảo vệ môi trường & Phòng chống tệ nạn: Phân loại rác, tiết kiệm điện nước; nói KHÔNG tuyệt đối với thuốc lá điện tử, ma túy, cờ bạc.'
      ],
      example: 'Nhặt được chiếc ví rơi ở cổng trường và mang lên nộp phòng Giám thị để trả lại cho người mất là hành động đẹp của đức tính liêm khiết và trung thực.',
      mistake: 'Nghĩ rằng "quyền tự do" nghĩa là muốn làm gì cũng được mà không cần tuân thủ nội quy hay tôn trọng quyền của người khác.',
      tip: 'Khi làm bài tình huống GDCD, luôn trả lời theo 3 bước: (1) Nhận xét hành vi Đúng/Sai; (2) Giải thích vì sao theo đạo đức/pháp luật; (3) Đưa ra cách xử lý văn minh nhất!',
      quiz: {
        q: 'Hành động nào dưới đây thể hiện đức tính LIÊM KHIẾT của học sinh?',
        options: ['Quay cóp bài của bạn để được điểm cao', 'Tự lực làm bài kiểm tra bằng sức học của mình và trả lại đồ nhặt được', 'Nhờ người khác làm hộ bài tập về nhà', 'Chỉ giúp bạn khi bạn cho quà'],
        correct: 1,
        explain: 'Sống liêm khiết là sống trong sạch, không ham lợi bất chính và trung thực trong học tập cũng như đời sống!'
      }
    }
  ];

  // ==========================================================================
  // BỘ TÌM KIẾM THÔNG MINH TIẾNG VIỆT (KHÔNG PHÂN BIỆT DẤU + TỪ ĐỒNG NGHĨA)
  // ==========================================================================

  const SYNONYM_MAP = [
    [/định lí|dinh li/g, 'dinh ly'],
    [/pythagore|pitago/g, 'pytago'],
    [/axít|axit/g, 'acid'],
    [/bazơ|bazo/g, 'base'],
    [/ôxi|oxi/g, 'oxygen'],
    [/oxít|oxit/g, 'oxide'],
    [/vận tốc|van toc/g, 'toc do'],
    [/adn/g, 'dna'],
    [/arn/g, 'rna'],
    [/menden|menđen/g, 'menden'],
    [/ta let|ta lét|talét/g, 'thales'],
    [/vi-et|vi ét|vi-ét/g, 'viet'],
    [/hệ phương trình|he phuong trinh/g, 'he phuong trinh'],
    [/ước chung lớn nhất/g, 'ucln'],
    [/bội chung nhỏ nhất/g, 'bcnn']
  ];

  function normalizeVietnamese(str) {
    let s = String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'd')
      .toLowerCase();
    for (const [pattern, rep] of SYNONYM_MAP) {
      s = s.replace(pattern, rep);
    }
    return s.replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  const STOP_WORDS = new Set([
    'la', 'gi', 'nhu', 'the', 'nao', 'cach', 'lam', 'sao', 'de', 'em', 'cho', 'hoi',
    'giai', 'thich', 'giup', 'voi', 'cua', 'trong', 've', 'mot', 'cac', 'nhung',
    'co', 'khong', 'duoc', 'hay', 'va', 'khi', 'tai', 'vi', 'ban', 'minh', 'toi', 'lop'
  ]);

  function searchKnowledgeBase(query, activeSubject, activeGrade) {
    const normQuery = normalizeVietnamese(query);
    if (!normQuery) return { best: null, related: [] };

    const qTokens = normQuery.split(' ').filter(t => t.length >= 2 && !STOP_WORDS.has(t));
    const scored = [];

    for (const lesson of LESSONS) {
      let score = 0;

      // 1. Khớp từ khóa ưu tiên cao (đã bỏ dấu & đồng nghĩa)
      for (const kw of lesson.keywords) {
        const normKw = normalizeVietnamese(kw);
        if (!normKw) continue;
        if (normQuery === normKw) {
          score += 50;
        } else if (normQuery.includes(normKw)) {
          score += 14 + normKw.length;
        } else if (normKw.includes(normQuery) && normQuery.length >= 4) {
          score += 12;
        }
      }

      // 2. Khớp tiêu đề & nội dung nhanh theo từng từ có nghĩa
      const normTitle = normalizeVietnamese(lesson.title);
      const normQuick = normalizeVietnamese(lesson.quick);
      let tokenHits = 0;
      for (const tok of qTokens) {
        if (normTitle.includes(tok)) {
          score += 6;
          tokenHits++;
        } else if (normQuick.includes(tok)) {
          score += 2.5;
          tokenHits++;
        }
      }

      // Bonus nếu khớp nhiều từ khóa quan trọng cùng lúc
      if (qTokens.length >= 2 && tokenHits >= Math.ceil(qTokens.length * 0.6)) {
        score += 6;
      }

      // 3. Điểm cộng nhỏ nếu đúng môn / đúng lớp đang chọn (chỉ khi đã có điểm khớp nội dung)
      if (score > 0) {
        if (activeSubject && activeSubject !== 'all' && lesson.subject === activeSubject) {
          score += 3;
        }
        const gradeNum = parseInt(activeGrade, 10);
        if (lesson.grades && lesson.grades.includes(gradeNum)) {
          score += 1.5;
        }
        scored.push({ lesson, score });
      }
    }

    scored.sort((a, b) => b.score - a.score);

    const best = scored.length > 0 && scored[0].score >= 10 ? scored[0].lesson : null;
    const related = scored
      .slice(best ? 1 : 0, best ? 4 : 3)
      .filter(s => s.score >= 5)
      .map(s => s.lesson);

    return { best, bestScore: scored[0]?.score || 0, related };
  }

  // Tạo bộ câu hỏi Quiz 5 câu theo Môn và Lớp (trộn câu lý thuyết + câu tự sinh Toán/Hóa)
  function buildQuizSet(subjectId, gradeStr, count = 5) {
    const gradeNum = parseInt(gradeStr, 10);
    let pool = LESSONS.filter(l => l.quiz);

    if (subjectId && subjectId !== 'all') {
      const bySubj = pool.filter(l => l.subject === subjectId);
      if (bySubj.length > 0) pool = bySubj;
    }

    // Ưu tiên đúng lớp trước, sau đó bổ sung thêm từ các lớp khác cùng môn
    const gradeMatched = pool.filter(l => l.grades.includes(gradeNum));
    const others = pool.filter(l => !l.grades.includes(gradeNum));

    const shuffle = arr => [...arr].sort(() => Math.random() - 0.5);
    const ordered = [...shuffle(gradeMatched), ...shuffle(others)];

    const questions = [];
    for (const lesson of ordered) {
      if (questions.length >= count) break;
      questions.push({
        lessonId: lesson.id,
        subjectName: lesson.subjectName,
        q: lesson.quiz.q,
        options: lesson.quiz.options,
        correct: lesson.quiz.correct,
        explain: lesson.quiz.explain
      });
    }

    // Nếu chọn Toán hoặc Tất cả môn, trộn thêm 1 câu tính toán tự sinh ngẫu nhiên cho đa dạng!
    if ((subjectId === 'toan' || subjectId === 'all') && global.GiaSuSolvers) {
      const type = gradeNum === 6 ? 'gcd_lcm' : (gradeNum === 9 ? 'quadratic_eq' : 'linear_eq');
      const gen = global.GiaSuSolvers.generatePracticeExercise(type);
      // Xáo trộn thứ tự đáp án A/B/C/D
      const indexed = gen.options.map((text, idx) => ({ text, isRight: idx === gen.correct }));
      indexed.sort(() => Math.random() - 0.5);
      const dynQ = {
        lessonId: 'dynamic-math',
        subjectName: `Toán học • Thực hành Lớp ${gradeNum}`,
        q: gen.prompt,
        options: indexed.map(o => o.text),
        correct: indexed.findIndex(o => o.isRight),
        explain: gen.explain
      };
      if (questions.length >= count) {
        questions[questions.length - 1] = dynQ;
      } else {
        questions.push(dynQ);
      }
    }

    return questions;
  }

  global.GiaSuKB = {
    SUBJECTS,
    LESSONS,
    normalizeVietnamese,
    searchKnowledgeBase,
    buildQuizSet
  };
})(window);
