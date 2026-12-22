// Run node dev/comp-coding/build.cjs with Playwright and Chrome.
// All examples, diagrams and styles are inlined at build time so file:// works.
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname,'../..');
const dir = path.join(root,'comp139e/final-code');
const load = name=>fs.readFileSync(path.join(__dirname,name),'utf8').trimEnd();
global.window={};
require('../../comp139e/final-cosines.js');
require('../../comp139e/final-plots.js');
require('../../comp139e/final-code/figures.js');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const fmt=s=>esc(s).replace(/`([^`]+)`/g,'<code>$1</code>');
const sources=[];
function paint(text,matlab) {
  const tokens = matlab ? /(%.*$|'[^'\n]*'|\b(?:hold|for|end|plot|figure|axis|grid|subplot|bar|legend|cos|sin|linspace|xlabel|ylabel|title|on|off|equal)\b)/gm
    : /(\/\/.*$|".*?"|'[^'\n]*'|#include|\b(?:class|protected|private|public|const|void|int|double|using|namespace|virtual|override|for|if|auto|return|vector|default|size_t|bool)\b)/gm;
  return text.split(tokens).map((s,i)=>i%2?`<span class="${/^(%|\/\/)/.test(s)?'comment':/^["']/.test(s)?'str':'keyword'}">${esc(s)}</span>`:esc(s)).join('');
}
function code(file,title) {
  sources.push(file);
  return `<div class="source"><div class="toolbar"><b>${esc(title)}</b><span>
    <button type="button" data-save aria-label="Save ${file}">↓ ${file}</button>
    ${file.endsWith('.cpp')?'<button type="button" data-classes>Copy classes</button> ':''}<button type="button" data-copy aria-label="Copy ${file}">Copy</button></span></div>
    <pre data-file="${file}"><code>${paint(load(file),file.endsWith('.m'))}</code></pre></div>`;
}
const note=(title,s)=>`<div class="note"><b>${esc(title)}</b><p>${fmt(s)}</p></div>`;
const grid=(...parts)=>`<div class="notes n${parts.length}">${parts.join('')}</div>`;
const changes=(title,rows)=>`<h3>${esc(title)}</h3><dl>${rows.map(([a,b])=>`<div><dt>${fmt(a)}</dt><dd>${fmt(b)}</dd></div>`).join('')}</dl>`;
const check=(s,title='Quick check')=>`<div class="check"><b>${esc(title)}</b> ${fmt(s)}</div>`;
const sample=(title,s,lang='matlab')=>`<div class="example"><h3>${esc(title)}</h3><pre><code>${paint(s,lang==='matlab')}</code></pre></div>`;
const graph=(svg,caption)=>`<figure>${svg}<figcaption>${fmt(caption)}</figcaption></figure>`;
const pages=[];
function page(id,subject,title,short,question,body,source,words='') {
  const number=String(pages.length+1).padStart(2,'0');
  const n=pages.length+1;
  const category=subject==='C++'?'cpp':subject==='MATLAB'?'matlab':'uml';
  const content=`<article id="${id}" class="${category}" aria-labelledby="heading-${id}">
    <header><span>COMP 139E &nbsp; / &nbsp; ${subject}</span><span>${n<=3?'Start here':'Variation'} &nbsp; · &nbsp; ${number} / 08</span></header>
    <section><h2 id="heading-${id}">${esc(title)}</h2>
      <p class="prompt">${fmt(question)}</p>${body}
    </section>
    <footer><span>${esc(source)}</span><a href="#top">Back to index ↑</a><b>${number}</b></footer>
  </article>`;
  pages.push({id,number,subject,short,content,words,category});
}

