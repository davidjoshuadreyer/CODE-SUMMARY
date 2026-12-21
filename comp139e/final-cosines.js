// The full drawing uses eight curves. The practice variant uses six.
window.cosinePlot = function cosinePlot(scale = 5) {
  const heights = scale === 3 ? [1, 2, 3] : [2, 3, 4, 5];
  const colors = ['#0065ab', '#cc5116', '#946500', '#823c9f',
                  '#327728', '#007f92', '#ba2c55', '#344894'];
  const x = t => 38 + 61 * t;
  const y = v => 96 - 85 * v / scale;
  const ticks = (n, draw) => Array.from({length: n}, (_, i) => draw(i)).join('');
  const grid = ticks(8, i => `M${x(i)} 11v175`) +
    ticks(2 * scale + 1, i => `M33 ${y(i - scale)}h432`);
  const labels = ticks(8, i => `<text x="${x(i)}" y="203">${i}</text>`) +
    ticks(2 * scale + 1, i =>
      `<text x="29" y="${y(i - scale) + 5.5}" text-anchor="end">${String(i - scale).replace('-', '−')}</text>`);
  const curves = [...heights, ...heights.map(a => -a)].map((a, k) => {
    const points = Array.from({length: 201}, (_, i) => {
      const t = i * Math.PI / 100;
      return `${x(t).toFixed(2)},${y(a * Math.cos(t)).toFixed(2)}`;
    });
    return `<polyline stroke="${colors[k]}" points="${points.join(' ')}"/>`;
  }).join('');
  const description = `The curves start at plus and minus ${heights.join(', ')}.
    They meet at zero near x = 1.57, reach their opposite heights near 3.14,
    meet again near 4.71 and return to their starting heights near 6.28.
    The horizontal axis runs from 0 to 7 and the vertical axis from −${scale} to ${scale}.`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 480 211"
      role="img" aria-label="${description}" font-family="system-ui, sans-serif" font-size="16">
    <title>Overlaid curves</title>
    <rect width="480" height="211" fill="white"/>
    <g fill="none">
      <path d="${grid}" stroke="#d8e0ea"/>
      <path d="M38 96h427" stroke="#9aa9bc"/>
      <rect x="38" y="11" width="427" height="170" stroke="#45566d" stroke-width="1.3"/>
      <g stroke-width="2.15" stroke-linejoin="round" stroke-linecap="round">${curves}</g>
    </g>
    <g text-anchor="middle" fill="#28394c">${labels}</g>
  </svg>`;
};
