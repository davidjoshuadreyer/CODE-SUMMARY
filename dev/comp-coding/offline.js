(() => {
  const entries=[...document.querySelectorAll('nav a')];
  const chapters=[...document.querySelectorAll('article')];
  const index=entries.map((a,i)=>[a.textContent,a.dataset.terms,chapters[i].textContent].join(' ').toLowerCase());
  const search=document.querySelector('#find');
  const markPage=()=>{
    let current=0;
    chapters.forEach((c,i)=>{ if(c.getBoundingClientRect().top<=innerHeight*.31) current=i; });
    entries.forEach((a,i)=>i===current?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
  };
  addEventListener('scroll',markPage,{passive:true});
  markPage();
  function filter() {
    const tokens=search.value.toLowerCase().trim().split(/\s+/);
    entries.forEach((a,i)=>{ a.hidden=!tokens.every(t=>index[i].includes(t)); });
    document.querySelector('#empty').hidden=entries.some(a=>!a.hidden);
    document.querySelectorAll('.group').forEach(g=>{
      g.hidden=!entries.some(a=>a.dataset.group===g.id && !a.hidden);
    });
  }
  search.addEventListener('input',filter);
  search.addEventListener('keydown',e=>{
    if(e.key==='Enter') entries.find(a=>!a.hidden)?.click();
    if(e.key==='Escape') { search.value=''; filter(); }
  });
  document.querySelector('#print').onclick=()=>window.print();
  const save=(filename,body)=>{
    const a=document.createElement('a');
    const url=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));
    a.href=url; a.download=filename;
    document.body.append(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
  };
  document.querySelector('#save').onclick=()=>{
    const doc=document.documentElement.cloneNode(true);
    doc.querySelectorAll('nav [hidden]').forEach(a=>a.hidden=false);
    doc.querySelector('#empty').hidden=true;
    doc.querySelectorAll('[data-copy]').forEach(b=>b.textContent='Copy');
    doc.querySelectorAll('[data-classes]').forEach(b=>b.textContent='Copy classes');
    save('COMP139E-Coding-Reference.html','<!doctype html>\n'+doc.outerHTML);
  };
  document.addEventListener('click',async e=>{
    const button=e.target.closest('.source button');
    if(!button) return;
    const pre=button.closest('.source').querySelector('pre');
    if(button.hasAttribute('data-save')) return save(pre.dataset.file,pre.textContent+'\n');
    const classes=button.hasAttribute('data-classes');
    const text=classes ? pre.textContent.slice(pre.textContent.indexOf('class '),pre.textContent.indexOf('int main(')).trim() : pre.textContent;
    try {
      await navigator.clipboard.writeText(text);
      button.textContent='Copied';
    } catch {
      if(classes) {
        button.textContent='Select classes manually';
        setTimeout(()=>{button.textContent='Copy classes';},2400);
        return;
      }
      const range=document.createRange();
      range.selectNodeContents(pre);
      const selection=window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent='Selected · copy manually';
    }
    setTimeout(()=>{button.textContent=classes?'Copy classes':'Copy';},2400);
  });
})();
