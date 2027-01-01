window.KTPM_DATA = window.KTPM_DATA || {};

const ARROW_DEF = `<defs><marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="#58a6ff"/></marker></defs>`;

window.KTPM_DATA.diagrams = {
  d_f01: `
<svg viewBox="0 0 740 190" class="diagram-svg" xmlns="http://www.w3.org/2000/svg">${ARROW_DEF}
  <rect x="16" y="18" width="205" height="44" rx="8" fill="#161b22" stroke="#30363d"/>
  <text x="118" y="37" text-anchor="middle" fill="#e6edf3" font-size="12.5" font-weight="600">Chức năng (FR · What)</text>
  <text x="118" y="53" text-anchor="middle" fill="#8b949e" font-size="11">Gán vào phần tử (≠ quyết định SA)</text>

  <rect x="16" y="73" width="205" height="44" rx="8" fill="#161b22" stroke="#58a6ff" stroke-width="1.4"/>
  <text x="118" y="92" text-anchor="middle" fill="#58a6ff" font-size="12.5" font-weight="600">Chất lượng (QA · How well)</text>
  <text x="118" y="108" text-anchor="middle" fill="#c9d1d9" font-size="11">Thỏa mãn qua Cấu trúc (Structures)</text>

  <rect x="16" y="128" width="205" height="44" rx="8" fill="#161b22" stroke="#30363d"/>
  <text x="118" y="147" text-anchor="middle" fill="#e6edf3" font-size="12.5" font-weight="600">Ràng buộc (Constraints)</text>
  <text x="118" y="163" text-anchor="middle" fill="#8b949e" font-size="11">Chấp nhận quyết định có trước</text>

  <line x1="221" y1="40" x2="278" y2="85" stroke="#58a6ff" stroke-width="1.4" marker-end="url(#a)"/>
  <line x1="221" y1="95" x2="278" y2="95" stroke="#58a6ff" stroke-width="1.8" marker-end="url(#a)"/>
  <line x1="221" y1="150" x2="278" y2="105" stroke="#58a6ff" stroke-width="1.4" marker-end="url(#a)"/>

  <rect x="284" y="42" width="205" height="106" rx="10" fill="#1b2433" stroke="#58a6ff" stroke-width="1.6"/>
  <text x="386" y="68" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="700">Kiến trúc Phần mềm</text>
  <text x="386" y="90" text-anchor="middle" fill="#c9d1d9" font-size="11.5">Structure · Characteristics (-ilities)</text>
  <text x="386" y="109" text-anchor="middle" fill="#c9d1d9" font-size="11.5">Decisions · Design Principles</text>
  <text x="386" y="132" text-anchor="middle" fill="#8b949e" font-size="11">Cài đặt kém có thể xóa lợi ích SA</text>

  <line x1="489" y1="95" x2="532" y2="95" stroke="#58a6ff" stroke-width="1.4" marker-end="url(#a)"/>

  <rect x="538" y="42" width="186" height="106" rx="10" fill="#161b22" stroke="#30363d"/>
  <text x="631" y="68" text-anchor="middle" fill="#e6edf3" font-size="12.5" font-weight="600">Design Stamina</text>
  <line x1="558" y1="126" x2="704" y2="126" stroke="#30363d"/>
  <line x1="558" y1="106" x2="704" y2="106" stroke="#8b949e" stroke-dasharray="3,3"/>
  <path d="M558 126 Q595 96 700 94" fill="none" stroke="#8b949e" stroke-width="1.6"/>
  <path d="M558 126 L615 112 L702 74" fill="none" stroke="#58a6ff" stroke-width="2"/>
  <text x="678" y="84" fill="#58a6ff" font-size="10">Good</text>
  <text x="672" y="102" fill="#8b949e" font-size="10">No design</text>
  <text x="631" y="140" text-anchor="middle" fill="#8b949e" font-size="10">Vượt Payoff Line: Good thắng dài hạn</text>
</svg>`,

  d_f02: `
<svg viewBox="0 0 740 185" class="diagram-svg" xmlns="http://www.w3.org/2000/svg">${ARROW_DEF}
  <rect x="16" y="16" width="708" height="36" rx="8" fill="#1b2433" stroke="#30363d"/>
  <text x="370" y="39" text-anchor="middle" fill="#e6edf3" font-size="12.5" font-weight="600">Availability = MTBF / (MTBF + MTTR)   ·   99% ≈ 3 ngày 15.6h/năm   ·   99.99% ≈ 52 phút 34s/năm</text>

  <rect x="16" y="68" width="224" height="100" rx="9" fill="#161b22" stroke="#30363d"/>
  <text x="128" y="92" text-anchor="middle" fill="#58a6ff" font-size="13" font-weight="600">1. Phát hiện lỗi</text>
  <text x="128" y="114" text-anchor="middle" fill="#c9d1d9" font-size="11.5">Ping/Echo · Heartbeat · Timestamp</text>
  <text x="128" y="133" text-anchor="middle" fill="#c9d1d9" font-size="11.5">Checksum · Voting</text>
  <text x="128" y="152" text-anchor="middle" fill="#8b949e" font-size="11">Exception Handling · Log Analysis</text>

  <rect x="258" y="68" width="224" height="100" rx="9" fill="#161b22" stroke="#58a6ff" stroke-width="1.3"/>
  <text x="370" y="92" text-anchor="middle" fill="#58a6ff" font-size="13" font-weight="600">2. Phục hồi sau lỗi</text>
  <text x="370" y="114" text-anchor="middle" fill="#c9d1d9" font-size="11.5">Active (Hot): mọi node cùng xử lý</text>
  <text x="370" y="133" text-anchor="middle" fill="#c9d1d9" font-size="11.5">Passive (Warm): đồng bộ sang phụ</text>
  <text x="370" y="152" text-anchor="middle" fill="#8b949e" font-size="11">Cold Spare · Backup &amp; Restore</text>

  <rect x="500" y="68" width="224" height="100" rx="9" fill="#161b22" stroke="#30363d"/>
  <text x="612" y="92" text-anchor="middle" fill="#58a6ff" font-size="13" font-weight="600">3. Triển khai (CI/CD)</text>
  <text x="612" y="114" text-anchor="middle" fill="#c9d1d9" font-size="11.5">Dev → Integration → Staging → Prod</text>
  <text x="612" y="133" text-anchor="middle" fill="#c9d1d9" font-size="11.5">Delivery: duyệt tay · Deployment: auto</text>
  <text x="612" y="152" text-anchor="middle" fill="#8b949e" font-size="11">Feature Flags · Rollback · Canary</text>
</svg>`,

  d_f03: `
<svg viewBox="0 0 740 195" class="diagram-svg" xmlns="http://www.w3.org/2000/svg">
  <rect x="14" y="16" width="132" height="162" rx="9" fill="#161b22" stroke="#30363d"/>
  <text x="80" y="38" text-anchor="middle" fill="#58a6ff" font-size="12" font-weight="700">1. Layered</text>
  <rect x="28" y="50" width="104" height="22" rx="4" fill="#21262d"/><text x="80" y="65" text-anchor="middle" fill="#e6edf3" font-size="10.5">Presentation</text>
  <rect x="28" y="77" width="104" height="22" rx="4" fill="#21262d"/><text x="80" y="92" text-anchor="middle" fill="#e6edf3" font-size="10.5">Business</text>
  <rect x="28" y="104" width="104" height="22" rx="4" fill="#21262d"/><text x="80" y="119" text-anchor="middle" fill="#e6edf3" font-size="10.5">Persistence</text>
  <rect x="28" y="131" width="104" height="22" rx="4" fill="#1b2433"/><text x="80" y="146" text-anchor="middle" fill="#8b949e" font-size="10.5">Database</text>
  <text x="80" y="170" text-anchor="middle" fill="#8b949e" font-size="9.5">Tránh Sinkhole ≥80%</text>

  <rect x="159" y="16" width="132" height="162" rx="9" fill="#161b22" stroke="#30363d"/>
  <text x="225" y="38" text-anchor="middle" fill="#58a6ff" font-size="12" font-weight="700">2. Pipeline</text>
  <rect x="180" y="54" width="90" height="24" rx="12" fill="#21262d"/><text x="225" y="70" text-anchor="middle" fill="#e6edf3" font-size="10.5">Filter 1</text>
  <text x="225" y="91" text-anchor="middle" fill="#58a6ff" font-size="12">↓</text>
  <rect x="180" y="95" width="90" height="24" rx="12" fill="#21262d"/><text x="225" y="111" text-anchor="middle" fill="#e6edf3" font-size="10.5">Filter 2</text>
  <text x="225" y="132" text-anchor="middle" fill="#58a6ff" font-size="12">↓</text>
  <rect x="180" y="136" width="90" height="24" rx="12" fill="#21262d"/><text x="225" y="152" text-anchor="middle" fill="#e6edf3" font-size="10.5">Filter 3</text>
  <text x="225" y="172" text-anchor="middle" fill="#8b949e" font-size="9.5">Stateless · 1 chiều</text>

  <rect x="304" y="16" width="132" height="162" rx="9" fill="#161b22" stroke="#30363d"/>
  <text x="370" y="38" text-anchor="middle" fill="#58a6ff" font-size="12" font-weight="700">3. Microkernel</text>
  <rect x="342" y="64" width="56" height="66" rx="7" fill="#1b2433" stroke="#58a6ff"/><text x="370" y="101" text-anchor="middle" fill="#fff" font-size="11" font-weight="600">Core</text>
  <rect x="314" y="66" width="24" height="26" rx="4" fill="#21262d"/><text x="326" y="83" text-anchor="middle" fill="#c9d1d9" font-size="9">P1</text>
  <rect x="314" y="100" width="24" height="26" rx="4" fill="#21262d"/><text x="326" y="117" text-anchor="middle" fill="#c9d1d9" font-size="9">P2</text>
  <rect x="402" y="66" width="24" height="26" rx="4" fill="#21262d"/><text x="414" y="83" text-anchor="middle" fill="#c9d1d9" font-size="9">P3</text>
  <rect x="402" y="100" width="24" height="26" rx="4" fill="#21262d"/><text x="414" y="117" text-anchor="middle" fill="#c9d1d9" font-size="9">P4</text>
  <text x="370" y="156" text-anchor="middle" fill="#8b949e" font-size="9.5">IDE, Browser, OS</text>
  <text x="370" y="170" text-anchor="middle" fill="#8b949e" font-size="9.5">Plug-in nội bộ / REST</text>

  <rect x="449" y="16" width="132" height="162" rx="9" fill="#161b22" stroke="#30363d"/>
  <text x="515" y="38" text-anchor="middle" fill="#58a6ff" font-size="12" font-weight="700">4. Service-Based</text>
  <rect x="466" y="50" width="98" height="22" rx="4" fill="#21262d"/><text x="515" y="65" text-anchor="middle" fill="#e6edf3" font-size="10.5">UI (+ API Layer)</text>
  <rect x="464" y="84" width="30" height="34" rx="4" fill="#1b2433" stroke="#58a6ff"/><text x="479" y="105" text-anchor="middle" fill="#e6edf3" font-size="9.5">S1</text>
  <rect x="500" y="84" width="30" height="34" rx="4" fill="#1b2433" stroke="#58a6ff"/><text x="515" y="105" text-anchor="middle" fill="#e6edf3" font-size="9.5">S2</text>
  <rect x="536" y="84" width="30" height="34" rx="4" fill="#1b2433" stroke="#58a6ff"/><text x="551" y="105" text-anchor="middle" fill="#e6edf3" font-size="9.5">S3</text>
  <rect x="466" y="130" width="98" height="24" rx="4" fill="#21262d"/><text x="515" y="146" text-anchor="middle" fill="#c9d1d9" font-size="10">1 Shared DB</text>
  <text x="515" y="170" text-anchor="middle" fill="#8b949e" font-size="9.5">Lai Monolith ↔ Micro</text>

  <rect x="594" y="16" width="132" height="162" rx="9" fill="#161b22" stroke="#58a6ff" stroke-width="1.3"/>
  <text x="660" y="38" text-anchor="middle" fill="#58a6ff" font-size="12" font-weight="700">5. Event-Driven</text>
  <rect x="610" y="52" width="100" height="22" rx="4" fill="#21262d"/><text x="660" y="67" text-anchor="middle" fill="#e6edf3" font-size="10">Producer → Event</text>
  <rect x="610" y="84" width="100" height="28" rx="4" fill="#1b2433" stroke="#58a6ff"/><text x="660" y="102" text-anchor="middle" fill="#fff" font-size="10">Broker / Mediator</text>
  <rect x="610" y="122" width="100" height="22" rx="4" fill="#21262d"/><text x="660" y="137" text-anchor="middle" fill="#e6edf3" font-size="10">Consumer(s)</text>
  <text x="660" y="160" text-anchor="middle" fill="#8b949e" font-size="9.5">Broker: phi tập trung</text>
  <text x="660" y="172" text-anchor="middle" fill="#8b949e" font-size="9.5">Mediator: theo STEP</text>
</svg>`,

  d_f04: `
<svg viewBox="0 0 740 170" class="diagram-svg" xmlns="http://www.w3.org/2000/svg">${ARROW_DEF}
  <text x="370" y="24" text-anchor="middle" fill="#8b949e" font-size="11.5" font-weight="600">MÁY TRẠNG THÁI CIRCUIT BREAKER (UML CHUẨN AZURE)</text>

  <rect x="26" y="52" width="190" height="82" rx="10" fill="#161b22" stroke="#3fb950" stroke-width="1.5"/>
  <text x="121" y="76" text-anchor="middle" fill="#3fb950" font-size="13.5" font-weight="700">Closed (Đóng)</text>
  <text x="121" y="98" text-anchor="middle" fill="#c9d1d9" font-size="11.5">entry: reset failure counter</text>
  <text x="121" y="117" text-anchor="middle" fill="#8b949e" font-size="11">Gọi bình thường &amp; đếm lỗi</text>

  <line x1="216" y1="84" x2="274" y2="84" stroke="#58a6ff" stroke-width="1.6" marker-end="url(#a)"/>
  <text x="245" y="74" text-anchor="middle" fill="#8b949e" font-size="10">Lỗi ≥ ngưỡng</text>

  <rect x="280" y="52" width="180" height="82" rx="10" fill="#161b22" stroke="#f85149" stroke-width="1.5"/>
  <text x="370" y="76" text-anchor="middle" fill="#f85149" font-size="13.5" font-weight="700">Open (Mở)</text>
  <text x="370" y="98" text-anchor="middle" fill="#c9d1d9" font-size="11.5">entry: start timeout timer</text>
  <text x="370" y="117" text-anchor="middle" fill="#8b949e" font-size="11">Trả lỗi / fallback ngay</text>

  <line x1="460" y1="84" x2="518" y2="84" stroke="#58a6ff" stroke-width="1.6" marker-end="url(#a)"/>
  <text x="489" y="74" text-anchor="middle" fill="#8b949e" font-size="10">Hết timer</text>

  <rect x="524" y="52" width="190" height="82" rx="10" fill="#161b22" stroke="#58a6ff" stroke-width="1.5"/>
  <text x="619" y="76" text-anchor="middle" fill="#58a6ff" font-size="13.5" font-weight="700">Half-Open (Nửa mở)</text>
  <text x="619" y="98" text-anchor="middle" fill="#c9d1d9" font-size="11.5">entry: reset success counter</text>
  <text x="619" y="117" text-anchor="middle" fill="#8b949e" font-size="11">Cho thử vài request thăm dò</text>

  <path d="M565 134 L565 152 L370 152 L370 138" fill="none" stroke="#f85149" stroke-width="1.4" stroke-dasharray="4,3" marker-end="url(#a)"/>
  <text x="468" y="164" text-anchor="middle" fill="#f85149" font-size="10.5">Thử 1 lỗi → quay lại Open</text>

  <path d="M672 134 L672 158 L121 158 L121 138" fill="none" stroke="#3fb950" stroke-width="1.4" marker-end="url(#a)"/>
  <text x="245" y="152" text-anchor="middle" fill="#3fb950" font-size="10.5">Đủ thành công → đóng Closed</text>
</svg>`,

  d_f05: `
<svg viewBox="0 0 740 185" class="diagram-svg" xmlns="http://www.w3.org/2000/svg">${ARROW_DEF}
  <rect x="16" y="16" width="346" height="152" rx="10" fill="#161b22" stroke="#30363d"/>
  <text x="189" y="40" text-anchor="middle" fill="#58a6ff" font-size="13" font-weight="700">ADD (8 bước lặp · SEI/CMU)</text>
  <text x="34" y="64" fill="#c9d1d9" font-size="11.5">B1. Review 5 Inputs (Objectives, FR, QA, Constraints, Concerns)</text>
  <text x="34" y="84" fill="#c9d1d9" font-size="11.5">B2. Đặt mục tiêu vòng lặp &amp; chọn input</text>
  <text x="34" y="104" fill="#c9d1d9" font-size="11.5">B3–B4. Chọn phần tử phân rã &amp; styles/patterns/tactics</text>
  <text x="34" y="124" fill="#c9d1d9" font-size="11.5">B5–B6. Gán trách nhiệm, giao diện &amp; ghi quyết định</text>
  <text x="34" y="144" fill="#58a6ff" font-size="11.5">B7–B8. Phân tích rà soát → lặp lại B2 đến khi đạt</text>

  <rect x="378" y="16" width="346" height="152" rx="10" fill="#161b22" stroke="#30363d"/>
  <text x="551" y="40" text-anchor="middle" fill="#58a6ff" font-size="13" font-weight="700">Microsoft Approach (5 bước)</text>
  <rect x="446" y="52" width="210" height="26" rx="6" fill="#1b2433" stroke="#58a6ff"/>
  <text x="551" y="69" text-anchor="middle" fill="#fff" font-size="11.5">1. Architecture Objectives (Điểm dừng)</text>
  <text x="551" y="90" text-anchor="middle" fill="#58a6ff" font-size="12">↕</text>
  <rect x="394" y="95" width="146" height="26" rx="6" fill="#21262d"/><text x="467" y="112" text-anchor="middle" fill="#e6edf3" font-size="11">2. Key Scenarios</text>
  <text x="551" y="112" text-anchor="middle" fill="#58a6ff" font-size="12">→</text>
  <rect x="562" y="95" width="146" height="26" rx="6" fill="#21262d"/><text x="635" y="112" text-anchor="middle" fill="#e6edf3" font-size="11">3. App Overview</text>
  <rect x="394" y="130" width="146" height="26" rx="6" fill="#21262d"/><text x="467" y="147" text-anchor="middle" fill="#e6edf3" font-size="11">5. Candidate + Spikes</text>
  <text x="551" y="147" text-anchor="middle" fill="#58a6ff" font-size="12">←</text>
  <rect x="562" y="130" width="146" height="26" rx="6" fill="#21262d"/><text x="635" y="147" text-anchor="middle" fill="#e6edf3" font-size="11">4. Key Issues (An ninh)</text>
</svg>`,

  d_f06: `
<svg viewBox="0 0 740 175" class="diagram-svg" xmlns="http://www.w3.org/2000/svg">${ARROW_DEF}
  <rect x="18" y="60" width="150" height="58" rx="9" fill="#161b22" stroke="#30363d"/>
  <text x="93" y="84" text-anchor="middle" fill="#e6edf3" font-size="13" font-weight="600">Đăng ký môn</text>
  <text x="93" y="103" text-anchor="middle" fill="#8b949e" font-size="11">Publisher (gửi 1 lần)</text>

  <line x1="168" y1="89" x2="232" y2="89" stroke="#58a6ff" stroke-width="1.8" marker-end="url(#a)"/>

  <rect x="238" y="42" width="174" height="94" rx="10" fill="#1b2433" stroke="#58a6ff" stroke-width="1.5"/>
  <text x="325" y="68" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">Broker (RabbitMQ)</text>
  <text x="325" y="89" text-anchor="middle" fill="#58a6ff" font-size="11.5">Fanout Exchange / Topic</text>
  <text x="325" y="108" text-anchor="middle" fill="#c9d1d9" font-size="11">Chép sang từng queue riêng</text>
  <text x="325" y="125" text-anchor="middle" fill="#8b949e" font-size="10.5">durable · persistent · manual ack</text>

  <line x1="412" y1="68" x2="492" y2="38" stroke="#58a6ff" stroke-width="1.5" marker-end="url(#a)"/>
  <line x1="412" y1="89" x2="492" y2="89" stroke="#58a6ff" stroke-width="1.5" marker-end="url(#a)"/>
  <line x1="412" y1="110" x2="492" y2="140" stroke="#58a6ff" stroke-width="1.5" marker-end="url(#a)"/>

  <rect x="498" y="18" width="222" height="38" rx="8" fill="#161b22" stroke="#30363d"/>
  <text x="609" y="41" text-anchor="middle" fill="#e6edf3" font-size="12">Queue Email → Gửi xác nhận</text>

  <rect x="498" y="70" width="222" height="38" rx="8" fill="#161b22" stroke="#30363d"/>
  <text x="609" y="93" text-anchor="middle" fill="#e6edf3" font-size="12">Queue Học phí → Cộng tiền (Idempotent)</text>

  <rect x="498" y="122" width="222" height="38" rx="8" fill="#161b22" stroke="#30363d"/>
  <text x="609" y="145" text-anchor="middle" fill="#e6edf3" font-size="12">Queue TKB → Thêm môn vào lịch</text>
</svg>`,

  d_f07: `
<svg viewBox="0 0 740 185" class="diagram-svg" xmlns="http://www.w3.org/2000/svg">${ARROW_DEF}
  <rect x="16" y="66" width="84" height="52" rx="8" fill="#161b22" stroke="#30363d"/>
  <text x="58" y="96" text-anchor="middle" fill="#e6edf3" font-size="12.5" font-weight="600">Client</text>

  <line x1="100" y1="80" x2="152" y2="48" stroke="#58a6ff" stroke-width="1.6" marker-end="url(#a)"/>
  <line x1="100" y1="104" x2="152" y2="136" stroke="#58a6ff" stroke-width="1.6" marker-end="url(#a)"/>

  <rect x="158" y="20" width="142" height="52" rx="8" fill="#161b22" stroke="#30363d"/>
  <text x="229" y="42" text-anchor="middle" fill="#58a6ff" font-size="12.5" font-weight="600">Command (Ghi)</text>
  <text x="229" y="59" text-anchor="middle" fill="#8b949e" font-size="11">INSERT / phát Event</text>

  <line x1="300" y1="46" x2="354" y2="46" stroke="#58a6ff" stroke-width="1.6" marker-end="url(#a)"/>

  <rect x="360" y="18" width="188" height="56" rx="9" fill="#1b2433" stroke="#58a6ff" stroke-width="1.5"/>
  <text x="454" y="42" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="700">Write DB / Event Store</text>
  <text x="454" y="60" text-anchor="middle" fill="#c9d1d9" font-size="11">Append-only · Nguồn chân lý</text>

  <line x1="454" y1="74" x2="454" y2="108" stroke="#8b949e" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#a)"/>
  <text x="556" y="95" text-anchor="middle" fill="#8b949e" font-size="11">Eventual Consistency (Event Handlers)</text>

  <rect x="360" y="114" width="188" height="56" rx="9" fill="#161b22" stroke="#30363d"/>
  <text x="454" y="138" text-anchor="middle" fill="#e6edf3" font-size="12.5" font-weight="600">Read DB (Query DB)</text>
  <text x="454" y="156" text-anchor="middle" fill="#8b949e" font-size="11">Materialized View · Index Table</text>

  <line x1="360" y1="142" x2="306" y2="142" stroke="#58a6ff" stroke-width="1.6" marker-end="url(#a)"/>

  <rect x="158" y="116" width="142" height="52" rx="8" fill="#161b22" stroke="#30363d"/>
  <text x="229" y="138" text-anchor="middle" fill="#58a6ff" font-size="12.5" font-weight="600">Query (Đọc)</text>
  <text x="229" y="155" text-anchor="middle" fill="#8b949e" font-size="11">Không JOIN nặng nề</text>

  <rect x="572" y="114" width="152" height="56" rx="9" fill="#161b22" stroke="#30363d"/>
  <text x="648" y="137" text-anchor="middle" fill="#e6edf3" font-size="12" font-weight="600">+ Sharding</text>
  <text x="648" y="155" text-anchor="middle" fill="#8b949e" font-size="10.5">Hash vs Range Shard Key</text>
</svg>`,

  d_f08: `
<svg viewBox="0 0 740 190" class="diagram-svg" xmlns="http://www.w3.org/2000/svg">${ARROW_DEF}
  <rect x="16" y="54" width="84" height="56" rx="8" fill="#161b22" stroke="#30363d"/>
  <text x="58" y="78" text-anchor="middle" fill="#e6edf3" font-size="12.5" font-weight="600">Client</text>
  <text x="58" y="96" text-anchor="middle" fill="#8b949e" font-size="10.5">Internet</text>

  <line x1="100" y1="82" x2="144" y2="82" stroke="#58a6ff" stroke-width="1.6" marker-end="url(#a)"/>

  <rect x="150" y="28" width="182" height="102" rx="10" fill="#1b2433" stroke="#58a6ff" stroke-width="1.5"/>
  <text x="241" y="52" text-anchor="middle" fill="#58a6ff" font-size="12.5" font-weight="700">Biên ngoài (DMZ)</text>
  <text x="241" y="74" text-anchor="middle" fill="#e6edf3" font-size="12">Gatekeeper (WAF)</text>
  <text x="241" y="93" text-anchor="middle" fill="#c9d1d9" font-size="11.5">+ API Gateway</text>
  <text x="241" y="113" text-anchor="middle" fill="#8b949e" font-size="10.5">Routing · Aggregation · Offloading</text>

  <line x1="332" y1="82" x2="376" y2="82" stroke="#58a6ff" stroke-width="1.6" marker-end="url(#a)"/>

  <rect x="382" y="18" width="342" height="114" rx="10" fill="#161b22" stroke="#30363d" stroke-dasharray="5,4"/>
  <text x="553" y="38" text-anchor="middle" fill="#8b949e" font-size="11">Vùng nội bộ tin cậy (Trusted Host)</text>

  <rect x="400" y="48" width="136" height="68" rx="8" fill="#21262d" stroke="#30363d"/>
  <text x="468" y="70" text-anchor="middle" fill="#e6edf3" font-size="12" font-weight="600">Order Service</text>
  <rect x="412" y="82" width="112" height="24" rx="5" fill="#1b2433" stroke="#58a6ff"/>
  <text x="468" y="98" text-anchor="middle" fill="#58a6ff" font-size="10.5">Sidecar (mTLS)</text>

  <line x1="536" y1="94" x2="572" y2="94" stroke="#58a6ff" stroke-width="1.5" marker-end="url(#a)"/>

  <rect x="578" y="48" width="132" height="68" rx="8" fill="#21262d" stroke="#30363d"/>
  <text x="644" y="70" text-anchor="middle" fill="#e6edf3" font-size="12" font-weight="600">Payment Service</text>
  <rect x="590" y="82" width="108" height="24" rx="5" fill="#1b2433" stroke="#58a6ff"/>
  <text x="644" y="98" text-anchor="middle" fill="#58a6ff" font-size="10.5">Sidecar (mTLS)</text>

  <path d="M58 110 L58 164 L446 164" fill="none" stroke="#8b949e" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#a)"/>
  <text x="252" y="156" text-anchor="middle" fill="#c9d1d9" font-size="11">Valet Key (URL ký sẵn có hạn) → Upload file lớn trực tiếp</text>
  <rect x="454" y="144" width="210" height="36" rx="8" fill="#161b22" stroke="#30363d"/>
  <text x="559" y="166" text-anchor="middle" fill="#e6edf3" font-size="11.5">Object Storage (S3 / Blob / MinIO)</text>
</svg>`,

  d_f09: `
<svg viewBox="0 0 740 155" class="diagram-svg" xmlns="http://www.w3.org/2000/svg">${ARROW_DEF}
  <rect x="14" y="24" width="152" height="92" rx="9" fill="#161b22" stroke="#30363d"/>
  <text x="90" y="48" text-anchor="middle" fill="#58a6ff" font-size="13" font-weight="700">1. Geode</text>
  <text x="90" y="70" text-anchor="middle" fill="#c9d1d9" font-size="11.5">Nhiều cụm toàn cầu</text>
  <text x="90" y="89" text-anchor="middle" fill="#8b949e" font-size="11">Đón user gần nhất</text>
  <text x="90" y="105" text-anchor="middle" fill="#8b949e" font-size="10.5">1 vùng sập, vùng khác gánh</text>

  <line x1="166" y1="70" x2="196" y2="70" stroke="#58a6ff" stroke-width="1.6" marker-end="url(#a)"/>

  <rect x="202" y="24" width="156" height="92" rx="9" fill="#161b22" stroke="#30363d"/>
  <text x="280" y="48" text-anchor="middle" fill="#58a6ff" font-size="13" font-weight="700">2. Throttling</text>
  <text x="280" y="70" text-anchor="middle" fill="#c9d1d9" font-size="11.5">Server tự vệ ở cửa</text>
  <text x="280" y="89" text-anchor="middle" fill="#8b949e" font-size="11">429/503 · Giảm tính năng</text>
  <text x="280" y="105" text-anchor="middle" fill="#8b949e" font-size="10.5">Hoặc hoãn vào hàng đợi</text>

  <line x1="358" y1="70" x2="388" y2="70" stroke="#58a6ff" stroke-width="1.6" marker-end="url(#a)"/>

  <rect x="394" y="24" width="164" height="92" rx="9" fill="#1b2433" stroke="#58a6ff" stroke-width="1.4"/>
  <text x="476" y="48" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">3. Queue + Priority</text>
  <text x="476" y="70" text-anchor="middle" fill="#c9d1d9" font-size="11.5">Hứng đỉnh tải 50k → 5k/s</text>
  <text x="476" y="89" text-anchor="middle" fill="#c9d1d9" font-size="11">OTP/Thanh toán đi trước</text>
  <text x="476" y="105" text-anchor="middle" fill="#8b949e" font-size="10.5">Worker riêng tránh bỏ đói</text>

  <line x1="558" y1="70" x2="588" y2="70" stroke="#58a6ff" stroke-width="1.6" marker-end="url(#a)"/>

  <rect x="594" y="24" width="132" height="92" rx="9" fill="#161b22" stroke="#30363d"/>
  <text x="660" y="48" text-anchor="middle" fill="#58a6ff" font-size="13" font-weight="700">4. Rate Limit</text>
  <text x="660" y="70" text-anchor="middle" fill="#c9d1d9" font-size="11.5">Bên gửi tự giảm tốc</text>
  <text x="660" y="89" text-anchor="middle" fill="#8b949e" font-size="11">Gọi dịch vụ ngoài</text>
  <text x="660" y="105" text-anchor="middle" fill="#8b949e" font-size="10.5">Tránh bão lỗi 429</text>

  <text x="370" y="142" text-anchor="middle" fill="#8b949e" font-size="11.5">Chuỗi kết hợp bảo vệ hệ thống qua đỉnh tải 11.11 / Đăng ký tín chỉ</text>
</svg>`,

  d_f10: `
<svg viewBox="0 0 740 165" class="diagram-svg" xmlns="http://www.w3.org/2000/svg">
  <rect x="16" y="18" width="224" height="128" rx="9" fill="#161b22" stroke="#30363d"/>
  <text x="128" y="42" text-anchor="middle" fill="#58a6ff" font-size="13.5" font-weight="700">BFF</text>
  <text x="128" y="62" text-anchor="middle" fill="#e6edf3" font-size="11.5" font-weight="600">Mỗi giao diện 1 backend</text>
  <text x="128" y="86" text-anchor="middle" fill="#c9d1d9" font-size="11.5">Mobile gọn · Web đầy đủ</text>
  <text x="128" y="106" text-anchor="middle" fill="#8b949e" font-size="11">Auth/Rate limit để Gateway</text>
  <text x="128" y="126" text-anchor="middle" fill="#8b949e" font-size="11">Chỉ giữ logic riêng cho UI</text>

  <rect x="258" y="18" width="224" height="128" rx="9" fill="#1b2433" stroke="#58a6ff" stroke-width="1.4"/>
  <text x="370" y="42" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="700">Anti-Corruption Layer</text>
  <text x="370" y="62" text-anchor="middle" fill="#58a6ff" font-size="11.5" font-weight="600">"ĐỂ HIỂU" — Lớp phiên dịch</text>
  <text x="370" y="86" text-anchor="middle" fill="#c9d1d9" font-size="11.5">MaSV → studentId · "8,5" → 8.5</text>
  <text x="370" y="106" text-anchor="middle" fill="#c9d1d9" font-size="11">XML cũ → REST JSON mới</text>
  <text x="370" y="126" text-anchor="middle" fill="#8b949e" font-size="11">CHỈ dịch, không nhét nghiệp vụ</text>

  <rect x="500" y="18" width="224" height="128" rx="9" fill="#161b22" stroke="#30363d"/>
  <text x="612" y="42" text-anchor="middle" fill="#58a6ff" font-size="13.5" font-weight="700">Ambassador</text>
  <text x="612" y="62" text-anchor="middle" fill="#e6edf3" font-size="11.5" font-weight="600">"ĐỂ GỌI" — Proxy kết nối ra</text>
  <text x="612" y="86" text-anchor="middle" fill="#c9d1d9" font-size="11.5">Gắn API key · mTLS · Retry · Log</text>
  <text x="612" y="106" text-anchor="middle" fill="#8b949e" font-size="11">Chạy dạng Sidecar / Daemon</text>
  <text x="612" y="126" text-anchor="middle" fill="#8b949e" font-size="11">Không cần sửa code app cũ</text>
</svg>`,

  d_f11: `
<svg viewBox="0 0 740 155" class="diagram-svg" xmlns="http://www.w3.org/2000/svg">${ARROW_DEF}
  <rect x="14" y="24" width="160" height="92" rx="9" fill="#161b22" stroke="#30363d"/>
  <text x="94" y="48" text-anchor="middle" fill="#58a6ff" font-size="13" font-weight="700">1. Retry</text>
  <text x="94" y="70" text-anchor="middle" fill="#c9d1d9" font-size="11.5">Lỗi thoáng qua → gọi lại</text>
  <text x="94" y="89" text-anchor="middle" fill="#8b949e" font-size="11">Backoff 1s, 2s, 4s...</text>
  <text x="94" y="105" text-anchor="middle" fill="#8b949e" font-size="10.5">Chỉ Idempotent · Tránh 3×3</text>

  <line x1="174" y1="70" x2="196" y2="70" stroke="#58a6ff" stroke-width="1.6" marker-end="url(#a)"/>

  <rect x="202" y="24" width="164" height="92" rx="9" fill="#1b2433" stroke="#58a6ff" stroke-width="1.4"/>
  <text x="284" y="48" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">2. Circuit Breaker</text>
  <text x="284" y="70" text-anchor="middle" fill="#c9d1d9" font-size="11.5">Lỗi kéo dài → ngắt mạch</text>
  <text x="284" y="89" text-anchor="middle" fill="#c9d1d9" font-size="11">Closed → Open → Half-Open</text>
  <text x="284" y="105" text-anchor="middle" fill="#8b949e" font-size="10.5">Bỏ qua lỗi nghiệp vụ + Fallback</text>

  <line x1="366" y1="70" x2="388" y2="70" stroke="#58a6ff" stroke-width="1.6" marker-end="url(#a)"/>

  <rect x="394" y="24" width="154" height="92" rx="9" fill="#161b22" stroke="#30363d"/>
  <text x="471" y="48" text-anchor="middle" fill="#58a6ff" font-size="13" font-weight="700">3. Bulkhead</text>
  <text x="471" y="70" text-anchor="middle" fill="#c9d1d9" font-size="11.5">Vách ngăn khoang tàu</text>
  <text x="471" y="89" text-anchor="middle" fill="#8b949e" font-size="11">Pool / CPU / RAM riêng</text>
  <text x="471" y="105" text-anchor="middle" fill="#8b949e" font-size="10.5">Khoanh vùng không lan lỗi</text>

  <line x1="548" y1="70" x2="570" y2="70" stroke="#58a6ff" stroke-width="1.6" marker-end="url(#a)"/>

  <rect x="576" y="24" width="150" height="92" rx="9" fill="#161b22" stroke="#30363d"/>
  <text x="651" y="48" text-anchor="middle" fill="#58a6ff" font-size="13" font-weight="700">4. Health Check</text>
  <text x="651" y="70" text-anchor="middle" fill="#c9d1d9" font-size="11.5">Hỏi định kỳ từ ngoài</text>
  <text x="651" y="89" text-anchor="middle" fill="#8b949e" font-size="11">/live (KHÔNG gọi DB)</text>
  <text x="651" y="105" text-anchor="middle" fill="#8b949e" font-size="10.5">/ready (503 → loại máy)</text>

  <text x="370" y="142" text-anchor="middle" fill="#8b949e" font-size="11.5">4 tuyến phòng thủ giúp hệ thống tự chịu lỗi của chính nó</text>
</svg>`
};
