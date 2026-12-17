// Rebuild ENGR 290 review, both practice banks and first-half lesson pages.
const fs = require('node:fs');
const path = require('node:path');
const katex = require('katex');
const data = require('../engr290/content.json');
const topics = require('./engr290-thermodynamics.cjs');
const references = require('./d2l-materials.cjs').engr290;
const dir = path.join(__dirname, '../engr290');
const schedule = 'https://camosun.ca/sites/default/files/2026-10/camosun-college-exam-schedule-fall-2026.pdf#page=8';
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const sourceLinks = ids => ids.map(id => {
  const ref = references.find(r => r.id === id);
  return `<a href="${ref.url}">${esc(ref.title)}</a>`;
}).join(' · ');
const originalFiles = names => `<p><a href="materials.html">Current D2L materials index →</a></p><ul>${names.map(s=>`<li><a href="../ENGR%20290/${encodeURIComponent(s)}">${esc(s)}</a></li>`).join('')}</ul>`;
const shell = (title,body,scripts='') => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} · ENGR 290</title><link rel="stylesheet" href="course.css"><script defer src="theme.js"></script>${scripts}<link rel="stylesheet" href="../assets/report-theme.css?v=1"><script src="../assets/report-theme.js?v=1"></script></head>
<body><a class="skip" href="#main">Skip to content</a><header><a class="brand" href="../index.html#course/engr290">tesselate<span>.</span></a><nav aria-label="Course navigation"><a href="assignments.html">Assignments</a><a href="review.html">Course review</a><a href="final.html">Final review</a><a href="materials.html">Sources</a><button id="theme" type="button" aria-label="Toggle dark appearance">◐</button></nav></header><main id="main"><p class="eyebrow">ENGR 290 / FALL 2026</p>${body}</main><footer><a href="../index.html#course/engr290">← ENGR 290 workspace</a></footer></body></html>`;
const write = (name,html) => fs.writeFileSync(path.join(dir,name),html);
const eq = formula => katex.renderToString(formula,{displayMode:true,throwOnError:true});
const actions = links => '<div class="actions">'+links.map(([url,label],i)=>`<a class="button${i===0?' primary':''}" href="${url}">${esc(label)}</a>`).join('')+'</div>';
const examDetails = `<p><strong>Friday, December 18, 2026 · 1:30 p.m. · IN/PISE/329B</strong> &nbsp;<a href="${schedule}">Camosun exam timetable, p. 8</a></p>`;

for (const [i,l] of data.lessons.entries()) {
  const next = data.lessons[i+1];
  write(l.slug+'.html',shell(l.title,`<a href="review.html#materials">← First-half materials</a><h1>${esc(l.title)}</h1><p class="lead">${esc(l.summary)}</p>${l.sections.map(s=>`<section><h2>${esc(s.title)}</h2><p>${esc(s.body)}</p></section>`).join('')}<section class="worked"><p class="eyebrow">WORKED EXAMPLE</p><p>${esc(l.example)}</p></section><section><h2>Check your understanding</h2><p>${esc(l.check)}</p><details><summary>Show the worked answer</summary><p>${esc(l.answer)}</p></details></section>${actions([[`quiz.html?topic=${i}`,'Practise this topic'],...(next?[[next.slug+'.html','Next lesson →']]:[])])}<section class="sources"><h2>Course sources</h2>${originalFiles(l.sources)}${i===4?`<p>Corrected lecture · ${sourceLinks(['5490742'])}. Supplement · <a href="https://ocw.mit.edu/courses/3-091sc-introduction-to-solid-state-chemistry-fall-2010/pages/reactions-and-kinetics/24-diffusion/">MIT OpenCourseWare diffusion lesson</a>.</p>`:''}</section>`));
}
write('review.html',shell('Materials and Thermodynamics',`<h1>Materials and Thermodynamics</h1><p class="lead">The final covers the second half of ENGR 290, beginning with thermodynamic properties and the first law.</p>${examDetails}${actions([['final-practice.html','Practise the written final'],['final.html','Study for the thermodynamics final'],['assignment-3-solutions.html','Assignment 3 · First and second laws'],['assignment-4-solutions.html','Assignment 4 · Vapour cycles']])}
<section id="materials"><h2>First half · Engineering materials</h2><p>The November midterm pack covers nucleation and growth, polymers, phase diagrams and heat treatment alongside the opening lessons. Assignment 2 includes worked phase-diagram readings.</p>${actions([['midterm.html','Midterm study pack'],['assignment-1-solutions.html','Assignment 1 solutions'],['assignment-2-solutions.html','Assignment 2 solutions'],['assignment-practice.html','Assignments 1 and 2 practice'],['materials-exam.html','First-half practice test']])}<div class="grid">${data.lessons.map(l=>`<a class="lesson-card" href="${l.slug}.html"><h3>${esc(l.title)}</h3><p>${esc(l.summary)}</p></a>`).join('')}</div></section><p><a href="materials.html">Browse all posted course materials →</a></p>`));

const cyclePaths = {
  rankine: [['1 · Pump inlet','Low-pressure liquid'],['2 · Boiler inlet','Pressurized liquid'],['3 · Turbine inlet','High-pressure steam'],['4 · Condenser inlet','Turbine exhaust']],
  refrigeration: [['1 · Compressor inlet','Low-pressure vapour'],['2 · Condenser inlet','High-pressure vapour'],['3 · Valve inlet','High-pressure liquid'],['4 · Evaporator inlet','Low-pressure mixture']]
};
function cycleFigure(id) {
  const states=cyclePaths[id];
  if (!states) return '';
  return `<figure class="cycle-figure"><figcaption>Follow one kilogram around the ${id==='rankine'?'ideal Rankine':'ideal refrigeration'} cycle</figcaption><ol>${states.map(([name,state])=>`<li><strong>${name}</strong><span>${state}</span></li>`).join('')}</ol><p>${id==='rankine'?'4 → 1 · Condensation returns the working fluid to the pump.':'4 → 1 · Evaporation returns the working fluid to the compressor.'}</p></figure>`;
}
const guide = topics.map((t,i) => `<section id="${t.id}"><h2>${esc(t.title)}</h2><p>${esc(t.text)}</p>${cycleFigure(t.id)}<div class="thermo-equations">${t.equations.map(eq).join('')}</div><p>${esc(t.method)}</p><div class="worked"><h3>Worked example</h3><p>${esc(t.example)}</p></div><p><a href="thermodynamics-quiz.html?topic=${i}">Practise this topic</a>${t.assignment?` · <a href="assignment-${t.assignment[0]}-solutions.html#q${t.assignment[1]}">Assignment ${t.assignment[0]}, Q${t.assignment[1]}</a>`:''}</p><p class="sources">Course reading · ${sourceLinks(t.sources)}</p></section>`).join('');
const guideCSS = '<link rel="stylesheet" href="../assets/vendor/katex/katex.min.css"><link rel="stylesheet" href="thermodynamics.css">';
write('final.html',shell('Thermodynamics final review',`<h1>Thermodynamics final review</h1><p class="lead">The five written questions cover pistons, turbines and compressors, refrigeration and heat pumps, heat exchangers and mixing, and a simple Rankine cycle. Each is worth 20%. Reheat and regeneration are excluded. The broader course review below includes extra topics.</p><p>${sourceLinks(['5523740','5506286'])}</p>${examDetails}
${actions([['final-practice.html','Practise the written final'],['assignment-3-solutions.html','Assignment 3 · First and second laws'],['assignment-4-solutions.html','Assignment 4 · Vapour cycles'],['exam.html','Multiple-choice review']])}
<p><a href="assignment-3-formula-sheet.pdf">Assignment 3 formula sheet (PDF)</a> · <a href="thermodynamics-quiz.html">Practice by topic</a> · <a href="materials.html">All course sources</a></p>
<nav class="topic-links" aria-label="Final review topics">${topics.map(t=>`<a href="#${t.id}">${esc(t.title)}</a>`).join('')}<a href="#psychrometrics">Supplemental · Psychrometrics</a></nav>${guide}
<section id="psychrometrics"><h2>Supplemental · Psychrometrics</h2><p>The posted lecture labels this topic “time permitting.” At a specified total pressure, two independent moist-air properties locate a state on the psychrometric chart. Dry-bulb temperature and relative humidity are a common pair.</p><div class="thermo-equations">${eq(String.raw`p_v=\phi\,p_{\rm sat}(T_{\rm db}),\qquad \omega=0.622\,\frac{p_v}{p-p_v}`)}</div><p>Relative humidity compares vapour pressure with saturation pressure. Humidity ratio is kilograms of water per kilogram of dry air. Sensible heating keeps the humidity ratio fixed. Cooling below the dew point condenses water.</p><div class="worked"><h3>Worked example</h3><p>At 100 kPa total pressure, 50% relative humidity and a saturation pressure of 3.2 kPa, the vapour pressure is 1.6 kPa. The humidity ratio is 0.622(1.6)/(100 − 1.6) = 0.0101 kg water per kg dry air.</p></div><p>Course reading · ${sourceLinks(['5506267'])}</p></section>`,guideCSS));

const thermoBank = {
  id:'engr290-thermodynamics', testPerTopic:2, quizPerTopic:2, testMinutes:30,
  lessons:topics.map(t=>({title:t.title,url:'final.html#'+t.id})),
  questions:topics.flatMap((t,topic)=>t.questions.map(([prompt,options,correct,explanation],i)=>({
    id:`thermo-${t.id}-${i+1}`,topic,prompt,options,correct,explanation
  })))
};
write('thermodynamics-bank.js','window.STUDY_COURSE = '+JSON.stringify(thermoBank)+';\n');
write('bank.js','window.ENGR290 = '+JSON.stringify(data)+';\n');
for(const [file,isFinal,exam] of [['exam.html',true,true],['thermodynamics-quiz.html',true,false],['quiz.html',false,false],['materials-exam.html',false,true]]) {
  const bank=isFinal?thermoBank:data;
  const count=bank.lessons.length*(exam?(bank.testPerTopic||3):(bank.quizPerTopic||2));
  const title=(isFinal?'Thermodynamics':'First-half materials')+(exam?' practice test':' topic quiz');
  const single=bank.questions.filter(q=>q.topic===0).length;
  const intro=exam?`${count} questions across all topics · 30 minutes · explanations after submission.`:'Check each answer for an explanation and a link back to the topic.';
  const context=isFinal?'Final preparation · second-half thermodynamics.':'Midterm preparation · introductory materials lessons.';
  write(file,shell(title,`<h1>${esc(title)}</h1><p class="lead">${esc(intro)}</p>${isFinal&&exam?actions([['final-practice.html','Practise the five-question written final']]):''}<p>${context} <a href="final.html">Open the thermodynamics final guide</a>.</p><section id="setup"><label for="topic">Topic</label><select id="topic"><option value="all">All ${isFinal?'thermodynamics':'materials'} topics</option>${bank.lessons.map((l,i)=>`<option value="${i}">${esc(l.title)}</option>`).join('')}</select><p>Choose all topics for a balanced set of ${count}, or one topic for all ${single} of its questions. ${exam?'Unanswered questions count as incorrect. The timer starts when you begin.':'Your attempt saves on this device.'}</p><button class="primary" id="start">Start ${exam?'test':'quiz'}</button><button id="resume" hidden>Resume saved attempt</button><p id="storage-note" role="status"></p></section><section id="session" hidden></section><section id="results" hidden tabindex="-1"></section><noscript><p>Interactive practice uses JavaScript. <a href="${isFinal?'final':'review'}.html">Read the worked examples</a>.</p></noscript>`,`<script defer src="${isFinal?'thermodynamics-bank':'bank'}.js"></script><script defer src="practice.js"></script>`));
}
