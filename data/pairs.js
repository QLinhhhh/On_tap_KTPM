window.KTPM_DATA = window.KTPM_DATA || {};

window.KTPM_DATA.pairs = [
  {
    pair: "Retry vs Circuit Breaker",
    files: "Bài 11",
    leftLabel: "Retry",
    leftDesc: "Tin lỗi chỉ là thoáng qua nên tự động gọi lại (backoff, chỉ dùng khi idempotent).",
    rightLabel: "Circuit Breaker",
    rightDesc: "Thấy lỗi kéo dài nên ngắt mạch, trả lỗi/fallback ngay để không chờ timeout vô ích."
  },
  {
    pair: "Circuit Breaker vs Bulkhead",
    files: "Bài 11",
    leftLabel: "Circuit Breaker",
    leftDesc: "Ngừng gọi sang service đích đang hỏng để bảo vệ luồng gọi và cho service kia hồi phục.",
    rightLabel: "Bulkhead",
    rightDesc: "Chia tài nguyên nội bộ (pool, CPU/RAM, hàng đợi) thành từng khoang riêng để lỗi không lan."
  },
  {
    pair: "Health Endpoint vs Circuit Breaker",
    files: "Bài 11",
    leftLabel: "Health Endpoint Monitoring",
    leftDesc: "Công cụ bên ngoài (LB, Kubernetes) chủ động hỏi định kỳ để phát hiện và loại máy hỏng.",
    rightLabel: "Circuit Breaker",
    rightDesc: "Nằm ngay trên luồng gọi thật giữa các service, tự đếm lỗi và ngắt mạch tức thời."
  },
  {
    pair: "Bulkhead vs Throttling",
    files: "Bài 9 & 11",
    leftLabel: "Throttling",
    leftDesc: "Hạn chế/chặn request từ BÊN NGOÀI đi vào hệ thống khi server sắp quá tải.",
    rightLabel: "Bulkhead",
    rightDesc: "Chia tài nguyên BÊN TRONG hệ thống thành các khoang cô lập theo nghiệp vụ."
  },
  {
    pair: "Throttling vs Rate Limiting",
    files: "Bài 9",
    leftLabel: "Throttling (Bên nhận / Server)",
    leftDesc: "Server tự vệ khi quá tải bằng cách từ chối (429/503), giảm tính năng hoặc hoãn.",
    rightLabel: "Rate Limiting (Bên gửi / Client)",
    rightDesc: "Bên gửi tự xếp hàng, điều tốc gửi đều từng ít để không vượt hạn mức dịch vụ đích."
  },
  {
    pair: "Queue-Based Load Leveling vs Priority Queue",
    files: "Bài 9",
    leftLabel: "Queue-Based Load Leveling",
    leftDesc: "Dùng một hàng đợi đệm ở giữa để hứng đỉnh tải đột biến và xả đều tay cho service.",
    rightLabel: "Priority Queue",
    rightDesc: "Chia nhiều mức ưu tiên (kèm worker riêng) để việc gấp (OTP, thanh toán) đi trước việc thường."
  },
  {
    pair: "Gatekeeper vs Sidecar",
    files: "Bài 8",
    leftLabel: "Gatekeeper (Bảo vệ cổng)",
    leftDesc: "Đứng ở vùng công khai, cả hệ thống dùng chung để lọc request từ ngoài Internet vào. Không giữ khóa, không chạm DB.",
    rightLabel: "Sidecar (Thư ký từng phòng)",
    rightDesc: "Tiến trình chạy kèm từng service bên trong để mã hóa mTLS, xác thực lời gọi nội bộ và ghi log."
  },
  {
    pair: "Gateway Routing vs Aggregation vs Offloading",
    files: "Bài 8",
    leftLabel: "Routing & Aggregation",
    leftDesc: "Routing = chỉ đường (1 req → 1 trong n service). Aggregation = gom lại (1 req → gọi song song n service).",
    rightLabel: "Offloading",
    rightDesc: "Làm hộ (n service → 1 gateway lo TLS, xác thực JWT, rate limit, WAF, cache, log)."
  },
  {
    pair: "BFF vs Gateway Aggregation",
    files: "Bài 10",
    leftLabel: "Gateway Aggregation",
    leftDesc: "Gộp nhiều lời gọi backend thành một request dùng chung.",
    rightLabel: "Backends for Frontends (BFF)",
    rightDesc: "Tách hẳn các backend riêng theo từng loại client (Mobile BFF, Web BFF) để tối ưu payload và đội ngũ."
  },
  {
    pair: "Anti-Corruption Layer vs API Gateway",
    files: "Bài 10",
    leftLabel: "API Gateway",
    leftDesc: "Lo cửa vào toàn hệ thống: định tuyến, xác thực, rate limit, gom lời gọi.",
    rightLabel: "Anti-Corruption Layer (ACL)",
    rightDesc: "Dịch mô hình dữ liệu và ngữ nghĩa giữa hệ mới và hệ cũ để hệ mới không bị 'nhiễm' thiết kế cũ."
  },
  {
    pair: "Ambassador vs Sidecar",
    files: "Bài 10",
    leftLabel: "Sidecar ('Chạy ở đâu')",
    leftDesc: "Cách triển khai: tiến trình/container chạy tách riêng đi kèm mỗi instance app, lo mọi việc phụ.",
    rightLabel: "Ambassador ('Làm việc gì')",
    rightDesc: "Vai trò proxy chuyên lo kết nối ĐI RA ngoài (API key, mTLS, retry); thường chạy dạng sidecar hoặc daemon."
  },
  {
    pair: "Ambassador vs Anti-Corruption Layer",
    files: "Bài 10",
    leftLabel: "Ambassador ('Để gọi')",
    leftDesc: "Lo tầng kết nối (API key, TLS, retry, log) khi hai bên đã hiểu định dạng dữ liệu của nhau.",
    rightLabel: "ACL ('Để hiểu')",
    rightDesc: "Lo tầng ngữ nghĩa: dịch tên trường, kiểu dữ liệu, mã trạng thái và giao thức giữa hai hệ khác biệt."
  },
  {
    pair: "Pub/Sub vs Competing Consumers",
    files: "Bài 6",
    leftLabel: "Publisher–Subscriber",
    leftDesc: "Mỗi subscriber có queue riêng bind vào exchange; mọi subscriber đều nhận đủ mọi message.",
    rightLabel: "Competing Consumers",
    rightDesc: "Nhiều consumer đọc CHUNG một queue; mỗi message chỉ giao cho đúng 1 người để chia tải."
  },
  {
    pair: "CQRS vs Event Sourcing",
    files: "Bài 7",
    leftLabel: "CQRS",
    leftDesc: "Tách biệt mô hình Ghi (Command) và mô hình Đọc (Query / Materialized View).",
    rightLabel: "Event Sourcing",
    rightDesc: "Lưu toàn bộ lịch sử dưới dạng chuỗi Event bất biến làm nguồn sự thật duy nhất. Hay ghép cùng CQRS nhưng độc lập."
  },
  {
    pair: "Hash Sharding vs Range/Index Sharding",
    files: "Bài 7",
    leftLabel: "Hash Sharding",
    leftDesc: "Phân bổ dữ liệu đều, tránh điểm nóng (hotspot), nhưng mất khả năng truy vấn theo khoảng và khó re-shard.",
    rightLabel: "Range / Index Sharding",
    rightDesc: "Truy vấn theo khoảng/khu vực rất nhanh, nhưng dễ bị điểm nóng (VD shard thời gian mới nhất gánh hết tải ghi)."
  },
  {
    pair: "Broker Topology vs Mediator Topology (EDA)",
    files: "Bài 3",
    leftLabel: "Broker Topology",
    leftDesc: "Phi tập trung, processor nối chuỗi qua channel: decoupling tối đa, mở rộng tốt nhưng khó kiểm soát luồng & lỗi.",
    rightLabel: "Mediator Topology",
    rightDesc: "Có Event Mediator trung tâm điều phối từng STEP: kiểm soát luồng/lỗi chặt nhưng dễ thành điểm nghẽn."
  },
  {
    pair: "Layer vs Tier",
    files: "Bài 3 & 5",
    leftLabel: "Layer (Lớp)",
    leftDesc: "Sự phân chia về mặt LOGIC trong mã nguồn (Presentation, Business, Persistence, Database).",
    rightLabel: "Tier (Tầng)",
    rightDesc: "Sự phân bố về mặt VẬT LÝ trên các máy chủ (1-tier, 2-tier, 3-tier)."
  },
  {
    pair: "Active vs Passive Redundancy vs Cold Spare",
    files: "Bài 2",
    leftLabel: "Active (Hot) & Passive (Warm)",
    leftDesc: "Active: mọi bản cùng xử lý, chuyển tức thời. Passive: bản chính xử lý rồi đồng bộ trạng thái sang bản phụ.",
    rightLabel: "Cold Spare",
    rightDesc: "Máy dự phòng tắt, chỉ khởi động khi bản chính hỏng (rẻ nhất, MTTR lâu nhất)."
  },
  {
    pair: "Continuous Delivery vs Continuous Deployment",
    files: "Bài 2",
    leftLabel: "Continuous Delivery",
    leftDesc: "Tự động build, kiểm thử và triển khai đến Staging; bước cuối lên Production cần duyệt thủ công.",
    rightLabel: "Continuous Deployment",
    rightDesc: "Tự động hoàn toàn xuyên thẳng từ commit code tới môi trường Production."
  },
  {
    pair: "Response Time vs Throughput",
    files: "Bài 2",
    leftLabel: "Response Time (Độ trễ)",
    leftDesc: "Thời gian hệ thống cần để xử lý xong một yêu cầu cụ thể (ms/giây).",
    rightLabel: "Throughput (Thông lượng)",
    rightDesc: "Tổng số yêu cầu hệ thống xử lý được trong một đơn vị thời gian (req/giây)."
  },
  {
    pair: "2PL (Two-Phase Locking) vs SSI",
    files: "Đề cương",
    leftLabel: "2PL (Khóa bi quan)",
    leftDesc: "Đọc lấy khóa chia sẻ, ghi lấy khóa độc quyền đến lúc commit: người đọc/ghi chặn nhau, dễ deadlock khi tranh chấp cao.",
    rightLabel: "SSI (Lạc quan trên Snapshot)",
    rightDesc: "Đọc trên MVCC snapshot không chặn nhau; chỉ hủy (abort) lúc commit nếu phát hiện xung đột đọc-ghi."
  },
  {
    pair: "Replication vs Partitioning",
    files: "Đề cương",
    leftLabel: "Replication (Nhân bản)",
    leftDesc: "Giữ bản sao GIỐNG NHAU của cùng dữ liệu trên nhiều nút để tăng sẵn sàng (HA) và mở rộng lượt đọc.",
    rightLabel: "Partitioning (Phân mảnh / Sharding)",
    leftDesc: "Chia dữ liệu thành các mảnh KHÁC NHAU lên nhiều nút để mở rộng dung lượng và tải ghi. Thực tế hay dùng kết hợp."
  }
];
