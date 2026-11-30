(() => {
 'use strict';
 const key='tesselate-physics-ck3-quiz-v1';
 const cards=[...document.querySelectorAll('.question')];
 const groups=[...document.querySelectorAll('.hint-group')];
 const topic=document.getElementById('topic'),progress=document.getElementById('progress'),jump=document.getElementById('jump'),status=document.getElementById('save-status');
 let state={done:{},notes:{}};
 const validObject=x=>x&&typeof x==='object'&&!Array.isArray(x);
 function unavailable(){status.textContent='Browser storage is unavailable. Your notes and checkmarks work for this visit.';}
 try{const s=JSON.parse(localStorage.getItem(key)||'null');if(validObject(s))state={done:validObject(s.done)?s.done:{},notes:validObject(s.notes)?s.notes:{}};}catch{unavailable();}
 function save(){try{localStorage.setItem(key,JSON.stringify(state));}catch{unavailable();}}
 function filter(){let count=0,done=0;cards.forEach(c=>{const yes=state.done[c.dataset.key]===true;if(yes)done++;c.hidden=!((topic.value==='all'||c.dataset.topic===topic.value)&&(progress.value==='all'||(progress.value==='done')===yes));if(!c.hidden)count++;});document.getElementById('count').textContent=`${count} of ${cards.length} questions shown · ${done} marked can solve`;document.getElementById('empty').hidden=count!==0;groups.forEach(g=>{g.hidden=![...g.querySelectorAll('.question')].some(c=>!c.hidden);});document.querySelectorAll('[data-hint-link]').forEach(a=>{if(a.dataset.hintLink===topic.value)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});}
 cards.forEach(c=>{const id=c.dataset.key,box=c.querySelector('[data-done]'),note=c.querySelector('[data-note]');box.checked=state.done[id]===true;c.classList.toggle('done',box.checked);if(typeof state.notes[id]==='string')note.value=state.notes[id].slice(0,20000);box.addEventListener('change',()=>{state.done[id]=box.checked;c.classList.toggle('done',box.checked);save();filter();});note.addEventListener('input',()=>{state.notes[id]=note.value;save();});});
 [topic,progress].forEach(el=>el.addEventListener('change',filter));
 document.getElementById('clear-filters').addEventListener('click',()=>{topic.value=progress.value='all';filter();});
 document.getElementById('hide-solutions').addEventListener('click',()=>document.querySelectorAll('.solution').forEach(d=>{d.open=false;}));
 function goToHash(){const id=location.hash.slice(1);if(id==='formula-guide'){document.getElementById(id).open=true;document.getElementById(id).scrollIntoView();return;}const group=groups.find(g=>g.id===id);if(group){topic.value=group.dataset.hint;progress.value='all';filter();group.scrollIntoView({block:'start'});group.querySelector('h2').focus({preventScroll:true});return;}const card=cards.find(c=>c.id===id);if(!card)return;if(card.hidden){topic.value=card.dataset.topic;progress.value='all';filter();}jump.value=id;card.scrollIntoView({block:'start'});card.querySelector('.question-title').focus({preventScroll:true});}
 jump.addEventListener('change',()=>{if(!jump.value)return;if(location.hash==='#'+jump.value)goToHash();else location.hash=jump.value;});
 window.addEventListener('hashchange',goToHash);
 document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash)goToHash();});
 filter();goToHash();
})();
