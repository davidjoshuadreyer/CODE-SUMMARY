(() => {
  const pages = [
    {
      file:'points.cpp', title:'Two classes and a vector of objects',
      goal:'Start here when the supplied main() calls the same class with two or three arguments.',
      output:'0    →    10    →    3    →    7',
      tip:'Read the test calls first. Point2D origin needs a no-argument constructor. Point3D(6, 8) needs z to default to 0. Pass x and y to the base once. Both length() methods read stored fields and take no arguments. A vector of Point3D values uses points[i].length().',
      source:'Lecture 1-5 · constructors, overriding and vectors  /  Practice C · Q24'
    },
    {
      file:'scores.cpp', title:'A vector stored inside a class',
      goal:'Use this version if one object collects many values and a subclass changes the result.',
      output:'13    →    15',
      tip:'The base already owns the vector and provides add(). The derived class stores just the bonus. Calling total() without ScoreList:: inside the override would call itself repeatedly. If asked for an average, check for zero elements before dividing.',
      source:'Lectures 1-3 and 1-5 · fields, base calls and vectors'
    },
    {
      file:'shapes.cpp', title:'Inheritance and a vector of pointers',
      goal:'Use one loop to call different implementations of the same virtual function.',
      output:'blue 12    →    red 7.5    →    total 19.5',
      tip:'Substitute Ticket and cost() for Shape and area(). Match const on both overrides. Use & for the addresses of live objects. The vector does not own them.',
      source:'1-5 Object-Oriented Programming · 12–23, 29–33  /  Lab 7 · Shape'
    },
    {
      file:'operations.cpp', title:'Vector operations and bounds',
      goal:'Trace the contents after each edit. Use at() when you need a checked index.',
      output:'first 15  ·  last 8  ·  size 2  ·  room for all true  ·  within limit true  ·  total 23  ·  invalid index',
      tip:'When the element is an object, use it->cost(). When it is a pointer, use (*it)->cost(). Insert and remove before getting fresh iterators.',
      source:'Lab 7 · STL vector tasks  /  1-5 Object-Oriented Programming · 29–33'
    },
    {
      file:'cosines.m', title:'Recreate a family of curves',
      goal:'The curves start at different heights but share the same zeros. Scale the height of one cosine.',
      notes:[['Read the graph','At x = 0, cos(x) equals 1, so the eight starting heights are the multipliers. At π they all change sign. At π/2 and 3π/2 all eight pass through zero.'],
        ['Change amplitude or frequency','Use a*cos(x) for a taller or reflected curve. Use cos(a*x) to change the number of cycles. One period of cos(k*x) is 2π/|k| for nonzero k.'],
        ['Matrix version','Eight heights in a column times 201 samples in a row produces an 8 × 201 matrix. plot pairs x with each row because their lengths match.']],
      source:'Chapter 5 · Plotting, slides 8–13  /  week9_10.m · scaled cosine demo'
    },
    {
      file:'curves.m', title:'Overlay, subdivide and label a plot',
      goal:'Draw two lines in the upper axes and a bar series in the lower axes of the same figure.',
      notes:[['Locate each panel','subplot(rows,columns,position) counts across a row first. Use subplot(1,2,1) and subplot(1,2,2) for side-by-side plots.'],
        ['Check the sketch','The blue curve completes four cycles while the red one completes one. The bottom shows three visible bars. Without hold on the second line replaces the first.'],
        ['Style strings',"'b-o' gives solid blue with circles. 'r--s' gives dashed red with squares. 'k*' draws black stars without connecting lines."]],
      source:'Chapter 5 · Plotting, slides 8–21  /  MATLAB Summary · 22–28'
    },
    {
      file:'outlines.m', title:'Rotate and translate a polygon',
      goal:'Write each point as one column. The rightmost matrix acts first.',
      notes:[['Check one point','The tip (4, 1) rotates to (−1, 4). Then adding 8 to x puts the tip at (7, 4). Reverse the order and the endpoint changes.'],
        ['Change the transformation','For translation only, set Q = T*P. To scale about the origin use S = diag([sx sy 1]). A scaled, rotated and translated copy is Q = T*R*S*P.'],
        ['Rotate about another point','Translate the chosen centre to the origin, rotate and translate it back. For clockwise rotation use a negative angle.']],
      source:'Classroom demo · buildRocketGiven.m  /  Chapter 5 · axis limits and equal units'
    },
    {
      file:'shapes.m', title:'Build a drawing from coordinates',
      goal:'Use separate plots for disconnected shapes. Repeat the first vertex to close a path.',
      notes:[['Read off the vertices','The walls span x = 0 to 6 and y = 0 to 4. The roof peak is (3, 7). The circle spans x = 2 to 4 and y = 1 to 3.'],
        ['Adapt the picture','For an ellipse use cx + rx*cos(t) and cy + ry*sin(t). For a top semicircle stop t at π. To shift an outline by (u,v), use plot(X+u,Y+v).'],
        ['Check before finishing','Each x vector must have as many entries as its y vector. Use axis equal so that a circle looks round. Set limits after drawing.']],
      source:'week9_10.m · lines 102–114  /  Chapter 5 · Plotting, slides 15–21'
    },
    {
      title:'UML relationships and multiplicities', goal:'Name the entities, list what each stores and does, then test each relationship in both directions.',
      source:'Week 13 · COMP139_UML, slides 18–28 and 31–32  /  1-5 · slide 12'
    },
    {
      file:'association.cpp', title:'A two-way association in C++',
      goal:'Implement the two links on page 9. This example focuses on membership and omits the name and ticker fields.',
      output:'east 2    →    west 1    →    solar 2    →    wind 1',
      tip:'One call updates both sides. find prevents duplicates. The owners must remove links before destroying a linked object that others will still use. Replace Exchange and Company with Playlist and Song.',
      source:'Week 13 · COMP139_UML, slides 24–25  /  Many-to-many association'
    }
  ];
  const escapeHtml = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  function highlight(code, matlab) {
    const tokens = matlab ? /(%.*$|'[^'\n]*'|\b(?:hold|for|end|plot|figure|axis|grid|subplot|bar|legend|cos|sin|linspace|xlabel|ylabel|title)\b)/gm
      : /(\/\/.*$|".*?"|'[^'\n]*'|\b(?:class|public|const|void|int|double|using|namespace|virtual|override|for|if|auto|return|catch|try|friend|vector|default|size_t|boolalpha)\b)/gm;
    return code.split(tokens).map((s,i) => i%2 ? '<span class="'+(/^(%|\/\/)/.test(s)?'comment':/^["']/.test(s)?'literal':'kw')+'">'+escapeHtml(s)+'</span>' : escapeHtml(s)).join('');
  }
  async function render(page,idx) {
    const n=idx+1;
    const matlab=page.file?.endsWith('.m');
    const type = !page.file?'UML':matlab?'MATLAB':'C++';
    const section=document.createElement('section');
    section.className='leaf reference '+(matlab?'matlab':'');
    section.id='ref'+n;
    document.getElementById('pages').insertAdjacentHTML('beforeend',`<a href="#ref${n}">${n} &nbsp; ${page.title}</a>`);
    document.getElementById('examples').append(section);
    let body=document.getElementById('uml').innerHTML;
    if (page.file) {
      const res=await fetch(page.file+'?v=final-c1');
      if (!res.ok) throw Error(page.file);
      const code = (await res.text()).trimEnd();
      const listing=`<pre class="listing"><code>${highlight(code,matlab)}</code></pre>`;
      const controls=`<div class="tools"><a href="${page.file}" download>Download ${page.file}</a><button>Copy code</button></div>`;
      if (matlab) {
        const name=page.file.slice(0,-2);
        const graph = name==='cosines'?window.cosinePlot(5):window.codeFigure(name);
        const notes=page.notes.map(([title,p])=>`<div><h3>${title}</h3><p>${p}</p></div>`).join('');
        body=controls + listing + `<div class="readout ${name}"><figure>${graph}</figure><div>${notes}</div></div>`;
      } else {
        body=controls + listing + `<div class="check-output"><b>Output</b> &nbsp; ${page.output}</div><p class="tip">${escapeHtml(page.tip)}</p>`;
      }
    }
    section.innerHTML=`<div class="head"><span>COMP 139E &nbsp; / &nbsp; ${type} &nbsp; / &nbsp; ${page.file || 'Class diagrams'}</span><span>Written &nbsp; · &nbsp; ${n} of ${pages.length}</span></div>
      <h2>${page.title}</h2><p class="deck">${page.goal}</p>${body}
      <div class="foot"><span>${page.source}</span><span>${String(n).padStart(2,'0')}</span></div>`;
    const copy=section.querySelector('button');
    if (copy) copy.onclick=async()=>{
      const code=section.querySelector('.listing code');
      try { await navigator.clipboard.writeText(code.textContent); copy.textContent='Copied'; }
      catch { const range=document.createRange(); range.selectNodeContents(code); const selection=getSelection(); selection.removeAllRanges(); selection.addRange(range); copy.textContent='Selected · copy manually'; }
      setTimeout(()=>{copy.textContent='Copy code';},2400);
    };
  }
  Promise.all(pages.map(render)).then(()=>{
    document.documentElement.dataset.ready='true';
    if (/^#ref[1-8]$/.test(location.hash)) document.querySelector(location.hash)?.scrollIntoView();
  }).catch(()=>{
    document.querySelector('#pack p').textContent='Could not load an example. Use the written reference PDF or ZIP at the top of the page.';
  });
})();