page('cosines','MATLAB','Recreate the curves in one loop',
  'One curve or a family',
  'Draw eight curves from 0 to 2π in steps of π/100. They all cross zero together. Match the starting heights, axes and grid in the figure.',
  `<div class="pair graph-row">
    ${graph(window.cosinePlot(5),'All eight curves cross at π/2 and 3π/2.')}
    <div>${note('Check the starting heights','A peak or trough at x = 0 suggests cosine. Since `cos(0) = 1`, each starting height gives the multiplier. At π the sign flips.')}</div></div>
    ${code('one_curve.m','Start with one curve')}
    ${code('curve_family.m','Add the heights and a loop')}
    ${changes('If the picture changes',[
      ['Starts at zero','Try `a*sin(x)`. A positive a starts upward.'],
      ['Three cycles in 0 to 2π','Use `cos(3*x)`. Triple the height with `3*cos(x)`.'],
      ['Shift up 2, right π/2','Use `a*cos(x-pi/2)+2`.'],
      ['No loop allowed',"Use `Y = heights(:)*cos(x);` then `plot(x,Y)`. Each of the 8 rows has 201 samples."]
    ])}
    ${check('Put `hold on` before the loop so the curves stay visible. Set limits last.')}`,
  'Chapter 5 · slides 8-13 and 19-21  /  week9_10.m  /  Practice C · Q25','frequency amplitude overlay sine cosine draw sketch wave graph');
page('coordinates','C++','Complete the classes for main()',
  'Inheritance and a vector',
  'Derive Coordinate3D from Coordinate2D. Store the 3D points in a vector and print their distances from the origin. Keep the supplied calls unchanged.',
  `<details class="bonus"><summary>Simplest case · One class and a vector, without inheritance</summary>
      <p>Use this only if they ask for one class. Read the stored coordinates, put objects into a vector and call the method once per element. Output is 0 then 5.</p>
      ${code('basic.cpp','Smallest working version')}
    </details>
    ${code('coordinates.cpp','Two classes and one loop')}
    ${check('0, 5, 3 on separate lines. The last radius is √(4 + 4 + 1) = 3. Square with `x*x`. In C++, `^` means XOR.','Output')}
    ${changes('Look at the calls in the question',[
      ['`Coordinate2D origin;`','Default both inputs to zero. If given main(), fill only its missing parts.'],
      ['`Coordinate3D a(3,4);`','Default z to zero. Pass a and b to the base. Add only z in the child.'],
      ['`v[i].getRadius()`','Use the stored fields. Match the name, return type and `const`. For a force, rename both methods `magnitude()`.']
    ])}`,
  'Midterm class pattern  /  Lecture 1-5 · slides 12-23 and 29-33  /  Practice C · Q24','constructor class inherited override point force method radius values objects push_back');

function box(name,fields,methods) {
  return `<div class="classbox"><b>${esc(name)}</b><pre>${esc(fields)}</pre><pre>${esc(methods)}</pre></div>`;
}
page('diagram','UML','Turn the wording into a class diagram',
  'Class boxes and links',
  'A customer may hold any number of accounts. Each account has one customer. Show the identifiers, getters and two-way link. The bank keeps both records independently.',
  `<h3>Start with two boxes and read the line in both directions</h3>
    <div class="diagram">
      ${box('Customer','- id: int {unique}\n- name: string','+ getId(): int const')}
      <div class="linkline"><b>holds</b><div><span>1</span><span>0..*</span></div></div>
      ${box('Account','- number: int {unique}\n- balance: double','+ getNumber(): int const')}
    </div>
    ${grid(note('Accounts per customer','Write `0..*` beside Account. The customer stores a vector of pointers.'),
      note('Customers per account','Write `1` beside Customer. The account stores one pointer to its customer.'))}
    ${sample('C++ links · Forward-declare both classes and include <vector>',`// Inside Customer
std::vector<Account*> accounts;
// Inside Account
Customer* owner;`,'cpp')}
    <p>Reassignment changes both customer lists and the owner pointer. Keep the objects alive.</p>
    ${changes('If the relationship changes',[
      ['One or more','Write `1..*`. For an optional single link write `0..1`. Read the far end for one object here.'],
      ['Many to many','A song may appear in many playlists. If both sides are optional, put `0..*` at both ends and a pointer vector in each class.'],
      ['Exclusive part','An order line dies with its order. Draw a filled diamond at Order. A hollow diamond indicates shared aggregation.']
    ])}
    <h3>If the wording says “is a”</h3>
    <div class="diagram inherits">
      ${box('Coordinate3D','- z: double','+ getRadius(): double const')}
      <svg viewBox="0 0 120 32" role="img" aria-label="Solid line with a hollow triangle pointing to Coordinate2D">
        <path d="M0 16H98 M98 3L119 16L98 29Z" stroke="currentColor" fill="none" stroke-width="2"/></svg>
      ${box('Coordinate2D','# x: double\n# y: double','+ getRadius(): double const')}
    </div>
    ${check('The hollow triangle points to the parent. List inherited fields only once. `+` public, `-` private, `#` protected. Constructors have no return type.','Notation')}`,
  'Week 13 · UML slides 18-28 and 31-32  /  Practice A, B and C · Q26','association composition multiplicity generalization class diagram inheritance diamond bank');


