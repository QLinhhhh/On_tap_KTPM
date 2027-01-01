window.KTPM_DATA = window.KTPM_DATA || {};
window.KTPM_DATA.oralQuestions = window.KTPM_DATA.oralQuestions || [];

window.KTPM_DATA.oralQuestions.push(
  /* ==================== BÀI 6: PUBLISHER–SUBSCRIBER (12 câu) ==================== */
  {
    id: "b1", topic: "f06", kind: "Cơ bản",
    q: "Publisher–Subscriber là gì? Giải quyết vấn đề gì trong bài toán đăng ký môn học?",
    a: [
      "Khái niệm: gửi một sự kiện tới nhiều bên quan tâm một cách bất đồng bộ qua một bên trung gian (Broker), để bên gửi không cần biết bên nhận.",
      "Vấn đề khi gọi trực tiếp: sinh viên đăng ký môn xong cần báo cho Email, Học phí, Thời khóa biểu. Nếu Đăng ký gọi trực tiếp thì phải biết hết địa chỉ từng service, tự xử lý lỗi từng nơi, và thêm 'Thống kê sĩ số' lại phải sửa code Đăng ký.",
      "Với Pub/Sub: Đăng ký chỉ phát sự kiện 'SV đã đăng ký môn' một lần lên Broker; Broker chép ra từng hàng đợi riêng cho Email, Học phí, TKB (giống đăng ký kênh YouTube).",
      "Ưu: decoupling hoàn toàn, thêm subscriber không sửa publisher. Lưu ý: có thể nhận trùng, sai thứ tự; không hợp khi cần trả lời ngay."
    ],
    f: "Nếu sau này thêm chức năng 'Bắn thông báo lên app phụ huynh', dịch vụ Đăng ký phải sửa mấy dòng code? 0 dòng — chỉ cần tạo một subscriber mới kèm queue riêng đăng ký vào topic/exchange đó.",
    s: "Bonus Pub/Sub tr.2–4"
  },
  {
    id: "b2", topic: "f06", kind: "Cơ bản",
    q: "Publisher và Subscriber kết nối với nhau qua 4 bước nào? Đối chiếu thuật ngữ của 4 công nghệ phổ biến.",
    a: [
      "4 bước: (1) Kết nối: cả hai chỉ biết địa chỉ Broker · (2) Theo dõi: Subscriber chọn Topic và nhận hàng đợi riêng · (3) Gửi: Publisher đẩy vào Topic, Broker chép sang từng hàng đợi · (4) Nhận: Broker đẩy (push) hoặc Subscriber tự kéo (pull).",
      "<b>RabbitMQ:</b> Exchange (fanout) / Queue + Binding / lọc bằng routing key, wildcard / Broker đẩy (push), dùng `ack`.",
      "<b>Kafka:</b> Topic / Consumer Group / lọc theo topic, còn lại tự lọc / Consumer tự kéo (`poll`).",
      "<b>Redis Pub/Sub:</b> Channel / <b>KHÔNG có hàng đợi</b> (offline là mất tin!) / pattern `news.*` / đẩy qua kết nối.",
      "<b>Azure Service Bus:</b> Topic / Subscription / lọc bằng Rule trên subscription / Client tự nhận (`receive`)."
    ],
    f: "Khi nào KHÔNG nên dùng Redis Pub/Sub cho sự kiện thanh toán hay cộng học phí? Tuyệt đối không dùng vì Redis Pub/Sub không lưu hàng đợi — chỉ cần dịch vụ Học phí restart 2 giây là mất sạch sự kiện học phí.",
    s: "Bonus Pub/Sub tr.5–6, 8"
  },
  {
    id: "b3", topic: "f06", kind: "Thực hành",
    q: "Nêu 6 vấn đề thực tế khi dùng Pub/Sub và cách xử lý chuẩn kiến trúc cho từng vấn đề.",
    a: [
      "<b>Nhận trùng (at-least-once):</b> thiết kế Subscriber có tính Idempotent (xử lý 1 tin nhiều lần vẫn ra đúng 1 kết quả).",
      "<b>Sai thứ tự:</b> không dựa vào thứ tự tin đến; thiết kế mỗi sự kiện tự đủ thông tin (hoặc kèm version/timestamp).",
      "<b>Message hỏng (Poison message):</b> chuyển sang Dead-Letter Queue (DLQ) để điều tra sau, tránh kẹt hàng đợi chính.",
      "<b>Message quá lớn:</b> mẫu Claim Check — lưu dữ liệu lớn ở nơi khác (S3/Blob), chỉ gửi đường dẫn qua message.",
      "<b>Cần trả lời ngay:</b> dùng Request-Reply (1 kênh gửi + 1 kênh trả lời riêng).",
      "<b>Phải cùng xong hoặc cùng hủy:</b> dùng 1 transaction CSDL (nếu chung DB) hoặc mẫu Saga (lỗi bước sau thì hoàn tác từng bước trước)."
    ],
    f: "Vì sao Poison Message nếu không có Dead-Letter Queue có thể làm chết cả hàng đợi? Vì consumer nhận tin → crash → broker giao lại đúng tin đó vô hạn lần, ngốn sạch CPU và chặn mọi tin hợp lệ đứng sau.",
    s: "Bonus Pub/Sub tr.7"
  },
  {
    id: "b4", topic: "f06", kind: "Thực hành",
    q: "Bài tập RabbitMQ câu 1–2: Đăng ký 1 môn thì Email, Học phí, TKB có đều nhận được không? Nếu cả 3 cùng đọc chung 1 queue thì chuyện gì xảy ra?",
    a: [
      "<b>Đúng thiết kế Pub/Sub:</b> cả 3 đều nhận đủ vì dùng `exchange` kiểu `fanout` chép mỗi message vào MỌI queue đã bind với nó (mỗi chương trình 1 queue riêng).",
      "<b>Nếu cả 3 đọc chung 1 queue:</b> biến thành mô hình <b>Competing Consumers</b> — RabbitMQ phát xoay vòng mỗi tin chỉ cho 1 trong 3 app. Kết quả: Email nhận môn A, Học phí nhận môn B, TKB nhận môn C → sai nghiêm trọng nghiệp vụ!"
    ],
    f: "Vậy mô hình nhiều consumer đọc chung 1 queue (Competing Consumers) dùng khi nào thì lại ĐÚNG? Khi chạy nhiều bản sao giống hệt nhau của CÙNG một dịch vụ (VD 4 worker Email) để chia tải xử lý nhanh hơn.",
    s: "Bonus Pub/Sub tr.8–10"
  },
  {
    id: "b5", topic: "f06", kind: "Thực hành",
    q: "Bài tập RabbitMQ câu 3: Tắt Học phí, đăng ký 5 môn rồi bật lại — Học phí có nhận đủ 5 tin không? Nếu mất thì sửa thế nào?",
    a: [
      "Sẽ <b>BỊ MẤT</b> nếu queue của Học phí là queue tạm (exclusive/auto-delete tạo mới lúc app chạy) — vì lúc gửi chưa có queue bind vào exchange fanout nên RabbitMQ bỏ qua không chép.",
      "Cách sửa đủ 3 yếu tố: (1) Tạo queue có tên cố định với `durable=true` và đã `bind` sẵn vào exchange từ trước; (2) Publisher gửi message với cờ `persistent` (delivery mode = 2) để ghi đĩa sống qua restart broker; (3) Dùng `manual ack` để chỉ xóa tin sau khi cộng tiền xong."
    ],
    f: "Tại sao `auto-ack` lại nguy hiểm nếu app Học phí bị crash ngay giữa lúc đang ghi CSDL? Vì `auto-ack` xóa tin ngay lúc RabbitMQ vừa đẩy ra khỏi mạng; app chết giữa chừng thì tin mất vĩnh viễn mà tiền chưa kịp cộng.",
    s: "Bonus Pub/Sub tr.8, 10–11"
  },
  {
    id: "b6", topic: "f06", kind: "Thực hành",
    q: "Bài tập RabbitMQ câu 4–5: Thêm Thống kê sĩ số có sửa Đăng ký không? Nếu 1 thông báo bị gửi 2 lần khiến Học phí cộng đúp thì sửa thế nào?",
    a: [
      "<b>Thêm Thống kê sĩ số:</b> KHÔNG phải sửa Đăng ký — chỉ tạo queue mới bind vào cùng `fanout exchange`.",
      "<b>Tránh cộng đúp học phí:</b> làm Subscriber <b>Idempotent</b>. Mỗi thông báo đều có một `messageId` duy nhất; Học phí lưu các `messageId` đã xử lý (bảng DB có ràng buộc `UNIQUE(message_id)` trong cùng giao dịch cộng tiền). Nếu gặp lại mã cũ thì bỏ qua và vẫn gửi `ack`."
    ],
    f: "Tại sao khi gặp tin trùng đã xử lý rồi ta vẫn phải gửi `ack` thay vì từ chối (`nack/requeue`)? Nếu `requeue`, broker sẽ đẩy lại đúng tin trùng đó mãi mãi không dứt.",
    s: "Bonus Pub/Sub tr.9–10"
  },
  {
    id: "b7", topic: "f06", kind: "Hỏi xoáy",
    q: "Trong RabbitMQ, nếu một queue mới được tạo và bind vào `fanout exchange` SAU KHI publisher đã gửi 3 thông báo, queue mới có nhận được 3 tin cũ không? So sánh với Kafka?",
    a: [
      "<b>RabbitMQ:</b> KHÔNG nhận được — slide ghi rõ 'Queue chưa gắn (bind) vào exchange lúc gửi thì không nhận được message đó'. Exchange chỉ định tuyến tin tại thời điểm tin đi qua.",
      "<b>Kafka:</b> CÓ THỂ nhận lại được — vì Kafka lưu trữ message dưới dạng nhật ký nối tiếp (append-only log) trên đĩa trong thời gian retention, một Consumer Group mới có thể đọc lại từ offset đầu tiên."
    ],
    f: "Khi nào cần lưu log sự kiện để replay lại cho các dịch vụ mới sinh ra sau này? Chọn Kafka (hoặc Event Store trong Event Sourcing) thay vì RabbitMQ thuần.",
    s: "Bonus Pub/Sub tr.6, 8"
  },
  {
    id: "b8", topic: "f06", kind: "Phân biệt",
    q: "Phân biệt cơ chế nhận Push (RabbitMQ, Redis) và Pull/Poll (Kafka, Azure Service Bus) trong Pub/Sub.",
    a: [
      "<b>Push (Broker đẩy):</b> độ trễ thấp (có tin là đẩy ngay), nhưng nếu tốc độ gửi quá nhanh có thể làm ngợp consumer chậm (cần cấu hình `prefetch` để hãm).",
      "<b>Pull / Poll (Consumer tự kéo):</b> consumer chủ động kéo đúng số lượng tin nó xử lý nổi (tự nhiên chống quá tải / backpressure) và dễ gom xử lý theo batch, đổi lại có thể tốn nhẹ vòng lặp poll."
    ],
    f: "Nếu consumer dùng cơ chế Push bị quá tải do broker đẩy 1.000 tin cùng lúc vào RAM, cấu hình nào giúp kiểm soát? Đặt giới hạn `prefetch count` (VD chỉ giữ tối đa 10 tin chưa `ack` cùng lúc).",
    s: "Bonus Pub/Sub tr.5–6"
  },
  {
    id: "b9", topic: "f06", kind: "Tình huống",
    q: "Người dùng tải lên file video bài giảng 200MB và cần kích hoạt 3 dịch vụ (Nén video, Tạo phụ đề AI, Quét bản quyền) chạy song song. Thiết kế kết hợp Pub/Sub thế nào?",
    a: [
      "Kết hợp <b>Valet Key + Claim Check + Pub/Sub</b>.",
      "Bước 1: Dùng Valet Key cho client upload thẳng video 200MB lên Object Storage (S3/MinIO) để không nghẽn App Server.",
      "Bước 2: Áp dụng <b>Claim Check</b> — chỉ gửi một message nhẹ chứa đường dẫn file + metadata lên Topic Pub/Sub (tuyệt đối không nhét 200MB vào RabbitMQ/Kafka).",
      "Bước 3: 3 dịch vụ có 3 queue riêng nhận đường dẫn rồi tự tải file về xử lý song song bất đồng bộ."
    ],
    f: "Điều gì xảy ra nếu nhét thẳng video 200MB vào message của RabbitMQ/Kafka? Broker cạn RAM, tắc nghẽn băng thông nhân bản sang 3 queue và vượt giới hạn kích thước message tối đa.",
    s: "Bonus Pub/Sub tr.7; Thiết kế cho bảo mật tr.7"
  },

  /* ==================== BÀI 7: MẪU CHO CƠ SỞ DỮ LIỆU (13 câu) ==================== */
  {
    id: "m1", topic: "f07", kind: "Cơ bản",
    q: "CQRS là gì? Tại sao tách riêng Ghi và Đọc? Nêu ưu và nhược điểm.",
    a: [
      "<b>Command Query Responsibility Segregation:</b> tách hoàn toàn mô hình Ghi (Command: `INSERT/UPDATE` vào bảng chuẩn hóa ở Write DB) khỏi mô hình Đọc (Query: đọc thẳng `Materialized View` đã ghép sẵn ở Read DB).",
      "Lý do: thao tác ghi cần gọn nhẹ chuẩn hóa tránh dư thừa, còn màn hình đọc hay phải `INNER JOIN` rất nhiều bảng gây chậm và tranh chấp khóa.",
      "<b>Ưu:</b> bảo mật (phân quyền đọc/ghi riêng), tăng hiệu suất & scale độc lập, tách biệt mối quan tâm, truy vấn đọc cực đơn giản.",
      "<b>Nhược:</b> tăng độ phức tạp hạ tầng; đồng bộ giữa Write và Read là <b>Eventual Consistency</b> nên không phù hợp ứng dụng cần độ chính xác realtime tức thì."
    ],
    f: "Có bắt buộc phải dùng 2 máy chủ CSDL vật lý khác nhau mới gọi là CQRS không? Không bắt buộc — ở mức nhẹ có thể chỉ tách 2 lớp code/mô hình (Write Model và Read Model/View) trên cùng 1 DB trước khi tách hẳn DB vật lý.",
    s: "DB - Design pattern tr.3–7"
  },
  {
    id: "m2", topic: "f07", kind: "Cơ bản",
    q: "Event Sourcing là gì? Kể lại bài toán 'chuyển tiền' trong slide để giải thích vì sao cần nó.",
    a: [
      "<b>Bài toán slide:</b> số dư biến mất mà lịch sử cũng mất! Nếu ghi LOG trước rồi cập nhật số dư → bước cập nhật tính sai. Nếu cập nhật số dư trước rồi ghi LOG → bước ghi LOG lỗi. Hai nơi mâu thuẫn: 'Nên tin cái nào?'",
      "<b>Ý tưởng Event Sourcing:</b> không ghi đè trạng thái hiện tại nữa; chỉ ghi nối tiếp (append-only) mọi sự kiện thay đổi vào <b>Event Store</b> làm nguồn sự thật duy nhất. Số dư hiện tại được dựng/chiếu ra từ chính chuỗi sự kiện đó.",
      "<b>Ưu:</b> trạng thái hiện thời và nhật ký lịch sử đồng bộ 100%; ghi nối tiếp/theo batch giảm tranh chấp khóa trên Write DB; truy vấn được trạng thái tại bất kỳ thời điểm nào trong quá khứ (Time Travel).",
      "<b>Nhược:</b> bất đồng bộ có độ trễ; khó xóa cứng dữ liệu (force delete); dữ liệu phình to liên tục."
    ],
    f: "Khi chuỗi sự kiện phình lên hàng triệu event của một tài khoản, làm sao không phải phát lại (replay) từ đầu mỗi lần cần số dư? Dùng <b>Snapshot</b> — định kỳ lưu ảnh chụp trạng thái tại event thứ N rồi chỉ replay các event mới từ N+1 trở đi.",
    s: "DB - Design pattern tr.8–14"
  },
  {
    id: "m3", topic: "f07", kind: "Cơ bản",
    q: "Khi kết hợp Event Sourcing và CQRS (Slide 13), luồng dữ liệu đi qua những thành phần nào?",
    a: [
      "<b>Nhánh Ghi (Write):</b> Client gửi `Command` → `Command Handlers` → `Domain Model` kiểm tra luật và sinh ra `Event` → lưu nối tiếp vào `Event Store`.",
      "<b>Nhánh Chiếu (Projection):</b> `Event` được đẩy sang `Event Handlers` để cập nhật/dựng sẵn dữ liệu trong `Query Database` (Read DB).",
      "<b>Nhánh Đọc (Read):</b> Client gửi `Query` → `Query Handlers` → đọc nhanh trực tiếp từ `Query Database`."
    ],
    f: "Nếu sau này cần thêm một màn hình báo cáo thống kê kiểu mới chưa từng có trước đây, Event Sourcing mang lại lợi thế đặc biệt gì? Chỉ cần viết 1 Event Handler mới và phát lại (replay) lịch sử từ Event Store để dựng trọn bộ bảng báo cáo quá khứ.",
    s: "DB - Design pattern tr.13"
  },
  {
    id: "m4", topic: "f07", kind: "Hỏi xoáy",
    q: "Event Sourcing có nhược điểm 'khó force delete' (VD người dùng yêu cầu xóa sạch dữ liệu cá nhân theo luật GDPR). Xử lý tình huống này thế nào?",
    a: [
      "Vì Event Store là nhật ký bất biến (append-only) nên không thể tùy tiện `DELETE` dòng giữa chuỗi sự kiện mà không phá vỡ lịch sử.",
      "Cách xử lý thực tế (Crypto-shredding): mã hóa thông tin cá nhân nhạy cảm (PII) trong event bằng khóa riêng của từng người dùng; khi cần xóa vĩnh viễn thì hủy khóa mã hóa của người dùng đó → dữ liệu cũ thành vô nghĩa không đọc được nữa."
    ],
    f: "Tại sao hệ thống chỉ sửa/xóa tài liệu bài viết bình thường không cần lịch sử kiểm toán thì KHÔNG nên dùng Event Sourcing? Vì nó tăng rất mạnh độ phức tạp code, xử lý thay đổi schema event (versioning) và phình dung lượng không cần thiết.",
    s: "DB - Design pattern tr.14"
  },
  {
    id: "m5", topic: "f07", kind: "Cơ bản",
    q: "Index Table là gì? So sánh 2 cách thiết kế Index Table trên slide 16 và 17.",
    a: [
      "<b>Vấn đề:</b> bảng chính đánh chỉ mục theo Primary Key (Customer ID), nên khi lọc theo khóa phụ (`Town`, `LastName`, phường/xã) buộc phải quét toàn bảng (vòng lặp `for` O(N)).",
      "<b>Cách 1 (Nhân bản toàn bộ dữ liệu — slide 16):</b> tạo bảng phụ sắp theo `Town`/`LastName` kèm đầy đủ `Customer Data`. Ưu: đọc 1 bước cực nhanh. Nhược: tốn dung lượng gấp nhiều lần và rất dễ lệch dữ liệu khi cập nhật.",
      "<b>Cách 2 (Fact Table + Index Table tham chiếu — slide 17):</b> giữ 1 `Fact Table` chính ở giữa (`PK → Data`), các `Index Table` chỉ lưu `Secondary Key → Primary Key Reference (ID)`. Ưu: nhẹ, chỉ sửa dữ liệu ở 1 chỗ. Nhược: khi đọc mất 2 bước (tra Index lấy ID → trỏ sang Fact Table)."
    ],
    f: "Trong bài thực hành 10.000 bản ghi địa chỉ (tìm người ở phường Cầu Giấy), Index Table tăng tốc độ như thế nào và đánh đổi gì khi thêm 1 người mới? Biến tìm kiếm từ duyệt O(N) sang tra trực tiếp theo khóa 'Cầu Giấy' lấy ngay danh sách ID; đổi lại mỗi lần INSERT/UPDATE/DELETE phải cập nhật thêm bảng Index.",
    s: "DB - Design pattern tr.15–17, 22"
  },
  {
    id: "m6", topic: "f07", kind: "Cơ bản",
    q: "Sharding là gì? So sánh Hash Sharding và Index/Range Sharding.",
    a: [
      "<b>Sharding:</b> chia dữ liệu theo chiều ngang ra nhiều máy chủ CSDL độc lập (Shard A, B, C hoặc theo khu vực địa lý) để mở rộng dung lượng và công suất ghi; Application chọn shard dựa trên <b>Shard Key</b>.",
      "<b>Hash Sharding:</b> băm Shard Key để rải đều bản ghi sang các shard. Ưu: phân bố đều, tránh điểm nóng (hotspot). Nhược: mất khả năng truy vấn theo khoảng (range query) và rất khó tái cân bằng khi đổi số shard.",
      "<b>Index / Range Sharding:</b> chia theo khoảng giá trị (ngày tháng, khoảng ID, chữ cái) hoặc khu vực địa lý. Ưu: truy vấn theo khoảng cực nhanh, dễ đặt dữ liệu gần người dùng. Nhược: dễ sinh điểm nóng (VD shard ngày hôm nay gánh 100% tải ghi)."
    ],
    f: "Ba khó khăn lớn nhất của hệ thống sau khi đã áp dụng Sharding là gì? (1) Không thể JOIN dễ dàng xuyên nhiều shard, (2) Khó giữ giao dịch ACID xuyên shard, và (3) Tái cân bằng dữ liệu (re-sharding) khi thêm/bớt server rất phức tạp.",
    s: "DB - Design pattern tr.18–21"
  },
  {
    id: "m7", topic: "f07", kind: "Tình huống",
    q: "Một ứng dụng thương mại điện tử có lượng xem sản phẩm gấp 200 lần lượng cập nhật sản phẩm; trang chi tiết cần gom thông tin từ 6 bảng. Bạn chọn mẫu DB nào và cần lưu ý gì?",
    a: [
      "Chọn <b>CQRS</b> (kết hợp Cache nếu cần): giữ bảng chuẩn hóa bên Write DB cho trang quản trị cập nhật sản phẩm, và dựng sẵn bảng `Materialized View` đã gộp 6 bảng ở Read DB cho người mua xem.",
      "Lưu ý: chấp nhận độ trễ nhất quán sau cùng (Eventual Consistency) vài trăm ms–vài giây khi admin vừa sửa mô tả sản phẩm; nhưng riêng lúc <b>đặt mua/trừ tồn kho</b> vẫn phải kiểm tra chính xác trực tiếp ở Write DB để không bán quá tồn kho."
    ],
    f: "Vì sao lúc đặt hàng trừ tồn kho không được tin số liệu từ Read DB? Vì Read DB cập nhật bất đồng bộ có độ trễ — hai người mua cùng nhìn thấy 'còn 1 sản phẩm' sẽ gây bán lố (overselling).",
    s: "DB - Design pattern tr.5–7"
  },
  {
    id: "m8", topic: "f07", kind: "Hỏi xoáy",
    q: "Khi chọn Shard Key cho bảng Đơn hàng (Orders) trong hệ thống TMĐT lớn, nên chọn `OrderDate`, `CustomerID` hay `OrderID`?",
    a: [
      "Nếu chọn `OrderDate` (Range): toàn bộ đơn hàng tạo hôm nay đều đổ dồn vào đúng 1 shard mới nhất → tạo điểm nóng (hotspot) cực nặng.",
      "Nếu chọn `CustomerID` (Hash): mọi đơn hàng của cùng một khách nằm gọn trên 1 shard → màn hình 'Lịch sử đơn hàng của tôi' chỉ cần hỏi đúng 1 shard, đồng thời tải rải đều qua hàng triệu khách hàng (trừ vài khách siêu VIP mua quá nhiều).",
      "Bài học vấn đáp: chọn Shard Key phải dựa vào <b>mẫu truy vấn phổ biến nhất</b> và <b>độ đều của phân bố dữ liệu</b>."
    ],
    f: "Nếu có một khách hàng bán sỉ tạo số đơn gấp 10.000 lần người thường làm nóng 1 shard thì xử lý sao? Gắn thêm hậu tố ngẫu nhiên (salting, VD `CustomerID_0..9`) để rải dữ liệu của riêng khóa nóng đó ra nhiều shard.",
    s: "DB - Design pattern tr.18–21; Kleppmann ch.6"
  },

  /* ==================== BÀI 8: BẢO MẬT & API GATEWAY (13 câu) ==================== */
  {
    id: "x1", topic: "f08", kind: "Cơ bản",
    q: "Vì sao bảo mật phải được thiết kế vào kiến trúc thay vì để từng microservice tự lo?",
    a: [
      "Ví dụ slide: hệ thống có 10 microservice, mỗi service tự kiểm tra token, tự cấu hình HTTPS, tự chặn spam — chỉ cần MỘT service quên kiểm tra là <b>CẢ HỆ THỐNG BỊ LỘ</b>.",
      "Giải pháp kiến trúc: gom các chức năng bảo mật chung về đúng chốt chặn — Gatekeeper + API Gateway Offloading ở biên, Sidecar bảo vệ giao tiếp nội bộ giữa các service, và Valet Key cho file lớn."
    ],
    f: "Ngoài tránh quên sót, gom bảo mật vào kiến trúc còn có lợi ích vận hành nào? Khi cần nâng cấp chuẩn TLS, xoay vòng chứng chỉ hoặc vá lỗ hổng WAF, chỉ cần cập nhật tập trung một chỗ thay vì sửa và deploy lại 10 service.",
    s: "Thiết kế cho bảo mật tr.2–3, 16"
  },
  {
    id: "x2", topic: "f08", kind: "Cơ bản",
    q: "Gatekeeper là gì? Nguyên tắc sống còn của Gatekeeper và bài thực hành WAF trên Nginx?",
    a: [
      "<b>Ý tưởng:</b> đặt 'người gác cổng' ở vùng công khai (DMZ) đứng trước Trusted Host (vùng nội bộ tin cậy) để kiểm tra, làm sạch request rồi mới chuyển vào trong.",
      "<b>Nguyên tắc sống còn:</b> Gatekeeper <b>KHÔNG giữ khóa bí mật, KHÔNG chạm vào dữ liệu</b> → dù Gatekeeper bị chiếm quyền thì dữ liệu và khóa bên trong vẫn an toàn.",
      "<b>Ưu/Nhược:</b> thu hẹp bề mặt tấn công (Internet chỉ thấy Gatekeeper); đổi lại thêm độ trễ, phức tạp và dễ thành điểm nghẽn nên phải chạy nhiều instance.",
      "<b>Thực hành WAF:</b> Nginx + ModSecurity + OWASP CRS đứng trước OWASP Juice Shop. Không WAF (`:3000`): đăng nhập email `' OR 1=1--` vào thẳng admin! Có WAF (`:8080`): chặn trả `403 Forbidden`, log ghi luật `942100` (SQL injection)."
    ],
    f: "Trong cấu hình ModSecurity, giải thích ý nghĩa `MODSEC_RULE_ENGINE` và `BLOCKING_PARANOIA` (1–4)? `On` = chặn, `DetectionOnly` = chỉ ghi log để theo dõi thử; `BLOCKING_PARANOIA` càng cao (lên 4) luật càng nghiêm ngặt nhưng càng dễ chặn nhầm request hợp lệ (false positive).",
    s: "Thiết kế cho bảo mật tr.4–5, 17–18"
  },
  {
    id: "x3", topic: "f08", kind: "Cơ bản",
    q: "Valet Key là gì? Trình bày luồng 3 bước và 2 lưu ý bảo mật bắt buộc.",
    a: [
      "<b>Ý tưởng:</b> cấp cho client một 'chìa khóa có hạn' (URL có chữ ký bí mật) để truy cập thẳng Storage (S3/Blob/MinIO), App Server không phải làm trung gian gánh file lớn.",
      "<b>Luồng 3 bước:</b> (1) Client xin quyền upload ảnh → (2) App Server dùng khóa bí mật ký trả về URL giới hạn (chỉ quyền ghi, đúng 1 file, hết hạn 10 phút) → (3) Client upload trực tiếp lên Storage.",
      "<b>Ưu:</b> App Server không nghẽn băng thông file lớn; tuân thủ nguyên tắc quyền tối thiểu (1 tài nguyên, 1 thao tác, có hạn).",
      "<b>2 lưu ý bắt buộc:</b> hạn dùng phải ngắn & thu hồi được khi lộ; và <b>VẪN PHẢI kiểm tra file sau khi upload</b> (định dạng, kích thước, mã độc). VD: AWS S3 pre-signed URL, Azure SAS token."
    ],
    f: "Client có được biết khóa bí mật dùng để ký URL không? Tuyệt đối không — chỉ App Server giữ khóa bí mật; client chỉ cầm bản chữ ký (URL đã ký) có hiệu lực hạn chế trên đúng đối tượng đó.",
    s: "Thiết kế cho bảo mật tr.6–7"
  },
  {
    id: "x4", topic: "f08", kind: "Phân biệt",
    q: "Sidecar là gì? So sánh trực quan Gatekeeper vs Sidecar qua ví dụ bấm 'Đặt hàng'.",
    a: [
      "<b>Sidecar:</b> tiến trình/container phụ chạy kèm từng service ('thư ký riêng'), lo bảo mật nội bộ (xác nhận ai đang gọi, mã hóa/giải mã mTLS, ghi log); code service chỉ lo nghiệp vụ. Đổi quy định bảo mật chỉ thay Sidecar, không sửa code (VD Envoy của Lyft).",
      "<b>Đánh đổi Sidecar:</b> mọi lời gọi đi qua thư ký nên chậm hơn chút, tốn thêm CPU/RAM trên mọi service.",
      "<b>So với Gatekeeper (ví dụ bấm Đặt hàng):</b> <b>Gatekeeper</b> = bảo vệ ở cổng tòa nhà (cả hệ thống dùng chung 1 chốt, kiểm tra từ ngoài Internet vào: đăng nhập, hợp lệ, chống bot). <b>Sidecar</b> = thư ký riêng từng phòng (khi Đơn hàng gọi Thanh toán ở bên trong, sidecar mã hóa và xác nhận đúng Đơn hàng đang gọi)."
    ],
    f: "Tại sao có Gatekeeper chặn ở cổng rồi vẫn phải tốn tài nguyên gắn Sidecar bên trong? Theo nguyên tắc Zero Trust: nếu một service bên trong bị xâm nhập, kẻ xấu không thể nghe lén hay giả danh gọi sang service Thanh toán nếu mọi kênh nội bộ đều có Sidecar xác thực mTLS.",
    s: "Thiết kế cho bảo mật tr.8–10"
  },
  {
    id: "x5", topic: "f08", kind: "Cơ bản",
    q: "Vì sao cần API Gateway? Nêu 3 mẫu của API Gateway và mẹo nhớ nhanh.",
    a: [
      "<b>Không có Gateway:</b> client biết địa chỉ nội bộ của mọi service; từng service tự lo TLS/auth; mobile gọi nhiều lượt qua mạng chậm.",
      "<b>1. Gateway Routing ('Chỉ đường' — 1 req → 1 trong n service):</b> 1 địa chỉ duy nhất (`api.shop.vn`), đọc path/header L7 chuyển đúng đích; hỗ trợ canary (`/orders` 90% v1, 10% v2). VD: Nginx, Kong, YARP.",
      "<b>2. Gateway Aggregation ('Gom lại' — 1 req → n service):</b> client gọi 1 lượt, gateway gọi SONG SONG nhiều service (Sản phẩm, Đánh giá, Tồn kho) rồi gộp trả về; cần timeout & trả kết quả một phần khi có service lỗi.",
      "<b>3. Gateway Offloading ('Làm hộ' — n service → 1 gateway):</b> đưa TLS termination, JWT auth, rate limit, chặn IP/WAF, log, cache lên làm tập trung một lần."
    ],
    f: "Hai lưu ý sống còn khi vận hành API Gateway là gì? (1) Tuyệt đối KHÔNG đặt logic nghiệp vụ vào Gateway; (2) Gateway là điểm nghẽn & điểm lỗi duy nhất (SPOF) nên bắt buộc chạy nhiều instance.",
    s: "Thiết kế cho bảo mật tr.11–15"
  },
  {
    id: "x6", topic: "f08", kind: "Thực hành",
    q: "Phân tích bài tập về nhà Bảo mật (2 service User, Order + API Gateway Nginx + MinIO): mỗi yêu cầu ứng với mẫu nào?",
    a: [
      "Định tuyến `/users` và `/orders` tới đúng service → <b>Gateway Routing</b>.",
      "Kiểm tra JWT và giới hạn 10 request/giây tại gateway → <b>Gateway Offloading</b>.",
      "Endpoint `/dashboard` gộp thông tin user và đơn hàng của user đó → <b>Gateway Aggregation</b>.",
      "Upload ảnh đại diện lên MinIO bằng pre-signed URL hết hạn sau 5 phút → <b>Valet Key</b>.",
      "Đo độ trễ qua gateway so với gọi thẳng service → định lượng trực tiếp chi phí đánh đổi (latency overhead) của kiến trúc Gateway."
    ],
    f: "Nếu tại endpoint `/dashboard` (Aggregation), service Order đang bị sập thì Gateway nên xử lý thế nào? Đặt timeout ngắn và trả kết quả một phần (partial response: vẫn hiện thông tin User, phần đơn hàng báo tạm chưa tải được) thay vì làm lỗi trắng toàn trang.",
    s: "Thiết kế cho bảo mật tr.19"
  },
  {
    id: "x7", topic: "f08", kind: "Hỏi xoáy",
    q: "Vì sao tuyệt đối KHÔNG được đặt logic nghiệp vụ (VD tính chiết khấu đơn hàng, trừ tồn kho) vào bên trong API Gateway?",
    a: [
      "API Gateway là điểm vào chung của toàn hệ thống — nhét nghiệp vụ vào sẽ biến nó thành một Monolith khổng lồ khó bảo trì và tạo coupling chặt với mọi đội phát triển.",
      "Mỗi lần sửa một luật nghiệp vụ nhỏ lại phải build và deploy lại toàn bộ Gateway, kéo theo rủi ro đánh sập toàn bộ cổng vào của mọi microservice khác."
    ],
    f: "Vậy nếu một màn hình cần ghép và biến đổi dữ liệu đặc thù cho Mobile thì nên đặt logic đó ở đâu thay vì API Gateway? Đặt ở lớp Backends for Frontends (BFF) riêng cho Mobile đứng sau Gateway.",
    s: "Thiết kế cho bảo mật tr.13–14; Thiết kế cho tích hợp tr.9"
  },
  {
    id: "x8", topic: "f08", kind: "Tình huống",
    q: "Trong thực tế một hệ thống Microservices thương mại điện tử hoàn chỉnh, 4 mẫu Bảo mật (Gatekeeper, API Gateway, Sidecar, Valet Key) phối hợp với nhau theo trật tự nào?",
    a: [
      "<b>1. Ở biên ngoài (Internet → DMZ):</b> Gatekeeper/WAF lọc tấn công SQLi/XSS/bot, kết hợp API Gateway làm Routing + Offloading (TLS, JWT, Rate Limit).",
      "<b>2. Bên trong vùng nội bộ:</b> Sidecar chạy kèm từng microservice đảm bảo mã hóa mTLS và xác thực lời gọi service ↔ service.",
      "<b>3. Dữ liệu file lớn:</b> App Server cấp Valet Key để client upload/download ảnh, video trực tiếp với Object Storage."
    ],
    f: "Gateway Offloading đã giải mã HTTPS (TLS termination) ở biên, vậy đường truyền từ Gateway vào tới Service bên trong có nguy cơ bị nghe lén không? Có nếu chạy trong mạng chia sẻ không tin cậy — đó chính là lý do slide nhắc 'Sau gateway vẫn cần đảm bảo tin cậy → kết hợp Sidecar (mTLS)'.",
    s: "Thiết kế cho bảo mật tr.14, 16"
  },

  /* ==================== BÀI 9: HIỆU NĂNG & CHỊU TẢI (13 câu) ==================== */
  {
    id: "p1", topic: "f09", kind: "Cơ bản",
    q: "Bài toán đỉnh tải 11.11 (ngày thường 1.000 req/s, 0h00 vọt 50.000 req/s, server chịu 5.000 req/s): hướng giải quyết gồm 3 nhóm nào và kết hợp ra sao?",
    a: [
      "Không thể mua gấp 10 lần server chỉ để chạy một đêm sale → thiết kế kiến trúc chịu tải theo 3 nhóm:",
      "<b>1. Hãm tốc độ:</b> Throttling (server tự vệ) & Rate Limiting (bên gửi tự giảm tốc).",
      "<b>2. Xếp hàng:</b> Queue-Based Load Leveling (hứng đỉnh tải) & Priority Queue (việc gấp đi trước).",
      "<b>3. Đưa server lại gần:</b> Geode (nhiều cụm khắp thế giới).",
      "<b>Chuỗi kết hợp chuẩn:</b> Geode đón gần user → Throttling ở cửa → Hàng đợi (Load Leveling / Priority) ở giữa → Rate Limiting khi gọi dịch vụ ngoài."
    ],
    f: "Nhóm nào giảm độ trễ mạng địa lý, nhóm nào hấp thụ đỉnh ngắn hạn và nhóm nào bảo vệ server không chết khi đỉnh vượt cả khả năng chứa hàng đợi? Geode giảm độ trễ địa lý; Hàng đợi hấp thụ đỉnh ngắn hạn; Throttling bảo vệ cửa vào không sập.",
    s: "Thiết kế cho hiệu năng tr.3–5, 18"
  },
  {
    id: "p2", topic: "f09", kind: "Cơ bản",
    q: "Throttling là gì? Kể tên 3 phản ứng tự vệ của server và lưu ý khi áp dụng.",
    a: [
      "<b>Ý tưởng:</b> Server tự đo tải liên tục (CPU, số request); sắp quá tải thì chủ động tự hạn chế để giữ chức năng chính không bị sập.",
      "<b>3 cách làm:</b> (1) <b>Từ chối:</b> trả HTTP 429 hoặc 503 kèm thời gian thử lại (`Retry-After`); (2) <b>Giảm tính năng:</b> tắt gợi ý sản phẩm, giảm task chạy ngầm; (3) <b>Hoãn:</b> đẩy request vào hàng đợi.",
      "<b>Ưu:</b> không sập, giữ hệ thống sống trong lúc chờ auto-scale.",
      "<b>Lưu ý:</b> phải đo tải liên tục để biết ngưỡng chặn, và báo rõ bao lâu nên thử lại (tránh client spam reload). VD: AWS API Gateway, Azure API Management, Nginx."
    ],
    f: "Trong 3 cách phản ứng của Throttling, cách nào giữ trải nghiệm người dùng mượt nhất mà không báo lỗi? Giảm tính năng (Graceful Degradation — VD tắt khung 'Có thể bạn thích' để dồn CPU cho nút Thanh toán).",
    s: "Thiết kế cho hiệu năng tr.6–7"
  },
  {
    id: "p3", topic: "f09", kind: "Phân biệt",
    q: "Rate Limiting là gì? So sánh chi tiết Throttling vs Rate Limiting và trả lời câu hỏi 'Client tự phá limit thì sao?'",
    a: [
      "<b>Rate Limiting:</b> bên gửi (client/job) tự đặt hàng đợi + bộ điều tốc gửi đều từng ít để không vượt hạn mức dịch vụ đích. VD: Job 11.11 gửi 100.000 email qua dịch vụ chỉ nhận 100/giây → điều tốc 20 email/200ms.",
      "Không điều tốc: bắn ồ ạt → ăn 429 → retry → càng nghẽn chết. Có điều tốc: ít lỗi 429 và dự đoán được lúc nào chạy xong.",
      "<b>So sánh:</b> Throttling do <b>bên nhận (server)</b> làm để tự vệ (từ chối/giảm/hoãn — như quán đông hẹn 15 phút quay lại); Rate Limiting do <b>bên gửi (client/job)</b> làm để không vượt hạn mức (không từ chối, gửi đều — như chủ động đi chậm tránh tắc).",
      "<b>Client tự phá limit?:</b> không bao giờ tin tưởng client ngoài tầm kiểm soát — Rate Limiting chỉ hiệu quả với client/job hợp tác, nên Server BẮT BUỘC vẫn phải có Throttling tự vệ."
    ],
    f: "Khi nào KHÔNG nên dùng Rate Limiting xếp hàng gửi chậm? Khi tác vụ cần phản hồi tức thì cho người dùng đang chờ trên màn hình (như tìm kiếm hoặc đăng nhập).",
    s: "Thiết kế cho hiệu năng tr.8–11"
  },
  {
    id: "p4", topic: "f09", kind: "Cơ bản",
    q: "Queue-Based Load Leveling là gì? Tính thử thời gian xả tải với con số trong slide và nêu hạn chế.",
    a: [
      "<b>Ý tưởng:</b> đặt hàng đợi (RabbitMQ, Kafka, Azure Service Bus) ở giữa; cao điểm request dồn vào hàng đợi, service xử lý đều tay theo công suất bền vững.",
      "<b>Tính thử slide:</b> đỉnh 50.000 đơn/giây, xử lý 5.000 đơn/giây → mỗi giây dư 45.000 đơn → 1 phút cao điểm tích ≈ <b>2,7 triệu đơn chờ</b>, xả với tốc độ 5.000/giây mất khoảng <b>9–10 phút</b> (tương tự phòng chờ săn vé concert 'Bạn ở vị trí 962').",
      "<b>Ưu:</b> service không sập, không cần mua server cho đỉnh tải.",
      "<b>Hạn chế:</b> người dùng phải chờ kết quả bất đồng bộ; phải đặt giới hạn chiều dài hàng đợi và báo lỗi sớm khi hàng đợi đầy."
    ],
    f: "Khi áp dụng Queue-Based Load Leveling cho API đặt đơn hàng, hợp đồng API với Client thay đổi thế nào? Không trả ngay `200/201` kết quả cuối mà trả `202 Accepted` kèm mã theo dõi để client hỏi lại trạng thái (Async Request-Reply) hoặc nhận push/email khi xong.",
    s: "Thiết kế cho hiệu năng tr.12–13"
  },
  {
    id: "p5", topic: "f09", kind: "Cơ bản",
    q: "Priority Queue là gì? Vì sao KHÔNG nên để tất cả mức ưu tiên dùng chung một nhóm worker?",
    a: [
      "<b>Ý tưởng:</b> chia việc theo mức ưu tiên để việc gấp/giá trị cao (thanh toán, OTP) xử lý trước, việc thường (email khuyến mãi) xử lý sau.",
      "<b>Cấu hình mẫu slide:</b> dành 3 worker làm ngay cho hàng ưu tiên cao, và 1 worker riêng chậm mà đều cho hàng ưu tiên thấp.",
      "<b>Rủi ro dùng chung worker:</b> khi cao điểm việc gấp đổ về liên tục, việc thường sẽ bị bỏ đói chờ mãi không bao giờ tới lượt (starvation).",
      "<b>Lưu ý thêm:</b> phải định nghĩa rạch ròi thế nào là 'gấp' để các đội không gắn mác ưu tiên cao cho mọi thứ. Công nghệ: RabbitMQ (`x-max-priority`), Azure Service Bus (mỗi mức 1 subscription)."
    ],
    f: "Ngoài tách worker riêng, còn kỹ thuật nào giảm tình trạng bỏ đói (starvation) của việc ưu tiên thấp? Tăng dần độ ưu tiên theo thời gian chờ (aging) hoặc cấp tỷ lệ tiêu thụ tối thiểu (VD cứ xử lý 4 tin cao thì lấy 1 tin thấp).",
    s: "Thiết kế cho hiệu năng tr.14"
  },
  {
    id: "p6", topic: "f09", kind: "Cơ bản",
    q: "Geode Pattern là gì? Trình bày kiến trúc 3 tầng và 2 thách thức lớn nhất.",
    a: [
      "<b>Vấn đề:</b> khoảng cách địa lý gây ping cao (chơi server Mỹ ping hàng trăm ms, server Singapore chỉ vài chục ms).",
      "<b>Ý tưởng:</b> triển khai nhiều cụm (geodes) giống hệt nhau khắp thế giới (Active-Active); người dùng vào cụm gần nhất, cụm nào cũng phục vụ được; một vùng sập thì người dùng chuyển sang vùng khác.",
      "<b>Kiến trúc 3 tầng (slide 17):</b> Edge Layer toàn cầu (Azure Front Door / CloudFront + Route53) → Compute Layer giống nhau tại từng vùng (LB + cụm app) → Data Layer đồng bộ đa vùng (Cosmos DB đa vùng / DynamoDB Global Tables).",
      "<b>2 thách thức lớn nhất:</b> (1) đồng bộ dữ liệu ghi giữa các vùng cực kỳ khó (độ trễ xuyên lục địa, xung đột ghi), và (2) chi phí rất cao vì chạy nhiều cụm đầy đủ cùng lúc."
    ],
    f: "Geode khác CDN thông thường ở điểm nào? CDN chỉ đặt bản sao cache nội dung tĩnh (ảnh, JS, video) gần người dùng còn logic ghi vẫn phải đi về 1 server gốc; Geode đặt cả tầng Compute lẫn dữ liệu ghi/đọc đầy đủ ở nhiều vùng.",
    s: "Thiết kế cho hiệu năng tr.15–17"
  },
  {
    id: "p7", topic: "f09", kind: "Thực hành",
    q: "Thực hành Nginx: `rate=5r/s`, `burst=10 nodelay`, `limit_req_status 429`. Bắn 30 request liền thì sao? Bỏ `nodelay` thì sao?",
    a: [
      "`rate=5r/s` nghĩa là mỗi IP được 1 request mỗi 200ms; `burst=10` cho phép dồn vượt thêm tối đa 10 request.",
      "<b>Có `nodelay`:</b> khoảng 11 request đầu (1 + 10 burst) được xử lý ngay tức thì; các request còn lại trong 30 request bị trả ngay `429 Too Many Requests`.",
      "<b>Bỏ `nodelay`:</b> 10 request nằm trong `burst` KHÔNG bị chặn 429 mà được xếp hàng chờ và thả qua đều đặn đúng nhịp 200ms/request (~2 giây mới xong hết burst); các request vượt quá `burst` vẫn trả 429 ngay."
    ],
    f: "Trong thực tế, khi nào nên bật `nodelay` và khi nào bỏ `nodelay`? Bật `nodelay` khi muốn web phản hồi nhanh cho cú bấm đột xuất ngắn (VD tải 1 trang gồm 8 API cùng lúc); bỏ `nodelay` khi muốn ép nhịp đều để bảo vệ DB yếu phía sau.",
    s: "Thiết kế cho hiệu năng tr.19"
  },
  {
    id: "p8", topic: "f09", kind: "Cơ bản",
    q: "Tóm tắt các mẫu hiệu năng mở rộng trong đề cương: Cache-Aside, Static Content Hosting, Claim Check, Competing Consumers, Async Request-Reply?",
    a: [
      "<b>Cache-Aside:</b> app tìm ở cache trước; trượt (miss) thì đọc DB rồi nạp vào cache; khi ghi thì cập nhật DB và xóa mục cache tương ứng.",
      "<b>Static Content Hosting:</b> đẩy file tĩnh (ảnh, CSS, JS) ra Object Storage/CDN để App Server chỉ lo xử lý động.",
      "<b>Claim Check:</b> tách payload lớn lưu ở Storage, chỉ gửi tham chiếu/đường dẫn qua hàng đợi.",
      "<b>Competing Consumers:</b> nhiều worker giống nhau cùng đọc chung một hàng đợi để chia tải, tăng throughput.",
      "<b>Asynchronous Request-Reply:</b> trả `202 Accepted` + URL tra trạng thái khi tác vụ xử lý lâu."
    ],
    f: "Hai lỗi hay gặp khi dùng Cache-Aside là gì? (1) Dữ liệu cũ (Stale data) nếu quên xóa cache khi cập nhật DB hoặc TTL quá dài; (2) Cache Stampede (khi 1 khóa hot vừa hết hạn TTL, hàng nghìn request cùng lao vào DB nạp lại cùng lúc).",
    s: "Đề cương tuần 5–6; Azure Cloud Design Patterns"
  }
);
