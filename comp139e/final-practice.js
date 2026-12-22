(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const inline = s => esc(s).replace(/`([^`]+)`/g,'<code>$1</code>');
  const lines = (text, type = '') => `<pre class="${type}"><code>${esc(text).replace(/____/g,'<mark>____</mark>').replace(/\[\[(\d+)\]\]/g,'<mark>_$1_</mark>')}</code></pre>`;
  const letters = 'ABCDEF';
  const range = (n, start = 0) => Array.from({length:n}, (_,i) => i + start);
  const bank = {};
  for (const key of ['A','B','C']) bank[key] = [...window.compShort[key], ...window.compWritten[key]];
  const lectureMap = {
    A:[4,4,3,10,6,9,7,5,11,10,14,13,13,'list','tree','oop','oop','test','classes',10,5,'classes','tree','oop',5,'uml'],
    B:[4,8,3,10,6,9,7,11,14,4,5,13,13,'list','tree','oop','oop','test','uml',4,5,'oop','tree','oop',5,'uml']
  };
  for (const p of ['A','B']) bank[p].forEach((q,i)=>{ q.lecture=lectureMap[p][i]; });
  const storage = 'tesselate.comp139e.final.v1';
  const fresh = () => ({index:0, items:range(26).map(() => ({}))});
  let state = {paper:'C', A:fresh(), B:fresh(), C:fresh()};
  try {
    const loaded = JSON.parse(localStorage.getItem(storage));
    if (loaded && bank[loaded.paper] && ['A','B'].every(p=>loaded[p]?.items?.length===26)) {
      state.A=loaded.A; state.B=loaded.B;
      if (loaded.C?.items?.length===26) state.C=loaded.C;
      state.paper=loaded.paper;
    }
  } catch { warn(); }
  function warn() {
    $('#warning').hidden = false;
    $('#saved').hidden = true;
  }
  function save() {
    try { localStorage.setItem(storage, JSON.stringify(state)); } catch { warn(); }
  }

  const paper = () => state[state.paper];
  // Share the other 24 answers and preserve the original multiple-choice records.
  const alternatives = {};
  for (const [id, rows] of Object.entries(window.compRecall)) {
    alternatives[id] = bank[id].slice();
    rows.forEach((q, j) => {
      const {topic, lecture, source} = bank[id][17+j];
      alternatives[id][17+j] = {...q, topic, lecture, source, recall:true};
    });
  }
  const paired = i => i===17 || i===18;
  const questions = () => (paper().useRecall ? alternatives : bank)[state.paper];
  const items = () => {
    const p=paper();
    if (!p.useRecall) return p.items;
    p.recall ??= [{},{}];
    const active=p.items.slice();
    active.splice(17,2,...p.recall);
    return active;
  };
  const attempted = item => Boolean((Array.isArray(item.value)
    ? item.value.some(v=>String(v??'').trim()) : String(item.value??'').trim()) || item.ink?.length || item.onPaper);
  const multi = q => q.choices && Array.isArray(q.answer);
  const fieldOK = (b,v) => b.answer.includes(String(v??'').trim());
  const fieldsRight = (q,v) => q.blanks.filter((b,i)=>fieldOK(b,v?.[i])).length;
  function matches(q,v) {
    if (multi(q)) return v?.length===q.answer.length && q.answer.every(n=>v.includes(n));
    if (q.blanks) return fieldsRight(q,v)===q.blanks.length;
    return q.choices ? v===q.answer : fieldOK(q,v);
  }
  const following = () => ({A:'B',B:'C',C:'A'})[state.paper];
  const count = (start, end, fn) => items().slice(start,end).filter(fn).length;
  const correct = (start,end) => count(start,end,a => a.mark === 'right');
  const tickCount = item => (item.ticks || []).filter(Boolean).length;
  const status = item => item.mark || (attempted(item) ? 'draft' : 'empty');
  const names = {empty:'Unanswered',draft:'In progress',right:'Correct',wrong:'Incorrect',seen:'Revealed',self:'Self-check'};
  let review = false;
  function mapButton(i) {
    const q = questions()[i], item = items()[i], mode = status(item);
    const text = paired(i) ? `${i+1} <span>${esc(q.topic)}</span>` : i < 23 ? i+1 : `<span>${i+1}</span> ${['C++ inheritance','MATLAB drawing','UML diagram'][i-23]}`;
    return `<button data-go="${i}" class="${mode}" aria-label="Question ${i+1}, ${q.topic}, ${names[mode]}" ${!review && paper().index===i?'aria-current="step"':''}>${text}</button>`;
  }
  function sidebar() {
    document.querySelectorAll('[data-paper]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.paper===state.paper));
    const n = count(0,26,attempted);
    $('#progress').textContent = `${n} of 26 attempted`;
    $('#bar').style.width = (100*n/26)+'%';
    const short=paper().useRecall;
    const shortLink='#'+state.paper+'-18-short';
    $('#forecast-recall').href=shortLink;
    $('#recall-link').href=shortLink;
    const buttons=(start,n,style='grid')=>`<div class="${style}">${range(n,start).map(mapButton).join('')}</div>`;
    $('#numbers').innerHTML = `
      <div class="section">Programming questions <span>60%</span></div>
      <h3>Multiple choice <span>13 MATLAB · 4 C++</span></h3>${buttons(0,17)}
      <h3>Testing &amp; UML <span>${short?'Short answer':'Multiple choice'}</span></h3>${buttons(17,2,'grid pair')}
      <h3>Short answers <span>4 fill-ins</span></h3>${buttons(19,4)}
      <div class="section">Coding <span>40%</span></div>${buttons(23,3,'written-links')}`;
    $('#review').textContent = review ? 'Back to questions' : 'Review & score';
  }
  function questionBody(q) {
    return `<p class="prompt">${inline(q.prompt)}</p>
      ${q.code ? lines(q.code) : ''}
      ${q.target ? `<figure>${q.target==='cosines'?cosinePlot():compPlot(q.target)}</figure>` : ''}
      ${q.tasks ? `<ol class="tasks">${q.tasks.map(t=>`<li>${inline(t)}</li>`).join('')}</ol>` : ''}
      ${q.challenge ? `<p>${inline(q.challenge)}</p><figure>${cosinePlot(3)}</figure>` : ''}`;
  }
  function choice(q,item,j) {
    const selected = multi(q) ? item.value?.includes(j) : item.value === j, graded = !!item.mark;
    const key = multi(q) ? q.answer.includes(j) : q.answer===j;
    const style = graded && key ? 'right' : graded && selected ? 'wrong' : '';
    return `<label class="choice ${style}"><input type="${multi(q)?'checkbox':'radio'}" name="answer" value="${j}" ${selected?'checked':''} ${graded?'disabled':''}>
      <b>${letters[j]}</b><span>${inline(q.choices[j])}</span>${style?`<strong>${style==='right'?'✓':'×'}</strong>`:''}</label>`;
  }
  function shortInput(q,item) {
    if (q.blanks) return `<div class="fills">${q.blanks.map((b,i)=>`
      <label class="field">${i+1}<input data-blank="${i}" type="text" maxlength="80" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Blank ${i+1}"
        value="${esc(item.value?.[i]??'')}" ${item.mark?'readonly':''}></label>`).join('')}</div>`;
    if (q.choices) return `<div class="choices" role="${multi(q)?'group':'radiogroup'}" aria-label="Answer choices">${q.choices.map((_,j)=>choice(q,item,j)).join('')}</div>`;
    return `<label class="field">Your answer<input id="blank" type="text" maxlength="100" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" value="${esc(item.value??'')}" ${item.mark?'readonly':''}></label>`;
  }
  function writtenInput(q,item) {
    return `<label class="field">Your work<textarea id="draft" rows="${q.recall?3:q.sketch?4:9}" spellcheck="false" autocapitalize="off" placeholder="Write here or work on paper…">${esc(item.value??'')}</textarea></label>
    ${q.sketch ? `<div class="between pad-heading"><strong>Sketch pad</strong><button class="link" data-act="undo" ${item.ink?.length?'':'disabled'}>Undo stroke</button></div>
      <svg id="pad" viewBox="0 0 640 440" role="img" aria-label="Optional drawing area. You can also describe your diagram in the text box."></svg>` : ''}
    <label class="check"><input id="onPaper" type="checkbox" ${item.onPaper?'checked':''}>I worked this out on paper</label>`;
  }
  function uml(q) {
    const boxes = q.diagram.map(([name,fields,methods]) => `<div class="uml-box"><b>${name}</b><pre>${esc(fields.join('\n'))}</pre><pre>${esc(methods.join('\n'))}</pre></div>`);
    const [a,label,b]=q.ends || ['0..*','contains','0..*'];
    if (q.association) return `<div class="uml">${boxes[0]}<div class="association"><span>${a}</span><em>${label}</em><span>${b}</span></div>${boxes[1]}</div>`;
    return `<div class="uml">${boxes[0]}<svg viewBox="0 0 500 60" aria-label="Disk and Box both inherit from Figure" role="img">
        <path d="M125 60V36H218V17 M375 60V36H282V17 M208 17L218 1L228 17Z M272 17L282 1L292 17Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
      </svg><div class="children">${boxes.slice(1).join('')}</div></div>`;
  }
  // Chapter links complement the exact page or demo references in each explanation.
  const lectures = {
    1:[5404958,'Introduction'],2:[5404959,'Environment'],3:[5404961,'Built-in functions'],
    4:[5404960,'Manipulating matrices'],5:[5404962,'Plotting'],6:[5404963,'Functions'],
    7:[5404964,'Input and output'],8:[5404965,'Logical selection'],9:[5404967,'Loops'],
    10:[5404966,'Matrix algebra'],11:[5404968,'Other arrays'],13:[5404970,'Numerical methods'],
    14:[5404969,'Advanced graphics'],oop:[5404955,'Object-oriented programming'],
    list:[5404954,'Linked lists'],tree:[5404957,'Trees'],uml:[5404974,'UML'],
    test:[5513658,'Software testing'],classes:[5404951,'Objects and classes']
  };
  // The 13 MATLAB choices, two blanks and drawing on each paper, in order.
  const quizTopics = {
    A: 'vectors vectors vectors matrices functions loops logic plots matrices matrices graphics graphics graphics matrices plots graphics',
    B: 'vectors vectors vectors matrices functions loops logic matrices graphics vectors plots graphics graphics vectors plots plots',
    C: 'vectors vectors plots functions logic logic loops matrices matrices graphics graphics graphics matrices plots functions plots'
  };
  for (const [paper, topics] of Object.entries(quizTopics)) {
    const matlab = bank[paper].filter(q=>q.topic==='MATLAB');
    topics.split(' ').forEach((topic,i)=>{ matlab[i].quizTopic=topic; });
  }
  function source(q) {
    const [id,title]=lectures[q.lecture];
    const jump=`<a target="_blank" rel="noopener" href="https://online.camosun.ca/d2l/le/content/347338/viewContent/${id}/View">${esc(title)} · D2L ↗</a>`;
    const quiz=q.quizTopic ? `<a href="final-matlab.html#${q.quizTopic}">Review this topic · MATLAB study quiz →</a>` : '';
    return `<div class="source">Review · ${esc(q.source)} ${jump} ${q.link && !q.link.startsWith('https:')?`<a href="${esc(q.link)}" target="_blank" rel="noopener">${q.linkText} ↗</a>`:''}${quiz}</div>`;
  }
  function solution(q,item) {
    if (!item.mark) return '';
    if (!q.checks) {
      if (q.blanks) {
        const num=fieldsRight(q,item.value);
        return `<div class="feedback ${item.mark}" role="status"><b>${names[item.mark]} · ${num} / ${q.blanks.length} fields correct</b>
          <ol class="field-answers">${q.blanks.map((b,i)=>`<li><b>${fieldOK(b,item.value?.[i])?'✓':'×'} <code>${b.answer.map(esc).join(' or ')}</code></b> ${inline(b.why)}</li>`).join('')}</ol>
          <p>${inline(q.why)}</p>${source(q)}</div>`;
      }
      const ans = multi(q) ? q.answer.map(n=>letters[n]).join(', ') : q.choices ? letters[q.answer]+' · '+q.choices[q.answer] : q.answer[0];
      return `<div class="feedback ${item.mark}" role="status"><b>${names[item.mark]} · ${inline(ans)}</b>
        <p>${inline(q.why)}</p>${source(q)}</div>`;
    }
    return `<div class="feedback long" tabindex="-1"><h3>Model answer</h3>
      ${q.diagram ? uml(q) : ''}${q.resultPlot?`<figure>${compPlot(q.resultPlot)}</figure>`:''}
      ${q.note?`<p>${esc(q.note)}</p>`:''}${q.solution?lines(q.solution):''}
      ${q.extra ? `<h3>Replacement panel</h3>${lines(q.extra)}` : ''}
      ${q.recall ? `<p>${inline(q.answer)}</p>` : `<ol>${q.steps.map(t=>`<li>${inline(t)}</li>`).join('')}</ol>`}
      <h3>Check your work <span id="ticks">${tickCount(item)} / ${q.checks.length}</span></h3>
      <p>Tick the parts you got right on your own.</p>
      ${q.checks.map((s,i)=>`<label class="check"><input type="checkbox" data-tick="${i}" ${item.ticks?.[i]?'checked':''}>${inline(s)}</label>`).join('')}${source(q)}</div>`;
  }
  function question(i) {
    const q=questions()[i], item=items()[i];
    const lead=q.recall?'Short answer':multi(q)?'Multi-select':i<19?'Multiple choice':i<23?'Short answer · Fill-in':'Coding';
    const format = paired(i) ? `<div class="format">
      <b>Testing &amp; UML · Q18–19</b>
      <div class="papers" role="group" aria-label="Format for questions 18 and 19">
        <button data-format="mc" aria-pressed="${!q.recall}">Multiple choice</button>
        <button data-format="short" aria-pressed="${!!q.recall}">Short answer</button>
      </div>
      <small>Try both formats. Review and print use the selected one. Each saves separately.</small></div>` : '';
    const action = item.mark ? (q.checks ? '<button data-act="hide">Hide model answer</button>' : '<button data-act="retry">Try again</button>')
      : `${q.checks ? '' : `<button class="primary" data-act="check" ${attempted(item)?'':'disabled'}>Check answer</button>`}
         <button data-act="hint" aria-expanded="${!!item.hint}" aria-controls="hint">${item.hint?'Hide hint':'Hint'}</button>
         <button class="${q.checks?'primary':'link'}" data-act="reveal">${q.checks?'Show model answer':'Reveal answer'}</button>`;
    $('#sheet').innerHTML = `<div class="between meta"><span>${lead} · ${esc(q.topic)}</span><span>Q${i+1} / 26</span></div>
      ${format}<h2>${esc(q.skill)}</h2>${questionBody(q)}
      ${q.checks?writtenInput(q,item):shortInput(q,item)}
      <div class="actions">${action}</div>
      ${q.tasks ? `<a class="reference" href="final-code/index.html?v=split1#ref${q.ref || (i===23?3:i===25?9:state.paper==='A'?7:5)}" target="_blank" rel="noopener">Open prepared ${esc(q.topic)} examples ↗</a>` : ''}
      <p id="hint" ${!item.hint||item.mark?'hidden':''}>${inline(q.hint)}</p>
      ${solution(q,item)}
      <div class="between pager">
        <button data-act="prev" ${i===0?'disabled':''}>← Previous</button>
        <button data-act="next" class="${item.mark?'primary':''}">${i===25?'Review & score':'Next'} →</button>
      </div>`;
    if ($('#pad')) mountPad(item);
  }
  function showReview() {
    const responses=items(), qs=questions(), short=paper().useRecall;
    const choices=short?17:19;
    const auto=qs.slice(0,23).map((q,i)=>i).filter(i=>!qs[i].checks);
    for (const i of auto) {
      const item=responses[i];
      if (!item.mark && attempted(item)) item.mark=matches(qs[i],item.value)?'right':'wrong';
    }
    const unseen=responses.findIndex(a=>!attempted(a) && !a.mark);
    const misses=responses.findIndex(a=>a.mark==='wrong'||a.mark==='seen');
    const pending = auto.filter(i=>!responses[i].mark).length;
    const groups = qs.slice(19,23);
    const totalFields = groups.reduce((sum,q)=>sum+(q.blanks?.length||1),0);
    const hits = groups.reduce((sum,q,j)=>{
      const item=responses[j+19];
      if (!q.blanks || item.mark==='seen') return sum;
      return sum + fieldsRight(q,item.value);
    },0);
    const ticks=(from,to)=>responses.slice(from,to).reduce((sum,a)=>sum+tickCount(a),0);
    const headings={0:'MATLAB',13:'C++',17:'Testing and UML',19:'Four short answers',23:'Coding and design'};
    $('#sheet').innerHTML = `<div class="meta">Paper ${state.paper} · Review</div><h2>Your results</h2>
      <div class="scores${short?' recall':''}">
        <div class="weight">Programming questions · 60%</div>
        <div>Multiple choice<strong>${correct(0,choices)} / ${choices}</strong>${short?'MATLAB and C++':'Includes testing and UML'}</div>
        ${short?`<div>Testing and UML<strong>${ticks(17,19)} / 4</strong>Self-checks on two answers</div>`:''}
        <div>Short answers<strong>${correct(19,23)} / 4</strong>${state.paper==='C'?hits+' / '+totalFields+' fields correct':'Fill-ins correct'}</div>
        <div class="weight">Coding · 40%</div>
        <div class="coding">C++, MATLAB and UML<strong>${ticks(23,26)} / 15</strong>Self-checks on three solutions</div>
      </div>
      <p class="small">Only section weights were announced. These counts track practice progress. ${pending} auto-marked questions pending. Revealing a choice or fill-in earns no credit. ${state.paper==='C'?'Multi-select needs the exact set.':''}</p>
      <div class="actions">${misses>=0?`<button data-go="${misses}" class="primary">Review mistakes</button>`:''}
        ${unseen>=0?`<button data-go="${unseen}">First unanswered</button>`:''}
        <button data-act="other">Open Paper ${following()} →</button></div>
      ${qs.map((q,i)=>{
        const a=responses[i];
        let desc=names[status(a)];
        if (q.checks) desc = a.mark || a.ticks ? `${tickCount(a)} / ${q.checks.length} checked` : attempted(a)?'Self-check due':'Unanswered';
        return `${headings[i]?`<h3 class="group">${headings[i]}</h3>`:''}
        <button class="row ${status(a)}" data-go="${i}"><span>${i+1}. ${esc(q.skill)}</span><b>${desc} ›</b></button>`;
      }).join('')}`;
  }
  function navigate(i, p=state.paper, move=true) {
    state.paper=p;
    review = i==='review';
    if (review) showReview();
    else { paper().index=i; question(i); }
    $('#menu').setAttribute('aria-expanded','false');
    $('aside').classList.remove('open');
    const suffix=paired(i) && paper().useRecall ? '-short' : '';
    history.replaceState(null,'','#'+p+'-'+(review?'review':i+1)+suffix);
    sidebar(); save();
    if (move) {
      $('#sheet').focus({preventScroll:true});
      if (matchMedia('(max-width: 800px)').matches || $('#sheet').getBoundingClientRect().top<0)
        $('#sheet').scrollIntoView({block:'start'});
    }
  }
  function route(move) {
    const m = location.hash.match(/^#([ABC])-(review|[1-9]|1\d|2[0-6])$/);
    const r = location.hash.match(/^#([ABC])-(18|19)-short$/);
    if (r) {
      state[r[1]].useRecall=true;
      return navigate(Number(r[2])-1,r[1],move);
    }
    if (m) navigate(m[2]==='review'?'review':Number(m[2])-1,m[1],move);
    else navigate(paper().index,state.paper,move);
  }
  function mark(reveal) {
    const i=paper().index, q=questions()[i], item=items()[i];
    if (!q.checks && !reveal && !attempted(item)) return;
    item.mark = q.checks?'self':reveal?'seen':matches(q,item.value)?'right':'wrong';
    item.hint=false;
    question(i); sidebar(); save();
    $('.feedback').scrollIntoView({block:'nearest'});
    if(q.checks||q.blanks) $('.feedback').scrollIntoView({block:'start'});
  }
  function answerChange(e) {
    const el=e.target, item=items()[paper().index];
    if (el.name==='answer' && el.type==='checkbox') {
      item.value=Array.from(document.querySelectorAll('.choice input:checked'),input=>Number(input.value));
    } else if(el.name==='answer') item.value=Number(el.value);
    else if (el.dataset.blank!==undefined) (item.value??=[])[+el.dataset.blank]=el.value;
    else if (el.id==='blank'||el.id==='draft') item.value=el.value;
    else if (el.id==='onPaper') item.onPaper=el.checked;
    else if (el.dataset.tick!==undefined) {
      (item.ticks??=[])[+el.dataset.tick]=el.checked;
      $('#ticks').textContent=tickCount(item)+' / '+questions()[paper().index].checks.length;
    } else return;
    if ($('[data-act=check]')) $('[data-act=check]').disabled=!attempted(item);
    save(); sidebar();
  }
  $('#sheet').addEventListener('input',answerChange);
  $('#sheet').addEventListener('keydown',e=>{
    if (e.key==='Enter' && e.target.id==='blank' && !e.target.readOnly) mark(false);
  });
  document.addEventListener('click',e=>{
    const b=e.target.closest('button'); if (!b) return;
    if (b.dataset.go!==undefined) return navigate(+b.dataset.go);
    if (b.dataset.paper) return navigate(state[b.dataset.paper].index,b.dataset.paper);
    const i=paper().index, item=items()[i];
    if (b.dataset.format) {
      paper().useRecall = b.dataset.format==='short';
      return navigate(i);
    }
    switch(b.dataset.act || b.id) {
      case 'hint':
        item.hint=!item.hint;
        b.setAttribute('aria-expanded',item.hint);
        b.textContent=item.hint?'Hide hint':'Hint';
        $('#hint').hidden=!item.hint;
        if (item.hint) $('#hint').scrollIntoView({block:'nearest'});
        save(); break;
      case 'check': mark(false); break;
      case 'reveal': mark(true); break;
      case 'retry': paper().items[i]={}; navigate(i); break;
      case 'hide': delete item.mark; navigate(i); break;
      case 'undo': item.ink.pop(); $('#pad').lastElementChild?.remove(); b.disabled=!item.ink.length; save(); sidebar(); break;
      case 'prev': navigate(i-1); break;
      case 'next': navigate(i===25?'review':i+1); break;
      case 'other': { const p=following(); navigate(state[p].index,p); break; }
      case 'review': navigate(review?i:'review'); break;
      case 'about': $('#forecast').showModal(); break;
      case 'menu': b.setAttribute('aria-expanded',$('aside').classList.toggle('open')); break;
      case 'reset':
        $('#clear-message').textContent='This clears both formats, drawings and self-checks for Paper '+state.paper+' in this browser. The other papers stay saved.';
        $('#confirm').returnValue='cancel'; $('#confirm').showModal(); break;
      case 'print': window.print(); break;
    }
  });
  $('#confirm').addEventListener('close',()=>{
    if ($('#confirm').returnValue==='yes') { state[state.paper]=fresh(); navigate(0); }
  });

  // Keep strokes in viewBox units so a drawing survives a phone rotation.
  function mountPad(item) {
    const pad=$('#pad');
    let stroke, active;
    function path(d) {
      const el=document.createElementNS('http://www.w3.org/2000/svg','path');
      pad.append(el); el.setAttribute('d',d); return el;
    }
    function point(e) {
      const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(pad.getScreenCTM().inverse());
      return Math.round(p.x)+' '+Math.round(p.y);
    }
    for (const d of item.ink||[]) path(d);
    pad.onpointerdown=e=>{
      if (!e.isPrimary || e.button!==0 || active!==undefined) return;
      active=e.pointerId; pad.setPointerCapture(active);
      stroke=path('M'+point(e)+'l0 0');
    };
    pad.onpointermove=e=>{
      if (active!==e.pointerId) return;
      stroke.setAttribute('d',stroke.getAttribute('d')+'L'+point(e));
    };
    pad.onlostpointercapture=e=>{
      if (active!==e.pointerId) return;
      (item.ink??=[]).push(stroke.getAttribute('d')); active=undefined;
      $('[data-act=undo]').disabled=false; save(); sidebar();
    };
  }
  addEventListener('beforeprint',()=>{
    const intro = paper().useRecall
      ? 'Answer 17 multiple-choice questions, then write short answers for testing and UML.'
      : 'Answer 19 multiple-choice questions, including testing and UML.';
    $('#printout').innerHTML = `<h1>COMP 139E · Practice final ${state.paper}</h1>
      <h2>Programming questions · 60%</h2><p>${intro} Select one option unless instructed otherwise. Complete the four fill-in questions.</p>`+
      questions().map((q,i)=>`<div class="print-item ${q.tasks?'essay':''}">
        ${i===23?'<h2>Coding · 40% · Three questions</h2>':i===19?'<h2>Four short answers</h2>':''}
        <h3>${i+1}. ${esc(q.topic)} · ${esc(q.skill)}</h3>
        ${questionBody(q)}${q.recall?'<div class="answer-space"></div>':''}${q.blanks?'<div class="print-fields">'+q.blanks.map((_,i)=>(i+1)+'. ____________').join('   ')+'</div>':''}${q.choices?`<ol type="A">${q.choices.map(s=>'<li>'+inline(s)+'</li>').join('')}</ol>`:''}</div>`).join('');
  });
  addEventListener('afterprint',()=>$('#printout').replaceChildren());
  addEventListener('hashchange',()=>route(true));
  // Isometric wireframe of a sampled function, echoing MATLAB's mesh plot.
  const xy = (x,y) => {
    const z = 54*Math.exp(-0.018*((x-6)**2+(y-10)**2)) - 23*Math.exp(-0.028*((x-16)**2+(y-10)**2));
    return [175+(x-y)*8.2, 39+(x+y)*1.7-z].map(n=>n.toFixed(1)).join(',');
  };
  $('#landscape').innerHTML = range(20).reverse().map(y=>range(20).map(x=>{
    const t=(x+y)/40;
    return `<polygon points="${xy(x,y)} ${xy(x+1,y)} ${xy(x+1,y+1)} ${xy(x,y+1)}" fill="hsl(${335-t*110} 68% ${84-t*12}%)"/>`;
  }).join('')).join('');
  route(false);
})();
