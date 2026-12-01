(() => {
  'use strict';

  const byId = id => document.getElementById(id);
  const symbol = name => '<mi>' + name + '</mi>';
  const number = value => '<mn>' + value + '</mn>';
  const operator = value => '<mo>' + value + '</mo>';
  const fraction = (top, bottom) => '<mfrac><mrow>' + top + '</mrow><mrow>' + bottom + '</mrow></mfrac>';
  const squared = base => '<msup>' + base + number(2) + '</msup>';
  const math = content => '<math><mstyle displaystyle="true">' + content + '</mstyle></math>';

  const [e, m, v, V, B, r] = Array.from('emvVBr', symbol);
  const equals = operator('=');
  const ratio = fraction(e, m);
  const Br = B + r;
  const twoV = number(2) + V;
  const kineticEnergy = fraction(number(1), number(2)) + m + squared(v);
  const centripetalForce = fraction(m + squared(v), r);
  const gunRatio = fraction(squared(v), twoV);
  const arcRatio = fraction(v, Br);
  const speed = fraction(twoV, Br);
  const substitution = fraction(number(1), Br) + operator('·');
  const finalRatio = fraction(twoV, squared(B) + squared(r));
  const field = (label, expression, leftSide = '') => ({label, expression, leftSide});
  const moves = [
    {
      stage: 0, prompt: 'Fill in the energy equation.',
      context: 'The electron starts nearly at rest and crosses a voltage V. Use e for the magnitude of its charge.',
      fields: [field('Energy supplied by the voltage', 'eV'), field('Kinetic energy gained', 'mv^2/2')],
      answer: e + V + equals + kineticEnergy,
      hint: 'On the left, multiply charge by voltage. On the right, recall the kinetic energy of a mass moving at speed v.'
    },
    {
      stage: 0, prompt: 'Rearrange the gun equation for e/m.',
      given: e + V + equals + kineticEnergy, lead: ratio + equals,
      fields: [field('Charge-to-mass ratio', 'v^2/(2V)', 'e/m')],
      answer: ratio + equals + gunRatio, hint: 'Divide both sides of the gun equation by mV.'
    },
    {
      stage: 1, prompt: 'Fill in the force balance.',
      context: 'The beam enters perpendicular to the magnetic field. The force points inward and turns the electron at constant speed v.',
      fields: [field('Magnetic force magnitude', 'evB'), field('Inward force for circular motion', 'mv^2/r')],
      answer: e + v + B + equals + centripetalForce,
      hint: 'The magnetic force uses charge, speed and field strength. For the inward force, multiply mass by centripetal acceleration.'
    },
    {
      stage: 1, prompt: 'Rearrange the arc equation for e/m.',
      given: e + v + B + equals + centripetalForce, lead: ratio + equals,
      fields: [field('Charge-to-mass ratio', 'v/(Br)', 'e/m')],
      answer: ratio + equals + arcRatio, hint: 'Cancel one v from both sides, then collect e and m on the left.'
    },
    {
      stage: 2, prompt: 'Set the two expressions for e/m equal.',
      context: 'Recall what you obtained from the gun and from the arc.',
      fields: [field('From the gun', 'v^2/(2V)'), field('From the arc', 'v/(Br)')],
      answer: gunRatio + equals + arcRatio,
      hint: 'The gun gave an expression with speed squared. The arc gave one with a single power of speed.'
    },
    {
      stage: 2, prompt: 'Cancel one v and solve for the speed.',
      given: gunRatio + equals + arcRatio, lead: v + equals,
      fields: [field('Electron speed', '2V/(Br)', 'v')], answer: v + equals + speed,
      hint: 'Divide both sides by v. Multiply by 2V to leave the remaining v on its own.'
    },
    {
      stage: 2, prompt: 'Substitute the speed into the arc equation.',
      context: 'Fill in the factor that replaces v.', lead: ratio + equals + arcRatio + equals + substitution,
      fields: [field('Expression for the speed', '2V/(Br)', 'v')], answer: ratio + equals + substitution + speed,
      hint: 'Keep 1/(Br) as the first factor. Use the speed you just found as the second factor.'
    },
    {
      stage: 2, prompt: 'Simplify the product to get e/m.',
      context: 'Write the result using only V, B and r.', given: ratio + equals + substitution + speed, lead: ratio + equals,
      fields: [field('Final charge-to-mass ratio', '2V/(B^2r^2)', 'e/m')], answer: ratio + equals + finalRatio,
      hint: 'Multiply the denominators. Count how many times B appears and how many times r appears.'
    }
  ];

  // All eleven blanks are monomials. Comparing coefficients and exponents
  // accepts rearrangements while keeping voltage V distinct from speed v.
  const variables = 'emvVBr';
  const constant = (coefficient = 1) => ({coefficient, powers: Array(variables.length).fill(0)});
  function multiply(a, b, sign) {
    return {
      coefficient: sign === 1 ? a.coefficient * b.coefficient : a.coefficient / b.coefficient,
      powers: a.powers.map((power, i) => power + sign * b.powers[i])
    };
  }
  function normalise(raw) {
    let text = raw.replace(/\s+/g, '').replace(/[×·⋅]/g, '*').replace(/÷/g, '/')
      .replace(/[−–]/g, '-').replace(/²/g, '^2').replace(/³/g, '^3').replace(/⁻¹/g, '^(-1)')
      .replace(/½/g, '(1/2)').replace(/\*\*/g, '^').replace(/\\(?:left|right)/g, '')
      .replace(/\\(?:cdot|times)/g, '*').replace(/\\[,;!]/g, '').replace(/\\(?:dfrac|tfrac)/g, '\\frac')
      .replace(/\^\{(-?\d+)\}/g, '^($1)');
    for (let i = 0; i < 8 && text.includes('\\frac'); i++) {
      const next = text.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '(($1)/($2))')
        .replace(/\\frac(\d)(\d)/g, '($1/$2)');
      if (next === text) break;
      text = next;
    }
    // Treat 1/2mv^2 as a leading numerical coefficient, like (1/2)mv^2.
    return text.replace(/[\[{]/g, '(').replace(/[\]}]/g, ')')
      .replace(/^(\d+)\/(\d+)(?=[emvVBr(])/, '($1/$2)*');
  }
  function monomial(text) {
    const tokens = text.match(/\d+(?:\.\d*)?|\.\d+|[emvVBr()*/^+-]/g) || [];
    if (!tokens.length || tokens.length > 110 || tokens.join('') !== text) throw Error('Invalid notation');
    let pos = 0;
    const peek = () => tokens[pos];
    const take = () => tokens[pos++];
    const startsFactor = t => t !== undefined && (t === '(' || /^[emvVBr]$/.test(t) || /^[.\d]/.test(t));
    function atom() {
      const token = take();
      if (token === '(') {
        const value = quotient();
        if (take() !== ')') throw Error('Unclosed parentheses');
        return value;
      }
      if (/^[emvVBr]$/.test(token)) {
        const value = constant();
        value.powers[variables.indexOf(token)] = 1;
        return value;
      }
      if (/^[.\d]/.test(token)) return constant(Number(token));
      throw Error('Missing factor');
    }
    function power() {
      const value = atom();
      if (peek() !== '^') return value;
      take();
      const grouped = peek() === '(';
      if (grouped) take();
      let sign = 1;
      if (peek() === '-' || peek() === '+') sign = take() === '-' ? -1 : 1;
      const digits = take();
      if (!/^\d+$/.test(digits) || Number(digits) > 8 || (grouped && take() !== ')')) {
        throw Error('Invalid exponent');
      }
      const exponent = Number(digits) * sign;
      return {coefficient: value.coefficient ** exponent, powers: value.powers.map(p => p * exponent)};
    }
    function product() {
      let sign = 1;
      if (peek() === '-' || peek() === '+') sign = take() === '-' ? -1 : 1;
      let value = power();
      value.coefficient *= sign;
      // Adjacent factors in v/Br belong to the same denominator.
      while (startsFactor(peek())) value = multiply(value, power(), 1);
      return value;
    }
    function quotient() {
      let value = product();
      while (peek() === '*' || peek() === '/') {
        const sign = take() === '*' ? 1 : -1;
        value = multiply(value, product(), sign);
      }
      return value;
    }
    const result = quotient();
    if (pos !== tokens.length || !Number.isFinite(result.coefficient)) throw Error('Invalid expression');
    return result;
  }
  function matches(raw, blank) {
    let text = normalise(raw);
    if (blank.leftSide && text.startsWith(blank.leftSide + '=')) text = text.slice(blank.leftSide.length + 1);
    try {
      const given = monomial(text);
      const expected = monomial(blank.expression);
      return Math.abs(given.coefficient - expected.coefficient) < 1e-10 &&
        given.powers.every((p, i) => p === expected.powers[i]);
    } catch {
      return false;
    }
  }

  const storageKey = 'tesselate-phys210-em-derivation-v1';
  function newRound() {
    return {
      index: 0, done: false,
      attempts: moves.map(move => ({values: move.fields.map(() => ''), checked: false, hint: false, revealed: false}))
    };
  }
  function load() {
    const saved = newRound();
    try {
      const previous = JSON.parse(sessionStorage.getItem(storageKey));
      if (!previous || !Number.isInteger(previous.index) || previous.index < 0 || previous.index >= moves.length) return saved;
      saved.index = previous.index;
      saved.done = previous.done === true && saved.index === moves.length - 1;
      saved.attempts.forEach((attempt, i) => {
        const stored = previous.attempts?.[i];
        if (!stored) return;
        attempt.values = attempt.values.map((_, k) => typeof stored.values?.[k] === 'string' ? stored.values[k].slice(0, 96) : '');
        for (const key of ['checked', 'hint', 'revealed']) attempt[key] = stored[key] === true;
      });
    } catch { /* A fresh round also works when browser storage is unavailable. */ }
    return saved;
  }
  let state = load();
  function save() {
    try { sessionStorage.setItem(storageKey, JSON.stringify(state)); } catch { /* The current round remains in memory. */ }
  }
  function updateFeedback() {
    const move = moves[state.index];
    const attempt = state.attempts[state.index];
    const correct = move.fields.map((blank, i) => matches(attempt.values[i], blank));
    move.fields.forEach((_, i) => {
      const input = byId('blank-' + i);
      const status = byId('result-' + i);
      const invalid = attempt.checked && !correct[i];
      input.setAttribute('aria-invalid', String(invalid));
      input.toggleAttribute('data-correct', attempt.checked && correct[i]);
      status.classList.toggle('retry', invalid);
      status.textContent = attempt.checked ? (correct[i] ? 'Correct' : attempt.values[i].trim() ? 'Try again' : 'Fill in this blank') : '';
    });
    const passed = attempt.checked && correct.every(Boolean);
    const ready = passed || attempt.revealed;
    byId('primary').textContent = ready ? (state.index === moves.length - 1 ? 'Finish round' : 'Next') : 'Check';
    byId('feedback').textContent = attempt.checked && !passed ? 'You can edit your answer and check it again.' : '';
    byId('hint').textContent = move.hint;
    byId('hint').hidden = !attempt.hint;
    byId('hint-toggle').textContent = attempt.hint ? 'Hide hint' : 'Hint';
    byId('hint-toggle').setAttribute('aria-expanded', String(attempt.hint));
    byId('answer').innerHTML = attempt.revealed ? math(move.answer) : '';
    byId('answer').hidden = !attempt.revealed;
    byId('answer-toggle').textContent = attempt.revealed ? 'Hide answer' : 'Show answer';
    byId('answer-toggle').setAttribute('aria-expanded', String(attempt.revealed));
    return ready;
  }
  function render(focus = false) {
    const move = moves[state.index];
    const attempt = state.attempts[state.index];
    byId('round').hidden = state.done;
    byId('finished').hidden = !state.done;
    document.querySelectorAll('.stage-list li').forEach((item, i) => {
      if (i === move.stage && !state.done) item.setAttribute('aria-current', 'step');
      else item.removeAttribute('aria-current');
    });
    if (state.done) {
      if (focus) byId('again').focus();
      return;
    }
    byId('position').textContent = 'Move ' + (state.index + 1) + ' of ' + moves.length;
    byId('prompt').textContent = move.prompt;
    byId('context').textContent = move.context || '';
    byId('context').hidden = !move.context;
    byId('given').innerHTML = move.given ? math(move.given) : '';
    byId('given').hidden = !move.given;
    const blanks = byId('blanks');
    blanks.replaceChildren();
    blanks.classList.toggle('single', move.fields.length === 1);
    const sign = document.createElement('span');
    sign.className = 'operator';
    sign.innerHTML = math(move.lead || equals);
    move.fields.forEach((blank, i) => {
      const area = i === 0 ? 'a' : 'b';
      const label = document.createElement('label');
      label.htmlFor = 'blank-' + i;
      label.textContent = blank.label;
      label.style.gridArea = 'label-' + area;
      const input = document.createElement('input');
      input.id = label.htmlFor;
      input.type = 'text';
      input.maxLength = 96;
      input.autocapitalize = 'off';
      input.autocomplete = 'off';
      input.spellcheck = false;
      input.setAttribute('autocorrect', 'off');
      input.setAttribute('aria-describedby', 'entry-note result-' + i);
      input.style.gridArea = 'input-' + area;
      input.value = attempt.values[i];
      input.addEventListener('input', () => {
        attempt.values[i] = input.value;
        attempt.checked = false;
        updateFeedback();
        save();
      });
      input.addEventListener('keydown', event => {
        if (event.key === 'Enter' && !event.isComposing && i < move.fields.length - 1 && !attempt.checked && !attempt.revealed) {
          event.preventDefault();
          byId('blank-' + (i + 1)).focus();
        }
      });
      const result = document.createElement('span');
      result.id = 'result-' + i;
      result.className = 'field-feedback';
      result.style.gridArea = 'msg-' + area;
      result.setAttribute('aria-live', 'polite');
      if (i === 0 && move.lead) blanks.append(sign);
      blanks.append(label, input, result);
      if (i === 0 && !move.lead) blanks.append(sign);
    });
    byId('back').disabled = state.index === 0;
    updateFeedback();
    if (focus) byId('prompt').focus();
  }
  byId('exercise').addEventListener('submit', event => {
    event.preventDefault();
    if (updateFeedback()) {
      if (state.index === moves.length - 1) state.done = true;
      else state.index++;
      render(true);
    } else {
      state.attempts[state.index].checked = true;
      if (updateFeedback()) byId('primary').focus();
      else byId('blanks').querySelector('[aria-invalid="true"]').focus();
    }
    save();
  });
  function toggle(key) {
    const attempt = state.attempts[state.index];
    attempt[key] = !attempt[key];
    updateFeedback();
    save();
  }
  byId('hint-toggle').addEventListener('click', () => toggle('hint'));
  byId('answer-toggle').addEventListener('click', () => toggle('revealed'));
  byId('back').addEventListener('click', () => {
    if (state.index === 0) return;
    state.index--;
    render(true);
    save();
  });
  function startOver() {
    state = newRound();
    render(true);
    save();
  }
  byId('reset').addEventListener('click', startOver);
  byId('again').addEventListener('click', startOver);
  byId('drill').hidden = false;
  render();
})();
