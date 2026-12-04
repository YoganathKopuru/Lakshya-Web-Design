// Search Wikimedia Commons files and keep only those whose licence metadata
// says public domain (or CC0). Saves 640 px previews with provenance.
//   node commons.mjs <outDir> <query> [<query> ...]
import fs from 'node:fs';
import path from 'node:path';

const UA =
  'ArchivalFilmResearch/1.0 (public-domain image search; generic client)';
const [outDir, ...queries] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const get = async (url) => {
  for (let i = 0; i < 3; i++) {
    const r = await fetch(url, { headers: { 'User-Agent': UA } });
    if (r.ok) return r;
    await new Promise((res) => setTimeout(res, 1500 * (i + 1)));
  }
  throw new Error(`GET ${url} failed`);
};
const strip = (html = '') =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
const file = path.join(outDir, 'commons.json');
const index = fs.existsSync(file)
  ? JSON.parse(fs.readFileSync(file, 'utf8'))
  : {};
for (const q of queries) {
  const api =
    'https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search' +
    `&gsrsearch=${encodeURIComponent(q)}&gsrnamespace=6&gsrlimit=24` +
    '&prop=imageinfo&iiprop=url|size|extmetadata|mime&iiurlwidth=640';
  const s = await (await get(api)).json();
  let kept = 0;
  for (const page of Object.values(s.query?.pages || {})) {
    const info = page.imageinfo?.[0];
    if (!info || !/jpeg|png|tiff/.test(info.mime)) continue;
    const m = info.extmetadata || {};
    const licence = `${m.LicenseShortName?.value || ''} ${m.License?.value || ''}`;
    if (!/public domain|^\s*pd|cc0/i.test(licence)) continue;
    const key = page.title;
    if (index[key]) continue;
    const name = `commons-${page.pageid}.jpg`;
    try {
      const img = await get(info.thumburl);
      fs.writeFileSync(
        path.join(outDir, name),
        Buffer.from(await img.arrayBuffer()),
      );
    } catch {
      continue;
    }
    index[key] = {
      query: q,
      file: name,
      title: page.title,
      description: strip(m.ImageDescription?.value).slice(0, 300),
      date: strip(m.DateTimeOriginal?.value),
      artist: strip(m.Artist?.value),
      credit: strip(m.Credit?.value).slice(0, 200),
      licence: licence.trim(),
      original: info.url,
      size: `${info.width}x${info.height}`,
      page: info.descriptionurl,
    };
    kept++;
  }
  console.log(
    `${q}: ${Object.keys(s.query?.pages || {}).length} files, ${kept} public-domain previews saved`,
  );
  fs.writeFileSync(file, JSON.stringify(index, null, 2));
  await new Promise((res) => setTimeout(res, 600));
}
fs.writeFileSync(file, JSON.stringify(index, null, 2));
