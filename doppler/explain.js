/** Interactive explanation of the calculation. Simulated flights only.
 * Fig. 02 uses closed-form flyby maths; Fig. 03 runs the lab's spectrogram, ridge
 * tracker and curve fit on generated audio; Fig. 04 runs the lab's location scoring.
 */
import {passAt, curveShape, readBackwards, parabolaPeak, SOUND_SPEED} from './explain-math.js';
import {computeSpectrogram, extractRidge} from './audio.js';
import {fitDopplerShape} from './detection.js?v=fastseed1';
import {scoreCandidate} from './physics.js';
import {makeDemo} from './demo.js';

const $ = id => document.getElementById(id);
const INK = '#253b31', RUST = '#9c4524', TEAL = '#1f7f78', SOFT = '#667561', RULE = '#d9d6c3', MONO = 'ui-monospace,"SFMono-Regular",Consolas,monospace';
const HALF = 38; // seconds of the pass on either side of closest approach
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const metres = v => `${Math.round(v).toLocaleString('en')} m`;
const signed = (v, digits = 0) => `${v < 0 ? '−' : '+'}${Math.abs(v).toFixed(digits)}`;

/** Size a canvas to its box at device resolution and return a context in CSS pixels. */
function surface(canvas) {
  const w = canvas.clientWidth, h = canvas.clientHeight, k = Math.min(3, devicePixelRatio || 1);
  if (!w || !h) return null;
  const W = Math.round(w * k), H = Math.round(h * k);
  if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
  const c = canvas.getContext('2d');
  c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, w, h);
  c.lineJoin = c.lineCap = 'round'; c.font = `13px ${MONO}`; c.textBaseline = 'middle'; c.textAlign = 'left';
  return {c, w, h, k};
}
function stroke(c, points, color, width = 2, dash = []) {
  c.save(); c.setLineDash(dash); c.strokeStyle = color; c.lineWidth = width; c.beginPath();
  points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.restore();
}
function dot(c, x, y, r, color, ring) {
  c.beginPath(); c.arc(x, y, r, 0, 2 * Math.PI); c.fillStyle = color; c.fill();
  if (ring) { c.lineWidth = 2; c.strokeStyle = ring; c.stroke(); }
}
/** Text with a halo in the ground colour, so it stays readable over lines. */
function label(c, text, x, y, color = INK, align = 'left', halo = '#fffdf5') {
  c.textAlign = align; c.lineWidth = 4; c.strokeStyle = halo; c.strokeText(text, x, y); c.fillStyle = color; c.fillText(text, x, y);
}
function arrow(c, x0, y0, x1, y1, color, width = 3) {
  const a = Math.atan2(y1 - y0, x1 - x0), size = 9;
  if (Math.hypot(x1 - x0, y1 - y0) < 3) return;
  stroke(c, [[x0, y0], [x1, y1]], color, width);
  stroke(c, [[x1 - size * Math.cos(a - .5), y1 - size * Math.sin(a - .5)], [x1, y1], [x1 - size * Math.cos(a + .5), y1 - size * Math.sin(a + .5)]], color, width);
}
function plane(c, x, y, angle, color, size = 1) {
  c.save(); c.translate(x, y); c.rotate(angle); c.scale(size, size); c.fillStyle = color; c.beginPath();
  c.moveTo(15, 0); c.quadraticCurveTo(12, -3, 6, -3); c.lineTo(-1, -14); c.lineTo(-5, -14); c.lineTo(-2, -3); c.lineTo(-9, -2.5); c.lineTo(-13, -7); c.lineTo(-15, -7); c.lineTo(-13, 0);
  c.lineTo(-15, 7); c.lineTo(-13, 7); c.lineTo(-9, 2.5); c.lineTo(-2, 3); c.lineTo(-5, 14); c.lineTo(-1, 14); c.lineTo(6, 3); c.quadraticCurveTo(12, 3, 15, 0); c.fill(); c.restore();
}
function niceStep(span, count) {
  const raw = span / count, p = 10 ** Math.floor(Math.log10(raw)), m = raw / p;
  return p * (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10);
}
/** Axes with round tick values. Returns pixel mappings. */
function frame(s, {x0, x1, y0, y1, xUnit, yUnit, dark = false, left = 46}) {
  const {c, w, h} = s, L = left, R = w - 12, T = 26, B = h - 30, text = dark ? '#cfd8bf' : SOFT;
  const x = v => L + (v - x0) / (x1 - x0) * (R - L), y = v => B - (v - y0) / (y1 - y0) * (B - T);
  c.lineWidth = 1; c.strokeStyle = dark ? '#ffffff14' : RULE; c.fillStyle = text;
  const xs = niceStep(x1 - x0, Math.max(3, (R - L) / 75)), ys = niceStep(y1 - y0, Math.max(3, (B - T) / 45)), place = (v, step) => String(+v.toFixed(step < 1 ? 1 : 0)).replace('-', '−');
  c.textAlign = 'center';
  for (let v = Math.ceil(x0 / xs) * xs; v <= x1 + 1e-9; v += xs) { if (!dark) { c.beginPath(); c.moveTo(x(v), T); c.lineTo(x(v), B); c.stroke(); } if (x(v) < R - 8) c.fillText(place(v, xs), x(v), B + 15); }
  c.textAlign = 'right';
  for (let v = Math.ceil(y0 / ys) * ys; v <= y1 + 1e-9; v += ys) { if (!dark) { c.beginPath(); c.moveTo(L, y(v)); c.lineTo(R, y(v)); c.stroke(); } c.fillText(place(v, ys), L - 7, y(v)); }
  c.textAlign = 'left'; c.fillText(yUnit, 8, 12); c.textAlign = 'right'; c.fillText(xUnit, R, 12);
  return {x, y, L, R, T, B};
}
/** Redraw when a canvas changes size, but only the first time it comes near the screen. */
function whenNear(element, start) {
  const seen = new IntersectionObserver(entries => { if (entries.some(e => e.isIntersecting)) { seen.disconnect(); start(); } }, {rootMargin: '400px'});
  seen.observe(element);
}

