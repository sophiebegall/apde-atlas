// aPDE Atlas shell: five study views, cross-view return state, toast and about dialog.
(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const math = el => el && window.renderMathInElement?.(el, { delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }, { left: '$', right: '$', display: false }], throwOnError: false, strict: 'ignore' });

  const VIEWS = { cards: '#cards-view', hole: '#rabbit-hole-view', arena: '#battle-arena-view', map: '#exam-map-view', practice: '#practice-view' };
  const TABS = { cards: '#cards-tab', hole: '#hole-tab', arena: '#arena-tab', map: '#map-tab', practice: '#practice-tab' };
  let view = 'hole';

  function setView(next) {
    if (!VIEWS[next]) return;
    view = next;
    Object.entries(VIEWS).forEach(([k, sel]) => { $(sel).hidden = k !== next; });
    Object.entries(TABS).forEach(([k, sel]) => { $(sel).classList.toggle('active', k === next); $(sel).setAttribute('aria-pressed', k === next); });
    if (next === 'hole') window.CT_HOLE?.render();
    if (next === 'arena') window.CT_BATTLE_ARENA?.render();
    if (next === 'map') renderMap();
  }
  Object.entries(TABS).forEach(([k, sel]) => $(sel).addEventListener('click', () => {
    trail.length = 0; updateBack();
    if (k === 'practice') window.APDE_PROBLEMS.reset();
    setView(k);
  }));

  let toastTimer;
  function toast(msg) {
    const t = $('#toast'); if (!t) return;
    clearTimeout(toastTimer); t.textContent = msg; t.hidden = false;
    toastTimer = setTimeout(() => (t.hidden = true), 4500);
  }

  // ---------- Exam map ----------
  const MSTORE = 'apde-exam-map-v1';
  let marks = {};
  try { marks = JSON.parse(localStorage.getItem(MSTORE) || '{}') || {}; } catch {}
  const saveMarks = () => { try { localStorage.setItem(MSTORE, JSON.stringify(marks)); } catch {} };
  const STATES = [['method', 'Could pick the method'], ['done', 'Finished it alone']];

  function renderMap() {
    const root = $('#exam-map-view'), data = window.APDE_EXAMS;
    if (!root || !data) return;
    const rows = data.papers.flatMap(p => p.rows.map(r => ({ ...r, paper: p.id })));
    const key = r => r.paper + ' ' + r.q;
    const total = rows.reduce((s, r) => s + r.pts, 0);
    const got = rows.filter(r => marks[key(r)] === 'done').reduce((s, r) => s + r.pts, 0);
    const picked = rows.filter(r => marks[key(r)]).reduce((s, r) => s + r.pts, 0);
    const lap = rows.filter(r => r.topic === 'laplace').reduce((s, r) => s + r.pts, 0);

    root.innerHTML = `
      <div class="em-head">
        <div>
          <span class="eyebrow">EVERY PART II SUBQUESTION · FOUR PAPERS</span>
          <h1>Exam map.</h1>
          <p>Points as printed. ${lap} of ${total} points went to Laplace/Poisson, ${total - lap} to the wave equation — on both real papers the split was exactly 8 : 8. Mark a row only when you did it closed-notes.</p>
        </div>
        <div class="em-totals">
          <div class="em-tot"><strong>${got}</strong><span>pts finished</span></div>
          <div class="em-tot"><strong>${picked}</strong><span>pts attempted</span></div>
          <div class="em-tot"><strong>${total}</strong><span>pts in total</span></div>
        </div>
      </div>
      <div class="em-wrap">
        ${data.papers.map(p => `
          <section class="em-paper">
            <div class="em-paper-head"><h2>${esc(p.title)}</h2><small>${esc(p.weight)} · ${p.rows.reduce((s, r) => s + r.pts, 0)} pts · ${esc(p.file)}</small></div>
            ${p.rows.map(r => {
              const k = key({ ...r, paper: p.id }), st = marks[k];
              return `<div class="em-row">
                <span class="em-q">${esc(r.q)}</span>
                <span class="em-pts">${r.pts} pt</span>
                <span class="em-what">${esc(r.what)}</span>
                <span class="em-method"><span class="em-chip ${r.topic === 'wave' ? 'wave' : ''}">${r.topic === 'wave' ? 'Wave' : 'Laplace'}</span><button data-room="${esc(r.node)}">${esc(r.method)} →</button></span>
                <span class="em-state">${STATES.map(([v, label]) => `<button data-mark="${k}" data-value="${v}" class="${st === v ? 'on' : ''}" title="${esc(label)}">${v === 'method' ? 'Method ✓' : 'Solved ✓'}</button>`).join('')}</span>
              </div>`;
            }).join('')}
          </section>`).join('')}
        <p class="subtle" style="max-width:60ch;line-height:1.8">One academic year of evidence. The December midterm is the closest match; the other papers show the variants. Marks are saved in this browser only.</p>
      </div>`;

    root.querySelectorAll('[data-room]').forEach(b => b.addEventListener('click', () => {
      openStudy('hole', b.dataset.room);
    }));
    root.querySelectorAll('[data-mark]').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.mark;
      marks[k] = marks[k] === b.dataset.value ? undefined : b.dataset.value;
      if (!marks[k]) delete marks[k];
      saveMarks(); renderMap();
    }));
    math(root);
  }

  // Preserve the starting card, expanded details, scroll and focus across study links.
  const trail = [];
  const back = $('#study-back');
  function updateBack() {
    $('#study-return').hidden = !trail.length;
    if (trail.length) back.textContent = '← Back to ' + trail[trail.length - 1].label;
  }
  function capture() {
    const active = document.activeElement;
    let focus = active.id ? '#' + CSS.escape(active.id) : null;
    if (!focus && active.dataset.studyKind) focus = `[data-study-kind="${active.dataset.studyKind}"][data-study-id="${active.dataset.studyId}"]`;
    else if (active.classList.contains('card-reveal')) focus = '.card-reveal';
    const labels = {cards:'flashcard ' + window.APDE_CARDS.current().id, hole:'the rabbit hole', practice:'the practice problem', arena:'Method Arena', map:'the exam map'};
    return {view, label:labels[view], cards:window.APDE_CARDS.snapshot(), practice:window.APDE_PROBLEMS.snapshot(), room:window.CT_HOLE.current(), scroll:scrollY, focus};
  }
  function openStudy(kind, id, node) {
    if(kind === 'canvas') {kind='hole'; id=node || id;}
    if(kind==='hole' && !window.CT_HOLE.has(id)) return;
    if(kind==='card' && !window.APDE_EXAM_CARDS.some(c=>c.id===id)) return;
    if(kind==='problem' && !window.APDE_PRACTICE.some(p=>p.id===id)) return;
    if(kind==='practice-card' && !window.APDE_EXAM_CARDS.some(c=>c.id===id)) return;
    if(!['hole','card','problem','practice-card'].includes(kind)) return;
    trail.push(capture()); updateBack();
    if(kind==='hole') {setView('hole');window.CT_HOLE.open(id,'side');$('#rabbit-hole-view').focus({preventScroll:true});}
    if(kind==='card') {setView('cards');window.APDE_CARDS.open(id);$('#cards-view').scrollIntoView({block:'start'});}
    if(kind==='problem') {setView('practice');window.APDE_PROBLEMS.open(id);}
    if(kind==='practice-card') {setView('practice');window.APDE_PROBLEMS.openForCard(id);$('#practice-view').focus({preventScroll:true});}
  }
  back.addEventListener('click', () => {
    const previous=trail.pop(); if(!previous)return;
    setView(previous.view);
    if(previous.view==='cards')window.APDE_CARDS.restore(previous.cards);
    if(previous.view==='practice')window.APDE_PROBLEMS.restore(previous.practice);
    if(previous.view==='hole')window.CT_HOLE.open(previous.room,'side');
    updateBack();
    requestAnimationFrame(()=>{
      const target=previous.focus && $(VIEWS[previous.view]).querySelector(previous.focus);
      target?.focus({preventScroll:true});
      window.scrollTo({top:previous.scroll,behavior:'instant'});
    });
  });
  window.CT_VIEWS = {toast, openStudy, openExamCard:id=>openStudy('card',id)};

  // ---------- About ----------
  const dialog = $('#source-dialog');
  $('#about').addEventListener('click', () => {
    $('#source-content').innerHTML = `<article class="source-body">
      <h2>Applied PDEs<br>Part II atlas.</h2>
      <p>The <strong>Flashcards</strong> home view covers six Exam 2 questions, with statements, numbered proofs and key checks in the CT Atlas format. The <strong>rabbit hole</strong> explores the ideas and their connections; the <strong>Method Arena</strong> practises the first move on past-paper problems; the <strong>exam map</strong> lists Part II subquestions with their points. <strong>Practice</strong> connects the proofs to eleven exercises from the supplied Ferace and tutoring PDFs, with hints, worked answers and source pages.</p>
      <h3>Sources</h3>
      <ul class="source-list">
        <li><strong>Flashcard answers</strong>: adapted from APDE class-note transcriptions dated 30 October–4 December 2026. Each card names its source dates and sections. These study answers are not an official marking scheme; later-note extensions are labelled separately.</li>
        <li><strong>Lecture notes (typed)</strong>: Applied_PDEs_Lecture_Notes.tex, ch. 5 (Laplace &amp; Poisson) and ch. 6 (Wave)</li>
        <li><strong>Tutoring 26 Nov 2026</strong>: disk (pp. 1–6), annulus (pp. 7–11), square (pp. 12–15), Δu = 4x on the disk (pp. 15–16, unfinished). Elliptic only — no wave exercises.</li>
        <li><strong>Past Part II papers</strong>: Dec-25 midterm, Jan-26 exam, Mock 0, Mock 1 (in <code>applied pdes exams/</code>)</li>
      </ul>
      <p>Practice statements were checked visually against the supplied PDFs. Worked answers are independently derived study solutions; discontinuous data and corner compatibility are flagged where relevant.</p>
      <h3>Two things to know</h3>
      <p>Half-line reflection is covered in the 1 December class notes and appears as a follow-up on Q5. The flashcards retain the existing six-question Exam 2 deck; the 4 December forcing material is a separately labelled follow-up.</p>
      <p>Progress is saved in this browser only.</p>
    </article>`;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0; math($('#source-content'));
  });
  $('#close-dialog').addEventListener('click', () => dialog.close());

  setView('cards');
})();
