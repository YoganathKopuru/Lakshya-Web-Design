// Scans rays from a centre outward and reports where the object ends
// (where pixels become the flat museum backdrop).
import { execFileSync } from 'node:child_process';
const [ff, file, W, H, cx, cy] = process.argv
  .slice(2)
  .map((v, i) => (i < 2 ? v : Number(v)));
const raw = execFileSync(
  ff,
  [
    '-hide_banner',
    '-loglevel',
    'error',
    '-i',
    file,
    '-f',
    'rawvideo',
    '-pix_fmt',
    'rgb24',
    '-',
  ],
  { maxBuffer: 1 << 27 },
);
const px = (x, y) => {
  const i = (Math.round(y) * W + Math.round(x)) * 3;
  return [raw[i], raw[i + 1], raw[i + 2]];
};
// Backdrop colour from the image corner.
const bg = px(40, H - 40);
const isBg = (c) =>
  Math.abs(c[0] - bg[0]) + Math.abs(c[1] - bg[1]) + Math.abs(c[2] - bg[2]) <
    30 && Math.max(...c) - Math.min(...c) < 18;
const hits = [];
for (let a = 0; a < 360; a += 15) {
  const t = (a * Math.PI) / 180;
  let r = 300;
  // Walk out until 12 consecutive backdrop pixels.
  let run = 0;
  for (; r < 2000; r++) {
    const x = cx + Math.cos(t) * r,
      y = cy + Math.sin(t) * r;
    if (x < 0 || y < 0 || x >= W || y >= H) break;
    if (isBg(px(x, y))) {
      if (++run >= 12) {
        r -= 12;
        break;
      }
    } else run = 0;
  }
  hits.push([a, r, cx + Math.cos(t) * r, cy + Math.sin(t) * r]);
}
console.log('backdrop', bg.join(','));
console.log(hits.map(([a, r]) => `${a}:${r}`).join(' '));
// Least-squares circle through the edge points (algebraic fit), skipping
// the top where the suspension ring sits.
const pts = hits
  .filter(([a]) => !(a > 225 && a < 315))
  .map(([, , x, y]) => [x, y]);
let sx = 0,
  sy = 0,
  sxx = 0,
  syy = 0,
  sxy = 0,
  sxxx = 0,
  syyy = 0,
  sxyy = 0,
  sxxy = 0;
for (const [x, y] of pts) {
  sx += x;
  sy += y;
  sxx += x * x;
  syy += y * y;
  sxy += x * y;
  sxxx += x ** 3;
  syyy += y ** 3;
  sxyy += x * y * y;
  sxxy += x * x * y;
}
const n = pts.length;
const A = [
  [sxx, sxy, sx],
  [sxy, syy, sy],
  [sx, sy, n],
];
const b = [-(sxxx + sxyy), -(sxxy + syyy), -(sxx + syy)];
const det = (m) =>
  m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
  m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
  m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
const D = det(A);
const col = (i) => A.map((row, r) => row.map((v, c) => (c === i ? b[r] : v)));
const [Dd, Ee, Ff] = [0, 1, 2].map((i) => det(col(i)) / D);
const fx = -Dd / 2,
  fy = -Ee / 2;
console.log(
  JSON.stringify({
    cx: +fx.toFixed(1),
    cy: +fy.toFixed(1),
    r: +Math.sqrt(fx * fx + fy * fy - Ff).toFixed(1),
  }),
);
