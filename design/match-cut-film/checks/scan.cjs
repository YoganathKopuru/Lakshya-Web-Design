// Run after rendering and before encoding:  node scan.cjs <ffmpeg> <frames-dir> <wide|tall>
// Scans every frame of a cut: flags frames with too few highlights, too
// much white, or a brightness jump against both neighbours.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const [ff, dir, cut] = process.argv.slice(2);
const files = fs
  .readdirSync(dir)
  .filter((f) => f.startsWith(cut + '-') && f.endsWith('.png'))
  .sort();
const stats = files.map((f) => {
  const b = execFileSync(
    ff,
    [
      '-hide_banner',
      '-loglevel',
      'error',
      '-i',
      path.join(dir, f),
      '-vf',
      'scale=240:135,format=rgb24',
      '-f',
      'rawvideo',
      '-',
    ],
    { maxBuffer: 1 << 24 },
  );
  let lit = 0,
    white = 0,
    mean = 0;
  for (let i = 0; i < b.length; i += 3) {
    const s = b[i] + b[i + 1] + b[i + 2];
    mean += s;
    if (s > 300) lit++;
    if (s > 690) white++;
  }
  const n = b.length / 3;
  return { f, lit: lit / n, white: white / n, mean: mean / n / 3 };
});
const bad = [];
stats.forEach((s, i) => {
  const prev = stats[i - 1],
    next = stats[i + 1];
  const jump =
    prev &&
    next &&
    Math.abs(s.mean - prev.mean) > 6 &&
    Math.abs(s.mean - next.mean) > 6;
  if (s.lit < 0.01 || s.white > 0.2 || jump)
    bad.push(
      `${s.f} lit=${(s.lit * 100).toFixed(1)}% white=${(s.white * 100).toFixed(1)}% mean=${s.mean.toFixed(1)}`,
    );
});
const maxStep = Math.max(
  ...stats.slice(1).map((s, i) => Math.abs(s.mean - stats[i].mean)),
);
console.log(
  `${cut}: ${files.length} frames, largest step in mean ${maxStep.toFixed(2)}, flagged ${bad.length}`,
);
bad.forEach((b) => console.log('  ' + b));