page('drawing','MATLAB','Draw an outline and a circular window',
  'Vertices, circles and arcs',
  'Draw a house with walls 6 units wide and 4 high, a roof peak at (3, 7) and a window of radius 1 centred at (3, 2). Use three colours.',
  `<div class="pair">
      ${code('triangle.m','Start with three corners')}
      ${note('Trace the vertices in order','Read x and y in pairs. Visit (0, 0), (4, 0), (2, 3), then return to (0, 0). The first and last points must match to close the outline.')}
    </div>
    <div class="pair drawing">
      ${code('house.m','Draw each piece separately')}
      ${graph(window.codeFigure('shapes'),'The window reaches x = 2 and 4, y = 1 and 3.')}
    </div>
    ${changes('Change the shape',[
      ['Centre (h, k), radius r','Use `plot(h+r*cos(t), k+r*sin(t))`. Keep `axis equal` so both axes use the same scale.'],
      ['Ellipse, radii 2 and 1','Use `plot(3+2*cos(t), 2+sin(t))`. Only the horizontal size changes.'],
      ['Upper semicircle','Set `t = linspace(0,pi,101);` before plotting the circle. For the lower half use π to 2π.'],
      ['Another wall 8 units right','Before `hold off` add `plot(x+8,y)`. Widen the x limits to include 14.']
    ])}
    ${check('A diagonal across the picture usually means two separate paths were joined. Start another plot while hold is on.')}`,
  'Week 9-10 · plotting demo  /  Chapter 5 · slides 15-21  /  Practice A · Q25 variation','polygon shape circle arc ellipse triangle house window radius axis equal');
page('transform','MATLAB','Move or rotate the whole drawing',
  'Translate, rotate or scale',
  'Store each vertex as a column [x; y; 1]. Draw the original house and a second copy 5 units right and 1 up. Mark the new roof peak.',
  `<div class="pair drawing">
      ${code('move_house.m','Translate with one matrix')}
      <div>${graph(window.compPlot('houses'),'Peak (2, 4) moves to (7, 5). Each new x is 5 larger.')}
      ${note('If no matrix is required','The same shift is `plot(x+5,y+1)` for row vectors x and y. Use `hold on` first to keep the original.')}</div>
    </div>
    ${sample('If the question adds a 90° rotation about the origin',`a = pi/2;
R = [cos(a) -sin(a) 0;
     sin(a)  cos(a) 0;
     0       0      1];
Q = T*R*P;       % Replace Q = T*P before plotting`)}
    ${changes('Read matrix products from right to left',[
      ['Rotate, then shift','`T*R*P` sends the peak (2, 4) to (-4, 2), then to (1, 3). For clockwise rotation set `a = -pi/2`.'],
      ['Shift, then rotate','`R*T*P` sends (2, 4) to (7, 5), then to (-5, 7). The order changes the answer.'],
      ['Double the width first','Set `S = diag([2 1 1]);` then `Q = T*S*P;`. The last diagonal entry must stay 1.']
    ])}
    ${check('For a changed picture, replace the old limits with `axis tight` followed by `axis equal`. The original limits could hide the new vertices.')}`,
  'Classroom example · buildRocketGiven.m  /  Practice A · Q25','transformation translation rotation scale rocket matrix homogeneous coordinates');
