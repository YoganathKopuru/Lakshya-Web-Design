// Finds the dominant circle in an image near a hint, with a gradient Hough
// transform on a downscaled copy, then writes an overlay for checking.
//   node circle.mjs <ffmpeg> <image> <cx> <cy> <r> <slack> <overlay.png>
// cx, cy, r: the hint as fractions of the image width (cy of height, r of
// the shorter side); slack: how far (fraction of r) the answer may move.
import { execFileSync } from 'node:child_process';

const [ff, image, hx, hy, hr, slackArg, overlay] = process.argv.slice(2);
const size = (() => {
  try {
    execFileSync(ff, ['-hide_banner', '-i', image], {
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (e) {
    return e.stderr
      .toString()
      .match(/, (\d{3,5})x(\d{3,5})/)
      .slice(1)
      .map(Number);
  }
})();
const [W, H] = size;
const S = 700 / Math.max(W, H);
const w = Math.round(W * S);
const h = Math.round(H * S);
const gray = execFileSync(
  ff,
  [
    '-hide_banner',
    '-loglevel',
    'error',
    '-i',
    image,
    '-vf',
    `scale=${w}:${h},format=gray`,
    '-f',
    'rawvideo',
    '-',
  ],
  { maxBuffer: 1 << 26 },
);
const px = (x, y) => gray[y * w + x];
const cx0 = hx * w;
const cy0 = hy * h;
const r0 = hr * Math.min(w, h);
const slack = Number(slackArg) * r0;
const rMin = Math.max(8, Math.floor(r0 - slack));
const rMax = Math.ceil(r0 + slack);
// Votes in a 3D accumulator over the allowed window.
const x0 = Math.floor(cx0 - slack),
  y0 = Math.floor(cy0 - slack);
const span = Math.ceil(2 * slack) + 1;
const nr = rMax - rMin + 1;
const acc = new Float32Array(span * span * nr);
for (let y = 1; y < h - 1; y++)
  for (let x = 1; x < w - 1; x++) {
    const gx =
      px(x + 1, y - 1) +
      2 * px(x + 1, y) +
      px(x + 1, y + 1) -
      px(x - 1, y - 1) -
      2 * px(x - 1, y) -
      px(x - 1, y + 1);
    const gy =
      px(x - 1, y + 1) +
      2 * px(x, y + 1) +
      px(x + 1, y + 1) -
      px(x - 1, y - 1) -
      2 * px(x, y - 1) -
      px(x + 1, y - 1);
    const mag = Math.hypot(gx, gy);
    if (mag < 60) continue;
    const ux = gx / mag,
      uy = gy / mag;
    const d = Math.hypot(x - cx0, y - cy0);
    if (d < rMin - slack || d > rMax + slack) continue;
    for (let r = rMin; r <= rMax; r++)
      for (const s of [-1, 1]) {
        const cx = Math.round(x + s * ux * r) - x0;
        const cy = Math.round(y + s * uy * r) - y0;
        if (cx < 0 || cy < 0 || cx >= span || cy >= span) continue;
        acc[(cy * span + cx) * nr + (r - rMin)] += Math.min(mag, 400) / 400;
      }
  }
let best = { v: -1 };
for (let cy = 0; cy < span; cy++)
  for (let cx = 0; cx < span; cx++)
    for (let ri = 0; ri < nr; ri++) {
      // Normalise by circumference so large circles do not win by size.
      const v = acc[(cy * span + cx) * nr + ri] / (rMin + ri);
      if (v > best.v) best = { v, cx: cx + x0, cy: cy + y0, r: rMin + ri };
    }
const out = {
  cx: best.cx / S,
  cy: best.cy / S,
  r: best.r / S,
  score: best.v,
  size: [W, H],
};
console.log(
  JSON.stringify({
    cx: +out.cx.toFixed(1),
    cy: +out.cy.toFixed(1),
    r: +out.r.toFixed(1),
    score: +out.score.toFixed(3),
    size: out.size,
  }),
);
// Overlay: the found circle in mint on the downscaled image.
const expr = (c) =>
  `if(lt(abs(hypot(X-${best.cx},Y-${best.cy})-${best.r}),1.6),${c},${c === 255 ? 'g' : c === 210 ? 'r' : 'b'}(X,Y))`;
execFileSync(ff, [
  '-hide_banner',
  '-loglevel',
  'error',
  '-y',
  '-i',
  image,
  '-vf',
  `scale=${w}:${h},format=rgb24,geq=r='if(lt(abs(hypot(X-${best.cx}\\,Y-${best.cy})-${best.r})\\,1.6)\\,70\\,r(X\\,Y))':g='if(lt(abs(hypot(X-${best.cx}\\,Y-${best.cy})-${best.r})\\,1.6)\\,230\\,g(X\\,Y))':b='if(lt(abs(hypot(X-${best.cx}\\,Y-${best.cy})-${best.r})\\,1.6)\\,180\\,b(X\\,Y))'`,
  '-update',
  '1',
  overlay,
]);
void expr;
