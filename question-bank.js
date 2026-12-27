(function (root) {
  'use strict';

  const MECHDRIVE_QUESTION_BANK = {
    // Course 1: Kỹ thuật Cơ khí (50 câu hỏi)
    1: [
      // --- Sức bền vật liệu (10 câu) ---
      {
        topic: 'Sức bền vật liệu',
        question: 'Công thức tính ứng suất pháp trên mặt cắt ngang của thanh thẳng chịu kéo (nén) đúng tâm là:',
        options: ['σ = N / A', 'σ = M / W', 'σ = T / Wp', 'σ = Q / A'],
        answerIndex: 0,
        explanation: 'Khi thanh chịu kéo hoặc nén đúng tâm với lực dọc N trên diện tích mặt cắt ngang A, ứng suất pháp phân bố đều và bằng σ = N / A.'
      },
      {
        topic: 'Sức bền vật liệu',
        question: 'Theo định luật Hooke trong giới hạn đàn hồi khi kéo nén đúng tâm, quan hệ giữa ứng suất pháp σ và biến dạng dài tương đối ε là:',
        options: ['σ = G · ε', 'σ = E · ε', 'σ = E / ε', 'σ = μ · ε'],
        answerIndex: 1,
        explanation: 'Định luật Hooke phát biểu σ = E · ε, trong đó E là mô-đun đàn hồi dọc (mô-đun Young) của vật liệu.'
      },
      {
        topic: 'Sức bền vật liệu',
        question: 'Hệ số Poisson (μ hoặc ν) của vật liệu đẳng hướng biểu thị tỉ số giữa:',
        options: [
          'Ứng suất tiếp và góc trượt',
          'Biến dạng dài tương đối và ứng suất pháp',
          'Trị tuyệt đối biến dạng ngang tương đối và biến dạng dọc tương đối',
          'Mô-đun đàn hồi trượt và mô-đun đàn hồi dọc'
        ],
        answerIndex: 2,
        explanation: 'Hệ số biến dạng ngang Poisson μ = |ε_ngang / ε_dọc|, với vật liệu kim loại thông thường nằm trong khoảng 0,25 đến 0,35.'
      },
      {
        topic: 'Sức bền vật liệu',
        question: 'Ứng suất tiếp cực đại τ_max trên mặt cắt ngang hình tròn đường kính d chịu xoắn thuần túy bởi mô-men xoắn T là:',
        options: ['τ_max = T / (πd³ / 32)', 'τ_max = T / (πd³ / 16)', 'τ_max = T / (πd² / 4)', 'τ_max = 16T / (πd²)'],
        answerIndex: 1,
        explanation: 'Mô-men chống xoắn của mặt cắt tròn đặc là W_p = πd³/16, do đó τ_max = T / W_p = 16T / (πd³).'
      },
      {
        topic: 'Sức bền vật liệu',
        question: 'Mô-men quán tính đối với trục trung hòa x đi qua trọng tâm của tiết diện hình chữ nhật có bề rộng b và chiều cao h là:',
        options: ['I_x = b·h² / 6', 'I_x = b·h³ / 3', 'I_x = b·h³ / 12', 'I_x = b³·h / 12'],
        answerIndex: 2,
        explanation: 'Tiết diện chữ nhật rộng b, cao h có mô-men quán tính trục trung tâm nằm ngang I_x = b·h³/12 và mô-men chống uốn W_x = b·h²/6.'
      },
      {
        topic: 'Sức bền vật liệu',
        question: 'Trong bài toán uốn phẳng thuần túy, ứng suất pháp cực đại tại mép ngoài cùng của mặt cắt ngang được tính bằng:',
        options: ['σ_max = |M_max| · W_x', 'σ_max = |M_max| / I_x', 'σ_max = |M_max| / W_x', 'σ_max = |Q_max| / A'],
        answerIndex: 2,
        explanation: 'Theo công thức Navier σ = (M_x / I_x)·y, giá trị cực đại đạt tại mép xa trục trung hòa nhất (y_max), tức σ_max = |M_max| / W_x với W_x = I_x / y_max.'
      },
      {
        topic: 'Sức bền vật liệu',
        question: 'Biểu thức ứng suất tương đương theo thuyết bền 3 (thuyết ứng suất tiếp lớn nhất - Tresca) tại điểm chịu trạng thái ứng suất phẳng có σ và τ là:',
        options: ['σ_tđ3 = √(σ² + 3τ²)', 'σ_tđ3 = √(σ² + 4τ²)', 'σ_tđ3 = σ + τ', 'σ_tđ3 = √(σ² + τ²)'],
        answerIndex: 1,
        explanation: 'Theo thuyết bền ứng suất tiếp cực đại (Tresca), khi chỉ có σ và τ trên mặt cắt (thường gặp ở trục chịu uốn xoắn đồng thời), σ_tđ3 = √(σ² + 4τ²) ≤ [σ].'
      },
      {
        topic: 'Sức bền vật liệu',
        question: 'Lực tới hạn P_th gây mất ổn định đàn hồi cho thanh thẳng mảnh chịu nén (công thức Euler) được tính theo công thức:',
        options: [
          'P_th = π² · E · I_min / (μ · l)²',
          'P_th = π · E · A / (μ · l)',
          'P_th = E · I_min / l²',
          'P_th = 4π² · E · A / l²'
        ],
        answerIndex: 0,
        explanation: 'Công thức Euler: P_th = π²·E·I_min / (μ·l)², trong đó I_min là mô-men quán tính chính trung tâm nhỏ nhất và μ là hệ số chiều dài tính toán phụ thuộc liên kết hai đầu.'
      },
      {
        topic: 'Sức bền vật liệu',
        question: 'Công thức Euler tính lực tới hạn mất ổn định chỉ có hiệu lực khi độ mảnh λ của thanh thỏa mãn điều kiện nào?',
        options: ['λ < λ_0', 'λ = 0', 'λ ≥ λ_0', 'λ ≤ 10'],
        answerIndex: 2,
        explanation: 'Công thức Euler chỉ đúng trong miền đàn hồi, tức ứng suất tới hạn σ_th ≤ σ_tl (giới hạn tỉ lệ), tương ứng độ mảnh λ ≥ λ_0 = π√(E / σ_tl).'
      },
      {
        topic: 'Sức bền vật liệu',
        question: 'Trên đoạn dầm chịu tải trọng phân bố đều q = const (khác 0), đường biểu đồ mô-men uốn M_x có dạng:',
        options: ['Đường thẳng nằm ngang', 'Đường thẳng xiên góc', 'Đường parabol bậc hai', 'Đường parabol bậc ba'],
        answerIndex: 2,
        explanation: 'Vì dQ_y/dz = ±q và dM_x/dz = Q_y, khi q là hằng số thì Q_y là hàm bậc nhất và M_x là hàm bậc hai (parabol).'
      },

      // --- Vẽ kỹ thuật & AutoCAD (10 câu) ---
      {
        topic: 'Vẽ kỹ thuật CAD',
        question: 'Theo tiêu chuẩn TCVN 7285:2003 (ISO 5455), dãy tỉ lệ thu nhỏ tiêu chuẩn trên bản vẽ kỹ thuật gồm:',
        options: ['1:2, 1:5, 1:10', '1:3, 1:7, 1:12', '2:1, 5:1, 10:1', '1:1.5, 1:2.5, 1:4'],
        answerIndex: 0,
        explanation: 'Tỉ lệ thu nhỏ chuẩn là 1:2, 1:5, 1:10 (và bội số của 10 như 1:20, 1:50...); còn 2:1, 5:1, 10:1 là tỉ lệ phóng to.'
      },
      {
        topic: 'Vẽ kỹ thuật CAD',
        question: 'Trên bản vẽ kỹ thuật cơ khí, loại nét nào dùng để vẽ đường kích thước, đường gióng và đường gạch mặt cắt?',
        options: ['Nét liền đậm', 'Nét liền mảnh', 'Nét đứt mảnh', 'Nét chấm gạch mảnh'],
        answerIndex: 1,
        explanation: 'Theo TCVN 8-24, nét liền mảnh được dùng cho đường gióng, đường kích thước, đường dẫn chú thích và các đường gạch vật liệu trên mặt cắt.'
      },
      {
        topic: 'Vẽ kỹ thuật CAD',
        question: 'Nét đứt mảnh trên bản vẽ kỹ thuật được dùng để biểu diễn:',
        options: ['Đường tâm, trục đối xứng', 'Cạnh thấy, đường bao thấy', 'Cạnh khuất, đường bao khuất', 'Đường giới hạn hình cắt riêng phần'],
        answerIndex: 2,
        explanation: 'Nét đứt mảnh biểu diễn các cạnh khuất và đường bao khuất của vật thể; nét chấm gạch mảnh biểu diễn đường tâm, trục đối xứng.'
      },
      {
        topic: 'Vẽ kỹ thuật CAD',
        question: 'Trong phương pháp chiếu góc thứ nhất (ISO-E / TCVN), hình chiếu bằng được đặt ở vị trí nào so với hình chiếu đứng?',
        options: ['Phía trên hình chiếu đứng', 'Phía dưới hình chiếu đứng', 'Bên trái hình chiếu đứng', 'Bên phải hình chiếu đứng'],
        answerIndex: 1,
        explanation: 'Theo phương pháp chiếu góc thứ nhất, nhìn từ trên xuống chiếu lên mặt phẳng bằng nằm dưới vật thể nên hình chiếu bằng đặt ngay phía dưới hình chiếu đứng.'
      },
      {
        topic: 'Vẽ kỹ thuật CAD',
        question: 'Ký hiệu ren "M20 × 1.5" trên bản vẽ cơ khí có ý nghĩa là gì?',
        options: [
          'Ren hình thang, đường kính ngoài 20 mm, bước ren 1.5 mm',
          'Ren hệ mét, đường kính danh nghĩa 20 mm, bước ren nhỏ 1.5 mm',
          'Ren ống trụ, đường kính trong 20 mm, chiều dài ren 1.5 inch',
          'Ren hệ mét, đường kính 20 mm, gồm 1.5 đầu mối'
        ],
        answerIndex: 1,
        explanation: 'Ký hiệu "M" chỉ ren hệ mét; 20 là đường kính danh nghĩa (mm); "× 1.5" ghi rõ bước ren tinh 1.5 mm (ren bước lớn thường không ghi bước).'
      },
      {
        topic: 'Vẽ kỹ thuật CAD',
        question: 'Trong phần mềm AutoCAD, lệnh FILLET (phím tắt F) có chức năng:',
        options: [
          'Vát mép góc giữa hai đoạn thẳng',
          'Bo tròn góc nối giữa hai đối tượng theo bán kính R',
          'Sao chép đối tượng theo mảng tròn',
          'Kéo giãn đối tượng đến đường biên'
        ],
        answerIndex: 1,
        explanation: 'Lệnh FILLET dùng để bo tròn góc bằng cung tròn bán kính R (nếu R = 0 sẽ nối góc vuông sắc cạnh); vát mép dùng lệnh CHAMFER.'
      },
      {
        topic: 'Vẽ kỹ thuật CAD',
        question: 'Trong AutoCAD, lệnh OFFSET (phím tắt O) dùng để:',
        options: [
          'Di chuyển đối tượng sang tọa độ mới',
          'Tạo đối tượng mới song song hoặc đồng tâm cách đối tượng gốc một khoảng cho trước',
          'Cắt bỏ phần thừa của đối tượng giao nhau',
          'Phóng to hoặc thu nhỏ đối tượng theo tỉ lệ'
        ],
        answerIndex: 1,
        explanation: 'OFFSET tạo bản sao song song (với đường thẳng/polyline) hoặc đồng tâm (với đường tròn/cung tròn) theo khoảng cách nhập vào.'
      },
      {
        topic: 'Vẽ kỹ thuật CAD',
        question: 'Phím chức năng F8 trong AutoCAD dùng để bật/tắt chế độ nào?',
        options: ['OSNAP (bắt điểm đối tượng)', 'GRID (lưới tọa độ)', 'ORTHO (ràng buộc vẽ thẳng đứng / nằm ngang)', 'POLAR (bắt góc cực)'],
        answerIndex: 2,
        explanation: 'F8 bật/tắt chế độ ORTHO, giúp con trỏ chỉ di chuyển theo phương ngang (0°/180°) hoặc phương thẳng đứng (90°/270°).'
      },
      {
        topic: 'Vẽ kỹ thuật CAD',
        question: 'Trong AutoCAD, lệnh TRIM (TR) thực hiện thao tác gì?',
        options: [
          'Kéo dài đối tượng chạm tới đường biên',
          'Cắt xén phần thừa của đối tượng dựa theo các cạnh cắt',
          'Chia một đối tượng thành nhiều đoạn bằng nhau',
          'Phá vỡ khối Block thành các nét đơn lẻ'
        ],
        answerIndex: 1,
        explanation: 'TRIM cắt bỏ phần đối tượng nằm quá đường giao/biên cắt; ngược lại, EXTEND (EX) dùng để kéo dài đối tượng đến biên.'
      },
      {
        topic: 'Vẽ kỹ thuật CAD',
        question: 'Khi biểu diễn vật thể đối xứng bằng hình cắt bán phần (nửa hình chiếu - nửa hình cắt), ranh giới phân cách giữa hai nửa là:',
        options: ['Nét liền đậm', 'Nét lượn sóng', 'Nét chấm gạch mảnh (trục đối xứng)', 'Nét đứt mảnh'],
        answerIndex: 2,
        explanation: 'Hình cắt bán phần ghép một nửa hình chiếu và một nửa hình cắt dọc theo trục đối xứng, do đó ranh giới là nét chấm gạch mảnh.'
      },

      // --- CNC / Chế tạo máy (10 câu) ---
      {
        topic: 'CNC / Chế tạo máy',
        question: 'Trong lập trình phay/tiện CNC chuẩn ISO (Fanuc), mã lệnh G00 biểu thị:',
        options: [
          'Nội suy đường thẳng cắt gọt theo lượng chạy dao F',
          'Chạy dao nhanh không cắt gọt đến vị trí định trước',
          'Nội suy cung tròn cùng chiều kim đồng hồ',
          'Dừng chương trình tạm thời'
        ],
        answerIndex: 1,
        explanation: 'G00 là lệnh chạy dao nhanh (Rapid positioning) với tốc độ tối đa của máy để định vị dao khi không cắt gọt.'
      },
      {
        topic: 'CNC / Chế tạo máy',
        question: 'Mã lệnh G01 trong lập trình CNC thực hiện chức năng:',
        options: [
          'Chạy dao nhanh về gốc máy',
          'Nội suy đường thẳng có cắt gọt với tốc độ tiến dao F',
          'Nội suy cung tròn ngược chiều kim đồng hồ',
          'Bù bán kính dao bên trái'
        ],
        answerIndex: 1,
        explanation: 'G01 là lệnh nội suy tuyến tính (Linear interpolation), di chuyển dao theo đường thẳng với tốc độ cắt F đã khai báo.'
      },
      {
        topic: 'CNC / Chế tạo máy',
        question: 'Trong lập trình CNC, cặp mã lệnh G02 và G03 lần lượt dùng để nội suy cung tròn theo chiều:',
        options: [
          'G02 ngược chiều kim đồng hồ; G03 cùng chiều kim đồng hồ',
          'G02 cùng chiều kim đồng hồ; G03 ngược chiều kim đồng hồ',
          'Cả hai đều cùng chiều kim đồng hồ trên các mặt phẳng khác nhau',
          'G02 là ren trụ; G03 là ren côn'
        ],
        answerIndex: 1,
        explanation: 'Theo quy ước chuẩn ISO/Fanuc, G02 là nội suy cung tròn cùng chiều kim đồng hồ (CW) và G03 là ngược chiều kim đồng hồ (CCW).'
      },
      {
        topic: 'CNC / Chế tạo máy',
        question: 'Mã lệnh M03 trong chương trình gia công CNC có ý nghĩa:',
        options: [
          'Dừng trục chính',
          'Bật tưới nguội',
          'Quay trục chính thuận chiều kim đồng hồ (CW)',
          'Thay dao tự động'
        ],
        answerIndex: 2,
        explanation: 'M03 khởi động trục chính quay thuận chiều kim đồng hồ; M04 quay ngược chiều; M05 dừng trục chính.'
      },
      {
        topic: 'CNC / Chế tạo máy',
        question: 'Sự khác nhau giữa mã lệnh G90 và G91 trong lập trình CNC là:',
        options: [
          'G90 là hệ inch; G91 là hệ mét',
          'G90 lập trình theo tọa độ tuyệt đối; G91 lập trình theo tọa độ tương đối (tăng dần)',
          'G90 là tốc độ cắt không đổi; G91 là số vòng quay không đổi',
          'G90 hủy chu trình khoan; G91 gọi chu trình taro'
        ],
        answerIndex: 1,
        explanation: 'G90 tính tọa độ các điểm so với gốc tọa độ phôi (WCS), còn G91 tính lượng dịch chuyển so với vị trí hiện tại của dao.'
      },
      {
        topic: 'CNC / Chế tạo máy',
        question: 'Công thức tính tốc độ cắt v (m/phút) khi tiện trụ ngoài đường kính D (mm) với số vòng quay trục chính n (vòng/phút) là:',
        options: ['v = (π · D · n) / 1000', 'v = (1000 · n) / (π · D)', 'v = π · D · n', 'v = (D · n) / 1000'],
        answerIndex: 0,
        explanation: 'Chu vi đường tròn cắt là π·D (mm), chia 1000 để đổi sang mét, nhân số vòng quay n (vòng/phút) được v = π·D·n / 1000 (m/phút).'
      },
      {
        topic: 'CNC / Chế tạo máy',
        question: 'Theo nguyên tắc 6 điểm định vị khi gá đặt chi tiết gia công trên đồ gá, số bậc tự do tối đa cần khống chế của một vật rắn tự do là:',
        options: ['3 bậc tự do', '4 bậc tự do', '6 bậc tự do', '8 bậc tự do'],
        answerIndex: 2,
        explanation: 'Vật rắn trong không gian 3D có 6 bậc tự do: 3 tịnh tiến dọc theo Ox, Oy, Oz và 3 quay quanh Ox, Oy, Oz.'
      },
      {
        topic: 'CNC / Chế tạo máy',
        question: 'Hiện tượng "siêu định vị" khi gá đặt chi tiết gia công xảy ra khi:',
        options: [
          'Chi tiết chưa được khống chế đủ 6 bậc tự do cần thiết',
          'Một bậc tự do bị khống chế trùng lặp bởi nhiều hơn một điểm tỳ',
          'Lực kẹp chặt lớn hơn lực cắt',
          'Dùng mặt phẳng thô làm chuẩn định vị tinh'
        ],
        answerIndex: 1,
        explanation: 'Siêu định vị xảy ra khi một bậc tự do bị khống chế nhiều lần bởi các chốt tỳ khác nhau, gây bấp bênh, sai số gá đặt hoặc không lắp được phôi vào đồ gá.'
      },
      {
        topic: 'CNC / Chế tạo máy',
        question: 'Vai trò chính của góc sau α trên phần cắt của dao tiện là:',
        options: [
          'Làm thoát phoi dễ dàng hơn trên mặt trước',
          'Giảm ma sát giữa mặt sau của dao và bề mặt chi tiết đã gia công',
          'Tăng góc mũi dao để chịu va đập',
          'Chia phoi thành các đoạn ngắn'
        ],
        answerIndex: 1,
        explanation: 'Góc sau α là góc giữa mặt sau dao và mặt phẳng cắt, giúp mặt sau không cọ xát vào bề mặt vừa cắt của chi tiết.'
      },
      {
        topic: 'CNC / Chế tạo máy',
        question: 'Trong các nguyên công gia công lỗ, nguyên công Doa (Reaming) thường dùng để:',
        options: [
          'Khoan mồi lỗ trên phôi đặc',
          'Gia công thô lỗ đúc lớn',
          'Gia công tinh lỗ đạt cấp chính xác cao (IT7–IT8) và độ nhám bề mặt thấp',
          'Cắt rãnh then hoa bên trong lỗ'
        ],
        answerIndex: 2,
        explanation: 'Dao doa có nhiều lưỡi cắt, lượng dư gia công nhỏ, dùng sau bước khoan/khoét để nâng cao độ chính xác kích thước, hình dáng và độ nhẵn bóng bề mặt lỗ.'
      },

      // --- Dung sai & Lắp ghép (10 câu) ---
      {
        topic: 'Dung sai lắp ghép',
        question: 'Lắp ghép H7/g6 trong hệ thống lỗ cơ bản thuộc nhóm lắp ghép nào?',
        options: ['Lắp có độ dôi', 'Lắp trung gian', 'Lắp có độ hở', 'Lắp không tháo được'],
        answerIndex: 2,
        explanation: 'Trong hệ thống lỗ cơ bản H, trục có sai lệch cơ bản g nằm hoàn toàn phía dưới đường không (es < 0 = EI), nên H7/g6 luôn là lắp có độ hở (độ hở nhỏ).'
      },
      {
        topic: 'Dung sai lắp ghép',
        question: 'Lắp ghép H7/p6 theo tiêu chuẩn TCVN / ISO thuộc loại lắp ghép nào?',
        options: ['Lắp có độ hở lớn', 'Lắp có độ dôi', 'Lắp lỏng tự do', 'Lắp trượt chính xác'],
        answerIndex: 1,
        explanation: 'Các trục có ký hiệu từ p đến zc có sai lệch dưới ei dương lớn hơn sai lệch trên ES của lỗ H7, tạo thành lắp có độ dôi.'
      },
      {
        topic: 'Dung sai lắp ghép',
        question: 'Đặc điểm của lỗ cơ bản (ký hiệu H) trong hệ thống lắp ghép là:',
        options: [
          'Sai lệch trên ES = 0',
          'Sai lệch dưới EI = 0',
          'Dung sai IT = 0',
          'Kích thước danh nghĩa luôn bằng kích thước thực'
        ],
        answerIndex: 1,
        explanation: 'Lỗ cơ bản H có sai lệch cơ bản là sai lệch dưới EI = 0, miền dung sai nằm hoàn toàn phía trên đường kích thước danh nghĩa.'
      },
      {
        topic: 'Dung sai lắp ghép',
        question: 'Đặc điểm của trục cơ bản (ký hiệu h) trong hệ thống lắp ghép là:',
        options: [
          'Sai lệch trên es = 0',
          'Sai lệch dưới ei = 0',
          'es = +IT/2',
          'ei = +IT'
        ],
        answerIndex: 0,
        explanation: 'Trục cơ bản h có sai lệch cơ bản là sai lệch trên es = 0, miền dung sai nằm hoàn toàn phía dưới đường không.'
      },
      {
        topic: 'Dung sai lắp ghép',
        question: 'Trị số dung sai IT của một kích thước lỗ được tính từ sai lệch giới hạn trên ES và sai lệch giới hạn dưới EI theo công thức:',
        options: ['IT = ES + EI', 'IT = ES - EI', 'IT = (ES + EI) / 2', 'IT = |EI|'],
        answerIndex: 1,
        explanation: 'Dung sai là hiệu đại số giữa kích thước giới hạn lớn nhất và nhỏ nhất, bằng ES - EI (luôn dương).'
      },
      {
        topic: 'Dung sai lắp ghép',
        question: 'Thông số độ nhám bề mặt Ra (Roughness average) được định nghĩa là:',
        options: [
          'Khoảng cách từ đỉnh cao nhất đến đáy thấp nhất của prôfin',
          'Sai lệch trung bình số học của các giá trị tuyệt đối khoảng cách từ các điểm prôfin đến đường trung bình trong chiều dài chuẩn',
          'Bước trung bình của các mấp mô tế vi',
          'Chiều cao mấp mô theo 10 điểm'
        ],
        answerIndex: 1,
        explanation: 'Ra là sai lệch trung bình số học của prôfin, thông số phổ biến nhất đánh giá độ nhám bề mặt chi tiết máy (đơn vị μm).'
      },
      {
        topic: 'Dung sai lắp ghép',
        question: 'Trong dung sai hình học (GD&T), ký hiệu hình tròn có hai vòng tròn đồng tâm (◎) biểu thị yêu cầu kỹ thuật nào?',
        options: ['Độ tròn', 'Độ trụ', 'Độ đồng tâm / đồng trục', 'Độ đảo hướng tâm'],
        answerIndex: 2,
        explanation: 'Ký hiệu ◎ là độ đồng tâm/đồng trục; ○ là độ tròn; ↗ là độ đảo đơn; ⊥ là độ vuông góc.'
      },
      {
        topic: 'Dung sai lắp ghép',
        question: 'Trong bài toán chuỗi kích thước công nghệ hoặc lắp ghép, "khâu khép kín" là:',
        options: [
          'Khâu có kích thước nhỏ nhất trong chuỗi',
          'Khâu được gia công đầu tiên',
          'Khâu hình thành sau cùng phụ thuộc vào các khâu thành phần khác',
          'Khâu luôn là khâu tăng'
        ],
        answerIndex: 2,
        explanation: 'Khâu khép kín là khâu kết quả (như khe hở lắp ghép hoặc kích thước còn lại sau khi gia công các kích thước khác), sai số của nó bằng tổng ảnh hưởng sai số các khâu thành phần.'
      },
      {
        topic: 'Dung sai lắp ghép',
        question: 'Một thước cặp cơ khí có độ chính xác (du xích) 0.02 mm thường chia du xích thành bao nhiêu vạch đều nhau ứng với 49 mm trên thước chính?',
        options: ['10 vạch', '20 vạch', '25 vạch', '50 vạch'],
        answerIndex: 3,
        explanation: 'Với 50 khoảng chia trên du xích dài 49 mm, mỗi khoảng trên du xích bằng 0.98 mm, hiệu với 1 mm trên thước chính là 1 - 0.98 = 0.02 mm.'
      },
      {
        topic: 'Dung sai lắp ghép',
        question: 'Panme đo ngoài cơ khí chuẩn (0–25 mm) có bước ren trục đo 0.5 mm và ống quay chia 50 vạch thì giá trị một vạch chia là:',
        options: ['0.1 mm', '0.05 mm', '0.02 mm', '0.01 mm'],
        answerIndex: 3,
        explanation: 'Khi ống quay xoay 1 vòng (50 vạch), đầu đo tiến 0.5 mm; vậy 1 vạch ứng với 0.5 / 50 = 0.01 mm.'
      },

      // --- Chi tiết máy (10 câu) ---
      {
        topic: 'Chi tiết máy',
        question: 'Trong bộ truyền đai ma sát, hiện tượng "trượt đàn hồi" xảy ra vì nguyên nhân nào?',
        options: [
          'Do đai bị trùng khi chưa căng ban đầu',
          'Do sự biến dạng đàn hồi thay đổi của dây đai khi đi từ nhánh dẫn (lực căng F1) sang nhánh bị dẫn (lực căng F2)',
          'Do vận tốc vòng quá nhỏ',
          'Do bánh đai bị gỉ sét'
        ],
        answerIndex: 1,
        explanation: 'Trượt đàn hồi là hiện tượng tất yếu khi bộ truyền đai truyền tải trọng (F1 > F2), làm độ giãn dài của đai thay đổi trên cung ôm bánh đai.'
      },
      {
        topic: 'Chi tiết máy',
        question: 'Khi thiết kế bộ truyền xích con lăn, số răng đĩa xích nhỏ z1 thường được chọn là số lẻ (trong khi số mắt xích là số chẵn) nhằm mục đích:',
        options: [
          'Giảm tiếng ồn va đập xuống bằng 0',
          'Để các mắt xích và răng đĩa xích ăn khớp luân phiên, giúp mòn đều',
          'Tăng tỉ số truyền tức thời',
          'Giảm khối lượng đĩa xích'
        ],
        answerIndex: 1,
        explanation: 'Số răng lẻ kết hợp số mắt xích chẵn là hai số nguyên tố cùng nhau, tránh hiện tượng một mắt xích luôn ăn khớp lặp lại với cùng một răng.'
      },
      {
        topic: 'Chi tiết máy',
        question: 'Điều kiện ăn khớp đúng của hai bánh răng trụ răng thẳng thân khai là:',
        options: [
          'Cùng đường kính vòng chia d1 = d2',
          'Cùng mô-đun m1 = m2 = m và cùng góc prôfin α1 = α2 = α',
          'Tổng số răng z1 + z2 phải là số chẵn',
          'Cùng chiều rộng vành răng b1 = b2'
        ],
        answerIndex: 1,
        explanation: 'Hai bánh răng thân khai ăn khớp đúng khi bước răng trên vòng cơ sở bằng nhau, tức là cùng mô-đun pháp m và cùng góc ăn khớp α.'
      },
      {
        topic: 'Chi tiết máy',
        question: 'Số răng tối thiểu z_min để bánh răng trụ răng thẳng tiêu chuẩn (α = 20°, h_a* = 1, không dịch chỉnh) không bị cắt chân răng là:',
        options: ['12 răng', '14 răng', '17 răng', '21 răng'],
        answerIndex: 2,
        explanation: 'Theo công thức z_min = 2·h_a* / sin²α, với h_a* = 1 và α = 20° thì z_min = 2 / sin²(20°) ≈ 17.1, lấy z_min = 17.'
      },
      {
        topic: 'Chi tiết máy',
        question: 'Ưu điểm nổi bật của bộ truyền trục vít – bánh vít so với bộ truyền bánh răng trụ thông thường là:',
        options: [
          'Hiệu suất truyền động rất cao (trên 98%)',
          'Tỉ số truyền rất lớn trong một cấp, làm việc êm và có thể tự hãm',
          'Không sinh nhiệt khi làm việc',
          'Chế tạo bánh vít bằng gang xám rẻ tiền cho mọi tải trọng'
        ],
        answerIndex: 1,
        explanation: 'Bộ truyền trục vít đạt tỉ số truyền lớn (10–80) gọn nhẹ, êm, và có tính tự hãm khi góc nâng ren nhỏ hơn góc ma sát tương đương.'
      },
      {
        topic: 'Chi tiết máy',
        question: 'Góc đỉnh prôfin của ren hệ mét tam giác đều theo tiêu chuẩn là:',
        options: ['45°', '55°', '60°', '30°'],
        answerIndex: 2,
        explanation: 'Ren hệ mét (M) có prôfin tam giác đều với góc đỉnh 60°; ren hệ Anh (Whitworth) có góc 55°; ren hình thang là 30°.'
      },
      {
        topic: 'Chi tiết máy',
        question: 'Trong công thức tính tuổi thọ danh định của ổ lăn L_10 = (C / P)^p (triệu vòng quay), giá trị số mũ p bằng bao nhiêu đối với ổ bi và ổ đũa?',
        options: [
          'p = 2 cho ổ bi; p = 3 cho ổ đũa',
          'p = 3 cho ổ bi; p = 10/3 cho ổ đũa',
          'p = 10/3 cho ổ bi; p = 3 cho ổ đũa',
          'p = 1 cho cả hai loại'
        ],
        answerIndex: 1,
        explanation: 'Ổ bi tiếp xúc điểm có p = 3, còn ổ đũa tiếp xúc đường có p = 10/3 ≈ 3.33.'
      },
      {
        topic: 'Chi tiết máy',
        question: 'Ổ lăn có ký hiệu hai chữ số cuối cùng là "04" (ví dụ 6204) có đường kính lỗ trong d bằng:',
        options: ['4 mm', '10 mm', '20 mm', '40 mm'],
        answerIndex: 2,
        explanation: 'Với mã ổ từ 04 trở lên, đường kính lỗ trong d = 2 chữ số cuối × 5 mm. Do đó 04 × 5 = 20 mm.'
      },
      {
        topic: 'Chi tiết máy',
        question: 'Chức năng chính của khớp nối an toàn (ví dụ khớp nối chốt cắt hoặc khớp nối ma sát) trong hệ thống dẫn động là:',
        options: [
          'Tăng tốc độ quay của trục bị dẫn',
          'Ngắt truyền động hoặc trượt khi mô-men tải vượt quá giới hạn cho phép để bảo vệ máy',
          'Biến đổi chuyển động quay thành tịnh tiến',
          'Làm kín dầu bôi trơn cho hộp giảm tốc'
        ],
        answerIndex: 1,
        explanation: 'Khớp nối an toàn giới hạn mô-men xoắn truyền qua, giúp tránh gãy vỡ trục, bánh răng hay cháy động cơ khi gặp sự cố kẹt tải.'
      },
      {
        topic: 'Chi tiết máy',
        question: 'Sự khác biệt cơ bản giữa "trục tâm" và "trục truyền" trong thiết kế chi tiết máy là:',
        options: [
          'Trục tâm chỉ chịu mô-men xoắn; trục truyền chỉ chịu uốn',
          'Trục tâm chỉ chịu mô-men uốn (không truyền mô-men xoắn); trục truyền chịu cả uốn và xoắn',
          'Trục tâm luôn quay cùng bánh xe; trục truyền luôn đứng yên',
          'Trục tâm bắt buộc làm rỗng; trục truyền bắt buộc làm đặc'
        ],
        answerIndex: 1,
        explanation: 'Trục tâm (như trục bánh xe lửa, trục ròng rọc) chỉ đỡ các chi tiết quay và chịu uốn, còn trục truyền (như trục hộp số) vừa đỡ vừa truyền mô-men xoắn.'
      }
    ],

    // Course 2: Cơ - Điện - Điện tử (50 câu hỏi)
    2: [
      // --- Mạch điện (10 câu) ---
      {
        topic: 'Mạch điện',
        question: 'Định luật Kirchhoff 1 (KCL - Định luật dòng điện tại nút) phát biểu rằng:',
        options: [
          'Tổng đại số các điện áp dọc theo một vòng kín bằng 0',
          'Tổng đại số các dòng điện đi vào và đi ra tại một nút bất kỳ bằng 0',
          'Dòng điện tỉ lệ nghịch với điện áp trên điện trở',
          'Công suất tiêu thụ bằng tổng công suất phản kháng'
        ],
        answerIndex: 1,
        explanation: 'Theo KCL (bảo toàn điện tích), tại mọi nút mạch điện, tổng dòng điện đi vào nút luôn bằng tổng dòng điện đi ra khỏi nút (∑I = 0).'
      },
      {
        topic: 'Mạch điện',
        question: 'Định luật Kirchhoff 2 (KVL - Định luật điện áp vòng) phát biểu:',
        options: [
          'Tổng đại số các điện áp trên các nhánh dọc theo một vòng kín bất kỳ tại mọi thời điểm bằng 0',
          'Tổng dòng điện trong mạch nối tiếp bằng 0',
          'Điện áp trên tụ điện thay đổi đột ngột được',
          'Tổng trở các nhánh song song bằng tổng đại số từng nhánh'
        ],
        answerIndex: 0,
        explanation: 'KVL dựa trên bảo toàn năng lượng: đi hết một vòng kín trong mạch điện thì tổng đại số các sụt áp và sức điện động bằng 0 (∑U = 0).'
      },
      {
        topic: 'Mạch điện',
        question: 'Tổng trở Z của đoạn mạch xoay chiều R-L-C mắc nối tiếp được tính theo công thức:',
        options: [
          'Z = R + X_L + X_C',
          'Z = √(R² + (X_L - X_C)²)',
          'Z = √(R² + X_L² + X_C²)',
          'Z = R / (X_L - X_C)'
        ],
        answerIndex: 1,
        explanation: 'Cảm kháng X_L và dung kháng X_C ngược pha nhau 180°, nên tổng trở mạch RLC nối tiếp là Z = √(R² + (X_L - X_C)²).'
      },
      {
        topic: 'Mạch điện',
        question: 'Điều kiện để xảy ra cộng hưởng điện áp trong mạch R-L-C nối tiếp là:',
        options: ['R = X_L', 'X_L = X_C (tức ω = 1/√(LC))', 'X_L = 2·X_C', 'R = 0'],
        answerIndex: 1,
        explanation: 'Khi X_L = X_C (ωL = 1/(ωC)), phần ảo của tổng trở triệt tiêu, tổng trở đạt cực tiểu Z = R, dòng điện đạt cực đại và cùng pha với điện áp nguồn.'
      },
      {
        topic: 'Mạch điện',
        question: 'Trong mạch điện xoay chiều hình sin một pha, công suất tác dụng P (đơn vị Watt) được tính bằng:',
        options: ['P = U · I', 'P = U · I · sinφ', 'P = U · I · cosφ', 'P = U · I · tanφ'],
        answerIndex: 2,
        explanation: 'Công suất tác dụng P = U·I·cosφ (W), trong đó U, I là giá trị hiệu dụng và φ là góc lệch pha giữa điện áp và dòng điện.'
      },
      {
        topic: 'Mạch điện',
        question: 'Để nâng cao hệ số công suất cosφ cho phụ tải cảm (như động cơ không đồng bộ) trong lưới điện công nghiệp, người ta thường:',
        options: [
          'Mắc nối tiếp thêm điện trở thuần',
          'Mắc song song tụ điện bù với phụ tải',
          'Mắc nối tiếp thêm cuộn cảm',
          'Giảm điện áp nguồn cấp'
        ],
        answerIndex: 1,
        explanation: 'Tụ điện phát ra công suất phản kháng dung tính bù lại công suất phản kháng cảm tính của động cơ, làm giảm góc φ và tăng cosφ.'
      },
      {
        topic: 'Mạch điện',
        question: 'Trong hệ thống điện ba pha đối xứng đấu hình Sao (Y), quan hệ giữa điện áp dây U_d và điện áp pha U_p là:',
        options: ['U_d = U_p', 'U_d = √3 · U_p', 'U_d = U_p / √3', 'U_d = 3 · U_p'],
        answerIndex: 1,
        explanation: 'Khi đấu Sao đối xứng, dòng điện dây bằng dòng điện pha (I_d = I_p), còn điện áp dây lớn hơn điện áp pha √3 lần (ví dụ 380V / 220V).'
      },
      {
        topic: 'Mạch điện',
        question: 'Trong hệ thống điện ba pha đối xứng đấu hình Tam giác (Δ), quan hệ giữa dòng điện dây I_d và dòng điện pha I_p là:',
        options: ['I_d = I_p', 'I_d = √3 · I_p', 'I_d = I_p / √3', 'I_d = 2 · I_p'],
        answerIndex: 1,
        explanation: 'Khi đấu Tam giác đối xứng, điện áp dây bằng điện áp pha (U_d = U_p), còn dòng điện dây lớn hơn dòng điện pha √3 lần (I_d = √3 · I_p).'
      },
      {
        topic: 'Mạch điện',
        question: 'Định lý Thévenin cho phép thay thế một mạng một cửa tuyến tính bất kỳ bằng:',
        options: [
          'Một nguồn dòng lý tưởng nối tiếp điện trở',
          'Một nguồn áp lý tưởng U_th mắc nối tiếp với một tổng trở tương đương Z_th',
          'Một tụ điện mắc song song cuộn cảm',
          'Một biến áp cách ly lý tưởng'
        ],
        answerIndex: 1,
        explanation: 'Mạch tương đương Thévenin gồm nguồn áp hở mạch U_oc = U_th mắc nối tiếp với tổng trở nhìn từ hai đầu cửa khi triệt tiêu các nguồn độc lập.'
      },
      {
        topic: 'Mạch điện',
        question: 'Hằng số thời gian τ đặc trưng cho tốc độ quá độ nạp/xả của mạch R-C nối tiếp là:',
        options: ['τ = R / C', 'τ = C / R', 'τ = R · C', 'τ = √(R · C)'],
        answerIndex: 2,
        explanation: 'Hằng số thời gian mạch RC là τ = R·C (giây); sau khoảng thời gian t = 5τ quá trình quá độ coi như kết thúc (đạt ~99.3%).'
      },

      // --- Điện tử công suất (10 câu) ---
      {
        topic: 'Điện tử công suất',
        question: 'Điều kiện để mở dẫn một Thyristor (SCR) đang ở trạng thái khóa là:',
        options: [
          'Chỉ cần điện áp U_AK > 0',
          'Điện áp U_AK > 0 và có xung dòng kích dương I_G đưa vào cực điều khiển Gate',
          'Điện áp U_AK < 0 và có xung âm vào cực Gate',
          'Chỉ cần dòng kích I_G > 0 dù U_AK < 0'
        ],
        answerIndex: 1,
        explanation: 'SCR chỉ chuyển sang trạng thái dẫn khi đồng thời phân cực thuận Anode-Cathode (U_AK > 0) và có xung kích đủ ngưỡng tại cực Gate.'
      },
      {
        topic: 'Điện tử công suất',
        question: 'Mạch chỉnh lưu cầu 1 pha không điều khiển (4 diode) cấp điện áp hiệu dụng thứ cấp U_2 cho tải thuần trở cho điện áp trung bình đầu ra U_d xấp xỉ:',
        options: ['U_d ≈ 0.45 · U_2', 'U_d ≈ 0.9 · U_2', 'U_d ≈ 1.41 · U_2', 'U_d ≈ 2.34 · U_2'],
        answerIndex: 1,
        explanation: 'Với chỉnh lưu cả chu kỳ 1 pha, U_d = (2√2 / π) · U_2 ≈ 0.9 · U_2 (còn nửa chu kỳ chỉ là 0.45 · U_2).'
      },
      {
        topic: 'Điện tử công suất',
        question: 'Linh kiện bán dẫn công suất nào có khả năng dẫn dòng theo cả hai chiều và thường dùng điều chỉnh công suất tải xoay chiều AC?',
        options: ['Diode Schottky', 'Thyristor (SCR)', 'TRIAC', 'MOSFET kênh N'],
        answerIndex: 2,
        explanation: 'TRIAC tương đương hai SCR đấu song song ngược có chung cực điều khiển, cho phép dẫn dòng cả hai nửa chu kỳ AC (ứng dụng trong dimmer, điều tốc quạt).'
      },
      {
        topic: 'Điện tử công suất',
        question: 'Ưu điểm chính của linh kiện IGBT trong bộ biến tần và điện tử công suất trung - cao áp là:',
        options: [
          'Chỉ chịu được điện áp dưới 50V',
          'Kết hợp cực điều khiển bằng điện áp trở kháng cao (như MOSFET) và khả năng chịu dòng/áp lớn, sụt áp dẫn thấp (như BJT)',
          'Không cần tản nhiệt khi hoạt động',
          'Tự động chỉnh lưu không cần điều khiển'
        ],
        answerIndex: 1,
        explanation: 'IGBT (Insulated Gate Bipolar Transistor) kết hợp ưu điểm đóng cắt dễ bằng điện áp của MOSFET ở ngõ vào và khả năng dẫn dòng lớn của BJT ở ngõ ra.'
      },
      {
        topic: 'Điện tử công suất',
        question: 'Trong bộ biến đổi DC-DC giảm áp (Buck converter) hoạt động ở chế độ dòng liên tục với chu kỳ nhiệm vụ D (0 < D < 1), điện áp ngõ ra U_out bằng:',
        options: ['U_out = U_in / (1 - D)', 'U_out = D · U_in', 'U_out = (1 - D) · U_in', 'U_out = U_in / D'],
        answerIndex: 1,
        explanation: 'Mạch Buck cho điện áp trung bình ngõ ra tỉ lệ thuận với hệ số điều chế xung D: U_out = D · U_in ≤ U_in.'
      },
      {
        topic: 'Điện tử công suất',
        question: 'Trong bộ biến đổi DC-DC tăng áp (Boost converter) ở chế độ dòng liên tục, quan hệ giữa U_out và U_in theo hệ số D là:',
        options: ['U_out = D · U_in', 'U_out = U_in / (1 - D)', 'U_out = U_in · (1 + D)', 'U_out = U_in / D'],
        answerIndex: 1,
        explanation: 'Mạch Boost tích trữ năng lượng trên cuộn cảm khi khóa đóng và phóng nối tiếp nguồn ra tải khi khóa mở, nên U_out = U_in / (1 - D) ≥ U_in.'
      },
      {
        topic: 'Điện tử công suất',
        question: 'Chức năng của bộ nghịch lưu (Inverter) là:',
        options: [
          'Biến đổi điện xoay chiều (AC) thành một chiều (DC)',
          'Biến đổi điện một chiều (DC) thành xoay chiều (AC) có tần số và điện áp điều khiển được',
          'Ổn định điện áp một chiều bằng biến áp sắt từ',
          'Hạ áp xoay chiều 50Hz xuống 12V AC'
        ],
        answerIndex: 1,
        explanation: 'Nghịch lưu chuyển đổi nguồn DC (từ ắc quy, pin mặt trời hoặc khâu DC link) thành nguồn AC 1 pha hoặc 3 pha.'
      },
      {
        topic: 'Điện tử công suất',
        question: 'Kỹ thuật điều chế độ rộng xung sin (SPWM) trong bộ nghịch lưu nhằm mục đích chính là:',
        options: [
          'Tăng tổn hao chuyển mạch',
          'Tạo dạng sóng dòng điện gần hình sin, điều chỉnh được biên độ/tần số và giảm sóng hài bậc thấp',
          'Loại bỏ hoàn toàn tụ lọc DC',
          'Chuyển đổi động cơ DC thành động cơ bước'
        ],
        answerIndex: 1,
        explanation: 'SPWM so sánh sóng sin tham chiếu với sóng mang tam giác tần số cao, giúp đẩy các sóng hài lên tần số cao để dễ lọc, tạo dòng tải gần sin.'
      },
      {
        topic: 'Điện tử công suất',
        question: 'Mạch chỉnh lưu cầu 3 pha không điều khiển (6 diode) với điện áp dây hiệu dụng U_dây cho điện áp trung bình ngõ ra U_d bằng:',
        options: ['U_d ≈ 0.9 · U_dây', 'U_d ≈ 1.35 · U_dây', 'U_d ≈ 1.41 · U_dây', 'U_d ≈ 0.45 · U_dây'],
        answerIndex: 1,
        explanation: 'Với cầu 3 pha 6 xung, U_d = (3√2 / π) · U_dây ≈ 1.35 · U_dây (hoặc ≈ 2.34 · U_pha).'
      },
      {
        topic: 'Điện tử công suất',
        question: 'Mạch Snubber (gồm R-C mắc song song với SCR hoặc IGBT) có tác dụng gì?',
        options: [
          'Tăng tần số đóng cắt lên vô hạn',
          'Hạn chế tốc độ tăng điện áp dv/dt và dập xung quá áp khi linh kiện khóa đột ngột',
          'Khuếch đại dòng điện kích cực Gate',
          'Thay thế cầu chì bảo vệ ngắn mạch'
        ],
        answerIndex: 1,
        explanation: 'Mạch Snubber hấp thụ năng lượng từ cảm ký sinh khi chuyển mạch, bảo vệ linh kiện khỏi hỏng do dv/dt quá lớn hoặc quá áp đột biến.'
      },

      // --- Vi điều khiển & PLC (10 câu) ---
      {
        topic: 'Vi điều khiển & PLC',
        question: 'Một bộ chuyển đổi tương tự sang số (ADC) 10-bit với điện áp tham chiếu V_ref = 5.0 V có độ phân giải (1 LSB) xấp xỉ:',
        options: ['19.5 mV', '4.88 mV', '1.22 mV', '0.50 mV'],
        answerIndex: 1,
        explanation: 'ADC 10-bit chia dải điện áp thành 2¹⁰ = 1024 mức (0..1023), nên độ phân giải là 5.0 V / 1024 ≈ 4.88 mV.'
      },
      {
        topic: 'Vi điều khiển & PLC',
        question: 'Trong vi điều khiển, chuẩn giao tiếp nào là giao tiếp đồng bộ sử dụng 4 đường tín hiệu chính (MOSI, MISO, SCK, SS/CS)?',
        options: ['UART', 'I2C', 'SPI', 'CAN'],
        answerIndex: 2,
        explanation: 'SPI (Serial Peripheral Interface) dùng 4 dây: xung nhịp SCK, dữ liệu hai chiều tách biệt MOSI/MISO và chân chọn chip SS/CS.'
      },
      {
        topic: 'Vi điều khiển & PLC',
        question: 'Chuẩn giao tiếp I2C sử dụng hai đường dây tín hiệu nào để kết nối nhiều thiết bị theo địa chỉ?',
        options: ['TX và RX', 'SDA (dữ liệu) và SCL (xung nhịp)', 'MOSI và MISO', 'CAN-H và CAN-L'],
        answerIndex: 1,
        explanation: 'I2C là bus nối tiếp đồng bộ 2 dây gồm SDA (Serial Data) và SCL (Serial Clock), cần điện trở kéo lên (pull-up).'
      },
      {
        topic: 'Vi điều khiển & PLC',
        question: 'Cơ chế Ngắt (Interrupt) trong vi điều khiển mang lại lợi ích gì so với việc thăm dò (Polling) trong vòng lặp chính?',
        options: [
          'Tăng dung lượng bộ nhớ Flash',
          'Phản ứng tức thời với sự kiện phần cứng/thời gian thực mà không lãng phí chu kỳ CPU chờ đợi',
          'Không cần cấp nguồn cho vi điều khiển',
          'Giảm số lượng chân nguồn VCC'
        ],
        answerIndex: 1,
        explanation: 'Khi có tín hiệu ngắt, CPU tạm dừng chương trình chính, lưu ngữ cảnh và nhảy ngay vào trình phục vụ ngắt (ISR) để xử lý kịp thời.'
      },
      {
        topic: 'Vi điều khiển & PLC',
        question: 'Chu trình quét (Scan cycle) chuẩn của một bộ điều khiển PLC diễn ra theo trình tự lặp lại nào?',
        options: [
          'Cập nhật ngõ ra → Thực thi chương trình → Đọc ngõ vào',
          'Đọc trạng thái ngõ vào → Thực thi chương trình người dùng → Cập nhật ngõ ra',
          'Thực thi chương trình → Khởi động lại PLC → Đọc ngõ vào',
          'Đọc ngõ vào → Dừng CPU → Cập nhật ngõ ra'
        ],
        answerIndex: 1,
        explanation: 'Mỗi vòng quét PLC gồm: tự kiểm tra hệ thống, đọc ảnh ngõ vào (Inputs), giải mã thực thi logic chương trình, và ghi ra các ngõ ra (Outputs).'
      },
      {
        topic: 'Vi điều khiển & PLC',
        question: 'Theo chuẩn IEC 61131-3, ngôn ngữ lập trình PLC dạng sơ đồ thang tiếp điểm – cuộn dây phổ biến nhất trong công nghiệp là:',
        options: ['Structured Text (ST)', 'Ladder Diagram (LD)', 'Instruction List (IL)', 'Sequential Function Chart (SFC)'],
        answerIndex: 1,
        explanation: 'Ladder Diagram (LD) mô phỏng mạch rơ-le tiếp điểm điện truyền thống, trực quan cho kỹ sư điện và bảo trì.'
      },
      {
        topic: 'Vi điều khiển & PLC',
        question: 'Bộ định thời TON (On-Delay Timer) trong PLC hoạt động như thế nào?',
        options: [
          'Ngõ ra lên 1 ngay lập tức khi ngõ vào kích, và tắt ngay khi ngõ vào mất',
          'Bắt đầu đếm khi ngõ vào cho phép lên 1; sau khoảng thời gian đặt PT thì ngõ ra mới lên 1',
          'Ngõ ra lên 1 khi ngõ vào từ 1 về 0',
          'Chỉ đếm số xung từ encoder tốc độ cao'
        ],
        answerIndex: 1,
        explanation: 'TON là timer trễ đóng: giữ ngõ vào kích đủ thời gian đặt trước (Preset Time - PT) thì tiếp điểm đầu ra Q mới đóng.'
      },
      {
        topic: 'Vi điều khiển & PLC',
        question: 'So sánh ngõ ra PLC loại Transistor với loại Relay, nhận định nào sau đây là đúng?',
        options: [
          'Ngõ ra Transistor đóng cắt được trực tiếp tải AC 220V',
          'Ngõ ra Transistor có tốc độ đóng cắt rất nhanh (dùng phát xung điều khiển servo/step) nhưng chỉ dùng cho tải DC',
          'Ngõ ra Relay có tốc độ phát xung lên đến 100 kHz',
          'Ngõ ra Relay không có tiếp điểm cơ khí'
        ],
        answerIndex: 1,
        explanation: 'Ngõ ra Transistor không có tiếp điểm cơ khí nên đóng cắt tần số cao (kHz), tuổi thọ cao nhưng chỉ chạy tải DC; ngõ ra Relay chạy được cả AC và DC nhưng tốc độ chậm.'
      },
      {
        topic: 'Vi điều khiển & PLC',
        question: 'Trong lập trình PLC Siemens (S7-1200/S7-1500), các ký hiệu vùng nhớ I, Q, M lần lượt đại diện cho:',
        options: [
          'Ngõ ra, Ngõ vào, Bộ đếm',
          'Ngõ vào số (Input), Ngõ ra số (Output), Vùng nhớ bit trung gian (Memory)',
          'Analog Input, Analog Output, Timer',
          'Ngắt, Truyền thông, Khối dữ liệu'
        ],
        answerIndex: 1,
        explanation: 'Trong ký hiệu chuẩn IEC/Siemens: I (Input) là ngõ vào vật lý, Q (Output) là ngõ ra vật lý, M (Memory/Merker) là vùng nhớ nội.'
      },
      {
        topic: 'Vi điều khiển & PLC',
        question: 'Trong mạch điều khiển PLC dùng nút nhấn nhả (Start/Stop), để duy trì trạng thái chạy sau khi buông tay khỏi nút Start người ta dùng:',
        options: [
          'Tiếp điểm tự giữ (Latch) mắc song song với tiếp điểm Start',
          'Mắc nối tiếp thêm nút Stop thứ hai',
          'Dùng ngõ vào Analog',
          'Tăng thời gian chu kỳ quét'
        ],
        answerIndex: 0,
        explanation: 'Tiếp điểm thường hở của chính cuộn dây ngõ ra (hoặc bit nhớ) mắc song song với nút Start tạo mạch tự giữ, chỉ ngắt khi nhấn Stop.'
      },

      // --- Cảm biến & Đo lường (10 câu) ---
      {
        topic: 'Cảm biến',
        question: 'Cảm biến tiệm cận cảm ứng từ (Inductive proximity sensor) chỉ phát hiện được loại đối tượng nào?',
        options: [
          'Chỉ vật liệu bằng nhựa và thủy tinh',
          'Chỉ vật liệu kim loại',
          'Mọi loại chất lỏng',
          'Chỉ vật có phát tia hồng ngoại'
        ],
        answerIndex: 1,
        explanation: 'Cảm biến tiệm cận cảm ứng từ tạo từ trường cao tần; khi kim loại đi vào sẽ sinh dòng điện xoáy (Foucault) làm suy giảm dao động, kích hoạt ngõ ra.'
      },
      {
        topic: 'Cảm biến',
        question: 'Cảm biến nào có thể phát hiện cả vật kim loại lẫn phi kim (nhựa, gỗ, bột, chất lỏng qua thành bình)?',
        options: [
          'Cảm biến tiệm cận cảm ứng từ',
          'Cảm biến tiệm cận điện dung (Capacitive sensor)',
          'Công tắc hành trình từ Reed switch',
          'Cặp nhiệt điện'
        ],
        answerIndex: 1,
        explanation: 'Cảm biến điện dung đo sự thay đổi điện dung khi bất kỳ vật có hằng số điện môi lớn hơn không khí đi vào vùng cảm nhận.'
      },
      {
        topic: 'Cảm biến',
        question: 'Nguyên lý hoạt động của cặp nhiệt điện (Thermocouple) dựa trên hiệu ứng vật lý nào?',
        options: ['Hiệu ứng áp điện', 'Hiệu ứng Seebeck', 'Hiệu ứng Hall', 'Hiệu ứng quang điện'],
        answerIndex: 1,
        explanation: 'Hiệu ứng Seebeck: khi hai dây kim loại khác nhau nối thành mạch kín và hai đầu mối nối ở nhiệt độ khác nhau sẽ sinh ra sức điện động nhiệt điện.'
      },
      {
        topic: 'Cảm biến',
        question: 'Cảm biến nhiệt điện trở kim loại Pt100 có đặc điểm chuẩn nào?',
        options: [
          'Điện trở bằng 100 Ω tại 100°C',
          'Điện trở bằng 100 Ω tại 0°C và tăng tuyến tính khi nhiệt độ tăng',
          'Hệ số nhiệt điện trở âm (nhiệt độ tăng thì điện trở giảm)',
          'Làm từ vật liệu bán dẫn NTC'
        ],
        answerIndex: 1,
        explanation: 'Pt100 làm từ Platinum (Pt) có điện trở danh định 100 Ω ở 0°C (khoảng 138.5 Ω ở 100°C), độ chính xác và ổn định cao.'
      },
      {
        topic: 'Cảm biến',
        question: 'Encoder tương đối (Incremental encoder) xuất ra hai kênh xung A và B lệch pha nhau 90° nhằm mục đích gì?',
        options: [
          'Tăng gấp đôi điện áp cấp',
          'Xác định được cả tốc độ quay lẫn chiều quay (thuận/ngược)',
          'Đo nhiệt độ trục động cơ',
          'Lưu trữ vị trí tuyệt đối khi mất điện'
        ],
        answerIndex: 1,
        explanation: 'Tùy theo kênh A sớm pha hay trễ pha 90° so với kênh B, bộ đếm tốc độ cao sẽ phân biệt được chiều quay và đếm tăng/giảm xung.'
      },
      {
        topic: 'Cảm biến',
        question: 'Cảm biến lực/khối lượng (Loadcell) thường mắc các điện trở biến dạng (Strain gauge) theo sơ đồ mạch nào để tăng độ nhạy và bù nhiệt?',
        options: ['Mạch chia áp đơn', 'Mạch cầu Wheatstone đầy đủ', 'Mạch lọc thông thấp RC', 'Mạch chỉnh lưu cầu'],
        answerIndex: 1,
        explanation: 'Mạch cầu Wheatstone 4 nhánh biến đổi sự thay đổi điện trở rất nhỏ ΔR/R của strain gauge thành tín hiệu điện áp vi sai mV/V và tự bù trôi nhiệt.'
      },
      {
        topic: 'Cảm biến',
        question: 'Cảm biến siêu âm tính khoảng cách d đến vật cản dựa trên thời gian t từ lúc phát đến lúc nhận sóng phản xạ theo công thức:',
        options: ['d = v · t', 'd = v · t / 2', 'd = 2 · v · t', 'd = v / t'],
        answerIndex: 1,
        explanation: 'Sóng siêu âm đi quãng đường khứ hồi 2d với vận tốc âm thanh v trong không khí (~343 m/s ở 20°C), nên d = v·t / 2.'
      },
      {
        topic: 'Cảm biến',
        question: 'Tại sao chuẩn tín hiệu dòng điện công nghiệp 4–20 mA được ưa chuộng hơn chuẩn 0–10 V khi truyền tín hiệu cảm biến đi xa?',
        options: [
          'Không cần nguồn cấp cho cảm biến',
          'Chống nhiễu điện từ tốt, không bị sụt áp trên đường dây dài và dễ phát hiện lỗi đứt dây (dòng = 0 mA)',
          'Giá thành bộ thu luôn bằng 0',
          'Có thể truyền trực tiếp công suất lớn hàng kilowatt'
        ],
        answerIndex: 1,
        explanation: 'Dòng điện trong vòng lặp kín không đổi theo chiều dài dây dẫn, ít bị ảnh hưởng nhiễu áp, đồng thời mức "zero sống" 4 mA giúp phân biệt giá trị 0 với sự cố đứt dây (0 mA).'
      },
      {
        topic: 'Cảm biến',
        question: 'Cảm biến hiệu ứng Hall trong công nghiệp và cơ điện tử thường dùng để đo:',
        options: [
          'Độ ẩm tương đối không khí',
          'Từ trường, tốc độ quay (đĩa từ) hoặc dòng điện không tiếp xúc',
          'Độ pH dung dịch',
          'Áp suất thủy tĩnh'
        ],
        answerIndex: 1,
        explanation: 'Hiệu ứng Hall tạo điện áp ngang tỉ lệ với mật độ từ thông vuông góc với dòng điện, ứng dụng làm cảm biến tốc độ, vị trí không chổi than và kìm đo dòng DC/AC.'
      },
      {
        topic: 'Cảm biến',
        question: 'Sai số trễ (Hysteresis) của một cảm biến là gì?',
        options: [
          'Thời gian trễ từ khi bật nguồn đến khi đo được',
          'Sự sai khác giá trị ngõ ra tại cùng một giá trị ngõ vào khi đo theo chiều tăng dần và chiều giảm dần',
          'Độ lệch của cảm biến khi nhiệt độ thay đổi',
          'Tần số lấy mẫu tối đa của ADC'
        ],
        answerIndex: 1,
        explanation: 'Độ trễ (Hysteresis) là khoảng chênh lệch giữa đường đặc tuyến đi lên và đi xuống của cảm biến tại cùng một điểm đo.'
      },

      // --- Tự động hóa & Điều khiển (10 câu) ---
      {
        topic: 'Tự động hóa',
        question: 'Điểm khác biệt cốt lõi giữa hệ thống điều khiển vòng kín (Closed-loop) và vòng hở (Open-loop) là:',
        options: [
          'Hệ vòng kín không cần cơ cấu chấp hành',
          'Hệ vòng kín có tín hiệu phản hồi từ ngõ ra so sánh với giá trị đặt để hiệu chỉnh sai số',
          'Hệ vòng hở luôn chính xác hơn hệ vòng kín',
          'Hệ vòng kín chỉ dùng cho mạch tương tự'
        ],
        answerIndex: 1,
        explanation: 'Nhờ vòng phản hồi (Feedback), hệ vòng kín tự động giảm sai số xác lập và chống lại tác động của nhiễu tải hoặc thay đổi thông số đối tượng.'
      },
      {
        topic: 'Tự động hóa',
        question: 'Trong bộ điều khiển PID, thành phần tích phân (I - Integral) có tác dụng chính là:',
        options: [
          'Tăng độ vọt lố để đáp ứng nhanh hơn',
          'Triệt tiêu sai số xác lập (steady-state error) cho đối tượng',
          'Dự đoán xu hướng biến thiên của sai số',
          'Giảm bậc của hệ thống'
        ],
        answerIndex: 1,
        explanation: 'Khâu tích phân cộng dồn sai số theo thời gian; chỉ khi sai số bằng 0 thì đầu ra khâu I mới ngừng thay đổi, nhờ đó triệt tiêu sai số tĩnh.'
      },
      {
        topic: 'Tự động hóa',
        question: 'Trong bộ điều khiển PID, thành phần vi phân (D - Derivative) giúp:',
        options: [
          'Tăng sai số xác lập',
          'Giảm độ vọt lố (overshoot) và cải thiện tính ổn định nhờ phản ứng theo tốc độ thay đổi sai số',
          'Loại bỏ nhiễu tần số cao một cách tuyệt đối',
          'Thay thế hoàn toàn khâu P'
        ],
        answerIndex: 1,
        explanation: 'Khâu D tạo tác động hãm sớm khi sai số thay đổi nhanh, giúp giảm dao động và độ vọt lố (tuy nhiên dễ khuếch đại nhiễu đo lường tần số cao).'
      },
      {
        topic: 'Tự động hóa',
        question: 'Điều kiện cần và đủ để một hệ thống điều khiển tuyến tính liên tục bất biến theo thời gian (LTI) ổn định là:',
        options: [
          'Mọi cực (nghiệm phương trình đặc trưng vòng kín) đều nằm hoàn toàn bên trái trục ảo trên mặt phẳng phức (Re(s) < 0)',
          'Có ít nhất một cực nằm bên phải trục ảo',
          'Tất cả các cực nằm trên trục ảo',
          'Hệ số khuếch đại vòng hở bằng vô cùng'
        ],
        answerIndex: 0,
        explanation: 'Khi mọi cực có phần thực âm (Re(s) < 0), đáp ứng tự do tắt dần theo hàm mũ e^(Re(s)·t) → 0 khi t → ∞, hệ thống ổn định.'
      },
      {
        topic: 'Tự động hóa',
        question: 'Biến tần (VFD) điều khiển tốc độ động cơ không đồng bộ 3 pha bằng cách thay đổi tần số f theo công thức tốc độ đồng bộ n_0 = 60f / p thường giữ tỉ số nào không đổi ở vùng dưới tần số định mức?',
        options: ['I / f = const', 'U / f = const', 'U · f = const', 'P / f = const'],
        answerIndex: 1,
        explanation: 'Giữ tỉ số điện áp trên tần số (U/f) không đổi giúp duy trì từ thông khe hở không khí ổn định, đảm bảo mô-men định mức mà không gây bão hòa lõi thép.'
      },
      {
        topic: 'Tự động hóa',
        question: 'Một động cơ bước (Stepper motor) tiêu chuẩn có góc bước 1.8°/bước. Để trục động cơ quay đúng 1 vòng (360°) ở chế độ Full-step cần cấp bao nhiêu xung?',
        options: ['100 xung', '200 xung', '400 xung', '360 xung'],
        answerIndex: 1,
        explanation: 'Số bước trên một vòng = 360° / 1.8° = 200 bước (xung) ở chế độ Full-step.'
      },
      {
        topic: 'Tự động hóa',
        question: 'So với động cơ bước vòng hở, hệ thống truyền động AC Servo có ưu điểm nổi bật nào?',
        options: [
          'Không cần bộ điều khiển (Driver)',
          'Có encoder phản hồi vòng kín vị trí/vận tốc/mô-men, không bị mất bước khi quá tải thoáng qua và giữ mô-men tốt ở tốc độ cao',
          'Giá thành rẻ hơn nhiều so với động cơ bước',
          'Chỉ quay được theo một chiều cố định'
        ],
        answerIndex: 1,
        explanation: 'Servo chạy vòng kín liên tục hiệu chỉnh sai lệch vị trí qua encoder, cho độ chính xác động lực cao và mô-men ổn định ở dải tốc độ rộng.'
      },
      {
        topic: 'Tự động hóa',
        question: 'Trong tủ điện điều khiển động cơ, Rơ-le nhiệt (Thermal overload relay) có nhiệm vụ bảo vệ sự cố nào?',
        options: [
          'Bảo vệ ngắn mạch tức thời',
          'Bảo vệ quá tải dòng điện kéo dài (nóng thanh lưỡng kim)',
          'Bảo vệ quá áp sét đánh',
          'Chống giật rò điện xuống đất'
        ],
        answerIndex: 1,
        explanation: 'Rơ-le nhiệt hoạt động theo quán tính nhiệt của thanh lưỡng kim để ngắt mạch điều khiển contactor khi động cơ quá tải kéo dài; ngắn mạch do MCCB/cầu chì đảm nhận.'
      },
      {
        topic: 'Tự động hóa',
        question: 'Phương pháp khởi động Sao – Tam giác (Y/Δ) cho động cơ không đồng bộ 3 pha làm giảm dòng điện khởi động xuống còn bao nhiêu so với khởi động trực tiếp ở chế độ Tam giác?',
        options: ['Còn 1/2', 'Còn 1/√3', 'Còn 1/3', 'Còn 1/6'],
        answerIndex: 2,
        explanation: 'Khi đấu Sao (Y), điện áp đặt lên mỗi pha cuộn dây giảm √3 lần so với đấu Tam giác, làm dòng điện pha và dòng điện dây đều giảm 3 lần (1/3).'
      },
      {
        topic: 'Tự động hóa',
        question: 'Giao thức truyền thông công nghiệp Modbus RTU thường hoạt động trên lớp vật lý nối tiếp vi sai hai dây nào?',
        options: ['RS-232', 'RS-485', 'USB', 'HDMI'],
        answerIndex: 1,
        explanation: 'Modbus RTU phổ biến nhất trên chuẩn RS-485 (2 dây A/B vi sai), cho phép truyền xa tới 1200 m và nối mạng đa điểm (multi-drop) tới 32+ thiết bị.'
      }
    ],

    // Course 3: Cơ khí động lực (50 câu hỏi)
    3: [
      // --- Động cơ đốt trong (10 câu) ---
      {
        topic: 'Động cơ đốt trong',
        question: 'Trong một chu trình công tác hoàn chỉnh (Nạp – Nén – Nổ/Giãn nở – Xả) của động cơ đốt trong 4 kỳ, trục khuỷu quay bao nhiêu vòng?',
        options: ['1 vòng (360°)', '2 vòng (720°)', '3 vòng (1080°)', '4 vòng (1440°)'],
        answerIndex: 1,
        explanation: 'Mỗi kỳ tương ứng một hành trình piston (180° góc quay trục khuỷu), nên 4 kỳ ứng với 4 × 180° = 720° (2 vòng quay trục khuỷu).'
      },
      {
        topic: 'Động cơ đốt trong',
        question: 'Tỉ số nén ε của động cơ đốt trong được định nghĩa theo thể tích công tác V_h và thể tích buồng cháy V_c là:',
        options: ['ε = V_h / V_c', 'ε = (V_h + V_c) / V_c', 'ε = V_c / (V_h + V_c)', 'ε = (V_h - V_c) / V_c'],
        answerIndex: 1,
        explanation: 'Tỉ số nén ε = V_a / V_c = (V_h + V_c) / V_c là tỉ số giữa thể tích toàn phần xi-lanh khi piston ở ĐCD và thể tích buồng cháy khi piston ở ĐCT.'
      },
      {
        topic: 'Động cơ đốt trong',
        question: 'Chu trình nhiệt động lý tưởng đặc trưng cho động cơ xăng 4 kỳ đánh lửa cưỡng bức (cấp nhiệt đẳng tích) là chu trình:',
        options: ['Rankine', 'Otto', 'Brayton', 'Carnot'],
        answerIndex: 1,
        explanation: 'Chu trình Otto gồm 2 quá trình đoạn nhiệt (nén và giãn nở) và 2 quá trình đẳng tích (cấp nhiệt và nhả nhiệt), mô hình hóa động cơ xăng.'
      },
      {
        topic: 'Động cơ đốt trong',
        question: 'Chỉ số Octane (RON) của xăng đặc trưng cho tính chất nào của nhiên liệu?',
        options: [
          'Nhiệt trị tỏa ra khi cháy hoàn toàn',
          'Khả năng chống kích nổ (tự cháy sớm) của hòa khí ở áp suất và nhiệt độ cao',
          'Độ nhớt của xăng ở nhiệt độ thấp',
          'Hàm lượng lưu huỳnh trong xăng'
        ],
        answerIndex: 1,
        explanation: 'Chỉ số Octane càng cao thì xăng chịu nén càng tốt mà không tự bốc cháy gây hiện tượng kích nổ (knocking), phù hợp động cơ có tỉ số nén cao.'
      },
      {
        topic: 'Động cơ đốt trong',
        question: 'Chỉ số Cetane của nhiên liệu Diesel biểu thị đặc tính nào?',
        options: [
          'Khả năng chống kích nổ như xăng',
          'Khả năng tự bốc cháy nhanh (giảm thời gian cháy trễ) khi phun vào không khí nén nóng',
          'Điểm đông đặc của dầu Diesel',
          'Áp suất phun của kim phun'
        ],
        answerIndex: 1,
        explanation: 'Khác với xăng cần chống tự cháy, động cơ Diesel cần nhiên liệu tự cháy nhanh ngay sau khi phun vào buồng đốt (chỉ số Cetane cao).'
      },
      {
        topic: 'Động cơ đốt trong',
        question: 'Vì sao ở động cơ xăng cần thực hiện "đánh lửa sớm" (trước điểm chết trên ĐCT) một góc vài độ đến vài chục độ trục khuỷu?',
        options: [
          'Để đẩy piston quay ngược chiều lại',
          'Vì quá trình cháy lan cần thời gian, đánh lửa sớm giúp áp suất cháy cực đại đạt ngay sau ĐCT (10°–15°) để sinh công lớn nhất',
          'Để giảm nhiệt độ khí xả xuống 0°C',
          'Để tiết kiệm điện ắc quy'
        ],
        answerIndex: 1,
        explanation: 'Do hòa khí cần khoảng thời gian trễ cháy và lan truyền màng lửa, đánh lửa trước ĐCT giúp đỉnh áp suất rơi đúng vào đầu kỳ giãn nở.'
      },
      {
        topic: 'Động cơ đốt trong',
        question: 'Hệ số dư lượng không khí λ = 1 (tỉ lệ hòa khí lý thuyết theo khối lượng khoảng 14.7 : 1 cho xăng) có ý nghĩa là:',
        options: [
          'Hòa khí rất giàu xăng',
          'Lượng không khí nạp vào vừa đủ về mặt hóa học để đốt cháy hoàn toàn lượng nhiên liệu',
          'Hòa khí rất nghèo xăng',
          'Không có không khí trong xi-lanh'
        ],
        answerIndex: 1,
        explanation: 'λ = (Lượng không khí thực tế) / (Lượng không khí lý thuyết cần thiết). Khi λ = 1 hòa khí cân bằng hóa học, giúp bộ xúc tác 3 thành phần hoạt động tối ưu.'
      },
      {
        topic: 'Động cơ đốt trong',
        question: 'Công nghệ phối khí thông minh (như VVT-i, VTEC) trên động cơ ô tô hiện đại có tác dụng:',
        options: [
          'Thay đổi số lượng xi-lanh hoạt động bằng cơ khí thuần túy',
          'Điều chỉnh thời điểm đóng/mở (hoặc độ nâng) xupap theo tốc độ và tải để tối ưu mô-men, công suất và tiết kiệm nhiên liệu',
          'Thay thế hoàn toàn trục khuỷu',
          'Loại bỏ dầu bôi trơn động cơ'
        ],
        answerIndex: 1,
        explanation: 'Thay đổi góc trùng điệp và pha phối khí giúp động cơ nạp đầy ở vòng tua cao đồng thời cháy ổn định, tiết kiệm ở vòng tua thấp.'
      },
      {
        topic: 'Động cơ đốt trong',
        question: 'Bộ tăng áp Turbocharger trên động cơ đốt trong hoạt động bằng cách:',
        options: [
          'Dùng dây đai dẫn động trực tiếp từ trục khuỷu',
          'Tận dụng năng lượng dòng khí xả làm quay tuabin dẫn động máy nén đưa nhiều không khí hơn vào xi-lanh',
          'Dùng mô-tơ điện 12V thổi khí vào ống xả',
          'Phun thêm nước vào đường nạp'
        ],
        answerIndex: 1,
        explanation: 'Turbocharger ghép đồng trục tuabin khí xả với máy nén khí nạp, tăng mật độ không khí nạp và cải thiện công suất riêng của động cơ.'
      },
      {
        topic: 'Động cơ đốt trong',
        question: 'Nhiệm vụ chính của bộ xéc-măng (xéc-măng khí và xéc-măng dầu) lắp trên piston là:',
        options: [
          'Dẫn động trục cam',
          'Bao kín buồng đốt ngăn khí cháy lọt xuống các-te, truyền nhiệt từ piston ra thành xi-lanh và gạt dầu bôi trơn thừa',
          'Làm giảm tỉ số nén của động cơ',
          'Giữ chốt piston không bị xoay'
        ],
        answerIndex: 1,
        explanation: 'Xéc-măng khí làm kín khe hở piston–xi-lanh và dẫn nhiệt; xéc-măng dầu điều tiết màng dầu bôi trơn và gạt dầu thừa về các-te.'
      },

      // --- Lý thuyết ô tô (10 câu) ---
      {
        topic: 'Lý thuyết ô tô',
        question: 'Lực cản không khí (cản khí động) F_ω tác dụng lên ô tô khi chuyển động ở vận tốc tương đối v tỉ lệ với yếu tố nào?',
        options: [
          'Tỉ lệ bậc nhất với v',
          'Tỉ lệ với bình phương vận tốc v² (F_ω = 0.5 · ρ · C_d · A · v²)',
          'Tỉ lệ nghịch với v',
          'Không phụ thuộc vào diện tích cản chính diện A'
        ],
        answerIndex: 1,
        explanation: 'Vì F_ω tỉ lệ với v², ở tốc độ cao trên đường cao tốc lực cản không khí trở thành thành phần cản chủ yếu tiêu tốn công suất động cơ.'
      },
      {
        topic: 'Lý thuyết ô tô',
        question: 'Lực kéo tiếp tuyến cực đại truyền từ bánh xe chủ động xuống mặt đường bị giới hạn bởi điều kiện bám nào?',
        options: [
          'F_kmax ≤ φ · Z_k (hệ số bám nhân phản lực thẳng đứng lên cầu chủ động)',
          'F_kmax ≤ G / φ',
          'F_kmax ≤ C_d · A',
          'F_kmax không phụ thuộc vào tình trạng mặt đường'
        ],
        answerIndex: 0,
        explanation: 'Nếu lực kéo từ động cơ vượt quá giới hạn bám φ·Z_k, bánh xe sẽ bị trượt quay tại chỗ.'
      },
      {
        topic: 'Lý thuyết ô tô',
        question: 'Hiện tượng "trượt nước" (Aquaplaning) xảy ra khi xe chạy nhanh trên đường ngập nước là do:',
        options: [
          'Áp suất lốp quá thấp làm tăng ma sát',
          'Nước không kịp thoát qua rãnh gai lốp, tạo nêm nước nâng lốp tách khỏi mặt đường làm mất lực bám và mất lái',
          'Động cơ bị quá nhiệt',
          'Hệ thống phanh bị bó cứng cơ khí'
        ],
        answerIndex: 1,
        explanation: 'Khi gai lốp mòn hoặc tốc độ quá cao trên vũng nước, áp suất thủy động nâng bánh xe nổi trên màng nước khiến φ giảm gần về 0.'
      },
      {
        topic: 'Lý thuyết ô tô',
        question: 'Góc đặt bánh xe "Camber" được định nghĩa là:',
        options: [
          'Góc chụm của hai bánh trước khi nhìn từ trên xuống',
          'Góc nghiêng của mặt phẳng bánh xe so với phương thẳng đứng khi nhìn từ phía trước hoặc phía sau xe',
          'Góc nghiêng của trục cam',
          'Góc đánh lái tối đa của vô lăng'
        ],
        answerIndex: 1,
        explanation: 'Camber dương khi đỉnh bánh xe nghiêng ra ngoài, Camber âm khi đỉnh nghiêng vào trong (thường dùng nhẹ trên xe thể thao để tăng bám khi vào cua).'
      },
      {
        topic: 'Lý thuyết ô tô',
        question: 'Vai trò chính của góc "Caster" (độ nghiêng trụ đứng quay bánh dẫn hướng về phía sau theo chiều nhìn ngang) là:',
        options: [
          'Giảm chiều dài cơ sở của xe',
          'Tạo mô-men ổn định giúp bánh xe dẫn hướng tự động trả về vị trí chạy thẳng sau khi vào cua',
          'Tăng độ mòn mép ngoài lốp',
          'Giảm hành trình bàn đạp phanh'
        ],
        answerIndex: 1,
        explanation: 'Góc Caster dương tạo khoảng lệch (trail) giữa tâm tiếp xúc lốp và giao điểm trục xoay xuống mặt đường, sinh mô-men tự hồi thẳng lái.'
      },
      {
        topic: 'Lý thuyết ô tô',
        question: 'Mục đích chính của việc chỉnh độ chụm (Toe-in / Toe-out) cho bánh xe dẫn hướng là:',
        options: [
          'Tăng lực cản lăn khi chạy thẳng',
          'Bù trừ độ biến dạng đàn hồi của hệ thống treo/lái khi xe chạy để hai bánh lăn song song, giảm mòn lốp và ổn định hướng',
          'Giảm góc quay vòng tối thiểu',
          'Tăng tốc độ cực đại của động cơ'
        ],
        answerIndex: 1,
        explanation: 'Khi xe chạy dưới tác dụng lực cản lăn (xe cầu sau) hoặc lực kéo (xe cầu trước), các khớp cao su biến dạng làm bánh xe có xu hướng mở/chụm lại nên cần đặt độ chụm bù trước.'
      },
      {
        topic: 'Lý thuyết ô tô',
        question: 'Hiện tượng "thiếu lái" (Understeer) khi ô tô vào cua xảy ra khi:',
        options: [
          'Bánh sau mất bám trượt ngang nhiều hơn bánh trước làm đuôi xe văng ra ngoài',
          'Bánh trước mất bám trước bánh sau khiến xe có xu hướng đi rộng ra ngoài quỹ đạo cua dự kiến',
          'Vô lăng bị khóa cứng cơ khí',
          'Cả bốn bánh đều quay ngược chiều'
        ],
        answerIndex: 1,
        explanation: 'Thiếu lái xảy ra khi góc lệch hướng bánh trước lớn hơn bánh sau, bán kính quay vòng thực tế lớn hơn bán kính ứng với góc đánh lái.'
      },
      {
        topic: 'Lý thuyết ô tô',
        question: 'Theo nguyên lý hình học Ackermann để các bánh xe không bị trượt lết ngang khi ô tô quay vòng ở tốc độ thấp:',
        options: [
          'Bánh xe phía trong cua phải đánh lái một góc lớn hơn bánh xe phía ngoài cua',
          'Bánh xe phía ngoài cua phải đánh lái góc lớn hơn bánh phía trong',
          'Hai bánh trước luôn xoay góc bằng nhau tuyệt đối',
          'Bánh sau phải quay ngược chiều với bánh trước 45°'
        ],
        answerIndex: 0,
        explanation: 'Bánh phía trong chạy trên cung tròn bán kính nhỏ hơn nên cần góc đánh lái lớn hơn để đường vuông góc với các bánh xe giao nhau tại một tâm quay chung trên đường kéo dài trục sau.'
      },
      {
        topic: 'Lý thuyết ô tô',
        question: 'Yếu tố kết cấu nào giúp tăng tính ổn định chống lật ngang của ô tô khi vào cua?',
        options: [
          'Nâng cao trọng tâm xe và thu hẹp vết bánh xe',
          'Hạ thấp chiều cao trọng tâm h_g và tăng chiều rộng vết bánh xe B',
          'Tăng áp suất lốp lên gấp đôi mức quy định',
          'Tháo bỏ thanh cân bằng ngang'
        ],
        answerIndex: 1,
        explanation: 'Giới hạn lật ngang phụ thuộc tỉ số B / (2·h_g); trọng tâm thấp và vết bánh rộng giúp giảm mô-men lật do lực ly tâm.'
      },
      {
        topic: 'Lý thuyết ô tô',
        question: 'Tỉ số truyền của hộp số càng lớn (như số 1) thì lực kéo ở bánh xe chủ động và vận tốc xe tương ứng là:',
        options: [
          'Lực kéo lớn nhất và vận tốc cực đại ở số đó nhỏ nhất',
          'Lực kéo nhỏ nhất và vận tốc lớn nhất',
          'Lực kéo và vận tốc đều bằng 0',
          'Không ảnh hưởng đến lực kéo'
        ],
        answerIndex: 0,
        explanation: 'Tỉ số truyền lớn khuếch đại mô-men xoắn lên bánh xe để khởi hành và leo dốc, đồng thời chia nhỏ tốc độ quay của động cơ.'
      },

      // --- Hệ thống truyền lực (10 câu) ---
      {
        topic: 'Hệ thống truyền lực',
        question: 'Trình tự truyền mô-men từ động cơ ra bánh xe trên ô tô dẫn động cầu sau (FR) dùng hộp số sàn là:',
        options: [
          'Động cơ → Hộp số → Ly hợp → Các-đăng → Vi sai → Bánh xe',
          'Động cơ → Ly hợp → Hộp số → Trục các-đăng → Truyền lực chính & Vi sai → Bán trục → Bánh xe',
          'Động cơ → Vi sai → Ly hợp → Hộp số → Bánh xe',
          'Động cơ → Trục các-đăng → Hộp số → Ly hợp → Bánh xe'
        ],
        answerIndex: 1,
        explanation: 'Ly hợp đặt ngay sau bánh đà động cơ để ngắt nối truyền động vào hộp số, sau đó qua các-đăng đến cầu sau (truyền lực chính, vi sai, bán trục).'
      },
      {
        topic: 'Hệ thống truyền lực',
        question: 'Nhiệm vụ của ly hợp ma sát trên ô tô số sàn là:',
        options: [
          'Tăng tỉ số truyền khi leo dốc',
          'Nối và ngắt truyền động êm dịu giữa động cơ và hộp số khi khởi hành, sang số và bảo vệ quá tải',
          'Cho phép hai bánh xe quay khác tốc độ khi vào cua',
          'Thay đổi chiều quay của động cơ khi lùi xe'
        ],
        answerIndex: 1,
        explanation: 'Ly hợp giúp tách động cơ khỏi hộp số để sang số không va đập răng, đồng thời trượt êm khi khởi hành và trượt bảo vệ khi có xung tải đột ngột.'
      },
      {
        topic: 'Hệ thống truyền lực',
        question: 'Bộ đồng tốc (Synchronizer) trong hộp số sàn có chức năng gì?',
        options: [
          'Tăng áp suất dầu bôi trơn hộp số',
          'Làm đồng đều tốc độ góc giữa bánh răng gài số và trục bằng ma sát côn trước khi ống gài ăn khớp',
          'Khóa cứng trục sơ cấp với vỏ hộp số',
          'Tự động chuyển số không cần đạp côn'
        ],
        answerIndex: 1,
        explanation: 'Vành ma sát côn của bộ đồng tốc ép vào bánh răng cần gài giúp triệt tiêu chênh lệch tốc độ, cho phép vào số êm ái, tránh mẻ răng.'
      },
      {
        topic: 'Hệ thống truyền lực',
        question: 'Biến mô thủy lực (Torque Converter) trong hộp số tự động có cấp (AT) gồm ba bộ phận chính nào?',
        options: [
          'Đĩa ép, đĩa ma sát và vòng bi T',
          'Bánh bơm (Impeller), Bánh tuabin (Turbine) và Stator (bánh phản hướng)',
          'Bánh răng mặt trời, bánh răng bao và trục các-đăng',
          'Hai puly côn và dây đai thép'
        ],
        answerIndex: 1,
        explanation: 'Dòng dầu ATF từ bánh bơm đập vào cánh tuabin rồi qua Stator có khớp một chiều để khuếch đại mô-men xoắn ở giai đoạn khởi hành.'
      },
      {
        topic: 'Hệ thống truyền lực',
        question: 'Một bộ truyền bánh răng hành tinh đơn giản (Planetary gearset) gồm các phần tử cơ bản nào?',
        options: [
          'Trục vít, bánh vít và then hoa',
          'Bánh răng mặt trời (Sun), các bánh răng hành tinh (Planet) gắn trên cần dẫn (Carrier) và bánh răng bao (Ring)',
          'Bánh bơm, bánh tuabin và đĩa ly hợp',
          'Thanh răng và bánh răng trụ'
        ],
        answerIndex: 1,
        explanation: 'Bằng cách cố định hoặc nối các phần tử (Sun, Carrier, Ring) qua ly hợp và phanh dải, bộ truyền hành tinh tạo ra nhiều tỉ số truyền và số lùi gọn nhẹ.'
      },
      {
        topic: 'Hệ thống truyền lực',
        question: 'Hộp số vô cấp CVT (Continuously Variable Transmission) thay đổi tỉ số truyền liên tục bằng cách nào?',
        options: [
          'Thay đổi số lượng xi-lanh hoạt động',
          'Thay đổi đường kính làm việc hiệu dụng của hai puly côn (chủ động và bị động) nối bằng dây đai/xích thép',
          'Trượt ly hợp ma sát liên tục',
          'Đóng mở van điện từ trên đường khí xả'
        ],
        answerIndex: 1,
        explanation: 'Khi má puly ép vào hoặc mở ra bằng áp suất thủy lực, bán kính tiếp xúc dây đai thay đổi vô cấp, giữ động cơ ở vùng vòng tua tối ưu.'
      },
      {
        topic: 'Hệ thống truyền lực',
        question: 'Vì sao trục các-đăng nối từ hộp số đến cầu sau cần có khớp các-đăng (Universal joint) và khớp trượt then hoa?',
        options: [
          'Để giảm trọng lượng xe',
          'Để truyền mô-men khi góc nghiêng và khoảng cách giữa hộp số và cầu sau thay đổi liên tục theo dao động hệ thống treo',
          'Để thay đổi chiều quay trục bánh xe',
          'Để làm mát dầu cầu'
        ],
        answerIndex: 1,
        explanation: 'Khi xe đi qua mấp mô, cầu sau nhún lên xuống làm góc lệch và chiều dài đoạn nối thay đổi; khớp các-đăng bù góc lệch còn khớp then hoa bù chiều dài.'
      },
      {
        topic: 'Hệ thống truyền lực',
        question: 'Công dụng chính của bộ vi sai (Differential) đặt tại cầu chủ động là:',
        options: [
          'Khóa cứng hai bánh xe quay cùng tốc độ ở mọi lúc',
          'Cho phép hai bánh xe chủ động quay với tốc độ khác nhau khi xe vào cua hoặc đi đường gồ ghề mà vẫn truyền lực kéo',
          'Thay thế hoàn toàn hộp số chính',
          'Tăng tốc độ động cơ'
        ],
        answerIndex: 1,
        explanation: 'Khi vào cua, bánh ngoài đi quãng đường dài hơn bánh trong; bộ vi sai phân chia chuyển động quay để tránh trượt lết lốp và xoắn gãy bán trục.'
      },
      {
        topic: 'Hệ thống truyền lực',
        question: 'Nhược điểm của vi sai mở (Open differential) được khắc phục bằng vi sai hạn chế trượt (LSD - Limited Slip Differential) là gì?',
        options: [
          'Vi sai mở không vào cua được',
          'Khi một bánh rơi vào vũng bùn/băng mất bám, vi sai mở dồn toàn bộ tốc độ quay sang bánh trượt khiến xe không tiến được',
          'Vi sai mở làm xe chỉ đi lùi',
          'Vi sai mở tiêu thụ điện năng ắc quy quá lớn'
        ],
        answerIndex: 1,
        explanation: 'LSD tạo ma sát nội hoặc dùng cơ cấu xoắn/điện tử để truyền một phần mô-men sang bánh còn độ bám khi bánh kia bị trượt quay.'
      },
      {
        topic: 'Hệ thống truyền lực',
        question: 'Bộ truyền lực chính (Final drive) trong cầu xe gồm bánh răng quả dứa và bánh răng vành chậu có tác dụng:',
        options: [
          'Giảm mô-men xoắn và tăng tốc độ bánh xe',
          'Giảm tốc độ quay, tăng mô-men xoắn lần cuối và đổi hướng truyền lực 90° (trên xe dẫn động cầu sau)',
          'Ngắt truyền động khi đạp phanh',
          'Tạo điện áp cho máy phát'
        ],
        answerIndex: 1,
        explanation: 'Truyền lực chính thường có tỉ số truyền từ 3 đến 5 để tăng mô-men kéo ra bánh xe và chuyển phương truyền động dọc trục sang ngang cầu.'
      },

      // --- Phanh, Lái & Treo (10 câu) ---
      {
        topic: 'Phanh/Lái/Treo',
        question: 'Hệ thống chống bó cứng phanh ABS (Anti-lock Braking System) hoạt động nhằm mục tiêu:',
        options: [
          'Khóa cứng hoàn toàn 4 bánh xe ngay lập tức',
          'Điều chỉnh áp suất phanh theo xung để giữ độ trượt bánh xe trong vùng tối ưu (~10–20%), giúp duy trì khả năng đánh lái tránh chướng ngại vật khi phanh gấp',
          'Chỉ tác động lên phanh tay',
          'Tắt động cơ khi người lái đạp phanh'
        ],
        answerIndex: 1,
        explanation: 'Khi bánh xe bị bó cứng (trượt 100%), lực bám ngang mất hoàn toàn khiến xe không rẽ được; ABS nhả/bóp phanh liên tục để giữ lực bám dọc và ngang.'
      },
      {
        topic: 'Phanh/Lái/Treo',
        question: 'Hệ thống phân phối lực phanh điện tử EBD (Electronic Brakeforce Distribution) thực hiện chức năng:',
        options: [
          'Phân bổ lực phanh hợp lý giữa bánh trước và bánh sau (hoặc trái/phải) tùy theo tải trọng và độ dồn tải khi phanh',
          'Tăng công suất động cơ khi lên dốc',
          'Bơm hơi tự động cho lốp xe',
          'Khóa vi sai trung tâm'
        ],
        answerIndex: 0,
        explanation: 'Khi phanh, trọng lượng dồn về cầu trước và tải trọng sau xe thay đổi; EBD điều tiết van ABS để tránh bánh sau bó cứng sớm gây văng đuôi.'
      },
      {
        topic: 'Phanh/Lái/Treo',
        question: 'Hệ thống cân bằng điện tử ESP / ESC sử dụng cảm biến nào để phát hiện xe đang bị trượt ngang (thiếu lái hoặc thừa lái)?',
        options: [
          'Chỉ cảm biến nhiệt độ nước làm mát',
          'Cảm biến góc lái vô lăng, cảm biến tốc độ góc lệch thân xe (Yaw rate) và cảm biến gia tốc ngang',
          'Cảm biến áp suất dầu bôi trơn động cơ',
          'Cảm biến mức nhiên liệu'
        ],
        answerIndex: 1,
        explanation: 'ESP so sánh hướng người lái muốn đi (từ góc lái) với chuyển động quay thực tế của thân xe (Yaw rate), từ đó phanh độc lập từng bánh và giảm ga để ổn định xe.'
      },
      {
        topic: 'Phanh/Lái/Treo',
        question: 'Bộ trợ lực phanh chân không (Vacuum brake booster) sử dụng nguồn năng lượng nào để khuếch đại lực đạp phanh của người lái?',
        options: [
          'Áp suất khí nén từ máy nén riêng trên mọi xe con',
          'Chênh lệch áp suất giữa áp suất khí quyển và độ chân không (lấy từ đường ống nạp hoặc bơm chân không)',
          'Dòng điện 12V từ ắc quy',
          'Lực ly tâm của bánh xe'
        ],
        answerIndex: 1,
        explanation: 'Màng cao su trong bầu trợ lực chịu một bên là chân không và một bên là khí quyển khi mở van, tạo lực đẩy phụ trợ vào xy-lanh phanh chính.'
      },
      {
        topic: 'Phanh/Lái/Treo',
        question: 'Ưu điểm lớn nhất của phanh đĩa (Disc brake) so với phanh tang trống (Drum brake) khi phanh liên tục ở tốc độ cao là:',
        options: [
          'Không cần má phanh',
          'Tản nhiệt ra không khí tốt hơn, ít bị hiện tượng mất hiệu quả phanh do quá nhiệt (Brake fade) và thoát nước nhanh',
          'Tạo ra hiệu ứng tự xiết cơ khí cực mạnh',
          'Hoạt động không cần dầu phanh'
        ],
        answerIndex: 1,
        explanation: 'Đĩa phanh lộ thiên quay trong dòng không khí nên tản nhiệt nhanh và tự văng nước, giữ hệ số ma sát ổn định.'
      },
      {
        topic: 'Phanh/Lái/Treo',
        question: 'So với trợ lực lái thủy lực (HPS), hệ thống trợ lực lái điện (EPS) có ưu điểm nổi bật nào?',
        options: [
          'Tiêu tốn nhiên liệu hơn do bơm thủy lực chạy liên tục',
          'Tiết kiệm nhiên liệu (chỉ tiêu thụ điện khi đánh lái), gọn nhẹ và dễ tích hợp các tính năng ADAS như hỗ trợ giữ làn đường',
          'Cần thay dầu trợ lực lái mỗi 5.000 km',
          'Không thể hoạt động ở tốc độ cao'
        ],
        answerIndex: 1,
        explanation: 'EPS dùng mô-tơ điện điều khiển theo mô-men đánh lái và tốc độ xe, loại bỏ bơm thủy lực, dây đai và đường ống dầu.'
      },
      {
        topic: 'Phanh/Lái/Treo',
        question: 'Cơ cấu lái loại "Bánh răng – Thanh răng" (Rack and Pinion) được sử dụng rộng rãi trên xe du lịch hiện đại nhờ đặc điểm:',
        options: [
          'Cồng kềnh, có độ rơ lớn',
          'Kết cấu đơn giản, nhỏ gọn, độ chính xác và cảm giác mặt đường cao',
          'Chỉ dùng được cho xe tải nặng trên 20 tấn',
          'Không cần khớp cầu rô-tuyn lái'
        ],
        answerIndex: 1,
        explanation: 'Thanh răng truyền chuyển động trực tiếp tới thanh nối lái hai bên, giảm số lượng khớp trung gian và tăng độ nhạy vô lăng.'
      },
      {
        topic: 'Phanh/Lái/Treo',
        question: 'Hệ thống treo độc lập kiểu MacPherson thường dùng ở cầu trước xe du lịch có đặc điểm kết cấu nào?',
        options: [
          'Dùng nhíp lá bán elip nằm dọc',
          'Kết hợp ống giảm chấn thủy lực làm trụ dẫn hướng chịu lực ngang cùng một càng chữ A phía dưới',
          'Nối cứng hai bánh trái và phải bằng dầm cầu liền',
          'Không sử dụng lò xo đàn hồi'
        ],
        answerIndex: 1,
        explanation: 'Treo MacPherson gọn nhẹ, chừa không gian rộng cho khoang động cơ đặt ngang và hệ thống dẫn động cầu trước.'
      },
      {
        topic: 'Phanh/Lái/Treo',
        question: 'Nhiệm vụ chính của bộ giảm chấn (Shock absorber / Damper) trong hệ thống treo ô tô là:',
        options: [
          'Nâng đỡ toàn bộ khối lượng tĩnh của thân xe',
          'Dập tắt nhanh dao động của thân xe và bánh xe bằng cách chuyển cơ năng dao động thành nhiệt năng qua tiết lưu dầu',
          'Thay đổi góc đặt bánh xe khi vào cua',
          'Cung cấp áp suất cho hệ thống phanh'
        ],
        answerIndex: 1,
        explanation: 'Nếu chỉ có lò xo, xe sẽ dao động kéo dài sau khi qua ổ gà; giảm chấn tạo lực cản tỉ lệ vận tốc dịch chuyển để dập tắt dao động nhanh chóng.'
      },
      {
        topic: 'Phanh/Lái/Treo',
        question: 'Thanh cân bằng (Stabilizer bar / Anti-roll bar) nối giữa hai bên hệ thống treo có tác dụng:',
        options: [
          'Làm cứng hoàn toàn hệ thống treo khi hai bánh cùng nhún đều',
          'Giảm độ nghiêng ngang thân xe khi vào cua bằng lực xoắn đàn hồi khi hai bánh nhún lệch nhau',
          'Thay thế lò xo trụ',
          'Ngăn bánh xe quay ngược'
        ],
        answerIndex: 1,
        explanation: 'Khi xe đi thẳng qua gờ đều, thanh cân bằng xoay tự do không cản trở độ êm; khi vào cua một bên nén một bên giãn, thanh bị xoắn để chống nghiêng thân xe.'
      },

      // --- Điện & Điện tử ô tô (10 câu) ---
      {
        topic: 'Điện ô tô',
        question: 'Một bình ắc quy chì-axit 12V tiêu chuẩn trên ô tô con được cấu tạo bởi bao nhiêu ngăn (cell) mắc nối tiếp?',
        options: ['3 ngăn (mỗi ngăn ~4.2V)', '6 ngăn (mỗi ngăn ~2.1V khi nạp đầy)', '12 ngăn (mỗi ngăn ~1.0V)', '2 ngăn (mỗi ngăn 6V)'],
        answerIndex: 1,
        explanation: 'Mỗi ngăn ắc quy chì-axit có suất điện động danh định 2V (khoảng 2.1V khi nạp đầy), mắc nối tiếp 6 ngăn cho điện áp ~12.6V.'
      },
      {
        topic: 'Điện ô tô',
        question: 'Khi động cơ ô tô đang nổ máy bình thường, điện áp đo tại hai cọc ắc quy do máy phát điện và bộ tiết chế (Voltage regulator) duy trì nằm trong khoảng:',
        options: ['9.5V – 10.5V', '11.5V – 12.0V', '13.8V – 14.5V', '18.0V – 24.0V'],
        answerIndex: 2,
        explanation: 'Máy phát cần duy trì điện áp cao hơn điện áp tĩnh của ắc quy (khoảng 13.8V–14.5V) để vừa cấp tải điện trên xe vừa nạp lại cho ắc quy.'
      },
      {
        topic: 'Điện ô tô',
        question: 'Máy phát điện trên ô tô hiện đại (Alternator) tạo ra dòng điện bên trong cuộn stator ở dạng nào trước khi đưa qua cầu chỉnh lưu diode?',
        options: [
          'Dòng điện một chiều phẳng',
          'Dòng điện xoay chiều 3 pha',
          'Xung điện cao áp 20.000 V',
          'Dòng điện xoay chiều 1 pha tần số 50 Hz cố định'
        ],
        answerIndex: 1,
        explanation: 'Cuộn stator 3 pha tạo điện xoay chiều 3 pha (tần số biến thiên theo vòng tua), sau đó cầu 6 diode chỉnh lưu thành điện DC 14V.'
      },
      {
        topic: 'Điện ô tô',
        question: 'Hệ thống đánh lửa trực tiếp kiểu bô-bin đơn trên từng bugi (COP - Coil-on-Plug) có ưu điểm nào so với hệ thống dùng bộ chia điện (Delco) cơ khí?',
        options: [
          'Giảm tổn hao cao áp trên dây phin, điều khiển góc đánh lửa sớm chính xác cho từng xi-lanh và không có chi tiết tiếp điểm cơ khí mòn',
          'Chỉ dùng được cho động cơ Diesel',
          'Không cần ECU điều khiển',
          'Giảm điện áp đánh lửa xuống còn 12V'
        ],
        answerIndex: 0,
        explanation: 'Mỗi xi-lanh có bô-bin riêng nhận xung điều khiển trực tiếp từ ECU, tăng năng lượng tia lửa và độ bền hệ thống.'
      },
      {
        topic: 'Điện ô tô',
        question: 'Cảm biến vị trí trục khuỷu (CKP - Crankshaft Position Sensor) cung cấp tín hiệu quan trọng nào cho hộp điều khiển động cơ ECU?',
        options: [
          'Nhiệt độ khí nạp',
          'Tốc độ quay động cơ (RPM) và vị trí điểm chết trên (ĐCT) để điều khiển thời điểm phun nhiên liệu và đánh lửa',
          'Áp suất lốp xe',
          'Góc mở cửa xe'
        ],
        answerIndex: 1,
        explanation: 'Không có tín hiệu CKP, ECU không biết vị trí piston và tốc độ trục khuỷu nên đa số động cơ sẽ ngừng phun xăng/đánh lửa (không nổ máy).'
      },
      {
        topic: 'Điện ô tô',
        question: 'Cảm biến ô-xy (Oxygen / Lambda sensor) lắp trên đường ống xả có nhiệm vụ gì?',
        options: [
          'Đo lưu lượng không khí sạch đi vào lọc gió',
          'Đo nồng độ ô-xy dư trong khí xả để gửi phản hồi giúp ECU điều chỉnh lượng phun nhiên liệu giữ tỉ lệ hòa khí quanh λ ≈ 1',
          'Làm giảm tiếng ồn ống xả',
          'Đo áp suất dầu động cơ'
        ],
        answerIndex: 1,
        explanation: 'Tín hiệu điện áp từ cảm biến ô-xy (dao động quanh 0.1V nghèo – 0.9V giàu) giúp ECU thực hiện điều khiển vòng kín (Closed-loop fuel trim).'
      },
      {
        topic: 'Điện ô tô',
        question: 'Mạng truyền thông CAN bus (Controller Area Network) trên ô tô sử dụng hai dây tín hiệu CAN-H và CAN-L theo nguyên lý truyền vi sai nhằm mục đích:',
        options: [
          'Cấp nguồn 220V cho đèn pha',
          'Cho phép nhiều ECU trao đổi dữ liệu tốc độ cao với khả năng chống nhiễu điện từ rất tốt và giảm số lượng dây dẫn',
          'Truyền tín hiệu âm thanh analog trực tiếp ra loa',
          'Thay thế hoàn toàn cầu chì bảo vệ'
        ],
        answerIndex: 1,
        explanation: 'Hai dây xoắn đôi CAN-H và CAN-L truyền điện áp vi sai đối xứng, giúp triệt tiêu nhiễu chung (common-mode noise) trong môi trường khoang máy.'
      },
      {
        topic: 'Điện ô tô',
        question: 'Trong hệ thống phun xăng điện tử (EFI), ECU xác định lượng không khí nạp vào xi-lanh chủ yếu dựa vào tín hiệu của cảm biến nào?',
        options: [
          'Cảm biến lưu lượng khí nạp (MAF) hoặc cảm biến áp suất tuyệt đối đường ống nạp (MAP)',
          'Cảm biến tốc độ bánh xe ABS',
          'Cảm biến góc đánh lái',
          'Cảm biến mức nước rửa kính'
        ],
        answerIndex: 0,
        explanation: 'MAF đo trực tiếp khối lượng không khí qua họng nạp, còn hệ thống dùng MAP kết hợp nhiệt độ khí nạp và RPM để tính khối lượng khí nạp.'
      },
      {
        topic: 'Điện ô tô',
        question: 'Theo chuẩn mã lỗi chẩn đoán OBD-II trên ô tô (ví dụ P0301), chữ cái đầu tiên "P" biểu thị hệ thống nào?',
        options: [
          'Chassis (Khung gầm, phanh, lái)',
          'Powertrain (Hệ thống động cơ và hộp số truyền lực)',
          'Body (Thân xe, điều hòa, túi khí)',
          'Network (Mạng truyền thông CAN)'
        ],
        answerIndex: 1,
        explanation: 'Quy ước OBD-II: P là Powertrain (động cơ/truyền lực), C là Chassis, B là Body, U là User/Network communication.'
      },
      {
        topic: 'Điện ô tô',
        question: 'Cơ chế phanh tái sinh (Regenerative braking) trên xe Hybrid (HEV) và xe điện (EV) hoạt động theo nguyên lý nào?',
        options: [
          'Dùng nhiệt lượng từ má phanh làm sôi nước',
          'Chuyển mô-tơ kéo sang chế độ máy phát điện khi giảm tốc/rá phanh, biến động năng xe thành điện năng nạp lại vào pin cao áp',
          'Đẩy không khí nén vào lốp xe',
          'Ngắt hoàn toàn kết nối giữa bánh xe và hệ thống truyền động'
        ],
        answerIndex: 1,
        explanation: 'Phanh tái sinh tạo mô-men hãm điện từ hỗ trợ giảm tốc xe, đồng thời thu hồi phần lớn động năng thường bị lãng phí thành nhiệt ở phanh ma sát.'
      }
    ]
  };

  if (typeof window !== 'undefined') {
    window.MECHDRIVE_QUESTION_BANK = MECHDRIVE_QUESTION_BANK;
  }
  if (root && typeof root === 'object') {
    root.MECHDRIVE_QUESTION_BANK = MECHDRIVE_QUESTION_BANK;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = MECHDRIVE_QUESTION_BANK;
  }
})(typeof window !== 'undefined' ? window : globalThis);
