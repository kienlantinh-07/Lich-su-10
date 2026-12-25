// ==========================================
// STATE & HELPERS
// ==========================================
const PRACTICE_STORAGE_KEY = 'su10_practice_v1';
const EXAM_HISTORY_KEY = 'su10_exam_history_v1';

const desktopPracticeMQ = window.matchMedia('(min-width: 901px)');
function isDesktopPracticeMode() {
  return desktopPracticeMQ.matches;
}

const state = {
  currentView: 'practice',
  practicePart: 'mcq', // 'mcq' | 'tf' | 'essay'
  practiceIndex: 0,
  topicFilter: 'all',
  retryWrongMode: false,
  retryIds: [],
  // Practice answers
  mcqAnswers: {},       // { id: 'A' | 'B' | 'C' | 'D' } (stored by original letter)
  mcqOrders: {},        // { id: [0,1,2,3] } (display permutation of option indices)
  tfAnswers: {},        // { id: { a: true/false, b: ..., c: ..., d: ... } }
  tfRevealed: {},       // { id: true }
  essayMemorized: {},   // { id: true }
  essayRevealed: {},    // { id: true }
  essayNotes: {},       // { id: 'string' }
  lastUpdated: null,
  // Exam state
  exam: null,           // { mcq: [], mcqOrders: [], tf: [] }
  examMcq: {},          // { idx: 'A' } (stored by original letter)
  examTf: {},           // { idx: { a: true/false, ... } }
  examSubmitted: false,
  timerInterval: null,
  secondsLeft: 35 * 60
};

function createShuffledOrder() {
  const arr = [0, 1, 2, 3];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function stripOptionPrefix(optText) {
  return String(optText).replace(/^[A-D]\.\s*/, '');
}

function getMcqDisplayOptions(q, order) {
  const perm = (Array.isArray(order) && order.length === 4) ? order : [0, 1, 2, 3];
  const letters = ['A', 'B', 'C', 'D'];
  let correctDisplayLetter = q.answer;
  const items = perm.map((origIdx, dispIdx) => {
    const origLetter = letters[origIdx];
    const displayLetter = letters[dispIdx];
    if (origLetter === q.answer) {
      correctDisplayLetter = displayLetter;
    }
    return {
      displayLetter,
      origLetter,
      text: `${displayLetter}. ${stripOptionPrefix(q.options[origIdx])}`
    };
  });
  return { items, correctDisplayLetter };
}

function ensurePracticeMcqOrders(forceReshuffle = false) {
  let changed = false;
  MCQ_QUESTIONS.forEach(q => {
    if (forceReshuffle || !Array.isArray(state.mcqOrders[q.id]) || state.mcqOrders[q.id].length !== 4) {
      state.mcqOrders[q.id] = createShuffledOrder();
      changed = true;
    }
  });
  if (changed) savePracticeState();
}

function loadPracticeState() {
  try {
    const raw = localStorage.getItem(PRACTICE_STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    state.mcqAnswers = saved.mcqAnswers || {};
    state.mcqOrders = saved.mcqOrders || {};
    state.tfAnswers = saved.tfAnswers || {};
    state.tfRevealed = saved.tfRevealed || {};
    state.essayMemorized = saved.essayMemorized || {};
    state.essayNotes = saved.essayNotes || {};
    state.lastUpdated = saved.lastUpdated || null;
  } catch (e) {
    console.warn('Could not load practice state', e);
  }
}

function savePracticeState() {
  try {
    state.lastUpdated = Date.now();
    localStorage.setItem(PRACTICE_STORAGE_KEY, JSON.stringify({
      mcqAnswers: state.mcqAnswers,
      mcqOrders: state.mcqOrders,
      tfAnswers: state.tfAnswers,
      tfRevealed: state.tfRevealed,
      essayMemorized: state.essayMemorized,
      essayNotes: state.essayNotes,
      lastUpdated: state.lastUpdated
    }));
  } catch (e) {
    console.warn('Could not save practice state', e);
  }
}

loadPracticeState();
ensurePracticeMcqOrders(false);

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Thang điểm Đúng/Sai theo quy chuẩn Bộ GD&ĐT: 1 ý = 0,1đ; 2 ý = 0,25đ; 3 ý = 0,5đ; 4 ý = 1,0đ
function getTfQuestionScore(rightCount) {
  const scores = [0, 0.1, 0.25, 0.5, 1.0];
  return scores[Math.max(0, Math.min(4, rightCount))] || 0;
}

function renderBadges(topicKey, levelKey) {
  const t = TOPICS[topicKey];
  const l = levelKey ? LEVELS[levelKey] : null;
  let html = '<div class="badges">';
  if (t) {
    html += `<span class="badge" style="background:${t.bg};color:${t.color}">${t.label}</span>`;
  }
  if (l) {
    html += `<span class="badge" style="background:${l.bg};color:${l.color}">${l.label}</span>`;
  }
  html += '</div>';
  return html;
}

function renderTable(table) {
  if (!table) return '';
  let html = '<div class="data-table-wrap"><table class="data-table"><thead><tr>';
  table.headers.forEach(h => {
    html += `<th>${escapeHtml(h)}</th>`;
  });
  html += '</tr></thead><tbody>';
  table.rows.forEach(row => {
    html += '<tr>';
    row.forEach(cell => {
      html += `<td>${escapeHtml(cell)}</td>`;
    });
    html += '</tr>';
  });
  html += '</tbody></table>';
  if (table.source) {
    html += `<div class="table-source">${escapeHtml(table.source)}</div>`;
  }
  html += '</div>';
  return html;
}

function renderExcerpt(excerpt, citation) {
  if (!excerpt) return '';
  return `
    <div class="source-excerpt">
      <div>${escapeHtml(excerpt)}</div>
      ${citation ? `<div class="source-citation">${escapeHtml(citation)}</div>` : ''}
    </div>
  `;
}

function renderRefTable(q, kind = 'mcq') {
  if (typeof getRefTableForQuestion !== 'function') return '';
  const ref = getRefTableForQuestion(q, kind);
  if (!ref || !ref.table) return '';
  const { table, highlightRow } = ref;

  let rowsHtml = '';
  table.rows.forEach((row, rIdx) => {
    const isHl = rIdx === highlightRow;
    rowsHtml += `<tr class="${isHl ? 'ref-row-highlight' : ''}">`;
    row.forEach((cell, cIdx) => {
      if (cell === '__COLSPAN__') return;
      const isColspan = row[cIdx + 1] === '__COLSPAN__';
      const content = cIdx === 0 ? `<strong>${escapeHtml(cell)}</strong>` : escapeHtml(cell);
      rowsHtml += `<td${isColspan ? ' colspan="2"' : ''} style="${cIdx > 0 ? 'text-align:left;' : ''}">${content}</td>`;
    });
    rowsHtml += '</tr>';
  });

  return `
    <details class="ref-table-box" open>
      <summary class="ref-table-summary">📊 Bảng hệ thống kiến thức: ${escapeHtml(table.title)}</summary>
      <div class="data-table-wrap" style="margin:0.55rem 0 0;">
        <table class="data-table ref-data-table">
          <thead><tr>${table.headers.map(h => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    </details>
  `;
}

// ==========================================
// NAVIGATION
// ==========================================
const mainNavEl = document.getElementById('main-nav');
const menuToggleBtn = document.getElementById('btn-menu-toggle');

function closeMobileMenu() {
  if (!mainNavEl || !menuToggleBtn) return;
  mainNavEl.classList.remove('open');
  menuToggleBtn.setAttribute('aria-expanded', 'false');
  menuToggleBtn.textContent = '☰';
}

if (menuToggleBtn && mainNavEl) {
  menuToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = mainNavEl.classList.toggle('open');
    menuToggleBtn.setAttribute('aria-expanded', String(isOpen));
    menuToggleBtn.textContent = isOpen ? '✕' : '☰';
  });

  document.addEventListener('click', (e) => {
    if (mainNavEl.classList.contains('open') && !e.target.closest('.app-header')) {
      closeMobileMenu();
    }
  });
}

function switchView(view) {
  state.currentView = view;
  closeMobileMenu();
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.view === view));
  document.getElementById('view-practice').classList.toggle('hidden', view !== 'practice');
  document.getElementById('view-exam').classList.toggle('hidden', view !== 'exam');
  document.getElementById('view-stats').classList.toggle('hidden', view !== 'stats');
  document.getElementById('view-summary').classList.toggle('hidden', view !== 'summary');
  if (view === 'stats') {
    renderStatsDashboard();
  } else if (view === 'exam') {
    renderExamHistory();
  }
}

document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});

