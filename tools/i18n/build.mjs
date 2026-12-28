// Builds js/i18n/fil/topics/<topic id>.json from the translator files in i18n/fil/*.json.
// Usage: node tools/i18n/build.mjs [--check i18n/fil/p1-unit1.json]   (--check validates one file and writes nothing)
// i18n/fil/catalog.json (level and topic titles, English -> Filipino) is not built: the site fetches it as is.
// Each output entry is key -> [hash of current English, Filipino]. The browser drops an entry whose hash no longer
// matches the English, so a later English edit falls back to English instead of showing a stale translation.
import fs from 'fs';
import path from 'path';
import { walk, hash } from './walk.mjs';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const { TOPICS } = await import(ROOT + '/js/content/index.js');
const en = {};
for (const [tid, t] of Object.entries(TOPICS)) for (const [p, s] of walk(t, '', [])) en[tid + '|' + p] = s;
const tokens = s => [
  ...(s.match(/\{[^}]*\}/g) || []),
  ...(s.match(/\[\[[^\]]*\]\]/g) || []),
  ...(s.match(/<\/?([a-z0-9]+)/gi) || []).map(x => x.toLowerCase()),
  ...(s.match(/\*\*/g) || []),
].sort().join(' ');
const nums = s => (s.replace(/<[^>]*>/g, '').match(/\d+(?:[.,]\d+)*/g) || []).sort().join(' ');
const args = process.argv.slice(2);
const check = args[0] === '--check' ? args[1] : null;
const files = check ? [check] : fs.readdirSync(ROOT + '/i18n/fil').filter(f => f.endsWith('.json') && f !== 'catalog.json').map(f => 'i18n/fil/' + f);
const out = {}; let ok = 0, bad = 0, warn = 0, missing = 0;
for (const f of files) {
  const tr = JSON.parse(fs.readFileSync(path.resolve(ROOT, f), 'utf8'));
  const tids = new Set();
  for (const [k, fil] of Object.entries(tr)) {
    const e = en[k];
    tids.add(k.split('|')[0]);
    if (e === undefined) { bad++; console.log(`UNKNOWN KEY ${f}: ${k}`); continue; }
    if (typeof fil !== 'string' || !fil.trim()) { bad++; console.log(`EMPTY ${f}: ${k}`); continue; }
    if (tokens(e) !== tokens(fil)) { bad++; console.log(`MARKUP MISMATCH ${f}: ${k}\n  en: ${tokens(e)}\n  fil: ${tokens(fil)}`); continue; }
    if (nums(e) !== nums(fil)) { warn++; if (check) console.log(`NUMBERS DIFFER (check) ${k}\n  en: ${nums(e)}\n  fil: ${nums(fil)}`); }
    ok++;
    (out[k.split('|')[0]] ||= {})[k] = [hash(e), fil];
  }
  for (const k of Object.keys(en)) if (tids.has(k.split('|')[0]) && !(k in tr)) { missing++; if (check) console.log(`MISSING ${k}`); }
}
if (!check) {
  fs.rmSync(ROOT + '/js/i18n/fil/topics', { recursive: true, force: true });
  fs.mkdirSync(ROOT + '/js/i18n/fil/topics', { recursive: true });
  for (const [id, o] of Object.entries(out)) fs.writeFileSync(`${ROOT}/js/i18n/fil/topics/${id}.json`, JSON.stringify(o));
  const total = Object.keys(en).length;
  console.log(`coverage: ${ok} of ${total} strings translated (${(100 * ok / total).toFixed(1)}%)`);
}
console.log(`${ok} ok, ${bad} rejected, ${warn} number warnings, ${missing} missing`);
process.exit(bad ? 1 : 0);