// ---------------------------------------------------------------- Fig. 02
const model = {heardAt: -9, speed: 120, distance: 1500, tone: 160};
const pass = () => ({speed: model.speed, distance: model.distance, tone: model.tone});

function drawScene() {
  const s = surface($('ex-scene')); if (!s) return;
  const {c, w, h} = s, ground = h - 34, scale = (ground - 34) / 3000, now = passAt(model.heardAt, pass());
  const X = m => w / 2 + m * scale, trackY = ground - model.distance * scale, halo = '#f6ecd6';
  c.fillStyle = '#dfe2c2'; c.fillRect(0, ground, w, h - ground); stroke(c, [[0, ground], [w, ground]], '#7f9273', 1.5);
  // Sound leaves in every direction at once. One ring per fixed interval of flight.
  const interval = 1.5, reach = Math.hypot(w, h) / scale;
  c.save(); c.beginPath(); c.rect(0, 0, w, ground); c.clip();
  for (let emitted = Math.floor(now.heardAt / interval) * interval; SOUND_SPEED * (now.heardAt - emitted) < reach * 1.6; emitted -= interval) {
    const radius = SOUND_SPEED * (now.heardAt - emitted) * scale, x = X(model.speed * emitted);
    c.beginPath(); c.arc(x, trackY, radius, 0, 2 * Math.PI); c.strokeStyle = `rgba(37,59,49,${clamp(.5 - radius / (w * 2.2), .12, .5)})`; c.lineWidth = 1.2; c.stroke();
  }
  stroke(c, [[0, trackY], [w, trackY]], '#7b8a72', 1, [3, 6]);
  c.restore();
  // The sound arriving now: where it left from, and the line it travelled.
  const ex = X(now.along), px = X(now.planeNow), lx = w / 2, seen = ex > -4 && ex < w + 4;
  const approaching = now.radial < 0, tint = approaching ? TEAL : RUST;
  stroke(c, [[ex, trackY], [lx, ground - 10]], tint, 2);
  if (seen) {
    const len = clamp(model.speed * .42, 18, 84), ux = (lx - ex), uy = (ground - 10 - trackY), n = Math.hypot(ux, uy), part = -now.radial / model.speed * len;
    arrow(c, ex, trackY, ex + len, trackY, INK, 2);
    arrow(c, ex, trackY, ex + ux / n * part, trackY + uy / n * part, tint, 4);
    dot(c, ex, trackY, 5, halo, INK);
    // Keep the words on the side the ray does not use.
    const tight = approaching ? ex < 128 : ex > w - 128;
    label(c, 'sound left here', ex + (approaching !== tight ? -10 : 10), trackY + (tight ? -47 : 24), INK, approaching !== tight ? 'right' : 'left', halo);
  } else label(c, ex < 0 ? '← sound left out here' : 'sound left out here →', ex < 0 ? 8 : w - 8, trackY + 20, INK, ex < 0 ? 'left' : 'right', halo);
  if (px > -14 && px < w + 14) { plane(c, px, trackY, 0, INK, 1.25); label(c, 'aircraft now', clamp(px, 54, w - 54), trackY - 27, INK, 'center', halo); }
  else label(c, px < 0 ? '← aircraft' : 'aircraft →', px < 0 ? 8 : w - 8, trackY - 22, INK, px < 0 ? 'left' : 'right', halo);
  // Listener, and a scale bar long enough to compare with the distance slider.
  dot(c, lx, ground - 24, 6, RUST); c.fillStyle = RUST; c.beginPath(); c.roundRect(lx - 6, ground - 16, 12, 16, [6, 6, 0, 0]); c.fill();
  c.fillStyle = INK; c.textAlign = 'center'; c.fillText('listener', lx, ground + 17);
  stroke(c, [[12, ground + 10], [12 + 1000 * scale, ground + 10]], INK, 2); c.textAlign = 'left'; c.fillText('1 km', 12, ground + 23);
}
function drawCurve() {
  const s = surface($('ex-curve')); if (!s) return;
  const shape = curveShape(pass()), now = passAt(model.heardAt, pass()), pad = Math.max(8, (shape.high - shape.low) * .16);
  const {c, w} = s, a = frame(s, {x0: -HALF, x1: HALF, y0: shape.low - pad, y1: shape.high + pad, xUnit: 'seconds', yUnit: 'Hz'});
  for (const [value, text, color] of [[shape.high, 'approaching level', TEAL], [shape.low, 'leaving level', RUST]]) {
    stroke(c, [[a.L, a.y(value)], [a.R, a.y(value)]], color, 1.2, [5, 5]);
    label(c, `${text} ${value.toFixed(0)}`, value === shape.high ? a.R - 4 : a.L + 5, a.y(value) + (value === shape.high ? -10 : 11), color, value === shape.high ? 'right' : 'left');
  }
  // Tangent as the closest sound arrives: its steepness carries the distance.
  const span = clamp((shape.high - shape.low) * .55 / Math.abs(shape.slope), 1, 26), at = shape.closestHeardAt, t0 = at - span / 2, t1 = at + span / 2;
  stroke(c, [[a.x(t0), a.y(model.tone + shape.slope * (t0 - at))], [a.x(t1), a.y(model.tone + shape.slope * (t1 - at))]], '#d8a75e', 7);
  const points = []; for (let t = -HALF; t <= HALF; t += .4) points.push([a.x(t), a.y(passAt(t, pass()).heard)]);
  stroke(c, points, INK, 2.5);
  const x = a.x(model.heardAt), y = a.y(now.heard);
  stroke(c, [[x, a.T], [x, a.B]], '#9aa08a', 1);
  dot(c, x, y, 6, now.radial < 0 ? TEAL : RUST, '#fffdf5');
  // Near either level, step to the inside of the dashed line rather than across it.
  const part = (now.heard - shape.low) / (shape.high - shape.low), flip = x > w * .7, drop = part > .85 ? 20 : part < .15 ? -18 : flip ? 18 : -14;
  label(c, `${now.heard.toFixed(1)} Hz`, x + (flip ? -12 : 12), y + drop, INK, flip ? 'right' : 'left');
}
/** Set an equation, marking the result. All values are numbers formatted here. */
function equation(id, lines, result) {
  const strong = document.createElement('strong'); strong.textContent = result;
  $(id).replaceChildren(document.createTextNode(lines.join('\n') + ' '), strong);
}
function writeMaths() {
  const now = passAt(model.heardAt, pass()), shape = curveShape(pass()), back = readBackwards(shape), cos = now.radial / model.speed;
  equation('ex-eq-radial', ['speed × cos(angle)', `${model.speed} × ${signed(cos, 2)} =`], `${signed(now.radial)} m/s`);
  equation('ex-eq-delay', ['distance ÷ speed of sound', `${metres(now.range)} ÷ ${SOUND_SPEED} m/s =`], `${now.delay.toFixed(1)} s`);
  equation('ex-eq-pitch', ['tone ÷ (1 + line speed ÷ 343)', `${model.tone} ÷ (1 ${now.radial < 0 ? '−' : '+'} ${Math.abs(now.radial / SOUND_SPEED).toFixed(3)}) =`], `${now.heard.toFixed(1)} Hz`);
  equation('ex-eq-speed', ['343 × (high − low) ÷ (high + low)', `343 × ${(shape.high - shape.low).toFixed(1)} ÷ ${(shape.high + shape.low).toFixed(1)} =`], `${back.speed.toFixed(0)} m/s`);
  equation('ex-eq-distance', ['tone × speed² ÷ (343 × slope)', `${back.tone.toFixed(0)} × ${back.speed.toFixed(0)}² ÷ (343 × ${Math.abs(shape.slope).toFixed(2)} Hz/s) =`], metres(back.distance));
  $('ex-time-out').textContent = `${signed(model.heardAt, 1)} s`; $('ex-speed-out').textContent = `${model.speed} m/s · ${Math.round(model.speed * 3.6)} km/h`;
  $('ex-distance-out').textContent = metres(model.distance); $('ex-tone-out').textContent = `${model.tone} Hz`;
}
function redrawPass() { drawScene(); drawCurve(); writeMaths(); drawSpectrogram(); drawSlice(); updateSound(); }

