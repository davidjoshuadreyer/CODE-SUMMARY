/** Closed-form flyby maths shared by the explainer and the curve readings.
 * Straight, level, constant-speed pass; stationary listener; still air.
 * Time zero is the moment the aircraft is closest, on the aircraft's own clock.
 */
export const SOUND_SPEED = 343;

/** Everything that is true about the sound reaching the listener at `heardAt`. */
export function passAt(heardAt, {speed, distance, tone, soundSpeed = SOUND_SPEED}) {
  const c = soundSpeed, v = speed, d = distance, T = heardAt;
  if (!(v >= 0 && v < c && d > 0 && tone > 0)) throw Error('Use a subsonic speed, a positive distance and a positive tone.');
  // Solve heardAt = emitted + sqrt((v·emitted)² + d²) / c for the earlier root.
  const a = c * c - v * v, b = c * c * T;
  const emitted = (b - Math.sqrt(b * b - a * (b * T - d * d))) / a;
  const along = v * emitted, range = Math.hypot(along, d);
  const radial = v * along / range; // positive while moving away
  return {heardAt: T, emitted, along, range, radial, delay: range / c, planeNow: v * T, heard: tone / (1 + radial / c)};
}

/** The two pitches the curve levels off at, and its slope as the closest sound arrives. */
export function curveShape({speed, distance, tone, soundSpeed = SOUND_SPEED}) {
  const beta = speed / soundSpeed;
  return {high: tone / (1 - beta), low: tone / (1 + beta), slope: -tone * speed * speed / (soundSpeed * distance), closestHeardAt: distance / soundSpeed};
}

/** Run the calculation backwards: speed from the two levels, distance from the slope. */
export function readBackwards({high, low, slope, soundSpeed = SOUND_SPEED}) {
  const speed = soundSpeed * (high - low) / (high + low), tone = 2 * high * low / (high + low);
  return {speed, tone, distance: tone * speed * speed / (soundSpeed * Math.abs(slope))};
}

/** Vertex of a parabola through three neighbouring dB values, in bins from the middle one. */
export function parabolaPeak(left, middle, right) {
  const curvature = left - 2 * middle + right;
  if (!(curvature < 0)) return {shift: 0, height: middle};
  const shift = Math.max(-.5, Math.min(.5, .5 * (left - right) / curvature));
  return {shift, height: middle - .25 * (left - right) * shift};
}

const shapeRatio = (time, tc, tau, beta) => {
  const x = (time - tc) / tau + beta, y = (x - beta * Math.sqrt(x * x + 1 - beta * beta)) / (1 - beta * beta);
  return 1 / (1 + beta * y / Math.sqrt(1 + y * y));
};
function shapeError(t, f, tc, tau, beta) {
  let top = 0, bottom = 0;
  const r = t.map(v => shapeRatio(v, tc, tau, beta));
  for (let i = 0; i < t.length; i++) { top += r[i] * f[i]; bottom += r[i] * r[i]; }
  const tone = top / bottom;
  let sum = 0;
  for (let i = 0; i < t.length; i++) sum += (f[i] - tone * r[i]) ** 2;
  return Math.sqrt(sum / t.length);
}

/** Physical readings from a fitted curve (see fitDopplerShape in detection.js), with
 * the range of values that fit almost as well: every speed is re-fitted, and those
 * whose error stays within 15% of the best set the range. Not a confidence interval.
 */
export function readCurve(times, frequencies, fit, soundSpeed = SOUND_SPEED) {
  const every = Math.max(1, Math.ceil(times.length / 80)), t = [], f = [];
  for (let i = 0; i < times.length; i += every) { t.push(times[i]); f.push(frequencies[i]); }
  const refit = (beta, start) => {
    let point = start, error = shapeError(t, f, ...point, beta), step = 4;
    for (let k = 0; k < 40 && step > .02; k++) {
      let better = false;
      for (const [dc, dt] of [[step, 0], [-step, 0], [0, step], [0, -step]]) {
        const next = [point[0] + dc, point[1] + dt];
        if (next[1] < .5) continue;
        const e = shapeError(t, f, ...next, beta);
        if (e < error) { error = e; point = next; better = true; }
      }
      if (!better) step *= .5;
    }
    return {beta, error, point};
  };
  const best = refit(fit.beta, [fit.closest_arrival_s, fit.tau_s]);
  // A floor keeps a near-perfect fit from claiming an impossibly narrow range.
  const limit = Math.max(best.error * 1.15, best.error + .02);
  const accepted = [best];
  for (const direction of [-1, 1]) {
    let from = best.point, step = .004;
    for (let beta = fit.beta + direction * step; beta > .02 && beta < .86; beta += direction * step) {
      const next = refit(beta, from);
      // The first rejected value is kept too, so the range errs on the wide side.
      accepted.push(next); from = next.point; step = Math.min(.04, step * 1.3);
      if (next.error > limit) break;
    }
  }
  const range = values => [Math.min(...values), Math.max(...values)];
  const speed = soundSpeed * fit.beta, distance = speed * fit.tau_s;
  const speedRange = range(accepted.map(a => soundSpeed * a.beta)), distanceRange = range(accepted.map(a => soundSpeed * a.beta * a.point[1]));
  const swing = fit.f0_hz / (1 - fit.beta) - fit.f0_hz / (1 + fit.beta);
  const model = fit.frequencies_hz;
  return {speed, distance, tone: fit.f0_hz, closestHeardAt: fit.closest_arrival_s, speedRange, distanceRange,
    captured: Math.max(0, Math.min(1, (model[0] - model[model.length - 1]) / swing)),
    // Beyond a factor of two between the ends, a single number would mislead.
    speedLoose: speedRange[1] > 2 * speedRange[0], distanceLoose: distanceRange[1] > 2 * distanceRange[0]};
}