// ==========================================
// PRACTICE MODE
// ==========================================
document.querySelectorAll('#practice-subtabs .sub-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    state.practicePart = tab.dataset.part;
    state.practiceIndex = 0;
    state.retryWrongMode = false;
    state.retryIds = [];
    document.querySelectorAll('#practice-subtabs .sub-tab').forEach(t => t.classList.toggle('active', t === tab));
    renderPractice();
  });
});

document.getElementById('topic-filter').addEventListener('change', (e) => {
  state.topicFilter = e.target.value;
  state.practiceIndex = 0;
  state.retryWrongMode = false;
  state.retryIds = [];
  renderPractice();
});

document.getElementById('btn-shuffle-options').addEventListener('click', () => {
  ensurePracticeMcqOrders(true);
  renderPractice();
});

document.getElementById('btn-reset-practice').addEventListener('click', () => {
  state.practiceIndex = 0;
  state.retryWrongMode = false;
  state.retryIds = [];
  if (state.practicePart === 'mcq') {
    state.mcqAnswers = {};
    ensurePracticeMcqOrders(true);
  } else if (state.practicePart === 'tf') {
    state.tfAnswers = {};
    state.tfRevealed = {};
  } else if (state.practicePart === 'essay') {
    state.essayMemorized = {};
    state.essayRevealed = {};
    state.essayNotes = {};
  }
  savePracticeState();
  renderPractice();
});

function getFilteredList(arr) {
  if (state.topicFilter === 'all') return arr;
  return arr.filter(q => q.topic === state.topicFilter);
}

function getWrongIdsForPart(part, respectTopicFilter = true) {
  if (part === 'mcq') {
    const list = respectTopicFilter ? getFilteredList(MCQ_QUESTIONS) : MCQ_QUESTIONS;
    return list.filter(q => state.mcqAnswers[q.id] && state.mcqAnswers[q.id] !== q.answer).map(q => q.id);
  }
  if (part === 'tf') {
    const list = respectTopicFilter ? getFilteredList(TF_QUESTIONS) : TF_QUESTIONS;
    return list.filter(q => {
      if (!state.tfRevealed[q.id]) return false;
      const userAns = state.tfAnswers[q.id] || {};
      return q.statements.some(st => userAns[st.key] !== st.answer);
    }).map(q => q.id);
  }
  return [];
}

function startRetryWrongMode(part, ids) {
  if (!ids || ids.length === 0) return;
  state.practicePart = part;
  state.practiceIndex = 0;
  state.retryWrongMode = true;
  state.retryIds = [...ids];
  ids.forEach(id => {
    if (part === 'mcq') {
      delete state.mcqAnswers[id];
    } else if (part === 'tf') {
      delete state.tfAnswers[id];
      delete state.tfRevealed[id];
    }
  });
  savePracticeState();
  document.querySelectorAll('#practice-subtabs .sub-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.part === part);
  });
  renderPractice();
}

document.getElementById('btn-retry-wrong').addEventListener('click', () => {
  if (state.retryWrongMode) {
    state.practiceIndex = 0;
    state.retryWrongMode = false;
    state.retryIds = [];
    renderPractice();
    return;
  }
  const wrongIds = getWrongIdsForPart(state.practicePart, true);
  if (wrongIds.length === 0) return;
  startRetryWrongMode(state.practicePart, wrongIds);
});

function updateRetryButton() {
  const shuffleBtn = document.getElementById('btn-shuffle-options');
  if (shuffleBtn) {
    shuffleBtn.classList.toggle('hidden', state.practicePart !== 'mcq');
  }
  const btn = document.getElementById('btn-retry-wrong');
  if (!btn) return;
  btn.classList.toggle('hidden', state.practicePart === 'essay');
  if (state.retryWrongMode) {
    btn.disabled = false;
    btn.classList.add('active');
    btn.textContent = `✕ Thoát làm lại (${state.retryIds.length} câu)`;
  } else {
    const wrongCount = getWrongIdsForPart(state.practicePart, true).length;
    btn.classList.remove('active');
    btn.disabled = wrongCount === 0;
    btn.textContent = `🔁 Làm lại câu sai (${wrongCount})`;
  }
}

function updatePracticeStats() {
  let total = 0, done = 0, correct = 0, wrong = 0;

  if (state.practicePart === 'mcq') {
    let list = getFilteredList(MCQ_QUESTIONS);
    if (state.retryWrongMode) list = list.filter(q => state.retryIds.includes(q.id));
    total = list.length;
    list.forEach(q => {
      const ans = state.mcqAnswers[q.id];
      if (ans) {
        done++;
        if (ans === q.answer) correct++;
        else wrong++;
      }
    });
  } else if (state.practicePart === 'tf') {
    let list = getFilteredList(TF_QUESTIONS);
    if (state.retryWrongMode) list = list.filter(q => state.retryIds.includes(q.id));
    total = list.length * 4;
    list.forEach(q => {
      if (state.tfRevealed[q.id]) {
        const userAns = state.tfAnswers[q.id] || {};
        q.statements.forEach(st => {
          done++;
          if (userAns[st.key] === st.answer) correct++;
          else wrong++;
        });
      }
    });
  } else if (state.practicePart === 'essay') {
    const list = getFilteredList(ESSAY_QUESTIONS);
    total = list.length;
    list.forEach(q => {
      if (state.essayMemorized[q.id]) {
        done++;
        correct++;
      }
    });
  }

  document.getElementById('stat-done').textContent = done;
  document.getElementById('stat-total').textContent = total;
  document.getElementById('stat-correct').textContent = correct;
  document.getElementById('stat-wrong').textContent = wrong;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  document.getElementById('practice-progress').style.width = `${pct}%`;
  updateRetryButton();
}

function getCurrentPracticeList() {
  if (state.practicePart === 'mcq') {
    let list = getFilteredList(MCQ_QUESTIONS);
    if (state.retryWrongMode) list = list.filter(q => state.retryIds.includes(q.id));
    return list;
  }
  if (state.practicePart === 'tf') {
    let list = getFilteredList(TF_QUESTIONS);
    if (state.retryWrongMode) list = list.filter(q => state.retryIds.includes(q.id));
    return list;
  }
  return getFilteredList(ESSAY_QUESTIONS);
}

function getPracticeQuestionStatus(q) {
  if (state.practicePart === 'mcq') {
    const ans = state.mcqAnswers[q.id];
    if (!ans) return 'unanswered';
    return ans === q.answer ? 'correct' : 'wrong';
  }
  if (state.practicePart === 'tf') {
    if (!state.tfRevealed[q.id]) return 'unanswered';
    const userAns = state.tfAnswers[q.id] || {};
    const allRight = q.statements.every(st => userAns[st.key] === st.answer);
    return allRight ? 'correct' : 'wrong';
  }
  return state.essayMemorized[q.id] ? 'correct' : 'unanswered';
}

function buildPracticeSidebar(list) {
  const sidebar = document.createElement('aside');
  sidebar.className = 'practice-sidebar';

  let doneCount = 0, correctCount = 0, wrongCount = 0;
  list.forEach(q => {
    const st = getPracticeQuestionStatus(q);
    if (st === 'correct') { doneCount++; correctCount++; }
    else if (st === 'wrong') { doneCount++; wrongCount++; }
  });

  const isEssay = state.practicePart === 'essay';
  const summaryText = isEssay
    ? `${doneCount}/${list.length} đã thuộc`
    : `${doneCount}/${list.length} (Đúng ${correctCount} · Sai ${wrongCount})`;

  const legendHtml = isEssay
    ? `
      <span class="legend-item"><span class="legend-dot dot-correct"></span>Đã thuộc</span>
      <span class="legend-item"><span class="legend-dot dot-unanswered"></span>Chưa thuộc</span>
    `
    : `
      <span class="legend-item"><span class="legend-dot dot-correct"></span>Đúng</span>
      <span class="legend-item"><span class="legend-dot dot-wrong"></span>Sai</span>
      <span class="legend-item"><span class="legend-dot dot-unanswered"></span>Chưa làm</span>
    `;

  const btnsHtml = list.map((q, idx) => {
    const st = getPracticeQuestionStatus(q);
    let cls = 'p-nav-btn';
    if (st === 'correct') cls += ' status-correct';
    else if (st === 'wrong') cls += ' status-wrong';
    if (idx === state.practiceIndex) cls += ' is-current';
    return `<button class="${cls}" data-idx="${idx}" title="Câu ${q.id}">${q.id}</button>`;
  }).join('');

  sidebar.innerHTML = `
    <div class="sidebar-head">
      <div class="sidebar-title">Danh sách câu hỏi</div>
      <div class="sidebar-summary">${summaryText}</div>
    </div>
    <div class="sidebar-legend">${legendHtml}</div>
    <div class="practice-nav-grid">${btnsHtml}</div>
  `;

  sidebar.querySelectorAll('.p-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.practiceIndex = Number(btn.dataset.idx);
      renderPractice();
    });
  });

  return sidebar;
}

