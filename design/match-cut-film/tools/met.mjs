// Search The Met Collection API, keep only objects it marks public domain
// (CC0), record provenance and fetch small previews for a contact sheet.
//   node met.mjs <outDir> <query> [<query> ...]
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
const index = fs.existsSync(path.join(outDir, 'met.json'))
  ? JSON.parse(fs.readFileSync(path.join(outDir, 'met.json'), 'utf8'))
  : {};
for (const q of queries) {
  const s = await (
    await get(
      `https://collectionapi.metmuseum.org/public/collection/v1.1/search?q=${encodeURIComponent(q)}&hasImages=true&limit=24`,
    )
  ).json();
  let kept = 0;
  for (const id of s.objectIDs || []) {
    if (index[id]) continue;
    const o = await (
      await get(
        `https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`,
      )
    ).json();
    if (!o.isPublicDomain || !o.primaryImageSmall) continue;
    const file = `met-${id}.jpg`;
    const img = await get(o.primaryImageSmall);
    fs.writeFileSync(
      path.join(outDir, file),
      Buffer.from(await img.arrayBuffer()),
    );
    index[id] = {
      query: q,
      file,
      title: o.title,
      date: o.objectDate,
      culture: o.culture || o.country || '',
      artist: o.artistDisplayName || '',
      image: o.primaryImage,
      page: o.objectURL,
      licence: 'The Met Open Access, CC0 (isPublicDomain: true)',
    };
    kept++;
    await new Promise((res) => setTimeout(res, 120));
  }
  console.log(`${q}: ${s.total} found, ${kept} public-domain previews saved`);
}
fs.writeFileSync(path.join(outDir, 'met.json'), JSON.stringify(index, null, 2));
