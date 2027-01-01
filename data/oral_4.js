window.KTPM_DATA = window.KTPM_DATA || {};
window.KTPM_DATA.oralQuestions = window.KTPM_DATA.oralQuestions || [];

window.KTPM_DATA.oralQuestions.push(
  /* ==================== BỔ SUNG BÀI 4 (+4 → 10 câu) ==================== */
  {
    id: "a7", topic: "f04", kind: "Phân biệt",
    q: "So sánh vai trò của Circuit Breaker và Rate Limiting trong nhóm 5 mẫu Azure cơ bản (File 4).",
    a: [
      "<b>Rate Limiting:</b> kiểm soát lưu lượng đầu ra để KHÔNG vượt trần hạn mức cho phép của Upstream ngay từ lúc dịch vụ vẫn đang khỏe.",
      "<b>Circuit Breaker:</b> theo dõi phản hồi lỗi từ dịch vụ đích; khi dịch vụ đích thực sự bị sập kéo dài thì ngắt hoàn toàn không gọi nữa và chờ hồi phục."
    ],
    f: "Hai mẫu này có thể đặt nối tiếp nhau trên cùng 1 nhánh gọi dịch vụ ngoài không? Có — Rate Limiting giữ tốc độ gọi đúng quota, còn Circuit Breaker ngắt ngay nếu dịch vụ ngoài bất ngờ sập hẳn.",
    s: "4-Design patterns tr.4, 6"
  },
  {
    id: "a8", topic: "f04", kind: "Hỏi xoáy",
    q: "Trong sơ đồ Circuit Breaker (File 4), điều gì xảy ra nếu ta đặt `Failure threshold` quá thấp (VD = 1) hoặc đặt `Timeout timer` quá dài (VD = 10 phút)?",
    a: [
      "Đặt `Failure threshold = 1`: chỉ một lỗi mạng thoáng qua duy nhất cũng làm nhảy cầu dao sang `Open`, chặn oan toàn bộ người dùng đáng lẽ Retry 1 lần là qua.",
      "Đặt `Timeout timer = 10 phút`: dịch vụ đích có thể đã sống lại sau 15 giây nhưng ứng dụng vẫn trả lỗi/fallback suốt 10 phút làm giảm độ sẵn sàng không cần thiết."
    ],
    f: "Vậy chọn `Failure threshold` và `Timeout timer` theo nguyên tắc nào? Threshold dựa trên tỷ lệ lỗi trong cửa sổ gần nhất (VD ≥ 50% lỗi trên 20 request gần nhất); Timeout chọn xấp xỉ thời gian khởi động lại/hồi phục trung bình của service đích (VD 10–30 giây).",
    s: "4-Design patterns tr.4; Thiết kế cho độ tin cậy tr.7"
  },
  {
    id: "a9", topic: "f04", kind: "Phân biệt",
    q: "Trong 5 mẫu của File 4, mẫu nào thiên về 'Tách biệt / Chống phụ thuộc' (Decoupling) và mẫu nào thiên về 'Ổn định / Chịu tải' (Resilience & Scalability)?",
    a: [
      "<b>Tách biệt / Tối ưu giao tiếp:</b> Anti-Corruption Layer (tách mô hình cũ–mới) và Backend for Frontend (tách backend theo từng loại giao diện/đội ngũ).",
      "<b>Ổn định / Chịu tải:</b> Circuit Breaker (ngắt lỗi kéo dài), Queue-Based Load Leveling (làm phẳng đỉnh tải) và Rate Limiting (điều tiết lưu lượng)."
    ],
    f: "Mẫu nào trong 5 mẫu trên giúp giảm coupling ở cả mức mã nguồn lẫn mức tổ chức đội ngũ? Backend for Frontend (tách đội Mobile/Web khỏi nút thắt API Team) và ACL (tách đội hệ mới khỏi đội vận hành hệ cũ).",
    s: "4-Design patterns tr.2–6"
  },
  {
    id: "a10", topic: "f04", kind: "Tình huống",
    q: "Một công ty chỉ có duy nhất một ứng dụng Web cho nhân viên nội bộ (~200 người) và chưa tích hợp hệ thống cũ nào. Họ có cần áp dụng BFF hay ACL từ File 4 không?",
    a: [
      "<b>Không cần cả hai:</b> chỉ có 1 loại giao diện (Web) nên 1 API chung là đủ, không cần BFF; không có hệ thống cũ khác mô hình nên không cần ACL.",
      "Bài học vấn đáp: mỗi pattern chỉ giải quyết một vấn đề cụ thể — áp dụng khi chưa có vấn đề chỉ làm tăng độ trễ và chi phí bảo trì (vi phạm KISS/YAGNI)."
    ],
    f: "Trong 5 mẫu File 4, nếu hệ nội bộ đó có gọi API tra cứu hóa đơn của Tổng cục Thuế hay bị timeout thì mẫu nào lại đáng dùng? Circuit Breaker (kèm Retry ngắn nếu lỗi thoáng qua).",
    s: "4-Design patterns tr.2–4"
  },

  /* ==================== BỔ SUNG BÀI 6 (+3 → 12 câu) ==================== */
  {
    id: "b10", topic: "f06", kind: "Tình huống",
    q: "Trong hệ thống Pub/Sub, vì sao một sự kiện 'Đổi tên sinh viên' đến sau sự kiện 'Đăng ký môn' bị đảo thứ tự có thể gây lỗi, và nguyên tắc thiết kế sự kiện chống sai thứ tự là gì?",
    a: [
      "Trên hệ phân tán nhiều kết nối/worker, broker không đảm bảo tuyệt đối thứ tự đến giữa các nhánh (hoặc sau khi retry 1 tin lỗi).",
      "Cách xử lý theo slide: <b>không dựa vào thứ tự đến</b>; thiết kế mỗi sự kiện <b>tự đủ thông tin</b> cần thiết (Event-Carried State Transfer) hoặc gắn `version` / `timestamp` để consumer bỏ qua sự kiện cũ hơn trạng thái hiện tại."
    ],
    f: "Khi bắt buộc phải đảm bảo thứ tự nghiêm ngặt cho cùng một đối tượng (VD mọi giao dịch của cùng 1 tài khoản `accId`), Kafka giải quyết thế nào? Đặt `accId` làm partition key để mọi sự kiện của cùng tài khoản đi vào đúng 1 partition (FIFO trong phạm vi 1 partition).",
    s: "Bonus Pub/Sub tr.7"
  },
  {
    id: "b11", topic: "f06", kind: "Phân biệt",
    q: "Trong RabbitMQ, khác biệt giữa `fanout exchange`, `direct/topic exchange` (có routing key / wildcard) là gì?",
    a: [
      "<b>Fanout exchange:</b> chép MỌI message tới TẤT CẢ các queue đang bind vào nó, bỏ qua routing key (dùng trong bài tập Đăng ký môn vì cả 3 bên đều cần mọi tin).",
      "<b>Direct / Topic exchange:</b> lọc có chọn lọc theo `routing key` hoặc mẫu wildcard (VD `order.*`, `payment.#`) để subscriber chỉ nhận đúng loại sự kiện mình quan tâm."
    ],
    f: "Nếu sau này dịch vụ 'Cảnh báo học vụ' chỉ muốn nhận sự kiện của sinh viên đăng ký vượt 24 tín chỉ chứ không cần mọi tin đăng ký, nên lọc bằng cách nào? Dùng Topic Exchange kèm routing key (như `reg.overload`) hoặc Azure Service Bus subscription rule.",
    s: "Bonus Pub/Sub tr.6, 8"
  },
  {
    id: "b12", topic: "f06", kind: "Hỏi xoáy",
    q: "Nếu dịch vụ Đăng ký lưu vào Database thành công nhưng ngay tích tắc sau bị sập nguồn TRƯỚC KHI kịp gửi sự kiện lên RabbitMQ thì bị lỗi gì? Cách xử lý?",
    a: [
      "Gây mất sự kiện (Dual-Write problem): sinh viên đã đăng ký trong DB nhưng Email, Học phí, TKB không bao giờ nhận được thông báo!",
      "Cách xử lý chuẩn (<b>Transactional Outbox Pattern</b>): trong CÙNG một giao dịch DB, vừa ghi bảng Đăng ký vừa ghi 1 dòng sự kiện vào bảng `outbox`; sau đó một tiến trình nền đọc bảng `outbox` đẩy dần lên RabbitMQ (đảm bảo ít nhất một lần)."
    ],
    f: "Vì Outbox gửi theo cơ chế ít nhất một lần (at-least-once), yêu cầu bắt buộc ở phía các Subscriber là gì? Subscriber bắt buộc phải Idempotent để chống xử lý trùng!",
    s: "Bonus Pub/Sub tr.7"
  },

  /* ==================== BỔ SUNG BÀI 7 (+4 → 12 câu) ==================== */
  {
    id: "m9", topic: "f07", kind: "Phân biệt",
    q: "So sánh: Khi nào dùng CQRS mà KHÔNG dùng Event Sourcing, và khi nào dùng cả hai cùng lúc?",
    a: [
      "<b>Chỉ dùng CQRS (không Event Sourcing):</b> khi bài toán chỉ cần tối ưu tải đọc nặng (nhiều JOIN, báo cáo phức tạp) nhưng KHÔNG cần lưu toàn bộ lịch sử bất biến hay tua lại trạng thái quá khứ (VD trang thương mại điện tử xem danh mục sản phẩm).",
      "<b>Kết hợp CQRS + Event Sourcing:</b> khi vừa cần nhật ký lịch sử tuyệt đối không lệch trạng thái (tài chính, ví điện tử, kiểm toán), vừa cần màn hình đọc nhanh mà không phải replay chuỗi sự kiện mỗi lần query."
    ],
    f: "Dùng Event Sourcing mà KHÔNG dùng CQRS (không có Query DB riêng) thì gặp khó khăn gì? Mỗi lần muốn lọc tìm kiếm (VD 'tìm mọi tài khoản số dư > 10 triệu') phải đọc và tính lại toàn bộ chuỗi sự kiện của tất cả tài khoản — cực kỳ chậm!",
    s: "DB - Design pattern tr.3–14"
  },
  {
    id: "m10", topic: "f07", kind: "Hỏi xoáy",
    q: "Trong Event Sourcing, tại sao slide nói 'Ghi theo batch ⇒ giảm tải/tranh chấp trên write db'?",
    a: [
      "Cập nhật truyền thống (`UPDATE balance = ... WHERE id = ?`) phải tìm dòng cũ, khóa dòng (row lock) và ghi đè tại chỗ nên dễ tranh chấp khóa cao.",
      "Event Sourcing chỉ chèn mới nối tiếp vào cuối nhật ký (<b>append-only `INSERT`</b>), không sửa dòng cũ, nên ghi cực nhanh theo lô (batch) và giảm mạnh tranh chấp khóa ghi."
    ],
    f: "Vậy trong Event Sourcing làm sao ngăn hai giao dịch rút tiền đồng thời làm số dư bị âm nếu không khóa dòng? Dùng Optimistic Concurrency Control trên phiên bản (version) của chuỗi sự kiện: mỗi event gắn `expected_version`, nếu 2 lệnh cùng ghi version `v5` thì DB từ chối 1 lệnh bằng ràng buộc `UNIQUE(stream_id, version)`.",
    s: "DB - Design pattern tr.14"
  },
  {
    id: "m11", topic: "f07", kind: "Tình huống",
    q: "Hệ thống lưu 50 triệu bản ghi khách hàng trên cơ sở dữ liệu NoSQL (Key-Value) chỉ cho tra cứu nhanh theo `CustomerID`, nhưng đội CSKH cần tra theo `Số điện thoại` và `Thành phố`. Giải pháp?",
    a: [
      "Áp dụng mẫu <b>Index Table</b>: giữ bảng gốc (`Fact Table`) đánh khóa theo `CustomerID`, tạo thêm 2 bảng phụ: `Index_By_Phone (Phone → CustomerID)` và `Index_By_Town (Town → [CustomerIDs])`.",
      "Nếu số điện thoại cần hiển thị ngay tên + hạng khách mà không cần 2 bước gọi, có thể lưu kèm vài trường hay dùng (denormalize một phần) nhưng phải chấp nhận đồng bộ khi sửa."
    ],
    f: "Nếu một khách hàng đổi số điện thoại mà cập nhật Fact Table xong rồi lỗi mạng trước khi cập nhật `Index_By_Phone` thì sao? Gây lệch chỉ mục (stale index) → cần cập nhật đồng bộ trong transaction hoặc qua hàng đợi/sự kiện có cơ chế đối soát sửa lệch.",
    s: "DB - Design pattern tr.15–17"
  },
  {
    id: "m12", topic: "f07", kind: "Tình huống",
    q: "Một ứng dụng đa quốc gia đặt Shard 1 ở Mỹ, Shard 2 ở Châu Âu và Shard 3 ở Singapore. Sếp muốn có báo cáo tổng doanh thu toàn cầu theo từng sản phẩm bằng câu lệnh `JOIN` trực tiếp. Bạn giải thích vấn đề thế nào?",
    a: [
      "Sau khi Sharding, dữ liệu nằm rải rác trên nhiều máy chủ độc lập ở các châu lục khác nhau → thực hiện `JOIN` và tổng hợp trực tiếp xuyên shard cực kỳ chậm, tốn băng thông và ảnh hưởng tải giao dịch trực tiếp.",
      "Giải pháp: tách luồng báo cáo sang <b>ETL / Data Warehouse</b> hoặc dựng <b>Read Model (CQRS)</b> tổng hợp bất đồng bộ từ sự kiện của cả 3 shard."
    ],
    f: "Đặt Shard gần người dùng theo khu vực địa lý ngoài tăng tốc còn đáp ứng yêu cầu phi chức năng nào? Tuân thủ quy định pháp lý về chủ quyền dữ liệu (Data Residency — VD dữ liệu công dân Châu Âu phải lưu tại Châu Âu theo GDPR).",
    s: "DB - Design pattern tr.18–20"
  },

  /* ==================== BỔ SUNG BÀI 8 (+4 → 12 câu) ==================== */
  {
    id: "x9", topic: "f08", kind: "Tình huống",
    q: "Trên trang sản phẩm, Gateway Aggregation gọi song song 3 service: Sản phẩm (20ms), Tồn kho (30ms), Đánh giá (đang bị treo 15 giây). Nếu không thiết kế cẩn thận thì chuyện gì xảy ra?",
    a: [
      "Nếu Gateway chờ đủ cả 3 service mới trả về thì toàn bộ trang sản phẩm bị treo theo 15 giây chỉ vì service Đánh giá là thông tin phụ!",
      "Cách làm đúng: đặt <b>timeout ngắn</b> cho từng nhánh (VD 300–500ms), kết hợp <b>Circuit Breaker</b> và trả <b>kết quả một phần (partial response)</b>: hiển thị ngay thông tin Sản phẩm + Tồn kho, còn mục Đánh giá hiện fallback 'Tạm chưa tải được'."
    ],
    f: "Khi 1 request từ client bung ra 3 lượt gọi nội bộ song song, tổng thời gian phản hồi của Gateway xấp xỉ bao nhiêu (nếu cả 3 khỏe)? Xấp xỉ thời gian của service CHẬM NHẤT trong 3 service cộng chút overhead ghép JSON (chứ không phải tổng cộng cả 3 như gọi tuần tự).",
    s: "Thiết kế cho bảo mật tr.13"
  },
  {
    id: "x10", topic: "f08", kind: "Phân biệt",
    q: "So sánh vai trò bảo mật của TLS Termination tại API Gateway (Offloading) với mTLS tại Sidecar.",
    a: [
      "<b>TLS Termination tại Gateway (Offloading):</b> kết thúc mã hóa HTTPS giữa trình duyệt/mobile bên ngoài Internet với Gateway; giúp quản lý chứng chỉ SSL công khai tập trung 1 chỗ.",
      "<b>mTLS tại Sidecar:</b> mã hóa và <b>xác thực hai chiều (mutual TLS)</b> giữa các microservice bên trong vùng nội bộ (cả bên gọi lẫn bên nhận đều chứng minh danh tính bằng chứng chỉ nội bộ) mà code nghiệp vụ không phải tự viết."
    ],
    f: "Chữ 'm' trong mTLS nghĩa là gì và khác HTTPS thông thường thế nào? 'Mutual' (hai chiều): HTTPS thường chỉ trình duyệt xác minh chứng chỉ của server; mTLS bắt buộc CẢ hai service đều xuất trình chứng chỉ xác minh lẫn nhau.",
    s: "Thiết kế cho bảo mật tr.9, 14"
  },
  {
    id: "x11", topic: "f08", kind: "Hỏi xoáy",
    q: "Khi triển khai Canary Release bằng Gateway Routing (90% `/orders` sang v1, 10% sang v2), cần lưu ý gì để không gây lỗi cho người dùng?",
    a: [
      "Giữ luật định tuyến đơn giản, theo dõi sát tỷ lệ lỗi/độ trễ trên nhánh 10% v2 để có thể kéo về 0% ngay nếu lỗi.",
      "Đảm bảo tương thích ngược dữ liệu (schema DB/API) giữa v1 và v2 trong lúc cả hai cùng chạy song song; nếu luồng có nhiều bước nên định tuyến nhất quán theo `userId`/header để 1 người không nhảy qua lại giữa v1 và v2."
    ],
    f: "Nếu 10% sang v2 gặp lỗi nghiêm trọng, việc quay về 100% v1 trên Gateway Routing mất bao lâu? Gần như tức thì — chỉ cần đổi trọng số định tuyến trên Gateway từ 10% về 0% mà không phải build hay deploy lại.",
    s: "Thiết kế cho bảo mật tr.12; 2-Quality Attributes tr.18–19"
  },
  {
    id: "x12", topic: "f08", kind: "Tình huống",
    q: "Tại sao trong bài thực hành WAF (`docker-compose.yml`), nếu mở thẳng cổng `3000` của `web` ra Internet song song với cổng `8080` của `waf` thì mô hình Gatekeeper bị vô hiệu hóa hoàn toàn?",
    a: [
      "Vì kẻ tấn công sẽ bỏ qua cổng `8080` (WAF) và tấn công thẳng vào cổng `3000` (`' OR 1=1--`) để vào quyền admin!",
      "Trong triển khai thật của Gatekeeper, Trusted Host (`web`) phải nằm hoàn toàn trong mạng nội bộ riêng (không mở cổng trực tiếp ra Internet) — mọi lưu lượng bên ngoài BẮT BUỘC chỉ có duy nhất 1 đường đi qua Gatekeeper."
    ],
    f: "Trong `docker-compose.yml` thực hành, ta sửa dòng nào để khóa cổng 3000 không cho bên ngoài truy cập trực tiếp mà WAF vẫn gọi được `http://web:3000`? Xóa mục `ports: [\"3000:3000\"]` khỏi service `web` — container `waf` vẫn gọi được `web:3000` qua mạng Docker nội bộ.",
    s: "Thiết kế cho bảo mật tr.5, 17–18"
  },

  /* ==================== BỔ SUNG BÀI 9 (+4 → 12 câu) ==================== */
  {
    id: "p9", topic: "f09", kind: "Tình huống",
    q: "So sánh 2 cách bảo vệ server khi đỉnh tải vượt ngưỡng: Throttling trả 429 ngay vs Queue-Based Load Leveling xếp vào hàng đợi. Khi nào chọn cách nào?",
    a: [
      "<b>Queue-Based Load Leveling:</b> chọn khi KHÔNG muốn mất yêu cầu của khách (VD đơn đặt hàng, gửi email, xử lý đơn) và chấp nhận phản hồi bất đồng bộ (chờ vài phút mới xong).",
      "<b>Throttling (429/503 hoặc giảm tính năng):</b> chọn khi tác vụ cần phản hồi đồng bộ tức thì (tìm kiếm, đăng nhập, xem sản phẩm), hoặc làm lớp bảo vệ ngoài cùng khi ngay cả hàng đợi cũng đã sắp đầy."
    ],
    f: "Khi Throttling trả về mã 429, tại sao header `Retry-After` lại rất quan trọng? Cho client biết chính xác cần chờ bao nhiêu giây trước khi thử lại, tránh việc client retry dồn dập ngay lập tức làm tệ thêm tình trạng quá tải.",
    s: "Thiết kế cho hiệu năng tr.7, 12"
  },
  {
    id: "p10", topic: "f09", kind: "Hỏi xoáy",
    q: "Giả sử hàng đợi trong Queue-Based Load Leveling đã tích đầy 3 triệu đơn hàng nhưng tải 50.000 đơn/giây vẫn tiếp tục đổ vào không giảm. Nếu không đặt giới hạn hàng đợi thì điều gì xảy ra?",
    a: [
      "Broker hàng đợi sẽ cạn bộ nhớ/ổ đĩa rồi crash theo, làm mất đơn và sập luôn cả tầng nhận request!",
      "Cách xử lý đúng: đặt giới hạn tối đa cho hàng đợi (bounded queue); khi hàng đợi đầy, cửa vào lập tức chuyển sang <b>Throttling</b> (từ chối bớt bằng 429/503 hoặc mở phòng chờ hạn chế lượt vào)."
    ],
    f: "Cũng phải lưu ý thời gian sống của tin trong hàng đợi (TTL): nếu đơn săn flash sale nằm chờ trong hàng đợi quá 30 phút khách đã bỏ đi, có nên xử lý nữa không? Nên đặt TTL hợp lý hoặc cho phép hủy để tránh lãng phí tài nguyên xử lý yêu cầu đã hết hạn.",
    s: "Thiết kế cho hiệu năng tr.12"
  },
  {
    id: "p11", topic: "f09", kind: "Tình huống",
    q: "Trong một hệ thống dùng Geode Pattern có 3 cụm (Singapore, Châu Âu, Mỹ), chuyện gì xảy ra nếu 2 người dùng ở Singapore và Mỹ cùng đặt chiếc vé cuối cùng của một sự kiện vào cùng một mili-giây?",
    a: [
      "Đây chính là bài toán 'Đồng bộ dữ liệu giữa các vùng rất khó' mà slide cảnh báo! Vì độ trễ ánh sáng giữa Singapore và Mỹ khoảng 150–200ms, dữ liệu đồng bộ đa vùng thường là Eventual Consistency nên cả 2 cụm cùng thấy còn 1 vé.",
      "Cách xử lý: với tài nguyên khan hiếm cần nhất quán mạnh (chỗ ngồi cuối, số dư tài khoản), hoặc định tuyến lệnh ghi cho đúng đối tượng đó về 1 vùng chủ (home region), hoặc dùng cơ chế giải quyết xung đột/hoàn tiền bất đồng bộ sau khi đồng bộ phát hiện trùng."
    ],
    f: "Vậy Geode Pattern hợp nhất cho những loại dữ liệu/ứng dụng nào? Dữ liệu cục bộ theo người dùng/khu vực (hồ sơ cá nhân, tiến độ game, giỏ hàng, lịch sử xem) hoặc đọc nhiều trên toàn cầu.",
    s: "Thiết kế cho hiệu năng tr.16–17"
  },
  {
    id: "p12", topic: "f09", kind: "Thực hành",
    q: "Khi cấu hình giới hạn tốc độ trên Nginx (`limit_req_zone $binary_remote_addr ... rate=5r/s`), nếu nhiều sinh viên trong cùng ký túc xá dùng chung 1 địa chỉ IP công khai (NAT) thì gặp vấn đề gì?",
    a: [
      "Vì khóa đếm là `$binary_remote_addr` (địa chỉ IP), toàn bộ hàng trăm sinh viên sau cùng 1 router NAT sẽ chia chung hạn mức 5 request/giây → bị chặn 429 oan hàng loạt dù mỗi người chỉ bấm 1 lần!",
      "Cách khắc phục: với các API đã đăng nhập, giới hạn theo `userId` (lấy từ JWT) kết hợp giới hạn theo IP ở ngưỡng rộng hơn để vừa chống DDoS vừa không chặn nhầm người dùng chung NAT."
    ],
    f: "Và nếu chạy 4 máy Nginx song song sau Load Balancer thì bộ đếm `zone=api:10m` trong RAM từng máy Nginx có chia sẻ nhau không? Không — mỗi máy đếm riêng nên hạn mức thực tế lỏng gấp 4 lần; muốn chính xác toàn cụm phải dùng kho đếm chung như Redis.",
    s: "Thiết kế cho hiệu năng tr.19"
  },

  /* ==================== BỔ SUNG BÀI 10 (+5 → 11 câu) ==================== */
  {
    id: "n7", topic: "f10", kind: "Phân biệt",
    q: "Phân biệt cả 4 cặp dễ nhầm trong bài Tích hợp: (1) BFF vs Gateway Aggregation, (2) ACL vs API Gateway, (3) Ambassador vs Sidecar, (4) Ambassador vs ACL.",
    a: [
      "<b>1. BFF vs Gateway Aggregation:</b> Aggregation chỉ gộp nhiều lời gọi backend thành một; BFF tách hẳn các backend riêng theo từng loại client (Mobile, Web, TV).",
      "<b>2. ACL vs API Gateway:</b> Gateway lo cửa vào (xác thực, định tuyến, rate limit); ACL dịch mô hình và ngữ nghĩa giữa hai hệ thống.",
      "<b>3. Ambassador vs Sidecar:</b> Sidecar trả lời 'chạy ở đâu' (container/process kèm từng instance app cho mọi việc phụ); Ambassador trả lời 'làm việc gì' (proxy lo kết nối đi ra, có thể chạy dạng sidecar hoặc daemon dùng chung).",
      "<b>4. Ambassador vs ACL:</b> Ambassador 'để gọi' (API key, mTLS, retry khi dữ liệu đã hiểu nhau); ACL 'để hiểu' (dịch tên trường, kiểu, mã trạng thái)."
    ],
    f: "Một hệ thống có thể vừa dùng Ambassador vừa dùng ACL cùng lúc không? Hoàn toàn có — VD hệ mới dùng ACL để dịch cấu trúc dữ liệu sang định dạng hệ cũ, rồi đẩy qua Ambassador để gánh mTLS, gắn API key và retry qua đường mạng chập chờn.",
    s: "Thiết kế cho tích hợp tr.13, 15–16"
  },
  {
    id: "n8", topic: "f10", kind: "Tình huống",
    q: "Một ứng dụng Desktop cũ viết bằng .NET Framework cổ không hỗ trợ chuẩn TLS 1.3 mà cổng thanh toán mới bắt buộc dùng TLS 1.3 và gắn API key động. Đội không còn mã nguồn để biên dịch lại app cũ. Giải quyết sao?",
    a: [
      "Áp dụng mẫu <b>Ambassador</b>: cài một proxy cục bộ (Envoy/Nginx/Dapr) ngay trên cùng máy chủ với app cũ.",
      "App cũ chỉ cần gọi HTTP/TLS cũ qua `localhost` tới Ambassador; Ambassador nâng cấp kết nối lên TLS 1.3, tự động gắn API key, ghi log, đo độ trễ và retry (nếu idempotent) khi gọi ra cổng thanh toán."
    ],
    f: "Tại sao trong tình huống này Ambassador lại tốt hơn là mở thẳng firewall rồi sửa hạ tầng cổng thanh toán? Vì cổng thanh toán của đối tác ngoài không bao giờ hạ cấp bảo mật xuống TLS cũ; Ambassador cho phép nâng cấp kết nối tức thì mà không đụng 1 dòng code app cũ.",
    s: "Thiết kế cho tích hợp tr.12, 14"
  },
  {
    id: "n9", topic: "f10", kind: "Hỏi xoáy",
    q: "Khi nào Ambassador chạy dạng Sidecar (1-1 với từng app instance) và khi nào chạy dạng Daemon dùng chung cho nhiều process trên cùng host?",
    a: [
      "<b>Dạng Sidecar (1-1):</b> lý tưởng trên Kubernetes/container — mỗi pod có ambassador riêng, tạo và xóa cùng app, cô lập lỗi và cấu hình riêng từng service.",
      "<b>Dạng Daemon dùng chung trên host:</b> phù hợp máy ảo/máy vật lý truyền thống chạy nhiều tiến trình app cũ cùng chia sẻ một chính sách gọi ra ngoài → tiết kiệm RAM và quản lý cấu hình tập trung một điểm trên máy."
    ],
    f: "Nhược điểm của chạy Daemon dùng chung trên host so với Sidecar riêng từng app là gì? Nếu daemon bị lỗi hoặc quá tải thì toàn bộ các tiến trình app trên máy đó mất kết nối ra ngoài cùng lúc (giảm tính cô lập).",
    s: "Thiết kế cho tích hợp tr.13"
  },
  {
    id: "n10", topic: "f10", kind: "Hỏi xoáy",
    q: "Một công ty có App iOS, App Android và Web Portal. Họ nên làm 3 BFF (iOS BFF, Android BFF, Web BFF) hay 2 BFF (Mobile BFF, Web BFF)?",
    a: [
      "Nếu App iOS và Android có trải nghiệm, dữ liệu và luồng màn hình gần như giống hệt nhau (chỉ khác nền tảng UI) thì chỉ nên làm <b>2 BFF (Mobile BFF + Web BFF)</b> để tránh nhân đôi code trùng lặp vô ích.",
      "Chỉ tách riêng iOS BFF và Android BFF khi hai ứng dụng có giao diện/nghiệp vụ khác biệt lớn hoặc hai đội phát hành theo chu kỳ hoàn toàn tách rời."
    ],
    f: "Và nếu 2 BFF (Mobile + Web) cần cùng một quy trình kiểm tra JWT và chặn 10 req/s thì có viết trong cả 2 BFF không? Không — đặt tập trung ở API Gateway phía trước hai BFF.",
    s: "Thiết kế cho tích hợp tr.6, 9"
  },
  {
    id: "n11", topic: "f10", kind: "Tình huống",
    q: "Đội phát triển đang di chuyển dần module Quản lý Sinh viên từ hệ thống cũ sang hệ mới. Khi hệ cũ vẫn còn một số màn hình ghi dữ liệu trực tiếp vào DB cũ, ACL đóng vai trò gì?",
    a: [
      "ACL đứng làm ranh giới dịch hai chiều: dịch dữ liệu đọc từ hệ cũ sang mô hình sạch của hệ mới, và nếu cần ghi đồng bộ ngược sang hệ cũ thì ACL cũng dịch từ mô hình mới sang đúng định dạng cũ.",
      "Nhờ đó toàn bộ mã nguồn nghiệp vụ của hệ mới sạch 100% từ ngày đầu; khi toàn bộ tính năng cũ đã được chuyển xong, chỉ cần tắt hệ cũ và gỡ bỏ lớp ACL."
    ],
    f: "Nếu sau 2 năm chuyển đổi xong hết nhưng không ai dọn dẹp mà vẫn giữ ACL chạy vĩnh viễn thì có vấn đề gì? Tốn độ trễ mạng, tốn tài nguyên vận hành một dịch vụ thừa không còn tác dụng.",
    s: "Thiết kế cho tích hợp tr.10–11"
  },

  /* ==================== BỔ SUNG BÀI 11 (+4 → 11 câu) ==================== */
  {
    id: "r8", topic: "f11", kind: "Tình huống",
    q: "Khi Circuit Breaker ở trạng thái `Open`, ta có thể thiết kế những phương án dự phòng (Fallback) thực tế nào để người dùng không thấy màn hình lỗi trắng?",
    a: [
      "<b>1. Trả dữ liệu cache gần nhất:</b> VD service Gợi ý sản phẩm sập thì hiện danh sách sản phẩm phổ biến đã lưu sẵn trong cache.",
      "<b>2. Giảm tính năng mượt (Graceful Degradation):</b> trang sản phẩm vẫn cho xem giá và bấm Mua ngay, riêng mục Đánh giá hiện 'Tạm chưa tải được'.",
      "<b>3. Trả giá trị mặc định an toàn hoặc thông báo thân thiện:</b> cho biết chức năng đang bảo trì tạm thời thay vì ném lỗi HTTP 500 kỹ thuật."
    ],
    f: "Có những thao tác nào KHÔNG thể dùng dữ liệu cũ làm fallback mà buộc phải báo lỗi thẳng? Các thao tác tài chính nhạy cảm như trừ tiền thanh toán, kiểm tra số dư rút tiền hoặc cấp chỗ đăng ký cuối cùng — tuyệt đối không được đoán bằng dữ liệu cũ.",
    s: "Thiết kế cho độ tin cậy tr.8"
  },
  {
    id: "r9", topic: "f11", kind: "Hỏi xoáy",
    q: "Nếu đặt Bulkhead quá thô (gộp chung tất cả vào 1 khoang lớn) và đặt Bulkhead quá vụn (mỗi API nhỏ một khoang 1–2 kết nối) thì đều gặp vấn đề gì?",
    a: [
      "<b>Quá thô:</b> mất tác dụng vách ngăn — một tính năng phụ chậm sẽ hút cạn pool làm chết toàn bộ tính năng quan trọng.",
      "<b>Quá vụn:</b> lãng phí cực lớn tài nguyên bị khóa chết ở các khoang vắng, đồng thời một khoang 1–2 kết nối dễ bị từ chối lỗi giả ngay cả khi tổng tải máy chủ chỉ mới 20%.",
      "<b>Nguyên tắc đúng trên slide:</b> chia khoang <b>theo nhóm nghiệp vụ</b> (VD Học phí vs Lịch học; hoặc nhóm Đăng nhập / Ghi / Đọc), không quá vụn."
    ],
    f: "Ngoài connection pool trong code ứng dụng (Resilience4j/Polly), Bulkhead ở tầng hạ tầng được cài đặt bằng cách nào? Giới hạn tài nguyên CPU/RAM riêng cho từng container/pod trên Kubernetes (resource limits) hoặc tách cụm máy chủ/hàng đợi riêng.",
    s: "Thiết kế cho độ tin cậy tr.10"
  },
  {
    id: "r10", topic: "f11", kind: "Tình huống",
    q: "Một kỹ sư mở công khai endpoint `/actuator/health` ra Internet và cấu hình hiển thị đầy đủ phiên bản PostgreSQL, địa chỉ IP DB nội bộ và dung lượng ổ đĩa. Rủi ro gì xảy ra?",
    a: [
      "<b>1. Lộ thông tin hạ tầng (Information Disclosure):</b> kẻ tấn công biết chính xác loại/phiên bản DB, cấu trúc dịch vụ nội bộ để tìm lỗ hổng CVE khai thác.",
      "<b>2. Nguy cơ tấn công DoS khuếch đại:</b> nếu `/health` có gọi DB mà mở công khai, kẻ xấu chỉ cần bắn vài nghìn request/giây vào `/health` để tự đánh sập DB!",
      "<b>Khắc phục:</b> chỉ mở `/health` trên cổng/mạng nội bộ hoặc yêu cầu xác thực cho công cụ giám sát; nếu bắt buộc mở cho bên ngoài chỉ trả mã 200/503 đơn giản không kèm chi tiết nội bộ."
    ],
    f: "Trong 4 bước của Health Endpoint Monitoring, bản thân endpoint `/health` có tự ngăn request người dùng đi vào máy hỏng không? Không — slide nhấn mạnh: endpoint CHỈ báo tình trạng (200/503); việc ngừng gửi request là do Load Balancer hoặc Kubernetes làm.",
    s: "Thiết kế cho độ tin cậy tr.12–13"
  },
  {
    id: "r11", topic: "f11", kind: "Phân biệt",
    q: "So sánh cài đặt Circuit Breaker trong mã nguồn thư viện (Resilience4j, Polly) với cài đặt ở Service Mesh (Istio / Sidecar).",
    a: [
      "<b>Trong mã nguồn (Resilience4j / Polly):</b> kiểm soát chi tiết ở mức nghiệp vụ — dễ định nghĩa chính xác `ignoreExceptions` (bỏ qua lỗi nghiệp vụ), trả Fallback phong phú ngay trong code app, nhưng mỗi ngôn ngữ phải cài thư viện riêng.",
      "<b>Ở Service Mesh (Istio / Sidecar):</b> cấu hình tập trung ở tầng hạ tầng không cần sửa code, áp dụng đồng loạt cho mọi ngôn ngữ lập trình, nhưng chỉ nhìn thấy mã HTTP/TCP (khó làm Fallback nghiệp vụ phức tạp)."
    ],
    f: "Trong thực tế, nhiều hệ thống kết hợp cả hai cách như thế nào? Để Service Mesh xử lý giới hạn kết nối/outlier detection cơ bản ở tầng mạng, còn các luồng nghiệp vụ quan trọng cần Fallback thông minh vẫn dùng Resilience4j/Polly trong app.",
    s: "Thiết kế cho độ tin cậy tr.8"
  }
);