function attachDesktopCardChrome(card, list, idx) {
  const hintBar = document.createElement('div');
  hintBar.className = 'shortcut-hint-bar';
  let keysHtml = '';
  if (state.practicePart === 'mcq') {
    keysHtml = `
      <span>Phím tắt:</span>
      <span class="kbd-hint">1</span>–<span class="kbd-hint">4</span> / <span class="kbd-hint">A</span>–<span class="kbd-hint">D</span> Chọn đáp án
      · <span class="kbd-hint">←</span>/<span class="kbd-hint">→</span> Chuyển câu
    `;
  } else if (state.practicePart === 'tf') {
    keysHtml = `
      <span>Phím tắt:</span>
      <span class="kbd-hint">1</span>/<span class="kbd-hint">D</span> Đúng
      · <span class="kbd-hint">2</span>/<span class="kbd-hint">S</span> Sai
      · <span class="kbd-hint">←</span>/<span class="kbd-hint">→</span> Chuyển câu
    `;
  } else {
    keysHtml = `
      <span>Phím tắt:</span>
      <span class="kbd-hint">Space</span> Hiện/Ẩn đáp án
      · <span class="kbd-hint">M</span> Đã thuộc
      · <span class="kbd-hint">←</span>/<span class="kbd-hint">→</span> Chuyển câu
    `;
  }
  hintBar.innerHTML = `
    <span class="practice-counter">Câu ${idx + 1} / ${list.length}</span>
    <div class="shortcut-keys">${keysHtml}</div>
  `;
  card.prepend(hintBar);

  const footer = document.createElement('div');
  footer.className = 'practice-card-footer';
  footer.innerHTML = `
    <button class="btn btn-outline btn-prev-q" ${idx <= 0 ? 'disabled' : ''}>← Câu trước</button>
    <span class="practice-counter">Câu ${idx + 1} / ${list.length}</span>
    <button class="btn btn-primary btn-next-q" ${idx >= list.length - 1 ? 'disabled' : ''}>Câu tiếp theo →</button>
  `;
  footer.querySelector('.btn-prev-q').addEventListener('click', () => {
    if (state.practiceIndex > 0) {
      state.practiceIndex--;
      renderPractice();
    }
  });
  footer.querySelector('.btn-next-q').addEventListener('click', () => {
    if (state.practiceIndex < list.length - 1) {
      state.practiceIndex++;
      renderPractice();
    }
  });
  card.appendChild(footer);
}

function renderPractice() {
  const container = document.getElementById('practice-list');
  container.innerHTML = '';

  if (state.retryWrongMode) {
    const banner = document.createElement('div');
    banner.className = 'retry-banner';
    banner.innerHTML = `
      <span>🔁 <strong>Chế độ làm lại câu sai:</strong> Đang ôn lại <strong>${state.retryIds.length}</strong> câu bạn đã trả lời chưa đúng.</span>
      <button class="btn btn-outline" id="btn-exit-retry" style="padding:0.35rem 0.8rem;font-size:0.84rem;">Quay lại tất cả câu hỏi</button>
    `;
    container.appendChild(banner);
    banner.querySelector('#btn-exit-retry').addEventListener('click', () => {
      state.practiceIndex = 0;
      state.retryWrongMode = false;
      state.retryIds = [];
      renderPractice();
    });
  }

  const list = getCurrentPracticeList();
  const desktopMode = isDesktopPracticeMode();

  if (state.practicePart === 'essay') {
    const bar = document.createElement('div');
    bar.className = 'essay-toolbar';
    bar.innerHTML = `
      <span>📖 <strong>Học Tự luận chủ động:</strong> Tự nhẩm hoặc ghi nhanh dàn ý trước, rồi bấm <em>Hiện gợi ý trả lời</em> để đối chiếu với đáp án và đánh dấu <strong>Đã thuộc</strong>.</span>
      <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
        <button class="btn btn-outline" id="btn-essay-show-all" style="padding:0.35rem 0.75rem;font-size:0.82rem;">👁️ Hiện tất cả</button>
        <button class="btn btn-outline" id="btn-essay-hide-all" style="padding:0.35rem 0.75rem;font-size:0.82rem;">🙈 Ẩn tất cả</button>
      </div>
    `;
    container.appendChild(bar);
    bar.querySelector('#btn-essay-show-all').addEventListener('click', () => {
      ESSAY_QUESTIONS.forEach(q => { state.essayRevealed[q.id] = true; });
      renderPractice();
    });
    bar.querySelector('#btn-essay-hide-all').addEventListener('click', () => {
      state.essayRevealed = {};
      renderPractice();
    });
  }

  if (list.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'q-card';
    const msg = state.practicePart === 'mcq'
      ? 'Không có câu hỏi nào trong bài học đã chọn.'
      : state.practicePart === 'tf'
        ? 'Không có câu hỏi Đúng/Sai nào cho bài học đã chọn (Đề cương có câu Đúng/Sai ở Bài 5 và Bài 6).'
        : 'Không có câu hỏi Tự luận nào cho bài học đã chọn (Đề cương có câu Tự luận ở Bài 5 và Bài 6).';
    empty.innerHTML = `<p style="color:var(--text-muted);">${msg}</p>`;
    container.appendChild(empty);
    updatePracticeStats();
    return;
  }

  if (desktopMode) {
    if (state.practiceIndex < 0) state.practiceIndex = 0;
    if (state.practiceIndex >= list.length) state.practiceIndex = list.length - 1;

    const split = document.createElement('div');
    split.className = 'practice-split-layout';

    const mainCol = document.createElement('div');
    mainCol.className = 'practice-main-col';

    const currentQ = list[state.practiceIndex];
    let card;
    if (state.practicePart === 'mcq') card = buildPracticeMcqCard(currentQ, true);
    else if (state.practicePart === 'tf') card = buildPracticeTfCard(currentQ, true);
    else card = buildPracticeEssayCard(currentQ, true);

    attachDesktopCardChrome(card, list, state.practiceIndex);
    mainCol.appendChild(card);

    split.appendChild(mainCol);
    split.appendChild(buildPracticeSidebar(list));
    container.appendChild(split);

    if (state.practicePart === 'essay' && state.topicFilter === 'all') {
      container.appendChild(buildStudyTipsCard());
    }
  } else {
    // Mobile: giữ nguyên danh sách cuộn dọc như cũ
    if (state.practicePart === 'mcq') {
      list.forEach(q => container.appendChild(buildPracticeMcqCard(q, false)));
    } else if (state.practicePart === 'tf') {
      list.forEach(q => container.appendChild(buildPracticeTfCard(q, false)));
    } else {
      list.forEach(q => container.appendChild(buildPracticeEssayCard(q, false)));
      if (state.topicFilter === 'all') {
        container.appendChild(buildStudyTipsCard());
      }
    }
  }

  updatePracticeStats();
}

