// Contrast of the film's live text (headline, caption) against every second
// frame, as the site shows them: the frame, darkened by the site's shade band
// where each text sits. Text shadows are ignored, so these are cautious
// figures. WCAG AA: 3:1 for the large headline, 4.5:1 for the caption.
//
//   node contrast.cjs <ffmpeg> <frames-dir>      (frames named wide-0000.png, tall-0000.png)
//
// The rectangles below are where each text falls in the video's own pixels.
// They come from measuring the live page at 1440x900 (wide cut) and 390x844
// (tall cut): each text's box mapped through the cover crop onto the frame.
// 'through' is the fraction of light the shade lets through at that height
// (from the gradient in src/components/hero-film.module.css and the grade's
// band in film.js). Re-measure and update both if the layout, the shade or
// the caption changes.
const path = require('path');
const { execFileSync } = require('child_process');
const [ff, dir] = process.argv.slice(2);
const lin = (c) => {
  c /= 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const L = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const white = L(0xff, 0xff, 0xff),
  mint = L(0xc9, 0xef, 0xdb),
  caption = L(0xe4, 0xe9, 0xff);
// [x, y, w, h] in video pixels, text luminance, light let through by the shade, needed ratio.
const cuts = {
  wide: {
    'Technology,': [485, 493, 464, 90, white, 0.382, 3],
    'with purpose.': [972, 493, 521, 90, mint, 0.382, 3],
    caption: [517, 614, 885, 31, caption, 0.353, 4.5],
  },
  tall: {
    'Technology,': [96, 859, 888, 93, white, 0.405, 3],
    'with purpose.': [96, 967, 888, 93, mint, 0.369, 3],
    caption: [190, 1083, 701, 96, caption, 0.366, 4.5],
  },
};
let ok = true;
for (const [cut, rects] of Object.entries(cuts))
  for (const [name, [x, y, w, h, fg, through, need]] of Object.entries(rects)) {
    let worst = { ratio: 99 };
    for (let i = 0; i < 348; i += 2) {
      const file = path.join(dir, `${cut}-${String(i).padStart(4, '0')}.png`);
      const raw = execFileSync(
        ff,
        [
          '-hide_banner',
          '-loglevel',
          'error',
          '-i',
          file,
          '-vf',
          `crop=${w}:${h}:${x}:${y},format=rgb24`,
          '-f',
          'rawvideo',
          '-',
        ],
        { maxBuffer: 1 << 24 },
      );
      const ls = [];
      for (let p = 0; p < raw.length; p += 3)
        ls.push(L(raw[p], raw[p + 1], raw[p + 2]) * through);
      ls.sort((a, b) => a - b);
      const bg = ls[Math.floor(ls.length * 0.95)];
      const ratio = (fg + 0.05) / (bg + 0.05);
      if (ratio < worst.ratio) worst = { ratio, frame: i, bg };
    }
    const pass = worst.ratio >= need;
    ok &&= pass;
    console.log(
      `${pass ? 'PASS' : 'FAIL'} ${cut.padEnd(4)} ${name.padEnd(13)} worst ${worst.ratio.toFixed(2)}:1 (needs ${need}:1) at ${(worst.frame / 24).toFixed(2)}s`,
    );
  }
process.exit(ok ? 0 : 1);