let audio = null, playing = 0, last = 0;
const RATE = 4; // pass seconds per real second; the pitch itself is not sped up
function updateSound() {
  if (!audio) return;
  const now = passAt(model.heardAt, pass()), t = audio.context.currentTime;
  audio.tone.frequency.setTargetAtTime(now.heard, t, .02); audio.overtone.frequency.setTargetAtTime(now.heard * 2, t, .02);
  audio.gain.gain.setTargetAtTime(audio.on && playing ? .2 * Math.min(1, 700 / now.range + .12) : 0, t, .05);
}
$('ex-sound').onclick = async () => {
  try {
    if (!audio) {
      const context = new AudioContext(), gain = context.createGain(), soft = context.createGain(), tone = context.createOscillator(), overtone = context.createOscillator();
      gain.gain.value = 0; soft.gain.value = .35; tone.type = 'triangle'; tone.connect(gain); overtone.connect(soft).connect(gain); gain.connect(context.destination); tone.start(); overtone.start();
      audio = {context, gain, tone, overtone, on: false};
    }
    await audio.context.resume(); audio.on = !audio.on;
    $('ex-sound').textContent = audio.on ? 'Sound on' : 'Sound off'; $('ex-sound').setAttribute('aria-pressed', audio.on);
    if (audio.on && !playing) play(); updateSound();
  } catch { $('ex-sound').textContent = 'Sound unavailable'; $('ex-sound').disabled = true; }
};
function stop() { cancelAnimationFrame(playing); playing = 0; $('ex-play').textContent = 'Play the flyover'; updateSound(); }
function play() {
  if (model.heardAt > HALF - .5) model.heardAt = -HALF;
  $('ex-play').textContent = 'Pause'; last = 0;
  const step = now => {
    if (last) model.heardAt = Math.min(HALF, model.heardAt + Math.min(.1, (now - last) / 1000) * RATE);
    last = now; $('ex-time').value = model.heardAt; redrawPass();
    if (model.heardAt >= HALF) return stop();
    playing = requestAnimationFrame(step);
  };
  playing = requestAnimationFrame(step);
}
$('ex-play').onclick = () => playing ? stop() : play();
document.addEventListener('visibilitychange', () => { if (document.hidden && playing) stop(); });
function moveTo(time) { if (playing) stop(); model.heardAt = clamp(time, -HALF, HALF); $('ex-time').value = model.heardAt; redrawPass(); }
$('ex-time').oninput = e => moveTo(Number(e.target.value));
let remeasure = 0;
for (const [id, key] of [['ex-speed', 'speed'], ['ex-distance', 'distance'], ['ex-tone', 'tone']]) $(id).oninput = e => {
  model[key] = Number(e.target.value); measured = null; redrawPass(); clearTimeout(remeasure); if (measuring) remeasure = setTimeout(measure, 250);
};
// Browsers may restore slider positions on reload; the figures follow them.
for (const [id, key] of [['ex-time', 'heardAt'], ['ex-speed', 'speed'], ['ex-distance', 'distance'], ['ex-tone', 'tone']]) model[key] = Number($(id).value);

