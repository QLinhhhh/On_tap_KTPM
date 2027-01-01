window.KTPM_DATA = window.KTPM_DATA || {};
window.KTPM_DATA.lessons = window.KTPM_DATA.lessons || [];

window.KTPM_DATA.lessons.push(
  {
    id: "f07",
    order: 7,
    shortTitle: "Mẫu thiết kế CSDL",
    title: "Các mẫu thiết kế Cơ sở dữ liệu",
    filename: "DB - Design pattern.pdf",
    oneLiner: "4 mẫu kiến trúc dữ liệu cốt lõi: tách đọc/ghi (CQRS), lưu chuỗi sự kiện (Event Sourcing), tăng tốc khóa phụ (Index Table) và chia ngang đa máy chủ (Sharding).",
    diagramKey: "d_f07",
    slides: [
      { src: "assets/slides/f07_p06.jpg", label: "Sơ đồ CQRS (Write DB → Read DB)" },
      { src: "assets/slides/f07_p13.jpg", label: "Sơ đồ Event Sourcing kết hợp CQRS" },
      { src: "assets/slides/f07_p17.jpg", label: "Index Table: Fact Table + Reference ID" },
      { src: "assets/slides/f07_p18.jpg", label: "Sharding định tuyến qua Shard Key" }
    ],
    concepts: [
      {
        name: "1. CQRS (Command Query Responsibility Segregation)",
        idea: "Tách riêng đường Ghi (INSERT chuẩn hóa vào Write DB) và đường Đọc (đọc thẳng Materialized View ở Read DB không cần JOIN nặng).",
        steps: [
          "Write DB và Read DB đồng bộ bất đồng bộ theo cơ chế Eventual Consistency (nhất quán sau cùng).",
          "Cho phép mở rộng (scale) và phân quyền bảo mật Đọc/Ghi độc lập."
        ],
        pros: "Hiệu suất cao, truy vấn đọc đơn giản, bảo mật tốt, tách biệt mối quan tâm.",
        cons: "Tăng độ phức tạp; không hợp hệ thống đòi hỏi nhất quán realtime tức thì (strong consistency)."
      },
      {
        name: "2. Event Sourcing",
        idea: "Không ghi đè trạng thái hiện tại; ghi nối tiếp (append-only) mọi sự kiện vào Event Store làm nguồn chân lý duy nhất.",
        steps: [
          "Giải quyết triệt để lỗi chuyển tiền: tách 'cập nhật số dư' và 'ghi log' thành 2 bước rời dễ gây mâu thuẫn ('Nên tin cái nào?').",
          "Luồng: Command → Domain Model → phát Event lưu Event Store → Event Handlers dựng lại Query DB."
        ],
        pros: "Trạng thái & lịch sử đồng bộ 100% · Ghi batch giảm tranh chấp · Time travel (xem trạng thái mọi thời điểm).",
        cons: "Có độ trễ bất đồng bộ · Khó xóa cứng (force delete) · Dữ liệu phình to liên tục."
      },
      {
        name: "3. Index Table",
        idea: "Tạo bảng chỉ mục theo khóa phụ (Town, LastName, phường/xã) để tránh quét toàn bộ bảng (vòng lặp for O(N)).",
        table: {
          headers: ["Cách triển khai", "Cấu trúc", "Ưu / Nhược"],
          rows: [
            ["Nhân bản full dữ liệu", "Bảng phụ sắp theo Secondary Key kèm trọn Customer Data", "+ Đọc 1 bước cực nhanh · − Tốn dung lượng & khó đồng bộ khi sửa"],
            ["Fact Table + Reference", "Fact Table giữ dữ liệu gốc; Index Table chỉ lưu Secondary Key → ID", "+ Nhẹ, sửa dữ liệu ở 1 chỗ · − Đọc cần 2 bước (Index → Fact)"]
          ]
        }
      },
      {
        name: "4. Sharding (Phân mảnh ngang)",
        idea: "Chia dữ liệu lớn theo chiều ngang ra nhiều máy chủ độc lập (Shard); ứng dụng dùng Shard Key định tuyến tới đúng shard.",
        table: {
          headers: ["Chiến lược Sharding", "Ưu điểm", "Nhược điểm"],
          rows: [
            ["Hash Sharding", "Băm Shard Key rải tải rất đều, tránh điểm nóng (hotspot)", "Khó truy vấn theo khoảng (range) và khó re-shard khi thêm máy"],
            ["Index / Range Sharding", "Truy vấn theo khoảng / vùng địa lý nhanh, dễ đặt gần user", "Dễ bị lệch tải (hotspot) nếu một khoảng đông đột biến"]
          ]
        }
      }
    ],
    oralQA: [
      {
        q: "Vì sao Event Sourcing giải quyết triệt để mâu thuẫn giữa số dư và lịch sử giao dịch?",
        a: "Vì không còn hai thao tác ghi tách rời nữa. Hệ thống chỉ ghi duy nhất chuỗi Event vào Event Store; số dư hiện tại được tính/chiếu trực tiếp từ chính chuỗi Event đó nên hai bên luôn khớp 100%."
      },
      {
        q: "Khi nào dùng Hash Sharding và khi nào dùng Range/Index Sharding?",
        a: "Chọn Hash Sharding khi cần rải tải đều tránh hotspot và chủ yếu truy vấn theo khóa chính xác. Chọn Range/Index Sharding khi hay truy vấn theo khoảng (ngày tháng, khu vực) hoặc muốn đặt dữ liệu gần người dùng."
      },
      {
        q: "CQRS và Event Sourcing khác nhau thế nào, sao hay đi cùng nhau?",
        a: "CQRS là tách mô hình Ghi và Đọc; Event Sourcing là lưu trạng thái bằng chuỗi Event bất biến. Ghép cặp cực hợp vì Event Store làm bên Ghi (Write) còn Event Handlers chiếu dữ liệu sang Materialized View làm bên Đọc (Read)."
      }
    ]
  },

  {
    id: "f08",
    order: 8,
    shortTitle: "Thiết kế cho Bảo mật",
    title: "Thiết kế cho Bảo mật & API Gateway",
    filename: "Thiết kế cho bảo mật - Design pattern (2).pdf",
    oneLiner: "Bảo mật phải được nhúng vào kiến trúc (Gatekeeper, Valet Key, Sidecar, API Gateway) thay vì để từng service tự lo dễ sót.",
    diagramKey: "d_f08",
    slides: [
      { src: "assets/slides/f08_p05.jpg", label: "Gatekeeper (vùng công khai vs Trusted Host)" },
      { src: "assets/slides/f08_p07.jpg", label: "Valet Key (3 bước Pre-signed URL)" },
      { src: "assets/slides/f08_p10.jpg", label: "Gatekeeper (cổng) vs Sidecar (từng phòng)" },
      { src: "assets/slides/f08_p11.jpg", label: "Không có Gateway vs Có API Gateway" }
    ],
    concepts: [
      {
        name: "1. Gatekeeper (Người gác cổng)",
        idea: "Đứng ở vùng công khai (DMZ), kiểm tra và làm sạch request từ Internet trước khi chuyển vào Trusted Host bên trong.",
        steps: [
          "Nguyên tắc sống còn: KHÔNG giữ khóa bí mật, KHÔNG chạm trực tiếp vào dữ liệu → bị chiếm vẫn chưa lộ lõi.",
          "Thực hành WAF: Nginx + ModSecurity + OWASP CRS chặn SQLi (' OR 1=1--) trả 403 (BLOCKING_PARANOIA 1–4 càng cao càng dễ chặn nhầm)."
        ],
        pros: "Thu hẹp tối đa bề mặt tấn công.",
        cons: "Tăng độ trễ; dễ thành điểm nghẽn → cần chạy nhiều instance."
      },
      {
        name: "2. Valet Key (Chìa khóa có hạn)",
        idea: "App Server cấp URL có chữ ký bí mật (hạn ngắn, 1 quyền, 1 file) để client upload/download thẳng lên Storage (S3/Blob/MinIO).",
        steps: [
          "Luồng 3 bước: (1) Xin quyền upload → (2) App Server trả URL đã ký (VD chỉ ghi, hết hạn 10 phút) → (3) Client đẩy thẳng lên Storage.",
          "Lưu ý bắt buộc: Đặt hạn ngắn, thu hồi được khi lộ và VẪN PHẢI kiểm tra định dạng/virus sau khi upload."
        ],
        pros: "Giải phóng băng thông App Server; tuân thủ quyền tối thiểu.",
        cons: "Cần quy trình quét/kiểm tra file hậu kiểm."
      },
      {
        name: "3. Sidecar (Thư ký riêng từng service)",
        idea: "Tiến trình chạy kèm ngay cạnh mỗi service để gánh bảo mật nội bộ (mTLS, kiểm tra service gọi, ghi log) thay code nghiệp vụ.",
        steps: [
          "Đổi chính sách bảo mật → chỉ cập nhật Sidecar (VD Envoy của Lyft), không sửa code nghiệp vụ.",
          "Phân biệt nhanh: Gatekeeper = bảo vệ ở cổng tòa nhà (ngoài → trong); Sidecar = thư ký riêng từng phòng (service ↔ service nội bộ)."
        ],
        pros: "Code chỉ lo nghiệp vụ, không phụ thuộc ngôn ngữ.",
        cons: "Thêm chút độ trễ; tốn thêm CPU/RAM trên mọi service."
      },
      {
        name: "4. Ba mẫu của API Gateway",
        idea: "Một cửa vào duy nhất ẩn cấu trúc nội bộ; tuyệt đối KHÔNG đặt logic nghiệp vụ ở Gateway.",
        table: {
          headers: ["Mẫu Gateway", "Mẹo nhớ", "Quan hệ & Công dụng"],
          rows: [
            ["Gateway Routing", "Chỉ đường", "1 req → 1 trong n service theo path/header L7 (hỗ trợ canary 90%/10%)"],
            ["Gateway Aggregation", "Gom lại", "1 req → gọi song song n service rồi gộp (cần timeout + trả một phần khi lỗi)"],
            ["Gateway Offloading", "Làm hộ", "n service → 1 gateway gánh TLS, JWT, rate limit, WAF, log, cache"]
          ]
        },
        note: "Thực tế kết hợp cả bộ: Gateway ở biên (Routing + Offloading) + Sidecar giữa các service + Valet Key cho file lớn."
      }
    ],
    oralQA: [
      {
        q: "Tại sao Gatekeeper tuyệt đối không được giữ khóa bí mật hay kết nối trực tiếp Database?",
        a: "Vì Gatekeeper tiếp xúc trực tiếp với Internet nên là lớp dễ bị tấn công nhất. Không giữ khóa và không chạm DB đảm bảo dù kẻ xấu chiếm được Gatekeeper cũng chưa lấy được dữ liệu trong vùng nội bộ."
      },
      {
        q: "Đã có API Gateway Offloading xác thực JWT và TLS rồi, vì sao vẫn cần Sidecar phía sau?",
        a: "Gateway chỉ bảo vệ biên ngoài từ Internet đi vào. Giao tiếp nội bộ giữa các microservice sau Gateway vẫn cần Sidecar để mã hóa mTLS và xác thực đúng service nào đang gọi service nào."
      },
      {
        q: "Khi dùng Valet Key upload thẳng lên S3/MinIO, có bỏ qua kiểm tra file được không?",
        a: "Không. Pre-signed URL chỉ giới hạn nơi ghi và thời hạn, không kiểm tra nội dung file; hệ thống vẫn phải kiểm tra định dạng, dung lượng và mã độc sau khi upload."
      }
    ]
  },

  {
    id: "f09",
    order: 9,
    shortTitle: "Hiệu năng & Chịu tải",
    title: "Thiết kế cho Hiệu năng & Chịu tải",
    filename: "Thiết kế cho hiệu năng & chịu tải - Design pattern.pdf",
    oneLiner: "Đối phó đỉnh tải gấp 10 lần công suất (11.11, đăng ký tín chỉ) bằng 3 nhóm: Hãm tốc độ · Xếp hàng · Đưa server lại gần.",
    diagramKey: "d_f09",
    slides: [
      { src: "assets/slides/f09_p07.jpg", label: "Throttling: 3 phản ứng tự vệ của Server" },
      { src: "assets/slides/f09_p12.jpg", label: "Queue-Based Load Leveling (50k → 5k/s)" },
      { src: "assets/slides/f09_p14.jpg", label: "Priority Queue (tách worker riêng)" },
      { src: "assets/slides/f09_p17.jpg", label: "Geode Pattern 3 tầng toàn cầu" }
    ],
    concepts: [
      {
        name: "1. Nhóm Hãm tốc độ: Throttling vs Rate Limiting",
        idea: "Throttling do Server tự vệ; Rate Limiting do bên gửi tự giảm tốc để không vượt hạn mức dịch vụ ngoài.",
        table: {
          headers: ["Tiêu chí", "Throttling", "Rate Limiting"],
          rows: [
            ["Ai làm?", "Bên nhận (Server)", "Bên gửi (Client / Job)"],
            ["Mục đích", "Tự vệ không sập khi quá tải", "Không vượt hạn mức dịch vụ đích, tránh bão 429"],
            ["Cách làm", "Từ chối (429/503), giảm tính năng phụ, hoặc hoãn", "Xếp hàng đợi + điều tốc gửi đều từng ít (VD 20/200ms)"]
          ]
        },
        note: "Thực hành Nginx: `rate=5r/s`, `burst=10 nodelay` → 10 req burst chạy ngay, dư trả 429. Bỏ `nodelay` → 10 req burst KHÔNG bị chặn mà xếp hàng chờ xả đều mỗi 200ms."
      },
      {
        name: "2. Queue-Based Load Leveling",
        idea: "Đặt hàng đợi ở giữa hứng đỉnh tải (50.000 đơn/s), service phía sau xử lý đều tay đúng công suất (5.000 đơn/s).",
        steps: [
          "Ví dụ đời thực: Phòng chờ săn vé concert ('Bạn ở vị trí 962') — chờ lâu nhưng web không sập.",
          "Công nghệ: RabbitMQ, Kafka, Azure Service Bus."
        ],
        pros: "Không sập lúc cao điểm; không cần mua thừa server cho 1 đêm sale.",
        cons: "Người dùng phải chờ bất đồng bộ; phải đặt giới hạn khi hàng đợi đầy."
      },
      {
        name: "3. Priority Queue",
        idea: "Chia việc theo mức ưu tiên để việc gấp (thanh toán, OTP) chạy trước việc thường (email khuyến mãi).",
        steps: [
          "Phải tách worker riêng cho mức thấp (VD 3 worker ưu tiên cao + 1 worker riêng ưu tiên thấp).",
          "Nếu dùng chung worker → việc thường bị bỏ đói chờ mãi (starvation). Phải định rõ tiêu chí thế nào là 'gấp'."
        ],
        pros: "Việc quan trọng không bị kẹt sau hàng loạt tác vụ nền.",
        cons: "Cần quy ước mức ưu tiên rõ và cấu hình tách worker."
      },
      {
        name: "4. Geode Pattern",
        idea: "Triển khai nhiều cụm giống hệt nhau khắp thế giới (Active-Active); user vào cụm gần nhất và 1 vùng sập vùng khác gánh.",
        steps: [
          "3 tầng: Edge toàn cầu (Front Door / CloudFront + Route53) → Compute đa vùng → Global Data đồng bộ đa vùng (Cosmos DB / DynamoDB Global Table).",
          "Chuỗi kết hợp toàn hệ thống: Geode → Throttling → Hàng đợi (Load Leveling / Priority) → Rate Limiting khi gọi dịch vụ ngoài."
        ],
        pros: "Ping thấp vì ở gần người dùng; chịu thảm họa cả vùng.",
        cons: "Đồng bộ dữ liệu đa vùng cực khó; chi phí chạy nhiều cụm cao."
      }
    ],
    oralQA: [
      {
        q: "Với Rate Limiting phía client, nếu client cố tình tự phá limit thì sao?",
        a: "Client-side Rate Limiting chỉ dùng cho job/client mình kiểm soát để tránh spam dịch vụ đối tác. Để chống client phá limit hay bot, Server bắt buộc vẫn phải bật Throttling bảo vệ."
      },
      {
        q: "Trong Priority Queue, tại sao không nên để tất cả mức ưu tiên dùng chung một nhóm worker?",
        a: "Vì lúc cao điểm, việc ưu tiên cao (OTP, thanh toán) đến liên tục sẽ chiếm 100% worker, làm việc ưu tiên thấp (email khuyến mãi) bị bỏ đói mãi không được xử lý."
      },
      {
        q: "Bỏ `nodelay` trong lệnh `limit_req zone=api burst=10 nodelay` của Nginx thay đổi hành vi thế nào?",
        a: "Có `nodelay` thì 10 request trong burst được xử lý ngay lập tức. Bỏ `nodelay` thì 10 request đó không bị báo lỗi 429 nhưng bị giữ xếp hàng và thả qua đều đúng nhịp `rate=5r/s` (mỗi 200ms 1 request)."
      }
    ]
  },

  {
    id: "f10",
    order: 10,
    shortTitle: "Triển khai & Tích hợp",
    title: "Thiết kế cho Triển khai & Tích hợp",
    filename: "Thiết kế cho tích hợp - Design pattern (1).pdf",
    oneLiner: "Thay dần và tích hợp khéo với hệ thống cũ (legacy) cùng đa nền tảng bằng BFF, Anti-Corruption Layer và Ambassador.",
    diagramKey: "d_f10",
    slides: [
      { src: "assets/slides/f10_p08.jpg", label: "BFF Web vs BFF Mobile (Lịch học)" },
      { src: "assets/slides/f10_p11.jpg", label: "Bảng dịch 4 khía cạnh của ACL" },
      { src: "assets/slides/f10_p14.jpg", label: "Ambassador đứng cạnh app cũ gọi cổng thanh toán" }
    ],
    concepts: [
      {
        name: "1. Backends for Frontends (BFF)",
        idea: "Mỗi loại giao diện (Mobile, Web, Watch, TV) có 1 backend riêng trả đúng các trường dữ liệu màn hình đó cần.",
        steps: [
          "VD Lịch học: BFF Mobile trả 3 trường gọn nhẹ; BFF Web trả đầy đủ lớp, tòa nhà, sức chứa, giảng viên.",
          "Nên dùng khi: giao diện khác biệt nhiều, mỗi giao diện 1 đội riêng, 1 màn hình gom nhiều service.",
          "Không cần khi: chỉ có 1 giao diện, các client giống nhau, hoặc chỉ cần gộp gọi chung (dùng Gateway Aggregation).",
          "Nguyên tắc sạch: BFF chỉ chứa logic giao diện; xác thực, phân quyền, rate limit để ở API Gateway."
        ],
        pros: "Tối ưu payload cho từng thiết bị; đội frontend tự chủ.",
        cons: "Thêm service vận hành, dễ trùng code giữa các BFF."
      },
      {
        name: "2. Anti-Corruption Layer (ACL — 'Để hiểu')",
        idea: "Lớp phiên dịch ngữ nghĩa giữa hệ mới và hệ cũ để thiết kế sạch của hệ mới không bị 'nhiễm' mô hình cũ.",
        steps: [
          "Dịch 4 thứ: Tên trường (`MaSV` → `studentId`) · Kiểu dữ liệu (`\"8,5\"` → `8.5`) · Mã trạng thái (`1` → `ACTIVE`) · Định dạng & cách gọi (XML cũ → REST JSON).",
          "Hệ cũ đổi trường (VD `customer` → `address`) → chỉ sửa ACL, hệ mới giữ nguyên 100%."
        ],
        pros: "Giữ hệ mới sạch; không phải sửa code hệ cũ.",
        cons: "Thêm độ trễ & vận hành; nguyên tắc cứng: CHỈ dịch, không nhét nghiệp vụ."
      },
      {
        name: "3. Ambassador ('Để gọi')",
        idea: "Proxy đặt cùng máy ngay cạnh ứng dụng (đặc biệt app cũ không sửa được code) để lo việc kết nối đi ra ngoài.",
        steps: [
          "Làm thay app: Gắn API key · Mã hóa mTLS · Retry khi mạng chập chờn · Timeout · Ghi log & đo độ trễ.",
          "Triển khai dạng sidecar (1-1 với app) hoặc daemon dùng chung cho nhiều process trên cùng host.",
          "Lưu ý an toàn: Chỉ bật Retry trong Ambassador cho các thao tác có tính Idempotent."
        ],
        pros: "Nâng cấp kết nối hiện đại không sửa code app cũ; đội hạ tầng quản lý riêng.",
        cons: "Thêm 1 chặng nên tăng nhẹ độ trễ."
      },
      {
        name: "4. Bảng phân biệt 4 cặp cực dễ nhầm",
        idea: "Thuộc lòng 4 dòng này là xử lý gọn hầu hết câu hỏi vấn đáp bài Tích hợp.",
        table: {
          headers: ["Cặp dễ nhầm", "Khác nhau cốt lõi"],
          rows: [
            ["Ambassador vs Sidecar", "Sidecar = 'CHẠY Ở ĐÂU' (process tách riêng cùng instance cho mọi việc phụ) · Ambassador = 'LÀM VIỆC GÌ' (proxy gọi ra ngoài)"],
            ["Ambassador vs ACL", "Ambassador = 'ĐỂ GỌI' (API key, mTLS, retry — đã hiểu nhau) · ACL = 'ĐỂ HIỂU' (dịch tên trường, kiểu, mã)"],
            ["BFF vs Gateway Aggregation", "Aggregation chỉ gộp nhiều lời gọi thành 1 · BFF tách backend riêng theo từng loại client"],
            ["ACL vs API Gateway", "Gateway lo cửa vào (xác thực, định tuyến) · ACL dịch mô hình và ngữ nghĩa giữa hai hệ"]
          ]
        }
      }
    ],
    oralQA: [
      {
        q: "Tại sao nói 'Ambassador thường chạy dạng sidecar, nhưng sidecar gom log thì không phải Ambassador'?",
        a: "Vì Sidecar là mô hình triển khai (container/process chạy kèm mỗi instance cho mọi việc phụ như log, giám sát, mạng), còn Ambassador là vai trò proxy chuyên lo kết nối đi ra ngoài (TLS, API key, retry)."
      },
      {
        q: "Tại sao không được viết thêm logic nghiệp vụ của hệ mới vào bên trong Anti-Corruption Layer?",
        a: "ACL chỉ là lớp phiên dịch tạm thời giúp sống chung với hệ cũ. Nếu nhét nghiệp vụ vào ACL thì sau này khi thay thế hoàn toàn và tắt hệ cũ, ta không thể gỡ bỏ sạch ACL được."
      }
    ]
  },

  {
    id: "f11",
    order: 11,
    shortTitle: "Thiết kế cho Độ tin cậy",
    title: "Thiết kế cho Độ tin cậy (Reliability)",
    filename: "Thiết kế cho độ tin cậy - Design pattern.pdf",
    oneLiner: "Bảo mật chặn kẻ xấu bên ngoài; Độ tin cậy giúp hệ thống chịu được lỗi của chính nó qua 4 tuyến: Retry → Circuit Breaker → Bulkhead → Health Check.",
    diagramKey: "d_f11",
    slides: [
      { src: "assets/slides/f11_p05.jpg", label: "3 chiến lược Retry & bẫy 3 × 3 = 9" },
      { src: "assets/slides/f11_p07.jpg", label: "Circuit Breaker 3 trạng thái" },
      { src: "assets/slides/f11_p10.jpg", label: "Bulkhead tách khoang Học phí vs Lịch học" },
      { src: "assets/slides/f11_p12.jpg", label: "Health Endpoint Monitoring 4 bước" }
    ],
    concepts: [
      {
        name: "1. Retry (Thử lại)",
        idea: "Tự động gọi lại khi gặp lỗi thoáng qua (mạng chập chờn, service tạm bận) với khoảng chờ tăng dần và giới hạn số lần.",
        steps: [
          "3 chiến lược: Lỗi không tạm thời/nghiệp vụ (sai mật khẩu) → Hủy luôn · Lỗi hiếm cực ngắn → Thử ngay · Mạng chập chờn/bận → Chờ tăng dần (1s, 2s, 4s... phổ biến nhất).",
          "Bắt buộc: Chỉ retry thao tác Idempotent; tránh Retry chồng nhiều tầng (App 3 × API 3 = 9 lần đánh sập DB đang chậm)."
        ],
        pros: "Ẩn lỗi thoáng qua với người dùng; sẵn có ở Polly, Resilience4j, Azure SDK.",
        cons: "Nguy hiểm nếu thao tác không idempotent hoặc gây bão retry."
      },
      {
        name: "2. Circuit Breaker (Cầu dao điện)",
        idea: "Ngắt mạch khi service đích lỗi kéo dài để báo lỗi/trả Fallback ngay thay vì treo luồng chờ 30s timeout.",
        steps: [
          "Closed (đếm lỗi) → vượt ngưỡng → Open (trả lỗi/fallback ngay, chạy timer) → hết timer → Half-Open (thử vài req: ổn → Closed; lỗi → Open).",
          "Phối hợp chuẩn: Mạch đã Open thì Retry dừng ngay · Mỗi service đích 1 breaker riêng · KHÔNG tính lỗi nghiệp vụ (4xx / ignore) để mở mạch."
        ],
        pros: "Báo lỗi nhanh (fail fast), cho service hỏng thời gian hồi phục.",
        cons: "Không tự sửa service hỏng; bắt buộc có phương án dự phòng (Fallback)."
      },
      {
        name: "3. Bulkhead (Vách ngăn khoang tàu)",
        idea: "Chia tài nguyên nội bộ (connection pool, thread pool, CPU/RAM pod, queue) thành từng khoang riêng để lỗi không lan dây chuyền.",
        steps: [
          "VD Cổng đăng ký: Khoang Học phí nghẽn 10/10 kết nối nhưng khoang Lịch học (2/10) vẫn hoạt động bình thường."
        ],
        pros: "Khoanh vùng sự cố, giữ sống các chức năng khỏe mạnh.",
        cons: "Tốn tài nguyên hơn dùng chung; chia theo nghiệp vụ, tránh chia quá vụn."
      },
      {
        name: "4. Health Endpoint Monitoring",
        idea: "Mở `/health` để công cụ ngoài (LB, K8s) hỏi định kỳ: 200 OK giữ lại, 503 tạm loại khỏi luồng request.",
        table: {
          headers: ["Endpoint", "Kiểm tra gì?", "Khi lỗi sẽ làm gì?"],
          rows: [
            ["/health/live (Liveness)", "App còn chạy không? (TUYỆT ĐỐI KHÔNG gọi DB!)", "Khởi động lại (restart) app"],
            ["/health/ready (Readiness)", "Sẵn sàng phục vụ chưa? (Kiểm tra DB, phụ thuộc bắt buộc)", "Trả 503 → tạm ngừng gửi traffic"]
          ]
        },
        note: "Chi phí ẩn: 50 instance × 3 công cụ × 12 lần/phút = 1.800 req/phút! Tối ưu bằng: kiểm tra nhẹ có timeout · cache kết quả chạy nền · tần suất vừa đủ · giảm nơi hỏi trùng · bảo vệ endpoint tránh lộ thông tin."
      },
      {
        name: "5. Phân biệt nhanh 4 cặp kinh điển",
        idea: "Mẹo nhớ 1 câu: Retry = thử lại · Breaker = cầu dao · Bulkhead = vách ngăn · Health = khám định kỳ.",
        table: {
          headers: ["Cặp dễ nhầm", "Khác nhau cốt lõi"],
          rows: [
            ["Retry vs Circuit Breaker", "Retry tin lỗi sẽ qua nên gọi lại · Breaker thấy lỗi kéo dài nên ngừng gọi"],
            ["Circuit Breaker vs Bulkhead", "Breaker ngừng gọi service hỏng · Bulkhead giới hạn tài nguyên nội bộ từng nhóm"],
            ["Health Endpoint vs Breaker", "Health check do công cụ ngoài hỏi định kỳ · Breaker nằm ngay trên lời gọi thật"],
            ["Bulkhead vs Throttling", "Throttling chặn request từ ngoài vào · Bulkhead chia tài nguyên bên trong"]
          ]
        }
      }
    ],
    oralQA: [
      {
        q: "Tại sao tuyệt đối không để `/health/live` gọi kiểm tra Database?",
        a: "Vì lỗi `/health/live` khiến Kubernetes restart container ứng dụng. Nếu DB tạm chậm mà live gọi DB thì toàn bộ app vốn đang khỏe sẽ bị restart oan hàng loạt. Kiểm tra DB phải đặt ở `/health/ready`."
      },
      {
        q: "Trong demo Resilience4j, vì sao lỗi nghiệp vụ (`/backendA/ignore`) không được tính để mở Circuit Breaker?",
        a: "Lỗi nghiệp vụ (sai đầu vào, không đủ tiền) cho thấy service đích vẫn chạy bình thường. Nếu tính vào failure threshold thì vài user nhập sai sẽ làm nhảy cầu dao chặn toàn bộ người dùng khác."
      }
    ]
  }
);
