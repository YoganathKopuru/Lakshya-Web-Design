// Fetch working-resolution originals for chosen candidates.
//   node originals.mjs <outDir> <source:id> ...
//   met:<objectID>  nasa:<nasa_id>  commons:<File:Title>
import fs from 'node:fs';
import path from 'node:path';

const UA =
  'ArchivalFilmResearch/1.0 (public-domain image search; generic client)';
const [outDir, ...items] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const get = async (url) => {
  for (let i = 0; i < 3; i++) {
    const r = await fetch(url, { headers: { 'User-Agent': UA } });
    if (r.ok) return r;
    await new Promise((res) => setTimeout(res, 1500 * (i + 1)));
  }
  throw new Error(`GET ${url} failed`);
};
const save = async (url, name) => {
  const buf = Buffer.from(await (await get(url)).arrayBuffer());
  fs.writeFileSync(path.join(outDir, name), buf);
  console.log(name, Math.round(buf.length / 1024), 'KB', url);
};
for (const item of items) {
  const [kind, ...rest] = item.split(':');
  const id = rest.join(':');
  if (kind === 'met') {
    const o = await (
      await get(
        `https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`,
      )
    ).json();
    if (!o.isPublicDomain) throw new Error(`met ${id} is not public domain`);
    await save(o.primaryImage, `met-${id}.jpg`);
  } else if (kind === 'nasa') {
    const files = (
      await (
        await get(`https://images-api.nasa.gov/asset/${encodeURIComponent(id)}`)
      ).json()
    ).collection.items.map((i) => i.href);
    const pick =
      files.find((f) => /~orig\.(jpe?g|png)$/i.test(f)) ||
      files.find((f) => /~large\.jpg$/i.test(f));
    await save(pick.replace(/^http:/, 'https:'), `nasa-${id}.jpg`);
  } else if (kind === 'commons') {
    const api = `https://commons.wikimedia.org/w/api.php?action=query&format=json&titles=${encodeURIComponent(id)}&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=3200`;
    const page = Object.values((await (await get(api)).json()).query.pages)[0];
    const info = page.imageinfo[0];
    const lic = info.extmetadata?.LicenseShortName?.value || '';
    if (!/public domain|cc0/i.test(lic))
      throw new Error(`${id} licence is ${lic}`);
    await save(info.thumburl, `commons-${page.pageid}.jpg`);
  }
}