// ---------------------------------------------------------------- Fig. 03
let measured = null, measuring = false, measureRun = 0;
async function measure() {
  measuring = true; const run = ++measureRun, settings = pass(), sr = 4000, start = -HALF - 1.2, samples = new Float32Array(Math.round((2 * HALF + 2.4) * sr));
  let seed = 421, phase = 0, heard = 0;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296 - .5;
  for (let i = 0; i < samples.length; i++) {
    if (i % 40 === 0) heard = passAt(start + i / sr, settings).heard; // every 10 ms
    phase += 2 * Math.PI * heard / sr; samples[i] = .1 * Math.sin(phase) + .8 * random();
  }
  const shape = curveShape(settings), minHz = Math.max(20, shape.low * .78), maxHz = shape.high * 1.12;
  try {
    const spec = await computeSpectrogram(samples, sr, {startS: 0, windowS: 2, hopS: .25, minHz, maxHz});
    if (run !== measureRun) return;
    spec.times_s = spec.times_s.map(t => t + start); // recording clock to pass clock
    const ridge = extractRidge(spec, {startS: spec.times_s[0], endS: spec.times_s.at(-1), minHz: spec.frequencies_hz[0], maxHz: spec.frequencies_hz.at(-1), maxSlopeHzS: Math.max(4, Math.abs(shape.slope) * 1.5)});
    const fit = fitDopplerShape(ridge.times_s, ridge.frequencies_hz), image = document.createElement('canvas'), columns = spec.times_s.length, rows = spec.frequencies_hz.length;
    image.width = columns; image.height = rows;
    const g = image.getContext('2d'), pixels = g.createImageData(columns, rows), sorted = spec.power_db.flatMap(r => Array.from(r).filter((_, i) => i % 9 === 0)).sort((a, b) => a - b), low = sorted[Math.floor(sorted.length * .4)], high = sorted.at(-1);
    const stops = [[18, 29, 25], [38, 57, 47], [67, 85, 59], [114, 117, 70], [189, 155, 85], [253, 225, 156]];
    for (let r = 0; r < rows; r++) for (let t = 0; t < columns; t++) {
      const q = clamp((spec.power_db[r][t] - low) / (high - low), 0, .9999) * 5, i = Math.floor(q), o = 4 * ((rows - 1 - r) * columns + t);
      for (let k = 0; k < 3; k++) pixels.data[o + k] = stops[i][k] + (stops[i + 1][k] - stops[i][k]) * (q - i); pixels.data[o + 3] = 255;
    }
    g.putImageData(pixels, 0, 0); measured = {spec, ridge, fit, image};
  } catch (error) { console.error(error); measured = null; $('ex-measure').textContent = 'This flyover could not be measured. Try a different speed or tone.'; }
  drawSpectrogram(); drawSlice();
}
const nearestFrame = () => { const t = measured.spec.times_s; return clamp(Math.round((model.heardAt - t[0]) / (t[1] - t[0])), 0, t.length - 1); };
let specAxes = null;
function drawSpectrogram() {
  if (!measuring) return; const s = surface($('ex-spec')); if (!s) return; const {c} = s;
  if (!measured) { c.fillStyle = '#cfd8bf'; c.textAlign = 'center'; c.fillText('Measuring…', s.w / 2, s.h / 2); return; }
  const {spec, ridge, image} = measured, f = spec.frequencies_hz, a = specAxes = frame(s, {x0: -HALF, x1: HALF, y0: f[0], y1: f.at(-1), xUnit: 'seconds', yUnit: 'Hz', dark: true});
  c.imageSmoothingEnabled = false; c.drawImage(image, a.x(spec.times_s[0]), a.T, a.x(spec.times_s.at(-1)) - a.x(spec.times_s[0]), a.B - a.T);
  for (let i = 0; i < ridge.times_s.length; i += 4) dot(c, a.x(ridge.times_s[i]), a.y(ridge.frequencies_hz[i]), 2, '#61ead4');
  const half = spec.actual_window_s / 2, x = a.x(spec.times_s[nearestFrame()]);
  c.fillStyle = '#ffcd9026'; c.fillRect(x - (a.x(half) - a.x(0)), a.T, 2 * (a.x(half) - a.x(0)), a.B - a.T); stroke(c, [[x, a.T], [x, a.B]], '#ffcd90', 1.5);
}
function drawSlice() {
  if (!measuring) return; const s = surface($('ex-slice')); if (!s || !measured) return;
  const {spec, ridge, fit} = measured, f = spec.frequencies_hz, column = nearestFrame(), df = f[1] - f[0], target = ridge.frequencies_hz[column], {c} = s;
  // The ridge runs on the same frames, so its bin is the local maximum it settled on.
  let middle = clamp(Math.round((target - f[0]) / df), 1, f.length - 2);
  for (const k of [middle - 1, middle + 1]) if (k > 0 && k < f.length - 1 && spec.power_db[k][column] > spec.power_db[middle][column]) middle = k;
  const from = Math.max(0, middle - 7), to = Math.min(f.length - 1, middle + 7), db = k => spec.power_db[k][column];
  let low = Infinity, high = -Infinity; for (let k = from; k <= to; k++) { low = Math.min(low, db(k)); high = Math.max(high, db(k)); }
  const floor = Math.max(low, high - 45), a = frame(s, {x0: f[from] - df, x1: f[to] + df, y0: floor - 3, y1: high + 6, xUnit: 'Hz', yUnit: 'strength, dB'}), bar = Math.max(3, (a.x(df) - a.x(0)) * .56);
  for (let k = from; k <= to; k++) { c.fillStyle = Math.abs(k - middle) < 2 ? '#e2a86c' : '#c3c9b0'; const y = Math.min(a.B, a.y(db(k))); c.fillRect(a.x(f[k]) - bar / 2, y, bar, a.B - y); }
  const [l, m, r] = [db(middle - 1), db(middle), db(middle + 1)], peak = parabolaPeak(l, m, r), bend = (l - 2 * m + r) / 2, tilt = (r - l) / 2, points = [];
  for (let u = -1.6; u <= 1.6; u += .1) { const v = m + tilt * u + bend * u * u; if (v > floor - 3) points.push([a.x(f[middle] + u * df), a.y(v)]); }
  stroke(c, points, RUST, 2.5);
  const reading = f[middle] + peak.shift * df, x = a.x(reading), y = a.y(peak.height); stroke(c, [[x, y], [x, a.B]], RUST, 1.2, [4, 4]); dot(c, x, y, 5, RUST, '#fffdf5');
  label(c, `${reading.toFixed(2)} Hz`, x + 10, y - 11, RUST);
  const truth = passAt(spec.times_s[column], pass()).heard, text = (t, strong) => { const n = document.createElement(strong ? 'strong' : 'span'); n.textContent = t; return n; };
  const speed = SOUND_SPEED * fit.beta;
  $('ex-measure').replaceChildren(text(`Frequencies are sampled every ${df.toFixed(2)} Hz. A parabola through the top three finds the peak between them: `), text(`${reading.toFixed(2)} Hz`, true), text(`, against a true ${truth.toFixed(2)} Hz. Fitting the whole measured curve recovers `), text(`${speed.toFixed(0)} m/s at ${metres(speed * fit.tau_s)}`, true), text(` (set to ${model.speed} m/s at ${metres(model.distance)}).`));
}
{
  let active = false; const canvas = $('ex-spec');
  const pick = e => { if (specAxes) moveTo((e.offsetX - specAxes.L) / (specAxes.R - specAxes.L) * 2 * HALF - HALF); };
  canvas.onpointerdown = e => { active = true; try { canvas.setPointerCapture(e.pointerId); } catch { /* pointer already released */ } pick(e); };
  canvas.onpointermove = e => { if (active) pick(e); }; canvas.onpointerup = canvas.onpointercancel = () => { active = false; };
}

