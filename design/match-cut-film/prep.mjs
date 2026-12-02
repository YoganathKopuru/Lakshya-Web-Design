// Fetches every source image named in sources.json from its library,
// checks it is the expected public-domain file at the expected size, and
// prepares a working copy whose matched circle is at most 720 px in radius
// (enough for the largest frame), with its mean brightness inside the
// circle for exposure matching.
//
//   node prep.mjs --cache <dir> --ffmpeg <ffmpeg>
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = {};
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i += 2) args[argv[i].slice(2)] = argv[i + 1];
const cache = path.resolve(args.cache || path.join(here, '.cache'));
const ffmpeg = args.ffmpeg || 'ffmpeg';
const UA =
  'ArchivalFilmResearch/1.0 (public-domain image fetch; generic client)';
const MAX_RADIUS = 720;

const film = JSON.parse(
  fs.readFileSync(path.join(here, 'sources.json'), 'utf8'),
);
fs.mkdirSync(path.join(cache, 'originals'), { recursive: true });
fs.mkdirSync(path.join(cache, 'prepared'), { recursive: true });

const get = async (url) => {
  for (let i = 0; i < 3; i++) {
    const r = await fetch(url, { headers: { 'User-Agent': UA } });
    if (r.ok) return r;
    await new Promise((res) => setTimeout(res, 1500 * (i + 1)));
  }
  throw new Error(`GET ${url} failed`);
};

async function sourceUrl({ kind, id, width, max }) {
  if (kind === 'met') {
    const o = await (
      await get(
        `https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`,
      )
    ).json();
    if (!o.isPublicDomain)
      throw new Error(`The Met ${id} is not public domain`);
    return o.primaryImage;
  }
  if (kind === 'si') {
    // Smithsonian Open Access (CC0); the record's licence was checked when
    // the image was chosen (its API needs a key, its image service does not).
    return `https://ids.si.edu/ids/deliveryService?id=${id}&max=${max}`;
  }
  if (kind === 'nasa') {
    const files = (
      await (
        await get(`https://images-api.nasa.gov/asset/${encodeURIComponent(id)}`)
      ).json()
    ).collection.items.map((i) => i.href);
    const orig = files.find((f) => /~orig\.(jpe?g|png)$/i.test(f));
    if (!orig) throw new Error(`NASA ${id} has no original`);
    return orig.replace(/^http:/, 'https:');
  }
  if (kind === 'commons') {
    const api =
      'https://commons.wikimedia.org/w/api.php?action=query&format=json' +
      `&titles=${encodeURIComponent(id)}&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=${width}`;
    const page = Object.values((await (await get(api)).json()).query.pages)[0];
    const info = page.imageinfo[0];
    const licence = info.extmetadata?.LicenseShortName?.value || '';
    if (!/public domain|cc0/i.test(licence))
      throw new Error(`${id}: licence is ${licence}`);
    return info.thumburl;
  }
  throw new Error(`Unknown source kind ${kind}`);
}

function dimensions(file) {
  try {
    execFileSync(ffmpeg, ['-hide_banner', '-i', file], {
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (e) {
    return e.stderr
      .toString()
      .match(/, (\d{2,5})x(\d{2,5})/)
      .slice(1)
      .map(Number);
  }
  throw new Error(`Could not read ${file}`);
}

const prepared = [];
for (const shot of film.shots) {
  const original = path.join(cache, 'originals', `${shot.id}.jpg`);
  if (!fs.existsSync(original)) {
    const url = await sourceUrl(shot.source);
    fs.writeFileSync(
      original,
      Buffer.from(await (await get(url)).arrayBuffer()),
    );
    console.log(`fetched ${shot.id} from ${url}`);
  }
  const [w, h] = dimensions(original);
  const [ew, eh] = shot.source.size;
  if (w !== ew || h !== eh)
    throw new Error(
      `${shot.id}: expected ${ew}x${eh}, got ${w}x${h}; the circle data would not fit`,
    );
  const scale = Math.min(
    1,
    MAX_RADIUS / Math.max(shot.circle.rx, shot.circle.ry),
  );
  const pw = Math.round(w * scale);
  const ph = Math.round(h * scale);
  const file = path.join(cache, 'prepared', `${shot.id}.png`);
  execFileSync(ffmpeg, [
    '-hide_banner',
    '-loglevel',
    'error',
    '-y',
    '-i',
    original,
    '-vf',
    `scale=${pw}:${ph}:flags=lanczos,format=rgb24`,
    '-update',
    '1',
    file,
  ]);
  // Mean linear luminance inside the circle, from a small copy.
  const sw = 256;
  const sh = Math.round((ph / pw) * sw);
  const raw = execFileSync(
    ffmpeg,
    [
      '-hide_banner',
      '-loglevel',
      'error',
      '-i',
      file,
      '-vf',
      `scale=${sw}:${sh},format=rgb24`,
      '-f',
      'rawvideo',
      '-',
    ],
    { maxBuffer: 1 << 24 },
  );
  const k = sw / w;
  const lin = (c) =>
    (c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  let sum = 0;
  let n = 0;
  for (let y = 0; y < sh; y++)
    for (let x = 0; x < sw; x++) {
      const dx = (x - shot.circle.cx * k) / (shot.circle.rx * k);
      const dy = (y - shot.circle.cy * k) / (shot.circle.ry * k);
      if (dx * dx + dy * dy > 0.9) continue;
      const i = (y * sw + x) * 3;
      sum +=
        0.2126 * lin(raw[i]) +
        0.7152 * lin(raw[i + 1]) +
        0.0722 * lin(raw[i + 2]);
      n++;
    }
  prepared.push({
    id: shot.id,
    file: `prepared/${shot.id}.png`,
    size: [pw, ph],
    circle: {
      cx: shot.circle.cx * scale,
      cy: shot.circle.cy * scale,
      rx: shot.circle.rx * scale,
      ry: shot.circle.ry * scale,
    },
    luminance: sum / n,
  });
  console.log(
    `${shot.id}: ${w}x${h} -> ${pw}x${ph}, mean luminance in circle ${(sum / n).toFixed(3)}`,
  );
}
fs.writeFileSync(
  path.join(cache, 'prepared.json'),
  JSON.stringify(prepared, null, 2),
);
