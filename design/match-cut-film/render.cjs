// Renders "Instruments" in headless Chromium and encodes it.
//
//   node prep.mjs --cache <cache> --ffmpeg <ffmpeg>       (once)
//   node render.cjs stills --framing wide --frames 0,37,38 --cache <cache> --out <dir>
//   node render.cjs frames --framing wide --cache <cache> --out <dir> --ffmpeg <ffmpeg>
//   node render.cjs encode --framing wide --out <dir> --ffmpeg <ffmpeg>
//
// `frames` skips frames already on disk, so an interrupted run carries on.
// With --ffmpeg every frame is decoded and refused if it is black or white
// (what a GPU that is failing hands back). Run one renderer at a time.
'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require(
  require.resolve('@playwright/test', {
    paths: [path.resolve(__dirname, '../..')],
  }),
);

const [mode, ...rest] = process.argv.slice(2);
const args = {};
for (let i = 0; i < rest.length; i += 2) args[rest[i].slice(2)] = rest[i + 1];
const framing = args.framing || 'wide';
// The tall cut is 9:16 for phones, its circles at 80% so they sit inside
// the narrow screen with room either side.
const [width, height] = framing === 'wide' ? [1920, 1080] : [1080, 1920];
const radiusScale = framing === 'wide' ? 1 : 0.8;
const out = path.resolve(args.out || 'frames');
const cache = path.resolve(args.cache || path.join(__dirname, '.cache'));
const film = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'sources.json'), 'utf8'),
);
const FPS = film.fps;
const TOTAL = film.shots.reduce((n, s) => n + s.frames, 0);
const frameName = (i) => `${framing}-${String(i).padStart(4, '0')}.png`;

function looksRight(file) {
  const raw = execFileSync(
    args.ffmpeg,
    [
      '-hide_banner',
      '-loglevel',
      'error',
      '-i',
      file,
      '-vf',
      'scale=240:-2,format=rgb24',
      '-f',
      'rawvideo',
      '-',
    ],
    { maxBuffer: 1 << 24 },
  );
  let lit = 0;
  let white = 0;
  for (let i = 0; i < raw.length; i += 3) {
    const sum = raw[i] + raw[i + 1] + raw[i + 2];
    if (sum > 240) lit++;
    if (sum > 720) white++;
  }
  const total = raw.length / 3;
  return lit >= total * 0.003 && white <= total * 0.3;
}

function encode() {
  const ffmpeg = args.ffmpeg || 'ffmpeg';
  const name = framing === 'wide' ? 'instruments' : 'instruments-portrait';
  const target = path.resolve(
    args.dest || path.resolve(__dirname, '../../public'),
  );
  const video = path.join(target, `${name}.mp4`);
  execFileSync(
    ffmpeg,
    [
      '-hide_banner',
      '-loglevel',
      'error',
      '-y',
      '-framerate',
      String(FPS),
      '-i',
      path.join(out, `${framing}-%04d.png`),
      '-vf',
      'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv',
      '-c:v',
      'libx264',
      '-preset',
      'veryslow',
      '-crf',
      args.crf || '24',
      '-tune',
      'grain',
      '-profile:v',
      'high',
      '-level',
      '4.1',
      '-x264-params',
      'keyint=48',
      '-color_primaries',
      'bt709',
      '-color_trc',
      'bt709',
      '-colorspace',
      'bt709',
      '-color_range',
      'tv',
      '-an',
      '-movflags',
      '+faststart',
      video,
    ],
    { stdio: 'inherit' },
  );
  // The poster is the opening frame itself.
  execFileSync(ffmpeg, [
    '-hide_banner',
    '-loglevel',
    'error',
    '-y',
    '-i',
    path.join(out, frameName(0)),
    '-c:v',
    'libwebp',
    '-quality',
    '86',
    '-compression_level',
    '6',
    path.join(target, `${name}.webp`),
  ]);
  console.log('encoded', video, fs.statSync(video).size, 'bytes');
}

async function main() {
  if (mode === 'encode') return encode();
  fs.mkdirSync(out, { recursive: true });
  const prepared = JSON.parse(
    fs.readFileSync(path.join(cache, 'prepared.json'), 'utf8'),
  );
  const browser = await chromium.launch({
    args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu'],
  });
  const page = await browser.newPage();
  page.on('console', (m) => console.log('[page]', m.text()));
  // Everything is served from one made-up origin, so the photographs can be
  // used as WebGL textures.
  await page.route('http://film.local/**', (route) => {
    const p = new URL(route.request().url()).pathname.slice(1);
    const file = p.startsWith('prepared/')
      ? path.join(cache, p)
      : path.join(__dirname, p);
    if (p === 'index.html')
      return route.fulfill({
        contentType: 'text/html',
        body: '<canvas id="c"></canvas><script src="film.js"></script>',
      });
    if (!fs.existsSync(file)) return route.fulfill({ status: 404, body: '' });
    return route.fulfill({ path: file });
  });
  await page.goto('http://film.local/index.html');
  const samples = Number(args.samples || 8);
  await page.evaluate(
    async (o) => {
      window.film = await createFilm(document.getElementById('c'), o);
    },
    { width, height, film, prepared, samples, radiusScale },
  );
  const jobs =
    mode === 'stills'
      ? String(args.frames)
          .split(',')
          .map(Number)
          .map((n) => ({
            n,
            file: `${framing}-f${String(n).padStart(4, '0')}.png`,
          }))
      : Array.from({ length: TOTAL }, (_, n) => ({
          n,
          file: frameName(n),
        })).filter((j) => !fs.existsSync(path.join(out, j.file)));
  const begun = Date.now();
  let done = 0;
  for (const job of jobs) {
    const { url } = await page.evaluate((n) => window.film.render(n), job.n);
    const target = path.join(out, job.file);
    fs.writeFileSync(
      `${target}.part`,
      Buffer.from(url.split(',')[1], 'base64'),
    );
    if (args.ffmpeg && mode === 'frames' && !looksRight(`${target}.part`)) {
      fs.unlinkSync(`${target}.part`);
      throw new Error(`Frame ${job.n} looks corrupt`);
    }
    fs.renameSync(`${target}.part`, target);
    done++;
    if (mode === 'stills' || done % 48 === 0 || done === jobs.length)
      console.log(
        `${done}/${jobs.length} frame ${job.n} (${((Date.now() - begun) / done / 1000).toFixed(2)}s each)`,
      );
  }
  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
