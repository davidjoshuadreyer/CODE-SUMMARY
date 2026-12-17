(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const count = 5, maxTime = 3 * 3600 * 1000;
  const key = 'tesselate.engr290.written-final.v1';
  const fresh = () => ({ page: 1, done: [], notes: {}, remaining: maxTime, started: null });
  const state = {a: fresh(), b: fresh(), paper: 'a'};
  let canSave = true;
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved && saved.a && saved.b && ['a','b'].includes(saved.paper)) Object.assign(state, saved);
  } catch { canSave = false; }
  const current = () => state[state.paper];
  const isExtra = () => state.paper === 'a' && current().page === 2 && current().extra;
  const item = () => isExtra() ? window.writtenFinal.extra : window.writtenFinal[state.paper][current().page-1];
  const noteKey = () => isExtra() ? '2x' : current().page;
  const paperName = () => 'Paper ' + state.paper.toUpperCase();
  const save = () => {
    try { localStorage.setItem(key, JSON.stringify(state)); }
    catch { canSave = false; }
    if (!canSave) $('saveStatus').textContent = 'Storage unavailable · this tab only';
  };
  const formula = tex => katex.renderToString(tex, {displayMode: true, throwOnError: true});
  function clockTime() {
    const p = current();
    return Math.max(0, p.remaining - (p.started ? Date.now() - p.started : 0));
  }
  function updateClock() {
    const p = current(), ms = clockTime(), secs = Math.ceil(ms/1000);
    if (p.started && !ms) { p.started = null; p.remaining = 0; save(); }
    const mmss = n => (n % 60).toString().padStart(2,'0');
    const time = Math.floor(secs/3600) + ':' + mmss(Math.floor(secs/60)) + ':' + mmss(secs);
    $('time').textContent = time;
    $('play').textContent = p.started ? 'Ⅱ' : '▷';
    $('clock').disabled = !ms || p.page > count;
    $('clock').setAttribute('aria-label', (p.started ? 'Pause' : 'Start') + ' timer, ' + time + ' remaining');
    $('clock').classList.toggle('running-clock', !!p.started);
    const notice = !ms ? 'Time is up. Your work is still here for review.' : '';
    if ($('notice').textContent !== notice) $('notice').textContent = notice;
  }
  function pause() {
    const p = current();
    p.remaining = clockTime();
    p.started = null;
  }
  $('clock').onclick = () => {
    if (current().started) pause();
    else current().started = Date.now();
    updateClock(); save();
  };
  setInterval(updateClock, 500);
  function nav() {
    const p = current();
    document.querySelectorAll('[data-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === state.paper));
    $('numbers').innerHTML = Array.from({length: count}, (_,i) => {
      const n = i + 1, done = p.done.includes(n);
      return `<button data-page="${n}" aria-label="Question ${n}${done?', complete':''}" ${p.page === n ? 'aria-current="step"' : ''} class="${done?'done':''}">${n}</button>`;
    }).join('');
    $('progress').textContent = paperName() + ' · ' + p.done.length + ' of 5 complete';
    $('done').checked = p.done.includes(p.page);
  }
  function renderTables(q) {
    $('data').innerHTML = `<h2>Property tables</h2><p>Selected data for this question. Interpolate between rows as needed.</p>
      ${q.tables.length > 1 ? '<small>Use kJ/kg for h and u, kJ/(kg·K) for s and m³/kg for v.</small>' : ''}` +
      q.tables.map(([title,head,...rows])=> `<div class="table-scroll" tabindex="0" role="region" aria-label="${title}">
        <table><caption>${title}</caption><thead><tr>${head.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead>
        <tbody>${rows.map(row=>`<tr>${row.map(d=>`<td>${d}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`).join('') +
      `<p class="source"><a href="https://online.camosun.ca/d2l/le/content/347881/viewContent/5506286/View" target="_blank" rel="noopener">Full D2L table packet ↗</a></p>`;
  }
  function renderSolution(q) {
    $('solution').innerHTML = `<h2>Worked solution</h2>
      ${q.steps.map(([title, text, ...eqs],i) => `<section class="step">
      <h3>${i+1}. ${title}</h3><p>${text}</p>
      ${eqs.map(eq => `<div class="math">${formula(eq)}</div>`).join('')}</section>`).join('')}
      ${q.sketch ? window.finalFigure(q.sketch) : ''}
      <aside><strong>Check</strong> &nbsp;${q.check}</aside>
      <div class="source"><h3>Why this question?</h3><p>${q.source}</p></div>`;
  }
  const panels = [
    ['tables','data','Property tables','Hide tables'],
    ['notes','work','My work','Hide work'],
    ['solve','solution','Show solution','Hide solution']
  ];
  function panel([button,id,show,hide],open) {
    $(button).setAttribute('aria-expanded', String(open));
    $(button).textContent = open ? hide : show;
    $(id).hidden = !open;
  }
  for (const spec of panels) {
    $(spec[0]).onclick = () => {
      const open = $(spec[1]).hidden;
      if (open && spec[1] === 'solution') renderSolution(item());
      panel(spec,open);
      if (open) {
        $(spec[1]).scrollIntoView({block:'start'});
        if (spec[1] === 'work') $('scratch').focus({preventScroll:true});
      } else $('paper').scrollIntoView({block:'start'});
    };
  }
  function showSummary() {
    const p = current();
    pause();
    const done = p.done.length;
    const other = state.paper === 'a' ? 'b' : 'a';
    $('summary').innerHTML = `<h2>${paperName()} · ${done} of 5 complete</h2>
      <p>${done===count ? 'Every question is marked complete. Select one to check your work.' : 'Select a question to revisit it. Your work is saved here on this device.'}</p>
      <ul>${window.writtenFinal[state.paper].map((q,i)=> `<li><button data-page="${i+1}">${i+1}. ${q.topic}</button><span>${p.done.includes(i+1)?'✓ Complete':'Open'}</span></li>`).join('')}</ul>
      <div class="split"><button id="again">Restart ${paperName()}</button><button id="other" class="primary">Open Paper ${other.toUpperCase()} →</button></div>`;
    $('again').onclick = confirmReset;
    $('other').onclick = () => changePaper(other);
  }
  function draw(focus) {
    const p = current(), n = p.page;
    const end = n > count;
    nav();
    $('summary').hidden = !end;
    $('attempt').hidden = end;
    panels.forEach(spec => panel(spec,false));
    $('solution').replaceChildren();
    $('question').replaceChildren();
    $('scratch').value = '';
    if (end) showSummary();
    else {
      const q = item();
      $('qtitle').textContent = isExtra() ? 'Paper A · Extra question 2' : paperName() + ' · Question ' + n + ' of 5';
      $('question').innerHTML = `<div class="prompt"><span>${n}.</span><div><p>${q.stem}</p>
        <ol>${q.parts.map(part => `<li>${part}</li>`).join('')}</ol>
        ${q.given ? `<p class="givens">${q.given}</p>` : ''}</div></div>
        <strong class="marks">(20)</strong>${window.finalFigure(q.figure)}`;
      $('practiceLabel').textContent = 'Practice · ' + paperName();
      $('page').textContent = isExtra() ? 'Extra' : n + ' of 5';
      $('alternate').hidden = !q.alternate;
      $('done').parentElement.hidden = !!isExtra();
      $('scratch').value = p.notes[noteKey()] || '';
      $('prev').textContent = isExtra() ? '← Back to A2' : '← Previous';
      $('prev').disabled = n === 1;
      $('next').textContent = n === count ? 'Review paper →' : 'Next question →';
      renderTables(q);
    }
    document.title = (end ? 'Summary' : isExtra() ? 'Extra question' : 'Question '+n) + ' · ' + paperName() + ' · ENGR 290 practice';
    updateClock(); save();
    if (focus) {
      $(end ? 'summary' : 'paper').focus({preventScroll:true});
      window.scrollTo(0,0);
    }
  }
  function navigate(set,page,replace=false,extra=false) {
    if (set !== state.paper) pause();
    state.paper = set;
    current().page = page;
    current().extra = !!extra;
    history[replace?'replaceState':'pushState'](null,'','#'+set+page+(isExtra()?'x':''));
    draw(!replace);
  }
  function changePaper(set) {
    if (state.paper !== set) navigate(set,Math.min(state[set].page,count));
  }
  function locationState() {
    const match = location.hash.match(/^#([ab])([1-6])x?$/);
    if (match) {
      if (match[1] !== state.paper) pause();
      state.paper = match[1]; current().page = Number(match[2]); current().extra = location.hash === '#a2x';
    }
  }
  addEventListener('hashchange',()=>{locationState();draw(true);});
  for (const bar of ['numbers','summary']) $(bar).addEventListener('click',e=>{
    const link = e.target.closest('[data-page]');
    if (link) navigate(state.paper,Number(link.dataset.page));
  });
  document.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>changePaper(b.dataset.set));
  $('prev').onclick = () => navigate(state.paper,isExtra() ? 2 : current().page-1);
  $('next').onclick = () => navigate(state.paper,current().page+1);
  $('scratch').oninput = () => { current().notes[noteKey()] = $('scratch').value; save(); };
  $('done').onchange = () => {
    const p=current();
    p.done = p.done.filter(n=>n!==p.page);
    if ($('done').checked) p.done.push(p.page);
    nav(); save();
  };
  $('info').onclick = () => $('details').showModal();
  $('print').onclick = () => window.print();
  function confirmReset() {
    $('details').close();
    $('warning').textContent = 'This clears the work, check marks and timer for '+paperName()+' only.';
    $('confirm').returnValue = '';
    $('confirm').showModal();
  }
  $('reset').onclick = confirmReset;
  $('confirm').onclose = () => {
    if ($('confirm').returnValue !== 'reset') return;
    state[state.paper] = fresh(); navigate(state.paper,1);
  };
  locationState();
  navigate(state.paper,current().page,true,isExtra());
})();