function buildPracticeEssayCard(q, desktopMode = false) {
  const card = document.createElement('div');
  const isMemorized = Boolean(state.essayMemorized[q.id]);
  const isRevealed = Boolean(state.essayRevealed[q.id]);
  const noteVal = state.essayNotes[q.id] || '';
  card.className = `q-card essay-card ${isMemorized ? 'memorized' : ''}`;

  const introHtml = q.intro
    ? `<p style="margin-bottom:0.55rem;font-size:0.92rem;line-height:1.6;">${escapeHtml(q.intro)}</p>`
    : '';

  const pointsHtml = (q.points && q.points.length > 0)
    ? `<ul class="essay-points">${q.points.map(p => `
        <li>
          <span class="essay-point-heading">• ${escapeHtml(p.heading)}:</span>
          ${escapeHtml(p.detail)}
        </li>
      `).join('')}</ul>`
    : '';

  let essayTableHtml = '';
  if (q.table) {
    essayTableHtml = `
      <div class="data-table-wrap" style="margin-top:0.4rem;">
        <table class="essay-table">
          <thead><tr>${q.table.headers.map(h => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
          <tbody>${q.table.rows.map(r => `<tr><td><strong>${escapeHtml(r[0])}</strong></td><td>${escapeHtml(r[1])}</td></tr>`).join('')}</tbody>
        </table>
      </div>
    `;
  }

  card.innerHTML = `
    <div class="q-header">
      <span class="q-num">Câu ${q.id} (Tự luận)</span>
      <div class="badges">
        ${isMemorized ? '<span class="badge" style="background:var(--success-bg);color:var(--success);">✓ Đã thuộc</span>' : ''}
        <span class="badge" style="background:${TOPICS[q.topic].bg};color:${TOPICS[q.topic].color}">${TOPICS[q.topic].label}</span>
      </div>
    </div>
    <div class="q-text" style="font-weight:600;margin-bottom:0.5rem;">${escapeHtml(q.question)}</div>
    <textarea class="essay-scratchpad" placeholder="Ghi nhanh các ý chính để tự kiểm tra trí nhớ (không bắt buộc)...">${escapeHtml(noteVal)}</textarea>
    <div class="essay-actions">
      <button class="btn btn-primary btn-toggle-essay">${isRevealed ? '🙈 Ẩn gợi ý trả lời' : '👁️ Hiện gợi ý trả lời'}</button>
      <button class="btn ${isMemorized ? 'btn-memorized' : 'btn-outline'} btn-toggle-memorized">
        ${isMemorized ? '✓ Đã thuộc câu này' : '☐ Đánh dấu đã thuộc'}
      </button>
    </div>
    ${isRevealed ? `
      <div class="essay-answer-box">
        <div style="font-weight:700;color:var(--primary-dark);margin-bottom:0.35rem;">📌 Dàn ý &amp; Đáp án trọng tâm:</div>
        ${introHtml}
        ${pointsHtml}
        ${essayTableHtml}
      </div>
    ` : ''}
  `;

  card.querySelector('.essay-scratchpad').addEventListener('input', (e) => {
    state.essayNotes[q.id] = e.target.value;
    savePracticeState();
  });

  card.querySelector('.btn-toggle-essay').addEventListener('click', () => {
    state.essayRevealed[q.id] = !isRevealed;
    if (desktopMode) renderPractice();
    else card.replaceWith(buildPracticeEssayCard(q, false));
  });

  card.querySelector('.btn-toggle-memorized').addEventListener('click', () => {
    if (state.essayMemorized[q.id]) {
      delete state.essayMemorized[q.id];
    } else {
      state.essayMemorized[q.id] = true;
    }
    savePracticeState();
    if (desktopMode) renderPractice();
    else {
      card.replaceWith(buildPracticeEssayCard(q, false));
      updatePracticeStats();
    }
  });

  return card;
}

function buildStudyTipsCard() {
  const card = document.createElement('div');
  card.className = 'matrix-card';
  card.style.marginTop = '1.25rem';
  const boxes = STUDY_TIPS.map(sk => `
    <div class="skill-box">
      <h4>${escapeHtml(sk.title)}</h4>
      <ul>${sk.items.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
    </div>
  `).join('');

  card.innerHTML = `
    <h2>💡 Mẹo ghi nhớ nhanh &amp; Kỹ năng làm bài Lịch Sử 10</h2>
    <div class="skills-grid">${boxes}</div>
  `;
  return card;
}

function buildPracticeMcqCard(q, desktopMode = false) {
  const card = document.createElement('div');
  card.className = 'q-card';
  const chosen = state.mcqAnswers[q.id];
  const isAnswered = Boolean(chosen);
  const isCorrect = chosen === q.answer;
  const { items, correctDisplayLetter } = getMcqDisplayOptions(q, state.mcqOrders[q.id]);

  let optionsHtml = '<div class="mcq-options">';
  items.forEach((item, idx) => {
    let cls = desktopMode ? 'mcq-opt has-keycap' : 'mcq-opt';
    if (isAnswered) {
      if (item.origLetter === q.answer) cls += ' correct';
      else if (item.origLetter === chosen && chosen !== q.answer) cls += ' wrong';
    }
    const labelHtml = desktopMode
      ? `<span class="opt-keycap">${idx + 1}</span><span>${escapeHtml(item.text)}</span>`
      : escapeHtml(item.text);
    optionsHtml += `<button class="${cls}" data-orig-letter="${item.origLetter}" ${isAnswered ? 'disabled' : ''}>${labelHtml}</button>`;
  });
  optionsHtml += '</div>';

  let expHtml = '';
  if (isAnswered) {
    expHtml = `
      <div class="explanation-box ${isCorrect ? 'correct-box' : 'wrong-box'}">
        <div class="explanation-title">
          ${isCorrect ? '✅ Chính xác!' : `❌ Chưa chính xác — Đáp án đúng là ${correctDisplayLetter}`}
        </div>
        <div class="explanation-body">${escapeHtml(q.explanation)}</div>
        ${renderRefTable(q, 'mcq')}
      </div>
    `;
  }

  card.innerHTML = `
    <div class="q-header">
      <span class="q-num">Câu ${q.id}</span>
      ${renderBadges(q.topic, q.level)}
    </div>
    <div class="q-text">${escapeHtml(q.question)}</div>
    ${renderTable(q.table)}
    ${optionsHtml}
    ${expHtml}
  `;

  if (!isAnswered) {
    card.querySelectorAll('.mcq-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        state.mcqAnswers[q.id] = btn.dataset.origLetter;
        savePracticeState();
        if (desktopMode) renderPractice();
        else {
          const newCard = buildPracticeMcqCard(q, false);
          card.replaceWith(newCard);
          updatePracticeStats();
        }
      });
    });
  }

  return card;
}

function buildPracticeTfCard(q, desktopMode = false) {
  const card = document.createElement('div');
  card.className = 'q-card';
  const userAns = state.tfAnswers[q.id] || {};
  const revealed = Boolean(state.tfRevealed[q.id]);
  const selectedCount = Object.keys(userAns).length;
  const nextUnanswered = !revealed ? q.statements.find(st => userAns[st.key] === undefined) : null;

  let stmtsHtml = '<div class="tf-list">';
  q.statements.forEach(st => {
    const val = userAns[st.key];
    let rowCls = 'tf-row';
    let btnTrueCls = 'tf-btn';
    let btnFalseCls = 'tf-btn';

    if (revealed) {
      const right = val === st.answer;
      rowCls += right ? ' correct' : ' wrong';
      if (st.answer === true) btnTrueCls += ' correct-choice';
      else btnFalseCls += ' correct-choice';
      if (!right) {
        if (val === true) btnTrueCls += ' wrong-choice';
        if (val === false) btnFalseCls += ' wrong-choice';
      }
    } else {
      if (desktopMode && nextUnanswered && nextUnanswered.key === st.key) {
        rowCls += ' tf-next-focus';
      }
      if (val === true) btnTrueCls += ' selected';
      if (val === false) btnFalseCls += ' selected';
    }

    stmtsHtml += `
      <div class="${rowCls}">
        <div class="tf-stmt"><strong>${st.key})</strong> ${escapeHtml(st.text)}</div>
        <div class="tf-btns">
          <button class="${btnTrueCls}" data-key="${st.key}" data-val="true" ${revealed ? 'disabled' : ''}>Đúng</button>
          <button class="${btnFalseCls}" data-key="${st.key}" data-val="false" ${revealed ? 'disabled' : ''}>Sai</button>
        </div>
      </div>
    `;
  });
  stmtsHtml += '</div>';

  let footerHtml = '';
  if (!revealed) {
    footerHtml = `
      <div class="tf-hint">
        <span>Đã chọn <strong>${selectedCount}/4</strong> ý — Chọn đủ cả 4 ý a, b, c, d để xem đáp án và giải thích.</span>
      </div>
    `;
  } else {
    const rightCount = q.statements.filter(st => userAns[st.key] === st.answer).length;
    const pts = getTfQuestionScore(rightCount).toFixed(2).replace('.', ',');
    const expItems = q.statements.map(st => {
      const isRight = userAns[st.key] === st.answer;
      return `<li><strong>${st.key}) ${isRight ? '✅' : '❌'}</strong> ${escapeHtml(st.explanation)}</li>`;
    }).join('');
    footerHtml = `
      <div class="explanation-box ${rightCount === 4 ? 'correct-box' : ''}">
        <div class="explanation-title">Kết quả: Đúng ${rightCount}/4 ý (+${pts}đ)</div>
        <ul class="tf-exp-list">${expItems}</ul>
        ${renderRefTable(q, 'tf')}
      </div>
    `;
  }

  card.innerHTML = `
    <div class="q-header">
      <span class="q-num">Câu ${q.id} (Đúng / Sai)</span>
      ${renderBadges(q.topic, null)}
    </div>
    <div class="q-text">${escapeHtml(q.context)}</div>
    ${renderTable(q.table)}
    ${renderExcerpt(q.excerpt, q.citation)}
    ${stmtsHtml}
    ${footerHtml}
  `;

  if (!revealed) {
    card.querySelectorAll('.tf-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!state.tfAnswers[q.id]) state.tfAnswers[q.id] = {};
        state.tfAnswers[q.id][btn.dataset.key] = btn.dataset.val === 'true';
        if (Object.keys(state.tfAnswers[q.id]).length === q.statements.length) {
          state.tfRevealed[q.id] = true;
        }
        savePracticeState();
        if (desktopMode) renderPractice();
        else {
          const newCard = buildPracticeTfCard(q, false);
          card.replaceWith(newCard);
          updatePracticeStats();
        }
      });
    });
  }

  return card;
}