// ---------------------------------------------------------------- Fig. 04
const place = (() => {
  const demo = makeDemo(), centre = demo.observer, north = 111200, east = 111200 * Math.cos(centre.latitude * Math.PI / 180);
  let seed = 88; const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const noise = () => { let t = 0; for (let i = 0; i < 12; i++) t += random(); return t - 6; };
  // Every fourth sample, with 0.5 Hz of measurement noise.
  const events = demo.events.map(e => { const keep = e.times_s.map((_, i) => i).filter(i => i % 4 === 0); return {flight_id: e.flight_id, times_s: keep.map(i => e.times_s[i]), frequencies_hz: keep.map(i => e.frequencies_hz[i] + .5 * noise())}; });
  // Offsets in metres from the middle of the map; the true listener sits off-centre.
  const truth = {x: 900, y: -700}, toObserver = p => ({latitude: centre.latitude + (p.y - truth.y) / north, longitude: centre.longitude + (p.x - truth.x) / east, elevation_m: 0});
  const fits = p => events.map((e, i) => scoreCandidate([e], [demo.tracks[i]], toObserver(p), demo.recording_start_utc).per_event[0]);
  return {fits, truth, tracks: [{y: truth.y + 1200}, {x: truth.x - 1700}]};
})();
const EXT = {x: 4400, y: 3600}, CELL = 160;
const guess = {x: -2600, y: 2300, use: 'both', grid: null, image: null, axes: null};
const combine = (a, b) => guess.use === 'both' ? Math.sqrt((a * a + b * b) / 2) : guess.use === '0' ? a : b;
async function scoreMap() {
  const nx = 2 * Math.ceil(EXT.x / CELL) + 1, ny = 2 * Math.ceil(EXT.y / CELL) + 1, cells = []; let rest = performance.now();
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const x = (i - (nx - 1) / 2) * CELL, y = ((ny - 1) / 2 - j) * CELL, fit = place.fits({x, y}); cells.push({x, y, e: fit.map(f => f ? f.rmse_hz : 99)});
    if (performance.now() - rest > 14) { await new Promise(r => setTimeout(r)); rest = performance.now(); }
  }
  guess.grid = {nx, ny, cells}; paintMap(); drawPlace();
}
function paintMap() {
  if (!guess.grid) return; const {nx, ny, cells} = guess.grid, image = document.createElement('canvas'); image.width = nx; image.height = ny;
  const g = image.getContext('2d'), pixels = g.createImageData(nx, ny), pale = [228, 230, 210], mid = [126, 163, 134], deep = [24, 66, 54];
  cells.forEach((cell, i) => {
    // Logarithmic shading: 0.5 Hz (the noise) is darkest, 30 Hz is blank.
    const v = clamp(1 - Math.log(combine(...cell.e) / .5) / Math.log(60), 0, 1), [a, b, f] = v < .5 ? [pale, mid, v * 2] : [mid, deep, v * 2 - 1];
    for (let k = 0; k < 3; k++) pixels.data[4 * i + k] = a[k] + (b[k] - a[k]) * f; pixels.data[4 * i + 3] = 255;
  });
  g.putImageData(pixels, 0, 0); guess.image = image;
}
/** Local minimum search from a starting cell, down to about a metre. */
function settle(start) {
  let best = {...start}, error = combine(...place.fits(best).map(f => f?.rmse_hz ?? 99)), step = CELL;
  while (step > 1) {
    let better = false;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const p = {x: best.x + dx * step, y: best.y + dy * step}, e = combine(...place.fits(p).map(f => f?.rmse_hz ?? 99)); if (e < error) { best = p; error = e; better = true; } }
    if (!better) step /= 2;
  }
  return {...best, error};
}
function drawMap() {
  const s = surface($('ex-map')); if (!s) return; const {c, w, h} = s, scale = Math.max(w / (2 * EXT.x), h / (2 * EXT.y)), X = x => w / 2 + x * scale, Y = y => h / 2 - y * scale;
  guess.axes = {w, h, scale};
  if (guess.image) { const {nx, ny} = guess.grid; c.imageSmoothingEnabled = true; c.drawImage(guess.image, X(-nx * CELL / 2), Y(ny * CELL / 2), nx * CELL * scale, ny * CELL * scale); }
  const used = i => guess.use === 'both' || guess.use === String(i), halo = '#f6f2e6';
  const [A, B] = place.tracks;
  c.globalAlpha = used(0) ? 1 : .3; stroke(c, [[0, Y(A.y)], [w, Y(A.y)]], INK, 2, [8, 6]); plane(c, w - 34, Y(A.y), 0, INK, 1.1); label(c, 'flight A', w - 60, Y(A.y) - 16, INK, 'right', halo);
  c.globalAlpha = used(1) ? 1 : .3; stroke(c, [[X(B.x), 0], [X(B.x), h]], INK, 2, [8, 6]); plane(c, X(B.x), 34, -Math.PI / 2, INK, 1.1); label(c, 'flight B', X(B.x) + 20, 34, INK, 'left', halo);
  c.globalAlpha = 1; stroke(c, [[14, h - 14], [14 + 1000 * scale, h - 14]], INK, 2); label(c, '1 km', 14, h - 27, INK, 'left', halo);
  if (!guess.grid) label(c, 'Comparing every spot…', w / 2, h - 22, INK, 'center', halo);
  const x = X(guess.x), y = Y(guess.y); c.beginPath(); c.arc(x, y, 13, 0, 2 * Math.PI); c.fillStyle = '#fff8'; c.fill(); c.lineWidth = 3; c.strokeStyle = RUST; c.stroke(); dot(c, x, y, 4.5, RUST);
  label(c, 'your guess', clamp(x, 50, w - 50), y > h - 50 ? y - 26 : y + 27, RUST, 'center', halo);
}
function drawFits(fits) {
  fits.forEach((fit, i) => {
    const canvas = $(`ex-fit-${i}`), s = surface(canvas); if (!s) return; const {c} = s;
    canvas.classList.toggle('unused', !(guess.use === 'both' || guess.use === String(i)));
    if (!fit) { label(c, 'No prediction from this spot', 12, 30); return; }
    // Fixed range per flight, so moving the guess moves the line and not the axis.
    const seen = fit.observed_frequencies_hz, lo = Math.min(...seen), hi = Math.max(...seen), a = frame(s, {x0: fit.times_s[0], x1: fit.times_s.at(-1), y0: lo - 14, y1: hi + 14, xUnit: 'seconds', yUnit: `Flight ${'AB'[i]}, Hz`});
    fit.times_s.forEach((t, k) => dot(c, a.x(t), a.y(seen[k]), 2.6, RUST));
    c.save(); c.beginPath(); c.rect(a.L, a.T, a.R - a.L, a.B - a.T); c.clip(); stroke(c, fit.times_s.map((t, k) => [a.x(t), a.y(fit.predicted_frequencies_hz[k])]), TEAL, 2.5); c.restore();
    label(c, `off by ${fit.rmse_hz.toFixed(1)} Hz`, a.R - 6, a.T + 14, fit.rmse_hz < 1 ? TEAL : RUST, 'right');
  });
}
function drawPlace() {
  drawMap(); const fits = place.fits(guess); drawFits(fits);
  const error = combine(...fits.map(f => f?.rmse_hz ?? 99)), away = Math.hypot(guess.x - place.truth.x, guess.y - place.truth.y), strong = document.createElement('strong'); strong.textContent = `${error.toFixed(1)} Hz`;
  let text;
  if (error < .8) text = guess.use === 'both' ? ` typical mismatch, which is about the noise in the measurements. This is ${away < 1000 ? metres(away) : `${(away / 1000).toFixed(1)} km`} from the true position. Two crossing flights leave one dark spot.`
    : ` typical mismatch. The curve fits here ${away > 600 ? 'too, but the true listener is on the other side of the track' : 'well'}. One straight flight sounds the same from either side, so there are two dark spots.`;
  else text = ` typical mismatch. ${guess.use === 'both' ? 'Rust points were measured. The teal line is what this spot should have heard.' : 'With one flight, look for two dark spots, mirrored across its track.'}`;
  $('ex-match').replaceChildren(strong, document.createTextNode(text));
}
function moveGuess(x, y) { const a = guess.axes, mx = a ? a.w / 2 / a.scale : EXT.x, my = a ? a.h / 2 / a.scale : EXT.y; guess.x = clamp(x, -Math.min(EXT.x, mx), Math.min(EXT.x, mx)); guess.y = clamp(y, -Math.min(EXT.y, my), Math.min(EXT.y, my)); drawPlace(); }
{
  const canvas = $('ex-map'); let held = false;
  const point = e => moveGuess((e.offsetX - guess.axes.w / 2) / guess.axes.scale, (guess.axes.h / 2 - e.offsetY) / guess.axes.scale);
  canvas.onpointerdown = e => { if (!guess.axes) return; held = true; canvas.classList.add('dragging'); try { canvas.setPointerCapture(e.pointerId); } catch { /* pointer already released */ } point(e); };
  canvas.onpointermove = e => { if (held) point(e); };
  canvas.onpointerup = canvas.onpointercancel = () => { held = false; canvas.classList.remove('dragging'); };
  canvas.onkeydown = e => { const step = e.shiftKey ? 400 : 80, d = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1]}[e.key]; if (d) { e.preventDefault(); moveGuess(guess.x + d[0] * step, guess.y + d[1] * step); } };
}
document.querySelectorAll('.ex-choice button').forEach(button => button.onclick = () => {
  guess.use = button.dataset.use; document.querySelectorAll('.ex-choice button').forEach(b => b.setAttribute('aria-pressed', b === button)); $('ex-best').textContent = guess.use === 'both' ? 'Go to the best match' : 'Go to a best match'; paintMap(); drawPlace();
});
$('ex-best').onclick = () => {
  if (!guess.grid) return;
  // With one flight the two mirrored spots tie, so alternate between them.
  const track = guess.use === '0' ? 'y' : 'x', line = guess.use === '0' ? place.tracks[0].y : place.tracks[1].x, side = guess[track] > line;
  const pool = guess.use === 'both' ? guess.grid.cells : guess.grid.cells.filter(cell => cell[track] > line !== side);
  const start = pool.reduce((a, b) => combine(...b.e) < combine(...a.e) ? b : a), found = settle(start); moveGuess(found.x, found.y);
};

// ---------------------------------------------------------------- Start
const resized = new ResizeObserver(entries => {
  const ids = new Set(entries.map(e => e.target.id));
  if (ids.has('ex-scene')) drawScene(); if (ids.has('ex-curve')) drawCurve(); if (ids.has('ex-spec')) drawSpectrogram(); if (ids.has('ex-slice')) drawSlice();
  if (ids.has('ex-map') || ids.has('ex-fit-0')) drawPlace();
});
for (const id of ['ex-scene', 'ex-curve', 'ex-spec', 'ex-slice', 'ex-map', 'ex-fit-0']) resized.observe($(id));
writeMaths();
whenNear($('ex-spec'), measure);
whenNear($('ex-map'), scoreMap);
