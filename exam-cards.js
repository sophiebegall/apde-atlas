(() => {
  const section = document.querySelector('#cards-view');
  const face = section.querySelector('article');
  const exam = window.APDE_EXAM_CARDS;
  const links = window.APDE_STUDY_LINKS;
  const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const all = exam.concat(window.RFA_DATA.nodes.map(n => ({id:n.id, title:n.title, prompt:'Recall the main statement or explanation.', answer:n.precise || n.intuition})));
  const bubbles = section.querySelector('#card-bubbles');
  bubbles.innerHTML = exam.map(c => `<button data-card-goto="${c.id}" aria-label="${esc(c.id+' · '+c.title)}"><span>${c.id}</span><small>${esc(links[c.id].short)}</small></button>`).join('');
  let mode = 'exam', index = 0, revealed = false;
  const deck = () => mode === 'exam' ? exam : all;
  const studyButton = (kind,id,label,why='') => `<button class="study-chip" data-study-kind="${kind}" data-study-id="${esc(id)}">${esc(label)}${why?`<small>${esc(why)}</small>`:''}</button>`;
  function render() {
    const cards = deck(), card = cards[index];
    face.querySelector('small').textContent = card.id + ' · ' + (index+1) + ' / ' + cards.length;
    face.querySelector('h2').textContent = card.title;
    face.querySelector('.card-prompt').textContent = card.prompt;
    const source = face.querySelector('.card-source');
    source.hidden = !card.sources;
    source.textContent = card.sources ? 'Class notes: ' + card.sources : '';
    const answer = face.querySelector('.card-answer');
    answer.hidden = !revealed;
    answer.innerHTML = revealed ? (card.statement ? `
      <section class="sv-part"><h3 class="part-label"><b>01</b> Statement / model</h3>${card.statement}</section>
      <section class="sv-part sv-proof-box"><h3 class="part-label"><b>02</b> Exam proof / derivation</h3>${card.proof}</section>
      <section class="sv-part"><h3 class="part-label"><b>03</b> Key notes &amp; checks</h3>${card.notes}</section>
    ` : card.answer) : '';
    if (revealed) window.renderMathInElement(answer);
    const flip = face.querySelector('.card-reveal');
    flip.textContent = revealed ? 'Hide answer' : 'Reveal answer';
    flip.setAttribute('aria-expanded', String(revealed));
    section.querySelector('.prev').disabled = index === 0;
    section.querySelector('.next').disabled = index === cards.length-1;
    bubbles.querySelectorAll('button').forEach(b=>b.setAttribute('aria-current',String(b.dataset.cardGoto===card.id)));
    section.querySelector('.atlas-toggle').textContent = mode==='exam'?'Browse all atlas cards':'Return to the six exam cards';
    section.querySelector('.atlas-toggle').setAttribute('aria-pressed',String(mode==='all'));
    const map = links[card.id];
    const problems = window.APDE_PRACTICE.filter(p=>p.cards.includes(card.id));
    const priority = card.id==='Q5'?['ferace-wave-polynomial','tutoring-half-line','tutoring-forced']:[];
    const shown = priority.length ? priority.map(id=>problems.find(p=>p.id===id)) : problems.slice(0,3);
    face.querySelector('.card-applications').innerHTML = problems.length ? `<h3>Apply it</h3><div class="study-chip-list">${shown.map(p=>studyButton('problem',p.id,p.title)).join('')}</div>${problems.length>3?studyButton('practice-card',card.id,`All ${problems.length} applications →`):''}` : '';
    face.querySelector('.card-related').innerHTML = map?`<h3>Connected proofs</h3><div class="study-chip-list">${map.related.map(([id,why])=>`<button class="study-chip" data-card-goto="${id}"><b>${id}</b> ${esc(links[id].short)}<small>${esc(why)}</small></button>`).join('')}</div>`:'';
  }
  function open(id, focus=true) {
    const next = exam.findIndex(c=>c.id===id);
    if(next<0)return;
    mode='exam';index=next;revealed=false;render();
    if(focus)face.querySelector('h2').focus();
  }
  section.addEventListener('click', e=>{
    const card=e.target.closest('[data-card-goto]');
    if(card){open(card.dataset.cardGoto,!bubbles.contains(card));return;}
    const target=e.target.closest('[data-study-kind]');
    if(target){e.preventDefault();window.CT_VIEWS.openStudy(target.dataset.studyKind,target.dataset.studyId);}
  });
  function move(delta) { index += delta; revealed = false; render();face.querySelector('h2').focus(); }
  section.querySelector('.prev').onclick = () => move(-1);
  section.querySelector('.next').onclick = () => move(1);
  face.querySelector('.card-reveal').onclick = () => { revealed = !revealed; render(); };
  section.querySelector('.atlas-toggle').onclick=()=>{mode=mode==='exam'?'all':'exam';index=0;revealed=false;render();};
  window.APDE_CARDS={
    open,
    current:()=>deck()[index],
    snapshot:()=>({mode,index,revealed,details:[...answerDetails()].map(d=>d.open)}),
    restore:s=>{({mode,index,revealed}=s);render();[...answerDetails()].forEach((d,i)=>d.open=!!s.details[i]);}
  };
  function answerDetails(){return face.querySelectorAll('.card-answer details');}
  render();
})();
