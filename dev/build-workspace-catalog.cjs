/* Rebuild the public, read-only catalog after adding repository study pages or PDFs.
   Run: node dev/build-workspace-catalog.cjs. Browser uploads are separate. */
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const courses = [
 {id:'phys210',code:'PHYS 210',name:'Electricity and Magnetism',semester:'Fall 2026',description:'Electric-field lessons, a 21-page worked-solutions PDF, and the current D2L material index.',symbol:'E'},
 {id:'ecet250e',code:'ECET 250E',name:'Linear Circuits 1',semester:'Fall 2026',description:'Current, voltage, resistor networks, and nodal analysis. Notes, labs, Multisim references, and released solutions.',symbol:'Ω'},
 {id:'math252',code:'MATH 252',name:'Applied Differential Equations',semester:'Fall 2026',description:'21 beginner-friendly lessons, 27 worked examples, and 21 practice solutions. Includes the complete course source library.',symbol:'DE'},
 {id:'chem',code:'CHEM 150',name:'Engineering Chemistry',semester:'Winter 2026',description:'Matter, bonding, equilibrium, and the chemistry lab.',symbol:'Ch'},
 {id:'matrix',code:'MATH 251',name:'Matrix Algebra',semester:'Winter 2026',description:'Linear systems, matrices, and transformations.',symbol:'Mx'},
 {id:'c',code:'COMP',name:'C Programming',semester:'Winter 2026',description:'From the fundamentals to pointers and data structures.',symbol:'C'},
 {id:'stats',code:'STAT 254',name:'Statistics',semester:'Winter 2026',description:'Probability, distributions, and statistical inference.',symbol:'σ'},
 {id:'engr290',code:'ENGR 290',name:'Materials and Thermodynamics',semester:'Fall 2026',description:'Engineering materials and thermodynamics. The final covers the second half, with worked Assignments 3 and 4, property tables, cycle review and timed practice.',symbol:'En'},
 {id:'math250b',code:'MATH 250B',name:'Intermediate Calculus 2',semester:'Fall 2026',description:'Partial derivatives, optimization, multiple integrals, and vector calculus. Typeset lessons and practice using the supplied 2025 references.',symbol:'∇'},
 {id:'comp139e',code:'COMP 139E',name:'Data Structures & Applications',semester:'Fall 2026',description:'Five covered lecture decks with ten simple programs, 18 tutorials, nine lab guides, and an online C++ editor with member suggestions.',symbol:'C++'}
];
const fallLessons=require('./fall-lessons.cjs');
const physicsLessons=require('./physics-course.cjs').map(u=>({...u,slug:'learn-'+u.slug,summary:'Weeks '+u.weeks+' · '+u.chapter}));
const d2lMaterials=require('./d2l-materials.cjs');
const titles = {'lab7':'Lab 07 · Preparation and readings','homework-8':'Homework 8 · Clean worked solutions','assignments':'Assignments & solutions','problem-set-5':'Problem Set 5 · Capacitors and inductors walkthrough','homework-5':'Homework 5 · Electric potential walkthrough','assignment-1':'Assignment 1 · Step-by-step walkthrough','review':'Review sheet','quiz':'Practice quiz','exam':'Practice exams','cheatsheet':'Final exam cheat sheet','ref':'Quick reference','intro':'Getting started','fundamentals':'Fundamentals','functions':'Functions','arrays-pointers':'Arrays & pointers','char-pointers':'Characters & pointers','file-io':'File I/O','flow-control':'Flow control','Sets1-32_FormulaSheet':'Formula sheet · Sets 1–32','Sets22-30_FormulaSheet':'Formula sheet · Sets 22–30','Sets22-30_FormulaSheet_keywords':'Formula sheet with keywords · Sets 22–30','SampleTest3_SolutionKey':'Sample test 3 · Solution key'};
Object.assign(titles,{"homework-1": "Homework 1 · Clean worked solutions", "homework-2": "Homework 2 · Clean worked solutions", "homework-3": "Homework 3 · Clean worked solutions", "homework-4": "Homework 4 · Clean worked solutions", "homework-6": "Homework 6 · Clean worked solutions", "homework-7": "Homework 7 · Clean worked solutions", "homework-8": "Homework 8 · Clean worked solutions", "homework-9": "Homework 9 · Clean worked solutions", "homework-10": "Homework 10 · Clean worked solutions", "homework-11": "Homework 11 · Clean worked solutions", "homework-12": "Homework 12 · Clean worked solutions", "homework-13": "Homework 13 · Clean worked solutions", "homework-5-clean": "Homework 5 · Clean worked solutions", "homework": "Physics homework · All 13 sets", "assignment-1-solutions": "Assignment 1 · Clean worked solutions", "assignment-2-solutions": "Assignment 2 · Clean worked solutions"});
const url = p => p.split('/').map(encodeURIComponent).join('/');
const id = p => Buffer.from(p).toString('base64url');
const resources = [];
const compLessons=require('../comp139e/lessons.json');
const compSources=[...compLessons.flatMap(l=>l.sources),...Array.from({length:9},(_,i)=>`comp139e/workspace/labs/lab${String(i+1).padStart(2,'0')}/README.md`),'comp139e/workspace/README.md'];
const studyCourses={engr290:{data:require('../engr290/content.json'),sourceDir:'ENGR 290'},math250b:{data:require('./math250b-content.cjs'),sourceDir:'Math 250B'},comp139e:{data:{lessons:compLessons,sources:compSources},sourceDir:''}};
const math252Lessons=require('../math252/lessons-manifest.json');
const courseTitles={'fill-in-the-blanks':'Fill in the blanks · Rectangle worksheet',slides:'Covered lecture slides ? Start here',desk:'Online Code Desk - C++ compiler',setup:'Optional desktop setup',labs:'Lab guides · C++ and MATLAB'};
for (const [dir,courseId] of [['phys210','phys210'],['ecet250e','ecet250e'],['math252','math252'],['chem','chem'],['matrix','matrix'],['c','c'],['Statistics','stats'],['engr290','engr290'],['math250b','math250b'],['comp139e','comp139e']]) {
 for (const file of fs.readdirSync(path.join(root,dir)).filter(f=>f.endsWith('.html')).sort()) {
  const stem=path.basename(file,'.html'), rel=dir+'/'+file;
  const study=studyCourses[courseId],lesson=(courseId==='phys210'?physicsLessons.find(l=>l.slug===stem):null)||fallLessons[courseId]?.find(l=>l.slug===stem)||(courseId==='math252'?math252Lessons.find(l=>l.slug===stem):study?.data.lessons.find(l=>l.slug===stem));
  resources.push({id:'page-'+id(rel),courseId,title:stem==='assignments'?'Assignments & solutions':stem==='materials'?'D2L course materials · Fall 2026':fallLessons[courseId]?(lesson?lesson.title:titles[stem]||'Start here · Study guide'):courseId==='math252'?(stem==='identify-setup'?'Identify the setup · Multiple-choice quiz':lesson?lesson.title:stem==='lessons'?'Start here · Simplified lessons':'Original course materials'):lesson?lesson.title:courseTitles[stem]||titles[stem]||stem.replaceAll('_',' '),kind:(stem==='quiz'||stem==='identify-setup')?'Quiz':stem==='exam'?'Practice exam':stem.includes('Report')?'Lab report':'Study notes',url:url(rel),body:'',description:lesson?lesson.summary:'',referenceIds:fallLessons[courseId]?[]:courseId==='math252'?(lesson?lesson.sources.map(id=>'ref-math252-'+id):[]):study?(lesson?lesson.sources:study.data.sources).map(s=>'ref-'+id(study.sourceDir?study.sourceDir+'/'+s:s)):[],builtin:true});
 }
}
for(let i=resources.length-1;i>=0;i--)if(['comp139e/midterm-patterns.html','comp139e/cpp-cheat-sheet.html'].includes(resources[i].url))resources.splice(i,1);
const compFinal=resources.find(r=>r.url==='comp139e/final-practice.html');
if (compFinal) Object.assign(compFinal, {
  title:'COMP 139E practice final · Papers A, B and C',kind:'Practice exam',
  description:'Three 26-question mock finals covering MATLAB, C++ data structures, testing and UML. Includes worked solutions and drawing practice.',
  referenceIds:['5404908','5404915','5404917','5404920','5404925','5404926'].map(id=>'ref-d2l-comp139e-'+id)
});
const matlabQuiz=resources.find(r=>r.url==='comp139e/matlab-quiz.html');
if (matlabQuiz) Object.assign(matlabQuiz, {
  title:'MATLAB study quiz',kind:'Quiz',description:'74 untimed questions across eight topics. Check your answer, reveal a hint or follow a worked explanation.',referenceIds:[]
});
const compCode=resources.find(r=>r.url==='comp139e/code-templates.html');if(compCode)Object.assign(compCode,{title:'COMP midterm cheat sheet · Code, templates & rules',description:'75 complete examples, Labs 1–7 study solutions, 19 lab-style drills, a decision matrix, code outlines and 24 blank starters in one sheet.',referenceIds:[]});
const physicsPractice=resources.find(r=>r.url==='phys210/practice-tests.html');
if(physicsPractice)Object.assign(physicsPractice,{title:'Midterm 2 · Practice tests & separate bonus papers',description:'Eight choose-3-of-4 midterms, six separate bonus tests and supplementary papers using all 86 exact source questions, with worked solution keys.',kind:'Practice exam',referenceIds:[]});
const physicsCK3=resources.find(r=>r.url==='phys210/ck3.html');
if(physicsCK3)Object.assign(physicsCK3,{title:'CK 3 · Hints & question map',description:'December 1 CK 3: 25 homework/tutorial questions, 12 textbook follow-ups, model derivations and verified handout/15e numbering. Hints checked November 25.',kind:'Study notes',referenceIds:['ref-d2l-phys210-5448828','ref-d2l-phys210-5448823','ref-d2l-phys210-5448827']});
const physicsCK3Quiz=resources.find(r=>r.url==='phys210/ck3-quiz.html');
if(physicsCK3Quiz)Object.assign(physicsCK3Quiz,{title:'CK 3 · Practice quiz with revealable solutions',description:'39 PDF questions organized by the instructor’s five hints, with textbook diagrams, revealable solutions and Formula Package 2 v2 references.',kind:'Quiz',referenceIds:['ref-d2l-phys210-5448835']});
const physicsEMDrill = resources.find(resource => resource.url === 'phys210/em-derivation.html');
if (physicsEMDrill) Object.assign(physicsEMDrill, {
  title: 'CK 3 · e/m fill-in practice', kind: 'Quiz',
  description: 'Rebuild the electron charge-to-mass derivation in eight moves, with hints, answer checks and a fresh practice round.',
  referenceIds: ['ref-d2l-phys210-5448828']
});
const physicsMidterm2=resources.find(r=>r.url==='phys210/midterm-2.html');
if(physicsMidterm2)Object.assign(physicsMidterm2,{title:'Midterm 2 · Topic map & worked solutions',description:'October 30 midterm: 86 tutorial, homework and textbook solutions, signed-in manual links and a tilted-capacitor angle solver. D2L checked October 28.',kind:'Study notes'});
const thermoTopics = require('./engr290-thermodynamics.cjs');
const thermoSources = [...new Set(thermoTopics.flatMap(t=>t.sources).concat('5506268'))];
const thermoPages = {
 'final-practice':['Written final · Papers A, B and C','Practice exam',['5523740','5506286','5506268','5506269','5506259','5506261','5506264'],'Papers A and B each have five exam questions. Paper C pairs two Rankine cycles with diagrams, property tables and worked solutions.'],
 'final':['Thermodynamics final review','Study notes',[...thermoSources,'5506267','final-timetable'],'Equations, worked examples and readings for the second half.'],
 'exam':['Thermodynamics · Multiple-choice review','Practice exam',thermoSources,'Timed thermodynamics practice across six topics.'],
 'thermodynamics-quiz':['Thermodynamics topic quiz','Quiz',thermoSources,'Choose a topic and check answers as you go.'],
 'assignment-3-solutions':['Assignment 3 · First and second laws','Worked solutions',['5506268','5350196','5350197'],'Seven calculations, with the formula sheet and printable solutions.'],
 'assignment-4-solutions':['Assignment 4 · Vapour cycles','Worked solutions',['5506269','5350197'],'Three worked power and refrigeration cycles, with state-property lookups.'],
 'assignment-1-solutions':['Assignment 1 · Clean worked solutions','Worked solutions',['5465527','5465529'],'Six materials questions with full calculations and diagrams.'],
 'assignment-2-solutions':['Assignment 2 · Clean worked solutions','Worked solutions',['5494675','5494677'],'Fourteen materials questions with full calculations and diagrams.'],
 'midterm':['First-half materials midterm pack','Study notes',['5500595','5500596'],'Study guide, printable practice and answer keys.'],
 'midterm-quiz':['First-half materials midterm quiz','Quiz',['5500595','5500596'],'Non-calculator practice on first-half materials.'],
 'quiz':['First-half materials topic quiz','Quiz',['5465527'],'Opening materials practice with immediate feedback.'],
 'materials-exam':['First-half materials practice test','Practice exam',['5465527','5494675'],'Opening materials topics for midterm review.'],
 'review':['Materials and Thermodynamics · Course review','Study notes',[...thermoSources,'5465527','5494675'],'Start with the thermodynamics final or revisit the materials midterm.'],
 'assignments':['Assignments 1–4 and worked solutions','Study notes',['5465527','5494675','5506268','5506269'],'Handouts and solutions for both halves of the course.'],
 'materials':['ENGR 290 · Course materials','Study notes',[],'Fall 2026 D2L sources including the December final instructions and tables.']
};
for (const [slug,[title,kind,ids,description]] of Object.entries(thermoPages)) {
 const entry = resources.find(r=>r.url===`engr290/${slug}.html`);
 if(entry) Object.assign(entry,{title,kind,description,referenceIds:ids.map(id=>'ref-d2l-engr290-'+id)});
}
const engrReps=resources.find(r=>r.url==='engr290/assignment-practice.html');
if(engrReps)Object.assign(engrReps,{title:'Assignments 1 & 2 · Multiple-choice reps',kind:'Practice quiz',description:'42 questions covering all 20 assigned problems, with hints, worked solutions and missed-question retries.',referenceIds:['ref-d2l-engr290-5465527','ref-d2l-engr290-5494675']});
const compPractice=require('../comp139e/practice-exercises.json');
for(const exercise of compPractice){const entry=resources.find(r=>r.url===`comp139e/practice-${exercise.slug}.html`);if(entry)Object.assign(entry,{title:exercise.title+' · Fill in the blanks',kind:'Practice worksheet',description:exercise.topic,referenceIds:[]});}
const practiceHub=resources.find(r=>r.url==='comp139e/midterm-practice.html');if(practiceHub)Object.assign(practiceHub,{title:`Midterm fill-in-the-blank practice · ${compPractice.length} exercises`,kind:'Practice worksheet',description:`${compPractice.reduce((n,e)=>n+e.answers.length,0)} blanks covering functions, references, pointers, arrays, classes, strings, files, exceptions, stacks and queues.`,referenceIds:[]});
const rectangleWorksheet=resources.find(r=>r.url==='comp139e/fill-in-the-blanks.html');
if(rectangleWorksheet)Object.assign(rectangleWorksheet,{kind:'Practice worksheet',description:'Rectangle exercise with 21 blanks, live answer feedback, explanatory hints, and browser-saved answers.',referenceIds:[]});
const lab5Pages={"phys210/lab8.html":{"title": "Experiment 8 · Kirchhoff’s Laws prep and report", "kind": "Lab report", "description": "Bench guide, two circuit diagrams, blank measurement tables, Cramer’s-rule examples, uncertainty checks and Word/PDF downloads.", "referenceIds": ["ref-d2l-phys210-5448840", "ref-d2l-phys210-5448826"]},"phys210/lab6.html":{"title": "Experiment 6 \u00b7 RC circuit lab and report", "kind": "Lab report", "description": "October 30 lab: clear wiring diagrams, measurement-only inputs, automatic RC calculations and private account saves."},"ecet250e/lab6.html":{"title":"Lab 6 · RC–RL transient bench","kind":"Study notes","description":"Eight guided RC/RL setups, square-wave scope measurements, resistance prechecks and CSV records. D2L checked October 26, 2026."},"phys210/lab4.html":{"title":"Experiment 4 · Capacitance lab and report","kind":"Lab report","description":"Account-saved measurements, automatic dielectric calculations, report preview, Word/PDF and instructor Excel graph exports."},"phys210/capacitance-prep.html":{"title":"Experiment 4 · Textbook Capacitor prep","kind":"Study notes","description":"Printable procedure, blank measurement tables, uncertainty equations and report checklist."},"ecet250e/virtual-lab.html":{"title":"3D Virtual Lab · Labs 1–6","kind":"Study notes","description":"Build breadboard circuits with your lab equipment. Practice voltage, resistance and series current measurements across 17 guided exercises."},"phys210/lab7.html": {"title": "Experiment 7 · Lab report builder", "kind": "Lab report", "description": "Step-by-step Nichrome measurements, graphs, account saves, and Excel and Word exports."},"ecet250e/lab5.html": {"title": "Lab 5 · Interactive bench guide", "kind": "Study notes", "description": "Step-by-step wiring, measurement inputs, and automatic account saves."}, "ecet250e/lab5-calculations.html": {"title": "Lab 5 · Calculations and report", "kind": "Lab report", "description": "Clear Thevenin calculations and a downloadable report template."}};
for (const resource of resources) if(lab5Pages[resource.url]) Object.assign(resource,lab5Pages[resource.url]);
const references=[];
const physicsTutorialFiles=require('../phys210/tutorial-manifest.json');
for(const m of physicsTutorialFiles)references.push({id:'ref-physics-tutorial-'+m.sha256.slice(0,16),courseId:'phys210',name:m.title,url:'phys210/'+m.url,size:m.bytes,stage:'unreviewed',notes:'Original tutorial handout · Collected October 14, 2026. '+m.topicUrl,builtin:true,createdAt:'2026-10-14T00:00:00.000Z'});
const physicsTutorialPage=resources.find(r=>r.url==='phys210/tutorials.html');
if(physicsTutorialPage)Object.assign(physicsTutorialPage,{title:'Tutorials 1–11 · Complete worked solutions',description:'105 tutorial questions plus 12 vector-review examples and exercises, with original diagrams, worked steps, and checks.',referenceIds:physicsTutorialFiles.map(m=>'ref-physics-tutorial-'+m.sha256.slice(0,16))});
const ecetFiles=require('../ecet250e/source-manifest.json');
for(const m of ecetFiles)references.push({id:'ref-ecet-import-'+m.id,courseId:'ecet250e',name:m.title,url:'ecet250e/'+m.url,size:m.bytes,stage:'unreviewed',notes:(m.original?'Original D2L file':'PDF reading copy')+' · '+m.group+' · Collected '+new Date((m.collected||'2026-10-14')+'T12:00:00Z').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'})+'.',builtin:true,createdAt:(m.collected||'2026-10-14')+'T00:00:00.000Z'});
references.push({id:'ref-ecet-original-questions-print',courseId:'ecet250e',name:'Original question screenshots - printable practice PDF',url:'ecet250e/ecet-original-questions-print.pdf',size:fs.statSync(path.join(root,'ecet250e/ecet-original-questions-print.pdf')).size,stage:'unreviewed',notes:'172 questions on 145 source screenshot pages, with writing space. Original printed annotations retained.',builtin:true,createdAt:'2026-10-16T00:00:00.000Z'});
const ecetFormula=resources.find(r=>r.url==='ecet250e/formula-sheet.html');
if(ecetFormula)Object.assign(ecetFormula,{title:'Midterm formula sheet · Chapters 1–4 & 6',description:'Chapters 1–4 and 6: formulas and method reminders in the original one-page midterm reference.'});
const ecetLatest=resources.find(r=>r.url==='ecet250e/formula-sheet-latest.html');
if(ecetLatest)Object.assign(ecetLatest,{title:'Cumulative formula sheet · Through Chapter 8',description:'One-page technique reference through Week 7: DC methods, capacitors, inductors, RC/RL transients, and second-order RLC responses.'});
const ecetQuiz=resources.find(r=>r.url==='ecet250e/quiz.html');
if(ecetQuiz)Object.assign(ecetQuiz,{title:'Multiple-choice midterm practice',description:'4 original Quiz 1 MCQs plus 30 similar questions for Chapters 1–4 and 6, with explanations and retry-missed rounds.'});
const ecetStudy=resources.find(r=>r.url==='ecet250e/report-study.html');
if(ecetStudy)Object.assign(ecetStudy,{title:'Worked problem library · Lectures, problem sets & Quiz 1',description:require('../ecet250e/study-data.json').length+' worked problems with diagrams, expandable steps, and an optional Lab report theme.',referenceIds:ecetFiles.map(m=>'ref-ecet-import-'+m.id)});
for(const [courseId,materials] of Object.entries(d2lMaterials)) for(const m of materials) references.push({id:'ref-d2l-'+courseId+'-'+m.id,courseId,name:m.title,url:m.url,size:0,stage:'unreviewed',notes:m.access+' · '+m.group+' · Indexed '+(m.checked||'2026-09-23')+'. Original remains at its source; this is not an offline copy.',builtin:true,createdAt:'2026-09-23T00:00:00.000Z'});
resources.push({id:'page-phys210-resistivity-report',courseId:'phys210',title:'Experiment 7 · Completed resistivity report (PDF)',kind:'Lab report',url:'phys210/resistivity-report.pdf',body:'',description:'Updated October 16, 2026. Part B excludes the #30 reading, with the exclusion disclosed and calculations updated.',referenceIds:[],builtin:true});
resources.push({id:'page-phys210-midterm1-test',courseId:'phys210',title:'Midterm 1 · Printable practice test (PDF)',kind:'Practice test',url:'phys210/midterm-1-practice-test.pdf',body:'',description:'75-minute mock test with diagrams, working space and optional bonus questions, based on the October 2 topic hints.',referenceIds:[],builtin:true});
resources.push({id:'page-phys210-midterm1-key',courseId:'phys210',title:'Midterm 1 · Practice test answer key (PDF)',kind:'Study notes',url:'phys210/midterm-1-practice-answer-key.pdf',body:'',description:'Separate worked solutions and marking guide. Open after attempting the mock test.',referenceIds:[],builtin:true});
resources.push({id:'page-phys210-worked-pdf',courseId:'phys210',title:'Tutorial 2 · Illustrated worked solutions (21-page PDF)',kind:'Study notes',url:'phys210/electric-field-worked-solutions.pdf',body:'',description:'Given, Find, variables, diagrams, and steps for all ten questions.',referenceIds:['ref-d2l-phys210-5448798'],builtin:true});

// Library navigation is not a conversion: originals remain available for study-page tracking.
for(const material of require('../math252/materials.json')) {
 const rel=material.localPath?'math252/'+material.localPath:null;
 references.push({id:'ref-math252-'+(material.driveId||id(material.url)),courseId:'math252',name:material.title,url:rel?url(rel):material.url,size:rel?fs.statSync(path.join(root,rel)).size:0,stage:'unreviewed',notes:'Collected from Gilles Cazelais’s course pages on 2026-09-22. Original: '+material.url,builtin:true,createdAt:'2026-09-22T00:00:00.000Z'});
}

function walk(dir,courseId){
 if(!fs.existsSync(path.join(root,dir)))return;
 for(const entry of fs.readdirSync(path.join(root,dir),{withFileTypes:true})){
  const rel=dir+'/'+entry.name;
  if(entry.isDirectory()) {if(!['build','dist','nbproject'].includes(entry.name))walk(rel,courseId);}
  else if(/\.pdf$/i.test(entry.name)||(courseId==='engr290'&&/\.(pptx|docx)$/i.test(entry.name))) references.push({id:'ref-'+id(rel),courseId,name:entry.name,url:url(rel),size:fs.statSync(path.join(root,rel)).size,stage:'unreviewed',notes:'Existing reference. Check whether this was used in a study page, then link it here.',builtin:true,createdAt:'2026-01-01T00:00:00.000Z'});
 }
}
for(const [dir,course] of [['chem/pdfs','chem'],['matrix/notes','matrix'],['Statistics','stats'],['c/other material','c'],['c/new topics','c'],['labs','c']])walk(dir,course);
walk('ENGR 290','engr290');
walk('Math 250B','math250b');
walk('comp139e/workspace/reference/course','comp139e');
for(const rel of compSources)references.push({id:'ref-'+id(rel),courseId:'comp139e',name:rel.endsWith('/README.md')?rel.replace('comp139e/workspace/','').replace('/README.md',' guide'):path.basename(rel),url:url(rel),size:fs.statSync(path.join(root,rel)).size,stage:'unreviewed',notes:'Imported from the existing COMP 139E course setup.',builtin:true,createdAt:'2026-09-21T00:00:00.000Z'});
const catalogPath = path.join(root,'assets/workspace/catalog.js');
const catalog = {courses,resources,references};
const onlyCourse = process.argv.find(arg=>arg.startsWith('--course='))?.slice(9);
if (onlyCourse) {
 if (!courses.some(c=>c.id===onlyCourse)) throw new Error('Unknown course '+onlyCourse);
 const context = {window:{}};
 require('node:vm').runInNewContext(fs.readFileSync(catalogPath,'utf8'),context);
 for (const key of Object.keys(catalog)) {
  const previous = context.window.TESSELATE_CATALOG[key];
  const matches = item=>(item.courseId||item.id)===onlyCourse;
  const current = catalog[key].filter(matches);
  const byId = new Map(current.map(item=>[item.id,item]));
  catalog[key] = previous.flatMap(item=>{
   if (!matches(item)) return [item];
   const replacement = byId.get(item.id);
   byId.delete(item.id);
   return replacement?[replacement]:[];
  }).concat([...byId.values()]);
 }
}
fs.writeFileSync(catalogPath,'/* Generated by dev/build-workspace-catalog.cjs. */\nwindow.TESSELATE_CATALOG = '+JSON.stringify(catalog,null,2)+';\n');
console.log(`Catalog: ${catalog.courses.length} courses, ${catalog.resources.length} study pages, ${catalog.references.length} references.`);
