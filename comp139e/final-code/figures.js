// Compact, print-sized views of the three MATLAB examples.
window.codeFigure = function codeFigure(name) {
  const blue = '#0000e6', red = '#df1717', ink = '#233346';
  const range = (a,b) => Array.from({length:b-a+1}, (_,i) => i+a);
  const label = (x,y,s,attr='') =>
    `<text x="${x}" y="${y}" ${attr}>${String(s).replace('-', '−')}</text>`;
  const line = (points,color,dashed=false) =>
    `<polyline fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round"
      ${dashed ? 'stroke-dasharray="6 3"' : ''} points="${points.map(([x,y]) => x.toFixed(2)+','+y.toFixed(2)).join(' ')}"/>`;
  const svg = (height,alt,body) =>
    `<svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 300 ${height}"
      role="img" aria-label="${alt}" font-family="Arial,sans-serif" font-size="12" fill="${ink}" text-anchor="middle">
      <title>${alt}</title><rect width="300" height="${height}" fill="white"/>${body}</svg>`;

  function axes(left,top,w,h,xTicks,yTicks,xName,yName) {
    const right = left+w, bottom = top+h;
    const grid = xTicks.map(([x]) => `M${x} ${top}v${h}`).concat(
      yTicks.map(([y]) => `M${left} ${y}h${w}`));
    const ticks = xTicks.map(([x]) => `M${x} ${bottom}v3`).concat(
      yTicks.map(([y]) => `M${left} ${y}h-3`));
    return `<path d="${grid.join('')}" stroke="#d6dce4" stroke-width=".8"/>
      <rect x="${left}" y="${top}" width="${w}" height="${h}" stroke="${ink}" fill="none"/>
      <path d="${ticks.join('')}" stroke="${ink}"/>
      ${xTicks.map(([x,v]) => label(x,bottom+15,v)).join('')}
      ${yTicks.map(([y,v]) => label(left-6,y+4,v,'text-anchor="end"')).join('')}
      ${label((left+right)/2,bottom+30,xName)}
      ${label(11,top+h/2,yName,`transform="rotate(-90 11 ${top+h/2})"`)}`;
  }

  if (name === 'curves') {
    const X = x => 42 + 246*x/(2*Math.PI), Y = y => 73-36*y;
    const samples = range(0,200).map(i => Math.PI*i/100);
    const curve = f => samples.map(x => [X(x),Y(f(x))]);
    const angles = ['0','π/2','π','3π/2','2π'].map((v,i) => [42+49.2*(i+0.5),v]);
    const bars = [0,2,4].map(i =>
      `<rect x="${angles[i][0]-19.68}" y="191" width="39.36" height="80" fill="${blue}" stroke="${ink}"/>`).join('');
    return svg(308,'Four cosine cycles in solid blue and one sine cycle in dashed red. Lower bar heights are 4, 0, 4, 0, 4.',
      line([[76,12],[98,12]],blue) + label(125,16,'cos(4x)') +
      line([[167,12],[189,12]],red,true) + label(211,16,'sin(x)') +
      axes(42,28,246,90,range(0,6).map(i => [X(i),i]),[-1,0,1].map(v => [Y(v),v]),'x (rad)','Amplitude') +
      line(curve(x => Math.cos(4*x)),blue) + line(curve(Math.sin),red,true) +
      axes(42,171,246,100,angles,range(0,5).map(v => [271-20*v,v]),'t (rad)','Squared amplitude') + bars);
  }

  if (name !== 'outlines' && name !== 'shapes') return '';
  const arrow = name === 'outlines';
  const [left,unit,xMax,yMin,yMax] = arrow ? [40,22,10,-2,5] : [56,27,7,-1,8];
  const X = x => left+(x+1)*unit, Y = y => 30+(yMax-y)*unit;
  const frame = axes(left,30,unit*(xMax+1),unit*(yMax-yMin),
    range(-1,xMax).map(i => [X(i),i]), range(yMin,yMax).map(i => [Y(i),i]), 'x','y');
  const title = text => label(150,15,text,'font-weight="bold"');
  if (arrow) {
    const p = [[0,0],[2,0],[2,-1],[4,1],[2,3],[2,2],[0,2]];
    function outline(vertices,transformed) {
      const points = vertices.map(([x,y]) => [X(x),Y(y)]);
      const color = transformed ? red : blue;
      const markers = points.map(([x,y]) => transformed
        ? `<rect x="${x-3}" y="${y-3}" width="6" height="6"/>`
        : `<circle cx="${x}" cy="${y}" r="3"/>`).join('');
      return line([...points,points[0]],color,transformed) +
        `<g fill="white" stroke="${color}" stroke-width="1.6">${markers}</g>`;
    }
    return svg(222,'The blue arrow points right to (4,1). After rotation and translation the dashed red arrow points up to (7,4).',
      title('Rotate 90 degrees, then shift 8 units right') + frame +
      outline(p,false) + outline(p.map(([x,y]) => [8-y,x]),true));
  }
  return svg(310,'House with a blue rectangular wall, red triangular roof and black window of radius 1 centred at (3,2).',
    title('House with a circular window') + frame +
    line([[0,0],[6,0],[6,4],[0,4],[0,0]].map(([x,y]) => [X(x),Y(y)]),blue) +
    line([[0,4],[3,7],[6,4],[0,4]].map(([x,y]) => [X(x),Y(y)]),red) +
    `<circle cx="${X(3)}" cy="${Y(2)}" r="${unit}" stroke="black" stroke-width="2" fill="none"/>`);
};
