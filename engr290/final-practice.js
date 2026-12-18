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
  const drills = window.writtenFinal.neighbours;
  const suffix = () => current().extra === true ? 'x' : current().extra || '';
  const extraId = () => state.paper + current().page + suffix();
  const isExtra = () => Object.hasOwn(drills,extraId());
  const item = () => isExtra() ? drills[extraId()] : window.writtenFinal[state.paper][current().page-1];
  const noteKey = () => isExtra() ? current().page + suffix() : current().page;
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
  const {guides, hints, variants, blend, estimates} = window.finalGuide;
  const idForQuestion = () => state.paper + noteKey();
  $('showEstimates').onclick = () => {
    const here = idForQuestion();
    const groups = estimates.map(({cases,why},i)=>{
      let other = 100;
      const links = Object.entries(cases).map(([key,[chance,label]])=>{
        other -= chance;
        const code = key.length > 2 ? key.slice(1) : key.toUpperCase();
        return `<a href="#${key}" ${key===here?'aria-current="page"':''}>
          <strong>${code}</strong><span>${label}</span><b>${chance}%</b>
        </a>`;
      }).join('');
      return `<section>
        <div><h3>Q${i+1} · ${hints[i][0]}</h3><p>${why}</p></div>
        <div class="choices">${links}<div class="other"><span>Other</span><b>${other}%</b></div></div>
      </section>`;
    });
    // Put this question's alternatives and evidence first on narrow screens too.
    const [active] = groups.splice(current().page-1,1);
    $('estimateGroups').innerHTML = active + groups.join('');
    $('estimates').showModal();
    $('estimates').scrollTop = 0;
  };
  $('estimateGroups').onclick = e => {
    if (e.target.closest('a')) $('estimates').close();
  };
  const units = 'h, u in kJ/kg · s in kJ/(kg·K) · v in m³/kg';
  const labels = t => t[0].split(' · ');
  const tabName = t => labels(t)[0] + (labels(t)[0] === 'A-11' ? (t[1][1].startsWith('p ') ? ' liquid' : ' vapour') : '');
  function tableHtml([title,head,...rows], compact=false) {
    const heading = compact && title.startsWith('A-') ? labels([title]).at(-1) : title;
    const col = h => compact ? h.replace(/ \((?:kJ\/kg(?:·K)?|m³\/kg)\)/g,'') : h;
    const unitNote = title.includes('specific heats') ? 'R, cₚ and cᵥ in kJ/(kg·K) · k is dimensionless' : units;
    return `<div class="property"><h3>${heading}</h3><div class="table-scroll" tabindex="0" role="region" aria-label="${title}">
      <table aria-label="${title}"><thead><tr>${head.map(h=>`<th scope="col">${col(h)}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(row=>`<tr>${row.map(d=>`<td>${d}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <small>${unitNote}</small></div>`;
  }
  function selectTable(index) {
    const tables = item().tables;
    for (const tab of $('tableTabs').children) tab.setAttribute('aria-pressed', Number(tab.dataset.table) === index);
    $('rows').innerHTML = tableHtml(tables[index], true);
  }
  function renderTables(q, notation) {
    const heading = paperName()+' · Question '+noteKey();
    $('allHeading').textContent = heading + ' · Tables';
    const html = q.tables.map(t=>tableHtml(t)).join('');
    $('allRows').innerHTML = html;
    $('printTables').innerHTML = `<div class="running"><strong>ENGR 290 Final Exam</strong><strong><i>Dec 2026</i></strong></div><h2>${heading} · Property tables</h2>`+html+
      `<section id="printNotation"><h3>Given values</h3>${notation.givens}
        <h3>Symbol legend</h3><p>${notation.states}</p>${notation.definitions}</section>`;
    $('tableTabs').innerHTML = q.tables.map((t,i)=>`<button data-table="${i}" aria-controls="rows">${tabName(t)}</button>`).join('');
    $('tableTabs').hidden = q.tables.length === 1;
    $('interpolate').open = false;
    $('linear').innerHTML = formula(blend);
  }
  function showTables() {
    $('allData').showModal();
    $('allData').scrollTop=0;
  }
  $('tables').onclick = $('enlarge').onclick = showTables;
  $('closeRows').onclick = () => $('allData').close();
  $('tableTabs').onclick = event => {
    const tab=event.target.closest('[data-table]');
    if (tab) selectTable(Number(tab.dataset.table));
  };

  let selected = 0, expanded = false;
  function openStep(i,all=false) {
    selected = i;
    expanded = all;
    [...$('flowSteps').children].forEach((section,j)=>{
      const open = all || j===i;
      section.classList.toggle('active', j===i);
      section.firstElementChild.setAttribute('aria-expanded', open);
      section.lastElementChild.hidden = !open;
    });
    $('expand').textContent = all ? 'One step' : 'Expand all';
    $('expand').setAttribute('aria-expanded', all);
    selectTable(guides[idForQuestion()][i].table);
  }
  function updateMode() {
    const exam = !!state.exam;
    $('exam').setAttribute('aria-pressed',exam);
    $('guided').setAttribute('aria-pressed',!exam);
    $('flowPanel').hidden = exam;
    $('givenBlock').hidden = $('printNotation').hidden = exam;
    $('paper').classList.toggle('guided-paper',!exam);
    $('mobileGuide').hidden = exam;
    $('alternate').hidden = exam || !$('alternate').querySelector('a');
    $('reference').classList.toggle('tables-only',exam);
    $('interpolate').hidden = exam || !['a3','a5','b3','b4'].includes(idForQuestion());
    if (exam) {
      $('rows').innerHTML = item().tables.map(t=>tableHtml(t,true)).join('');
      [...$('rows').children].forEach((prop,i)=>prop.querySelector('h3').textContent = item().tables[i][0]);
      $('tableTabs').hidden=true;
    } else {
      $('tableTabs').hidden=item().tables.length===1;
      openStep(selected,expanded);
    }
    $('reference').scrollTop = 0;
  }
  for (const mode of ['exam','guided']) $(mode).onclick=()=>{ state.exam=mode==='exam'; updateMode(); save(); };
  function renderNotation(q,id) {
    const notation=window.finalNotation.render(id);
    $('givenBlock').innerHTML = `<div class="split">
      <h3 id="givenHeading">Given values</h3>
      <button class="plain" data-symbols aria-haspopup="dialog" aria-controls="symbols">Symbol legend <span aria-hidden="true">↗</span></button>
      </div>${notation.givens}<p class="conditions">${notation.conditions}</p>`;
    $('symbolQuestion').textContent = paperName()+' · Question '+noteKey()+' · '+q.topic;
    $('symbolContent').innerHTML = `<p class="states">${notation.states}</p>
      <h3>Given values</h3>${notation.givens}
      <h3>Formula and table symbols</h3>
      <p class="symbol-note">A dot means a rate. Use kg/s with kW. Δ means a change. Use kelvin for temperature ratios and logarithms.</p>
      ${notation.definitions}`;
    return notation;
  }
  $('attempt').addEventListener('click',e=>{
    if (e.target.closest('[data-symbols]')) {
      $('symbols').showModal();
      $('symbols').scrollTop=0;
    }
  });
  function setChecks(show) {
    $('hintSheet').classList.toggle('hide-checks',!show);
    $('toggleChecks').setAttribute('aria-pressed',show);
    $('toggleChecks').textContent=show?'Hide checks':'Show checks';
  }
  function showHint(twistsOnly) {
    const n = current().page;
    $('hintTitle').textContent=twistsOnly?'If the unknown changes':'Steps to copy';
    $('hintIntro').hidden=$('allHints').hidden=twistsOnly;
    $('twistIntro').hidden=$('twistPdf').hidden=!twistsOnly;
    if (twistsOnly) {
      $('hintBody').innerHTML=window.finalByHint.renderTwists(n);
    } else {
      $('hintBody').innerHTML=window.finalByHint.render(n,true);
      // Keep practice links in this tab and show the current example first.
      for (const a of $('hintBody').querySelectorAll('a')) a.href=a.hash;
      const match = $('hintBody').querySelector(`a[href="#${idForQuestion()}"]`);
      if (match) $('hintBody').querySelector('.hint-top').after(match.closest('.hint-case'));
    }
    setChecks(false);
    $('hintSheet').showModal();
    $('hintSheet').scrollTop=0;
  }
  $('openHint').onclick=()=>showHint(false);
  $('openTwists').onclick=()=>showHint(true);
  $('toggleChecks').onclick=()=>setChecks($('hintSheet').classList.contains('hide-checks'));
  $('hintBody').onclick=e=>{ if(e.target.closest('a')) $('hintSheet').close(); };
  function renderGuide(q) {
    const n = current().page, id=idForQuestion();
    const notation=renderNotation(q,id);
    const clue = variants[id] || hints[n-1][1];
    $('guideHeading').innerHTML = `<span>Hint ${n}</span> ${q.topic}`;
    $('openTwists').hidden = state.paper !== 'a' || isExtra();
    $('shortSheet').href = 'final-by-hint.pdf?v=twists-1#page=' + (n <= 2 ? 1 : 2);
    $('clueText').innerHTML=clue;
    $('chance').textContent=estimates[n-1].cases[id][0]+'%';
    $('flowSteps').innerHTML = guides[id].map(({title,note,math,kind,table},i)=>{
      const t=q.tables[table], label=q.tables.length>1 ? labels(t)[0] : '';
      return `<section class="guide-step ${kind}"><button data-step="${i}" aria-controls="step-${i}">
        <span class="index">${i+1}</span><span>${title}</span><span class="tag">${label}</span>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 5l5 5 5-5"/></svg></button>
        <div class="explain" id="step-${i}" hidden><p>${note}</p>${math.map(eq=>`<div class="math">${formula(eq)}</div>`).join('')}
          <div class="step-terms">${notation.stepLegends[i]}
            <button type="button" data-symbols aria-haspopup="dialog" aria-controls="symbols" aria-label="Full symbol legend, step ${i+1}">All symbols ↗</button>
          </div>
        </div>
        </section>`;
    }).join('');
    selected=0;
    expanded=false;
    renderTables(q,notation);
    updateMode();
  }
  $('flowSteps').onclick=e=>{
    const button=e.target.closest('[data-step]');
    if (!button) return;
    const i = Number(button.dataset.step);
    if (!expanded && selected === i) {
      const content = $(button.getAttribute('aria-controls'));
      content.hidden = !content.hidden;
      button.setAttribute('aria-expanded', !content.hidden);
      selectTable(guides[idForQuestion()][i].table);
    } else openStep(i);
    const rail=$('reference');
    if (rail.clientHeight < rail.scrollHeight && button.getBoundingClientRect().bottom > rail.getBoundingClientRect().bottom - 90) button.scrollIntoView({block:'nearest'});
    if (rail.scrollHeight>rail.clientHeight && button.getBoundingClientRect().top < rail.getBoundingClientRect().top) rail.scrollTop=0;
  };
  $('expand').onclick=()=>{ openStep(selected,!expanded); $('reference').scrollTop=0; };
  $('mobileGuide').onclick=()=>{ $('flowPanel').scrollIntoView(); $('expand').focus({preventScroll:true}); };
  $('returnPaper').onclick=()=>{ $('paper').focus({preventScroll:true}); window.scrollTo(0,0); };

  function renderSolution(q) {
    $('solution').innerHTML = `<h2>Worked solution</h2>
      ${q.steps.map(([title, text, ...eqs],i) => `<section class="step">
      <h3>${i+1}. ${title}</h3><p>${text}</p>
      ${eqs.map(eq => `<div class="math">${formula(eq)}</div>`).join('')}</section>`).join('')}
      ${q.sketch ? window.finalFigure(q.sketch) : ''}
      <aside><strong>Check</strong> &nbsp;${q.check}</aside>
      <div class="source"><h3>Why this question?</h3><p>${q.source}</p><a href="final-textbook-matches.pdf" target="_blank" rel="noopener">Compare textbook exercises ↗</a></div>
      <button id="backToPaper">↑ Back to question</button>`;
  }
  $('solution').onclick = e => { if (e.target.id === 'backToPaper') $('solve').click(); };
  const panels = [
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
    if ($('symbols').open) $('symbols').close();
    if ($('hintSheet').open) $('hintSheet').close();
    if ($('estimates').open) $('estimates').close();
    nav();
    $('summary').hidden = !end;
    $('attempt').hidden = end;
    $('guideTools').hidden = $('printTables').hidden = end;
    panels.forEach(spec => panel(spec,false));
    $('solution').replaceChildren();
    $('question').replaceChildren();
    $('scratch').value = '';
    if (end) showSummary();
    else {
      const q = item();
      $('qtitle').textContent = isExtra() ? 'Paper A · Extra question ' + noteKey() : paperName() + ' · Question ' + n + ' of 5';
      $('question').innerHTML = `<div class="prompt"><span>${n}.</span><div><p>${q.stem}</p>
        <ol>${q.parts.map(part => `<li>${part}</li>`).join('')}</ol>
        ${q.given ? `<p class="givens">${q.given}</p>` : ''}</div></div>
        <strong class="marks">(20)</strong>
        <section id="givenBlock" aria-labelledby="givenHeading" hidden></section>
        ${window.finalFigure(q.figure)}`;
      $('page').textContent = isExtra() ? 'Extra ' + noteKey() : n + ' of 5';
      const related = Object.keys(drills).filter(k=>k.startsWith(state.paper+n) && k !== idForQuestion());
      $('alternate').hidden = state.exam || !related.length;
      $('alternate').innerHTML = '<strong>Extra practice</strong>' + related.map(k=>
        `<a href="#${k}">${drills[k].topic} →</a>`).join('');
      $('done').parentElement.hidden = !!isExtra();
      $('scratch').value = p.notes[noteKey()] || '';
      $('prev').textContent = isExtra() ? '← Back to A' + n : '← Previous';
      $('prev').disabled = n === 1 && !isExtra();
      $('next').textContent = n === count ? 'Review paper →' : 'Next question →';
      renderGuide(q);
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
    current().extra = extra || false;
    history[replace?'replaceState':'pushState'](null,'','#'+set+page+(isExtra()?suffix():''));
    draw(!replace);
  }
  function changePaper(set) {
    if (state.paper !== set) navigate(set,Math.min(state[set].page,count));
  }
  function locationState() {
    const match = location.hash.match(/^#([ab])([1-6])([xyz]?)$/);
    if (match) {
      if (match[1] !== state.paper) pause();
      state.paper = match[1]; current().page = Number(match[2]); current().extra = match[3] || false;
    }
  }
  addEventListener('hashchange',()=>{locationState();draw(true);});
  for (const bar of ['numbers','summary']) $(bar).addEventListener('click',e=>{
    const link = e.target.closest('[data-page]');
    if (link) navigate(state.paper,Number(link.dataset.page));
  });
  document.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>changePaper(b.dataset.set));
  $('prev').onclick = () => navigate(state.paper,isExtra() ? current().page : current().page-1);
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
  navigate(state.paper,current().page,true,suffix());
})();
