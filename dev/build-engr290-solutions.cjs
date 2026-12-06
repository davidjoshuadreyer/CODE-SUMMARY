const fs=require('fs'),path=require('path'),katex=require('katex');
const root=path.resolve(__dirname,'..');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const math=s=>s?'<div class="equation">'+katex.renderToString('\\begin{gathered}'+s+'\\end{gathered}',{displayMode:true,throwOnError:true,strict:'ignore'})+'</div>':'';
const selected=process.argv.slice(2).map(Number);
for(const n of (selected.length?selected:[1,2,3,4])){
const data=require('../engr290/assignment-'+n+'-solutions.json');
const sections=data.map(p=>'<section class="question" id="q'+p.n+'"><h2>Question '+p.n+' <span>'+esc(p.title)+'</span></h2><p>'+esc(p.given)+'</p>'+(p.figure?'<figure><img src="solution-figures/'+p.figure+'" alt="'+esc(p.title)+' diagram"><figcaption>'+(p.figure.includes('practice')?'Original diagram from the assignment handout.':'Diagram for this solution.')+'</figcaption></figure>':'')+p.steps.map(s=>'<div class="step"><h3>'+esc(s.title)+'</h3>'+(s.text?'<p>'+esc(s.text)+'</p>':'')+math(s.math)+'</div>').join('')+'<div class="answer"><h3>Final answer</h3>'+math(p.answer)+'</div>'+(p.note?'<p class="check">'+esc(p.note)+'</p>':'')+'</section>').join('');
if (n === 3 || n === 4) {
  const title = n === 3 ? 'First and second laws' : 'Vapour cycles';
  const sourceId = n === 3 ? '5506268' : '5506269';
  const links = data.map(p => `<a href="#q${p.n}">Q${p.n}</a>`).join('');
  const reading = `https://online.camosun.ca/d2l/le/content/347881/viewContent/${sourceId}/View`;
  const tables = n === 3 ? '<a href="https://online.camosun.ca/d2l/le/content/347881/viewContent/5350196/View">Imperial tables</a> · ' : '';
  const related = n === 3 ? '<a href="assignment-3-formula-sheet.pdf">One-page formula sheet</a>' : '<a href="final.html#rankine">Review Rankine cycles</a>';
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Assignment ${n} · ${title} · ENGR 290</title><link rel="stylesheet" href="../assets/vendor/katex/katex.min.css"><link rel="stylesheet" href="course.css"><link rel="stylesheet" href="thermo-solutions.css"><script defer src="theme.js"></script><link rel="stylesheet" href="../assets/report-theme.css?v=1"><script src="../assets/report-theme.js?v=1"></script></head>
<body class="paper-${n}"><a class="skip" href="#main">Skip to content</a><header><a class="brand" href="../index.html#course/engr290">tesselate<span>.</span></a><nav aria-label="Course"><a href="assignments.html">Assignments</a><a href="final.html">Final review</a><button id="theme" aria-label="Toggle dark appearance">◐</button></nav></header>
<main id="main"><p class="eyebrow">ENGR 290 · Materials and Thermodynamics</p><h1>Assignment ${n} · ${title}</h1><p class="solution-label">Worked solutions</p>
<div class="actions"><a class="button primary" href="assignment-${n}-worked-solutions.pdf">Download worked solutions (PDF)</a>${related}</div>
<nav class="question-nav" aria-label="Questions">${links}</nav>${sections}
<p class="course-sources">Course sources · <a href="${reading}">Assignment ${n} handout</a> · ${tables}<a href="https://online.camosun.ca/d2l/le/content/347881/viewContent/5350197/View">SI tables</a></p></main><footer><a href="final.html">Thermodynamics final review</a> · <a href="assignments.html">All assignments</a></footer></body></html>`;
  fs.writeFileSync(path.join(root,`engr290/assignment-${n}-solutions.html`),html);
  continue;
}
fs.writeFileSync(path.join(root,'engr290/assignment-'+n+'-solutions.html'),'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Materials Assignment '+n+' · Worked solutions · Tesselate</title><link rel="stylesheet" href="../assets/vendor/katex/katex.min.css"><link rel="stylesheet" href="../phys210/homework-8.css"><style>figure img{max-height:640px;object-fit:contain}h2 span{display:block}table{width:100%} @media print{figure img{max-height:85mm}}</style></head><body><header><a href="../index.html#course/engr290">tesselate. / ENGR 290</a><a href="assignments.html">Assignments</a></header><main><h1>Materials Assignment '+n+'</h1><p class="subtitle">Part I · Worked solutions</p><p>'+data.length+' questions. Equations, substitutions and final answers, with the original phase diagrams where needed.</p><nav aria-label="Questions">'+data.map(p=>'<a href="#q'+p.n+'">'+p.n+'</a>').join('')+'<button onclick="window.print()">Print / Save PDF</button></nav><p><a href="assignment-'+(n===1?2:1)+'-solutions.html">Assignment '+(n===1?2:1)+' solutions →</a> · <a href="assignment-practice.html">Practice questions</a></p>'+sections+'<footer><p>Source: <a href="https://online.camosun.ca/d2l/le/content/347881/viewContent/'+(n===1?'5465527':'5494675')+'/View">ENGR 290 Assignment '+n+' handout</a>. Both posted assignments checked November 2, 2026. These are independently worked solutions. '+(n===1?'Magnesium density: <a href="https://periodic-table.rsc.org/element/12/magnesium">Royal Society of Chemistry</a>.':'Phase-boundary values are approximate readings from the supplied diagrams.')+'</p></footer></main></body></html>');
console.log('Built Materials Assignment',n,data.length,'questions');
}
