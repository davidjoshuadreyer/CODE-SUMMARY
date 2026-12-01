const fs = require('node:fs');
const path = require('node:path');
const katex = require('katex');
const root = path.resolve(__dirname, '..');
const items = require('./physics-ck3-quiz.json');
const hints = [
 {id:'rc',title:'RC circuit analysis',short:'RC circuits',status:'Required topic',numbers:[1,2,3,26,27,28,29],expect:'Find a charge, voltage, time, resistance or capacitance during charging or discharging. Practise the switch-on and long-time limits too.',start:[1,2,3],related:[12],extension:'Then try Q26–29 for current, power, switching limits and half-energy variations.'},
 {id:'kirchhoff',title:'Kirchhoff’s law circuits',short:'Kirchhoff’s laws',status:'Required topic',numbers:[4,5,12,15,16,17,30,31,32],expect:'Choose current directions, write junction and loop equations, solve the currents, and find a labelled voltage difference.',start:[15,4,5],related:[28],extension:'Q30–32 vary the source polarity, unknown emf and circuit layout.'},
 {id:'em',title:'Mathematical model of the e/m experiment',short:'e/m model',status:'Model option A · choose one model',numbers:[6,18,21,33,34,38],expect:'Combine electric energy with magnetic circular motion to derive e/m, then use the Helmholtz-coil field and measured V, I and r.',start:[6,18,38],related:[13,20],extension:'Q38 is the full model rehearsal. Q33 adds a graph; Q34 uses an electron beam.'},
 {id:'cyclotron',title:'Mathematical model of the TRIUMF accelerator',short:'Cyclotron model',status:'Model option B · choose one model',numbers:[7,13,19,20,35,39],expect:'Derive radius, period, frequency and maximum kinetic energy. Explain how the magnetic field bends the path and the electric field adds energy.',start:[20,7,39],related:[6,18],extension:'Q39 is the full model rehearsal. Q35 changes the particle; Q13 and Q19 reinforce circular motion.'},
 {id:'bonus',title:'Magnetic force and torque on a wire',short:'Force / torque bonus',status:'Bonus topic',numbers:[8,9,10,11,14,22,23,24,25,36,37],expect:'Add magnetic forces on wire segments and find loop torque, its direction, or an equilibrium condition.',start:[22,24,9],related:[],extension:'Then try Q10 and Q25. Q11 adds gravity and torque balance; Q14 is an extension.'}
];
const groupFor = n => hints.find(h=>h.numbers.includes(n)).id;
const raw = String.raw;
const esc = s => String(s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const eq = (s, cl = '') => `<div class="eq ${cl}" tabindex="0" aria-label="Equation">${katex.renderToString(s.includes('\\\\') ? raw`\begin{aligned}${s}\end{aligned}` : s, {displayMode:true, throwOnError:true})}</div>`;
const circuit = q => q.topic.split(' ').some(t => ['rc','kirchhoff'].includes(t));
const family = q => circuit(q) ? 'circuit' : 'force';
function formula(q) {
  if ([1,2,3,26,27,29].includes(q.n)) {
    const charge=[3,29].includes(q.n);
    const math=charge ? raw`\tau=RC\\Q(t)=Q_i e^{-t/\tau}\quad\text{(discharge)}\\Q(t)=Q_f(1-e^{-t/\tau})\quad\text{(charge from zero)}` : raw`\tau=RC\\V_C(t)=V_i e^{-t/\tau}\quad\text{(discharge)}\\V_C(t)=V_f(1-e^{-t/\tau})\quad\text{(charge from zero)}`;
    const note=charge?'Here Qᵢ is initial charge and Qf = CV is final charge. The package uses Q₀ for both, depending on the equation.':'Here Vᵢ is initial capacitor voltage and Vf is the final charging voltage. The package uses V₀ for both, depending on the equation.';
    return `<div class="formula circuit"><p><b>Formula Package 2 v2 · p. 4 · RC circuits</b></p>${eq(math)}<p class="small">${note}</p></div>`;
  }
  if (circuit(q)) return `<div class="formula circuit"><p><b>Package p. 4 · Ohm’s law and Cramer’s rule</b></p>${eq(raw`V=IR,\qquad\sum I=0,\qquad\sum\Delta V=0`)}<p class="small">Apply the junction and loop rules to set up the equations.</p></div>`;
  if ([8,9,14,21,22,23,36].includes(q.n)) return `<div class="formula force"><p><b>Package p. 5 · Magnetic force${[8,14].includes(q.n)?'; p. 6 · Newton / kinematics':''}</b></p>${eq(q.n===21 ? raw`\vec F=q\vec v\times\vec B` : raw`\vec F=I\vec L\times\vec B`)}</div>`;
  if (q.topic==='bonus') return `<div class="formula force"><p><b>Package p. 5 · Torque and magnetic moment</b></p>${eq(raw`\vec\tau=\vec\mu\times\vec B\\\vec\mu=NIA\hat n,\qquad\tau=NIAB\sin\theta`)}<p class="small">Sum N identical turns; θ is the angle between the loop normal and B.</p></div>`;
  return `<div class="formula force"><p><b>Package p. 5 · Radial force; pp. 1, 6 · Energy</b></p>${eq(raw`|q|vB=\frac{mv^2}{r}\\|q|V=\frac12mv^2\quad\text{(from rest)}`)}</div>`;
}
function step(s,q){
 const cl=circuit(q)?'circuit':/coil constant|coil-pair field/i.test(s.title)?'field':/energy|accelerating voltage|speed from|gravity|weight|kinetic/i.test(s.title)?'energy':'force';
 let math=s.math||'';
 // Keep initial and final charge distinct in the RC practice.
 if(q.n===3)math=math.replaceAll('Q_\\infty','Q_f');
 if(q.n===29)math=math.replaceAll('Q_0','Q_i');
 return `<section class="step"><h4>${esc(s.title)}</h4>${s.body||s.text?`<p>${esc(s.body||s.text)}</p>`:''}${math?eq(math,cl):''}</section>`;
}
function question(q){
 const svg=fs.readFileSync(path.join(root,'phys210/ck3-quiz-diagrams',q.figure+'.svg'),'utf8');
 const height=svg.match(/viewBox="0 0 600 ([\d.]+)"/)[1];
 const drillLink = q.n === 38 ? '<p><a href="em-derivation.html">Practise the e/m derivation with fill-in blanks</a></p>' : '';
 const note=q.n===3?'<p class="notation"><b>Notation:</b> Q(0) = 0; Qf = CV = 165.2 μC. Qf is the final charge, not the initial charge.</p>':'';
 return `<article class="question" id="q-${q.n}" data-number="${q.n}" data-key="${esc(q.id)}" data-topic="${groupFor(q.n)}">
 <h3 class="question-title" tabindex="-1">${q.n}. ${esc(q.title)}</h3><p class="source">${esc(q.ref)}${q.book?' · Textbook 15e '+esc(q.book):''}</p>
 <p class="prompt">${esc(q.prompt)}</p>${drillLink}<figure><img src="ck3-quiz-diagrams/${q.figure}.svg" alt="Diagram for question ${q.n}: ${esc(q.title)}" loading="${q.n<3?'eager':'lazy'}" width="600" height="${height}"></figure>
 <details class="working"><summary>Your working</summary><label for="work-${q.n}">Notes for question ${q.n}</label><textarea id="work-${q.n}" rows="4" maxlength="20000" data-note="${esc(q.id)}" placeholder="Write your setup, calculations, or questions here."></textarea></details>
 <details class="solution" id="solution-${q.n}"><summary><span class="closed-label">Reveal solution</span><span class="open-label">Hide solution</span><span class="sr-only"> for question ${q.n}</span></summary><div class="solution-content">${note}${formula(q)}${q.steps.map(s=>step(s,q)).join('')}<div class="answer ${family(q)}"><p class="answer-label">Answer</p>${q.answerMath?eq(q.answerMath,family(q)):`<p>${esc(q.answerText)}</p>`}</div>${q.note?`<p>${esc(q.note)}</p>`:''}${q.check?`<p class="check"><b>Check.</b> ${esc(q.check)}</p>`:''}</div></details>
 <label class="done-label"><input type="checkbox" data-done="${esc(q.id)}"> I can solve this</label>
 </article>`;
}
const guide=fs.readFileSync(path.join(__dirname,'physics-ck3-quiz-guide.html'),'utf8');
const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#ffffff"><title>CK 3 · PDF-style practice quiz · Tesselate</title><meta name="description" content="All 39 PHYS 210 CK3 PDF questions with textbook-style diagrams and revealable worked solutions. Uses Formula Package 2 v2."><link rel="stylesheet" href="../assets/vendor/katex/katex.min.css"><link rel="stylesheet" href="ck3-quiz.css?v=20261130"><script defer src="ck3-quiz.js?v=20261130"></script></head><body><a class="skip" href="#questions">Skip to questions</a><nav class="site-nav" aria-label="Physics"><a class="brand" href="../index.html#course/phys210">tesselate<span>.</span></a><div><a href="ck3.html">CK 3 question map</a><a href="../index.html#course/phys210">Physics workspace</a></div></nav><main id="main"><header class="paper-heading"><p>PHYS 210 · Check of Knowledge 3</p><h1>Practice quiz</h1><p class="subtitle">The PDF questions, with solutions to reveal.</p></header><div class="intro"><p><b>39 questions:</b> 25 homework and tutorial questions, 12 textbook follow-ups, and 2 model rehearsals. Grouped by the instructor’s hints, with the PDF numbers, diagrams, and worked answers retained.</p><p>Use <a href="https://online.camosun.ca/d2l/le/content/348967/viewContent/5448835/View" target="_blank" rel="noopener">Formula Package 2 v2</a> (Camosun sign-in). The hints name both circuit topics, a choice of two models, and a force/torque bonus.</p><div class="downloads"><a href="em-derivation.html">e/m fill-in practice</a><a href="ck3-quiz-downloads/PHYS-210-CK3-Practice-Questions-Formula-Package-2-v2.pdf">Practice PDF</a><a href="ck3-quiz-downloads/PHYS-210-CK3-Worked-Solutions-Formula-Package-2-v2.pdf">Solution key PDF</a><a href="#formula-guide">Formula guide</a></div></div>
 <nav class="hint-nav" aria-label="Practise by instructor hint">${hints.map(h=>`<a href="#hint-${h.id}" data-hint-link="${h.id}"><b>${h.short}</b><span>${h.status.split(' · ')[0]} · ${h.numbers.length} questions</span></a>`).join('')}</nav>
 <section class="controls" aria-label="Question controls"><div class="control-row"><label>Instructor hint<select id="topic"><option value="all">All hints</option>${hints.map(h=>`<option value="${h.id}">${h.short}</option>`).join('')}</select></label><label>Progress<select id="progress"><option value="all">All questions</option><option value="new">Still practising</option><option value="done">Can solve</option></select></label><label>Jump to question<select id="jump"><option value="">Choose a question</option>${items.map(q=>`<option value="q-${q.n}">${q.n}. ${esc(q.title)}</option>`).join('')}</select></label></div><div class="control-bottom"><p id="count" role="status" aria-live="polite">39 questions · 0 marked can solve</p><button type="button" id="hide-solutions">Hide all solutions</button></div><p id="save-status" class="small">Your notes and checkmarks save in this browser. Solutions start hidden.</p></section>
 <noscript><p class="notice">You can reveal every solution without JavaScript. Filters and saved notes need JavaScript.</p></noscript><p id="empty" hidden>No questions match. <button type="button" id="clear-filters">Show all questions</button></p><section id="questions" aria-label="Practice questions">${hints.map(h=>`<section class="hint-group" id="hint-${h.id}" data-hint="${h.id}" aria-labelledby="heading-${h.id}"><header class="hint-heading"><p class="hint-status">${h.status}</p><h2 id="heading-${h.id}" tabindex="-1">${h.title}</h2><p>${h.expect}</p><p class="start-here"><b>Start with:</b> ${h.start.map(n=>`<a href="#q-${n}">Q${n}</a>`).join(', ')}.</p><p class="small">${h.extension}${h.related.length?' Related practice: '+h.related.map(n=>`<a href="#q-${n}">Q${n}</a>`).join(', ')+'.':''}</p></header>${h.numbers.map(n=>question(items.find(q=>q.n===n))).join('')}</section>`).join('')}</section>
 <details class="guide" id="formula-guide"><summary>Formula Package 2 v2 guide</summary><div class="guide-content">${guide}</div></details><footer><a href="ck3.html">CK 3 question map</a><p>Preparation questions, not confirmed exam questions. Original source numbers are shown with each question.</p></footer></main></body></html>`;
fs.writeFileSync(path.join(root,'phys210/ck3-quiz.html'),html);
console.log(`Built CK3 quiz: ${items.length} questions, ${items.reduce((n,q)=>n+q.steps.length,0)} worked steps.`);
