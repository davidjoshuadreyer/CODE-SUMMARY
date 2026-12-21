(() => {
  'use strict';
  const topics = window.finalMatlabTopics;
  const names = Object.keys(topics);
  const bank = window.matlabBank;
  const originalKey = 'tesselate.comp139e.matlab.v1';
  const reviewKey = 'tesselate.comp139e.finalMatlab.v1';
  const $ = s => document.querySelector(s);
  const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const inline = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
  const letters = 'ABCD';
  const number = i => String(i + 1).padStart(2,'0');
  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)) || {}; }
    catch { return {}; }
  }
  const answers = read(reviewKey);
  let topic;
  function renderProgress() {
    const records = read(originalKey).items || {};
    const status = q => records[q.id]?.status;
    const correct = list => list.filter(q => status(q) === 'correct').length;
    const questions = id => bank.filter(q => q.id.startsWith(id+'-'));
    const count = correct(bank);
    $('#original').textContent = `${count} / ${bank.length} correct`;
    $('#bar').style.width = 100*count/bank.length+'%';
    $('#topics').innerHTML = names.map((id,i) => {
      const list = questions(id);
      return `<a href="#${id}" ${id===topic?'aria-current="page"':''}>
        <b>${number(i)}</b>${esc(topics[id].name)}<span>${correct(list)}/${list.length}</span></a>`;
    }).join('');
    $('#drills').innerHTML = questions(topic).map((q,i) => {
      const state = status(q);
      const tag = state==='correct' ? '<span class="done">✓ Correct</span>'
        : ['missed','revealed','retry'].includes(state) ? '<span class="retry">Retry</span>' : '<span>→</span>';
      return `<a href="matlab-quiz.html#${q.id}"><b>${number(i)}</b>${esc(topics[topic].labels[i])}${tag}</a>`;
    }).join('');
  }
  function grade() {
    const q = topics[topic];
    const selected = answers[topic];
    const marked = Number.isInteger(selected);
    document.querySelectorAll('.choice').forEach((el,i) => {
      el.classList.toggle('right',marked && i===q.answer);
      el.classList.toggle('wrong',selected===i && i!==q.answer);
      const input = el.querySelector('input');
      input.checked = selected===i;
      input.disabled = marked;
    });
    $('#check').hidden = marked;
    $('#check').disabled = true;
    $('#retry').hidden = !marked;
    const ok = selected===q.answer;
    $('#explanation').innerHTML = marked ? `<div class="feedback ${ok?'right':'wrong'}">
      <b>${ok?'Correct':'Answer'} · ${letters[q.answer]} · ${inline(q.choices[q.answer])}</b>
      <p>${inline(q.why)}</p></div>` : '';
    $('#checks').textContent = names.filter(id=>answers[id]===topics[id].answer).length+' / 8 checks correct';
  }
  function update(value) {
    answers[topic] = value;
    try { localStorage.setItem(reviewKey, JSON.stringify(answers)); }
    catch { $('#saved').textContent='Storage is unavailable. New answers will only last for this visit.'; }
    grade();
  }
  function render() {
    const hash = location.hash.slice(1);
    topic = names.includes(hash) ? hash : names[0];
    const q = topics[topic], i = names.indexOf(topic);
    const next = names[i+1];
    $('#sheet').innerHTML = `<div class="between meta">
        <span>Quick check &nbsp; ${i+1} of 8</span>
        <a href="final-code/index.html?v=final-m2#${topic}">Hand-copy section ${i+1} →</a>
      </div>
      <h2>${esc(q.name)}</h2>
      <form>
        <p class="prompt" id="prompt">${inline(q.prompt)}</p>
        ${q.code ? '<pre><code>'+esc(q.code)+'</code></pre>' : ''}
        <div class="choices" role="radiogroup" aria-labelledby="prompt">
          ${q.choices.map((c,j)=>`<label class="choice"><input type="radio" value="${j}" name="answer">
            <b>${letters[j]}</b><span>${inline(c)}</span></label>`).join('')}
        </div>
        <div class="actions"><button class="primary" id="check" disabled>Check answer</button>
          <button type="button" id="retry" hidden>Try again</button><span id="checks" class="small"></span></div>
      </form>
      <div id="explanation" role="status"></div>
      <h3>What to remember</h3>
      <ul>${q.notes.map(note=>'<li>'+inline(note)+'</li>').join('')}</ul>
      <h3 id="drills-heading">Original quiz · ${q.labels.length} questions</h3>
      <nav id="drills" aria-labelledby="drills-heading"></nav>
      ${q.practice.length ? `<h3 id="papers-heading">Try it on a practice final</h3>
        <nav id="papers" aria-labelledby="papers-heading">
          ${q.practice.map(id=>`<a href="final-practice.html#${id}">Paper ${id[0]} · Q${id.slice(2)}</a>`).join('')}
        </nav>` : ''}
      <div class="between pager">
        ${i ? `<a href="#${names[i-1]}">← Previous</a>` : '<span></span>'}
        ${next ? `<a href="#${next}">Next · ${esc(topics[next].name)} →</a>`
          : '<a href="final-practice.html#C-1">Start Paper C →</a>'}
      </div>`;
    const form = $('#sheet form');
    form.onchange = () => { $('#check').disabled=false; };
    form.onsubmit = e => {
      e.preventDefault();
      if (!form.elements.answer.value) return;
      update(Number(form.elements.answer.value));
      $('#explanation').scrollIntoView({block:'nearest'});
    };
    $('#retry').onclick = () => {
      update(null);
      $('#prompt').scrollIntoView({block:'nearest'});
      $('.choice input').focus({preventScroll:true});
    };
    renderProgress();
    grade();
  }
  window.addEventListener('hashchange',()=>{
    render();
    $('#sheet').focus({preventScroll:true});
    $('#sheet').scrollIntoView({block:'start'});
  });
  window.addEventListener('storage',e=>{ if (e.key===originalKey) renderProgress(); });
  window.addEventListener('pageshow', e=>{ if (e.persisted) renderProgress(); });
  render();
})();
