window.KTPM_DATA = window.KTPM_DATA || {};
window.KTPM_DATA.oralQuestions = window.KTPM_DATA.oralQuestions || [];

window.KTPM_DATA.oralQuestions.push(
  /* ==================== BÀI 10: TRIỂN KHAI & TÍCH HỢP (11 câu) ==================== */
  {
    id: "n1", topic: "f10", kind: "Cơ bản",
    q: "Đặt vấn đề 'COBOL — amiăng của thế giới lập trình' nói lên thực tế gì và chiến lược xử lý ra sao?",
    a: [
      "Nhiều hệ thống lõi ngân hàng, y tế viết 15–30 năm trước (COBOL) vẫn chạy hằng ngày, người viết đã nghỉ, sửa 1 dòng hỏng 3 chỗ.",
      "Viết lại toàn bộ từ đầu (Big Bang rewrite) cực kỳ rủi ro và đắt đỏ.",
      "Chiến lược chuẩn: <b>thay dần và tích hợp khéo</b> bằng bộ ba BFF, Anti-Corruption Layer (ACL) và Ambassador (kết hợp Strangler Fig)."
    ],
    f: "Trong chiến lược Strangler Fig (cây đa bóp cổ), hệ thống cũ được thay thế ra sao? Đặt API Gateway/Facade chặn trước, chuyển dần từng tính năng mới sang các service hiện đại (dùng ACL nối hệ cũ), cho tới khi không còn ai gọi hệ cũ thì tắt hẳn.",
    s: "Thiết kế cho tích hợp tr.2–5"
  },
  {
    id: "n2", topic: "f10", kind: "Cơ bản",
    q: "Backends for Frontends (BFF) là gì? Khi nào NÊN dùng, khi nào KHÔNG cần và nguyên tắc giữ BFF sạch?",
    a: [
      "<b>Ý tưởng:</b> mỗi loại client (Mobile, Web, Watch, TV) có một backend riêng trả đúng dữ liệu giao diện đó cần.",
      "<b>Ví dụ 'Lịch học hôm nay':</b> từ 3 service nội bộ (Lịch học, Phòng, Giảng viên), BFF Mobile chỉ trả 3 trường gọn nhẹ (môn, giờ, phòng); BFF Web trả đầy đủ mã lớp, tòa nhà, sức chứa, giảng viên (BFF gọi 5 lần nội bộ, client chỉ gọi 1 lần).",
      "<b>Nên dùng:</b> các giao diện khác nhau nhiều; mỗi giao diện có đội riêng; 1 màn hình cần ghép nhiều service.",
      "<b>Không cần:</b> chỉ có 1 giao diện; các client dùng dữ liệu giống nhau; chỉ cần gộp lời gọi đơn thuần (dùng Gateway Aggregation).",
      "<b>Nguyên tắc sạch:</b> BFF chỉ chứa logic phục vụ giao diện; xác thực, phân quyền, rate limit, giám sát đặt ở <b>API Gateway</b>, không lặp lại trong từng BFF."
    ],
    f: "Nhược điểm chính của BFF và một công nghệ thay thế phổ biến? Nhược: tăng số service vận hành, dễ trùng code giữa các BFF. Thay thế phổ biến khi chỉ khác nhau ở việc chọn trường dữ liệu: <b>GraphQL</b>.",
    s: "Thiết kế cho tích hợp tr.6–9"
  },
  {
    id: "n3", topic: "f10", kind: "Cơ bản",
    q: "Anti-Corruption Layer (ACL) là gì? Nêu 4 khía cạnh ACL phiên dịch trong ví dụ hệ điểm cũ → hệ mới.",
    a: [
      "<b>Ý tưởng:</b> lớp phiên dịch giữa hệ mới và hệ cũ để thiết kế sạch của hệ mới không bị 'nhiễm' mô hình dữ liệu và cách làm lạc hậu của hệ cũ.",
      "<b>4 khía cạnh dịch trên slide:</b> (1) Tên trường (`MaSV` → `studentId`, `HoTen` → `fullName`); (2) Kiểu dữ liệu (`DiemTB: \"8,5\"` chuỗi → `gpa: 8.5` số); (3) Mã trạng thái (`TrangThai: 1/2/0` → `ACTIVE/ON_LEAVE/DROPPED`); (4) Cách gọi & định dạng (`GET /DiemSV/LayThongTin?MaSV=...` XML → `GET /students/21020001` JSON).",
      "<b>Ưu:</b> hệ mới giữ sạch, hệ cũ không phải sửa; hệ cũ đổi định dạng chỉ sửa duy nhất ACL.",
      "<b>Lưu ý:</b> thêm độ trễ & 1 service vận hành; nguyên tắc cứng: <b>CHỈ dịch, không nhét logic nghiệp vụ</b>."
    ],
    f: "Tại sao tuyệt đối không nhét logic nghiệp vụ (VD tính học bổng) vào bên trong ACL? Vì ACL chỉ là cầu nối tạm thời với hệ cũ; nếu nhét nghiệp vụ vào thì khi tắt hệ cũ sẽ không thể gỡ bỏ ACL sạch sẽ được.",
    s: "Thiết kế cho tích hợp tr.10–11"
  },
  {
    id: "n4", topic: "f10", kind: "Phân biệt",
    q: "Ambassador là gì? Phân biệt rạch ròi Ambassador vs Sidecar và Ambassador vs Anti-Corruption Layer.",
    a: [
      "<b>Ambassador:</b> proxy đặt cùng máy ngay cạnh ứng dụng (nhất là app cũ không sửa được code) để làm thay mọi việc kết nối đi ra ngoài: gắn API key, mTLS, retry khi mạng chập chờn, timeout, đo độ trễ, ghi log (VD Envoy, Dapr).",
      "<b>Ambassador vs Sidecar:</b> <b>Sidecar</b> trả lời 'CHẠY Ở ĐÂU' (mô hình triển khai: container/process chạy kèm từng instance app, lo mọi việc phụ như log, giám sát, mạng). <b>Ambassador</b> trả lời 'LÀM VIỆC GÌ' (vai trò proxy lo kết nối đi ra; có thể chạy dạng sidecar hoặc daemon dùng chung trên host). → Ambassador hay chạy dạng sidecar, nhưng sidecar gom log không phải Ambassador.",
      "<b>Ambassador vs ACL:</b> <b>Ambassador</b> để <b>GỌI</b> được (key, TLS, retry — dữ liệu hai bên đã hiểu nhau); <b>ACL</b> để <b>HIỂU</b> được (dịch tên trường, kiểu, mã giữa hai mô hình khác biệt)."
    ],
    f: "Điều kiện an toàn bắt buộc trước khi bật tính năng Retry trong Ambassador cho app cũ gọi cổng thanh toán là gì? Thao tác đích phải có tính Idempotent (dùng idempotency key) để mạng chập chờn gửi lại không làm trừ tiền khách 2 lần.",
    s: "Thiết kế cho tích hợp tr.12–15"
  },
  {
    id: "n5", topic: "f10", kind: "Thực hành",
    q: "Thực hành ACL (`ModernShop` vs `LegacyShop`): gọi thẳng `LegacyShop` có gì không ổn? Nếu shop cũ đổi tên trường `customer` thành `address` thì phải sửa file nào?",
    a: [
      "Nếu gọi thẳng: `ModernShop` bị dính chặt vào lớp `LegacyOrder`, cấu trúc và ngoại lệ cũ tràn vào hệ mới; mỗi thay đổi nhỏ bên shop cũ kéo hỏng code nghiệp vụ shop mới.",
      "Khi shop cũ đổi `customer` → `address`: chỉ sửa phần ánh xạ trong duy nhất `AntiCorruptionLayer.java`; `ModernShop` không phải sửa 1 dòng nào.",
      "Ca trùng mã đơn giữa hai hệ cũng được ACL kiểm tra/xử lý gọn tại ranh giới thay vì bắt hệ mới tự xử lý."
    ],
    f: "Nếu giao tiếp giữa hệ mới và hệ cũ không cần đồng bộ tức thì, công nghệ nào trên slide có thể đóng vai trò ACL bất đồng bộ? Kết hợp Service Bus / Message Queue + hàm chuyển đổi (Azure Functions / worker ACL).",
    s: "Thiết kế cho tích hợp tr.10, 17"
  },
  {
    id: "n6", topic: "f10", kind: "Thực hành",
    q: "Thực hành BFF bằng Apache APISIX (`catalog`, `news`): tắt service `news` rồi gọi `/` thì sao? App mobile chỉ cần mỗi tên sản phẩm thì thêm BFF riêng hay để app tự lọc?",
    a: [
      "<b>Tắt `news`:</b> nếu plugin BFF bắt lỗi từng nhánh và hỗ trợ trả kết quả một phần (partial response) thì `/` vẫn trả dữ liệu `catalog` bình thường; nếu không có xử lý lỗi/timeout thì cả request gộp bị hỏng theo → bài học luôn phải có timeout & fallback cho BFF.",
      "<b>Mobile chỉ cần tên sản phẩm:</b> nếu sự khác biệt rất nhỏ (chỉ bớt 1–2 trường) có thể truyền tham số lọc trường trên API chung (hoặc GraphQL) đỡ tốn chi phí duy trì thêm service; nhưng nếu mobile khác hẳn về luồng, cần tối ưu băng thông di động mạnh và có đội mobile riêng thì tách BFF riêng."
    ],
    f: "Phân biệt nhanh BFF vs Gateway Aggregation và ACL vs API Gateway? Aggregation chỉ gộp lời gọi, BFF tách backend theo loại client; API Gateway lo cửa vào (routing/auth), ACL lo dịch mô hình ngữ nghĩa hai hệ.",
    s: "Thiết kế cho tích hợp tr.16, 18"
  },

  /* ==================== BÀI 11: ĐỘ TIN CẬY (12 câu) ==================== */
  {
    id: "r1", topic: "f11", kind: "Cơ bản",
    q: "Retry là gì? Nêu 3 chiến lược theo loại lỗi và 2 cạm bẫy chết người khi dùng Retry.",
    a: [
      "<b>Khái niệm:</b> tự động gọi lại thao tác vừa lỗi khi gặp sự cố tạm thời/thoáng qua (mạng chập chờn, service tạm bận).",
      "<b>3 chiến lược:</b> (1) <b>Hủy luôn</b> với lỗi không tạm thời / lỗi nghiệp vụ (sai mật khẩu, dữ liệu sai); (2) <b>Thử lại ngay</b> với lỗi rất hiếm, cực ngắn (hỏng gói tin); (3) <b>Chờ tăng dần rồi thử</b> (exponential backoff: 1s, 2s, 4s... — phổ biến nhất).",
      "<b>Cạm bẫy 1 — Không idempotent:</b> retry thanh toán/tạo đơn không có idempotency key sẽ trừ tiền 2 lần.",
      "<b>Cạm bẫy 2 — Retry chồng nhiều tầng:</b> App thử 3 lần × API thử 3 lần = <b>9 lần gọi</b> dội vào DB vốn đang chậm, gây bão retry đánh sập hệ thống."
    ],
    f: "Vì sao ngoài chờ tăng dần (backoff) người ta còn thêm khoảng ngẫu nhiên (jitter) và vì sao 'cả triệu người cùng bấm reload' làm web càng nghẽn? Nếu mọi client cùng chờ đúng 1s, 2s, 4s thì tất cả lại đồng loạt bắn vào đúng 1 giây tạo sóng đỉnh mới (Thundering Herd); jitter làm tản các lượt thử lại ra đều thời gian.",
    s: "Thiết kế cho độ tin cậy tr.2, 4–5"
  },
  {
    id: "r2", topic: "f11", kind: "Cơ bản",
    q: "Circuit Breaker giải quyết bài toán gì? Phối hợp với Retry và Fallback ra sao?",
    a: [
      "<b>Bài toán:</b> service Đánh giá bị sập; không có breaker thì mỗi lượt mở trang sản phẩm treo 30 giây chờ timeout, giữ cạn luồng và tiếp tục đè service đang sập.",
      "<b>3 trạng thái:</b> Closed (đếm lỗi) → vượt ngưỡng → Open (báo lỗi/trả fallback ngay VD 'Tạm chưa tải được') → hết thời gian chờ → Half-Open (thử vài request: thành công hết → Closed; lỗi → Open).",
      "<b>Lưu ý:</b> Breaker KHÔNG tự sửa service hỏng; cần có Fallback; mỗi service đích 1 breaker riêng; đi cùng Retry thì khi mạch đã <b>Open</b>, Retry phải dừng ngay. Công nghệ: Resilience4j, Polly, Istio."
    ],
    f: "Tại sao mỗi service gọi tới phải có một Circuit Breaker riêng thay vì dùng chung một breaker cho cả app? Để khi service phụ (Đánh giá) sập và nhảy Open không kéo ngắt luôn mạch gọi sang service cốt lõi (Thanh toán).",
    s: "Thiết kế cho độ tin cậy tr.6–8"
  },
  {
    id: "r3", topic: "f11", kind: "Cơ bản",
    q: "Bulkhead (vách ngăn) là gì? Cho ví dụ và nêu đánh đổi khi áp dụng.",
    a: [
      "<b>Ý tưởng:</b> giống tàu thủy chia khoang kín nước — tách tài nguyên ứng dụng (connection pool, thread pool, giới hạn CPU/RAM từng pod Kubernetes, hàng đợi) thành từng khoang độc lập theo nghiệp vụ.",
      "<b>Ví dụ slide:</b> Cổng đăng ký tách khoang Học phí (10/10 kết nối đang nghẽn) và khoang Lịch học (2/10 kết nối) → service Học phí chậm không thể ăn sạch kết nối làm sập màn hình xem Lịch học.",
      "<b>Ưu:</b> lỗi không lan dây chuyền, giữ được phần tính năng còn khỏe.",
      "<b>Đánh đổi:</b> tốn tài nguyên hơn mô hình dùng chung (khoang rảnh không cho khoang bận mượn hết được); phải chia theo nghiệp vụ, tránh chia quá vụn."
    ],
    f: "Phân biệt Bulkhead với Circuit Breaker và với Throttling? Breaker ngừng gọi đích hỏng; Bulkhead cách ly tài nguyên BÊN TRONG thành khoang; Throttling chặn/hãm request từ BÊN NGOÀI đi vào.",
    s: "Thiết kế cho độ tin cậy tr.9–10, 15"
  },
  {
    id: "r4", topic: "f11", kind: "Cơ bản",
    q: "Health Endpoint Monitoring hoạt động thế nào? Phân biệt sống còn giữa `/health/live` và `/health/ready`.",
    a: [
      "<b>4 bước:</b> (1) LB/K8s gọi định kỳ `GET /health` → (2) Service tự kiểm tra → (3) Trả `200 OK` hoặc `503` → (4) Nếu `503`, LB ngừng đẩy request tới máy đó & báo động; trả `200` lại thì đưa vào lại. (Endpoint chỉ báo trạng thái, việc ngừng gửi do LB làm).",
      "<b>`/health/live` (Liveness):</b> kiểm tra app còn chạy hay bị treo — <b>TUYỆT ĐỐI KHÔNG gọi DB</b>; lỗi sẽ kích hoạt khởi động lại (restart) app.",
      "<b>`/health/ready` (Readiness):</b> kiểm tra app sẵn sàng phục vụ chưa (kiểm tra DB, storage, service phụ thuộc bắt buộc); lỗi `503` chỉ tạm ngừng gửi traffic, không restart app.",
      "<b>Cảnh báo slide:</b> để `/health/live` gọi DB sẽ khiến khi DB chậm tạm thời, toàn bộ các instance app vốn khỏe bị restart oan liên tục!"
    ],
    f: "Ngoài DB, Health Check còn nên kiểm tra gì và cần bảo vệ endpoint này thế nào? Nên kiểm tra mã trả về, thời gian phản hồi, storage, service phụ thuộc, DNS, hạn chứng chỉ TLS; và phải giới hạn truy cập nội bộ/ẩn chi tiết nhạy cảm để kẻ xấu không lợi dụng dò hạ tầng hoặc DoS.",
    s: "Thiết kế cho độ tin cậy tr.11–13"
  },
  {
    id: "r5", topic: "f11", kind: "Hỏi xoáy",
    q: "Hỏi `/health` định kỳ tốn tài nguyên ra sao (ví dụ 50 instance trong slide) và có 4 cách nào để tối ưu chi phí này?",
    a: [
      "<b>Ví dụ tính nhanh slide:</b> 50 instance × 3 công cụ cùng hỏi (LB, K8s, Giám sát) × 12 lần/phút (mỗi 5s) = <b>1.800 lần hỏi/phút</b>. Nếu mỗi lần gọi 2 câu DB → <b>3.600 truy vấn DB/phút</b> chỉ để hỏi 'khỏe không?'!",
      "<b>4 cách tối ưu:</b> (1) Kiểm tra nhẹ (`live` bỏ DB, `ready` chỉ check phụ thuộc bắt buộc + có timeout); (2) Cache kết quả kiểm tra chạy nền định kỳ (đánh đổi: phát hiện lỗi chậm hơn chút); (3) Chọn tần suất hỏi vừa đủ theo thời gian phát hiện chấp nhận được; (4) Giảm bớt số công cụ hỏi trùng lặp."
    ],
    f: "Nếu cache kết quả kiểm tra sức khỏe 30 giây thì đánh đổi lớn nhất là gì? Trong tối đa 30 giây sau khi DB sập, Load Balancer vẫn nhận `200 OK` cũ từ cache và tiếp tục đẩy request người dùng vào máy lỗi.",
    s: "Thiết kế cho độ tin cậy tr.14"
  },
  {
    id: "r6", topic: "f11", kind: "Cơ bản",
    q: "Trình bày chuỗi kết hợp 4 mẫu Độ tin cậy và bảng phân biệt nhanh 4 cặp dễ nhầm.",
    a: [
      "<b>Chuỗi 4 lớp:</b> Retry (xử lý lỗi thoáng qua) → Circuit Breaker (lỗi kéo dài thì ngắt mạch) → Bulkhead (vách ngăn không cho lan) → Health Endpoint (khám định kỳ phát hiện & loại máy hỏng).",
      "Retry vs Breaker: tin lỗi qua gọi lại vs lỗi kéo dài ngừng gọi.",
      "Breaker vs Bulkhead: ngừng gọi service hỏng vs giới hạn tài nguyên nội bộ từng nhóm.",
      "Health Endpoint vs Breaker: công cụ ngoài hỏi định kỳ vs nằm ngay trong lời gọi thật.",
      "Bulkhead vs Throttling: chia khoang tài nguyên bên trong vs chặn request từ ngoài vào."
    ],
    f: "Triết lý khác nhau giữa bài Bảo mật và bài Độ tin cậy trong 1 câu? Bảo mật chặn kẻ xấu từ bên ngoài; Độ tin cậy giúp hệ thống tự chịu đựng lỗi của chính nó.",
    s: "Thiết kế cho độ tin cậy tr.3, 15–16"
  },
  {
    id: "r7", topic: "f11", kind: "Thực hành",
    q: "Thực hành Resilience4j: gọi `/backendA/ignore` nhiều lần mạch có mở không? Vì sao lỗi nghiệp vụ KHÔNG nên tính vào Circuit Breaker?",
    a: [
      "<b>Không mở:</b> exception đó nằm trong danh sách `ignoreExceptions` của Circuit Breaker nên không bị đếm vào tỷ lệ lỗi.",
      "<b>Lý do:</b> lỗi nghiệp vụ (sai mật khẩu, không đủ số dư, sai định dạng đầu vào — thường là HTTP 4xx) chứng tỏ service đích vẫn đang sống khỏe và xử lý đúng. Nếu tính vào ngưỡng lỗi, chỉ cần vài người dùng nhập sai sẽ làm cầu dao nhảy Open chặn luôn mọi người dùng hợp lệ khác!",
      "Các điểm quan sát trong demo: `/actuator/health` (Health Endpoint + trạng thái OPEN/CLOSED), `/actuator/retryevents` (số lần Retry), chờ 5s gọi `/backendA/success` (Half-Open → Closed), `application.yml` (số lời gọi đồng thời tối đa của Bulkhead)."
    ],
    f: "Vậy những loại lỗi nào NÊN được tính để mở Circuit Breaker? Lỗi mạng, connection refused, timeout và lỗi máy chủ (HTTP 5xx như 500, 502, 503, 504).",
    s: "Thiết kế cho độ tin cậy tr.17"
  },

  /* ==================== MỞ RỘNG THEO ĐỀ CƯƠNG (18 câu) ==================== */
  {
    id: "y1", topic: "syl", kind: "Cơ bản",
    q: "KISS, DRY và YAGNI là gì? Khi nào chúng xung đột nhau?",
    a: [
      "<b>KISS</b> (Keep It Simple, Stupid): chọn giải pháp đơn giản nhất thỏa mãn đầy đủ yêu cầu.",
      "<b>DRY</b> (Don't Repeat Yourself): mỗi tri thức/luật nghiệp vụ chỉ nên có một nguồn biểu diễn duy nhất để tránh sửa chỗ này quên chỗ kia.",
      "<b>YAGNI</b> (You Aren't Gonna Need It): không xây trước tính năng hay lớp trừu tượng 'để dành cho tương lai'.",
      "<b>Xung đột:</b> lạm dụng DRY gom 2 đoạn code tình cờ giống nhau (nhưng khác lý do thay đổi) thành một lớp trừu tượng rối rắm sẽ phá vỡ KISS và tạo coupling sai."
    ],
    f: "Cho ví dụ áp dụng YAGNI trong kiến trúc phần mềm? Không chia sẵn 20 microservice hay cài Kafka/Sharding cho một hệ thống mới có 500 người dùng nội bộ.",
    s: "Đề cương mục 6"
  },
  {
    id: "y2", topic: "syl", kind: "Cơ bản",
    q: "Trình bày 5 nguyên lý SOLID và liên hệ vào thiết kế kiến trúc phần mềm.",
    a: [
      "<b>S — Single Responsibility:</b> một lớp/mô-đun chỉ có một lý do duy nhất để thay đổi (gắn với High Cohesion).",
      "<b>O — Open/Closed:</b> mở để mở rộng, đóng để sửa đổi (VD kiến trúc Microkernel thêm plug-in không sửa Core).",
      "<b>L — Liskov Substitution:</b> lớp con thay thế được lớp cha mà hành vi hệ thống vẫn đúng.",
      "<b>I — Interface Segregation:</b> nhiều interface nhỏ chuyên biệt tốt hơn một interface khổng lồ ép client phụ thuộc thứ không dùng.",
      "<b>D — Dependency Inversion:</b> mô-đun cấp cao (nghiệp vụ) không phụ thuộc mô-đun cấp thấp (DB/HTTP), cả hai phụ thuộc trừu tượng (interface/port)."
    ],
    f: "Nguyên lý nào trong SOLID là trái tim của Clean Architecture và Ports & Adapters? Dependency Inversion Principle (DIP) — đảo ngược chiều phụ thuộc để nghiệp vụ lõi không phụ thuộc framework hay CSDL.",
    s: "Đề cương mục 6; Robert C. Martin, Clean Architecture"
  },
  {
    id: "y3", topic: "syl", kind: "Phân biệt",
    q: "Kể tên 3 nhóm mẫu thiết kế GoF và liên hệ trực tiếp với các mẫu kiến trúc đã học.",
    a: [
      "<b>Khởi tạo (Creational):</b> Singleton, Factory Method, Abstract Factory, Builder, Prototype.",
      "<b>Cấu trúc (Structural):</b> Adapter, Facade, Proxy, Decorator, Composite, Bridge.",
      "<b>Hành vi (Behavioral):</b> Observer, Strategy, Command, Template Method, State, Chain of Responsibility.",
      "<b>Liên hệ sang kiến trúc:</b> Observer ↔ Pub/Sub · Adapter ↔ Anti-Corruption Layer · Proxy ↔ Ambassador / Sidecar · Facade ↔ API Gateway · State ↔ Circuit Breaker · Chain of Responsibility ↔ Pipeline / Security Filter chain."
    ],
    f: "Khác biệt về tầm ảnh hưởng giữa GoF Design Pattern và Architecture Pattern? GoF hoạt động ở mức class/object trong cùng tiến trình; Architecture Pattern hoạt động ở mức hệ thống/service/hạ tầng phân tán.",
    s: "Đề cương mục 6"
  },
  {
    id: "y4", topic: "syl", kind: "Cơ bản",
    q: "Các nguyên lý thiết kế thành phần (Component Principles — Cohesion & Coupling) của Clean Architecture gồm những gì?",
    a: [
      "<b>3 nguyên lý Cohesion:</b> REP (Reuse/Release Equivalence — đơn vị tái sử dụng là đơn vị phát hành), CCP (Common Closure — gom các lớp đổi cùng lý do), CRP (Common Reuse — không ép người dùng phụ thuộc thứ họ không xài).",
      "<b>3 nguyên lý Coupling:</b> ADP (Acyclic Dependencies — đồ thị phụ thuộc tuyệt đối không có vòng), SDP (Stable Dependencies — phụ thuộc theo hướng ổn định hơn), SAP (Stable Abstractions — thành phần càng ổn định càng phải trừu tượng)."
    ],
    f: "Làm sao phá vỡ một chu trình phụ thuộc vòng (vi phạm ADP) giữa Component A và Component B? Dùng Dependency Inversion (tách interface ra) hoặc trích phần dùng chung sang Component C mới để cả A và B cùng trỏ tới C.",
    s: "Đề cương mục 6; Clean Architecture phần IV"
  },
  {
    id: "y5", topic: "syl", kind: "Cơ bản",
    q: "Clean Architecture là gì? Giải thích Dependency Rule và lợi ích cốt lõi.",
    a: [
      "Cấu trúc 4 vòng đồng tâm từ trong ra ngoài: <b>Entities</b> (luật nghiệp vụ cốt lõi) → <b>Use Cases</b> (luồng ứng dụng) → <b>Interface Adapters</b> (Controller, Presenter, Gateway) → <b>Frameworks & Drivers</b> (Web, DB, UI).",
      "<b>Dependency Rule:</b> mọi mũi tên phụ thuộc mã nguồn CHỈ được hướng từ ngoài vào trong; vòng trong không biết bất cứ gì về vòng ngoài (DB, HTTP status, Spring/Express).",
      "<b>Lợi ích:</b> tách hẳn nghiệp vụ khỏi chi tiết hạ tầng — test được toàn bộ nghiệp vụ không cần khởi động DB hay web server, dễ thay đổi framework/CSDL."
    ],
    f: "Khi Use Case bên trong cần gọi Database ở vòng ngoài mà không được `import` vòng ngoài thì làm thế nào? Use Case định nghĩa interface (`Repository` / Port) ở vòng trong, còn lớp vòng ngoài cài đặt interface đó (Dependency Inversion).",
    s: "Đề cương mục 6; Clean Architecture"
  },
  {
    id: "y6", topic: "syl", kind: "Cơ bản",
    q: "Nhân bản dữ liệu Leader–Follower (chính–phụ) hoạt động thế nào? So sánh đồng bộ, bất đồng bộ và rủi ro Failover.",
    a: [
      "Mọi lệnh ghi đi vào <b>Leader</b>; Leader gửi replication log sang các <b>Follower</b> áp dụng theo đúng thứ tự; lệnh đọc có thể thực hiện ở Leader hoặc Follower.",
      "<b>Đồng bộ:</b> Follower luôn có dữ liệu mới nhất, nhưng chỉ cần 1 Follower chết là mọi lệnh ghi bị treo. <b>Bất đồng bộ:</b> ghi rất nhanh, nhưng Leader sập đột ngột có thể mất các lệnh ghi chưa kịp chép. Thực tế hay dùng <b>bán đồng bộ</b> (1 follower đồng bộ, còn lại bất đồng bộ).",
      "<b>Failover (khi Leader chết):</b> phát hiện bằng timeout → bầu Follower mới nhất lên làm Leader → cấu hình lại định tuyến. Rủi ro lớn nhất: mất ghi chưa đồng bộ và <b>Split Brain</b> (2 nút cùng tưởng mình là Leader)."
    ],
    f: "Tại sao Split Brain cực kỳ nguy hiểm và phòng tránh bằng cách nào? Hai Leader cùng nhận ghi song song sẽ gây xung đột/mất dữ liệu không khôi phục được; phòng tránh bằng cơ chế bầu chọn đa số (quorum) và fencing token / STONITH.",
    s: "Đề cương tuần 9; Kleppmann DDIA ch.5"
  },
  {
    id: "y7", topic: "syl", kind: "Hỏi xoáy",
    q: "Độ trễ nhân bản (Replication Lag) gây ra 3 bất thường nào và cách khắc phục từng loại?",
    a: [
      "Do Follower cập nhật chậm hơn Leader, người dùng đọc từ Follower có thể thấy dữ liệu cũ (Eventual Consistency):",
      "<b>1. Read-your-writes:</b> vừa sửa hồ sơ xong F5 lại không thấy → khắc phục bằng cách đọc dữ liệu do chính user sửa từ Leader (hoặc nhớ timestamp vừa ghi để chỉ đọc từ replica đã bắt kịp mốc đó).",
      "<b>2. Monotonic reads (đọc đơn điệu):</b> F5 thấy bình luận mới, F5 lần sau lại biến mất (do nhảy sang replica chậm hơn) → gắn cố định mỗi user vào 1 replica.",
      "<b>3. Consistent prefix reads:</b> thấy câu trả lời hiện ra trước cả câu hỏi → đảm bảo các sự kiện có quan hệ nhân quả được ghi trên cùng một phân mảnh."
    ],
    f: "Trong hệ thống blog, với trang hồ sơ cá nhân người dùng tự sửa và danh sách bài viết công khai, bên nào bắt buộc đảm bảo Read-your-writes? Hồ sơ cá nhân (vì người dùng tự sửa sẽ hoang mang nếu F5 thấy mất); danh sách bài người khác xem trễ vài giây chấp nhận được.",
    s: "Đề cương tuần 9; Kleppmann DDIA ch.5"
  },
  {
    id: "y8", topic: "syl", kind: "Phân biệt",
    q: "Phân biệt nhân bản Multi-Leader và Leaderless (kiểu Dynamo, công thức Quorum `w + r > n`).",
    a: [
      "<b>Multi-Leader:</b> mỗi trung tâm dữ liệu (hoặc app làm việc offline) có một Leader riêng → ghi rất nhanh tại chỗ và chịu đứt mạng vùng, nhưng phải giải quyết xung đột khi hai nơi cùng sửa 1 bản ghi (Last-Write-Wins, CRDT, hoặc luật gộp ứng dụng).",
      "<b>Leaderless:</b> không có nút chính; client gửi ghi song song tới `n` nút và đọc từ nhiều nút. Dùng công thức <b>Quorum: `w + r > n`</b> để tập ghi và tập đọc chắc chắn giao nhau ở ít nhất 1 nút giữ bản mới nhất.",
      "Dữ liệu lạc hậu trên nút chậm trong Leaderless được vá bằng <b>Read Repair</b> (sửa lúc đọc) và <b>Anti-Entropy</b> (tiến trình nền so sánh vá lệch)."
    ],
    f: "Với cụm `n = 3` nút Leaderless, chọn `w = 2, r = 2` thì hệ thống chịu hỏng tối đa mấy nút mà vẫn đọc/ghi được? Chịu hỏng tối đa 1 nút (vẫn còn 2 nút sống đáp ứng `w=2` và `r=2`, đồng thời `2 + 2 > 3`).",
    s: "Đề cương tuần 9; Kleppmann DDIA ch.5"
  },
  {
    id: "y9", topic: "syl", kind: "Cơ bản",
    q: "Phân mảnh (Partitioning): chỉ mục phụ cục bộ vs toàn cục và vì sao KHÔNG nên tái cân bằng bằng `hash(key) mod N`?",
    a: [
      "<b>Chỉ mục phụ cục bộ (Local Index):</b> mỗi phân mảnh tự đánh chỉ mục cho dữ liệu của riêng nó → ghi nhanh (chỉ 1 phân mảnh), nhưng đọc theo khóa phụ phải hỏi tất cả các phân mảnh (scatter/gather).",
      "<b>Chỉ mục phụ toàn cục (Global Index):</b> phân mảnh chỉ mục riêng theo từ khóa → đọc nhanh (hỏi đúng 1 chỗ), nhưng 1 lần ghi có thể phải cập nhật nhiều phân mảnh (thường bất đồng bộ).",
      "<b>Tại sao tránh `hash(key) mod N`:</b> khi thay đổi số máy chủ `N` (VD từ 10 lên 11), hầu hết các khóa đều đổi giá trị `mod` khiến gần như toàn bộ dữ liệu phải di chuyển qua mạng! Giải pháp: chia sẵn số phân mảnh cố định lớn hơn nhiều số máy (rồi chỉ chuyển nguyên phân mảnh) hoặc dùng Consistent Hashing / phân mảnh động."
    ],
    f: "Làm sao client biết request cần đi tới nút nào chứa phân mảnh mục tiêu? 3 cách: (1) gửi tới nút bất kỳ để nó chuyển tiếp, (2) qua tầng định tuyến riêng (routing tier), hoặc (3) client nắm bản đồ phân mảnh trực tiếp (quản lý qua ZooKeeper/etcd).",
    s: "Đề cương tuần 10; Kleppmann DDIA ch.6"
  },
  {
    id: "y10", topic: "syl", kind: "Cơ bản",
    q: "Trình bày 4 tính chất ACID của giao dịch CSDL và các bất thường đồng thời (Read/Write anomalies).",
    a: [
      "<b>Atomicity:</b> tất cả hoặc không gì cả — lỗi giữa chừng thì rollback sạch.",
      "<b>Consistency:</b> đảm bảo các bất biến nghiệp vụ trước và sau giao dịch (ứng dụng chịu trách nhiệm, DB hỗ trợ qua ràng buộc `CHECK`, `UNIQUE`, `FK`).",
      "<b>Isolation:</b> nhiều giao dịch chạy đồng thời không giẫm chân nhau, kết quả như chạy tuần tự.",
      "<b>Durability:</b> đã commit thành công thì không mất kể cả mất điện/sập máy.",
      "<b>Các bất thường cần biết:</b> Dirty Read/Write (đọc/ghi đè dữ liệu chưa commit), Lost Update (2 người cùng sửa làm mất bản sửa của nhau), Write Skew (2 giao dịch đọc cùng điều kiện rồi sửa 2 dòng khác nhau làm vi phạm bất biến chung), Phantom (dòng mới xuất hiện làm thay đổi kết quả câu lệnh lọc)."
    ],
    f: "Cho ví dụ kinh điển về Write Skew? Quy định phải có ít nhất 1 bác sĩ trực; cả bác sĩ A và B cùng đọc thấy đang có 2 người trực, rồi A tự hủy ca của A và B tự hủy ca của B cùng lúc → cuối cùng còn 0 người trực!",
    s: "Đề cương tuần 14; Kleppmann DDIA ch.7"
  },
  {
    id: "y11", topic: "syl", kind: "Phân biệt",
    q: "So sánh Two-Phase Locking (2PL) và Serializable Snapshot Isolation (SSI). Phân biệt 2PL với 2PC.",
    a: [
      "<b>2PL (Khóa bi quan):</b> đọc lấy khóa chia sẻ (shared lock), ghi lấy khóa độc quyền (exclusive lock) và giữ đến lúc commit/abort (pha tăng chỉ lấy khóa, pha giảm chỉ nhả khóa). Người đọc chặn người ghi và ngược lại → độ trễ cao, dễ <b>deadlock</b> khi tranh chấp mạnh.",
      "<b>SSI (Lạc quan trên MVCC Snapshot):</b> các giao dịch đọc từ snapshot không chặn nhau; CSDL theo dõi xung đột đọc–ghi và chỉ <b>hủy (abort) lúc commit</b> nếu phát hiện không tuần tự hóa được → nhanh khi ít tranh chấp, nhiều retry khi tranh chấp cao (PostgreSQL mức `SERIALIZABLE` dùng SSI).",
      "<b>Phân biệt 2PL vs 2PC:</b> 2PL là kiểm soát đồng thời trong 1 CSDL; <b>2PC (Two-Phase Commit)</b> là giao thức đồng thuận commit nguyên tử xuyên nhiều máy/CSDL phân tán."
    ],
    f: "Làm sao tránh deadlock khi nhiều giao dịch cùng khóa nhiều dòng (`SELECT ... FOR UPDATE`) trong 2PL? Luôn khóa các bản ghi theo một thứ tự cố định thống nhất (VD khóa theo ID tăng dần).",
    s: "Đề cương tuần 14; Kleppmann DDIA ch.7"
  },
  {
    id: "y12", topic: "syl", kind: "Cơ bản",
    q: "Microservices là gì? Ưu/nhược điểm và lộ trình chuyển dần từ Monolith sang Microservices?",
    a: [
      "<b>Khái niệm:</b> kiến trúc gồm các service nhỏ triển khai độc lập, tổ chức theo miền nghiệp vụ (Bounded Context), <b>mỗi service sở hữu CSDL riêng</b> và giao tiếp qua API/Message.",
      "<b>Ưu:</b> triển khai & scale riêng từng phần, cô lập lỗi, đội ngũ tự chủ, chọn công nghệ linh hoạt.",
      "<b>Nhược:</b> phức tạp của hệ phân tán (mạng lỗi, độ trễ), mất ACID xuyên service (phải dùng Saga/Eventual Consistency), khó debug/tracing và chi phí DevOps cao.",
      "<b>Lộ trình chuyển dần:</b> dùng <b>Strangler Fig</b> (đặt API Gateway phía trước) + <b>Anti-Corruption Layer</b>; tách các phần ít phụ thuộc theo Bounded Context trước, tách CSDL sau cùng."
    ],
    f: "Tại sao trong Microservices mỗi service bắt buộc phải có CSDL riêng (không đọc thẳng bảng của service khác)? Nếu dùng chung bảng, đổi schema ở service A sẽ làm sập service B → mất hoàn toàn tính triển khai độc lập.",
    s: "Đề cương mục 6"
  },
  {
    id: "y13", topic: "syl", kind: "Phân biệt",
    q: "Trong hệ thống hướng sự kiện, phân biệt Event Notification vs Event-Carried State Transfer và Choreography vs Orchestration.",
    a: [
      "<b>Event Notification:</b> sự kiện chỉ báo tin 'Đơn #123 vừa tạo'; bên nhận tự gọi API ngược lại để lấy chi tiết (gọn nhưng tăng gọi mạng và coupling thời gian).",
      "<b>Event-Carried State Transfer:</b> sự kiện mang trọn dữ liệu cần thiết (mã SV, mã môn, số tín chỉ...) nên bên nhận tự xử lý luôn không cần gọi ngược lại.",
      "<b>Choreography (giống Broker Topology):</b> không có nhạc trưởng, mỗi service nghe sự kiện rồi tự hành động và phát sự kiện tiếp → decoupling cao nhưng khó nhìn toàn cảnh.",
      "<b>Orchestration (giống Mediator Topology):</b> có một bộ điều phối ra lệnh tuần tự từng bước (VD Saga Orchestrator) → dễ kiểm soát luồng phức tạp và hoàn tác lỗi."
    ],
    f: "Nhược điểm của Event-Carried State Transfer là gì? Kích thước sự kiện lớn hơn và dữ liệu mang theo có thể bị cũ ngay sau khi phát nếu đối tượng gốc thay đổi liên tục.",
    s: "Đề cương tuần 12"
  },
  {
    id: "y14", topic: "syl", kind: "Cơ bản",
    q: "Thiết kế REST API tốt gồm những nguyên tắc cốt lõi nào?",
    a: [
      "<b>Hướng tài nguyên:</b> dùng danh từ phân cấp (`/orders`, `/students/{id}/courses`), phương thức HTTP đúng nghĩa — `GET` an toàn & idempotent; `PUT`, `DELETE` idempotent; `POST` không idempotent nên cần <b>`Idempotency-Key`</b>.",
      "<b>Mã HTTP chuẩn:</b> 200/201/204, 304 (Not Modified), 400/422 (dữ liệu sai), 401 (chưa xác thực), 403 (không đủ quyền), 404, 409 (xung đột), 429 (+ `Retry-After`), 503.",
      "<b>Tiến hóa & Hiệu năng:</b> đánh phiên bản (`/api/v1`), phân trang cursor (tốt hơn offset khi dữ liệu lớn), caching có điều kiện (`ETag` / `If-None-Match` → 304), định dạng lỗi thống nhất và tài liệu hợp đồng OpenAPI."
    ],
    f: "Cơ chế `Idempotency-Key` cho `POST /payments` hoạt động thế nào khi client retry cùng key? Lưu kết quả phản hồi kèm hash payload theo key: nếu client gửi lại đúng key + đúng payload thì trả lại kết quả cũ không xử lý lại; nếu cùng key nhưng khác payload thì báo lỗi `409 Conflict`.",
    s: "Đề cương tuần 13"
  },
  {
    id: "y15", topic: "syl", kind: "Cơ bản",
    q: "Định lý CAP (Consistency, Availability, Partition Tolerance) nói gì khi có sự cố chia cắt mạng?",
    a: [
      "Trong hệ phân tán, sự cố chia cắt mạng (<b>P — Partition</b>) là điều không thể tránh khỏi.",
      "Khi mạng bị đứt làm hai phần, hệ thống buộc phải chọn giữa <b>CP</b> (từ chối trả lời ở nhánh bị cô lập để giữ nhất quán dữ liệu tuyệt đối — VD ngân hàng, khóa phân tán) hoặc <b>AP</b> (vẫn trả lời bằng bản sao có sẵn dù có thể hơi cũ — VD giỏ hàng, mạng xã hội).",
      "Lưu ý mở rộng (PACELC): ngay cả khi KHÔNG có đứt mạng, hệ thống phân tán vẫn luôn đánh đổi giữa <b>Latency (độ trễ)</b> và <b>Consistency (nhất quán)</b>."
    ],
    f: "Một hệ thống có thể chọn 'CA' (bỏ P) trên môi trường nhiều máy chủ phân tán được không? Không — vì mạng giữa các máy chủ luôn có thể đứt/trễ; chỉ một máy chủ đơn lẻ không phân tán mới không có P.",
    s: "Đề cương tuần 9–10; Kleppmann DDIA ch.9"
  },
  {
    id: "y16", topic: "syl", kind: "Cơ bản",
    q: "Mẫu Saga giải quyết giao dịch phân tán xuyên nhiều microservice như thế nào? So sánh Saga Choreography và Saga Orchestration.",
    a: [
      "Thay vì khóa nhiều DB cùng lúc (2PC rất chậm và dễ treo), Saga chia giao dịch thành chuỗi các <b>giao dịch cục bộ (local transactions)</b>. Mỗi bước có một <b>thao tác bù trừ (compensating transaction)</b> để hoàn tác nếu bước sau thất bại.",
      "VD đặt tour: Đặt máy bay → Đặt khách sạn → Trừ tiền. Nếu Trừ tiền lỗi → chạy bù trừ Hủy khách sạn → Hủy máy bay.",
      "<b>Saga Choreography:</b> các service phát sự kiện tự kích hoạt nhau (đơn giản với 2–3 bước, rối khi nhiều bước). <b>Saga Orchestration:</b> có 1 Orchestrator điều phối toàn bộ bước xuôi và bước hoàn tác (rõ ràng cho quy trình phức tạp)."
    ],
    f: "Saga có tính Isolation (cô lập) như ACID truyền thống không? Không — các bước trung gian đã commit cục bộ nên người khác có thể nhìn thấy tạm thời (VD ghế đã đặt rồi sau đó bị hoàn tác); phải thiết kế trạng thái `PENDING` ở mức nghiệp vụ.",
    s: "Bonus Pub/Sub tr.7; Microservices Patterns"
  },

  /* ==================== TÌNH HUỐNG THIẾT KẾ & HỎI XOÁY (12 câu) ==================== */
  {
    id: "c1", topic: "case", kind: "Tình huống",
    q: "Tình huống 1: Thiết kế hệ thống Đăng ký tín chỉ cho 10.000 sinh viên đồng loạt bấm đăng ký lúc 0h00 (tranh 36 lớp học phần). Chọn kiến trúc và các mẫu nào?",
    a: [
      "<b>Kiến trúc lõi:</b> Monolith phân lớp sạch (Layered + Ports & Adapters) hoặc Service-Based + 1 PostgreSQL để giữ giao dịch ACID đơn giản khi tranh chỗ (tránh tách Microservices làm mất khóa dòng nguyên tử).",
      "<b>Đảm bảo đúng dữ liệu tranh chỗ:</b> giao dịch khóa dòng (`SELECT ... FOR UPDATE` theo thứ tự ID tăng dần tránh deadlock) + ràng buộc DB `CHECK (enrolled <= capacity)` & `UNIQUE(student, section)` + `Idempotency-Key` chống bấm đúp.",
      "<b>Chịu tải & Hiệu năng:</b> Cache TTL ngắn (1s) cho màn hình đọc danh sách lớp (kiểm chỗ thật vẫn trong DB) · rút ngắn thời gian giữ giao dịch · Throttling/Admission Control trả `429 + Retry-After` khi quá tải · tách khoang Bulkhead giữa Đăng nhập (bcrypt nặng CPU), Ghi và Đọc.",
      "<b>Đánh đổi cần trình bày:</b> Nếu đổi sang Queue-Based Load Leveling sẽ phải đổi API sang `202` bất đồng bộ (sinh viên không biết kết quả ngay); nếu bật Cache đọc thì danh sách cũ tối đa 1s nên tỷ lệ `409 Hết chỗ` tăng nhẹ đổi lấy giảm mạnh tải DB."
    ],
    f: "Vì sao khi bật Throttling từ chối 429 quá tay thì chỉ số p95 giảm rất đẹp nhưng trải nghiệm sinh viên lại tệ đi? Vì p95 chỉ đo các request còn lại (nhanh lên do bỏ bớt việc), trong khi thước đo thật phải là số lượt đăng ký thành công/giây (throughput 201) và tổng thời gian tới khi đăng ký được.",
    s: "Tổng hợp Bài 2, 3, 9, 11"
  },
  {
    id: "c2", topic: "case", kind: "Tình huống",
    q: "Tình huống 2: Sàn thương mại điện tử dịp Flash Sale 11.11 tăng tải từ 1.000 lên 50.000 req/s, có cả thanh toán đơn hàng, gửi OTP và gửi 500.000 email khuyến mãi. Thiết kế chuỗi mẫu chịu tải?",
    a: [
      "<b>Cửa vào:</b> CDN/Static Hosting cho ảnh/JS + API Gateway (Routing, Offloading TLS/JWT) + <b>Throttling</b> (tự vệ trả 429/503 hoặc tắt tính năng gợi ý phụ khi CPU chạm ngưỡng).",
      "<b>Giữa hệ thống:</b> <b>Queue-Based Load Leveling</b> hứng đỉnh 50.000 đơn/s để worker xả đều 5.000/s + <b>Priority Queue</b> tách OTP/Thanh toán (nhiều worker làm ngay) khỏi Email khuyến mãi (worker riêng chậm mà đều tránh bỏ đói).",
      "<b>Gọi đối tác ngoài (dịch vụ email 100/s):</b> dùng <b>Rate Limiting</b> phía bên gửi để xả đều không dính bão 429.",
      "<b>Bảo vệ service phụ (Đánh giá/Gợi ý):</b> bọc <b>Circuit Breaker</b> + Fallback và <b>Bulkhead</b> để lỗi ở Đánh giá không kéo sập Thanh toán."
    ],
    f: "Cần chú ý gì khi gửi hàng trăm nghìn đơn qua hàng đợi để tránh trừ kho hoặc gửi email 2 lần? Mọi worker tiêu thụ hàng đợi phải thiết kế Idempotent (kiểm tra `orderId`/`messageId`) và dùng `manual ack` + `Dead-Letter Queue` cho tin hỏng.",
    s: "Tổng hợp Bài 6, 8, 9, 11"
  },
  {
    id: "c3", topic: "case", kind: "Tình huống",
    q: "Tình huống 3: Một ngân hàng đang chạy hệ thống lõi COBOL 20 năm tuổi, muốn xây App Mobile hiện đại (chỉ hiển thị gọn) và Web quản trị (đầy đủ) cùng gọi vào dịch vụ mới và đọc dữ liệu từ hệ COBOL. Dùng những mẫu nào?",
    a: [
      "<b>Strangler Fig + API Gateway:</b> đặt Gateway ở cửa vào để định tuyến dần từng chức năng mới sang microservice mới, chức năng cũ vẫn đi về hệ cũ.",
      "<b>Backends for Frontends (BFF):</b> tách riêng Mobile BFF (gọn nhẹ tối ưu mạng di động) và Web BFF (đầy đủ bảng biểu); giữ xác thực/rate limit ở API Gateway chung.",
      "<b>Anti-Corruption Layer (ACL):</b> đứng giữa microservice mới và hệ COBOL để phiên dịch tên trường, kiểu dữ liệu, định dạng XML/fixed-width sang JSON hiện đại (CHỈ dịch, không nhét nghiệp vụ).",
      "<b>Ambassador:</b> nếu bản thân app cũ cần gọi ra dịch vụ hiện đại bên ngoài (yêu cầu mTLS, API key, retry) mà không sửa được code cũ."
    ],
    f: "Nếu sếp hỏi 'tại sao không đập hệ COBOL đi viết lại từ đầu trong 6 tháng cho nhanh?', bạn phản biện thế nào? Hệ thống 20 năm chứa vô số luật nghiệp vụ ngầm không còn tài liệu; viết lại toàn bộ có rủi ro sập giao dịch ngân hàng rất cao, còn Strangler Fig + ACL giúp thay từng mảnh an toàn và luôn có đường lui.",
    s: "Tổng hợp Bài 8, 10"
  },
  {
    id: "c4", topic: "case", kind: "Tình huống",
    q: "Tình huống 4: Thiết kế hệ thống Ví điện tử yêu cầu tuyệt đối không lệch giữa số dư và lịch sử giao dịch, kiểm toán được số dư tại bất kỳ thời điểm nào, và chống trừ tiền 2 lần khi mạng di động chập chờn.",
    a: [
      "<b>Event Sourcing:</b> lưu mọi giao dịch nạp/chuyển/rút dạng chuỗi sự kiện bất biến trong Event Store làm nguồn sự thật duy nhất → loại bỏ hoàn toàn mâu thuẫn giữa số dư và log, đồng thời hỗ trợ Time Travel kiểm toán mọi mốc thời gian.",
      "<b>Kết hợp CQRS:</b> dùng Event Handlers dựng sẵn bảng Query DB (Materialized View) cho màn hình xem sao kê/số dư nhanh; dùng <b>Snapshot</b> định kỳ tránh replay quá dài.",
      "<b>Chống trừ tiền 2 lần:</b> mọi API chuyển tiền bắt buộc gắn <b>`Idempotency-Key`</b> do client sinh ra; Retry chỉ chạy với backoff và giữ nguyên key này."
    ],
    f: "Vì CQRS + Event Sourcing có Eventual Consistency ở nhánh đọc, làm sao để khách hàng vừa nạp 1 triệu xong thấy ngay số dư mới? Đọc trạng thái mới nhất trực tiếp từ nhánh Write/Leader cho chính giao dịch vừa tạo (Read-your-writes) hoặc cập nhật đồng bộ bản chiếu số dư lõi.",
    s: "Tổng hợp Bài 7, 11, Đề cương"
  },
  {
    id: "c5", topic: "case", kind: "Tình huống",
    q: "Tình huống 5: Hệ thống mạng xã hội có tính năng upload video 1GB, nén nhiều độ phân giải (480p/1080p), quét nội dung xấu và gửi thông báo cho người theo dõi. Chọn tổ hợp mẫu nào?",
    a: [
      "<b>Valet Key:</b> App Server cấp pre-signed URL (hạn ngắn 10 phút, quyền ghi 1 file) để client upload thẳng 1GB lên S3/MinIO — không đi qua App Server.",
      "<b>Claim Check + Pub/Sub:</b> sau khi upload xong, Storage phát sự kiện nhẹ chỉ chứa đường dẫn file lên Broker; các dịch vụ Nén video, Quét nội dung, Thông báo có queue riêng xử lý song song bất đồng bộ.",
      "<b>Pipeline (Pipes & Filters):</b> bên trong dịch vụ xử lý video chia thành các filter stateless (kiểm định dạng → tách âm thanh → nén độ phân giải → tạo thumbnail).",
      "<b>Static Content Hosting + CDN:</b> phát video đã xử lý ra CDN gần người xem."
    ],
    f: "Quên kiểm tra file sau khi upload bằng Valet Key sẽ dẫn đến lỗ hổng gì? Kẻ xấu có thể tải mã độc, file giả đuôi hoặc file vượt quá dung lượng cho phép thẳng vào kho lưu trữ của hệ thống.",
    s: "Tổng hợp Bài 3, 6, 8, 9"
  },
  {
    id: "c6", topic: "case", kind: "Tình huống",
    q: "Tình huống 6: Một microservice bị chậm làm kéo chết toàn bộ các chức năng khác của cổng dịch vụ, và đội vận hành chỉ biết web sập khi sinh viên kêu trên Facebook. Bạn vá kiến trúc thế nào?",
    a: [
      "<b>Ngăn sập dây chuyền:</b> bọc <b>Circuit Breaker</b> + Fallback quanh lời gọi sang service hay chậm (để fail fast thay vì treo 30s) + áp dụng <b>Bulkhead</b> tách riêng connection pool/thread pool cho từng nhóm nghiệp vụ.",
      "<b>Chặn bão retry:</b> rà soát bỏ Retry chồng nhiều tầng, chỉ giữ Retry có exponential backoff + jitter ở 1 tầng hợp lý và dừng ngay khi Circuit Breaker mở.",
      "<b>Phát hiện sớm tự động:</b> triển khai <b>Health Endpoint Monitoring</b> tách rạch ròi `/health/live` (KHÔNG gọi DB) và `/health/ready` (kiểm tra DB/phụ thuộc) để Load Balancer tự loại máy 503 và bắn cảnh báo sớm trước người dùng."
    ],
    f: "Nếu có 50 instance chạy song song, cần cấu hình Health Check thế nào để chính công cụ giám sát không làm sập DB? Tách live không gọi DB, chỉ 1 hệ thống hỏi ready với tần suất hợp lý, đặt timeout ngắn và cache kết quả kiểm tra nền vài giây.",
    s: "Tổng hợp Bài 11"
  },
  {
    id: "c7", topic: "case", kind: "Tình huống",
    q: "Tình huống 7: Ứng dụng gọi xe/game toàn cầu có người dùng ở Việt Nam, Châu Âu và Mỹ phàn nàn ping rất cao (>250ms) và từng chết toàn cầu khi cụm máy chủ Mỹ mất điện. Giải pháp?",
    a: [
      "Áp dụng <b>Geode Pattern</b> (nhiều cụm Active-Active ở Singapore, Châu Âu, Mỹ): Edge Layer (Front Door / Route53) đưa người dùng tới cụm gần nhất → ping giảm xuống vài chục ms; cụm Mỹ sập thì cụm khác tự gánh.",
      "Ở tầng dữ liệu, kết hợp <b>Sharding theo khu vực địa lý</b> và <b>nhân bản đa vùng</b> (Cosmos DB / DynamoDB Global Tables).",
      "<b>Đánh đổi phải nói rõ với giảng viên:</b> chi phí hạ tầng tăng mạnh và đồng bộ dữ liệu ghi giữa các châu lục cực kỳ khó (phải chấp nhận Eventual Consistency hoặc xử lý xung đột ghi theo từng vùng)."
    ],
    f: "Nếu ứng dụng chỉ là trang tin tức ít cập nhật (99% đọc, 1% ghi từ tòa soạn tại Việt Nam) thì có cần Geode phức tạp không? Không cần — chỉ cần CDN (Static Content Hosting) + Read Replica gần người đọc là đủ nhanh và rẻ hơn rất nhiều.",
    s: "Tổng hợp Bài 7, 9, Đề cương"
  },
  {
    id: "c8", topic: "case", kind: "Hỏi xoáy",
    q: "Hỏi xoáy tổng hợp: Tại sao nói 'Không có mẫu thiết kế nào miễn phí'? Hãy chỉ ra cái giá phải trả của 5 mẫu phổ biến nhất.",
    a: [
      "<b>Cache / CQRS:</b> đổi tính nhất quán tức thì (chấp nhận dữ liệu cũ tạm thời / Eventual Consistency) và độ phức tạp xóa cache lấy tốc độ đọc.",
      "<b>Queue-Based Load Leveling / Pub/Sub:</b> đổi phản hồi đồng bộ tức thì lấy khả năng chịu đỉnh tải và decoupling; phát sinh bài toán nhận trùng (cần Idempotency) và sai thứ tự.",
      "<b>API Gateway / Gatekeeper / Sidecar / ACL / Ambassador:</b> đổi thêm 1 bước nhảy mạng (tăng độ trễ), tốn tài nguyên vận hành và rủi ro SPOF lấy bảo mật, trừu tượng hóa và tách biệt mối quan tâm.",
      "<b>Bulkhead / Active Redundancy / Geode:</b> đổi chi phí phần cứng/tài nguyên dư thừa lấy khả năng cô lập lỗi và tính sẵn sàng cao.",
      "<b>Event Sourcing / Sharding:</b> đổi độ phức tạp truy vấn (khó JOIN, khó xóa cứng, phình dữ liệu) lấy lịch sử tuyệt đối và khả năng mở rộng ngang."
    ],
    f: "Khi đi thi vấn đáp, câu chốt ăn điểm 9–10 sau khi trình bày một mẫu là gì? Nêu rõ: 'Em chọn mẫu X vì driver quan trọng nhất là Y, em chấp nhận đánh đổi Z, và nếu điều kiện W không tồn tại thì em sẽ KHÔNG dùng mẫu X mà chọn phương án đơn giản hơn.'",
    s: "Khung đánh giá vấn đáp KTPM"
  },
  {
    id: "c9", topic: "case", kind: "Hỏi xoáy",
    q: "Hỏi xoáy: Khi nào một bài toán nên dùng Monolith (Layered) thay vì chạy theo trào lưu Microservices?",
    a: [
      "Đội phát triển nhỏ (3–10 người), chưa có đội DevOps riêng vận hành Kubernetes, service mesh, tracing phân tán.",
      "Nghiệp vụ đòi hỏi giao dịch ACID chặt chẽ trên nhiều bảng (như đăng ký tín chỉ, kế toán đơn giản) — giữ 1 DB giúp tránh Saga và lỗi đồng bộ.",
      "Miền nghiệp vụ còn đang thay đổi nhanh chưa rõ ranh giới (Bounded Context) — tách Microservices quá sớm sẽ tạo ra 'Distributed Monolith' vừa chậm vừa khó sửa gấp bội.",
      "Tốt nhất: xây <b>Modular Monolith</b> sạch (Layered + Ports & Adapters), sau này cần scale riêng phần nào mới tách dần theo Service-Based hoặc Strangler Fig."
    ],
    f: "Modular Monolith khác Monolith rối ('Big Ball of Mud') ở điểm nào? Các mô-đun nghiệp vụ có ranh giới interface rõ ràng, không truy cập chéo bảng DB của nhau và không có phụ thuộc vòng (ADP).",
    s: "Tổng hợp Bài 1, 3, 5, Đề cương"
  },
  {
    id: "c10", topic: "case", kind: "Hỏi xoáy",
    q: "Kinh nghiệm trình bày và bảo vệ Bài tập lớn (hoặc thiết kế kiến trúc) khi giảng viên hỏi vấn đáp?",
    a: [
      "<b>Bước 1 — Bối cảnh & Drivers:</b> nêu ngắn gọn hệ thống làm gì và 2–3 thuộc tính chất lượng quan trọng nhất (có con số mục tiêu đo được: p95, throughput, tỷ lệ lỗi, nhất quán).",
      "<b>Bước 2 — Kiểu kiến trúc & Lý do chọn:</b> giải thích rõ vì sao chọn kiểu hiện tại (Layered / Service-Based / EDA) và vì sao KHÔNG chọn kiểu phức tạp hơn.",
      "<b>Bước 3 — Mẫu/Chiến thuật đã áp dụng & Bằng chứng:</b> gắn thẳng từng cải tiến vào tên chiến thuật/mẫu trong slide (Cache, Throttling, Bulkhead, Retry, Health Check, Idempotency) kèm số liệu đo trước–sau nếu có.",
      "<b>Bước 4 — Trung thực về hạn chế & Hướng cải tiến:</b> chủ động chỉ ra rủi ro còn tồn tại (SPOF, trạng thái lưu trong RAM, chưa tách `/live` và `/ready`) và cách khắc phục khi mở rộng."
    ],
    f: "Nếu giảng viên hỏi một chi tiết mình chưa cài đặt trong BTL (VD 'sao không dùng Circuit Breaker hay Kafka?'), cách trả lời thông minh nhất là gì? Giải thích dựa trên trade-off & phạm vi bài toán (VD hệ chưa gọi phụ thuộc ngoài hay cần phản hồi đồng bộ tức thì nên không dùng để tránh over-engineering, và nêu rõ khi nào quy mô lớn hơn sẽ bổ sung).",
    s: "Khung trả lời 4 bước thi vấn đáp"
  }
);
