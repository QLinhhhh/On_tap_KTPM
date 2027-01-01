window.KTPM_DATA = window.KTPM_DATA || {};
window.KTPM_DATA.lessons = window.KTPM_DATA.lessons || [];

window.KTPM_DATA.lessons.push(
  {
    id: "f01",
    order: 1,
    shortTitle: "Giới thiệu KTPM",
    title: "Giới thiệu về Kiến trúc phần mềm",
    filename: "1-Introduction to SA.pdf",
    oneLiner: "Kiến trúc là tập các quyết định thiết kế nền tảng (khó thay đổi) nhằm đáp ứng yêu cầu chức năng và thuộc tính chất lượng.",
    diagramKey: "d_f01",
    slides: [
      { src: "assets/slides/f01_p14.jpg", label: "Biểu đồ Architecture Debt (Design Stamina)" },
      { src: "assets/slides/f01_p18.jpg", label: "Cộng tác 2 chiều Architect ↔ Developer" }
    ],
    concepts: [
      {
        name: "Bản chất & 4 trụ cột KTPM",
        idea: "Trừu tượng hóa cấu trúc và tương tác giữa các thành phần để suy luận và tiến hóa hệ thống.",
        steps: [
          "4 trụ cột (Richards & Ford): Cấu trúc (Structure) · Thuộc tính chất lượng (-ilities) · Quyết định kiến trúc · Nguyên tắc thiết kế.",
          "Các định nghĩa kinh điển: Taylor (quyết định thiết kế chính), Len Bass (tập cấu trúc + phần tử + quan hệ), IEEE (tổ chức nền tảng), Ralph Johnson (\"the important stuff\")."
        ],
        note: "Kiến trúc hỗ trợ thuộc tính chất lượng, nhưng cài đặt (implementation) kém có thể xóa sạch lợi ích đó."
      },
      {
        name: "Tại sao KTPM quan trọng?",
        idea: "Quyết định khả năng chịu tải, tốc độ sửa đổi và cách tổ chức đội ngũ lâu dài.",
        steps: [
          "Cô lập thay đổi trong phạm vi nhỏ (method, class, package) và dự đoán tác động trước khi sửa.",
          "Là ngôn ngữ giao tiếp chung giữa khách hàng, PM, lập trình viên và ảnh hưởng cấu trúc nhóm (Conway's Law).",
          "Nợ kiến trúc (Design Stamina): Không thiết kế chỉ nhanh dưới đường Design Payoff Line (dự án siêu ngắn); vượt ngưỡng này chỉ thiết kế tốt mới tăng trưởng bền."
        ]
      },
      {
        name: "Yêu cầu chức năng (FR) vs Thuộc tính chất lượng (QA)",
        idea: "Yêu cầu chức năng KHÔNG quyết định kiến trúc — chính QA và ràng buộc mới định hình kiến trúc.",
        table: {
          headers: ["Loại yêu cầu", "Ý nghĩa", "Cách kiến trúc thỏa mãn"],
          rows: [
            ["Chức năng (FR)", "Hệ thống làm gì? (What)", "Gán trách nhiệm vào các phần tử (1 tập FR có vô số kiến trúc)"],
            ["Thuộc tính chất lượng (QA)", "Làm tốt cỡ nào? (How well)", "Thông qua các cấu trúc kiến trúc (Structures)"],
            ["Ràng buộc (Constraints)", "Giới hạn cố định có sẵn", "Chấp nhận các quyết định có trước"]
          ]
        },
        note: "VD nút Sign up: mở form = Chức năng; mở nhanh không (Performance), dễ dùng không (Usability), ít sập không (Availability) = QA."
      },
      {
        name: "Vai trò Kiến trúc sư phần mềm",
        idea: "Không vẽ xong rồi 'ném qua tường' cho Dev, mà đồng hành hai chiều qua Leadership và Mentoring.",
        steps: [
          "5 vai trò: Nắm Architectural Drivers · Thiết kế kiến trúc · Quản lý rủi ro kỹ thuật · Lãnh đạo kỹ thuật · Đảm bảo chất lượng.",
          "3 nhóm kỹ năng: Kỹ thuật · Kỹ năng mềm · Kiến thức miền nghiệp vụ.",
          "Phân biệt phạm vi: System · Data · Security · Enterprise Architecture."
        ]
      }
    ],
    oralQA: [
      {
        q: "Tại sao nói yêu cầu chức năng KHÔNG quyết định kiến trúc phần mềm?",
        a: "Vì cùng một bộ chức năng có thể viết kiểu Monolith, Layered hay Microservices đều chạy đúng. Điều ép ta tách lớp, phân tán hay chọn mẫu kiến trúc chính là thuộc tính chất lượng (hiệu năng, mở rộng, bảo mật, sẵn sàng) và ràng buộc."
      },
      {
        q: "Dùng Agile rồi có cần thiết kế kiến trúc nữa không?",
        a: "Có. Theo Design Stamina Hypothesis, không có thiết kế tốt hệ thống sẽ sớm kẹt cứng vì nợ kiến trúc. Trong Agile, kiến trúc tiến hóa theo vòng lặp thay vì chốt cứng 100% từ đầu, nhưng vẫn phải bám sát các Architectural Drivers."
      },
      {
        q: "7 câu hỏi thực tế nhận diện nhanh các thuộc tính chất lượng?",
        a: "Bao nhiêu user / trễ bao lâu (Performance) · Tăng 10K→15K cắm thêm máy được không (Scalability) · Tháng down mấy lần (Availability) · Đăng nhập/mã hóa/nhiều tầng (Security) · Nối Momo/Grab (Integrability) · Đổi thuật toán sửa mấy mô-đun (Modifiability) · Menu/mobile/autocomplete (Usability)."
      }
    ]
  },

  {
    id: "f02",
    order: 2,
    shortTitle: "Thuộc tính chất lượng",
    title: "Thuộc tính chất lượng & Các chiến thuật (Tactics)",
    filename: "2-Quality%20Attributes-v2.5.pdf",
    oneLiner: "Các thuộc tính chất lượng luôn đánh đổi nhau; mỗi thuộc tính đạt được nhờ các nhóm chiến thuật (tactics) cụ thể.",
    diagramKey: "d_f02",
    slides: [
      { src: "assets/slides/f02_p05.jpg", label: "Đánh đổi Security vs Performance" },
      { src: "assets/slides/f02_p15.jpg", label: "Continuous Delivery vs Continuous Deployment" }
    ],
    concepts: [
      {
        name: "Đánh đổi (Trade-off)",
        idea: "Tăng một thuộc tính thường làm giảm thuộc tính khác — không có kiến trúc tối ưu mọi mặt.",
        steps: [
          "VD kinh điển: Màn hình 'Verifying you are human' của Cloudflare tăng Security chống bot nhưng giảm Performance (chờ thêm vài giây) và Usability."
        ]
      },
      {
        name: "Tính sẵn sàng (Availability)",
        idea: "Công thức A = MTBF / (MTBF + MTTR) — tăng thời gian chạy ổn và giảm tối đa thời gian phục hồi.",
        steps: [
          "Chuỗi sự cố: Fault (lỗi tiềm ẩn) → Error (trạng thái sai) → Failure (ngừng phục vụ). Mốc nhớ: 99% ≈ 3 ngày 15.6h down/năm · 99.99% ≈ 52 phút 34s/năm.",
          "Phát hiện lỗi: Monitor (Ping/Echo, Heartbeat, Timestamp) · Checksum, Voting · Exception Handling · Log Analysis.",
          "Ngăn ngừa lỗi: Quy trình dev & kiểm thử chặt · Hạ tầng phần cứng tốt · Thiết kế tốt."
        ],
        table: {
          headers: ["Chiến thuật phục hồi", "Cách hoạt động", "Đánh đổi"],
          rows: [
            ["Active (Hot restart)", "Mọi bản sao cùng xử lý sự kiện, dùng 1 kết quả", "Chuyển đổi gần 0s · Tốn tài nguyên nhất"],
            ["Passive (Warm)", "Bản chính xử lý rồi đồng bộ trạng thái sang bản phụ", "Cân bằng chi phí và thời gian chuyển"],
            ["Cold Spare", "Máy dự phòng tắt, chỉ khởi động khi bản chính lỗi", "Rẻ nhất · MTTR lâu nhất"]
          ]
        }
      },
      {
        name: "Khả năng triển khai (Deployability)",
        idea: "Rút ngắn an toàn khoảng thời gian đưa code tới người dùng qua 4 môi trường: Dev → Integration → Staging → Production.",
        steps: [
          "Continuous Delivery: Tự động tới Staging, cần duyệt thủ công (Manual approval) mới lên Production.",
          "Continuous Deployment: Tự động hoàn toàn xuyên thẳng lên Production.",
          "Chiến thuật: Triển khai từng phần (Canary/Rolling) · CI/CD, IaC, Container · Rollback nhanh · Quản lý & test Deployment script như code · Quản lý nhiều phiên bản dịch vụ · Feature Flags (bật/tắt tính năng động không sửa code)."
        ]
      },
      {
        name: "Tích hợp · Thay đổi · Hiệu năng · An ninh",
        idea: "Nhớ nhanh các từ khóa chiến thuật cốt lõi cho từng thuộc tính.",
        table: {
          headers: ["Thuộc tính", "Chiến thuật chính (Tactics)"],
          rows: [
            ["Integrability (Tích hợp)", "Đóng gói · Thành phần trung gian · Chuẩn phổ biến · Discovery services · Orchestration"],
            ["Modifiability (Thay đổi)", "Giảm kích thước mô-đun · Tăng Cohesion · Giảm Coupling (đóng gói, trung gian) · Late Binding (danh bạ, đa hình OOP)"],
            ["Performance (Hiệu năng)", "Quản lý request (Queue, Priority) · Giảm overhead (bớt chuẩn hóa thừa, truyền nhận, đọc/ghi) · Tăng xử lý đồng thời (thêm tài nguyên, nhiều bản sao dữ liệu)"],
            ["Security (An ninh)", "6 khía cạnh: CIA + Auth/Authz/Nonrepudiation. Phát hiện (IDS, DoS, toàn vẹn, trễ) & Chống (Xác thực, Kiểm quyền, DMZ, Mã hóa)"]
          ]
        }
      }
    ],
    oralQA: [
      {
        q: "Phân biệt Continuous Delivery và Continuous Deployment?",
        a: "Cả hai đều tự động CI và triển khai lên Staging. Continuous Delivery dừng ở bước duyệt thủ công (Manual approval) trước khi lên Production, còn Continuous Deployment tự động hoàn toàn lên Production."
      },
      {
        q: "Feature Flags giúp ích gì cho Deployability?",
        a: "Cho phép đẩy code mới lên Production nhưng tắt tính năng, bật dần cho một nhóm nhỏ người dùng; nếu có lỗi chỉ cần tắt cờ ngay mà không cần rollback hay build lại."
      },
      {
        q: "Tại sao cần High Cohesion và Low Coupling để tăng Modifiability?",
        a: "Cohesion cao gom các chức năng liên quan vào cùng một mô-đun (sửa 1 nghiệp vụ chỉ mở 1 chỗ); Coupling thấp giảm sự phụ thuộc giữa các mô-đun (sửa chỗ này không kéo hỏng chỗ khác)."
      }
    ]
  },

  {
    id: "f03",
    order: 3,
    shortTitle: "5 Kiểu kiến trúc",
    title: "Một số kiểu kiến trúc (Architecture Styles)",
    filename: "3-Kieu kien truc (1).pdf",
    oneLiner: "Style mô tả hình thái tổng quát toàn hệ thống (Pattern chi tiết hơn cho 1 vấn đề cụ thể). Nắm chắc 5 kiểu kinh điển và 2 topology của EDA.",
    diagramKey: "d_f03",
    slides: [
      { src: "assets/slides/f03_p06.jpg", label: "Layered: Logic vs 1/2/3-tier vật lý" },
      { src: "assets/slides/f03_p08.jpg", label: "Pipeline: Pipes & Filters" },
      { src: "assets/slides/f03_p12.jpg", label: "Microkernel: Core + Plug-ins" },
      { src: "assets/slides/f03_p17.jpg", label: "Service-Based + API Layer" },
      { src: "assets/slides/f03_p21.jpg", label: "EDA Broker: Purchasing Book" },
      { src: "assets/slides/f03_p23.jpg", label: "EDA Mediator: Purchasing Book (5 STEP)" }
    ],
    concepts: [
      {
        name: "1. Layered Architecture (Phân lớp)",
        idea: "Chia hệ thống thành các lớp ngang theo kỹ thuật: Presentation → Business → Persistence → Database.",
        steps: [
          "Lớp là khái niệm LOGIC; khi triển khai vật lý có thể gộp thành 1-tier, 2-tier (App + DB) hoặc 3-tier.",
          "Tương tác giữa các lớp có thể 1 chiều hoặc 2 chiều, đóng (strict) hoặc mở (open)."
        ],
        pros: "Đơn giản, tách biệt mối quan tâm rõ ràng.",
        cons: "Dễ dính Anti-pattern Architecture Sinkhole (≥ 80% request qua lớp chỉ forward không xử lý → nên bỏ lớp)."
      },
      {
        name: "2. Pipeline Architecture (Pipes & Filters)",
        idea: "Chuỗi các bộ xử lý độc lập không trạng thái (Filter) nối nhau bằng kênh truyền một chiều điểm-điểm (Pipe).",
        steps: [
          "Ví dụ 1 — Trình biên dịch: Tokenization → Syntax → Semantic → IR → Optimization → Machine code.",
          "Ví dụ 2 — ETL: Extract (SQL/NoSQL/SaaS/XML) → Staging/Transform → Load (Data Warehouse) → Analytics."
        ],
        pros: "Dễ thay đổi, tái sử dụng filter, mở rộng (scalability) tốt.",
        cons: "Không phù hợp tương tác hai chiều phức tạp theo yêu cầu người dùng."
      },
      {
        name: "3. Microkernel Architecture (Plug-in)",
        idea: "Nhân lõi tối thiểu (Core System) + các Plug-in chuyên sâu có thể tự thêm/gỡ sau khi cài đặt (kể cả bởi người dùng).",
        steps: [
          "UI có thể là lớp riêng hoặc cũng chia UI Core + UI Plug-in.",
          "Plug-in có thể gắn nội bộ hoặc chạy phân tán giao tiếp qua REST API.",
          "Ví dụ: Chrome, Firefox, Eclipse, NetBeans, Hệ điều hành, Game engines."
        ],
        pros: "Mở rộng tính năng cực linh hoạt, tái sử dụng cao.",
        cons: "Thiết kế giao diện Core–Plugin khó; rủi ro từ plugin bên thứ 3."
      },
      {
        name: "4. Service-Based Architecture",
        idea: "Kiến trúc lai giữa Monolith và Microservices: UI → [API Layer] → vài Domain Service hạt thô → 1 Shared Database.",
        steps: [
          "Tách dịch vụ theo miền nghiệp vụ để deploy/scale độc lập hơn Monolith.",
          "Giữ chung 1 Database nên tránh được giao dịch phân tán phức tạp như Microservices."
        ],
        pros: "Cân bằng tốt giữa tính linh hoạt và sự đơn giản vận hành.",
        cons: "Database dùng chung dễ thành điểm coupling khi đổi schema và điểm nghẽn khi tải lớn."
      },
      {
        name: "5. Event-Driven Architecture (EDA)",
        idea: "Giao tiếp bất đồng bộ qua Event Broker/Topics (khác Request-Based đồng bộ qua Request Orchestrator).",
        table: {
          headers: ["Tiêu chí", "Broker Topology (Phi tập trung)", "Mediator Topology (Tập trung)"],
          rows: [
            ["Cơ chế", "Không bộ điều phối; Processor tự phát Processing Event nối dây chuyền", "Event Mediator nhận từ Queue rồi điều phối theo từng STEP tuần tự"],
            ["VD Mua sách", "PlaceOrder → order-created fan-out tới Payment, Inventory, Notify...", "Mediator chạy Step 1 (Create) → Step 2 → Step 3 → Step 4 → Step 5"],
            ["Ưu / Nhược", "+ Nhanh, decoupling tối đa · − Khó theo dõi trạng thái & rollback lỗi", "+ Kiểm soát luồng & lỗi chặt · − Mediator dễ thành điểm nghẽn"]
          ]
        }
      }
    ],
    oralQA: [
      {
        q: "Architecture Sinkhole là gì và dấu hiệu nhận biết?",
        a: "Là anti-pattern khi request đi qua một lớp nhưng lớp đó không xử lý gì mà chỉ forward sang lớp sau. Nếu ≥ 80% request qua lớp chỉ forward, cần xem xét loại bỏ lớp đó hoặc mở kết nối trực tiếp."
      },
      {
        q: "Khi nào chọn Broker Topology và khi nào chọn Mediator Topology trong EDA?",
        a: "Chọn Broker khi luồng sự kiện đơn giản, cần hiệu năng và decoupling tối đa. Chọn Mediator khi quy trình có nhiều bước phụ thuộc thứ tự và cần kiểm soát lỗi, bù trừ (rollback) hay theo dõi trạng thái toàn cục."
      },
      {
        q: "Service-Based khác Microservices ở điểm cốt lõi nào?",
        a: "Service-Based tách các domain service hạt thô nhưng thường vẫn dùng chung một Database duy nhất (và UI nguyên khối), giúp giữ ACID transaction đơn giản thay vì mỗi service một DB riêng như Microservices."
      }
    ]
  },

  {
    id: "f04",
    order: 4,
    shortTitle: "5 Design Patterns gốc",
    title: "Tổng quan 5 Design Patterns (Azure Architecture)",
    filename: "4-Design patterns.pdf",
    oneLiner: "5 sơ đồ chuẩn từ Azure Architecture Center làm nền tảng cho các bài Bảo mật, Hiệu năng, Tích hợp và Độ tin cậy.",
    diagramKey: "d_f04",
    slides: [
      { src: "assets/slides/f04_p02.jpg", label: "Anti-Corruption Layer" },
      { src: "assets/slides/f04_p03.jpg", label: "Backend for Frontend (BFF)" },
      { src: "assets/slides/f04_p04.jpg", label: "Circuit Breaker (UML State Machine)" },
      { src: "assets/slides/f04_p05.jpg", label: "Queue-Based Load Leveling" },
      { src: "assets/slides/f04_p06.jpg", label: "Rate Limiting" }
    ],
    concepts: [
      {
        name: "Tóm tắt 5 mẫu cốt lõi",
        idea: "Mỗi mẫu giải quyết dứt điểm một điểm đau kinh điển trong hệ thống phân tán.",
        table: {
          headers: ["Mẫu", "Ý tưởng trên sơ đồ", "Mục tiêu chính"],
          rows: [
            ["Anti-Corruption Layer", "Đặt lớp dịch hai chiều giữa Subsystem A (mới) và Subsystem B + DB (cũ)", "Ngăn hệ mới bị 'nhiễm' thiết kế cũ"],
            ["Backend for Frontend", "Tách General API thành Mobile BFF và Desktop BFF sau Perimeter", "Bỏ nút thắt API Team, tối ưu từng client"],
            ["Circuit Breaker", "Máy trạng thái UML: Closed → Open (timer) → Half-Open", "Báo lỗi nhanh, tránh treo luồng chờ timeout"],
            ["Queue-Based Load Leveling", "Biểu đồ đầu vào nhấp nhô → Message Queue → xử lý đều đặn", "Làm phẳng đỉnh tải, tránh sập service"],
            ["Rate Limiting", "Phễu điều tiết đứng giữa Client và Upstream", "Kiểm soát tốc độ gọi đúng hạn mức"]
          ]
        }
      },
      {
        name: "Chi tiết máy trạng thái Circuit Breaker (UML)",
        idea: "Bắt buộc thuộc lòng điều kiện chuyển giữa 3 trạng thái khi đi thi vấn đáp.",
        steps: [
          "Closed: Reset failure counter; thành công trả kết quả, lỗi tăng bộ đếm → chạm Failure threshold thì sang Open.",
          "Open: Bật timeout timer; mọi lệnh gọi trả lỗi ngay (fail fast) → hết timer thì sang Half-Open.",
          "Half-Open: Reset success counter; thử request → đủ ngưỡng thành công (Success count threshold) quay về Closed; chỉ cần 1 lỗi lập tức quay lại Open."
        ]
      }
    ],
    oralQA: [
      {
        q: "Tại trạng thái Closed, vì sao hành động vào trạng thái (entry) là `reset failure counter`?",
        a: "Để xóa bộ đếm lỗi từ sự cố cũ ngay khi mạch phục hồi đóng lại, tránh việc chỉ một lỗi mới cộng dồn vào lỗi cũ làm nhảy mạch sai."
      },
      {
        q: "Trong sơ đồ BFF, ngoài tối ưu dữ liệu, BFF còn giải quyết vấn đề tổ chức nào?",
        a: "Xóa nút thắt ở API Team dùng chung: trước đó cả Mobile Team và Web Team đều phải chờ 1 đội API sửa General Purpose API; với BFF mỗi đội giao diện tự chủ BFF của mình."
      }
    ]
  },

  {
    id: "f05",
    order: 5,
    shortTitle: "Thiết kế kiến trúc",
    title: "Phương pháp Thiết kế Kiến trúc (ADD, Microsoft & Phân lớp)",
    filename: "5-Designing Architecture.pdf",
    oneLiner: "Quy trình thiết kế kiến trúc lặp có hệ thống: ADD 8 bước (SEI/CMU), Microsoft 5 bước và 9 bước thiết kế ứng dụng phân lớp.",
    diagramKey: "d_f05",
    slides: [
      { src: "assets/slides/f05_p05.jpg", label: "Lưu đồ 8 bước ADD (SEI/CMU)" },
      { src: "assets/slides/f05_p08.jpg", label: "Chu trình 5 bước của Microsoft" },
      { src: "assets/slides/f05_p15.jpg", label: "Các vấn đề an ninh theo tầng" },
      { src: "assets/slides/f05_p20.jpg", label: "Lớp dịch vụ & Cross-Cutting Concerns" }
    ],
    concepts: [
      {
        name: "1. Phương pháp ADD (Attribute-Driven Design)",
        idea: "Phương pháp lặp do SEI/CMU đề xuất (v1–v3), kết hợp 3 chiến lược: Phân rã · Thỏa mãn ASR · Generate & Test.",
        steps: [
          "5 Đầu vào: Design objectives · Primary FR · Quality attribute scenarios · Constraints · Concerns.",
          "Vòng lặp 8 bước: (1) Review inputs → (2) Đặt mục tiêu vòng lặp & chọn input → (3) Chọn phần tử cần phân rã → (4) Chọn styles/patterns/tactics phù hợp → (5) Khởi tạo phần tử, gán trách nhiệm & giao diện → (6) Phác thảo views & ghi quyết định → (7) Phân tích & rà soát mục tiêu → (8) Tinh chỉnh (lặp lại B2 nếu cần)."
        ]
      },
      {
        name: "2. Phương pháp của Microsoft (5 bước)",
        idea: "Bước 1 xác định mục tiêu & điểm dừng, gắn hai chiều với vòng lặp thực dụng B2 → B3 → B4 → B5.",
        steps: [
          "B1 Architecture Objectives: Prototype hay hệ thật? Ai đọc bản thiết kế? Ràng buộc là gì? (Xác định khi nào dừng).",
          "B2 Key Scenarios: Hoạt cảnh rộng hơn use case; ưu tiên nơi có rủi ro/mơ hồ, trade-off QA, nghiệp vụ cốt lõi.",
          "B3 Application Overview: Loại ứng dụng, ràng buộc triển khai, kiểu kiến trúc, công nghệ + vẽ phác thảo tổng thể.",
          "B4 Key Issues: Điểm dễ lỗi khi đổi công nghệ/bên thứ 3 + rà soát an ninh dọc mọi tầng (Browser → Firewall → Web → App → DB).",
          "B5 Candidate Solutions: Lập bản mẫu, dùng Architectural Spikes (thử nghiệm kỹ thuật nhỏ kiểm chứng rủi ro), đánh giá lại bằng Key Scenarios."
        ]
      },
      {
        name: "3. Thiết kế Ứng dụng Phân lớp (9 bước trọng tâm)",
        idea: "Không chia lớp máy móc — cân bằng tính linh hoạt với hiệu năng, đặt luật tương tác và tách Cross-Cutting.",
        steps: [
          "Chiến lược & số lớp: Chia logic thuần (gọi trực tiếp nhanh) vs tách vật lý (cần giao thức mạng). Thêm Services Layer khi mở cho External Systems.",
          "Khi nào gộp lớp: Ít luật nghiệp vụ → gộp Business + Presentation; chỉ đọc Web Service hiển thị → gộp Data Access + Presentation.",
          "Phân bố vật lý: Web gọi đồng bộ → đặt Presentation + Business cùng tier; đặt Business Entity cùng máy với code dùng nó.",
          "Cross-cutting concerns (logging, caching, validation, auth): Tách thành thành phần riêng để mọi lớp dùng chung, không trộn vào từng lớp.",
          "Giao diện giữa các lớp: Dùng abstract class/interface, design patterns hoặc message-based để giảm lộ chi tiết."
        ],
        table: {
          headers: ["Quy tắc tương tác lớp", "Cách hoạt động", "Đặc điểm"],
          rows: [
            ["Top-down", "Lớp trên gọi lớp dưới; dưới muốn báo lên dùng Event", "Chống tham chiếu vòng"],
            ["Hạn chế (Strict)", "Mỗi lớp chỉ gọi đúng lớp kề ngay dưới nó", "Đóng gói cao nhất · Dễ dính Sinkhole"],
            ["Mềm dẻo (Relaxed)", "Lớp trên được nhảy cóc gọi xuống lớp sâu hơn", "Hiệu năng tốt hơn · Tăng coupling"]
          ]
        }
      }
    ],
    oralQA: [
      {
        q: "Architectural Spikes trong phương pháp Microsoft dùng để làm gì?",
        a: "Là thử nghiệm kỹ thuật nhỏ, nhanh ở bước Candidate Solutions để kiểm chứng thực tế công nghệ mới hoặc điểm rủi ro kiến trúc trước khi chốt thiết kế."
      },
      {
        q: "Trong sơ đồ an ninh theo tầng của Microsoft, đường truyền Browser → Firewall cần phòng chống gì?",
        a: "Chống giả mạo tham số (parameter manipulation), bảo vệ dữ liệu nhạy cảm, chống chiếm phiên (session hijacking) và phát lại cookie (cookie replay)."
      },
      {
        q: "So sánh quy tắc tương tác Hạn chế (Strict) và Mềm dẻo (Relaxed) trong kiến trúc phân lớp?",
        a: "Strict bắt buộc đi qua từng lớp liền kề nên đóng gói và dễ thay đổi nhất nhưng dễ tạo lớp thừa (Sinkhole) và chậm hơn. Relaxed cho phép nhảy cóc bỏ qua lớp trung gian để tăng hiệu năng nhưng tăng phụ thuộc."
      }
    ]
  },

  {
    id: "f06",
    order: 6,
    shortTitle: "Publisher–Subscriber",
    title: "Bonus: Publisher–Subscriber (Pub/Sub & RabbitMQ)",
    filename: "Bonus_ Publisher-Subscriber - Design pattern (1).pdf",
    oneLiner: "Phát sự kiện 1 lần lên Broker để nhiều Subscriber tự nhận bất đồng bộ vào hàng đợi riêng, hai bên không cần biết nhau.",
    diagramKey: "d_f06",
    slides: [
      { src: "assets/slides/f06_p04.jpg", label: "Kiến trúc Pub/Sub: Đăng ký → Email, Học phí, TKB" },
      { src: "assets/slides/f06_p05.jpg", label: "4 bước kết nối qua Broker" }
    ],
    concepts: [
      {
        name: "Ý tưởng & 4 bước kết nối",
        idea: "Thay vì service Đăng ký gọi trực tiếp Email, Học phí, TKB (phụ thuộc chặt, thêm Thống kê phải sửa Đăng ký), gửi 1 sự kiện qua Broker.",
        steps: [
          "1. Kết nối: Cả Publisher và Subscriber chỉ biết địa chỉ Broker.",
          "2. Theo dõi: Subscriber chọn Topic và nhận một hàng đợi riêng.",
          "3. Gửi: Publisher gửi 1 lần vào Topic → Broker chép ra từng hàng đợi.",
          "4. Nhận: Broker đẩy (push) hoặc Subscriber tự kéo (pull)."
        ],
        pros: "Decoupling hoàn toàn; thêm subscriber mới không sửa 1 dòng code publisher.",
        cons: "Có thể nhận trùng hoặc sai thứ tự; không hợp khi cần trả lời ngay."
      },
      {
        name: "So sánh 4 công nghệ Pub/Sub",
        idea: "Cùng một mẫu thiết kế nhưng khác tên gọi và cơ chế lưu trữ khi offline.",
        table: {
          headers: ["Công nghệ", "Kênh vào", "Kênh ra / Lưu tin", "Cách nhận"],
          rows: [
            ["RabbitMQ", "Exchange (fanout)", "Queue + Binding (lưu nếu durable)", "Broker đẩy (push)"],
            ["Kafka", "Topic", "Consumer Group (lưu log trên đĩa)", "Consumer tự kéo (poll)"],
            ["Redis Pub/Sub", "Channel", "KHÔNG có hàng đợi (offline là mất!)", "Đẩy qua kết nối"],
            ["Azure Service Bus", "Topic", "Subscription + Rule filter", "Client tự nhận (receive)"]
          ]
        }
      },
      {
        name: "6 tình huống lỗi thực tế & Cách xử lý",
        idea: "Bộ câu hỏi tủ rất hay bị hỏi xoáy khi thi vấn đáp về Pub/Sub.",
        table: {
          headers: ["Vấn đề gặp phải", "Giải pháp chuẩn kiến trúc"],
          rows: [
            ["Nhận trùng (at-least-once)", "Subscriber Idempotent: kiểm tra messageId để xử lý trùng vẫn ra 1 kết quả"],
            ["Sai thứ tự", "Không phụ thuộc thứ tự đến; mỗi sự kiện tự đủ thông tin"],
            ["Tin hỏng (Poison message)", "Đẩy sang Dead-Letter Queue (DLQ) để kiểm tra sau, tránh kẹt hàng đợi"],
            ["Message quá lớn", "Claim Check: lưu file lớn nơi khác, chỉ gửi đường dẫn trong message"],
            ["Cần trả lời ngay", "Request-Reply: dùng 1 kênh gửi + 1 kênh trả lời riêng"],
            ["Cần cùng xong / cùng hủy", "1 Transaction CSDL hoặc mẫu Saga (lỗi thì hoàn tác từng bước)"]
          ]
        }
      }
    ],
    oralQA: [
      {
        q: "Trong RabbitMQ, chuyện gì xảy ra nếu Email, Học phí và TKB cùng đọc chung 1 queue?",
        a: "RabbitMQ sẽ chia việc vòng tròn (Competing Consumers): mỗi tin chỉ giao cho 1 trong 3 app, 2 app còn lại mất tin. Để chạy đúng Pub/Sub phải dùng fanout exchange và tạo 3 queue riêng bind vào exchange."
      },
      {
        q: "Tắt app Học phí, đăng ký 5 môn rồi bật lại — làm sao không mất tin nào?",
        a: "Kết hợp 3 điều kiện: (1) Queue đã tạo và bind sẵn với `durable=true`, (2) Message gửi cờ `persistent`, (3) Dùng `manual ack` (chỉ xác nhận sau khi cộng tiền xong)."
      },
      {
        q: "Một thông báo bị gửi 2 lần khiến Học phí cộng đúp tiền — sửa thế nào?",
        a: "Áp dụng tính Idempotent: mỗi message có mã riêng (`messageId`), dịch vụ Học phí lưu các mã đã xử lý (hoặc đặt khóa duy nhất trong DB) để bỏ qua nếu gặp lại."
      }
    ]
  }
);