// ==========================================
// DESKTOP KEYBOARD SHORTCUTS & VIEWPORT SYNC
// ==========================================
document.addEventListener('keydown', (e) => {
  if (state.currentView !== 'practice' || !isDesktopPracticeMode()) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

  const list = getCurrentPracticeList();
  if (list.length === 0) return;

  if (e.key === 'ArrowLeft') {
    if (state.practiceIndex > 0) {
      e.preventDefault();
      state.practiceIndex--;
      renderPractice();
    }
    return;
  }

  if (e.key === 'ArrowRight') {
    if (state.practiceIndex < list.length - 1) {
      e.preventDefault();
      state.practiceIndex++;
      renderPractice();
    }
    return;
  }

  const currentQ = list[state.practiceIndex];
  if (!currentQ) return;
  const k = e.key.toLowerCase();

  if (state.practicePart === 'mcq') {
    if (state.mcqAnswers[currentQ.id]) return;
    const keyToIdx = { '1': 0, '2': 1, '3': 2, '4': 3, 'a': 0, 'b': 1, 'c': 2, 'd': 3 };
    if (keyToIdx[k] !== undefined) {
      e.preventDefault();
      const { items } = getMcqDisplayOptions(currentQ, state.mcqOrders[currentQ.id]);
      const chosenItem = items[keyToIdx[k]];
      if (chosenItem) {
        state.mcqAnswers[currentQ.id] = chosenItem.origLetter;
        savePracticeState();
        renderPractice();
      }
    }
  } else if (state.practicePart === 'tf') {
    if (state.tfRevealed[currentQ.id]) return;
    let val = null;
    if (k === '1' || k === 'd') val = true;
    else if (k === '2' || k === 's') val = false;
    if (val !== null) {
      e.preventDefault();
      if (!state.tfAnswers[currentQ.id]) state.tfAnswers[currentQ.id] = {};
      const nextSt = currentQ.statements.find(st => state.tfAnswers[currentQ.id][st.key] === undefined);
      if (nextSt) {
        state.tfAnswers[currentQ.id][nextSt.key] = val;
        if (Object.keys(state.tfAnswers[currentQ.id]).length === currentQ.statements.length) {
          state.tfRevealed[currentQ.id] = true;
        }
        savePracticeState();
        renderPractice();
      }
    }
  } else if (state.practicePart === 'essay') {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      state.essayRevealed[currentQ.id] = !state.essayRevealed[currentQ.id];
      renderPractice();
    } else if (k === 'm') {
      e.preventDefault();
      if (state.essayMemorized[currentQ.id]) delete state.essayMemorized[currentQ.id];
      else state.essayMemorized[currentQ.id] = true;
      savePracticeState();
      renderPractice();
    }
  }
});

if (typeof desktopPracticeMQ.addEventListener === 'function') {
  desktopPracticeMQ.addEventListener('change', () => {
    if (state.currentView === 'practice') renderPractice();
  });
}

// ==========================================
// MOCK EXAM MODE
// ==========================================
function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function generateExam() {
  // Phần I: 12 câu MCQ (3,0đ): 5 Bài 4 + 2 Bài 5 + 5 Bài 6
  // Tránh bốc trùng cặp câu 32 & 41 trong cùng 1 đề thi thử
  const pick = (pool, n, usedIds) => {
    const avail = shuffle(pool.filter(q => !usedIds.has(q.id)));
    const chosen = [];
    for (const q of avail) {
      if (chosen.length >= n) break;
      if ((q.id === 32 && usedIds.has(41)) || (q.id === 41 && usedIds.has(32))) continue;
      usedIds.add(q.id);
      chosen.push(q);
    }
    return chosen;
  };

  const usedMcq = new Set();
  const mcq = [
    ...pick(MCQ_QUESTIONS.filter(q => q.topic === 'bai4'), 5, usedMcq),
    ...pick(MCQ_QUESTIONS.filter(q => q.topic === 'bai5'), 2, usedMcq),
    ...pick(MCQ_QUESTIONS.filter(q => q.topic === 'bai6'), 5, usedMcq)
  ];
  if (mcq.length < 12) {
    mcq.push(...pick(MCQ_QUESTIONS, 12 - mcq.length, usedMcq));
  }

  // Phần II: 4 câu Đúng / Sai = 16 ý (4,0đ) — chọn 1-2 câu Bài 5 và 2-3 câu Bài 6
  const tfBai5 = shuffle(TF_QUESTIONS.filter(q => q.topic === 'bai5'));
  const tfBai6 = shuffle(TF_QUESTIONS.filter(q => q.topic === 'bai6'));
  const nBai5 = Math.random() < 0.5 ? 1 : 2;
  const tf = [...tfBai5.slice(0, nBai5), ...tfBai6.slice(0, 4 - nBai5)];

  const mcqOrders = mcq.map(() => createShuffledOrder());
  return { mcq, mcqOrders, tf };
}

