(() => {
  'use strict';

  const repeat = (length, render) => Array.from({ length }, (_, i) => render(i)).join('');

  function plot() {
    const data = [58.5, 63.8, 64.2, 67.3, 71.5, 88.3, 90.1, 90.6, 89.5, 90.4];
    const points = data.map((value, i) => [36 + i * 40, (16 + (95 - value) * 5).toFixed(1)]);
    return `<figure class="ml-figure ml-plot">
      <svg viewBox="0 0 416 250" role="img" aria-label="Hollow circles joined by a dotted black line. At x values 1 through 10, the y values are ${data.join(', ')}.">
        <rect width="416" height="250" fill="white"/>
        <rect x="36" y="16" width="360" height="200" fill="none" stroke="black"/>
        <g fill="black" font-size="17">
          ${repeat(10, i => `<g transform="translate(${36 + i * 40} 0)">
            <path stroke="black" d="M0 16v4M0 216v-4"/>
            <text y="238" text-anchor="middle">${i + 1}</text>
          </g>`)}
          ${repeat(9, i => `<g transform="translate(0 ${16 + i * 25})">
            <path stroke="black" d="M36 0h4M396 0h-4"/>
            <text x="29" y="6" text-anchor="end">${95 - i * 5}</text>
          </g>`)}
        </g>
        <g stroke="black" stroke-width="1.5">
          <polyline points="${points.join(' ')}" fill="none" stroke-dasharray=".1 4.5" stroke-linecap="round"/>
          ${points.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.6" fill="white"/>`).join('')}
        </g>
      </svg>
    </figure>`;
  }

  function subplot() {
    return `<figure class="ml-figure ml-subplot" role="img" aria-label="A grid with three rows and four columns. The third subfigure in row two is underlined.">
      <table><tbody>${repeat(3, row => `<tr>${repeat(4, col =>
        row === 1 && col === 2 ? '<td class="ml-target">subfigure</td>' : '<td>subfigure</td>'
      )}</tr>`)}</tbody></table>
    </figure>`;
  }

  const controls = 'NUL SOH STX ETX EOT ENQ ACK BEL BS HT LF VT FF CR SO SI DLE DC1 DC2 DC3 DC4 NAK SYN ETB CAN EM SUB ESC FS GS RS US SP'.split(' ');
  function asciiRow(n) {
    const entities = { 38: '&amp;', 60: '&lt;', 62: '&gt;', 127: 'DEL' };
    const glyph = controls[n] || entities[n] || String.fromCharCode(n);
    const hex = n.toString(16).padStart(2, '0').toUpperCase();
    return `<tr><td>${n}</td><td>${hex}</td><td>${glyph}</td></tr>`;
  }

  function ascii() {
    return `<details class="ml-figure ml-ascii">
      <summary>ASCII reference <span>0–127</span></summary>
      <div class="ml-ascii-grid" role="region" aria-label="ASCII character codes" tabindex="0">
        ${repeat(4, block => `<table aria-label="Codes ${block * 32} through ${block * 32 + 31}">
          <thead><tr><th scope="col">Dec</th><th scope="col">Hex</th><th scope="col">Char</th></tr></thead>
          <tbody>${repeat(32, i => asciiRow(block * 32 + i))}</tbody>
        </table>`)}
      </div>
    </details>`;
  }

  // Each image has its own coordinate space, one unit per source pixel.
  function mountain(edited) {
    const label = 'A 512 by 512 pixel sunset over mountains and a lake';
    return `<svg viewBox="0 0 512 512" role="img" aria-label="${label}${edited ? ' with a solid blue square covering the first 200 rows and columns' : ''}.">
      <circle cx="354" cy="154" r="85" fill="#ffe0c3" opacity=".42"/>
      <circle cx="354" cy="154" r="61" fill="#fff1ca"/>
      <path fill="#fff0db" opacity=".8" d="M0 107h70q21-27 43-4q27-9 42 10H0ZM512 139H396q21-15 37-10q18-26 46-6q20-6 33 0Z"/>
      <path fill="#cd93b1" d="M0 282l96-78 44 33 88-86 51 64 61-20 48 40 68-79 56 49v137H0Z"/>
      <path fill="#9b80bc" d="M0 227l72-69 44 37 97-107 85 116 32 3 70 110H0Z"/>
      <path fill="#f3b4bb" d="M213 88l85 116 32 3 70 110-114-44-64-99 15 7Z"/>
      <path fill="#fff1e7" d="M148 160l65-72 66 90-48-35-7 14-23-24-33 39 5-24Z"/>
      <path fill="#725ea0" d="M0 211l52-24 73 32 62 57 91 42H0ZM512 211l-68 17-52 36-63 25-67 30h250Z"/>
      <path fill="#504782" d="M0 233l100 25 59 37 94 24H0ZM512 245l-57 36-79 6-82 34h218Z"/>
      <path fill="#ae99cd" d="M0 318h512v194H0Z"/>
      <path fill="#e9b3c9" d="M0 318h512l-151 32-53 20-55-23Z"/>
      <path d="M296 328h74m-51 11h76m-103 9h51m-37 13h76m-54 14h32m-6 12h50m-92 15h35" fill="none" stroke="#ffe2bd" stroke-width="6" stroke-linecap="round"/>
      <path fill="#544985" d="M0 340l91 15 125 55 113 24 183-72v150H0Z"/>
      <path fill="#342e5f" d="M0 391l124 14 124 55 60-16 114-54 90-10v132H0Z"/>
      <g fill="#342e5f">
        ${[ [22,408,1.4], [61,430,2], [108,426,1.1], [146,449,.85], [393,427,.87], [434,410,1.35], [486,412,1.77] ].map(([x,y,s]) =>
          `<path transform="translate(${x} ${y}) scale(${s})" d="M-4 0v-13h-23l16-28h-9l13-25h-6l13-32 13 32H7l13 25h-9l16 28H4V0Z"/>`
        ).join('')}
      </g>
      ${edited ? '<rect width="200" height="200" fill="#0000ff"/>' : ''}
    </svg>`;
  }

  window.matlabFigure = key => {
    switch (key) {
      case 'plot': return plot();
      case 'subplot': return subplot();
      case 'ascii': return ascii();
      case 'rgb': return `<figure class="ml-figure ml-rgb">
        <div>${mountain(false)}Original</div><div>${mountain(true)}After editing</div>
      </figure>`;
      default: return '';
    }
  };
})();
