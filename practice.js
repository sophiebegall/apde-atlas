(() => {
  const root=document.querySelector('#practice-view');
  const data=window.APDE_PRACTICE;
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let filter='all',cardFilter=null;
  const chip=(kind,id,title)=>`<button class="study-chip" data-study-kind="${kind}" data-study-id="${id}">${esc(title)}</button>`;
  function render(){
    const shown=data.filter(p=>(filter==='all'||p.topic===filter||(filter==='session'&&p.session))&&(!cardFilter||p.cards.includes(cardFilter)));
    root.innerHTML=`<div class="practice-heading"><h1>Practice problems</h1><p>Try the statement first. Open a hint or worked answer when you need it.</p><p class="subtle">Five selected Ferace exercises, all six problems from the supplied tutoring sheet and the five from the wave problem session (10 Dec 2026). Worked answers are study solutions checked against the equations.</p></div>
      ${filter!=='laplace'&&!cardFilter?`<details class="wave-guide" open><summary><span class="eyebrow">WAVE EXERCISE · FROM THE PROBLEM SESSION</span><h2>Decide three things, then write the formula</h2></summary><div class="practice-body">${window.APDE_WAVE_GUIDE}</div></details>`:''}
      <div class="practice-filters" role="group" aria-label="Filter practice problems">${[['all','All problems'],['laplace','Laplace & Poisson'],['wave','Waves'],['session','Problem session 10 Dec']].map(([id,title])=>`<button class="secondary" data-practice-filter="${id}" aria-pressed="${filter===id&&!cardFilter}">${title}</button>`).join('')}</div>
      <p class="subtle">${shown.length} problems${cardFilter?' applying '+esc(cardFilter):''}</p>
      <div class="practice-list">${shown.map(p=>`<details class="practice-problem" id="problem-${p.id}"><summary><span class="eyebrow">${p.topic==='wave'?'WAVE EQUATION':'LAPLACE / POISSON'}</span><h2>${esc(p.title)}</h2><span class="subtle">${esc(p.source.label)}</span></summary><div class="practice-body">
        <p class="practice-connection">${esc(p.connection)}</p><section class="practice-statement">${p.statement}</section>
        ${p.source.href?`<p><a href="${p.source.href}" target="_blank" rel="noopener">Open the source page ↗</a></p>`:''}
        <details class="practice-hint"><summary>Hint</summary>${p.hint}</details><details class="practice-solution"><summary>Worked answer</summary>${p.answer}</details>
        <h3>Proofs behind this problem</h3><div class="study-chip-list">${p.cards.map(id=>chip('card',id,id+' · '+window.APDE_STUDY_LINKS[id].short)).join('')}</div>
        <h3>Explore the methods</h3><div class="study-chip-list">${p.rooms.map(id=>chip('hole',id,'↗ '+window.CT_HOLE.title(id))).join('')}</div>
      </div></details>`).join('')}</div>`;
    window.renderMathInElement(root);
  }
  root.addEventListener('click',e=>{
    const f=e.target.closest('[data-practice-filter]');if(f){filter=f.dataset.practiceFilter;cardFilter=null;render();root.querySelector(`[data-practice-filter="${filter}"]`).focus();return;}
    const link=e.target.closest('[data-study-kind]');if(link)window.CT_VIEWS.openStudy(link.dataset.studyKind,link.dataset.studyId);
  });
  function open(id){
    if(!data.some(p=>p.id===id))return;
    filter='all';cardFilter=null;render();
    const target=root.querySelector('#problem-'+id);target.open=true;
    target.scrollIntoView({block:'start'});target.querySelector('summary').focus({preventScroll:true});
  }
  window.APDE_PROBLEMS={
    open,
    openForCard:id=>{filter='all';cardFilter=id;render();root.scrollIntoView({block:'start'});},
    reset:()=>{filter='all';cardFilter=null;render();},
    snapshot:()=>({filter,cardFilter,open:[...root.querySelectorAll('details')].map(d=>d.open)}),
    restore:s=>{filter=s.filter;cardFilter=s.cardFilter;render();[...root.querySelectorAll('details')].forEach((d,i)=>d.open=!!s.open[i]);}
  };
  render();
})();