function startNewExam() {
  if (state.timerInterval) clearInterval(state.timerInterval);
  state.exam = generateExam();
  state.examMcq = {};
  state.examTf = {};
  state.examSubmitted = false;
  state.secondsLeft = 35 * 60;

  document.getElementById('exam-home-screen').classList.add('hidden');
  document.getElementById('exam-active-screen').classList.remove('hidden');
  document.getElementById('exam-result-banner').classList.add('hidden');
  document.getElementById('exam-timer-label').textContent = 'Thời gian còn lại';
  document.getElementById('btn-submit-exam').disabled = false;

  renderExam();
  startTimer();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function startTimer() {
  updateTimerDisplay();
  state.timerInterval = setInterval(() => {
    state.secondsLeft--;
    updateTimerDisplay();
    if (state.secondsLeft <= 0) {
      clearInterval(state.timerInterval);
      submitExam();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const el = document.getElementById('exam-timer');
  const m = Math.floor(Math.max(0, state.secondsLeft) / 60);
  const s = Math.max(0, state.secondsLeft) % 60;
  el.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  el.classList.toggle('low', state.secondsLeft <= 300);
}

function renderExam() {
  const container = document.getElementById('exam-questions-container');
  container.innerHTML = '';

  // PHẦN I: MCQ
  const h1 = document.createElement('div');
  h1.className = 'exam-section-header';
  h1.textContent = 'PHẦN I. Trắc nghiệm nhiều lựa chọn (12 câu — 3,0 điểm)';
  container.appendChild(h1);

  state.exam.mcq.forEach((q, idx) => {
    const card = document.createElement('div');
    card.className = 'q-card';
    card.id = `exam-mcq-${idx}`;
    const chosen = state.examMcq[idx];
    const order = (state.exam.mcqOrders && state.exam.mcqOrders[idx]) || [0, 1, 2, 3];
    const { items, correctDisplayLetter } = getMcqDisplayOptions(q, order);

    let optsHtml = '<div class="mcq-options">';
    items.forEach(item => {
      let cls = 'mcq-opt';
      if (state.examSubmitted) {
        if (item.origLetter === q.answer) cls += ' correct';
        else if (item.origLetter === chosen && chosen !== q.answer) cls += ' wrong';
      } else if (item.origLetter === chosen) {
        cls += ' selected';
      }
      optsHtml += `<button class="${cls}" data-orig-letter="${item.origLetter}" ${state.examSubmitted ? 'disabled' : ''}>${escapeHtml(item.text)}</button>`;
    });
    optsHtml += '</div>';

    let expHtml = '';
    if (state.examSubmitted) {
      const ok = chosen === q.answer;
      expHtml = `
        <div class="explanation-box ${ok ? 'correct-box' : 'wrong-box'}">
          <div class="explanation-title">${ok ? '✅ Đúng (+0,25đ)' : `❌ Sai — Đáp án đúng: ${correctDisplayLetter}`}</div>
          <div class="explanation-body">${escapeHtml(q.explanation)}</div>
          ${renderRefTable(q, 'mcq')}
        </div>
      `;
    }

    card.innerHTML = `
      <div class="q-header">
        <span class="q-num">Câu ${idx + 1}</span>
        ${renderBadges(q.topic, q.level)}
      </div>
      <div class="q-text">${escapeHtml(q.question)}</div>
      ${renderTable(q.table)}
      ${optsHtml}
      ${expHtml}
    `;

    if (!state.examSubmitted) {
      card.querySelectorAll('.mcq-opt').forEach(btn => {
        btn.addEventListener('click', () => {
          state.examMcq[idx] = btn.dataset.origLetter;
          card.querySelectorAll('.mcq-opt').forEach(b => b.classList.toggle('selected', b === btn));
          renderExamNav();
        });
      });
    }

    container.appendChild(card);
  });

  // PHẦN II: ĐÚNG / SAI
  const h2 = document.createElement('div');
  h2.className = 'exam-section-header';
  h2.textContent = 'PHẦN II. Trắc nghiệm Đúng / Sai (4 câu / 16 ý — 4,0 điểm)';
  container.appendChild(h2);

  state.exam.tf.forEach((q, idx) => {
    const card = document.createElement('div');
    card.className = 'q-card';
    card.id = `exam-tf-${idx}`;
    const userAns = state.examTf[idx] || {};

    let stmtsHtml = '<div class="tf-list">';
    q.statements.forEach(st => {
      const val = userAns[st.key];
      let rowCls = 'tf-row';
      let btnT = 'tf-btn';
      let btnF = 'tf-btn';

      if (state.examSubmitted) {
        const ok = val === st.answer;
        rowCls += ok ? ' correct' : ' wrong';
        if (st.answer === true) btnT += ' correct-choice';
        else btnF += ' correct-choice';
        if (!ok) {
          if (val === true) btnT += ' wrong-choice';
          if (val === false) btnF += ' wrong-choice';
        }
      } else {
        if (val === true) btnT += ' selected';
        if (val === false) btnF += ' selected';
      }

      stmtsHtml += `
        <div class="${rowCls}">
          <div class="tf-stmt"><strong>${st.key})</strong> ${escapeHtml(st.text)}</div>
          <div class="tf-btns">
            <button class="${btnT}" data-key="${st.key}" data-val="true" ${state.examSubmitted ? 'disabled' : ''}>Đúng</button>
            <button class="${btnF}" data-key="${st.key}" data-val="false" ${state.examSubmitted ? 'disabled' : ''}>Sai</button>
          </div>
        </div>
      `;
    });
    stmtsHtml += '</div>';

    let expHtml = '';
    if (state.examSubmitted) {
      const rightCount = q.statements.filter(st => userAns[st.key] === st.answer).length;
      const pts = getTfQuestionScore(rightCount).toFixed(2).replace('.', ',');
      const items = q.statements.map(st => {
        const ok = userAns[st.key] === st.answer;
        return `<li><strong>${st.key}) ${ok ? '✅' : '❌'}</strong> ${escapeHtml(st.explanation)}</li>`;
      }).join('');
      expHtml = `
        <div class="explanation-box ${rightCount === 4 ? 'correct-box' : ''}">
          <div class="explanation-title">Đúng ${rightCount}/4 ý (+${pts}đ)</div>
          <ul class="tf-exp-list">${items}</ul>
          ${renderRefTable(q, 'tf')}
        </div>
      `;
    }

    card.innerHTML = `
      <div class="q-header">
        <span class="q-num">Câu ${idx + 1} (Phần II)</span>
        ${renderBadges(q.topic, null)}
      </div>
      <div class="q-text">${escapeHtml(q.context)}</div>
      ${renderTable(q.table)}
      ${renderExcerpt(q.excerpt, q.citation)}
      ${stmtsHtml}
      ${expHtml}
    `;

    if (!state.examSubmitted) {
      card.querySelectorAll('.tf-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (!state.examTf[idx]) state.examTf[idx] = {};
          const k = btn.dataset.key;
          state.examTf[idx][k] = btn.dataset.val === 'true';
          const row = btn.closest('.tf-row');
          row.querySelectorAll('.tf-btn').forEach(b => b.classList.toggle('selected', b === btn));
          renderExamNav();
        });
      });
    }

    container.appendChild(card);
  });

  renderExamNav();
}

function renderExamNav() {
  const panel = document.getElementById('exam-nav-panel');
  let html = '';

  // Part I
  html += '<div class="nav-section-title">Phần I (12 câu)</div><div class="q-nav-grid">';
  state.exam.mcq.forEach((q, idx) => {
    let cls = 'q-nav-dot';
    if (state.examSubmitted) {
      cls += state.examMcq[idx] === q.answer ? ' res-correct' : ' res-wrong';
    } else if (state.examMcq[idx]) {
      cls += ' answered';
    }
    html += `<button class="${cls}" onclick="document.getElementById('exam-mcq-${idx}').scrollIntoView({behavior:'smooth',block:'center'})">${idx + 1}</button>`;
  });
  html += '</div>';

  // Part II
  html += '<div class="nav-section-title">Phần II (4 câu Đúng/Sai)</div><div class="q-nav-grid">';
  state.exam.tf.forEach((q, idx) => {
    const ans = state.examTf[idx] || {};
    let cls = 'q-nav-dot';
    if (state.examSubmitted) {
      const allRight = q.statements.every(st => ans[st.key] === st.answer);
      cls += allRight ? ' res-correct' : ' res-wrong';
    } else if (Object.keys(ans).length === 4) {
      cls += ' answered';
    }
    html += `<button class="${cls}" onclick="document.getElementById('exam-tf-${idx}').scrollIntoView({behavior:'smooth',block:'center'})">C${idx + 1}</button>`;
  });
  html += '</div>';

  panel.innerHTML = html;
}

function loadExamHistory() {
  try {
    const raw = localStorage.getItem(EXAM_HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.warn('Could not load exam history', e);
    return [];
  }
}

function saveExamHistoryList(list) {
  try {
    localStorage.setItem(EXAM_HISTORY_KEY, JSON.stringify(list));
  } catch (e) {
    console.warn('Could not save exam history', e);
  }
}

function formatDuration(totalSec) {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function formatDateTime(ts) {
  const d = new Date(ts);
  const pad = n => String(n).padStart(2, '0');
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} lúc ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function renderExamResultBanner(summary, titleText, subtitleText) {
  const banner = document.getElementById('exam-result-banner');
  banner.classList.remove('hidden');
  banner.innerHTML = `
    <div class="result-top">
      <div>
        <h2 style="color:var(--primary-dark);margin-bottom:0.2rem;">${escapeHtml(titleText)}</h2>
        <p style="color:var(--text-muted);font-size:0.9rem;">${escapeHtml(subtitleText)}</p>
      </div>
      <div class="score-circle">
        <span class="score-big">${summary.total7.toFixed(2).replace('.', ',')} / 7,0 đ</span>
        <span class="score-sub">(Quy đổi thang 10: ${summary.total10.toFixed(1).replace('.', ',')} đ)</span>
      </div>
    </div>
    <div class="result-breakdown">
      <div class="breakdown-item">
        Phần I: Trắc nghiệm
        <strong>${summary.mcqCorrect}/12 câu (${summary.mcqScore.toFixed(2).replace('.', ',')}đ)</strong>
      </div>
      <div class="breakdown-item">
        Phần II: Đúng / Sai
        <strong>${summary.tfCorrect}/16 ý (${summary.tfScore.toFixed(2).replace('.', ',')}đ)</strong>
      </div>
    </div>
  `;
}

function submitExam() {
  if (state.examSubmitted) return;
  if (state.timerInterval) clearInterval(state.timerInterval);
  state.examSubmitted = true;
  document.getElementById('btn-submit-exam').disabled = true;

  // Grade Part I (12 * 0.25 = 3.0)
  let mcqCorrect = 0;
  state.exam.mcq.forEach((q, idx) => {
    if (state.examMcq[idx] === q.answer) mcqCorrect++;
  });
  const mcqScore = mcqCorrect * 0.25;

  // Grade Part II (4 câu, thang Bộ GD&ĐT: 0,1 / 0,25 / 0,5 / 1,0 → max 4.0)
  let tfCorrect = 0;
  let tfScore = 0;
  state.exam.tf.forEach((q, idx) => {
    const ans = state.examTf[idx] || {};
    let rightInQ = 0;
    q.statements.forEach(st => {
      if (ans[st.key] === st.answer) rightInQ++;
    });
    tfCorrect += rightInQ;
    tfScore += getTfQuestionScore(rightInQ);
  });

  const total7 = mcqScore + tfScore;
  const total10 = (total7 / 7) * 10;
  const elapsedSeconds = Math.max(0, 35 * 60 - Math.max(0, state.secondsLeft));

  const record = {
    id: Date.now().toString(),
    timestamp: Date.now(),
    elapsedSeconds,
    total7,
    total10,
    mcqCorrect,
    mcqScore,
    tfCorrect,
    tfScore,
    mcqIds: state.exam.mcq.map(q => q.id),
    mcqOrders: state.exam.mcqOrders || state.exam.mcq.map(() => [0, 1, 2, 3]),
    tfIds: state.exam.tf.map(q => q.id),
    examMcq: JSON.parse(JSON.stringify(state.examMcq)),
    examTf: JSON.parse(JSON.stringify(state.examTf))
  };

  const history = loadExamHistory();
  history.unshift(record);
  saveExamHistoryList(history);

  renderExamResultBanner(
    record,
    'Kết quả bài thi thử',
    `Đã lưu vào lịch sử · Thời gian làm bài: ${formatDuration(elapsedSeconds)} · Xem lại đáp án và lời giải chi tiết ở bên dưới.`
  );

  renderExam();
  renderExamHistory();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function reviewExamFromHistory(recordId) {
  const history = loadExamHistory();
  const record = history.find(r => r.id === recordId);
  if (!record) return;

  if (state.timerInterval) clearInterval(state.timerInterval);

  const mcqMap = new Map(MCQ_QUESTIONS.map(q => [q.id, q]));
  const tfMap = new Map(TF_QUESTIONS.map(q => [q.id, q]));

  state.exam = {
    mcq: record.mcqIds.map(id => mcqMap.get(id)).filter(Boolean),
    mcqOrders: record.mcqOrders || record.mcqIds.map(() => [0, 1, 2, 3]),
    tf: record.tfIds.map(id => tfMap.get(id)).filter(Boolean)
  };
  state.examMcq = JSON.parse(JSON.stringify(record.examMcq || {}));
  state.examTf = JSON.parse(JSON.stringify(record.examTf || {}));
  state.examSubmitted = true;

  document.getElementById('exam-home-screen').classList.add('hidden');
  document.getElementById('exam-active-screen').classList.remove('hidden');
  document.getElementById('btn-submit-exam').disabled = true;
  document.getElementById('exam-timer-label').textContent = 'Thời gian đã làm';
  const timerEl = document.getElementById('exam-timer');
  timerEl.textContent = formatDuration(record.elapsedSeconds || 0);
  timerEl.classList.remove('low');

  renderExamResultBanner(
    record,
    'Xem lại đề thi đã làm',
    `Làm bài ngày ${formatDateTime(record.timestamp)} · Thời gian: ${formatDuration(record.elapsedSeconds || 0)}`
  );

  renderExam();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderExamHistory() {
  const container = document.getElementById('exam-history-list');
  const clearBtn = document.getElementById('btn-clear-history');
  if (!container) return;

  const history = loadExamHistory();
  if (clearBtn) clearBtn.classList.toggle('hidden', history.length === 0);

  if (history.length === 0) {
    container.innerHTML = `<p style="color:var(--text-muted);font-size:0.9rem;">Chưa có đề thi thử nào được lưu. Hãy bắt đầu làm đề thi thử và nộp bài để lưu lịch sử tại đây.</p>`;
    return;
  }

  let html = '<div class="history-list">';
  history.forEach((rec, i) => {
    const idxNum = history.length - i;
    html += `
      <div class="history-item">
        <div class="history-meta">
          <div class="history-title">Đề thi thử #${idxNum} — <span class="history-score">${rec.total7.toFixed(2).replace('.', ',')} / 7,0đ</span> <span style="color:var(--text-muted);font-weight:600;font-size:0.86rem;">(Thang 10: ${rec.total10.toFixed(1).replace('.', ',')}đ)</span></div>
          <div class="history-sub">
            📅 ${formatDateTime(rec.timestamp)} · ⏱ ${formatDuration(rec.elapsedSeconds || 0)} ·
            P.I: ${rec.mcqCorrect}/12 · P.II: ${rec.tfCorrect}/16 ý
          </div>
        </div>
        <div class="history-actions">
          <button class="btn btn-primary btn-review-history" data-id="${rec.id}" style="padding:0.4rem 0.85rem;font-size:0.84rem;">👁️ Xem lại đáp án</button>
          <button class="btn btn-outline btn-delete-history" data-id="${rec.id}" style="padding:0.4rem 0.65rem;font-size:0.84rem;" title="Xóa đề này">🗑️</button>
        </div>
      </div>
    `;
  });
  html += '</div>';
  container.innerHTML = html;

  container.querySelectorAll('.btn-review-history').forEach(btn => {
    btn.addEventListener('click', () => reviewExamFromHistory(btn.dataset.id));
  });

  container.querySelectorAll('.btn-delete-history').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!confirm('Xóa đề thi này khỏi lịch sử?')) return;
      const updated = loadExamHistory().filter(r => r.id !== btn.dataset.id);
      saveExamHistoryList(updated);
      renderExamHistory();
    });
  });
}

