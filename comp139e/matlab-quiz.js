(() => {
  'use strict';

  const bank = window.matlabBank;
  const topics = {
    basics: 'MATLAB basics', vectors: 'Vectors & indexing', plots: 'Plotting',
    functions: 'Functions', logic: 'Logic & input', loops: 'Loops',
    matrices: 'Matrices & data', graphics: 'Graphics & fitting'
  };
  const topic = q => q.id.split('-')[0];
  const group = name => bank.filter(q => topic(q) === name);
  const find = id => bank.find(q => q.id === id);
  const $ = selector => document.querySelector(selector);
  const sheet = $('#sheet');
  const key = 'tesselate.comp139e.matlab.v1';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
  const fmt = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
  const paths = {
    save: 'M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z',
    hint: 'M9 17c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9z M10 21h4',
    eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
    prev: 'M20 12H4m7-7-7 7 7 7', next: 'M4 12h16m-7-7 7 7-7 7',
    retry: 'M3 11a9 9 0 1 1 2 7M3 4v7h7', tick: 'm4 12 5 5L20 6',
    progress: 'M4 20v-6m8 6V4m8 16V9', cross: 'm6 6 12 12M6 18 18 6'
  };
  const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + paths[name] + '"/></svg>';

  function storageWarning() {
    $('#warning').hidden = false;
    $('#storage').hidden = true;
  }
  let saved;
  try { saved = JSON.parse(localStorage.getItem(key)); }
  catch { storageWarning(); }
  const records = saved?.items && typeof saved.items === 'object' ? saved.items : {};
  let current = find(location.hash.slice(1)) || find(saved?.current) || bank[0];
  let review = null;
  let summary = false;
  const entry = q => records[q.id] ||= {};
  const correct = q => records[q.id]?.status === 'correct';
  const needsReview = q => ['missed', 'revealed', 'retry'].includes(records[q.id]?.status);
  const bookmarked = q => records[q.id]?.saved;
  const count = (qs, test) => qs.filter(test).length;
  const activeList = () => review?.list || bank;

  function save() {
    try { localStorage.setItem(key, JSON.stringify({current: current.id, items: records})); }
    catch { storageWarning(); }
  }

  function matches(q, value) {
    if (q.options) return JSON.stringify(q.answer) === JSON.stringify(value);
    const cleaned = value.trim().replaceAll('−', '-').replace(/\s+/g, ' ').toLowerCase();
    if (q.exact) return cleaned === q.answer;
    if ([q.answer, ...(q.accept || [])].includes(cleaned)) return true;
    return /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/.test(cleaned)
      && Number(cleaned) === Number(q.answer);
  }

  function drawSidebar() {
    const done = count(bank, correct);
    const retry = count(bank, needsReview);
    const marked = count(bank, bookmarked);
    $('#totals').innerHTML = `<div class="between"><strong>Your progress</strong><span>${done} / ${bank.length} correct</span></div>
      <progress max="${bank.length}" value="${done}" aria-label="Correct answers"></progress>`;
    $('#topics').innerHTML = '<div class="label">Topics</div>' + Object.entries(topics).map(([id, name], i) => {
      const items = group(id);
      const n = count(items, correct);
      return `<button data-topic="${id}" ${!summary && !review && topic(current) === id ? 'aria-current="true"' : ''}>
        <span class="ordinal">${String(i + 1).padStart(2, '0')}</span>${name}
        <span class="count" aria-label="${n} of ${items.length} correct">${n === items.length ? icon('tick') : n + '/' + items.length}</span></button>`;
    }).join('');
    $('#tools').innerHTML = `<button data-action="review" ${retry ? '' : 'disabled'}>${icon('retry')}Try again<span class="count">${retry}</span></button>
      <button data-action="saved" ${marked ? '' : 'disabled'}>${icon('save')}Bookmarks<span class="count">${marked}</span></button>
      <button data-action="progress">${icon('progress')}View progress</button>`;
  }

  function answers(q, r) {
    if (!q.options) return `<label class="written">Your answer<input name="response" type="text" maxlength="80" autocomplete="off" spellcheck="false" value="${esc(r.value ?? '')}" placeholder="Type your answer"></label>`;
    const multi = Array.isArray(q.answer);
    return `<div class="options ${q.id === 'loops-9' ? 'paired' : ''}">` + q.options.map((option, i) => {
      const selected = multi ? r.value?.includes(i) : r.value === i;
      return `<label class="choice">
        <input type="${multi ? 'checkbox' : 'radio'}" name="response" value="${i}" ${selected ? 'checked' : ''}>
        <span class="letter">${String.fromCharCode(65+i)}</span>
        ${q.codeOptions ? '<code>' + esc(option) + '</code>' : '<span>' + fmt(option) + '</span>'}
        <span class="mark" aria-hidden="true"></span></label>`;
    }).join('') + '</div>';
  }

  function question() {
    const q = current, r = entry(q);
    const list = activeList(), pos = list.indexOf(q);
    const part = group(topic(q));
    const index = part.indexOf(q);
    const last = pos === list.length - 1;
    const next = last ? 'See progress' : topic(list[pos + 1]) !== topic(q) && !review ? 'Next topic' : 'Next';
    const title = review ? review.name + ' · ' + (pos + 1) + ' of ' + list.length : topics[topic(q)];
    sheet.innerHTML = `
      <div class="between top">
        <div class="meta"><span class="label">${esc(title)}</span>
          <span>${review ? esc(topics[topic(q)]) + ' · ' : ''}Question ${index + 1} of ${part.length}</span>
        </div>
        <button data-action="bookmark" aria-label="Bookmark this question" title="Bookmark this question" aria-pressed="${!!r.saved}">${icon('save')}</button>
      </div>
      ${review ? '<button class="exit" data-action="exit">Return to all questions</button>' : ''}
      <form id="attempt">
        <h2 id="prompt">${fmt(q.prompt)}</h2>
        ${q.code ? '<pre><code>' + esc(q.code) + '</code></pre>' : ''}
        ${q.figure ? window.matlabFigure(q.figure) : ''}
        <fieldset aria-labelledby="prompt">${answers(q, r)}</fieldset>
        <div class="actions">
          <button class="primary" type="submit" id="check">Check answer</button>
          <button type="button" data-action="retry" hidden>${icon('retry')}Try again</button>
          <button type="button" data-action="hint" aria-controls="hint" aria-expanded="false">${icon('hint')}Hint</button>
          <button type="button" data-action="reveal" aria-controls="solution" aria-expanded="false">${icon('eye')}Show answer</button>
        </div>
      </form>
      <div id="hint" hidden>${fmt(q.hint)}</div>
      <div id="result" role="status"></div>
      <div id="solution" hidden></div>
      <nav class="paging" aria-label="Question navigation">
        <button data-action="prev" ${pos === 0 ? 'disabled' : ''}>${icon('prev')}Previous</button>
        <div class="numbers"></div>
        <button data-action="next">${next}${icon('next')}</button>
      </nav>`;
    refresh();
  }


  function pager() {
    const status = q => correct(q) ? 'correct' : needsReview(q) ? 'review' : '';
    const list = review?.list || group(topic(current));
    const pos = list.indexOf(current);
    const start = Math.max(0, Math.min(pos - 4, list.length - 10));
    $('.numbers').innerHTML = list.slice(start, start + 10).map((q, i) => {
      const n = start + i + 1;
      const label = `Question ${n}${status(q) ? ', ' + status(q) : ''}${bookmarked(q) ? ', bookmarked' : ''}`;
      return `<button class="${status(q)}" data-go="${q.id}" title="${label}" aria-label="${label}" ${q === current ? 'aria-current="step"' : ''}>${n}</button>`;
    }).join('');
  }

  function trace(q) {
    if (!q.trace) return '';
    const [head, ...rows] = q.trace;
    return `<div class="trace"><table aria-label="Worked example">
      <thead><tr>${head.map(s => `<th scope="col">${esc(s)}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(row => '<tr>' + row.map(s => `<td>${fmt(s)}</td>`).join('') + '</tr>').join('')}</tbody>
    </table></div>`;
  }

  function feedback(show) {
    const q = current;
    const display = $('#solution');
    display.hidden = !show;
    const toggle = $('[data-action="reveal"]');
    toggle.setAttribute('aria-expanded', String(show));
    toggle.innerHTML = icon('eye') + (show ? 'Hide steps' : 'Show answer');
    if (!show) return;
    const answer = q.options ? [q.answer].flat().map(i => {
      const value = q.codeOptions ? `<code>${esc(q.options[i])}</code>` : fmt(q.options[i]);
      return `<div class="answer"><b>${String.fromCharCode(65+i)}</b>${value}</div>`;
    }).join('') : `<div class="answer"><code>${esc(q.answer)}</code></div>`;
    display.innerHTML = `<h3>Answer</h3>${answer}
      <h3>Step by step</h3>
      <ol>${q.steps.map(step => `<li>${fmt(step)}</li>`).join('')}</ol>${trace(q)}`;
  }

  function refresh() {
    const q = current, r = entry(q);
    const solved = correct(q);
    const show = solved || r.status === 'revealed';
    const wrong = r.status === 'missed';
    const hasValue = typeof r.value === 'number' || (Array.isArray(r.value) ? r.value.length : r.value?.trim());
    $('#check').disabled = !hasValue || wrong;
    $('#check').hidden = show;
    $('fieldset').disabled = show;
    $('[data-action="retry"]').hidden = !show;
    const result = $('#result');
    result.className = solved ? 'success' : wrong ? 'wrong' : '';
    result.innerHTML = solved ? icon('tick') + 'Correct' :
      wrong ? icon('cross') + (q.exact && Number(r.value) === Number(q.answer)
        ? 'The value is right. Check how many decimal places to show.'
        : 'Not quite. Change your answer to try again, or reveal the steps.') :
      show ? 'Added to the retry list. Try it again when you’re ready.' : '';
    document.querySelectorAll('.choice').forEach((label, i) => {
      const right = [q.answer].flat().includes(i);
      const chosen = label.querySelector('input').checked;
      const highlight = show && right;
      const miss = (show || wrong) && chosen && !right;
      label.classList.toggle('right', highlight);
      label.classList.toggle('miss', miss);
      label.querySelector('.mark').innerHTML = highlight ? icon('tick') : miss ? icon('cross') : '';
    });
    feedback(show);
    pager();
    drawSidebar();
    save();
  }

  function showProgress() {
    const remaining = bank.filter(q => !correct(q) && !needsReview(q));
    const retry = count(bank, needsReview);
    const done = count(bank, correct);
    sheet.innerHTML = `<div class="label">Study progress</div>
      <h2>${done === bank.length ? `All ${done} questions correct` : `${done} of ${bank.length} correct`}</h2>
      <p>${remaining.length} still to check · ${retry} to try again · ${count(bank, bookmarked)} bookmarked</p>
      <div class="actions">
        ${remaining.length ? '<button class="primary" data-action="continue">Next unanswered</button>' : ''}
        ${retry ? `<button class="${remaining.length ? '' : 'primary'}" data-action="review">Retry ${retry} question${retry === 1 ? '' : 's'}</button>` : ''}
        <button data-action="exit">Back to quiz</button>
      </div>
      <p class="note">Select any question to open it. Missed and revealed answers stay on the retry list until you answer correctly.</p>
      <div class="legend"><span class="correct">Correct</span><span class="review">Try again</span><span>Unchecked</span></div>
      ${Object.entries(topics).map(([id, name]) => `<div class="breakdown"><h3>${name}</h3>
        <div class="numbers">${group(id).map((q, i) => `<button class="${correct(q) ? 'correct' : needsReview(q) ? 'review' : ''}"
        data-go="${q.id}" aria-label="${name}, question ${i+1}, ${correct(q) ? 'correct' : needsReview(q) ? 'retry' : 'unchecked'}">${i+1}</button>`).join('')}</div></div>`).join('')}
      <button class="reset" data-action="reset">${icon('retry')}Start over</button>`;
    drawSidebar();
  }

  function navigate(q) {
    summary = !q;
    if (q) current = q;
    $('#toggle').setAttribute('aria-expanded', 'false');
    summary ? showProgress() : question();
    sheet.focus({preventScroll:true});
    sheet.scrollIntoView({block:'start'});
    if (find(location.hash.slice(1)) && q) history.replaceState(null, '', '#' + q.id);
  }

  function startReview(mode) {
    const retry = mode === 'review';
    const list = bank.filter(retry ? needsReview : bookmarked);
    if (!list.length) return;
    // Hold the list steady as answers are corrected or bookmarks change.
    review = {list, name: retry ? 'Retry' : 'Bookmarks'};
    if (retry) for (const q of list) {
      records[q.id] = {saved: bookmarked(q), status: 'retry'};
    }
    navigate(list[0]);
  }

  sheet.addEventListener('input', event => {
    if (event.target.name !== 'response') return;
    const r = entry(current);
    const values = new FormData($('#attempt')).getAll('response');
    r.value = Array.isArray(current.answer) ? values.map(Number) : current.options ? Number(values[0]) : values[0];
    if (r.status === 'missed') r.status = 'retry';
    $('#check').disabled = !values.some(v => v.trim());
    $('#result').textContent = '';
    document.querySelectorAll('.miss').forEach(label => {
      label.classList.remove('miss');
      label.querySelector('.mark').textContent = '';
    });
    save();
  });

  function scrollToFeedback() {
    const anchor = $('.actions');
    if ($('#solution').hidden && $('#result').getBoundingClientRect().bottom < innerHeight) return;
    anchor.scrollIntoView({block:'start'});
  }

  sheet.addEventListener('submit', event => {
    event.preventDefault();
    if ($('#check').disabled || $('#check').hidden) return;
    const r = entry(current);
    r.status = matches(current, r.value) ? 'correct' : 'missed';
    refresh();
    scrollToFeedback();
  });

  $('main').addEventListener('click', event => {
    const btn = event.target.closest('button');
    if (!btn || btn.disabled) return;
    const {action, topic: id, go} = btn.dataset;
    if (btn.id === 'toggle') {
      btn.setAttribute('aria-expanded', String(btn.getAttribute('aria-expanded') !== 'true'));
      return;
    }
    if (id || go) {
      if (id || summary) review = null;
      if (go) return navigate(find(go));
      const list = group(id);
      return navigate(list.find(q => !correct(q)) || list[0]);
    }
    const r = entry(current), list = activeList(), i = list.indexOf(current);
    switch (action) {
      case 'prev': return navigate(list[i-1]);
      case 'next': return navigate(list[i+1]);
      case 'progress': return navigate(null);
      case 'continue':
        review = null;
        return navigate(bank.find(q => !correct(q) && !needsReview(q)));
      case 'exit':
        review = null;
        return navigate(current);
      case 'review': case 'saved': return startReview(action);
      case 'bookmark':
        r.saved = !r.saved;
        btn.setAttribute('aria-pressed', String(r.saved));
        drawSidebar();
        pager();
        save();
        break;
      case 'hint':
        $('#hint').hidden = !$('#hint').hidden;
        btn.setAttribute('aria-expanded', String(!$('#hint').hidden));
        btn.innerHTML = icon('hint') + ($('#hint').hidden ? 'Hint' : 'Hide hint');
        if (!$('#hint').hidden) $('#hint').scrollIntoView({block:'nearest'});
        break;
      case 'reveal':
        if (correct(current) || r.status === 'revealed') feedback($('#solution').hidden);
        else {
          r.status = 'revealed';
          refresh();
        }
        if (!$('#solution').hidden) scrollToFeedback();
        break;
      case 'retry':
        records[current.id] = {saved: r.saved, status: 'retry'};
        return navigate(current);
      case 'reset':
        $('#reset').returnValue = '';
        $('#reset').showModal();
        break;
    }
  });

  $('#reset').addEventListener('close', () => {
    if ($('#reset').returnValue !== 'confirm') return;
    for (const q of bank) records[q.id] = {saved: bookmarked(q)};
    review = null;
    navigate(bank[0]);
  });

  window.addEventListener('hashchange', () => {
    const q = find(location.hash.slice(1));
    if (q) { review = null; navigate(q); }
  });

  // A small wireframe plot for the course heading.
  function surface() {
    const svg = $('#surface');
    const project = (u,v) => {
      const x = (u-20)/8, y = (v-10)/6;
      const z = Math.sin(2*x-y)*Math.cos(y+0.2)*Math.exp(-(x*x+y*y)/5);
      return [165 + (u-20)*5.7 - (v-10)*4.3, 59 + (u-20)*0.7 + (v-10)*2.55 - z*48];
    };
    let mesh = '';
    for (let v=0; v<20; v++) {
      for (let u=0; u<40; u++) {
        const corners = [[u,v],[u+1,v],[u+1,v+1],[u,v+1]].map(([a,b]) => project(a,b));
        const hue = 257 + u*2.3 + v*0.75;
        const points = corners.map(c => c.map(n=>n.toFixed(1)).join(',')).join(' ');
        mesh += `<polygon points="${points}" fill="hsl(${hue} 80% ${73+corners[0][1]/6}%)"/>`;
      }
    }
    svg.innerHTML = mesh;
  }

  surface();
  question();
})();
