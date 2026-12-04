// pick.mjs <sheet.txt> <index.json> <indices...>: titles and licences
import fs from 'node:fs';
const [sheet, json, ...want] = process.argv.slice(2);
const files = Object.fromEntries(
  fs
    .readFileSync(sheet, 'utf8')
    .trim()
    .split('\n')
    .map((l) => l.split(' ')),
);
const m = JSON.parse(fs.readFileSync(json, 'utf8'));
const byFile = {};
for (const [k, o] of Object.entries(m)) byFile[o.file] = [k, o];
for (const i of want) {
  const e = byFile[files[i]];
  if (!e) {
    console.log(i, '?');
    continue;
  }
  const [k, o] = e;
  console.log(
    [
      i,
      k.slice(0, 60),
      (o.title || '').replace(/^File:/, '').slice(0, 90),
      (o.date || '').slice(0, 24),
      (o.artist || o.culture || o.center || '').toString().slice(0, 40),
      (o.licence || '').slice(0, 30),
      o.size || '',
      o.flagged ? 'FLAGGED' : '',
      (o.credit || '').slice(0, 60),
    ].join(' | '),
  );
}