page('panels','MATLAB','Sketch or rebuild the two panels',
  'Subplots and bar heights',
  'Plot two curves above a bar chart in one figure. Use five samples, join them with straight lines and square the first series for the bars.',
  `<div class="pair">
      ${code('panels.m','Two rows and one column')}
      ${graph(window.compPlot('waves'),'Sketch in radians. Two bars appear flat.')}
    </div>
    <h3>Work out the samples before drawing</h3>
    <table><thead><tr><th>x</th><th>0</th><th>π/2</th><th>π</th><th>3π/2</th><th>2π</th></tr></thead>
    <tbody><tr><th>2 cos(x)</th><td>2</td><td>0</td><td>-2</td><td>0</td><td>2</td></tr>
    <tr><th>sin(x)</th><td>0</td><td>1</td><td>0</td><td>-1</td><td>0</td></tr>
    <tr><th>y.^2</th><td>4</td><td>0</td><td>4</td><td>0</td><td>4</td></tr></tbody></table>
    ${changes('Likely changes to the instructions',[
      ['Place panels side by side','Use `subplot(1,2,1)` and `subplot(1,2,2)`. Count across first.'],
      ['Draw smooth curves','Above, use `u = 0:pi/100:2*pi;` and plot `2*cos(u)` and `sin(u)` against u. Keep the five x values below.'],
      ['Label the top panel',"Before the second subplot, add `xlabel('x')`, `ylabel('y')` and `legend('2cos(x)','sin(x)')`."],
      ['Change the appearance',"`'b-o'` is solid blue with circles. `'r--s'` is dashed red with squares. `'k*'` draws black stars alone."]
    ])}
    ${check('Without `hold on` the red line replaces the blue line. `.^2` squares each entry. `y^2` fails for this row vector.')}`,
  'Chapter 5 · slides 8-21  /  MATLAB Summary · slides 22-28  /  Practice B · Q25','bar plot subplot axes label legend markers sketch square grid');
page('member','C++','Put a vector inside the class',
  'Store values and average',
  'A grade book stores marks, adds each new mark and returns the total and mean. A derived book adds one bonus to the total. An empty book has mean zero.',
  `${code('grades.cpp','Start with GradeBook. Add BonusBook only for the bonus.')}
    ${check('`13 6.5 15`. Divide 13 by 2 for the mean. Add the bonus once for the adjusted total.','Output')}
    ${changes('Match the request',[
      ['“Each object stores…”','Put `vector<int> marks;` inside the class. For a list of books use `vector<GradeBook> books;` in main.'],
      ['“How many passed?”','Inside GradeBook use `int n = 0;`, then `for (int m : marks) if (m >= 50) ++n;` and `return n;`.'],
      ['“Remove the last mark”','Use `if (!marks.empty()) marks.pop_back();` in a public method.']
    ])}`,
  'Lecture 1-3 · fields and methods  /  Lecture 1-5 · inheritance and vectors','mean average grades member inside sum bonus remove pass threshold');
page('mixed','C++','Call the right method for each object',
  'Mixed types and pointers',
  'Put one regular and one student ticket in a single vector. The student pays half price. Print each cost and their sum using the same method call.',
  `${code('tickets.cpp','Store addresses and call a virtual method')}
    ${check('12, 10, 22 on separate lines. Keep both objects alive. Never delete these local objects.','Output')}
    ${changes('If the question changes',[
      ['“Why did I get 20?”','A `vector<Ticket>` copies only the base part of the student. Store pointers and keep `cost()` virtual.'],
      ['“Use an iterator”','For `auto it = tickets.begin()`, continue while `it != tickets.end()` and use `++it`. Call `(*it)->cost()` for pointers or `it->cost()` for values.'],
      ['“Use shapes instead”','Make `area()` the virtual method. Override it in each child. Store addresses in `vector<Shape*>` and use `s->area()`. A pure virtual method ends with `= 0;`.']
    ])}`,
  'Lecture 1-5 · slides 17-23 and 29-33  /  Lab 7 · Shape  /  Practice A and B · Q24','polymorphism dynamic dispatch virtual base class iterator shape slicing arrow ticket');


