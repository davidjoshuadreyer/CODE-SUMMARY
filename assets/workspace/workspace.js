/* Local workspace with optional private Supabase restore points. */
(() => {
'use strict';
const $ = (s, root=document) => root.querySelector(s);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => crypto.randomUUID();
const labels = {unused:'Unused',working:'In progress',converted:'Converted',unreviewed:'Needs review'};
const catalog = window.TESSELATE_CATALOG;
let db, state, tab='learn', search='', courseFilter='', statusFilter='', toastTimer;
let cloudReady=false,cloudSaving=false,cloudTimer,cloudMessage='Saved on this device';
const cloud=window.TesselateCloud;
const dialog = $('#editor');
const copy = value => structuredClone(value);
const course = id => state.courses.find(c=>c.id===id);
const pages = id => state.resources.filter(r=>(!id || r.courseId===id)&&!(r.builtin&&['comp139e/midterm-patterns.html','comp139e/cpp-cheat-sheet.html'].includes(r.url)));
const refs = id => state.references.filter(r=>!id || r.courseId===id);
const outputs = id => state.resources.filter(r=>r.referenceIds.includes(id));
const status = r => outputs(r.id).length ? 'converted' : r.stage;
const activeCourses = () => state.courses.filter(c=>c.semester===state.currentSemester);
const activeRefs = () => state.references.filter(r=>activeCourses().some(c=>c.id===r.courseId));
const activePages = () => state.resources.filter(r=>activeCourses().some(c=>c.id===r.courseId));
const button = (action,label,id='',cls='') => `<button type="button" class="${cls}" data-action="${action}" data-id="${esc(id)}">${label}</button>`;
const badge = s => `<span class="badge ${s}">${labels[s]}</span>`;
function toast(message){$('#toast').textContent=message;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),5500);}
function safeURL(value){
 const text=String(value).trim();
 if(!text || /[\u0000-\u0020\\]/.test(text)) throw new Error('Use a web URL or a site path with spaces encoded as %20.');
 const resolved=new URL(text,location.href);
 if(!['http:','https:'].includes(resolved.protocol) && !(location.protocol==='file:' && resolved.protocol==='file:' && !/^[a-z]+:/i.test(text))) throw new Error('Use an http(s) URL or a relative site path.');
 return text;
}
function resourceLink(r,label='Open page ↗',cls='button small'){
 return r.body ? `<a class="${cls}" href="#note/${esc(r.id)}">${esc(label)}</a>` : `<a class="${cls}" href="${esc(safeURL(r.url))}" target="_blank" rel="noopener">${esc(label)}</a>`;
}
function openDB(){return new Promise((resolve,reject)=>{
 const req=indexedDB.open('tesselate-workspace',1);
 req.onupgradeneeded=()=>{req.result.createObjectStore('state');req.result.createObjectStore('files');};
 req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
});}
function read(store,key){return new Promise((resolve,reject)=>{const req=db.transaction(store).objectStore(store).get(key);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
async function commit(next,files=[],removed=[],options={}){
 next.semesters=[...new Set([...(state?.semesters||[]),state?.currentSemester,next.currentSemester,...next.courses.map(c=>c.semester)])].filter(Boolean);
 const expected=state?.revision||0;next.revision=expected+1;
 await new Promise((resolve,reject)=>{
  const tx=db.transaction(['state','files'],'readwrite');let conflict=false;
  const req=tx.objectStore('state').get('workspace');
  req.onsuccess=()=>{
   if((req.result?.revision||0)!==expected){conflict=true;tx.abort();return;}
   tx.objectStore('state').put(next,'workspace');
   if(options.recovery)tx.objectStore('state').put(options.recovery,'before-cloud-restore');
   for(const item of files)tx.objectStore('files').put(item.blob,item.id);
   for(const id of removed)tx.objectStore('files').delete(id);
  };
  tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error||new Error('Unable to save.'));
  tx.onabort=()=>reject(new Error(conflict?'This workspace changed in another tab. Reload before saving.':'Could not save. Browser storage may be full or unavailable. Export a backup before clearing anything.'));
 });state=next;if(options.sync!==false)scheduleCloudSave();
}
function storageStatus(message){cloudMessage=message;$('#cloud-status').textContent=message;$('#cloud-button').textContent='☁ '+message;}
function scheduleCloudSave(){
 if(!cloudReady||!cloud.user||state.cloudOwner!==cloud.user.id)return;
 clearTimeout(cloudTimer);storageStatus('Changes waiting to upload');
 cloudTimer=setTimeout(()=>saveOnline().catch(error=>storageStatus('Upload pending — retry online')),1500);
}
function localSnapshot(){return new Promise((resolve,reject)=>{
 const tx=db.transaction(['state','files']),s=tx.objectStore('state').get('workspace'),keys=tx.objectStore('files').getAllKeys(),values=tx.objectStore('files').getAll();
 tx.oncomplete=()=>resolve({state:s.result,files:new Map(keys.result.map((key,i)=>[key,values.result[i]]))});tx.onerror=()=>reject(tx.error);
});}
async function saveOnline(){
 if(cloudSaving)throw new Error('An upload is already running. Wait for it to finish.');
 if(!cloudReady||!cloud.user)throw new Error('Sign in before saving online.');
 if(state.cloudOwner&&state.cloudOwner!==cloud.user.id)throw new Error('This device holds another account’s workspace. Load your own online workspace or sign back in to that account.');
 clearTimeout(cloudTimer);cloudSaving=true;storageStatus('Uploading…');
 try{
  const snapshot=await localSnapshot(),result=await cloud.save(snapshot.state,snapshot.files);
  const current=state.revision===snapshot.state.revision,next=copy(state);
  next.cloudOwner=result.owner;next.cloudSavedAt=result.savedAt;next.cloudSavedRevision=current?state.revision+1:0;
  await commit(next,[],[],{sync:false});storageStatus(current?'Saved online':'Changes waiting to upload');
  if(!current)scheduleCloudSave();
 }catch(error){storageStatus('Upload pending — retry online');throw error;}finally{cloudSaving=false;}
}
async function cloudPanel(){
 const signed=cloudReady&&cloud.user,other=signed&&state.cloudOwner&&state.cloudOwner!==cloud.user.id;
 modal('Online storage',signed?'Signed in as '+cloud.user.email:'Keep your files and course collection available on another device.',
 `<p class="notice">${signed?'Files are private to your account. After your first online save, edits and uploads on this device save automatically. Use a restore point to load them on another device.':'Sign in with the same Google account you use for quizzes. Your local workspace stays available without signing in.'}</p><p id="online-message" class="hint">${esc(cloudMessage)}</p><div class="actions">${signed?button('cloud-save','Save this device online','','primary')+button('cloud-signout','Sign out','','small'):button('cloud-signin','Sign in with Google','','primary')}</div>${other?'<p class="notice">This device contains a different account’s workspace. Saving is disabled; load your own restore point below.</p>':''}<div class="section-heading"><h3>Online restore points</h3></div><div id="online-versions">${signed?'Loading…':'Sign in to see your saved workspaces.'}</div><p class="hint">Restore points retain earlier files, including materials later removed locally. Loading a restore point preserves one local recovery copy.</p>${button('cloud-undo','Recover workspace from before last online restore','','text-button')}`,'Done',async()=>{});
 if(other)$('[data-action=cloud-save]',dialog).disabled=true;
 if(signed){try{const versions=await cloud.list();if(!$('#online-versions'))return;$('#online-versions').innerHTML=versions.length?versions.map(v=>`<div class="mini-row"><span class="row-copy">${esc(new Date(v.created_at).toLocaleString())}</span>${button('cloud-load','Load',v.id,'small')}</div>`).join(''):'<p class="hint">No restore points yet. Save this device online to upload your existing originals and courses.</p>';}catch(error){if($('#online-versions'))$('#online-versions').innerHTML='<p class="form-error">Online storage could not be reached. If this is the first setup, run the workspace storage SQL in Supabase. '+esc(error.message)+'</p>';}}
}
async function loadOnline(id){
 if(cloudSaving)throw new Error('Wait for the current online save before loading a restore point.');
 modal('Load online restore point','This replaces the course list and tracking on this device with the selected version.','<p class="notice">A recovery copy of your current workspace will be kept on this device. The selected originals will be downloaded and verified before anything changes.</p>','Load workspace',async()=>{
  clearTimeout(cloudTimer);cloudSaving=true;
  try{
   const previous=await localSnapshot(),revision=state.revision,loaded=await cloud.load(id);
   const fileData=[];for(const f of loaded.files)fileData.push({id:f.id,data:await toDataURL(f.blob)});
   const validated=validateBackup({format:'tesselate-workspace',version:1,state:loaded.state,files:fileData});
   if(state.revision!==revision)throw new Error('Local changes were made during download. Load the restore point again.');
   const next=validated.state;next.cloudOwner=loaded.owner;next.cloudSavedAt=loaded.savedAt;next.cloudSavedRevision=state.revision+1;
   await commit(next,validated.files,[],{sync:false,recovery:previous});storageStatus('Saved online');location.hash='overview';toast('Online workspace loaded with its original files.');
  }finally{cloudSaving=false;}
 });
}
function heading(eyebrow,title,sub,actions=''){return `<div class="page-heading"><div><p class="eyebrow">${esc(eyebrow)}</p><h1>${esc(title)}</h1><p class="sub">${esc(sub)}</p></div><div class="actions">${actions}</div></div>`;}
function empty(title,description,action=''){return `<div class="empty"><h3>${esc(title)}</h3><p>${esc(description)}</p>${action}</div>`;}
function courseCard(c){
 const art=['phys210','ecet250e','math252','math250b','stats'].includes(c.id)?'waves':['engr290','chem','matrix'].includes(c.id)?'lattice':'';
 return `<a class="course-card" href="#course/${esc(c.id)}"><div class="course-top">${art?`<img class="course-artwork" src="assets/design/${art}.svg" alt="" loading="lazy">`:''}<span class="course-symbol" aria-hidden="true">${esc(c.symbol||c.code.slice(0,2))}</span><span class="badge">${esc(c.semester)}</span></div><p class="course-code">${esc(c.code)}</p><h3>${esc(c.name)}</h3><p class="sub">${esc(c.description||'Your notes, practice, and reference materials in one place.')}</p><div class="course-bottom"><span>${pages(c.id).length} study pages</span><span>${refs(c.id).length} references</span><span aria-hidden="true">↗</span></div></a>`;
}
function physicsCK3Feature(){return `<div class="panel guide"><p class="eyebrow">PHYS 210 · CHECK OF KNOWLEDGE 3</p><h2>CK 3 · Physics practice</h2><p>Practise all 39 PDF questions by instructor hint, with textbook-style diagrams and revealable worked solutions. Uses Formula Package 2 v2.</p><div class="actions"><a class="button primary" href="phys210/ck3-quiz.html">Open CK 3 quiz</a><a class="button" href="phys210/ck3.html">Hints and question map</a></div></div>`;}
function physicsLab8Feature(){
return `<section class="panel guide" aria-label="Physics Experiment 8"><p class="eyebrow">PHYS 210 · EXPERIMENT 8 · CIRCUIT 1</p><h2>Kirchhoff’s Laws · Results</h2><p>Your measurements, calculated uncertainties, currents and completed Circuit 1 report. Probe polarity assumption is noted in the files.</p><div class="actions"><a class="button primary" href="phys210/lab8.html">Open Circuit 1 results →</a><a class="button" href="phys210/lab8-downloads/PHYS210-Experiment8-Circuit1.xlsx" download>Completed Excel</a><a class="button" href="phys210/lab8-downloads/David-Dreyer-Kirchhoff-Circuit1.pdf">Read report</a></div></section>`;
}
function studyFeature(current){
 if(!current.length)return '';
 const featured=current.find(c=>window.TESSELATE_PATHS?.[c.id])||current[0];
 return `<section class="studio-feature" aria-labelledby="feature-title"><div class="studio-feature-copy"><p class="eyebrow">A FIELD GUIDE TO UNDERSTANDING</p><h2 id="feature-title">A little curiosity.<br>A clearer picture.</h2><p>Follow an idea, work through a problem, and make the connection. Your next discovery starts here.</p><div class="actions"><a class="button primary" href="#course/${esc(featured.id)}">Explore ${esc(featured.code)} →</a><a class="button" href="study.html">My daily plan</a></div><p class="feature-note">${esc(featured.name)} · ${esc(state.currentSemester)}</p></div><div class="studio-feature-art" aria-hidden="true"><img src="assets/design/waves.svg" alt=""><span>PATTERNS / CONNECTIONS / UNDERSTANDING</span></div></section>`;
}

function stats(){return `<div class="stats">${[['Active courses',activeCourses().length,'This semester'],['Study pages',activePages().length,'Ready to study'],['References to use',activeRefs().filter(r=>status(r)!=='converted').length,'Not yet linked to a page']].map(([label,value,note])=>`<div class="stat"><div class="stat-label">${label}<span aria-hidden="true">↗</span></div><div class="stat-value">${value}</div><div class="stat-note">${note}</div></div>`).join('')}</div>`;}
function overview(){
 const current=activeCourses(), previous=state.courses.filter(c=>c.semester!==state.currentSemester), queue=activeRefs().filter(r=>status(r)!=='converted').slice(-4).reverse();
 return heading(state.currentSemester,'Make something click.','Your courses, your curiosity, and a little room to think.',button('upload','↑ Upload references')+button('add-course','+ Add course','','primary'))+(current.some(c=>c.id==='phys210')?physicsCK3Feature()+physicsLab8Feature():'')+studyFeature(current)+stats()+
 `<div class="section-heading"><h2>Your learning paths <span class="count">${current.length} courses</span></h2><a href="#courses">View all courses →</a></div>`+
 (current.length?`<div class="course-grid">${current.map(courseCard).join('')}</div>`:`<div class="onboarding"><div class="onboarding-copy"><p class="eyebrow">ROOM FOR WHAT’S NEXT</p><h2>Your new semester starts here.</h2><p class="sub">Add your courses, bring in your lecture slides, and turn your references into a study collection that grows with you.</p><div class="actions">${button('add-course','+ Add your first course','','primary')}<a class="button" href="#archive">Browse past courses →</a></div></div><div class="illustration" aria-hidden="true"><b>↗</b><span></span><span></span><span></span></div></div>`)+
 `<div class="discovery-strip"><div><h2>Make room for a little wonder.</h2><p>Explore a fractal, follow a pattern, or take a breath between ideas.</p></div><a href="Tree.html">Explore the fractal tree ↗</a></div><div class="overview-bottom"><section><div class="section-heading"><h2>Up next in your library</h2><a href="#references">Open library →</a></div><div class="panel">${queue.length?queue.map(r=>`<div class="mini-row"><span class="mini-icon">${esc(r.name.split('.').pop().slice(0,4).toUpperCase())}</span><div class="row-copy"><strong>${esc(r.name)}</strong><small>${esc(course(r.courseId)?.code||'Unassigned')}</small></div>${button('edit-reference','Review',r.id,'small')}</div>`).join(''):`<div class="guide"><h3>No loose ends yet.</h3><p class="sub">Upload a reference to start your queue. You’ll always know what still needs a study page.</p>${button('upload','Upload your first reference →','','text-button')}</div>`}</div></section><section><div class="section-heading"><h2>From reference to ready</h2></div><div class="panel guide">${[['Bring it in','Upload lecture slides, readings, or problem sets.'],['Make it useful','Create notes or add a link to a quiz, summary, or study page.'],['Connect the dots','Link the source to the page you made. We’ll mark it converted.']].map(([a,b],i)=>`<div class="guide-step"><span class="step-number">${i+1}</span><div><strong>${a}</strong><p>${b}</p></div></div>`).join('')}</div></section></div>`+
 (previous.length?`<div class="section-heading"><h2>Pick up an old subject</h2><a href="#archive">Past semesters →</a></div><div class="course-grid">${previous.slice(0,3).map(courseCard).join('')}</div>`:'');
}
function courseList(archive){
 const list=state.courses.filter(c=>archive?c.semester!==state.currentSemester:c.semester===state.currentSemester);
 return heading(archive?'YOUR COLLECTION':state.currentSemester,archive?'Past semesters':'My courses',archive?'The semester ends. Your study collection stays.':'A home for every subject you’re studying.',button('add-course','+ Add course','','primary'))+
 `<div class="toolbar"><input class="search" id="course-search" aria-label="Search courses" placeholder="Search by course name or code…" value="${esc(search)}"></div><div id="course-results">${courseResults(list)}</div>`;
}
function courseResults(list){
 list=list.filter(c=>(c.name+' '+c.code+' '+c.semester).toLowerCase().includes(search.toLowerCase()));
 if(!list.length)return empty('No courses here yet.',search?'Try a different search.':'Add a course and choose its semester to get started.',button('add-course','+ Add course','','primary'));
 return [...new Set(list.map(c=>c.semester))].map(semester=>`<div class="section-heading"><h2>${esc(semester)} <span class="count">${list.filter(c=>c.semester===semester).length} courses</span></h2></div><div class="course-grid">${list.filter(c=>c.semester===semester).map(courseCard).join('')}</div>`).join('');
}
function resourceCard(r){return `<article class="resource-card"><span class="badge">${esc(r.kind)}</span><h3>${esc(r.title)}</h3><p>${esc(r.description||'Part of your '+(course(r.courseId)?.name||'study')+' collection.')}</p><p>${r.referenceIds.length?`${r.referenceIds.length} linked source${r.referenceIds.length===1?'':'s'}`:'No sources linked yet'}</p><div class="actions">${resourceLink(r)}${button('edit-page','Edit / link sources',r.id,'small')}</div></article>`;}
function learningOverview(id){
 const path=window.TESSELATE_PATHS?.[id];
 if(!path)return `<div class="resource-grid">${pages(id).map(resourceCard).join('')}</div>`;
 return `<div class="panel guide learning-intro"><p class="eyebrow">UNDERSTAND / PRACTISE / CONNECT</p><h2>Follow the idea.</h2><p>${esc(path.coverage)}</p><div class="actions"><a class="button primary" href="${esc(path.lessons[0].url)}">Start the first lesson →</a>${button('tab-practice','Open practice',id)}${button('tab-references','Browse references',id)}</div></div><ol class="course-learning-path">${path.lessons.map((l,i)=>`<li><span class="lesson-number">${String(i+1).padStart(2,'0')}</span><div><h3><a href="${esc(l.url)}">${esc(l.title)}</a></h3><p>${esc(l.summary)}</p></div><a class="button small" href="${esc(l.url)}" aria-label="${esc('Open '+l.title)}">Learn →</a></li>`).join('')}</ol>`;
}
function practiceOverview(id){
 const path=window.TESSELATE_PATHS?.[id];
 const items=path?.practice||pages(id).filter(p=>['Quiz','Practice exam'].includes(p.kind));
 return items.length?`<div class="resource-grid">${items.map(p=>`<article class="resource-card"><span class="badge">Practice</span><h3>${esc(p.title)}</h3><p>${esc(p.summary||p.description||'')}</p><a class="button primary" href="${esc(safeURL(p.url))}">Start practising →</a></article>`).join('')}</div>`:empty('No practice set yet.','Your lessons and references are available in the other tabs.','');
}
function assignmentOverview(id){
 const items=window.TESSELATE_ASSIGNMENTS?.[id]||[];
 const featured=id==='engr290'?null:items.find(e=>['f26-41','f26-4','f26-36'].includes(e.id));
 if(!items.length)return empty('No assignment list yet.','Your course references and study pages are available in the other tabs.','');
 return `<p class="hint">Handouts and solutions in one place. Dates are from the saved course schedule; check D2L for changes. No submission status is inferred.</p>${featured?`<div class="actions"><a class="button primary" href="${esc(featured.solution)}">Open ${esc(featured.title)} walkthrough</a></div>`:''}<div class="assignment-list">${items.map(e=>`<article id="assignment-${esc(e.id)}"><p class="assignment-date">${esc([e.dateLabel||("Scheduled due "+e.date),e.time].filter(Boolean).join(" · "))}</p><h3>${esc(e.title)}</h3><p class="assignment-status">${esc(e.status)}</p><div class="actions">${e.solution?`<a class="button primary" href="${esc(safeURL(e.solution))}">${esc(e.label)}</a>`:''}<a class="button" href="${esc(safeURL(e.source))}">Assignment source</a>${e.pdf?`<a class="button" href="${esc(safeURL(e.pdf))}">Printable key</a>`:''}</div></article>`).join('')}</div>`;
}
function courseView(id){
 const c=course(id);if(!c)return empty('Course not found','Choose a course from your workspace.','<a class="button" href="#courses">My courses</a>');
 const subtitle=window.TESSELATE_PATHS?.[id]?'Learn a topic, practise it, and use the references when you need more detail.':c.description;
 return `<a class="back" href="#${c.semester===state.currentSemester?'courses':'archive'}">← Back to courses</a><div class="editorial-heading">`+heading(c.semester+' / '+c.code,c.name,subtitle||'Build your study collection, one resource at a time.','')+'</div>'+
 (id==='engr290'?`<div class="panel guide"><p class="eyebrow">ENGR 290 · FINAL EXAM</p><h2>Thermodynamics</h2><p>Friday, December 18 · 1:30–4:30 p.m. · PISE 329B. Five written questions, 20% each.</p><div class="actions"><a class="button primary" href="engr290/final-practice.html">Practise the written final</a><a class="button" href="engr290/final-practice.html#c1">Paper C · Rankine cycles</a><a class="button" href="engr290/final.html">Open final review</a><a class="button" href="engr290/assignment-3-solutions.html">Assignment 3 · First and second laws</a><a class="button" href="engr290/assignment-4-solutions.html">Assignment 4 · Vapour cycles</a><a class="button" href="engr290/exam.html">Multiple-choice review</a></div></div>`:'')+
 (id==='comp139e'?`<div class="panel guide"><p class="eyebrow">COMP 139E · FINAL EXAM</p><h2>Three practice finals</h2><p>Programming questions count for 60%, including four short answers. Practise testing and UML with or without choices. The 40% coding section covers C++ inheritance, MATLAB drawing and a UML diagram.</p><div class="actions"><a class="button primary" href="comp139e/final-practice.html">Open practice final →</a><a class="button" href="comp139e/final-code/offline.html">Offline coding reference</a><a class="button" href="comp139e/final-practice.html#C-24">Class and vector question</a><a class="button" href="comp139e/final-code/index.html">Two-sided sheet &amp; written reference</a><a class="button" href="comp139e/final-matlab.html">MATLAB final review</a><a class="button" href="comp139e/matlab-quiz.html">MATLAB study quiz · 74 questions</a><a class="button" href="comp139e/midterm-practice.html">C++ worksheets →</a><a class="button" href="comp139e/midterm-practice.html#stacks-queues">Stacks &amp; queues</a><a class="button" href="comp139e/code-templates.html">Midterm cheat sheet · code, templates &amp; rules</a></div></div>`:'')+
 (id==='phys210'?physicsCK3Feature()+physicsLab8Feature()+`<div class="panel guide"><p class="eyebrow">OCTOBER 30 LAB · EXPERIMENT 6</p><h2>RC Circuit Lab</h2><p>Follow the wiring diagrams, enter your measurements, and build your report. Readings save to your account.</p><a class="button primary" href="phys210/lab6.html">Open RC Circuit Lab →</a></div><div class="panel guide"><p class="eyebrow">OCTOBER 30 MIDTERM · UPDATED OCTOBER 28</p><h2>Midterm 2 · Questions &amp; solutions</h2><p>D2L topic map, 86 worked questions, textbook solution references, and tilted-capacitor angle practice.</p><a class="button primary" href="phys210/midterm-2.html">Open Midterm 2 preparation →</a></div><div class="panel guide"><h2>Capacitance Lab</h2><p>Enter your textbook capacitor measurements, save to your account, and build your report.</p><a class="button primary" href="phys210/lab4.html">Open Capacitance Lab →</a></div>`:'')+
 (id==='ecet250e'?`<div class="panel guide"><p class="eyebrow">FRIDAY, NOVEMBER 6</p><h2>Quiz 2 formula sheet</h2><p>Chapters 7&ndash;9 &middot; Single-sided A4</p><a class="button primary" href="ecet250e/quiz-2-formula-sheet.pdf?v=simple-1106">Open Quiz 2 formula sheet (PDF)</a> <a class="button" href="ecet250e/quiz-2-question-map.html">Quiz 2 practice · original questions &amp; worked solutions</a></div><div class="panel guide"><h2>3D ECET Lab</h2><p>Build circuits and practise Labs 1–6 at your virtual bench.</p><a class="button primary" href="ecet250e/virtual-lab.html">Open 3D Virtual Lab →</a></div>`:'')+
 `<div class="tabs" role="group" aria-label="Course content">${button('tab-learn','Lessons',id,tab==='learn'?'active':'')}${button('tab-assignments','Assignments &amp; solutions',id,tab==='assignments'?'active':'')}${button('tab-practice','Practice',id,tab==='practice'?'active':'')}${button('tab-references',`References (${refs(id).length})`,id,tab==='references'?'active':'')}${button('tab-pages','My pages & tools',id,tab==='pages'?'active':'')}</div>`+
 (tab==='learn'?learningOverview(id):tab==='assignments'?assignmentOverview(id):tab==='practice'?practiceOverview(id):tab==='references'?library(id):`<div class="actions">${button('edit-course','Edit course',c.id)}${button('upload','↑ Upload references',c.id)}${button('add-page','+ Add study page',c.id,'primary')}</div>`+(pages(id).length?`<div class="resource-grid">${pages(id).map(resourceCard).join('')}</div>`:empty('Your study collection starts here.','Write a note or link an existing study page, quiz, or practice exam.',button('add-page','+ Add study page',id,'primary'))));
}
function courseOptions(selected='',unassigned=false){return (unassigned?'<option value="">Unassigned</option>':'')+state.courses.map(c=>`<option value="${esc(c.id)}" ${selected===c.id?'selected':''}>${esc(c.code+' · '+c.name+' ('+c.semester+')')}</option>`).join('');}
function library(id=''){
 return (!id?heading('SOURCE MATERIALS','Reference library','Keep the originals. Track what you turn into something useful.',button('upload','↑ Upload references','','primary')):'')+
 `<div class="toolbar"><input id="reference-search" class="search" aria-label="Search references" placeholder="Search files, notes, or courses…" value="${esc(search)}">${!id?`<select id="course-filter" aria-label="Filter by course"><option value="">All courses & semesters</option><option value="unassigned" ${courseFilter==='unassigned'?'selected':''}>Unassigned</option>${courseOptions(courseFilter)}</select>`:''}<select id="status-filter" aria-label="Filter by status"><option value="">All statuses</option>${Object.entries(labels).map(([k,v])=>`<option value="${k}" ${statusFilter===k?'selected':''}>${v}</option>`).join('')}</select></div>`+
 `<p class="hint">Converted means linked to a study page. Existing files start as “Needs review” until you check their use.</p><div id="reference-results">${referenceResults(id)}</div>`;
}
function referenceResults(id=''){
 const list=refs(id).filter(r=>(!courseFilter||id||(courseFilter==='unassigned'?!r.courseId:r.courseId===courseFilter))&&(!statusFilter||status(r)===statusFilter)&&[r.name,r.notes,course(r.courseId)?.code,course(r.courseId)?.name].join(' ').toLowerCase().includes(search.toLowerCase())).sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
 return list.length?`<p class="hint">${list.length} reference${list.length===1?'':'s'}</p><div class="panel">${list.map(r=>`<article class="library-row"><div><strong>${esc(r.name)}</strong><p>${esc(course(r.courseId)?.code||'Unassigned')} · ${r.builtin&&/^https?:/.test(r.url||'')?'External reference':formatSize(r.size)+' · '+(r.builtin?'Site file':'Uploaded on this device')}</p>${r.notes?`<p>${esc(r.notes)}</p>`:''}<div class="source-links">${outputs(r.id).map(p=>resourceLink(p,'↗ '+p.title,'')).join('')}</div></div><div>${badge(status(r))}</div><div class="actions">${r.url?`<a class="button small" href="${esc(safeURL(r.url))}" target="_blank" rel="noopener">Open ↗</a>`:button('download','Save file',r.id,'small')}${button('edit-reference','Manage',r.id,'small')}</div></article>`).join('')}</div>`:empty('No references to show.',search||statusFilter||courseFilter?'Try a different search or filter.':'Upload your first file, then link it to what you make.',button('upload','↑ Upload references',id,'primary'));
}
function formatSize(size){return size>=1048576?(size/1048576).toFixed(1)+' MB':Math.max(1,Math.round(size/1024))+' KB';}
function render(){
 const [view,id,requestedTab]=(location.hash.slice(1)||'overview').split('/');
 if(view==='course'&&['learn','assignments','practice','references','pages'].includes(requestedTab))tab=requestedTab;
 const nav=view==='course'?(course(id)?.semester===state.currentSemester?'courses':'archive'):view==='note'?'courses':view;
 document.querySelectorAll('[data-nav]').forEach(a=>{a.classList.toggle('active',a.dataset.nav===nav);if(a.dataset.nav===nav)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 $('#breadcrumb').textContent=({overview:'Overview',courses:'My courses',archive:'Past semesters',references:'Reference library',course:course(id)?.code,note:'Study notes'})[view]||'Overview';
 $('#inbox-count').textContent=state.references.filter(r=>status(r)!=='converted').length;
 const semesters=[...new Set([state.currentSemester,...(state.semesters||[]),...state.courses.map(c=>c.semester)])];
 $('#semester').innerHTML=semesters.map(s=>`<option ${s===state.currentSemester?'selected':''}>${esc(s)}</option>`).join('')+'<option value="__new__">+ New semester…</option>';
 let html;
 if(view==='courses'||view==='archive')html=courseList(view==='archive');
 else if(view==='references')html=library();
 else if(view==='course')html=courseView(id);
 else if(view==='note'){
  const r=state.resources.find(r=>r.id===id);
  html=r?`<a class="back" href="#course/${esc(r.courseId)}">← Back to course</a>`+heading(r.kind,r.title,r.description,button('edit-page','Edit note',r.id))+`<article class="note-body">${esc(r.body)}</article>`:empty('Page not found','Open a study page from a course.');
 } else html=overview();
 $('#main').innerHTML=html+`<div class="mobile-tools"><p class="hint">Local copies are kept in this browser. Use Online storage above to save to your account.</p>${button('backup','Export backup','','text-button')}${button('restore','Restore backup','','text-button')}${button('theme','Toggle appearance','','text-button')}<a class="text-button" href="games/">Games room</a><a class="text-button" href="town.html">Tesselate World ↗</a><a class="text-button" href="Tree.html">Fractal tree ↗</a></div>`;
}
function modal(title,description,fields,submit,onSave){
 $('#dialog-content').innerHTML=`<form><div class="dialog-heading"><h2 id="dialog-title">${esc(title)}</h2>${button('close','×','','close')}</div><p class="sub">${esc(description)}</p>${fields}<p class="form-error" role="alert"></p><div class="dialog-actions">${button('close','Cancel')}<button class="primary" type="submit">${esc(submit)}</button></div></form>`;
 $('.close',dialog).setAttribute('aria-label','Close dialog');
 $('form',dialog).onsubmit=async e=>{
  e.preventDefault();const form=e.currentTarget, submitButton=$('[type=submit]',form);submitButton.disabled=true;$('.form-error',form).textContent='';
  try{await onSave(new FormData(form),form);dialog.close();render();}catch(err){$('.form-error',form).textContent=err.message;}finally{submitButton.disabled=false;}
 };
 if(!dialog.open)dialog.showModal();
}
function required(data,name){const value=String(data.get(name)||'').trim();if(!value)throw new Error('Please fill in all required fields.');return value;}
function courseEditor(id){
 const c=course(id)||{code:'',name:'',semester:state.currentSemester,description:''};
 modal(id?'Edit course':'Add a course','Give this subject its own home. You can change these details anytime.',`<div class="field-row"><label>Course code<input name="code" maxlength="40" required placeholder="e.g. PHYS 200" value="${esc(c.code)}"></label><label>Semester<input name="semester" maxlength="60" required list="semesters" value="${esc(c.semester)}"><datalist id="semesters">${[...new Set(state.courses.map(c=>c.semester))].map(s=>`<option value="${esc(s)}">`).join('')}</datalist></label></div><label>Course name<input name="name" maxlength="120" required placeholder="e.g. Engineering Physics" value="${esc(c.name)}"></label><label>Description <span class="hint">(optional)</span><textarea name="description" maxlength="500" placeholder="What you’re learning this semester">${esc(c.description)}</textarea></label>`,id?'Save course':'Create course',async data=>{
  const next=copy(state), item={...c,id:id||uid(),code:required(data,'code'),name:required(data,'name'),semester:required(data,'semester'),description:String(data.get('description')).trim()};
  if(next.courses.some(other=>other.id!==item.id&&other.code.toLowerCase()===item.code.toLowerCase()&&other.semester.toLowerCase()===item.semester.toLowerCase()))throw new Error('That course code already exists in this semester.');
  if(id)next.courses[next.courses.findIndex(c=>c.id===id)]=item;else next.courses.push(item);
  await commit(next);location.hash='course/'+item.id;toast(id?'Course updated.':'Course created. Add your first reference or study page.');
 });
}
function semesterEditor(){
 modal('Start a semester','Your existing courses stay available under Past semesters.','<label>Semester name<input name="semester" required maxlength="60" placeholder="e.g. Fall 2026"></label>','Start semester',async data=>{const next=copy(state);next.currentSemester=required(data,'semester');await commit(next);location.hash='overview';toast('Your new semester is ready.');});
}
function uploadEditor(id=''){
 modal('Bring your references in','Upload lecture slides, readings, notes, or problem sets.',`<label>Course<select name="courseId">${courseOptions(id,true)}</select></label><label class="upload-zone">Drop files here or choose files<input name="files" id="upload-files" type="file" multiple required></label><p class="hint">Any file type · Up to 50 MB per file, 100 MB per batch. Originals save on this device. Connect Online storage to also save them privately to your account.</p><label>Notes <span class="hint">(optional, applied to this batch)</span><textarea name="notes" maxlength="2000" placeholder="e.g. Week 1 — turn into a summary and practice questions"></textarea></label>`,'Upload references',async(data,form)=>{
  const files=[...$('#upload-files',form).files];if(!files.length)throw new Error('Choose at least one file.');
  if(files.some(f=>f.size>50*1024*1024)||files.reduce((sum,f)=>sum+f.size,0)>100*1024*1024)throw new Error('Choose files up to 50 MB each and 100 MB in total.');
  const next=copy(state), newFiles=[];let skipped=0;
  for(const file of files){
   if(next.references.some(r=>!r.builtin&&r.courseId===data.get('courseId')&&r.name===file.name&&r.size===file.size&&r.lastModified===file.lastModified)){skipped++;continue;}
   const id=uid();next.references.push({id,courseId:String(data.get('courseId')),name:file.name,size:file.size,lastModified:file.lastModified,stage:'unused',notes:String(data.get('notes')).trim(),createdAt:new Date().toISOString(),builtin:false});newFiles.push({id,blob:file});
  }
  await commit(next,newFiles);search='';courseFilter='';statusFilter='';tab='references';if(!location.hash.startsWith('#course/'))location.hash='references';toast(`${newFiles.length} reference${newFiles.length===1?'':'s'} saved.${skipped?' '+skipped+' duplicate(s) skipped.':''}`);
 });
 const zone=$('.upload-zone',dialog),input=$('#upload-files');
 zone.addEventListener('dragover',e=>{e.preventDefault();zone.classList.add('dragging');});zone.addEventListener('dragleave',()=>zone.classList.remove('dragging'));
 zone.addEventListener('drop',e=>{e.preventDefault();zone.classList.remove('dragging');if(e.dataTransfer.files.length)input.files=e.dataTransfer.files;});
}
function referenceChecks(courseId,selected){
 const list=state.references.filter(r=>r.courseId===courseId||!r.courseId||selected.includes(r.id));
 return list.length?`<div class="checklist">${list.map(r=>`<label><input type="checkbox" name="referenceIds" value="${esc(r.id)}" ${selected.includes(r.id)?'checked':''}>${esc(r.name)}</label>`).join('')}</div>`:'<p class="hint">No source materials yet. You can upload references and link them later.</p>';
}
function pageEditor(id='',courseId='',referenceId=''){
 if(!state.courses.length){toast('Add a course before creating a study page.');courseEditor();return;}
 const r=state.resources.find(r=>r.id===id)||{title:'',kind:'Study notes',description:'',url:'',body:'',referenceIds:referenceId?[referenceId]:[],courseId:courseId||activeCourses()[0]?.id||state.courses[0].id};
 modal(id?'Edit study page':'Add a study page','Write notes here or link a page you’ve made. Linking sources marks them converted.',`<label>Course<select name="courseId" id="page-course">${courseOptions(r.courseId)}</select></label><label>Title<input name="title" required maxlength="180" value="${esc(r.title)}" placeholder="e.g. Week 1 — key concepts"></label><div class="field-row"><label>Type<select name="kind">${['Study notes','Summary','Quiz','Practice exam','Formula sheet','Lab report','Other'].map(k=>`<option ${r.kind===k?'selected':''}>${k}</option>`).join('')}</select></label><label>Content format<select name="format" id="page-format"><option value="link" ${!r.body?'selected':''}>Link to a page</option><option value="note" ${r.body?'selected':''}>Write a note</option></select></label></div><label id="url-field">Page URL or site path<input name="url" placeholder="https://… or chem/review.html" value="${esc(r.url)}"></label><label id="body-field">Your notes<textarea name="body" rows="9" placeholder="Write or paste your study notes. Plain text is supported.">${esc(r.body)}</textarea></label><label>Description <span class="hint">(optional)</span><input name="description" maxlength="500" value="${esc(r.description)}"></label><div class="field-label">Reference materials used</div><p class="hint">Select the originals you used to make this page.</p><div id="source-checks">${referenceChecks(r.courseId,r.referenceIds)}</div>${id&&!r.builtin?button('delete-page','Delete study page',id,'text-button danger'):''}`,id?'Save study page':'Add study page',async data=>{
  const next=copy(state),format=data.get('format'), item={...r,id:id||uid(),title:required(data,'title'),courseId:required(data,'courseId'),kind:String(data.get('kind')),description:String(data.get('description')).trim(),url:format==='link'?safeURL(required(data,'url')):'',body:format==='note'?required(data,'body'):'',referenceIds:data.getAll('referenceIds')};
  if(id)next.resources[next.resources.findIndex(r=>r.id===id)]=item;else next.resources.push(item);
  await commit(next);tab='pages';location.hash='course/'+item.courseId;toast('Study page saved. Linked references are marked converted.');
 });
 const setFormat=()=>{const isNote=$('#page-format').value==='note';$('#url-field').hidden=isNote;$('#body-field').hidden=!isNote;$('[name=url]',dialog).required=!isNote;$('[name=body]',dialog).required=isNote;};
 $('#page-format').onchange=setFormat;setFormat();
 $('#page-course').onchange=()=>{$('#source-checks').innerHTML=referenceChecks($('#page-course').value,[]);};
}
function referenceEditor(id){
 const r=state.references.find(r=>r.id===id);if(!r)return;
 modal('Manage reference',r.name,`<label>Course<select name="courseId">${courseOptions(r.courseId,true)}</select></label><label>Progress when no pages are linked<select name="stage">${['unused','working','unreviewed'].map(s=>`<option value="${s}" ${r.stage===s?'selected':''}>${labels[s]}</option>`).join('')}</select></label><label>Notes<textarea name="notes" maxlength="2000" placeholder="What should you make from this material?">${esc(r.notes)}</textarea></label><div class="field-label">Study pages made from this reference</div><p class="hint">Check each page that uses this source. At least one link marks it converted; removing every link restores the progress above.</p><div class="checklist">${state.resources.filter(p=>p.courseId===r.courseId||p.referenceIds.includes(id)||!r.courseId).map(p=>`<label><input type="checkbox" name="pageIds" value="${esc(p.id)}" ${p.referenceIds.includes(id)?'checked':''}>${esc(p.title)}</label>`).join('')||'<p class="hint">No study pages in this course yet.</p>'}</div><div class="actions" style="margin-top:15px">${button('page-from-reference','+ Create study page',id,'small')}${!r.builtin?button('delete-reference','Delete reference',id,'text-button danger'):''}</div>`,'Save reference',async data=>{
  const next=copy(state),item=next.references.find(r=>r.id===id);item.courseId=String(data.get('courseId'));item.stage=String(data.get('stage'));item.notes=String(data.get('notes')).trim();
  const selected=data.getAll('pageIds');for(const page of next.resources){page.referenceIds=page.referenceIds.filter(ref=>ref!==id);if(selected.includes(page.id))page.referenceIds.push(id);}
  await commit(next);toast('Reference updated.');
 });
}
function confirmDelete(type,id){
 const item=(type==='page'?state.resources:state.references).find(r=>r.id===id);if(!item||item.builtin)return;
 modal('Delete '+(type==='page'?'study page':'reference'),`“${item.title||item.name}” will be removed from this browser.`,type==='page'?'<p class="notice">Source files stay in your library. Any source with no remaining study pages returns to its previous progress.</p>':'<p class="notice">The uploaded original and its links will be removed. Your study pages stay available.</p>','Delete',async()=>{
  const next=copy(state);if(type==='page')next.resources=next.resources.filter(r=>r.id!==id);else{next.references=next.references.filter(r=>r.id!==id);for(const page of next.resources)page.referenceIds=page.referenceIds.filter(r=>r!==id);}
  await commit(next,[],type==='reference'?[id]:[]);toast('Removed from this workspace.');
 });
}
function downloadBlob(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);}
async function downloadReference(id){const r=state.references.find(r=>r.id===id);const blob=await read('files',id);if(!blob)throw new Error('This file is missing from browser storage. Restore a backup containing the original.');downloadBlob(blob,r.name);}
function toDataURL(blob){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(reader.error);reader.readAsDataURL(blob);});}
async function backup(){
 toast('Preparing backup, including uploaded originals…');
 const snapshot=await new Promise((resolve,reject)=>{const tx=db.transaction(['state','files']),s=tx.objectStore('state').get('workspace'),keys=tx.objectStore('files').getAllKeys(),values=tx.objectStore('files').getAll();tx.oncomplete=()=>resolve({state:s.result,files:new Map(keys.result.map((key,i)=>[key,values.result[i]]))});tx.onerror=()=>reject(tx.error);});
 const files=[];for(const ref of snapshot.state.references.filter(r=>!r.url)){const blob=snapshot.files.get(ref.id);if(!blob)throw new Error('A reference file is missing. Backup was not exported.');files.push({id:ref.id,data:await toDataURL(blob)});}
 downloadBlob(new Blob([JSON.stringify({format:'tesselate-workspace',version:1,exportedAt:new Date().toISOString(),state:snapshot.state,files})],{type:'application/json'}),'tesselate-backup-'+new Date().toISOString().slice(0,10)+'.json');toast('Backup exported with your courses, tracking, and uploaded files.');
}
function validateBackup(data){
 const fail=()=>{throw new Error('This is not a valid Tesselate backup. No data has been changed.');};
 if(data?.format!=='tesselate-workspace'||data.version!==1||!data.state||!Array.isArray(data.files))fail();
 const s=data.state;
 if(typeof s.currentSemester!=='string'||!s.currentSemester.trim())fail();
 for(const key of ['courses','resources','references'])if(!Array.isArray(s[key])||new Set(s[key].map(x=>x?.id)).size!==s[key].length)fail();
 const strings=(x,keys)=>keys.every(k=>typeof x?.[k]==='string');
 for(const c of s.courses)if(!strings(c,['id','code','name','semester'])||!c.id||!c.code.trim()||!c.name.trim()||!c.semester.trim())fail();
 const courseIds=new Set(s.courses.map(c=>c.id)),refIds=new Set(s.references.map(r=>r.id));
 for(const r of s.references){if(!strings(r,['id','courseId','name','stage','notes','createdAt'])||!r.id||!['unused','working','unreviewed'].includes(r.stage)||!Number.isFinite(r.size)||r.size<0||(r.courseId&&!courseIds.has(r.courseId)))fail();if(r.url)safeURL(r.url);}
 for(const p of s.resources){if(!strings(p,['id','courseId','title','kind','url','body','description'])||!p.id||!courseIds.has(p.courseId)||!Array.isArray(p.referenceIds)||p.referenceIds.some(id=>!refIds.has(id)))fail();if(!p.body)safeURL(p.url);}
 if(new Set(data.files.map(f=>f.id)).size!==data.files.length)fail();
 const files=data.files.map(f=>{
  if(!refIds.has(f.id)||typeof f.data!=='string'||!/^data:[^,]*;base64,[A-Za-z0-9+/=]*$/.test(f.data))fail();
  const [header,base64]=f.data.split(','),bytes=Uint8Array.from(atob(base64),c=>c.charCodeAt(0));
  const reference=s.references.find(r=>r.id===f.id);if(reference.url||bytes.length!==reference.size)fail();
  return {id:f.id,blob:new Blob([bytes],{type:header.slice(5).split(';')[0]})};
 });
 if(s.references.some(r=>!r.url&&!files.some(f=>f.id===r.id)))fail();
 return {state:s,files};
}
async function restore(file){
 if(!file)return;
 let parsed;try{parsed=JSON.parse(await file.text());}catch{throw new Error('Could not read this JSON backup. No data has been changed.');}
 const imported=validateBackup(parsed);
 modal('Restore workspace backup',`${imported.state.courses.length} courses, ${imported.state.resources.length} study pages, and ${imported.state.references.length} references.`,`<p class="notice">This merges the backup into this browser. Matching entries are updated from the backup; other entries are kept. Uploaded originals are included. The active semester becomes ${esc(imported.state.currentSemester)}.</p>`,'Restore backup',async()=>{
  const next=copy(state);for(const key of ['courses','resources','references']){const map=new Map(next[key].map(item=>[item.id,item]));for(const item of imported.state[key])map.set(item.id,item);next[key]=[...map.values()];}
  next.currentSemester=imported.state.currentSemester;await commit(next,imported.files);location.hash='overview';toast('Backup restored.');
 });
}
document.addEventListener('click',async event=>{
 const el=event.target.closest('[data-action]');if(!el||!state)return;const {action,id}=el.dataset;
 try{
  if(action==='close')dialog.close();
  else if(action==='cloud')await cloudPanel();
  else if(action==='cloud-signin'){if(!cloudReady)throw new Error('Sign-in is unavailable. Check your connection and reload.');await cloud.signIn();}
  else if(action==='cloud-signout'){if(cloudSaving)throw new Error('Wait for the current upload before signing out.');clearTimeout(cloudTimer);await cloud.signOut();storageStatus('Saved on this device');await cloudPanel();}
  else if(action==='cloud-save'){el.disabled=true;try{await saveOnline();await cloudPanel();}finally{el.disabled=false;}}
  else if(action==='cloud-load')await loadOnline(id);
  else if(action==='cloud-undo'){
   const recovery=await read('state','before-cloud-restore');if(!recovery)throw new Error('No local recovery copy is available yet.');
   modal('Recover previous local workspace','Restore the local copy kept before your last online restore.','<p class="notice">Automatic online saving will pause. Save online explicitly when you are ready to upload this recovered version.</p>','Recover workspace',async()=>{
    if(cloudSaving)throw new Error('Wait for the current upload.');clearTimeout(cloudTimer);
    const next=copy(recovery.state);delete next.cloudOwner;delete next.cloudSavedAt;delete next.cloudSavedRevision;
    await commit(next,[...recovery.files].map(([id,blob])=>({id,blob})),[],{sync:false});storageStatus('Saved on this device');location.hash='overview';
   });
  }
  else if(action==='add-course')courseEditor();
  else if(action==='edit-course')courseEditor(id);
  else if(action==='upload')uploadEditor(id);
  else if(action==='add-page')pageEditor('',id);
  else if(action==='edit-page')pageEditor(id);
  else if(action==='edit-reference')referenceEditor(id);
  else if(action==='page-from-reference'){
   const data=new FormData($('form',dialog)),next=copy(state),item=next.references.find(r=>r.id===id);
   item.courseId=String(data.get('courseId'));item.notes=String(data.get('notes')).trim();item.stage=String(data.get('stage'));
   const selected=data.getAll('pageIds');for(const p of next.resources){p.referenceIds=p.referenceIds.filter(ref=>ref!==id);if(selected.includes(p.id))p.referenceIds.push(id);}
   await commit(next);dialog.close();pageEditor('',item.courseId,id);
  }
  else if(action==='delete-page')confirmDelete('page',id);
  else if(action==='delete-reference')confirmDelete('reference',id);
  else if(action==='download')await downloadReference(id);
  else if(['tab-learn','tab-assignments','tab-practice','tab-pages','tab-references'].includes(action)){tab=action.slice(4);history.replaceState(null,'','#course/'+id+'/'+tab);search='';courseFilter='';statusFilter='';render();}
  else if(action==='theme'){const dark=document.body.classList.toggle('dark');try{localStorage.setItem('chem-theme',dark?'dark':'light');}catch{}$('#theme-label').textContent=dark?'Light appearance':'Dark appearance';}
  else if(action==='backup'){el.disabled=true;try{await backup();}finally{el.disabled=false;}}
  else if(action==='restore')$('#restore-file').click();
 }catch(error){if(dialog.open&&$('.form-error',dialog))$('.form-error',dialog).textContent=error.message;else toast(error.message);}
});
document.addEventListener('input',event=>{
 if(event.target.id==='reference-search'){search=event.target.value;$('#reference-results').innerHTML=referenceResults(location.hash.startsWith('#course/')?location.hash.slice(8).split('/')[0]:'');}
 if(event.target.id==='course-search'){search=event.target.value;$('#course-results').innerHTML=courseResults(state.courses.filter(c=>location.hash==='#archive'?c.semester!==state.currentSemester:c.semester===state.currentSemester));}
});
document.addEventListener('change',async event=>{
 try{
  if(event.target.id==='semester'){if(event.target.value==='__new__'){render();semesterEditor();}else{const next=copy(state);next.currentSemester=event.target.value;await commit(next);render();}}
  if(event.target.id==='course-filter'||event.target.id==='status-filter'){courseFilter=$('#course-filter')?.value||'';statusFilter=$('#status-filter').value;$('#reference-results').innerHTML=referenceResults(location.hash.startsWith('#course/')?location.hash.slice(8).split('/')[0]:'');}
  if(event.target.id==='restore-file'){const file=event.target.files[0];event.target.value='';await restore(file);}
 }catch(error){toast(error.message);}
});
window.addEventListener('hashchange',()=>{if(!state)return;search='';courseFilter='';statusFilter='';tab='learn';render();window.scrollTo(0,0);});
async function init(){
 try{
  try{document.body.classList.toggle('dark',localStorage.getItem('chem-theme')==='dark');}catch{}
  $('#theme-label').textContent=document.body.classList.contains('dark')?'Light appearance':'Dark appearance';
  db=await openDB();state=await read('state','workspace');
  if(!state){const year=new Date().getFullYear(),month=new Date().getMonth(),season=month<4?'Winter':month<8?'Summer':'Fall';await commit({version:1,currentSemester:season+' '+year,courses:copy(catalog.courses),resources:copy(catalog.resources),references:copy(catalog.references)});}
  else {const next=copy(state);let changed=false;for(const key of ['courses','resources','references'])for(const item of catalog[key])if(!next[key].some(x=>x.id===item.id)){next[key].push(copy(item));changed=true;}if(changed)await commit(next);}
  render();
  if(cloud)cloud.init(()=>{
   clearTimeout(cloudTimer);
   if(cloud.user&&state.cloudOwner===cloud.user.id){storageStatus(state.cloudSavedRevision===state.revision?'Saved online':'Changes waiting to upload');if(state.cloudSavedRevision!==state.revision)scheduleCloudSave();}
   else storageStatus('Saved on this device');
  }).then(()=>{cloudReady=true;if(cloud.user&&state.cloudOwner===cloud.user.id){storageStatus(state.cloudSavedRevision===state.revision?'Saved online':'Changes waiting to upload');if(state.cloudSavedRevision!==state.revision)scheduleCloudSave();}}).catch(()=>storageStatus('Local only — sign-in unavailable'));
 }catch(error){$('#main').innerHTML=empty('Your workspace couldn’t open.',error.message+' Enable browser storage and reload. Existing study pages are still available.')+`<div class="course-grid">${catalog.courses.map(c=>`<a class="course-card" href="${esc(catalog.resources.find(r=>r.courseId===c.id).url)}"><h3>${esc(c.name)}</h3><span>Open existing study pages ↗</span></a>`).join('')}</div>`;}
}
init();
window.addEventListener('online',()=>{if(state)scheduleCloudSave();});
})();
