// Both diagrams use the same tick and marker conventions at any display size.
window.compPlot = function compPlot(name) {
  const blue = '#0000ed', red = '#e81717', ink = '#28394c';
  const line = (x1, y1, x2, y2) =>
    `<path d="M${x1} ${y1}L${x2} ${y2}"/>`;
  const label = (x, y, value, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}">${String(value).replace('-', '−')}</text>`;

  function axes(top, bottom, xTicks, yTicks, grid = true) {
    const left = 38, right = 456;
    const guides = grid ? xTicks.map(([x]) => line(x, top, x, bottom)).join('') +
      yTicks.map(([y]) => line(left, y, right, y)).join('') : '';
    return `<g stroke="#dce3eb">${guides}</g>
      <g fill="none" stroke="${ink}" stroke-width="1.35">
        <rect x="${left}" y="${top}" width="${right-left}" height="${bottom-top}"/>
        ${xTicks.map(([x]) => line(x, bottom, x, bottom + 5)).join('')}
        ${yTicks.map(([y]) => line(left - 5, y, left, y)).join('')}
      </g>
      ${xTicks.map(([x, v]) => label(x, bottom + 25, v)).join('')}
      ${yTicks.map(([y, v]) => label(left - 9, y + 6, v, 'end')).join('')}`;
  }

  function series(points, dashed, closed = false) {
    const markers = points.map(([x,y]) => dashed
      ? `<rect x="${x-5}" y="${y-5}" width="10" height="10"/>`
      : `<circle cx="${x}" cy="${y}" r="5.5"/>`).join('');
    return `<g stroke="${dashed ? red : blue}" stroke-width="${closed ? 2.7 : 2.2}" fill="white">
      <path d="M${points.join('L')}${closed ? 'Z' : ''}" fill="none" ${dashed ? 'stroke-dasharray="10 6"' : ''}/>
      ${markers}</g>`;
  }

  function svg(height, description, content) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 480 ${height}"
      role="img" aria-label="${description}" fill="${ink}" font-family="system-ui,sans-serif" font-size="18">
      <title>${description}</title>
      <rect width="480" height="${height}" fill="white"/>${content}</svg>`;
  }

  if (name === 'houses') {
    // The x and y scales are both 38 units per grid interval.
    const X = x => 76 + 38*x, Y = y => 248 - 38*y;
    const ticks = (count, scale) => Array.from({length: count}, (_, i) => [scale(i-1), i-1]);
    const house = (dx, dy) => [[0,0],[4,0],[4,2],[2,4],[0,2]].map(([x,y]) => [X(x+dx), Y(y+dy)]);
    return svg(324, 'Grid from −1 to 10 horizontally and −1 to 6 vertically, with equal unit lengths. A solid blue house with circles and its translated dashed red copy with squares.',
      axes(Y(6), Y(-1), ticks(12, X), ticks(8, Y)) +
      series(house(0,0), false, true) + series(house(5,1), true, true));
  }

  if (name === 'waves') {
    const xTicks = ['0','π/2','π','3π/2','2π'].map((v,i) => [87 + 80*i, v]);
    const y = [2,0,-2,0,2], z = [0,1,0,-1,0];
    const upper = v => 102 - 36*v, lower = v => 390 - 36*v;
    const samples = values => values.map((v,i) => [xTicks[i][0], upper(v)]);
    const bars = y.map((v,i) => v === 0 ? '' :
      `<rect x="${xTicks[i][0]-32}" y="${lower(v*v)}" width="64" height="${36*v*v}" fill="#0072bd" stroke="${ink}"/>`).join('');
    return svg(428, 'Five samples from 0 to 2π in steps of π/2. Above, straight segments connect blue circles at 2, 0, −2, 0, 2 and dashed red squares at 0, 1, 0, −1, 0. Below, bar heights are 4, 0, 4, 0, 4.',
      axes(12, 192, xTicks, [-2,-1,0,1,2].map(v => [upper(v), v])) +
      series(samples(y), false) + series(samples(z), true) +
      axes(232, 390, xTicks, [0,1,2,3,4].map(v => [lower(v), v]), false) + bars);
  }
  return '';
};
