window.KTPM_DATA = window.KTPM_DATA || {};

window.KTPM_DATA.oralTopics = [
  { id: "f01", order: 1, title: "Bài 1: Nhập môn KTPM", short: "Nhập môn", lessonId: "f01" },
  { id: "f02", order: 2, title: "Bài 2: Thuộc tính chất lượng", short: "Thuộc tính CL", lessonId: "f02" },
  { id: "f03", order: 3, title: "Bài 3: 5 Kiểu kiến trúc", short: "Kiểu kiến trúc", lessonId: "f03" },
  { id: "f04", order: 4, title: "Bài 4: 5 Design Patterns gốc", short: "5 Patterns gốc", lessonId: "f04" },
  { id: "f05", order: 5, title: "Bài 5: Thiết kế kiến trúc", short: "Thiết kế KT", lessonId: "f05" },
  { id: "f06", order: 6, title: "Bài 6: Publisher–Subscriber", short: "Pub/Sub", lessonId: "f06" },
  { id: "f07", order: 7, title: "Bài 7: Mẫu cho Cơ sở dữ liệu", short: "Mẫu CSDL", lessonId: "f07" },
  { id: "f08", order: 8, title: "Bài 8: Bảo mật & API Gateway", short: "Bảo mật & GW", lessonId: "f08" },
  { id: "f09", order: 9, title: "Bài 9: Hiệu năng & Chịu tải", short: "Hiệu năng", lessonId: "f09" },
  { id: "f10", order: 10, title: "Bài 10: Triển khai & Tích hợp", short: "Tích hợp", lessonId: "f10" },
  { id: "f11", order: 11, title: "Bài 11: Thiết kế cho Độ tin cậy", short: "Độ tin cậy", lessonId: "f11" },
  { id: "syl", order: 12, title: "Mở rộng theo Đề cương", short: "Theo đề cương", lessonId: null },
  { id: "case", order: 13, title: "Tình huống thiết kế & Hỏi xoáy", short: "Tình huống", lessonId: null }
];