document.getElementById('btn-start-exam').addEventListener('click', startNewExam);
document.getElementById('btn-new-exam').addEventListener('click', startNewExam);
document.getElementById('btn-submit-exam').addEventListener('click', () => {
  if (confirm('Bạn có chắc chắn muốn nộp bài và chấm điểm ngay không?')) {
    submitExam();
  }
});
document.getElementById('btn-back-exam-history').addEventListener('click', () => {
  if (!state.examSubmitted && state.exam && !confirm('Bài thi đang làm chưa nộp. Bạn có muốn thoát về màn hình lịch sử không?')) {
    return;
  }
  if (state.timerInterval) clearInterval(state.timerInterval);
  document.getElementById('exam-active-screen').classList.add('hidden');
  document.getElementById('exam-home-screen').classList.remove('hidden');
  renderExamHistory();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
document.getElementById('btn-clear-history').addEventListener('click', () => {
  if (!confirm('Bạn có chắc chắn muốn xóa toàn bộ lịch sử các đề đã làm?')) return;
  saveExamHistoryList([]);
  renderExamHistory();
});

// ==========================================
// DETAILED STATISTICS DASHBOARD
// ==========================================
function computeDetailedStats() {
  const parts = {
    mcq: { key: 'mcq', label: 'Phần I: Trắc nghiệm nhiều lựa chọn', total: MCQ_QUESTIONS.length, done: 0, correct: 0, wrong: 0, wrongIds: [] },
    tf: { key: 'tf', label: 'Phần II: Trắc nghiệm Đúng / Sai (tính theo câu)', total: TF_QUESTIONS.length, done: 0, correct: 0, wrong: 0, wrongIds: [], stmtCorrect: 0, stmtTotal: TF_QUESTIONS.length * 4 }
  };

  const topics = {
    bai4: { key: 'bai4', label: TOPICS.bai4.label, total: 0, done: 0, correct: 0, wrong: 0 },
    bai5: { key: 'bai5', label: TOPICS.bai5.label, total: 0, done: 0, correct: 0, wrong: 0 },
    bai6: { key: 'bai6', label: TOPICS.bai6.label, total: 0, done: 0, correct: 0, wrong: 0 }
  };

  MCQ_QUESTIONS.forEach(q => {
    topics[q.topic].total++;
    const ans = state.mcqAnswers[q.id];
    if (ans) {
      parts.mcq.done++;
      topics[q.topic].done++;
      if (ans === q.answer) {
        parts.mcq.correct++;
        topics[q.topic].correct++;
      } else {
        parts.mcq.wrong++;
        parts.mcq.wrongIds.push(q.id);
        topics[q.topic].wrong++;
      }
    }
  });

  TF_QUESTIONS.forEach(q => {
    topics[q.topic].total++;
    if (state.tfRevealed[q.id]) {
      parts.tf.done++;
      topics[q.topic].done++;
      const userAns = state.tfAnswers[q.id] || {};
      const rightStmts = q.statements.filter(st => userAns[st.key] === st.answer).length;
      parts.tf.stmtCorrect += rightStmts;
      if (rightStmts === q.statements.length) {
        parts.tf.correct++;
        topics[q.topic].correct++;
      } else {
        parts.tf.wrong++;
        parts.tf.wrongIds.push(q.id);
        topics[q.topic].wrong++;
      }
    }
  });

  const essayDone = ESSAY_QUESTIONS.filter(q => state.essayMemorized[q.id]).length;

  const totalAll = parts.mcq.total + parts.tf.total;
  const doneAll = parts.mcq.done + parts.tf.done;
  const correctAll = parts.mcq.correct + parts.tf.correct;
  const wrongAll = parts.mcq.wrong + parts.tf.wrong;

  return { parts, topics, totalAll, doneAll, correctAll, wrongAll, essayDone, essayTotal: ESSAY_QUESTIONS.length };
}

function renderStatsDashboard() {
  const container = document.getElementById('stats-dashboard');
  if (!container) return;
  const stats = computeDetailedStats();
  const accAll = stats.doneAll > 0 ? Math.round((stats.correctAll / stats.doneAll) * 100) : 0;

  let partsHtml = '';
  Object.values(stats.parts).forEach(p => {
    const okPct = p.total > 0 ? (p.correct / p.total) * 100 : 0;
    const errPct = p.total > 0 ? (p.wrong / p.total) * 100 : 0;
    const acc = p.done > 0 ? Math.round((p.correct / p.done) * 100) : 0;
    const wrongChips = p.wrongIds.length > 0
      ? `<div class="wrong-chips">${p.wrongIds.map(id => `<span class="wrong-chip">Câu ${id}</span>`).join('')}</div>`
      : `<div style="font-size:0.84rem;color:var(--text-muted);margin-top:0.5rem;">${p.done === 0 ? 'Chưa làm câu nào ở phần này.' : '🎉 Không có câu sai ở phần này!'}</div>`;

    const retryBtn = p.wrongIds.length > 0
      ? `<button class="btn btn-warning-outline btn-stats-retry" data-part="${p.key}" style="margin-top:0.75rem;padding:0.4rem 0.85rem;font-size:0.84rem;">🔁 Làm lại ${p.wrongIds.length} câu sai</button>`
      : '';

    partsHtml += `
      <div class="stat-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
          <strong>${escapeHtml(p.label)}</strong>
          <span class="badge" style="background:#f1f5f9;color:#334155;">Đã làm ${p.done}/${p.total}</span>
        </div>
        <div class="stat-bar-dual">
          <div class="stat-bar-ok" style="width:${okPct}%"></div>
          <div class="stat-bar-err" style="width:${errPct}%"></div>
        </div>
        <div style="display:flex;gap:1rem;font-size:0.88rem;flex-wrap:wrap;">
          <span style="color:var(--success);font-weight:600;">✓ Đúng: ${p.correct}</span>
          <span style="color:var(--danger);font-weight:600;">✗ Sai: ${p.wrong}</span>
          <span style="color:var(--text-muted);">Chưa làm: ${p.total - p.done}</span>
          <span style="font-weight:700;margin-left:auto;">Tỉ lệ đúng: ${acc}%</span>
        </div>
        ${wrongChips}
        ${retryBtn}
      </div>
    `;
  });

  // Add essay progress card
  const essayPct = stats.essayTotal > 0 ? Math.round((stats.essayDone / stats.essayTotal) * 100) : 0;
  partsHtml += `
    <div class="stat-card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
        <strong>Phần III: Tự luận</strong>
        <span class="badge" style="background:var(--success-bg);color:var(--success);">Đã thuộc ${stats.essayDone}/${stats.essayTotal}</span>
      </div>
      <div class="stat-bar-dual">
        <div class="stat-bar-ok" style="width:${essayPct}%"></div>
      </div>
      <div style="font-size:0.88rem;color:var(--text-muted);">
        Hoàn thành ghi nhớ <strong>${essayPct}%</strong> các câu hỏi tự luận trọng tâm.
      </div>
    </div>
  `;

  let topicsHtml = '';
  Object.values(stats.topics).forEach(t => {
    const okPct = t.total > 0 ? (t.correct / t.total) * 100 : 0;
    const errPct = t.total > 0 ? (t.wrong / t.total) * 100 : 0;
    const acc = t.done > 0 ? Math.round((t.correct / t.done) * 100) : 0;
    const info = TOPICS[t.key];
    const needReview = t.done >= 2 && acc < 70;

    topicsHtml += `
      <div class="stat-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
          <span class="badge" style="background:${info.bg};color:${info.color};font-size:0.85rem;">${escapeHtml(t.label)}</span>
          ${needReview ? '<span class="badge" style="background:var(--danger-bg);color:var(--danger);">Cần ôn thêm</span>' : ''}
        </div>
        <div class="stat-bar-dual">
          <div class="stat-bar-ok" style="width:${okPct}%"></div>
          <div class="stat-bar-err" style="width:${errPct}%"></div>
        </div>
        <div style="font-size:0.88rem;display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;">
          <span>Đã làm: <strong>${t.done}/${t.total}</strong></span>
          <span style="color:var(--success);font-weight:600;">Đúng: ${t.correct}</span>
          <span style="color:var(--danger);font-weight:600;">Sai: ${t.wrong}</span>
          <span>Đạt: <strong>${acc}%</strong></span>
        </div>
      </div>
    `;
  });

  container.innerHTML = `
    <div class="matrix-card">
      <h2>Tổng quan kết quả ôn tập Đề cương</h2>
      <div class="stats-grid" style="margin-top:0.85rem;margin-bottom:0;">
        <div class="stat-card">
          <div class="stat-card-label">Tổng số câu đã làm</div>
          <div class="stat-card-value primary">${stats.doneAll} / ${stats.totalAll}</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-label">Số câu trả lời đúng</div>
          <div class="stat-card-value correct">${stats.correctAll}</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-label">Số câu trả lời sai</div>
          <div class="stat-card-value wrong">${stats.wrongAll}</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-label">Tỉ lệ chính xác</div>
          <div class="stat-card-value">${accAll}%</div>
        </div>
      </div>
    </div>

    <div class="matrix-card">
      <h2>Thống kê đúng / sai theo từng Phần</h2>
      <div style="display:grid;gap:1rem;margin-top:0.85rem;">
        ${partsHtml}
      </div>
    </div>

    <div class="matrix-card">
      <h2>Thống kê đúng / sai theo Bài học</h2>
      <div class="stats-grid" style="margin-top:0.85rem;margin-bottom:0;">
        ${topicsHtml}
      </div>
    </div>

    <div class="matrix-card">
      <h2>💾 Lịch sử &amp; Dữ liệu lưu trên thiết bị này</h2>
      <p style="font-size:0.9rem;color:var(--text-muted);margin-bottom:0.85rem;">
        Toàn bộ tiến độ ôn tập (Trắc nghiệm, Đúng/Sai, Tự luận) và <strong>${loadExamHistory().length}</strong> đề thi thử đã làm được lưu tự động trên trình duyệt của máy này${state.lastUpdated ? ` (cập nhật lần cuối: ${formatDateTime(state.lastUpdated)})` : ''}.
      </p>
      <div style="display:flex;flex-wrap:wrap;gap:0.6rem;align-items:center;">
        <button class="btn btn-outline" id="btn-export-local">⬇️ Xuất file sao lưu (.json)</button>
        <label class="btn btn-outline" style="cursor:pointer;">
          ⬆️ Nhập file sao lưu
          <input type="file" id="input-import-local" accept="application/json" style="display:none;" />
        </label>
        <button class="btn btn-outline" id="btn-clear-all-local" style="color:var(--danger);border-color:var(--danger-border);">🗑️ Xóa toàn bộ dữ liệu máy này</button>
      </div>
    </div>
  `;

  container.querySelectorAll('.btn-stats-retry').forEach(btn => {
    btn.addEventListener('click', () => {
      const part = btn.dataset.part;
      state.topicFilter = 'all';
      document.getElementById('topic-filter').value = 'all';
      const wrongIds = getWrongIdsForPart(part, false);
      switchView('practice');
      startRetryWrongMode(part, wrongIds);
    });
  });

  const exportBtn = container.querySelector('#btn-export-local');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      const payload = {
        exportedAt: new Date().toISOString(),
        practice: JSON.parse(localStorage.getItem(PRACTICE_STORAGE_KEY) || '{}'),
        examHistory: loadExamHistory()
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `lich-su-on-tap-su-10-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  const importInput = container.querySelector('#input-import-local');
  if (importInput) {
    importInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(reader.result);
          if (data.practice) {
            localStorage.setItem(PRACTICE_STORAGE_KEY, JSON.stringify(data.practice));
            loadPracticeState();
            ensurePracticeMcqOrders(false);
          }
          if (Array.isArray(data.examHistory)) {
            saveExamHistoryList(data.examHistory);
          }
          renderPractice();
          renderExamHistory();
          renderStatsDashboard();
          alert('Đã nhập dữ liệu lịch sử thành công!');
        } catch (err) {
          alert('File sao lưu không hợp lệ.');
        }
      };
      reader.readAsText(file);
    });
  }

  const clearAllBtn = container.querySelector('#btn-clear-all-local');
  if (clearAllBtn) {
    clearAllBtn.addEventListener('click', () => {
      if (!confirm('Xóa toàn bộ tiến độ ôn tập và lịch sử các đề thi đã làm trên máy này?')) return;
      localStorage.removeItem(PRACTICE_STORAGE_KEY);
      localStorage.removeItem(EXAM_HISTORY_KEY);
      state.mcqAnswers = {};
      state.mcqOrders = {};
      state.tfAnswers = {};
      state.tfRevealed = {};
      state.essayMemorized = {};
      state.essayRevealed = {};
      state.essayNotes = {};
      state.lastUpdated = null;
      ensurePracticeMcqOrders(true);
      renderPractice();
      renderExamHistory();
      renderStatsDashboard();
    });
  }
}

// ==========================================
// INIT
// ==========================================
renderPractice();
renderExamHistory();