const nav=pages.map(({id,number,subject,short,words,category},i)=>{
  const group=i<3?'start':i<6?'math':'classes';
  const groupTitle={0:'Likely questions',3:'MATLAB variations',6:'C++ variations'}[i];
  return (groupTitle ? `<div class="group" id="${group}">${groupTitle}</div>`:'')+
    `<a class="${category}" href="#${id}" data-terms="${subject} ${words}" data-group="${group}">
      <b>${number}</b><span>${esc(short)}</span></a>`;
}).join('');
const html=`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<title>COMP 139E · Coding reference</title>
<style>${load('offline.css')}</style>
<noscript><style>.aside-actions,.toolbar span,#find {display:none}</style></noscript>
</head>
<body id="top">
<main>
<aside>
  <div class="eyebrow">COMP 139E &nbsp; / &nbsp; Coding · 40%</div>
  <h1>Coding reference</h1>
  <p>Start with pages 1-3 for MATLAB, C++ and UML. These are practice predictions based on the slides, labs and midterm.</p>
  <input type="search" id="find" aria-label="Search topics, prompts and code" placeholder="Find a topic or command">
  <nav aria-label="Coding questions">${nav}</nav>
  <p id="empty" hidden>No matches. Try “plot”, “vector” or “UML”.</p>
  <div class="aside-actions"><button id="print">Print / PDF</button><button id="save">Save offline</button></div>
  <p>One self-contained file. Open it in a browser without Wi-Fi. Run each MATLAB script separately. Compile one C++ file at a time using C++11 or later.</p>
</aside>
<div class="book">${pages.map(p=>p.content).join('\n')}</div>
</main>
<script>${load('offline.js')}</script>
</body>
</html>
`;
const htmlPath=path.join(dir,'offline.html');
fs.writeFileSync(htmlPath,html);
async function render() {
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try {
    const page=await browser.newPage({viewport:{width:816,height:1056},offline:true});
    await page.goto(pathToFileURL(htmlPath).href);
    await page.emulateMedia({media:'print'});
    const measures=await page.locator('article').evaluateAll(all=>all.map(el=>{
      const rect=sel=>el.querySelector(sel).getBoundingClientRect();
      return [el.id,Math.round(rect('footer').top-rect('section').bottom),
        Math.round(el.getBoundingClientRect().bottom-rect('footer').bottom),
        [...el.querySelectorAll('pre')].filter(pre=>pre.scrollWidth>pre.clientWidth+1).map(pre=>pre.textContent.slice(0,32))];
    }));
    console.log('Clearance above and below footers, plus overflowing lines',measures);
    if (measures.length!==8 || measures.some(([,before,after,wide])=>before<6||after<36||wide.length)){
      throw Error('Check page layout');
    }
    await page.pdf({path:path.join(dir,'coding-reference.pdf'),printBackground:true,preferCSSPageSize:true,tagged:true,outline:true});
  } finally {await browser.close();}
  const archive=path.join(dir,'COMP139E-Offline.zip');
  const packageDir=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'comp139-coding-'));
  const pack=path.join(packageDir,'COMP139E-Offline');
  fs.mkdirSync(pack);
  for(const file of ['offline.html','coding-reference.pdf']) fs.copyFileSync(path.join(dir,file),path.join(pack,file));
  for(const file of sources) {
    const sub=path.join(pack,file.endsWith('.cpp')?'C++':'MATLAB');
    fs.mkdirSync(sub,{recursive:true});
    fs.copyFileSync(path.join(__dirname,file),path.join(sub,file));
  }
  execFileSync('zip',['-qrX','bundle.zip','COMP139E-Offline'],{cwd:packageDir});
  fs.copyFileSync(path.join(packageDir,'bundle.zip'),archive);
  fs.rmSync(packageDir,{recursive:true,force:true});
  console.log('Built the offline HTML, eight-page PDF and ZIP with',sources.length,'examples.');
}
render().catch(error=>{console.error(error);process.exitCode=1;});