window.KTPM_DATA.oralQuestions = window.KTPM_DATA.oralQuestions || [];
window.KTPM_DATA.oralQuestions.push(
  /* ==================== BÀI 1: NHẬP MÔN KTPM (14 câu) ==================== */
  {
    id: "i1", topic: "f01", kind: "Cơ bản",
    q: "Kiến trúc phần mềm là gì? Nêu ít nhất hai định nghĩa và điểm chung.",
    a: [
      "<b>Taylor:</b> tập các quyết định thiết kế chủ chốt (principal design decisions); bản thiết kế cho việc xây dựng và tiến hóa phần mềm.",
      "<b>Len Bass:</b> tập các cấu trúc cần để suy luận về hệ thống, gồm phần tử phần mềm, quan hệ giữa chúng và thuộc tính của cả hai.",
      "<b>IEEE:</b> tổ chức nền tảng của hệ thống thể hiện qua thành phần, quan hệ với nhau và môi trường, cùng các nguyên tắc chi phối thiết kế và tiến hóa.",
      "<b>Richards & Ford (4 trụ cột):</b> cấu trúc hệ thống + đặc tính kiến trúc ('-ilities') + quyết định kiến trúc + nguyên lý thiết kế. Ralph Johnson: 'Architecture is about the important stuff.'",
      "Điểm chung: là sự trừu tượng hóa cấu trúc & tương tác để thỏa mãn cả yêu cầu chức năng lẫn phi chức năng."
    ],
    f: "Làm sao phân biệt đâu là quyết định 'kiến trúc' với quyết định code bình thường? Quyết định kiến trúc là thứ đắt và khó đổi về sau, ảnh hưởng diện rộng tới các thuộc tính chất lượng (chọn DB, đồng bộ hay bất đồng bộ, monolith hay phân tán).",
    s: "1-Introduction tr.3–8"
  },
  {
    id: "i2", topic: "f01", kind: "Cơ bản",
    q: "Vì sao kiến trúc phần mềm lại quan trọng trong vòng đời dự án?",
    a: [
      "Hỗ trợ hoặc hạn chế thuộc tính chất lượng: hiệu năng gắn với tài nguyên dùng chung & tần suất giao tiếp; khả năng thay đổi gắn với cách gán trách nhiệm vào mô-đun.",
      "Suy luận và quản lý thay đổi: cô lập thay đổi trong phạm vi nhỏ (method, class, package) và đánh giá hậu quả trước khi sửa.",
      "Phương tiện giao tiếp chung (trừu tượng hóa) giữa khách hàng, người dùng, PM và lập trình viên.",
      "Đặt ràng buộc cho cài đặt; ảnh hưởng cấu trúc tổ chức nhóm (Conway's Law); hỗ trợ phát triển tăng dần, ước lượng chi phí và tái sử dụng."
    ],
    f: "Kiến trúc tốt có tự đảm bảo hệ thống đạt hiệu năng cao không? Không — lợi ích của kiến trúc hoàn toàn có thể bị 'xóa sạch' bởi phần cài đặt (implementation) kém như truy vấn N+1 hay rò rỉ kết nối.",
    s: "1-Introduction tr.9–13"
  },
  {
    id: "i3", topic: "f01", kind: "Cơ bản",
    q: "Architecture debt (nợ kiến trúc) và Giả thuyết Design Stamina của Martin Fowler nói lên điều gì?",
    a: [
      "Nợ kiến trúc là những lối tắt ở mức cấu trúc (phụ thuộc vòng, module ôm đồm, bỏ qua phân lớp sạch) giúp ra tính năng nhanh ban đầu nhưng bắt trả 'lãi' công sức ở mọi thay đổi sau.",
      "Trên biểu đồ Design Stamina: đường 'No design' tăng nhanh lúc đầu rồi nhanh chóng đi ngang (plateau); đường 'Good design' khởi đầu chậm hơn nhưng vượt qua 'Design Payoff Line' sẽ tăng tuyến tính vượt trội.",
      "Ý nghĩa thực tế: dưới Design Payoff Line (prototype vứt đi, dự án siêu ngắn) có thể đánh đổi thiết kế lấy tốc độ; vượt đường này không còn đánh đổi nào có lợi."
    ],
    f: "Làm sao trả nợ kiến trúc ở hệ thống đang chạy thật? Tái cấu trúc từng bước có kế hoạch, dùng Strangler Fig hoặc Anti-Corruption Layer thay vì đập đi viết lại từ đầu.",
    s: "1-Introduction tr.14"
  },
  {
    id: "i4", topic: "f01", kind: "Cơ bản",
    q: "Vai trò và 3 nhóm kỹ năng của Kiến trúc sư phần mềm là gì?",
    a: [
      "5 vai trò: nắm Architectural Drivers · thiết kế kiến trúc · nhận diện rủi ro kỹ thuật · lãnh đạo kỹ thuật (technical leadership) · đảm bảo chất lượng.",
      "3 nhóm kỹ năng: kỹ thuật (rộng và đủ sâu), kỹ năng mềm (giao tiếp, dẫn dắt, thương lượng đánh đổi), và kiến thức miền nghiệp vụ (domain knowledge)."
    ],
    f: "Vì sao kiến trúc sư cần kiến thức miền nghiệp vụ? Vì không hiểu nghiệp vụ (VD thanh toán ngân hàng vs mạng xã hội) thì không xác định đúng Architectural Drivers và dễ chọn sai trade-off.",
    s: "1-Introduction tr.15–16"
  },
  {
    id: "i5", topic: "f01", kind: "Phân biệt",
    q: "Mối quan hệ giữa Kiến trúc sư (Architect) và Lập trình viên (Developer) thay đổi thế nào từ mô hình cũ sang hiện đại?",
    a: [
      "Mô hình cũ (tường ngăn 1 chiều): Architect tạo Architecture Characteristics, Style và Component Structure rồi ném qua tường cho Developer làm Class Design, UI và Source Code.",
      "Nhược điểm mô hình cũ: kiến trúc xa rời thực tế cài đặt, Developer không hiểu lý do quyết định nên dễ phá vỡ cấu trúc.",
      "Mô hình hiện đại: xóa tường ngăn, thiết lập vòng phản hồi hai chiều liên tục kèm Leadership và Mentoring từ Architect tới Developer."
    ],
    f: "Nếu Developer phát hiện thiết kế của Architect gây nút thắt hiệu năng khi code thật thì nên xử lý thế nào? Phản hồi ngược ngay để hai bên cùng điều chỉnh kiến trúc qua vòng lặp, không tự ý lách luật tạo nợ kiến trúc.",
    s: "1-Introduction tr.17–18"
  },
  {
    id: "i6", topic: "f01", kind: "Cơ bản",
    q: "Yêu cầu có mấy loại và kiến trúc thỏa mãn từng loại theo cách nào?",
    a: [
      "<b>Yêu cầu chức năng (What):</b> thỏa mãn bằng cách gán trách nhiệm (chức năng) vào các phần tử của kiến trúc.",
      "<b>Yêu cầu thuộc tính chất lượng / Phi chức năng (How well):</b> thỏa mãn thông qua các cấu trúc (structures) và chiến thuật.",
      "<b>Ràng buộc (Constraints):</b> thỏa mãn bằng cách chấp nhận các quyết định có trước (ngôn ngữ, nền tảng, luật pháp, ngân sách).",
      "Chốt ý quan trọng: Chức năng KHÔNG quyết định kiến trúc — cùng một tập chức năng có vô số kiến trúc đáp ứng được; chính QA và ràng buộc mới ép ta chia lớp hay tách service."
    ],
    f: "Cho một ví dụ về Constraint buộc phải chấp nhận khi thiết kế? VD: tổ chức chỉ có đội Java và hợp đồng bắt buộc chạy trên PostgreSQL nội bộ → không thể tự ý chọn Go + dịch vụ cloud bên ngoài.",
    s: "1-Introduction tr.20–22"
  },
  {
    id: "i7", topic: "f01", kind: "Phân biệt",
    q: "Phân biệt yêu cầu chức năng và thuộc tính chất lượng qua ví dụ thực tế (Sign up / App đặt đồ ăn).",
    a: [
      "Ví dụ nút 'Sign up': bấm mở form đăng ký là Chức năng; mở trong bao lâu (Performance), dễ dùng không (Usability), số lần lỗi không vào được (Availability) là Thuộc tính chất lượng.",
      "Ví dụ App đặt đồ ăn: bao nhiêu user cùng lúc / độ trễ chuyển trang (Performance); 10K lên 15K cắm thêm RAM/máy được không (Scalability); tháng down mấy lần (Availability).",
      "Bảo vệ nhiều tầng & mã hóa (Security); nối Momo, GrabFood (Integrability); nâng cấp thuật toán tìm kiếm ảnh hưởng mấy mô-đun (Modifiability); autocomplete, hủy món, chạy trên mobile (Usability).",
      "Lưu ý: ranh giới giữa chức năng và QA đôi khi không tuyệt đối rõ (VD chức năng 'đăng nhập' vừa là chức năng vừa phục vụ Security)."
    ],
    f: "Khách hàng nói 'hệ thống phải nhanh và bảo mật tốt' — câu này đã đủ để thiết kế kiến trúc chưa? Chưa, vì không đo được; phải cụ thể hóa thành số liệu (VD p95 < 500ms ở 1.000 user đồng thời, mã hóa TLS 1.3 + JWT).",
    s: "1-Introduction tr.23–33"
  },
  {
    id: "i8", topic: "f01", kind: "Hỏi xoáy",
    q: "Áp dụng phát triển linh hoạt (Agile) thì có cần thiết kế kiến trúc phần mềm không?",
    a: [
      "Vẫn rất cần, nhưng theo hướng vừa đủ (Just Enough Architecture) thay vì thiết kế cứng nhắc 100% từ đầu (Big Design Up Front).",
      "Chốt sớm các quyết định đắt giá/khó đổi (Architectural Drivers, ràng buộc cốt lõi, kiểu kiến trúc nền), phần chi tiết tiến hóa dần qua các sprint.",
      "Nếu nghĩ Agile là 'không cần kiến trúc' thì theo Design Stamina Hypothesis, nợ kiến trúc sẽ sớm làm dự án tê liệt."
    ],
    f: "Công cụ nào giúp xác minh quyết định kiến trúc trong môi trường Agile? Architectural Spike (thử nghiệm kỹ thuật nhỏ) và các vòng lặp ngắn kiểu ADD.",
    s: "1-Introduction tr.34"
  },
  {
    id: "i9", topic: "f01", kind: "Phân biệt",
    q: "Phân biệt 4 thuật ngữ: System Architecture, Data Architecture, Security Architecture và Enterprise Architecture.",
    a: [
      "<b>System Architecture:</b> bao quát cả phần cứng, mạng lẫn phần mềm để toàn bộ hệ thống vận hành hài hòa.",
      "<b>Data Architecture:</b> tập trung cách lưu trữ, tổ chức, di chuyển, đồng bộ và quản trị dữ liệu.",
      "<b>Security Architecture:</b> thiết kế các lớp phòng thủ, kiểm soát truy cập, mã hóa và quản lý rủi ro an ninh toàn hệ thống.",
      "<b>Enterprise Architecture:</b> tầm toàn doanh nghiệp — gắn kết chiến lược kinh doanh, quy trình, con người và nhiều hệ thống CNTT khác nhau."
    ],
    f: "Software Architecture nằm ở đâu trong 4 khái niệm này? Nó tập trung vào cấu trúc phần mềm bên trong một hệ thống, phối hợp chặt với Data và Security Architecture và nằm dưới định hướng Enterprise Architecture.",
    s: "1-Introduction tr.19"
  },
  {
    id: "i10", topic: "f01", kind: "Tình huống",
    q: "Một nhóm lập trình viên thiết kế sơ đồ Microservices rất đẹp, nhưng khi chạy thật trang danh sách sản phẩm mất 6 giây mới tải xong. Điều này chứng minh nguyên lý gì?",
    a: [
      "Chứng minh lưu ý kinh điển: kiến trúc chỉ TẠO ĐIỀU KIỆN cho thuộc tính chất lượng; lợi ích của kiến trúc hoàn toàn có thể bị 'xóa' bởi cài đặt (implementation) kém hoặc chọn sai kiến trúc cho bài toán.",
      "Nguyên nhân có thể từ cài đặt kém (query N+1, thiếu index, không đóng kết nối) hoặc từ chính việc tách nhỏ quá mức khiến một màn hình phải gọi tuần tự qua mạng quá nhiều lần (tăng overhead giao tiếp)."
    ],
    f: "Nếu nguyên nhân là do gọi tuần tự nhiều service qua mạng thì dùng mẫu nào cải thiện? Gateway Aggregation (gọi song song rồi gộp) hoặc gom bớt service có coupling cao về gần nhau.",
    s: "1-Introduction tr.10"
  },
  {
    id: "i11", topic: "f01", kind: "Hỏi xoáy",
    q: "Vì sao slide nói các thuộc tính chất lượng 'không có định nghĩa thống nhất' và hay 'chồng chéo'?",
    a: [
      "Mỗi chuẩn (ISO 25010, SEI/Bass, Microsoft, Richards & Ford) phân loại và đặt tên khác nhau — VD Reliability, Availability và Fault Tolerance có vùng giao nhau rất lớn.",
      "Vì vậy khi trao đổi với khách hàng và nhóm phát triển, kiến trúc sư KHÔNG chỉ nói tên thuộc tính chung chung mà phải diễn tả thành câu hỏi/kịch bản cụ thể đo được (VD: 'tháng down tối đa bao nhiêu phút?')."
    ],
    f: "Phân biệt nhanh Availability và Reliability? Availability đo tỷ lệ thời gian hệ thống sẵn sàng phục vụ (kể cả khi có lỗi nhưng hồi phục nhanh); Reliability đo khả năng chạy đúng liên tục không xảy ra lỗi trong một khoảng thời gian.",
    s: "1-Introduction tr.24–25"
  },
  {
    id: "i12", topic: "f01", kind: "Tình huống",
    q: "Nếu phải xây một MVP thử nghiệm ý tưởng khởi nghiệp trong 2 tuần (có thể bỏ đi làm lại nếu không ai dùng), bạn áp dụng bài học từ Design Stamina thế nào?",
    a: [
      "Đây là trường hợp nằm dưới 'Design Payoff Line': chấp nhận đánh đổi một phần độ tinh xảo kiến trúc (VD làm Monolith đơn giản, ít tầng trừu tượng) để ra thị trường nhanh nhất.",
      "Tuy nhiên, ngay khi sản phẩm có người dùng thật và chuẩn bị phát triển dài hạn (tiến gần Payoff Line), bắt buộc phải đầu tư kiến trúc sạch để tránh đâm vào ngưỡng phẳng (plateau) của nợ kiến trúc."
    ],
    f: "Kể cả khi làm MVP 2 tuần, thứ gì vẫn KHÔNG được cắt bỏ? Bảo mật cơ bản ở biên tin cậy (xác thực, chống SQLi, không lộ mật khẩu/dữ liệu người dùng) và sao lưu tránh mất dữ liệu.",
    s: "1-Introduction tr.14"
  },
  {
    id: "i13", topic: "f01", kind: "Cơ bản",
    q: "Architectural Drivers (các yếu tố quyết định kiến trúc) bao gồm những gì?",
    a: [
      "Gồm 4 nhóm chính: (1) Mục tiêu thiết kế / mục tiêu kinh doanh, (2) Các yêu cầu chức năng cốt lõi (primary functional requirements), (3) Các thuộc tính chất lượng quan trọng nhất (ASR), và (4) Các ràng buộc kỹ thuật & tổ chức (constraints).",
      "Kiến trúc sư phải nắm rõ drivers trước khi vẽ bất kỳ sơ đồ nào để tránh thiết kế thừa (over-engineering) hoặc giải sai bài toán."
    ],
    f: "Nếu có 10 thuộc tính chất lượng đều được khách hàng đánh dấu 'quan trọng', kiến trúc sư xử lý sao? Phải sắp xếp ưu tiên và làm rõ đánh đổi (trade-off), vì không thể tối ưu đồng thời tất cả ở mức tối đa.",
    s: "1-Introduction tr.15; 5-Designing Architecture tr.5"
  },
  {
    id: "i14", topic: "f01", kind: "Hỏi xoáy",
    q: "Kiến trúc phần mềm ảnh hưởng đến cấu trúc tổ chức nhóm phát triển như thế nào?",
    a: [
      "Theo Conway's Law (và ngược lại Inverse Conway Maneuver): cấu trúc giao tiếp của tổ chức phản ánh trực tiếp vào cấu trúc mô-đun/dịch vụ của hệ thống.",
      "VD: Nếu chia thành 4 lớp kỹ thuật (UI/BE/DB), nhóm thường chia theo chuyên môn kỹ thuật; nếu tách thành các Domain Services hoặc BFF theo sản phẩm, mỗi đội đa chức năng sở hữu trọn vẹn một dịch vụ và phát hành độc lập không chờ nhau."
    ],
    f: "Ví dụ cụ thể về nút thắt tổ chức trong các bài design pattern? Mô hình General Purpose API buộc Mobile Team và Web Team cùng chờ 1 API Team; chuyển sang BFF giúp mỗi đội giao diện tự chủ hoàn toàn.",
    s: "1-Introduction tr.13; 4-Design patterns tr.3"
  },

  /* ==================== BÀI 2: THUỘC TÍNH CHẤT LƯỢNG (16 câu) ==================== */
  {
    id: "q1", topic: "f02", kind: "Cơ bản",
    q: "Thuộc tính chất lượng thường được chia thành mấy nhóm chính? Kể tên từng nhóm.",
    a: [
      "<b>Nhóm lúc chạy (Runtime):</b> Performance, Availability, Reliability, Scalability, Security, Usability.",
      "<b>Nhóm lúc phát triển / vận hành (Development / Design-time):</b> Modifiability (Maintainability), Testability, Deployability, Integrability, Reusability.",
      "Một quyết định kiến trúc thường ảnh hưởng chéo giữa hai nhóm (VD tách nhiều lớp giúp dễ sửa nhưng làm chậm lúc chạy)."
    ],
    f: "Thuộc tính nào khách hàng cuối cảm nhận trực tiếp nhất và thuộc tính nào đội phát triển cảm nhận trực tiếp nhất? Người dùng thấy Performance/Availability/Usability; đội Dev thấy Modifiability/Testability/Deployability.",
    s: "2-Quality Attributes tr.4"
  },
  {
    id: "q2", topic: "f02", kind: "Hỏi xoáy",
    q: "Vì sao luôn có sự đánh đổi (trade-off) giữa các thuộc tính chất lượng? Cho 3 ví dụ cụ thể.",
    a: [
      "Bản chất các chiến thuật kiến trúc thường tối ưu một chiều và phải trả giá ở chiều khác.",
      "<b>Security vs Performance & Usability:</b> màn hình 'Verifying you are human' của Cloudflare, mã hóa TLS, kiểm tra JWT đều tăng độ trễ và thêm thao tác.",
      "<b>Modifiability vs Performance:</b> tách nhiều lớp, thêm thành phần trung gian (ACL, Gateway, Sidecar) giúp dễ thay đổi nhưng tăng bước nhảy mạng và chi phí tuần tự hóa.",
      "<b>Availability vs Consistency:</b> nhân bản nhiều bản sao dữ liệu giúp hệ thống luôn sống và đọc nhanh, nhưng các bản sao có thể lệch nhau tạm thời (eventual consistency)."
    ],
    f: "Khi đi thi vấn đáp nêu một mẫu thiết kế, vì sao bắt buộc phải nhắc tới đánh đổi? Vì theo thang điểm, chỉ nêu định nghĩa là mức trung bình; nêu được đánh đổi và khi nào KHÔNG dùng mới là mức vận dụng.",
    s: "2-Quality Attributes tr.5–6"
  },
  {
    id: "q3", topic: "f02", kind: "Cơ bản",
    q: "Availability là gì, tính bằng công thức nào? 99% và 99,99% tương ứng bao lâu downtime mỗi năm?",
    a: [
      "Availability là khả năng hệ thống có mặt và sẵn sàng phục vụ khi được yêu cầu.",
      "Công thức: <b>A = MTBF / (MTBF + MTTR)</b> — MTBF là thời gian trung bình giữa hai lần hỏng, MTTR là thời gian trung bình để sửa chữa/khôi phục.",
      "Mốc quy đổi: <b>99%</b> ≈ 3 ngày 15,6 giờ/năm · <b>99,9%</b> ≈ 8,76 giờ/năm · <b>99,99%</b> ≈ 52 phút 34 giây/năm.",
      "Chuỗi sự cố: Fault (nguyên nhân gốc trong code/phần cứng) → Error (trạng thái sai bên trong) → Failure (sai lệch người dùng nhìn thấy). VD: sự cố Meta tháng 3/2024 làm bốc hơi ~20 tỷ USD vốn hóa."
    ],
    f: "Muốn tăng A từ 99,9% lên 99,99% thì tác động vào MTBF hay MTTR thường hiệu quả hơn? Phải làm cả hai, nhưng trong hệ phân tán lỗi phần cứng là tất yếu nên giảm mạnh MTTR (tự động phát hiện + failover nhanh) mang lại đột phá lớn nhất.",
    s: "2-Quality Attributes tr.7–8"
  },
  {
    id: "q4", topic: "f02", kind: "Cơ bản",
    q: "Trình bày 3 nhóm chiến thuật (tactics) để đạt Tính sẵn sàng (Availability).",
    a: [
      "<b>1. Phát hiện lỗi (Fault Detection):</b> Monitor (Ping/Echo, Heartbeat, Timestamp), kiểm tra kết quả (Checksum, Voting), Exception Handling, Log Analysis.",
      "<b>2. Phục hồi sau lỗi (Recovery):</b> Redundancy & Failover (Active, Passive, Cold Spare) và Backup & Restore (quay lại trạng thái trước lỗi).",
      "<b>3. Ngăn ngừa lỗi (Prevention):</b> Quy trình phát triển & kiểm thử nghiêm ngặt, chất lượng phần cứng/hạ tầng tốt, thiết kế kiến trúc tốt."
    ],
    f: "Ping/Echo và Heartbeat khác nhau ở chiều giao tiếp thế nào? Ping/Echo do bộ giám sát chủ động gửi hỏi và chờ phản hồi (kiểu pull); Heartbeat do dịch vụ tự định kỳ gửi tín hiệu 'tôi còn sống' báo về bộ giám sát (kiểu push).",
    s: "2-Quality Attributes tr.9–13"
  },
  {
    id: "q5", topic: "f02", kind: "Phân biệt",
    q: "Phân biệt Active Redundancy (Hot), Passive Redundancy (Warm) và Cold Spare. Khi nào chọn loại nào?",
    a: [
      "<b>Active (Hot restart):</b> mọi thành phần dự phòng cùng nhận và xử lý sự kiện song song, chỉ lấy kết quả của một thành phần. Chuyển đổi gần 0 giây, tốn tài nguyên nhất.",
      "<b>Passive (Warm restart):</b> thành phần chính xử lý sự kiện rồi thông báo đồng bộ trạng thái sang thành phần phụ; chính hỏng thì phụ lên thay. Cân bằng chi phí và downtime.",
      "<b>Cold Spare:</b> máy cấu hình tương tự để tắt (không chạy); chỉ khi máy chính hỏng mới khởi động và nạp lại. Rẻ nhất nhưng MTTR lâu nhất."
    ],
    f: "Tại sao Active Redundancy không chỉ tốn gấp đôi máy chủ mà còn khó lập trình hơn? Vì phải xử lý đồng bộ trạng thái đồng thời, loại bỏ kết quả trùng lặp và đảm bảo không tạo ra tác dụng phụ hai lần (VD trừ tiền 2 lần).",
    s: "2-Quality Attributes tr.12"
  },
  {
    id: "q6", topic: "f02", kind: "Phân biệt",
    q: "Voting là gì? Replication khác Functional Redundancy thế nào?",
    a: [
      "Voting (bỏ phiếu): cho nhiều thành phần thực hiện cùng một phép tính, đối chiếu kết quả và chọn giá trị đa số/hợp lý nhất để phát hiện kết quả sai.",
      "<b>Replication:</b> các bản sao giống hệt nhau về mã nguồn — chống được lỗi phần cứng, nhưng nếu có bug phần mềm thì cả 3 bản cùng ra kết quả sai giống nhau.",
      "<b>Functional Redundancy:</b> nhiều đội thiết kế/cài đặt các bản khác nhau cho cùng chức năng để tránh lỗi chung (dùng trong hệ tối quan trọng như hàng không, tàu vũ trụ)."
    ],
    f: "Checksum dùng trong trường hợp nào so với Voting? Checksum rẻ hơn nhiều, dùng kiểm tra dữ liệu/gói tin không bị biến đổi trên đường truyền hoặc ổ đĩa; Voting dùng kiểm tra logic tính toán đang chạy.",
    s: "2-Quality Attributes tr.11"
  },
  {
    id: "q7", topic: "f02", kind: "Cơ bản",
    q: "Chiến thuật cho Hiệu năng (Performance) gồm 3 nhóm lớn nào? Phân biệt Response Time và Throughput.",
    a: [
      "Response Time là thời gian xử lý xong 1 request; Throughput là số request xử lý được trong 1 giây.",
      "<b>1. Quản lý yêu cầu (Request):</b> dùng hàng đợi (Queue) và phân mức ưu tiên (Priority).",
      "<b>2. Giảm overhead:</b> giảm chuẩn hóa/chuyển đổi dữ liệu thừa, giảm thời gian truyền mạng, giảm đọc/ghi đĩa.",
      "<b>3. Tăng khả năng xử lý đồng thời:</b> tăng tài nguyên tính toán và duy trì nhiều bản sao dữ liệu (Cache, Read Replica) để giảm thời gian truy xuất."
    ],
    f: "Có thể xảy ra trường hợp Throughput tăng nhưng Response Time cũng tệ đi không? Có! Khi hệ thống bị quá tải và xếp hàng dài, máy bận 100% đạt throughput đỉnh nhưng mỗi request phải chờ trong hàng đợi rất lâu nên p95 tăng vọt.",
    s: "2-Quality Attributes tr.24"
  },
  {
    id: "q8", topic: "f02", kind: "Phân biệt",
    q: "Scalability là gì? So sánh mở rộng dọc (Scale Up) và mở rộng ngang (Scale Out).",
    a: [
      "Scalability là khả năng tăng công suất phục vụ khi tải tăng (VD từ 10K lên 15K user đồng thời).",
      "<b>Scale Up (dọc):</b> cắm thêm RAM, nâng CPU trên cùng một máy. Đơn giản, không cần sửa kiến trúc app, nhưng có trần phần cứng, đắt theo cấp số nhân và vẫn là một điểm lỗi đơn (SPOF).",
      "<b>Scale Out (ngang):</b> cài thêm nhiều máy chủ chạy song song sau Load Balancer. Mở rộng linh hoạt và tăng sẵn sàng, nhưng yêu cầu app không giữ trạng thái cục bộ (stateless) — session, cache, bộ đếm rate limit phải chuyển sang kho dùng chung (như Redis)."
    ],
    f: "Nếu ứng dụng đang lưu session đăng nhập và bộ đếm rate limit trong RAM của từng máy chủ thì khi Scale Out thành 4 máy chuyện gì xảy ra? Người dùng bị đăng xuất ngẫu nhiên khi Load Balancer chuyển máy, và rate limit bị nhân lỏng gấp 4 lần.",
    s: "1-Introduction tr.28"
  },
  {
    id: "q9", topic: "f02", kind: "Cơ bản",
    q: "Nêu 6 khía cạnh của An ninh (Security) và 2 nhóm chiến thuật (Phát hiện vs Chống tấn công).",
    a: [
      "6 khía cạnh: <b>Confidentiality</b> (Bảo mật — không bị đọc trộm), <b>Integrity</b> (Toàn vẹn — không bị sửa lén), <b>Availability</b> (Sẵn sàng), <b>Authentication</b> (Xác thực — bạn là ai?), <b>Authorization</b> (Phân/kiểm quyền — bạn được làm gì?), <b>Nonrepudiation</b> (Không chối từ — không thể phủ nhận hành động đã làm).",
      "<b>Phát hiện tấn công:</b> phát hiện xâm nhập (IDS), phát hiện từ chối dịch vụ (DoS), kiểm tra toàn vẹn thông điệp, phát hiện chậm trễ thông điệp.",
      "<b>Chống tấn công:</b> xác thực người dùng, kiểm quyền, hạn chế truy cập (dùng vùng DMZ), mã hóa dữ liệu."
    ],
    f: "Phân biệt nhanh Authentication (401) và Authorization (403)? Authentication kiểm tra danh tính (chưa đăng nhập hoặc sai token → 401); Authorization kiểm tra quyền hạn sau khi đã biết bạn là ai (user thường gọi API admin → 403).",
    s: "2-Quality Attributes tr.25–26"
  },
  {
    id: "q10", topic: "f02", kind: "Cơ bản",
    q: "Modifiability là gì? Coupling và Cohesion khác nhau thế nào? Kể các chiến thuật tăng Modifiability.",
    a: [
      "Modifiability thể hiện khả năng thay thế, chỉnh sửa một vài thành phần nhanh chóng và ít lan tỏa lỗi.",
      "<b>Coupling (độ ghép nối):</b> mức phụ thuộc GIỮA các mô-đun — càng THẤP càng tốt (sửa A không làm hỏng B). <b>Cohesion (độ kết dính):</b> mức gắn kết chức năng TRONG một mô-đun — càng CAO càng tốt.",
      "4 nhóm chiến thuật: giảm kích thước mô-đun (split) · tăng cohesion · giảm coupling (đóng gói, dùng thành phần trung gian) · kết nối muộn / Late Binding (danh bạ, tính đa hình trong OOP)."
    ],
    f: "Ví dụ thực tế về Late Binding giúp dễ thay đổi? Code nghiệp vụ chỉ gọi interface `PaymentGateway`; lúc khởi động hoặc qua cấu hình mới gắn bản cài đặt Momo hay VNPay — đổi cổng thanh toán không sửa code nghiệp vụ.",
    s: "2-Quality Attributes tr.22–23"
  },
  {
    id: "q11", topic: "f02", kind: "Cơ bản",
    q: "Integrability (Khả năng tích hợp) là gì, khi nào cần chú trọng và gồm những chiến thuật nào?",
    a: [
      "Là khả năng thành phần/phần mềm tương tác phối hợp với các hệ thống khác.",
      "Cần chú trọng khi hệ của mình cung cấp dịch vụ cho các hệ thống chưa biết trước, hoặc sử dụng dịch vụ do bên thứ 3 cung cấp.",
      "5 chiến thuật: Đóng gói (encapsulate) · Sử dụng thành phần trung gian (Gateway, ACL, Broker) · Tuân thủ chuẩn phổ biến (REST/JSON, OpenAPI, OAuth2) · Dịch vụ khám phá (Discovery services) · Tương tác kiểu Orchestration."
    ],
    f: "Tại sao 'tuân thủ chuẩn phổ biến' lại mạnh hơn tự chế giao thức riêng? Giúp đối tác tích hợp ngay bằng thư viện có sẵn mà không cần học giao thức đặc thù hay viết adapter phức tạp.",
    s: "2-Quality Attributes tr.20–21"
  },
  {
    id: "q12", topic: "f02", kind: "Phân biệt",
    q: "Phân biệt Continuous Delivery và Continuous Deployment? Nêu 4 môi trường triển khai và các chiến thuật Deployability.",
    a: [
      "Cả hai đều tự động CI → Staging. <b>Continuous Delivery</b> dừng ở cổng duyệt thủ công (Manual approval) trước Production; <b>Continuous Deployment</b> đẩy tự động hoàn toàn lên Production.",
      "4 môi trường: <b>Dev</b> (phát triển, unit test, review) → <b>Integration</b> (build, kết hợp, unit + integration test) → <b>Staging</b> (kiểm thử hiệu năng, bảo mật giống thật) → <b>Production</b> (triển khai & giám sát).",
      "Chiến thuật: triển khai từng phần (Canary/Rolling) · CI/CD, IaC, Container · Rollback nhanh · quản lý & kiểm thử deployment script như code thật · quản lý nhiều phiên bản song song · triển khai phần tử phụ thuộc cùng nhau · Feature Flags."
    ],
    f: "Vì sao phải kiểm thử và quản lý phiên bản cho Deployment Script như mã nguồn thật? Vì một lỗi nhỏ trong script triển khai có thể làm sập Production hoặc không thể rollback khi sự cố xảy ra.",
    s: "2-Quality Attributes tr.14–19"
  },
  {
    id: "q13", topic: "f02", kind: "Cơ bản",
    q: "Feature Flags hoạt động thế nào và mang lại lợi ích gì cho triển khai phần mềm?",
    a: [
      "Cho phép bật hoặc tắt một chức năng động ngay khi hệ thống đang chạy (qua cấu hình) mà không cần sửa code hay deploy lại.",
      "Tách rời thời điểm <b>deploy</b> (đưa code lên server) khỏi thời điểm <b>release</b> (mở cho người dùng thấy).",
      "Lợi ích: mở thử tính năng mới cho 5% người dùng (canary), nếu lỗi tắt công tắc ngay trong vài giây thay vì chờ rollback."
    ],
    f: "Nhược điểm nếu lạm dụng Feature Flags? Nếu không dọn dẹp các cờ cũ sau khi tính năng ổn định, mã nguồn sẽ đầy nhánh `if/else` chết, khó đọc và khó kiểm thử (tạo nợ kỹ thuật).",
    s: "2-Quality Attributes tr.19"
  },
  {
    id: "q14", topic: "f02", kind: "Cơ bản",
    q: "Làm sao viết một yêu cầu thuộc tính chất lượng đo được (Quality Attribute Scenario — 6 phần)?",
    a: [
      "Gồm 6 thành phần: (1) Nguồn kích thích (Source), (2) Kích thích (Stimulus), (3) Môi trường/ngữ cảnh (Environment), (4) Phần tử bị tác động (Artifact), (5) Phản ứng (Response), (6) Thước đo phản ứng (Response Measure).",
      "Ví dụ: 10.000 sinh viên (nguồn) đồng loạt gửi đăng ký môn (kích thích) vào lúc mở đợt cao điểm (môi trường) tới backend (phần tử); hệ thống xử lý không mất dữ liệu (phản ứng) với p95 < 3 giây và tỷ lệ lỗi < 1% (thước đo)."
    ],
    f: "Trong 6 phần này, phần nào quan trọng nhất để kiểm chứng kiến trúc? Thước đo phản ứng (Response Measure) — vì không có con số cụ thể thì không thể kết luận thiết kế đạt hay trượt.",
    s: "Bass, Software Architecture in Practice ch.3"
  },
  {
    id: "q15", topic: "f02", kind: "Tình huống",
    q: "Một công ty ngân hàng cần hệ thống lõi không được mất giao dịch và downtime dưới 1 giờ/năm (~99,99%), nhưng đội ngũ chỉ định dùng Cold Spare. Bạn góp ý thế nào?",
    a: [
      "Cold Spare không đạt nổi 99,99% (tối đa 52 phút/năm) vì riêng thời gian phát hiện lỗi, bật máy mới, khôi phục backup và chuyển DNS đã dễ vượt 30–60 phút trong một lần sự cố.",
      "Cần nâng cấp lên Active Redundancy (Hot) hoặc tối thiểu Passive Redundancy (Warm) với đồng bộ dữ liệu tự động + giám sát Heartbeat/Health Check tự động failover để đưa MTTR xuống mức giây/vài chục giây."
    ],
    f: "Khi chuyển từ Cold Spare lên Active-Active, ta phải chấp nhận đánh đổi gì? Chi phí hạ tầng tăng gấp đôi trở lên và độ phức tạp đồng bộ dữ liệu/tránh xử lý trùng tăng mạnh.",
    s: "2-Quality Attributes tr.7, 12"
  },
  {
    id: "q16", topic: "f02", kind: "Phân biệt",
    q: "Phân biệt mô hình Push và Pull trong cập nhật/triển khai bản thực thi phần mềm.",
    a: [
      "<b>Push:</b> hệ thống CI/CD trung tâm chủ động đẩy bản build mới tới các máy chủ thực thi (VD SSH/Ansible/GitHub Actions deploy thẳng lên server).",
      "<b>Pull:</b> các máy thực thi hoặc bộ điều phối (VD Kubernetes / ArgoCD) chủ động theo dõi kho lưu trữ/registry và tự kéo bản mới về áp dụng.",
      "Kiến trúc sư cần nắm cơ chế triển khai này để thiết kế quản lý phiên bản song song và cơ chế rollback phù hợp."
    ],
    f: "Vì sao mô hình Pull (GitOps) được ưa chuộng trên cụm nhiều máy chủ? Vì máy chủ không cần mở cổng quản trị ra ngoài cho CI server đẩy vào (an toàn hơn) và máy mới tự động kéo đúng trạng thái chuẩn khi scale out.",
    s: "2-Quality Attributes tr.17"
  },

  /* ==================== BÀI 3: 5 KIỂU KIẾN TRÚC (15 câu) ==================== */
  {
    id: "s1", topic: "f03", kind: "Phân biệt",
    q: "Architecture Pattern khác Architecture Style thế nào?",
    a: [
      "<b>Architecture Pattern:</b> trình bày chi tiết hơn, tập trung giải pháp cụ thể cho một vấn đề lặp lại (VD Circuit Breaker, CQRS, ACL).",
      "<b>Architecture Style:</b> mô tả tổng quát hơn về hình thái tổ chức toàn hệ thống (VD Layered, Pipeline, Microkernel, Event-Driven).",
      "Lưu ý: trong thực tế nhiều tài liệu kiến trúc không thống nhất hoàn toàn và hay dùng thay thế lẫn nhau."
    ],
    f: "Một hệ thống có thể kết hợp nhiều Style và nhiều Pattern cùng lúc không? Hoàn toàn có — VD hệ thống tổng thể theo Event-Driven hoặc Service-Based, nhưng bên trong từng service vẫn tổ chức theo Layered và dùng Circuit Breaker/Cache.",
    s: "3-Kieu kien truc tr.2"
  },
  {
    id: "s2", topic: "f03", kind: "Cơ bản",
    q: "Trình bày kiểu Kiến trúc phân lớp (Layered) và Anti-pattern Architecture Sinkhole.",
    a: [
      "Chia hệ thống theo khía cạnh kỹ thuật (Presentation → Business → Persistence → Database) để tách biệt mối quan tâm.",
      "Không giới hạn số lớp; có thể đặt ràng buộc đóng/mở (closed/open layers), tương tác 1 chiều hoặc 2 chiều.",
      "Lớp là chia LOGIC, khác Tier là triển khai VẬT LÝ (cùng 4 lớp logic có thể chạy trên 1-tier, 2-tier App+DB, hoặc 3-tier).",
      "<b>Architecture Sinkhole:</b> request đi qua một lớp nhưng lớp đó không xử lý gì mà chỉ forward xuống lớp dưới. Nếu <b>≥ 80%</b> request qua lớp chỉ forward, cần xem xét loại bỏ lớp đó hoặc mở kết nối bỏ qua."
    ],
    f: "Nhược điểm lớn nhất của Layered khi thêm một tính năng nghiệp vụ mới là gì? Vì phân chia theo kỹ thuật (horizontal) nên một thay đổi nghiệp vụ nhỏ thường phải sửa xuyên qua cả 4 lớp (UI, Business, Persistence, DB).",
    s: "3-Kieu kien truc tr.3–7"
  },
  {
    id: "s3", topic: "f03", kind: "Cơ bản",
    q: "Trình bày Pipeline Architecture Style (Pipes and Filters) và cho 2 ví dụ kinh điển.",
    a: [
      "<b>Filter:</b> bộ xử lý độc lập, thường không trạng thái (stateless), chỉ làm một công đoạn biến đổi/lọc dữ liệu.",
      "<b>Pipe:</b> kênh giao tiếp truyền dữ liệu một chiều, điểm-điểm (point-to-point) giữa hai filter liền kề.",
      "Ví dụ 1 — <b>Trình biên dịch:</b> Tokenization → Syntax analysis → Semantic analysis → Intermediate code → Optimization → Machine code.",
      "Ví dụ 2 — <b>Quy trình ETL:</b> Extract (SQL/NoSQL/SaaS/XML) → Staging/Transform → Load (Data Warehouse) → Analytics.",
      "Ưu điểm: dễ thay đổi (thêm/bớt/đổi thứ tự filter), tái sử dụng cao, mở rộng (scalability) tốt."
    ],
    f: "Tại sao Filter trong Pipeline nên thiết kế stateless (không giữ trạng thái)? Vì stateless giúp dễ chạy song song nhiều bản sao của filter nặng để scale, dễ tái sử dụng ở pipeline khác và tránh phụ thuộc thứ tự ẩn.",
    s: "3-Kieu kien truc tr.8–11"
  },
  {
    id: "s4", topic: "f03", kind: "Cơ bản",
    q: "Trình bày Microkernel Architecture Style (Plug-in Architecture) và các biến thể trong slide.",
    a: [
      "Gồm 2 phần: <b>Core System</b> cung cấp chức năng nền tảng cơ bản và các <b>Plug-in Components</b> đảm nhiệm chức năng chuyên sâu độc lập.",
      "Điểm đặc trưng: dễ thêm/bớt chức năng về sau, và chính <b>người dùng cuối</b> có thể tự cài/gỡ plug-in sau khi Core đã cài đặt.",
      "Biến thể 1 (UI): UI có thể nằm riêng phía trên Core, hoặc bản thân UI cũng có UI Core + UI Plug-ins.",
      "Biến thể 2 (Phân tán): Plug-in không bắt buộc nằm cùng tiến trình mà có thể giao tiếp với Core qua Distributed APIs (như REST).",
      "Ví dụ: Chrome/Firefox, Eclipse/NetBeans, Hệ điều hành, Game engines. Ưu: dễ thay đổi, tái sử dụng, mở rộng."
    ],
    f: "Thách thức lớn nhất khi thiết kế Microkernel là gì? Thiết kế hợp đồng/API ổn định giữa Core và Plug-in (versioning), và cô lập rủi ro bảo mật/crash khi người dùng cài plug-in từ bên thứ 3.",
    s: "3-Kieu kien truc tr.12–15"
  },
  {
    id: "s5", topic: "f03", kind: "Phân biệt",
    q: "Service-Based Architecture là gì? Khác Monolith và Microservices ở điểm nào?",
    a: [
      "Cấu trúc slide: User Interface → [tùy chọn API Layer: Proxy/Gateway] → một số ít Domain Services hạt thô (4–12 service, mỗi service gồm vài component) → <b>một Database dùng chung</b>.",
      "So với Monolith: tách theo miền nghiệp vụ nên triển khai độc lập, cô lập lỗi và mở rộng tốt hơn.",
      "So với Microservices: dùng chung một CSDL nên tránh được sự phức tạp khổng lồ của giao dịch phân tán (Saga), đồng bộ dữ liệu và vận hành hàng trăm service.",
      "Đánh đổi: Database chung có thể trở thành nút thắt hiệu năng và điểm coupling khi thay đổi schema bảng."
    ],
    f: "Khi chèn thêm `API Layer (Proxy/Gateway)` ở slide 17 giữa UI và các Domain Services, ta được lợi gì? UI chỉ gọi một điểm vào duy nhất thay vì biết địa chỉ từng service, dễ đổi vị trí service và bổ sung bảo mật biên.",
    s: "3-Kieu kien truc tr.16–17"
  },
  {
    id: "s6", topic: "f03", kind: "Phân biệt",
    q: "Event-Driven Architecture (EDA) khác Request-Based Style thế nào? So sánh Broker Topology và Mediator Topology.",
    a: [
      "<b>Request-Based:</b> Request đi vào Request Orchestrator (giữ Request State) điều phối gọi đồng bộ các Request Processor dùng chung DB.",
      "<b>Event-Driven:</b> Event Producer phát Event vào Event Broker (Topics), Event Consumer đăng ký Topic và xử lý bất đồng bộ.",
      "<b>Broker Topology (phi tập trung):</b> không có điều phối trung tâm; mỗi Processor xử lý xong tự phát Processing Event sang Channel tiếp theo. Decoupling tối đa, hiệu năng cao, nhưng khó theo dõi trạng thái toàn luồng và khó xử lý lỗi/rollback.",
      "<b>Mediator Topology (tập trung):</b> Initiating Event → Queue → Event Mediator điều phối tuần tự từng STEP qua các Event Channel. Kiểm soát luồng & lỗi tốt, nhưng Mediator dễ thành điểm nghẽn và tăng coupling."
    ],
    f: "Khi nào KHÔNG nên dùng Event-Driven Architecture? Khi quy trình cần trả kết quả đồng bộ tức thì và cần nhất quán mạnh ngay lập tức (VD tranh chỗ đăng ký tín chỉ cần báo ngay thành công hay hết chỗ).",
    s: "3-Kieu kien truc tr.18–23"
  },
  {
    id: "s7", topic: "f03", kind: "Thực hành",
    q: "Phân tích ví dụ 'Purchasing Book' (Mua sách) trong slide theo Broker Topology và Mediator Topology.",
    a: [
      "<b>Broker Topology:</b> `Purchasing Book` → `[PlaceOrder]` → `Order Placement` phát `[order-created]` fan-out đồng thời tới 3 processor (`Notification`, `Payment`, `Inventory`). Từ đó `Payment` phát `payment-applied`/`payment-denied` kích hoạt `Order Fulfillment` → `Shipping` → `Notification`; `Inventory` kích hoạt `Warehouse` bổ sung hàng.",
      "<b>Mediator Topology:</b> `PlaceOrder` vào `Event Mediator`, bộ này tự điều khiển đúng 5 bước tuần tự: Step 1 Create Order → Step 2 Email/Payment/Inventory → Step 3 Fulfill Order & Replenish Stock → Step 4 Email & Ship Order → Step 5 Email Shipped.",
      "Điểm khác biệt: ở Broker, không một thành phần nào biết toàn bộ đơn hàng đang ở bước mấy; ở Mediator, Mediator nắm trọn kịch bản 5 bước."
    ],
    f: "Nếu ở ví dụ mua sách bước Payment bị từ chối (payment-denied), topology nào dễ xử lý hủy đơn & hoàn tồn kho hơn? Mediator Topology — vì Mediator biết ngay Step 2 lỗi để dừng Step 3 và phát lệnh hoàn tồn kho cho Inventory.",
    s: "3-Kieu kien truc tr.20–23"
  },
  {
    id: "s8", topic: "f03", kind: "Tình huống",
    q: "Một công ty phần mềm cỡ vừa (15 lập trình viên) muốn tách Monolith để các đội Order, Inventory, Billing triển khai độc lập nhưng không đủ nhân lực vận hành 40 Microservices và Saga. Nên chọn kiểu nào?",
    a: [
      "Chọn <b>Service-Based Architecture</b>.",
      "Lý do: tách thành 3–5 Domain Services hạt thô triển khai riêng để 3 đội tự chủ phát hành, nhưng vẫn dùng chung 1 cụm Database (có chia schema/bảng rõ) để giữ giao dịch ACID đơn giản, chi phí vận hành thấp."
    ],
    f: "Để tránh các service trong Service-Based dẫm chân lên bảng của nhau trong cùng 1 DB thì nên làm gì? Phân tách bảng/schema rõ quyền sở hữu theo miền (Service Order chỉ được ghi bảng Order) và giao tiếp chéo qua API hoặc view đã thống nhất.",
    s: "3-Kieu kien truc tr.16–17"
  },
  {
    id: "s9", topic: "f03", kind: "Tình huống",
    q: "Hệ thống nhập dữ liệu tài chính từ 4 nguồn (SQL, NoSQL, SaaS, file XML), cần chuẩn hóa định dạng, lọc dữ liệu rác, tính chỉ số rồi đẩy vào Data Warehouse. Kiểu kiến trúc nào hợp nhất?",
    a: [
      "Chọn <b>Pipeline Architecture Style (Pipes & Filters)</b>.",
      "Cách làm: tách mỗi bước thành một Filter stateless độc lập (Extract → Clean/Validate → Transform → Aggregate → Load) nối nhau bằng Pipe một chiều.",
      "Lợi ích: dễ chèn thêm bước lọc mới (VD phát hiện gian lận), tái sử dụng Filter cho luồng dữ liệu khác, và nhân bản riêng Filter Transform nếu bước đó tốn CPU nhất."
    ],
    f: "Nếu giữa chừng Filter số 3 bị lỗi với 1 bản ghi rác, cần xử lý thế nào để không dừng cả pipeline? Bắt ngoại lệ đẩy bản ghi lỗi sang nhánh/hàng đợi lỗi riêng (dead-letter) để xử lý sau, cho phép các bản ghi hợp lệ tiếp tục chạy.",
    s: "3-Kieu kien truc tr.8–11"
  },
  {
    id: "s10", topic: "f03", kind: "Tình huống",
    q: "Một phần mềm kiểm duyệt hồ sơ bảo hiểm có quy trình lõi giống nhau ở mọi tỉnh, nhưng luật tính phí và biểu mẫu riêng của từng tỉnh thay đổi liên tục. Nên chọn kiến trúc nào?",
    a: [
      "Chọn <b>Microkernel Architecture Style</b>.",
      "Cách làm: đặt quy trình xử lý hồ sơ chuẩn vào Core System; đóng gói luật tính phí/biểu mẫu riêng của mỗi tỉnh thành một Plug-in độc lập (nội bộ hoặc gọi qua REST API).",
      "Lợi ích: khi một tỉnh đổi luật, chỉ cập nhật đúng plug-in của tỉnh đó mà không đụng hay phải kiểm thử lại toàn bộ Core và các tỉnh khác."
    ],
    f: "Nếu số lượng người dùng của riêng 1 tỉnh tăng đột biến, biến thể nào của Microkernel giúp mở rộng riêng plug-in đó? Biến thể Distributed Plug-in (Core giao tiếp với plug-in qua REST API), cho phép triển khai và scale độc lập plug-in đó.",
    s: "3-Kieu kien truc tr.12–14"
  },
  {
    id: "s11", topic: "f03", kind: "Phân biệt",
    q: "Phân biệt 3 mô hình triển khai vật lý (1-tier, 2-tier, 3-tier) của cùng một kiến trúc 4 lớp logic.",
    a: [
      "<b>1-tier (All-in-one):</b> Presentation + Business + Persistence + Database nằm chung 1 máy (VD app desktop nhỏ, môi trường dev/test).",
      "<b>2-tier:</b> Presentation + Business + Persistence trên máy ứng dụng; tách riêng Database sang máy chủ CSDL (VD ứng dụng web đồng bộ nhỏ-vừa).",
      "<b>3-tier:</b> tách Presentation (trình duyệt/web server), Business + Persistence (app server), và Database (DB server) — tăng bảo mật và scale riêng từng tầng, nhưng thêm độ trễ mạng."
    ],
    f: "Khi chuyển từ 1-tier sang 3-tier, kiến trúc sư phải thiết kế thêm yếu tố gì? Giao thức truyền thông qua mạng, tuần tự hóa dữ liệu, xử lý lỗi mạng/timeout và bảo mật đường truyền giữa các tầng.",
    s: "3-Kieu kien truc tr.5–6; 5-Designing Architecture tr.23"
  },
  {
    id: "s12", topic: "f03", kind: "Hỏi xoáy",
    q: "Khi nào kiến trúc phân lớp (Layered) vẫn là lựa chọn tốt nhất dù hay bị chê là 'cũ'?",
    a: [
      "Khi dự án cỡ nhỏ–vừa, ngân sách/thời gian eo hẹp, yêu cầu nghiệp vụ chưa ổn định cần ra nhanh, hoặc đội ngũ mới cần cấu trúc quen thuộc dễ bảo trì.",
      "Ưu điểm thực dụng: chi phí khởi tạo thấp nhất, dễ debug/trace lỗi trong 1 tiến trình, giao dịch ACID đơn giản không có độ trễ mạng nội bộ."
    ],
    f: "Làm sao giữ một hệ thống Layered không biến thành 'Big Ball of Mud'? Giữ ranh giới lớp sạch (không cho tầng trên gọi vòng tầng dưới), tránh Architecture Sinkhole và tách Cross-Cutting Concerns riêng.",
    s: "3-Kieu kien truc tr.3–7"
  },

  /* ==================== BÀI 4: 5 DESIGN PATTERNS GỐC (10 câu) ==================== */
  {
    id: "a1", topic: "f04", kind: "Cơ bản",
    q: "Trình bày chính xác sơ đồ máy trạng thái UML của Circuit Breaker (3 trạng thái, hành động `entry`/`do` và 4 mũi tên chuyển).",
    a: [
      "<b>Closed:</b> `entry / reset failure counter`; `do` gọi bình thường — thành công trả kết quả, lỗi thì tăng bộ đếm. Chạm `Failure threshold reached` → chuyển sang Open.",
      "<b>Open:</b> `entry / start timeout timer`; `do` trả lỗi ngay lập tức không gọi đích. Khi `Timeout timer expired` → chuyển sang Half-Open.",
      "<b>Half-Open:</b> `entry / reset success counter`; `do` cho phép request thử — thành công thì tăng bộ đếm thành công. Đạt `Success count threshold reached` → về Closed; chỉ cần `Operation failed` → quay lại Open ngay."
    ],
    f: "Tại sao khi từ `Half-Open` về `Closed` phải chạy `reset failure counter`, còn khi từ `Open` sang `Half-Open` phải chạy `reset success counter`? Để mỗi chu kỳ trạng thái bắt đầu sạch từ 0, tránh cộng dồn số đếm cũ từ sự cố trước làm chuyển trạng thái sai.",
    s: "4-Design patterns tr.4"
  },
  {
    id: "a2", topic: "f04", kind: "Cơ bản",
    q: "Trên sơ đồ Anti-Corruption Layer (File 4), tại sao mũi tên nối ACL với Subsystem B đi tới cả Subsystem B lẫn Data Store của B?",
    a: [
      "Trong thực tế tích hợp hệ thống cũ (legacy), hệ mới (Subsystem A) có thể vừa phải gọi API/logic của Subsystem B vừa phải đọc/đồng bộ trực tiếp một số bảng từ Data Store cũ của B.",
      "Tất cả các tương tác hai chiều đó đều được gom qua duy nhất lớp <b>Anti-Corruption Layer</b> ở giữa để cô lập hoàn toàn cấu trúc cũ khỏi các Microservice mới của Subsystem A."
    ],
    f: "Nếu một microservice trong Subsystem A lén nối thẳng vào Data Store của Subsystem B thì rủi ro gì xảy ra? Phá vỡ ranh giới bảo vệ: mọi thay đổi bảng cũ sẽ làm vỡ microservice mới và không thể gỡ bỏ hệ cũ sau này.",
    s: "4-Design patterns tr.2"
  },
  {
    id: "a3", topic: "f04", kind: "Phân biệt",
    q: "Sơ đồ so sánh Backend for Frontend (File 4, tr.3) chỉ ra khác biệt lớn nhất về tổ chức đội ngũ so với General Purpose API là gì?",
    a: [
      "Mô hình cũ: Mobile Team (iOS) và Web Team (Desktop) cùng gọi vào 1 <b>General Purpose Server-side API</b> do một <b>API Team</b> riêng duy trì → mọi thay đổi giao diện đều tắc ở API Team.",
      "Mô hình BFF: sau đường biên (Perimeter), tách thành `Mobile Client BFF` và `Desktop Client BFF` riêng; mỗi đội frontend tự quản lý BFF của mình và gọi xuống các Downstream Services."
    ],
    f: "Rủi ro nào xuất hiện khi tách thành nhiều BFF (iOS BFF, Android BFF, Web BFF)? Dễ bị trùng lặp code (đặc biệt là xác thực, gọi dịch vụ chung) và tăng số lượng service phải triển khai/giám sát.",
    s: "4-Design patterns tr.3"
  },
  {
    id: "a4", topic: "f04", kind: "Cơ bản",
    q: "Biểu đồ trước và sau Message Queue trong sơ đồ Queue-Based Load Leveling (File 4, tr.5) minh họa cơ chế gì?",
    a: [
      "Đầu vào từ nhiều Tasks có tốc độ biến động mạnh, nhấp nhô (spiky bar chart: lúc vắng, lúc vọt đỉnh).",
      "Message Queue đứng giữa làm bộ đệm hấp thụ các đỉnh tải ngắn hạn.",
      "Đầu ra tại Service trở thành tốc độ xử lý phẳng và ổn định (consistent rate), giúp Service không bị đánh sập và không cần mua thừa phần cứng."
    ],
    f: "Nếu lưu lượng trung bình đầu vào kéo dài LIÊN TỤC cao hơn tốc độ xử lý tối đa của Service thì Queue-Based Load Leveling có cứu được hệ thống không? Không — hàng đợi sẽ phình đầy vô hạn; mẫu này chỉ hiệu quả cho các đỉnh tải tạm thời (burst/spike), còn tải nền tăng lâu dài vẫn phải scale Service.",
    s: "4-Design patterns tr.5"
  },
  {
    id: "a5", topic: "f04", kind: "Cơ bản",
    q: "Sơ đồ chiếc phễu Rate Limiting (File 4, tr.6) minh họa ý tưởng cốt lõi gì?",
    a: [
      "Client phát sinh lưu lượng request lớn đi qua 'chiếc phễu' Rate Limiting để chỉ cho phép một tốc độ phù hợp đi tới Upstream.",
      "Giúp bảo vệ tài nguyên Upstream không bị bão request, tránh lỗi 429 và duy trì chất lượng ổn định cho các luồng quan trọng."
    ],
    f: "Khác biệt giữa việc đặt phễu giới hạn ở phía Client (Rate Limiting) và ở phía Server (Throttling)? Phía Client là tự giác điều tốc cho hợp tác tốt (VD job gửi email); phía Server là chốt tự vệ bắt buộc chống quá tải hoặc client phá limit.",
    s: "4-Design patterns tr.6; Thiết kế cho hiệu năng tr.11"
  },
  {
    id: "a6", topic: "f04", kind: "Tình huống",
    q: "Nếu phải kết hợp cả 5 mẫu trong File 4 (ACL, BFF, Circuit Breaker, Load Leveling, Rate Limiting) vào một hệ thống thương mại điện tử lớn đang nâng cấp từ hệ cũ, mỗi mẫu đứng ở đâu?",
    a: [
      "<b>BFF:</b> ngay sau biên ngoài, tách Mobile BFF và Web BFF phục vụ giao diện.",
      "<b>Rate Limiting:</b> điều tốc khi các job/dịch vụ gọi ra cổng đối tác ngoài (email, SMS, thanh toán).",
      "<b>Queue-Based Load Leveling:</b> giữa nhận đơn và xử lý đơn để hứng đỉnh săn sale.",
      "<b>Circuit Breaker:</b> bọc quanh các lời gọi tới service phụ (Đánh giá, Gợi ý) để không treo trang khi chúng sập.",
      "<b>Anti-Corruption Layer:</b> đặt giữa các microservice mới và hệ thống kho/ERP cũ để dịch mô hình dữ liệu."
    ],
    f: "Trong 5 mẫu đó, mẫu nào tăng mạnh độ phức tạp cho trải nghiệm người dùng vì phải chuyển sang bất đồng bộ? Queue-Based Load Leveling (người dùng phải chờ trạng thái thay vì nhận kết quả tức thì).",
    s: "4-Design patterns tr.2–6"
  },

  /* ==================== BÀI 5: THIẾT KẾ KIẾN TRÚC (14 câu) ==================== */
  {
    id: "d1", topic: "f05", kind: "Cơ bản",
    q: "Nêu 3 chiến lược thiết kế kiến trúc nền tảng.",
    a: [
      "<b>1. Phân rã (Decomposition):</b> chia hệ thống lớn thành các phần tử/mô-đun nhỏ hơn để trị.",
      "<b>2. Thiết kế thỏa mãn ASR:</b> tập trung vào Architecturally Significant Requirements (các yêu cầu thực sự tác động tới kiến trúc).",
      "<b>3. Thiết kế và kiểm tra (Generate and Test):</b> đề xuất phương án thiết kế giả thuyết, kiểm chứng đối chiếu với yêu cầu/hoạt cảnh, phát hiện thiếu sót rồi lặp sửa."
    ],
    f: "Tại sao không thể thiết kế kiến trúc một mạch thẳng từ đầu tới cuối như kiểu thác nước? Vì các thuộc tính chất lượng luôn đánh đổi nhau, phải tạo phương án rồi kiểm thử với kịch bản mới lộ ra nút thắt và rủi ro.",
    s: "5-Designing Architecture tr.3"
  },
  {
    id: "d2", topic: "f05", kind: "Cơ bản",
    q: "Phương pháp ADD (Attribute-Driven Design) là gì? Trình bày 5 đầu vào và vòng lặp 8 bước.",
    a: [
      "Là phương pháp lặp do SEI (Đại học CMU) đề xuất (v1: 2003, v2: 2006, v3: 2015), dùng thuộc tính chất lượng làm động lực chính để phân rã hệ thống.",
      "<b>5 đầu vào:</b> Design objectives · Primary functional requirements · Quality attribute scenarios · Constraints · Concerns.",
      "<b>8 bước lặp:</b> (1) Review inputs → (2) Xác lập mục tiêu vòng lặp & chọn input → (3) Chọn phần tử hệ thống cần phân rã → (4) Chọn design concepts (styles/patterns/tactics) thỏa mãn input → (5) Khởi tạo phần tử, gán trách nhiệm & định nghĩa giao diện → (6) Phác thảo views & ghi quyết định → (7) Phân tích thiết kế & rà soát mục tiêu → (8) Tinh chỉnh nếu cần (quay lại B2)."
    ],
    f: "Ở Bước 6 của ADD, tại sao phải 'ghi lại quyết định thiết kế' (ADR) thay vì chỉ vẽ sơ đồ? Vì sơ đồ chỉ cho biết hệ thống 'trông thế nào', còn quyết định thiết kế ghi lại 'vì sao chọn thế và đã đánh đổi cái gì' cho người sau bảo trì.",
    s: "5-Designing Architecture tr.4–5"
  },
  {
    id: "d3", topic: "f05", kind: "Cơ bản",
    q: "Trình bày 5 bước trong phương pháp thiết kế kiến trúc của Microsoft Application Architecture Guide.",
    a: [
      "Đầu vào: các ca sử dụng (use cases), yêu cầu phi chức năng, các ràng buộc.",
      "<b>B1. Identify Architecture Objectives:</b> xác định mục đích (làm prototype hay hệ thật), ai dùng thiết kế, ràng buộc — giúp biết khi nào được dừng.",
      "<b>B2. Key Scenarios:</b> chọn các hoạt cảnh có rủi ro, có đánh đổi QA và nghiệp vụ cốt lõi.",
      "<b>B3. Application Overview:</b> xác định loại ứng dụng, ràng buộc triển khai, kiểu kiến trúc, công nghệ liên quan + vẽ phác thảo tổng thể.",
      "<b>B4. Key Issues:</b> nhận diện điểm dễ lỗi (công nghệ mới, thay đổi bên thứ 3, an ninh dọc các tầng).",
      "<b>B5. Candidate Solutions:</b> lập bản mẫu giải pháp, dùng Architectural Spikes thử nghiệm rủi ro, đánh giá lại theo Key Scenarios rồi lặp lại từ B2."
    ],
    f: "Bước 1 kết nối với 4 bước còn lại như thế nào trên sơ đồ Microsoft? Bước 1 nằm ở trên cùng nối hai chiều với chu trình lặp B2→B3→B4→B5 để luôn kiểm soát mục tiêu và xác định điểm dừng.",
    s: "5-Designing Architecture tr.6–16"
  },
  {
    id: "d4", topic: "f05", kind: "Phân biệt",
    q: "Ca sử dụng (Use Case) khác Hoạt cảnh (Scenario) thế nào? Tiêu chí chọn Key Scenarios?",
    a: [
      "Ca sử dụng mô tả một tập tương tác giữa hệ thống và một/nhiều tác nhân; Hoạt cảnh (Scenario) rộng hơn, thường bao gồm nhiều ca sử dụng liên tiếp.",
      "3 tiêu chí ưu tiên chọn Key Scenarios: (1) chứa vấn đề/lĩnh vực chưa rõ có rủi ro cao, (2) bộc lộ sự đánh đổi (trade-off) giữa các thuộc tính chất lượng, (3) là hoạt cảnh chính của nghiệp vụ."
    ],
    f: "Cho một ví dụ Key Scenario bộc lộ trade-off QA? 'Khi 10.000 người dùng cùng bấm thanh toán lúc 0h00, hệ thống vẫn đảm bảo không trừ tiền đúp (Consistency/Reliability) và phản hồi trong < 3s (Performance)'.",
    s: "5-Designing Architecture tr.11"
  },
  {
    id: "d5", topic: "f05", kind: "Cơ bản",
    q: "Architectural Spikes là gì và được dùng ở bước nào trong phương pháp của Microsoft?",
    a: [
      "Là các thử nghiệm kỹ thuật nhỏ, nhanh (có mục tiêu hẹp) thực hiện ở bước <b>Candidate Solutions (Bước 5)</b>.",
      "Mục đích: kiểm chứng thực tế một khía cạnh thiết kế rủi ro hoặc đánh giá công nghệ/khái niệm mới trước khi chốt làm kiến trúc chính thức.",
      "Ví dụ: viết nhanh 1 đoạn test nhỏ đo thông lượng RabbitMQ hay đo độ trễ JWT trên Nginx trước khi đưa vào thiết kế chính."
    ],
    f: "Architectural Spike khác gì sản phẩm Prototype hoàn chỉnh? Spike rất nhỏ, tập trung trả lời đúng một câu hỏi kỹ thuật rủi ro và thường bỏ đi sau khi có kết luận, không đem dùng làm code sản phẩm.",
    s: "5-Designing Architecture tr.16"
  },
  {
    id: "d6", topic: "f05", kind: "Thực hành",
    q: "Trình bày bản đồ các vấn đề an ninh chính theo từng tầng trong slide Microsoft (Browser → Firewall → Web → App → DB).",
    a: [
      "<b>Tại Browser:</b> xác thực người dùng (Authenticating users).",
      "<b>Đường Browser ↔ Firewall:</b> chống giả mạo tham số (parameter manipulation), bảo vệ dữ liệu nhạy cảm, chống chiếm phiên (session hijacking) và phát lại cookie (cookie replay).",
      "<b>Tại Web Server:</b> cấu hình an toàn, xử lý ngoại lệ (không lộ stack trace), kiểm tra đầu vào (validating input), phân quyền (authorizing users).",
      "<b>Tại Application Server:</b> xác thực/phân quyền danh tính tầng trên, kiểm toán & ghi log giao dịch.",
      "<b>Đường App ↔ DB & tại Database:</b> bảo vệ dữ liệu nhạy cảm trên đường truyền; mã hóa hoặc băm (encrypting/hashing) dữ liệu nhạy cảm trong DB."
    ],
    f: "Tại sao mật khẩu lưu trong DB phải dùng 'hashing' (như bcrypt) thay vì 'encryption' 2 chiều? Vì encryption có khóa giải mã — nếu lộ khóa + DB thì lộ toàn bộ mật khẩu; còn hashing một chiều kèm salt thì kể cả quản trị viên DB cũng không dịch ngược được.",
    s: "5-Designing Architecture tr.15"
  },
  {
    id: "d7", topic: "f05", kind: "Cơ bản",
    q: "Nêu 9 bước hướng dẫn thiết kế kiến trúc phân lớp (Layered Application).",
    a: [
      "(1) Chọn chiến lược phân lớp (logic thuần hay cả vật lý) · (2) Xác định các lớp cần thiết (Presentation, Service, Business, Data Access).",
      "(3) Quyết định cách phân bố lớp và thành phần · (4) Quyết định có sáp nhập (gộp) lớp không · (5) Đặt quy tắc tương tác giữa các lớp.",
      "(6) Xác định các mối quan tâm chung (Cross-cutting concerns) · (7) Định nghĩa giao diện cho các lớp · (8) Chọn phương án triển khai · (9) Chọn giao thức truyền thông."
    ],
    f: "Tại sao bước 9 (chọn giao thức truyền thông) lại có tác động lớn tới kiến trúc? Vì giao thức (HTTP/REST, gRPC, TCP, AMQP, TLS) ảnh hưởng trực tiếp tới hiệu năng, độ trễ, an ninh và khả năng tích hợp hệ khác.",
    s: "5-Designing Architecture tr.21–31"
  },
  {
    id: "d8", topic: "f05", kind: "Phân biệt",
    q: "So sánh 3 quy tắc tương tác giữa các lớp: Top-down, Hạn chế (Strict) và Mềm dẻo (Relaxed).",
    a: [
      "<b>Top-down:</b> lớp trên chỉ tương tác với lớp dưới; nếu lớp dưới muốn báo ngược lên trên thì dùng sự kiện (event) để tránh tham chiếu vòng.",
      "<b>Hạn chế (Strict):</b> mỗi lớp chỉ được gọi đúng lớp liền kề ngay dưới nó — đóng gói và dễ thay đổi cao nhất nhưng dễ sinh Architecture Sinkhole và chậm hơn.",
      "<b>Mềm dẻo (Relaxed):</b> lớp trên được phép bỏ qua lớp trung gian để gọi lớp thấp hơn — hiệu năng cao hơn nhưng tăng coupling, khó thay đổi."
    ],
    f: "Khi lớp Business cần báo thanh toán đã xong ngược lên Presentation mà không tạo phụ thuộc vòng thì làm sao? Presentation đăng ký lắng nghe một sự kiện (event/callback/observer) do lớp dưới phát ra.",
    s: "5-Designing Architecture tr.27"
  },
  {
    id: "d9", topic: "f05", kind: "Cơ bản",
    q: "Cross-cutting concerns (mối quan tâm chung) là gì và cách xử lý đúng trong kiến trúc phân lớp?",
    a: [
      "Là những tính năng trải rộng khắp mọi lớp: Logging, Caching, Validation, Authentication/Security, Operational Management, Communication.",
      "Cách xử lý đúng: tách thành các thành phần riêng biệt (dọc bên cạnh các lớp trên sơ đồ) sao cho mọi lớp đều có thể tương tác sử dụng; tránh trộn lặp lại vào từng lớp nghiệp vụ."
    ],
    f: "Cho ví dụ công cụ/cơ chế hiện đại cài đặt Cross-cutting concerns mà không làm bẩn code nghiệp vụ? Middleware/Filter (Spring Security Filter, Express middleware), AOP (Aspect-Oriented Programming), hoặc API Gateway/Sidecar ở tầm hệ phân tán.",
    s: "5-Designing Architecture tr.20, 28"
  },
  {
    id: "d10", topic: "f05", kind: "Tình huống",
    q: "Khi nào nên thêm Services Layer và khi nào nên sáp nhập (gộp) lớp trong thiết kế ứng dụng phân lớp?",
    a: [
      "<b>Thêm Services Layer:</b> khi ứng dụng cần mở chức năng cho các hệ thống bên ngoài (External Systems / Service Consumers) qua Service Interfaces và Message Types chuẩn.",
      "<b>Gộp Business + Presentation:</b> khi ứng dụng có rất ít luật nghiệp vụ (VD app nhập liệu CRUD đơn giản).",
      "<b>Gộp Data Access + Presentation:</b> khi ứng dụng chỉ gọi Web Service lấy dữ liệu về để hiển thị."
    ],
    f: "Còn quy tắc phân bố vật lý (tier) nào được khuyên cho ứng dụng Web? Nếu lớp trình diễn truy cập lớp nghiệp vụ đồng bộ thì có thể đặt chung 1 máy để giảm độ trễ mạng; và luôn đặt Business Entity cùng máy với code sử dụng nó.",
    s: "5-Designing Architecture tr.20, 25–26"
  },
  {
    id: "d11", topic: "f05", kind: "Cơ bản",
    q: "Làm thế nào để định nghĩa giao diện giữa các lớp nhằm hạn chế lộ chi tiết cài đặt bên trong?",
    a: [
      "Mục tiêu là tạo sự mềm dẻo (low coupling) giữa các lớp bằng trừu tượng hóa.",
      "3 phương án chính trong slide: (1) dùng <b>Abstract class hoặc Interface</b>, (2) áp dụng các <b>mẫu thiết kế phổ biến</b> (như Facade, Factory, Adapter), (3) giao tiếp <b>Message-based</b> (DTO/message chuẩn thay vì truyền trực tiếp đối tượng nội bộ)."
    ],
    f: "Tại sao không nên trả thẳng Entity của bảng Database lên tầng Presentation? Vì làm lộ cấu trúc bảng (mất bảo mật) và khiến mọi thay đổi nhỏ trong DB làm vỡ giao diện/API bên ngoài.",
    s: "5-Designing Architecture tr.29"
  },
  {
    id: "d12", topic: "f05", kind: "Phân biệt",
    q: "So sánh nhanh phương pháp ADD và phương pháp của Microsoft — điểm chung và khác biệt?",
    a: [
      "<b>Điểm chung:</b> cả hai đều là quy trình lặp (iterative), lấy yêu cầu phi chức năng/hoạt cảnh quan trọng làm trung tâm và liên tục kiểm chứng thiết kế trước khi sang vòng tiếp theo.",
      "<b>ADD (SEI/CMU):</b> thiên về quy chuẩn học thuật, phân rã đệ quy từng phần tử kiến trúc dựa chặt trên Quality Attribute Scenarios và thư viện tactics/patterns.",
      "<b>Microsoft Approach:</b> thực dụng hướng sản phẩm, nhấn mạnh Bước 1 xác định rõ điểm dừng (prototype vs thật), Key Issues theo tầng an ninh và dùng Architectural Spikes kiểm chứng nhanh."
    ],
    f: "Nếu đi làm thực tế cho dự án doanh nghiệp cần ra bản thiết kế trình bày với sếp và team dev, yếu tố nào của Microsoft Approach hữu ích nhất? Bước 1 làm rõ ai đọc tài liệu & tiêu chí dừng, cộng với Architectural Spikes chứng minh giải pháp chạy được thật.",
    s: "5-Designing Architecture tr.4–16"
  }
);
