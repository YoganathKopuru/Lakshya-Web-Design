// Search the NASA Image and Video Library and save small previews with
// provenance. NASA imagery is generally not subject to US copyright; items
// whose description credits another agency or a photographer outside NASA
// are flagged so they can be left out.
//   node nasa.mjs <outDir> <query> [<query> ...]
import fs from 'node:fs';
import path from 'node:path';

const UA = 'ArchivalFilmResearch/1.0 (public-domain image search)';
const [outDir, ...queries] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const get = async (url) => {
  for (let i = 0; i < 3; i++) {
    const r = await fetch(url, { headers: { 'User-Agent': UA } });
    if (r.ok) return r;
    await new Promise((res) => setTimeout(res, 800 * (i + 1)));
  }
  throw new Error(`GET ${url} failed`);
};
const file = path.join(outDir, 'nasa.json');
const index = fs.existsSync(file)
  ? JSON.parse(fs.readFileSync(file, 'utf8'))
  : {};
const outside =
  /ESA|JAXA|Roscosmos|Getty|AP Photo|Reuters|courtesy of|©|copyright/i;
for (const q of queries) {
  const s = await (
    await get(
      `https://images-api.nasa.gov/search?q=${encodeURIComponent(q)}&media_type=image&page_size=18`,
    )
  ).json();
  let kept = 0;
  for (const item of s.collection.items.slice(0, 18)) {
    const d = item.data[0];
    const id = d.nasa_id;
    if (index[id]) continue;
    const thumb = (item.links || []).find((l) => l.rel === 'preview')?.href;
    if (!thumb) continue;
    const name = `nasa-${id.replace(/[^\w.-]/g, '_')}.jpg`;
    const img = await get(thumb);
    fs.writeFileSync(
      path.join(outDir, name),
      Buffer.from(await img.arrayBuffer()),
    );
    const text = `${d.description || ''} ${d.photographer || ''} ${d.secondary_creator || ''}`;
    index[id] = {
      query: q,
      file: name,
      title: d.title,
      date: d.date_created,
      center: d.center,
      credit: d.photographer || d.secondary_creator || '',
      flagged: outside.test(text),
      page: `https://images.nasa.gov/details/${encodeURIComponent(id)}`,
      licence:
        'NASA Image and Video Library; NASA media is generally not subject to US copyright',
    };
    kept++;
  }
  console.log(
    `${q}: ${s.collection.metadata.total_hits} found, ${kept} previews saved`,
  );
}
fs.writeFileSync(file, JSON.stringify(index, null, 2));
