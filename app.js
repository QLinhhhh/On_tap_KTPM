(function () {
  "use strict";

  const DATA = window.KTPM_DATA || {
    lessons: [], diagrams: {}, pairs: [], oralTopics: [], oralQuestions: []
  };
  const LESSONS = DATA.lessons.slice().sort((a, b) => a.order - b.order);
  const DIAGRAMS = DATA.diagrams || {};
  const PAIRS = DATA.pairs || [];
  const TOPICS = DATA.oralTopics || [];
  const QUESTIONS = DATA.oralQuestions || [];

  const LESSON_MAP = Object.fromEntries(LESSONS.map((l) => [l.id, l]));
  const TOPIC_MAP = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
  const Q_MAP = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));

  const STORAGE_KEY = "ktpm_oral_v1";

  const state = {
    tab: "knowledge",              // 'knowledge' | 'practice' | 'summary'
    knowledgeView: "lesson",       // 'lesson' | 'compare'
    selectedLessonId: LESSONS[0]?.id || "f01",

    // Tab 2 state
    selectedTopicId: TOPICS[0]?.id || "f01",
    topicKindFilter: "all",        // 'all' | 'unmastered' | kind string
    topicCurId: null,
    topicShowAns: false,
    topicExpandAll: false,
    topicOpenedCards: {},

    // Tab 3 state
    summaryFilter: "all",          // 'all' | 'unmastered' | 'hard' | topicId
    summaryCurId: null,
    summaryShowAns: false,

    progress: loadProgress()
  };

  function loadProgress() {
    const empty = { studied: {}, known: {} };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return empty;
      const p = JSON.parse(raw);
      return { studied: p.studied || {}, known: p.known || {} };
    } catch {
      return empty;
    }
  }

  function saveProgress() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress)); } catch {}
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtBullet(text) {
    const idx = text.indexOf(":");
    if (idx > 0 && idx < 42) {
      return `<strong>${esc(text.slice(0, idx + 1))}</strong>${esc(text.slice(idx + 1))}`;
    }
    return esc(text);
  }

  // Format trusted oral answer text (supports <b> and `inline code`)
  function fmtOral(text) {
    return String(text ?? "")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function topicQs(tid) { return QUESTIONS.filter((q) => q.topic === tid); }
  function isKnown(qid) { return !!state.progress.known[qid]; }

  function pickNext(pool, currentId) {
    if (!pool.length) return null;
    const unmastered = pool.filter((q) => !isKnown(q.id) && q.id !== currentId);
    const others = pool.filter((q) => q.id !== currentId);
    const src = unmastered.length ? unmastered : (others.length ? others : pool);
    return src[Math.floor(Math.random() * src.length)].id;
  }

  function updateGlobalStats() {
    const total = QUESTIONS.length;
    const knownCount = QUESTIONS.filter((q) => isKnown(q.id)).length;
    const studied = LESSONS.filter((l) => state.progress.studied[l.id]).length;
    document.getElementById("progressBadge").textContent = `${knownCount}/${total} thuộc`;
    document.getElementById("studiedCount").textContent = `${studied}/${LESSONS.length}`;
    document.getElementById("topicMasteredCount").textContent = `${knownCount}/${total}`;
    document.getElementById("totalBankCount").textContent = String(total);
  }

  function ansBlockHtml(q) {
    return `
      <ul class="ans-list">${q.a.map((item) => `<li>${fmtOral(item)}</li>`).join("")}</ul>
      ${q.f ? `<div class="followup"><b>Hỏi thêm:</b> ${fmtOral(q.f)}</div>` : ""}
      <p class="ans-src">Nguồn: ${esc(q.s)}</p>`;
  }

  // ==================== NAVIGATION ====================
  function switchTab(tab) {
    state.tab = tab;
    document.querySelectorAll(".nav-tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${tab}`));

    if (tab === "knowledge") {
      renderLessonSidebar();
      renderKnowledgeMain();
    } else if (tab === "practice") {
      renderPracticeSidebar();
      renderPracticeMain();
    } else {
      renderSummary();
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function openLesson(fid) {
    state.knowledgeView = "lesson";
    state.selectedLessonId = fid;
    switchTab("knowledge");
  }

  function openPracticeTopic(tid, focusQid = null) {
    state.selectedTopicId = tid;
    state.topicKindFilter = "all";
    state.topicShowAns = false;
    state.topicCurId = focusQid || pickNext(topicQs(tid), null);
    switchTab("practice");
  }

  // ==================== TAB 1: KIẾN THỨC (GIỮ NGUYÊN) ====================
  function renderLessonSidebar() {
    const list = document.getElementById("lessonList");
    list.innerHTML = LESSONS.map((l) => {
      const active = state.knowledgeView === "lesson" && state.selectedLessonId === l.id;
      const done = !!state.progress.studied[l.id];
      return `
        <button class="side-item ${active ? "active" : ""} ${done ? "done" : ""}" data-lid="${l.id}">
          <span class="side-idx">${done ? "✓" : String(l.order).padStart(2, "0")}</span>
          <span class="side-name">${esc(l.shortTitle)}</span>
        </button>`;
    }).join("");

    list.querySelectorAll("[data-lid]").forEach((b) => {
      b.addEventListener("click", () => {
        state.knowledgeView = "lesson";
        state.selectedLessonId = b.dataset.lid;
        renderLessonSidebar();
        renderKnowledgeMain();
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    });

    document.getElementById("navCompare").classList.toggle("active", state.knowledgeView === "compare");
  }

  function renderKnowledgeMain() {
    const main = document.getElementById("knowledgeMain");

    if (state.knowledgeView === "compare") {
      main.innerHTML = `
        <div class="doc-head">
          <div>
            <div class="doc-kicker">Ôn chốt trước giờ thi vấn đáp</div>
            <h1>Phân biệt nhanh 22 cặp dễ nhầm</h1>
          </div>
        </div>
        <p class="doc-lead">Những cặp giảng viên rất hay hỏi "khác nhau ở đâu" — gom từ toàn bộ slide và đề cương học phần.</p>
        <table class="clean-table">
          <thead>
            <tr><th style="width:24%">Cặp dễ nhầm</th><th style="width:38%">Vế thứ nhất</th><th style="width:38%">Vế thứ hai</th></tr>
          </thead>
          <tbody>
            ${PAIRS.map((c) => `
              <tr>
                <td>${esc(c.pair)}<div class="muted" style="font-size:11.5px; margin-top:2px;">${esc(c.files)}</div></td>
                <td><strong style="color:var(--accent); display:block; margin-bottom:2px;">${esc(c.leftLabel)}</strong>${esc(c.leftDesc)}</td>
                <td><strong style="color:var(--accent); display:block; margin-bottom:2px;">${esc(c.rightLabel)}</strong>${esc(c.rightDesc)}</td>
              </tr>`).join("")}
          </tbody>
        </table>`;
      return;
    }

    const l = LESSON_MAP[state.selectedLessonId] || LESSONS[0];
    const qs = topicQs(l.id);
    const done = !!state.progress.studied[l.id];
    const svg = DIAGRAMS[l.diagramKey] || "";

    const conceptsHtml = l.concepts.map((c) => {
      const stepsHtml = c.steps && c.steps.length
        ? `<ul>${c.steps.map((s) => `<li>${fmtBullet(s)}</li>`).join("")}</ul>`
        : "";
      const tableHtml = c.table
        ? `<table class="clean-table">
            <thead><tr>${c.table.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
            <tbody>${c.table.rows.map((r) => `<tr>${r.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
          </table>`
        : "";
      const pcHtml = (c.pros || c.cons)
        ? `<div class="pros-cons-inline">
            ${c.pros ? `<div class="pc-pro"><span>+</span>${esc(c.pros)}</div>` : ""}
            ${c.cons ? `<div class="pc-con"><span>−</span>${esc(c.cons)}</div>` : ""}
          </div>`
        : "";
      const noteHtml = c.note ? `<div class="note-line"><strong>Lưu ý:</strong> ${esc(c.note)}</div>` : "";

      return `
        <section class="concept">
          <h2>${esc(c.name)}</h2>
          <p class="concept-idea">${esc(c.idea)}</p>
          ${stepsHtml}
          ${tableHtml}
          ${pcHtml}
          ${noteHtml}
        </section>`;
    }).join("");

    const slidesHtml = l.slides && l.slides.length
      ? `<section class="slides-section">
          <div class="sub-heading">Hình sơ đồ từ slide gốc (bấm để phóng to)</div>
          <div class="thumb-grid">
            ${l.slides.map((s) => `
              <figure class="thumb" data-zoom-src="${esc(s.src)}" data-zoom-cap="${esc(s.label)}">
                <img src="${esc(s.src)}" alt="${esc(s.label)}" loading="lazy" />
                <figcaption>${esc(s.label)}</figcaption>
              </figure>`).join("")}
          </div>
        </section>`
      : "";

    const qaHtml = l.oralQA && l.oralQA.length
      ? `<section class="qa-section">
          <div class="sub-heading">Chốt nhanh ý vấn đáp</div>
          ${l.oralQA.map((item) => `
            <details class="qa-row">
              <summary>${esc(item.q)}</summary>
              <div class="qa-ans">${esc(item.a)}</div>
            </details>`).join("")}
        </section>`
      : "";

    main.innerHTML = `
      <div class="doc-head">
        <div>
          <div class="doc-kicker">Bài ${l.order}/11 · ${esc(l.filename)}</div>
          <h1>${esc(l.title)}</h1>
        </div>
        <div class="doc-actions">
          <button id="btnMarkDone" class="btn ${done ? "btn-done" : "btn-ghost"}">${done ? "✓ Đã ôn" : "Đánh dấu đã ôn"}</button>
          <button id="btnGoPractice" class="btn btn-primary">Luyện vấn đáp (${qs.length}) →</button>
        </div>
      </div>

      <p class="doc-lead">${esc(l.oneLiner)}</p>

      ${svg ? `<div class="diagram-card">${svg}</div>` : ""}

      ${conceptsHtml}
      ${qaHtml}
      ${slidesHtml}

      <div class="doc-footer">
        <button id="btnGoPracticeBottom" class="btn btn-primary">Luyện ${qs.length} câu vấn đáp Bài ${l.order} →</button>
        ${l.order < LESSONS.length ? `<button id="btnNextLesson" class="btn btn-ghost">Bài tiếp: ${esc(LESSONS[l.order].shortTitle)} →</button>` : ""}
      </div>`;

    main.querySelector("#btnMarkDone").addEventListener("click", () => {
      state.progress.studied[l.id] = !state.progress.studied[l.id];
      saveProgress();
      updateGlobalStats();
      renderLessonSidebar();
      renderKnowledgeMain();
    });
    const toPractice = () => openPracticeTopic(l.id);
    main.querySelector("#btnGoPractice").addEventListener("click", toPractice);
    main.querySelector("#btnGoPracticeBottom").addEventListener("click", toPractice);
    main.querySelector("#btnNextLesson")?.addEventListener("click", () => openLesson(LESSONS[l.order].id));

    main.querySelectorAll("[data-zoom-src]").forEach((el) => {
      el.addEventListener("click", () => {
        document.getElementById("lightboxImg").src = el.dataset.zoomSrc;
        document.getElementById("lightboxCaption").textContent = el.dataset.zoomCap || "";
        document.getElementById("lightbox").classList.remove("hidden");
      });
    });
  }

  // ==================== TAB 2: BÀI TẬP TỪNG BÀI (VẤN ĐÁP) ====================
  function getTopicFilteredPool() {
    const all = topicQs(state.selectedTopicId);
    if (state.topicKindFilter === "all") return all;
    if (state.topicKindFilter === "unmastered") return all.filter((q) => !isKnown(q.id));
    return all.filter((q) => q.kind === state.topicKindFilter);
  }

  function renderPracticeSidebar() {
    const list = document.getElementById("practiceTopicList");
    list.innerHTML = TOPICS.map((t) => {
      const qs = topicQs(t.id);
      const ok = qs.filter((q) => isKnown(q.id)).length;
      const active = state.selectedTopicId === t.id;
      return `
        <button class="side-item ${active ? "active" : ""}" data-tid="${t.id}">
          <span class="side-idx">${t.order <= 11 ? String(t.order).padStart(2, "0") : (t.id === "syl" ? "★" : "⚡")}</span>
          <span class="side-name">${esc(t.short)}</span>
          <span class="side-score ${ok === qs.length && qs.length ? "full" : ""}">${ok}/${qs.length}</span>
        </button>`;
    }).join("");

    list.querySelectorAll("[data-tid]").forEach((b) => {
      b.addEventListener("click", () => {
        state.selectedTopicId = b.dataset.tid;
        state.topicKindFilter = "all";
        state.topicShowAns = false;
        state.topicCurId = pickNext(topicQs(b.dataset.tid), null);
        renderPracticeSidebar();
        renderPracticeMain();
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    });
  }

  function renderPracticeMain() {
    const wrap = document.getElementById("practiceMain");
    const topic = TOPIC_MAP[state.selectedTopicId] || TOPICS[0];
    const allTopicQs = topicQs(topic.id);
    const pool = getTopicFilteredPool();
    const knownInTopic = allTopicQs.filter((q) => isKnown(q.id)).length;

    if (!state.topicCurId || !pool.some((q) => q.id === state.topicCurId)) {
      state.topicCurId = pickNext(pool, null);
      state.topicShowAns = false;
    }
    const curQ = state.topicCurId ? Q_MAP[state.topicCurId] : null;
    const kinds = [...new Set(allTopicQs.map((q) => q.kind))];

    const filterChips = [
      { k: "all", label: `Tất cả (${allTopicQs.length})` },
      { k: "unmastered", label: `Chưa thuộc (${allTopicQs.length - knownInTopic})` },
      ...kinds.map((k) => ({ k, label: k }))
    ];

    const drillHtml = curQ ? `
      <div class="drill-card" aria-live="polite">
        <div class="drill-meta">
          <span>${isKnown(curQ.id) ? '<span class="known-dot"></span>Đã thuộc · ' : ""}${esc(topic.short)}</span>
          <span class="kind-pill">${esc(curQ.kind)}</span>
        </div>
        <h2 class="drill-q">${fmtOral(curQ.q)}</h2>
        <div class="drill-ans ${state.topicShowAns ? "" : "hidden"}">${ansBlockHtml(curQ)}</div>
        <div class="drill-actions">
          <button id="tShow" class="btn btn-primary">${state.topicShowAns ? "Ẩn đáp án" : "Xem đáp án"} <kbd>Space</kbd></button>
          <button id="tKnow" class="btn btn-ghost">Đã thuộc <kbd>K</kbd></button>
          <button id="tNot" class="btn btn-ghost">Chưa thuộc <kbd>J</kbd></button>
          <button id="tNext" class="btn btn-ghost">Câu khác <kbd>N</kbd></button>
        </div>
        <p class="drill-hint">Tự nói thành tiếng theo khung 4 bước trước khi bấm Space xem đáp án và câu Hỏi thêm.</p>
      </div>` : `
      <div class="drill-card" style="min-height:180px; justify-content:center; align-items:center; text-align:center;">
        <p style="margin:0 0 12px; font-size:16px;">Bạn đã thuộc hết các câu trong bộ lọc này!</p>
        <button id="tResetFilter" class="btn btn-ghost">Xem lại tất cả câu của bài</button>
      </div>`;

    const cardsHtml = pool.map((q, idx) => {
      const known = isKnown(q.id);
      const open = state.topicExpandAll || !!state.topicOpenedCards[q.id];
      return `
        <article class="oral-card ${known ? "is-known" : ""}" data-cid="${q.id}">
          <div class="oral-card-top">
            <div style="min-width:0;">
              <div class="muted" style="font-size:12px;">Câu ${idx + 1} · ${esc(q.kind)}</div>
              <h3 class="oral-card-q" data-toggle-ans="${q.id}">${fmtOral(q.q)}</h3>
            </div>
            <div class="oral-card-btns">
              <button class="btn btn-sm btn-ghost" data-toggle-ans="${q.id}">${open ? "Ẩn" : "Đáp án"}</button>
              <button class="btn btn-sm ${known ? "btn-done" : "btn-ghost"}" data-mark-card="${q.id}">${known ? "✓ Đã thuộc" : "Chưa thuộc"}</button>
            </div>
          </div>
          ${open ? `<div class="oral-card-body">${ansBlockHtml(q)}</div>` : ""}
        </article>`;
    }).join("");

    wrap.innerHTML = `
      <div class="doc-head">
        <div>
          <div class="doc-kicker">Luyện vấn đáp theo bài · Đã thuộc ${knownInTopic}/${allTopicQs.length}</div>
          <h1>${esc(topic.title)}</h1>
        </div>
        ${topic.lessonId ? `<button id="btnViewTheory" class="btn btn-ghost">Xem kiến thức bài này</button>` : ""}
      </div>

      <div class="chips">
        ${filterChips.map((c) => `<button class="chip ${state.topicKindFilter === c.k ? "on" : ""}" data-kfilter="${esc(c.k)}">${esc(c.label)}</button>`).join("")}
      </div>

      ${drillHtml}

      <div class="bank-bar">
        <h2>Toàn bộ câu hỏi của chủ đề này (${pool.length} câu)</h2>
        <button id="btnToggleExpandAll" class="btn btn-sm btn-ghost">${state.topicExpandAll ? "Ẩn tất cả đáp án" : "Mở tất cả đáp án"}</button>
      </div>
      <div class="oral-list">${cardsHtml || '<p class="muted">Không có câu nào khớp bộ lọc.</p>'}</div>`;

    wrap.querySelector("#btnViewTheory")?.addEventListener("click", () => openLesson(topic.lessonId));
    wrap.querySelectorAll("[data-kfilter]").forEach((b) => {
      b.addEventListener("click", () => {
        state.topicKindFilter = b.dataset.kfilter;
        state.topicShowAns = false;
        state.topicCurId = pickNext(getTopicFilteredPool(), null);
        renderPracticeMain();
      });
    });

    wrap.querySelector("#tResetFilter")?.addEventListener("click", () => {
      state.topicKindFilter = "all";
      renderPracticeMain();
    });

    wrap.querySelector("#tShow")?.addEventListener("click", () => {
      state.topicShowAns = !state.topicShowAns;
      renderPracticeMain();
    });
    wrap.querySelector("#tKnow")?.addEventListener("click", () => markTopicDrill(true));
    wrap.querySelector("#tNot")?.addEventListener("click", () => markTopicDrill(false));
    wrap.querySelector("#tNext")?.addEventListener("click", () => {
      state.topicCurId = pickNext(getTopicFilteredPool(), state.topicCurId);
      state.topicShowAns = false;
      renderPracticeMain();
    });

    wrap.querySelector("#btnToggleExpandAll").addEventListener("click", () => {
      state.topicExpandAll = !state.topicExpandAll;
      if (!state.topicExpandAll) state.topicOpenedCards = {};
      renderPracticeMain();
    });

    wrap.querySelectorAll("[data-toggle-ans]").forEach((el) => {
      el.addEventListener("click", () => {
        const id = el.dataset.toggleAns;
        if (state.topicExpandAll) {
          state.topicExpandAll = false;
          pool.forEach((x) => { if (x.id !== id) state.topicOpenedCards[x.id] = true; });
          delete state.topicOpenedCards[id];
        } else {
          state.topicOpenedCards[id] = !state.topicOpenedCards[id];
        }
        renderPracticeMain();
      });
    });

    wrap.querySelectorAll("[data-mark-card]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.markCard;
        state.progress.known[id] = !isKnown(id);
        saveProgress();
        updateGlobalStats();
        renderPracticeSidebar();
        renderPracticeMain();
      });
    });
  }

  function markTopicDrill(knownVal) {
    if (!state.topicCurId) return;
    if (knownVal) state.progress.known[state.topicCurId] = true;
    else delete state.progress.known[state.topicCurId];
    saveProgress();
    updateGlobalStats();
    state.topicCurId = pickNext(getTopicFilteredPool(), state.topicCurId);
    state.topicShowAns = false;
    renderPracticeSidebar();
    renderPracticeMain();
  }

  // ==================== TAB 3: TỔNG HỢP ====================
  function getSummaryPool() {
    if (state.summaryFilter === "all") return QUESTIONS;
    if (state.summaryFilter === "unmastered") return QUESTIONS.filter((q) => !isKnown(q.id));
    if (state.summaryFilter === "hard") {
      return QUESTIONS.filter((q) => q.kind === "Tình huống" || q.kind === "Hỏi xoáy" || q.kind === "Phân biệt");
    }
    return topicQs(state.summaryFilter);
  }

  function renderSummary() {
    updateGlobalStats();

    // Left progress rows
    const progEl = document.getElementById("summaryProgressList");
    progEl.innerHTML = TOPICS.map((t) => {
      const qs = topicQs(t.id);
      const ok = qs.filter((q) => isKnown(q.id)).length;
      const pct = qs.length ? Math.round((ok / qs.length) * 100) : 0;
      const active = state.summaryFilter === t.id;
      return `
        <div class="prog-row ${active ? "on" : ""}" data-sfilter="${t.id}">
          <span>${esc(t.short)}</span>
          <div class="prog-track"><i style="width:${pct}%"></i></div>
          <span>${ok}/${qs.length}</span>
        </div>`;
    }).join("");

    progEl.querySelectorAll("[data-sfilter]").forEach((row) => {
      row.addEventListener("click", () => {
        state.summaryFilter = state.summaryFilter === row.dataset.sfilter ? "all" : row.dataset.sfilter;
        state.summaryCurId = pickNext(getSummaryPool(), null);
        state.summaryShowAns = false;
        renderSummary();
      });
    });

    // Right Drill Card
    const card = document.getElementById("summaryDrillCard");
    const pool = getSummaryPool();
    if (!state.summaryCurId || !pool.some((q) => q.id === state.summaryCurId)) {
      state.summaryCurId = pickNext(pool, null);
      state.summaryShowAns = false;
    }
    const q = state.summaryCurId ? Q_MAP[state.summaryCurId] : null;
    const unmasteredTotal = QUESTIONS.filter((x) => !isKnown(x.id)).length;

    const topChips = [
      { k: "all", label: `Tất cả (${QUESTIONS.length})` },
      { k: "unmastered", label: `Chưa thuộc (${unmasteredTotal})` },
      { k: "hard", label: "Hỏi xoáy · Tình huống · Phân biệt" },
      ...TOPICS.map((t) => ({ k: t.id, label: t.short }))
    ];

    const bodyHtml = q ? `
      <div class="drill-meta">
        <span>${isKnown(q.id) ? '<span class="known-dot"></span>Đã thuộc · ' : ""}${esc(TOPIC_MAP[q.topic]?.title || "")}</span>
        <span class="kind-pill">${esc(q.kind)}</span>
      </div>
      <h2 class="drill-q">${fmtOral(q.q)}</h2>
      <div class="drill-ans ${state.summaryShowAns ? "" : "hidden"}">${ansBlockHtml(q)}</div>
      <div class="drill-actions">
        <button id="sShow" class="btn btn-primary">${state.summaryShowAns ? "Ẩn đáp án" : "Xem đáp án"} <kbd>Space</kbd></button>
        <button id="sKnow" class="btn btn-ghost">Đã thuộc <kbd>K</kbd></button>
        <button id="sNot" class="btn btn-ghost">Chưa thuộc <kbd>J</kbd></button>
        <button id="sNext" class="btn btn-ghost">Câu khác <kbd>N</kbd></button>
      </div>
      <p class="drill-hint">Luyện ngẫu nhiên trên cả ${QUESTIONS.length} câu. Câu chưa thuộc được hỏi trước. Phím tắt: Space, K, J, N.</p>
    ` : `
      <div style="padding:40px 10px; text-align:center;">
        <p style="font-size:17px; margin:0 0 14px;">Bạn đã thuộc toàn bộ câu hỏi trong phạm vi này!</p>
        <button id="sBackAll" class="btn btn-primary">Luyện lại toàn bộ ${QUESTIONS.length} câu</button>
      </div>`;

    card.innerHTML = `
      <div class="chips">
        ${topChips.map((c) => `<button class="chip ${state.summaryFilter === c.k ? "on" : ""}" data-sf="${esc(c.k)}">${esc(c.label)}</button>`).join("")}
      </div>
      ${bodyHtml}`;

    card.querySelectorAll("[data-sf]").forEach((b) => {
      b.addEventListener("click", () => {
        state.summaryFilter = b.dataset.sf;
        state.summaryCurId = pickNext(getSummaryPool(), null);
        state.summaryShowAns = false;
        renderSummary();
      });
    });

    card.querySelector("#sBackAll")?.addEventListener("click", () => {
      state.summaryFilter = "all";
      state.summaryCurId = pickNext(QUESTIONS, null);
      state.summaryShowAns = false;
      renderSummary();
    });

    card.querySelector("#sShow")?.addEventListener("click", () => {
      state.summaryShowAns = !state.summaryShowAns;
      renderSummary();
    });
    card.querySelector("#sKnow")?.addEventListener("click", () => markSummaryDrill(true));
    card.querySelector("#sNot")?.addEventListener("click", () => markSummaryDrill(false));
    card.querySelector("#sNext")?.addEventListener("click", () => {
      state.summaryCurId = pickNext(getSummaryPool(), state.summaryCurId);
      state.summaryShowAns = false;
      renderSummary();
    });
  }

  function markSummaryDrill(knownVal) {
    if (!state.summaryCurId) return;
    if (knownVal) state.progress.known[state.summaryCurId] = true;
    else delete state.progress.known[state.summaryCurId];
    saveProgress();
    state.summaryCurId = pickNext(getSummaryPool(), state.summaryCurId);
    state.summaryShowAns = false;
    renderSummary();
  }

  // ==================== SEARCH & KEYBOARD ====================
  function initSearch() {
    const input = document.getElementById("globalSearch");
    const drop = document.getElementById("searchDropdown");

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (!q) { drop.classList.add("hidden"); return; }
      const hits = [];
      LESSONS.forEach((l) => {
        const hay = `${l.title} ${l.shortTitle} ${l.oneLiner} ${l.concepts.map((c) => c.name).join(" ")}`.toLowerCase();
        if (hay.includes(q)) hits.push({ label: `Bài ${l.order}: ${l.shortTitle}`, kind: "Kiến thức", go: () => openLesson(l.id) });
      });
      QUESTIONS.forEach((item) => {
        if (`${item.q} ${item.a.join(" ")}`.toLowerCase().includes(q)) {
          hits.push({ label: item.q, kind: "Vấn đáp", go: () => openPracticeTopic(item.topic, item.id) });
        }
      });
      PAIRS.forEach((c) => {
        if (c.pair.toLowerCase().includes(q)) {
          hits.push({ label: c.pair, kind: "So sánh", go: () => { state.knowledgeView = "compare"; switchTab("knowledge"); } });
        }
      });

      drop.innerHTML = hits.length
        ? hits.slice(0, 10).map((h, i) => `
            <div class="search-item" data-h="${i}"><span class="search-label">${esc(h.label)}</span><span class="search-kind">${esc(h.kind)}</span></div>`).join("")
        : `<div class="search-item"><span class="muted">Không có kết quả</span></div>`;

      drop.querySelectorAll("[data-h]").forEach((el) => {
        el.addEventListener("click", () => {
          hits[Number(el.dataset.h)].go();
          input.value = "";
          drop.classList.add("hidden");
        });
      });
      drop.classList.remove("hidden");
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-wrap")) drop.classList.add("hidden");
    });
  }

  function boot() {
    document.querySelectorAll(".nav-tab").forEach((b) => {
      b.addEventListener("click", () => switchTab(b.dataset.tab));
    });
    document.getElementById("navCompare").addEventListener("click", () => {
      state.knowledgeView = "compare";
      renderLessonSidebar();
      renderKnowledgeMain();
      window.scrollTo({ top: 0, behavior: "instant" });
    });

    document.getElementById("resetProgress").addEventListener("click", () => {
      if (!confirm("Đặt lại toàn bộ trạng thái đã ôn và đã thuộc?")) return;
      state.progress = { studied: {}, known: {} };
      saveProgress();
      updateGlobalStats();
      switchTab(state.tab);
    });

    const lb = document.getElementById("lightbox");
    document.getElementById("lightboxClose").addEventListener("click", () => lb.classList.add("hidden"));
    lb.addEventListener("click", (e) => { if (e.target === lb) lb.classList.add("hidden"); });

    // Keyboard shortcuts matching thdabezt.github.io/sa-on-tap: Space, K, J, N
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !lb.classList.contains("hidden")) { lb.classList.add("hidden"); return; }
      if (e.ctrlKey || e.metaKey || e.altKey || e.target.matches("input, textarea, select")) return;
      const k = e.key.toLowerCase();

      if (state.tab === "practice") {
        if (k === " " && e.target.tagName !== "BUTTON") { e.preventDefault(); state.topicShowAns = !state.topicShowAns; renderPracticeMain(); }
        else if (k === "k") markTopicDrill(true);
        else if (k === "j") markTopicDrill(false);
        else if (k === "n") { state.topicCurId = pickNext(getTopicFilteredPool(), state.topicCurId); state.topicShowAns = false; renderPracticeMain(); }
      } else if (state.tab === "summary") {
        if (k === " " && e.target.tagName !== "BUTTON") { e.preventDefault(); state.summaryShowAns = !state.summaryShowAns; renderSummary(); }
        else if (k === "k") markSummaryDrill(true);
        else if (k === "j") markSummaryDrill(false);
        else if (k === "n") { state.summaryCurId = pickNext(getSummaryPool(), state.summaryCurId); state.summaryShowAns = false; renderSummary(); }
      }
    });

    initSearch();
    updateGlobalStats();
    switchTab("knowledge");
  }

  boot();
})();
