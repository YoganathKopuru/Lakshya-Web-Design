// Run:  node flash.cjs <ffmpeg> <frames-dir> <wide|tall> [fps]
// WCAG 2.3.1-style general-flash check on rendered frames: a flash is a
// pair of opposing changes in relative luminance of 0.1 or more where the
// darker state is below 0.8. Fails if any one-second window holds more than
// three flashes. Measured over the whole frame and over the centre (the
// circle), since a flash only counts if it covers a large area.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const [ff, dir, cut, fpsArg] = process.argv.slice(2);
const fps = Number(fpsArg || 24);
const lin = (c) => {
  c /= 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const files = fs
  .readdirSync(dir)
  .filter((f) => f.startsWith(cut + '-') && f.endsWith('.png'))
  .sort();
const series = { frame: [], centre: [] };
for (const f of files) {
  const raw = execFileSync(
    ff,
    [
      '-hide_banner',
      '-loglevel',
      'error',
      '-i',
      path.join(dir, f),
      '-vf',
      'scale=96:-2,format=rgb24',
      '-f',
      'rawvideo',
      '-',
    ],
    { maxBuffer: 1 << 22 },
  );
  const w = 96,
    h = raw.length / 3 / w;
  let all = 0,
    n = 0,
    mid = 0,
    m = 0;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 3;
      const L =
        0.2126 * lin(raw[i]) +
        0.7152 * lin(raw[i + 1]) +
        0.0722 * lin(raw[i + 2]);
      all += L;
      n++;
      const r = Math.hypot(
        (x - w / 2) / Math.min(w, h),
        (y - h / 2) / Math.min(w, h),
      );
      if (r < 0.36) {
        mid += L;
        m++;
      }
    }
  series.frame.push(all / n);
  series.centre.push(mid / m);
}
for (const [name, L] of Object.entries(series)) {
  // Transitions between local extremes.
  const changes = [];
  let anchor = 0;
  for (let i = 1; i < L.length; i++) {
    const d = L[i] - L[anchor];
    if (Math.abs(d) >= 0.1 && Math.min(L[i], L[anchor]) < 0.8) {
      changes.push({ i, dir: Math.sign(d) });
      anchor = i;
    } else if ((d > 0 && L[i] > L[anchor]) || (d < 0 && L[i] < L[anchor])) {
      /* keep anchor at extreme */
    }
  }
  const flashes = [];
  for (let k = 1; k < changes.length; k++)
    if (changes[k].dir !== changes[k - 1].dir) flashes.push(changes[k].i);
  let worst = 0;
  for (const t of flashes)
    worst = Math.max(
      worst,
      flashes.filter((u) => u >= t && u < t + fps).length,
    );
  const maxStep = Math.max(...L.slice(1).map((v, i) => Math.abs(v - L[i])));
  console.log(
    `${cut} ${name.padEnd(6)}: ${changes.length} large changes, ${flashes.length} flashes, worst ${worst} in any second (limit 3), largest single step ${maxStep.toFixed(3)} -> ${worst <= 3 ? 'PASS' : 'FAIL'}`,
  );
}
