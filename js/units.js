// Units a pupil may type after (or, for money, before) a number.
// A bare number is always fine. A typed unit must be the one the answer box asks for:
// the unit is read from the text printed next to the box, or from `unit` on the blank.
// English and Filipino names both work, whichever language the page is in.
import { t } from './i18n.js?v=20261224c';

export const UNITS = {
  '₱': ['₱', 'php', 'p', 'peso', 'pesos', 'piso', 'pisong'], cents: ['¢', 'cent', 'cents', 'centavo', 'centavos', 'sentimo'], $: ['$', 'dollar', 'dollars'], '%': ['%', 'percent', 'per cent', 'porsiyento'],
  mm: ['mm', 'millimeter', 'millimeters', 'millimetre', 'millimetres', 'milimetro'], cm: ['cm', 'centimeter', 'centimeters', 'centimetre', 'centimetres', 'sentimetro'], dm: ['dm'], m: ['m', 'meter', 'meters', 'metre', 'metres', 'metro'], km: ['km', 'kilometer', 'kilometers', 'kilometre', 'kilometres', 'kilometro'],
  'mm²': ['mm²'], 'cm²': ['cm²'], 'dm²': ['dm²'], 'm²': ['m²'], 'km²': ['km²'], 'cm³': ['cm³'], 'dm³': ['dm³'], 'm³': ['m³'],
  g: ['g', 'gram', 'grams', 'gramo'], kg: ['kg', 'kilo', 'kilos', 'kilogram', 'kilograms', 'kilogramo'],
  ml: ['ml', 'milliliter', 'milliliters', 'millilitre', 'millilitres', 'mililitro'], l: ['l', 'liter', 'liters', 'litre', 'litres', 'litro'],
  s: ['s', 'sec', 'secs', 'second', 'seconds', 'segundo', 'segundong'], min: ['min', 'mins', 'minute', 'minutes', 'minuto', 'minutong'], h: ['h', 'hr', 'hrs', 'hour', 'hours', 'oras'],
  days: ['day', 'days', 'araw'], weeks: ['week', 'weeks', 'linggo'], months: ['month', 'months', 'buwan'], years: ['year', 'years', 'taon', 'taong'],
  'km/h': ['km/h', 'kmh', 'kph'], 'm/s': ['m/s'], 'm/min': ['m/min'], 'cm/s': ['cm/s'], 'km/min': ['km/min'],
  '°': ['°', 'degree', 'degrees', 'digri'], '°c': ['°c', 'degrees celsius', 'digri celsius', 'celsius'],
  pages: ['page', 'pages', 'pahina'],
};
const MONEY_BEFORE = /^([-−–]?)\s*(₱|\$|php|p)\s*(?=[-−–]?[\d.])/;
// Units shown in full in a message, or in a form other than their key. The words are translated in js/i18n.js.
export const SHOW = { '₱': 'pesos', cents: 'centavos', $: 'dollars', l: 'liters', ml: 'mL', '°': 'degrees', '°c': '°C', s: 'seconds', min: 'minutes', h: 'hours', days: 'days', weeks: 'weeks', months: 'months', years: 'years', pages: 'pages' };
export const showUnit = u => (SHOW[u] ? t(SHOW[u]) : u);

const ALIAS = new Map(Object.entries(UNITS).flatMap(([k, names]) => names.map(n => [n, k])));
const LENGTH = { centi: 'cm', senti: 'cm', kilo: 'km', deci: 'dm', '': 'm' };
const tidy = s => s.toLowerCase()
  .replace(/(?:sq\.?|square)\s+([cdkm]?m)(?![a-z])/g, '$1²').replace(/(?:cu\.?|cubic)\s+([cdkm]?m)(?![a-z])/g, '$1³')
  .replace(/(sq\.?|square|cu\.?|cubic)\s+(centi|kilo|deci|)met(?:er|re)s?(?![a-z])/g, (_, p, w) => LENGTH[w] + (p[0] === 's' ? '²' : '³'))
  .replace(/(?<![a-z])(senti|kilo|)metro(?:ng)?\s+(kuwadrado|kwadrado|parisukat|kubiko)/g, (_, w, p) => LENGTH[w] + (p === 'kubiko' ? '³' : '²'))
  .replace(/(?<![a-z])([cdkm]?m)\s*(?:\^\s*|<sup>)?([23])(?:<\/sup>)?(?!\d)/g, (_, u, p) => u + (p === '2' ? '²' : '³'))
  .replace(/(?<![a-z])(kilometers?|kilometres?|kilometro|km|meters?|metres?|metro|cm|m)\s*(?:\/|\s(?:per|kada|bawat)\s)\s*(hours?|hr|oras|h|minutes?|minuto|min|seconds?|segundo|sec|s)(?![a-z])/g, (_, a, b) => ALIAS.get(a) + '/' + ALIAS.get(b))
  .replace(/\s*\/\s*(?=[a-z])/g, '/');

// "30 cm" -> { num: '30', unit: 'cm' }   "₱4.50" -> { num: '4.50', unit: '₱' }   "8 tins" -> { num: '8', word: 'tins' }
export function splitUnit(raw) {
  let s = tidy(String(raw ?? '').trim()).replace(/(\d)\s*\.$/, '$1'), unit = '';
  const money = s.match(MONEY_BEFORE);
  if (money) { unit = ALIAS.get(money[2]); s = money[1] + s.slice(money[0].length); }
  const m = s.match(/^(.*\d\.?)\s*([^\d\s.,/][^\d]*)$/);
  if (!m) return { num: s, unit, word: '' };
  const word = m[2].replace(/[\s.]+$/, ''), known = ALIAS.get(word);
  if (unit && known !== unit) return { num: s, unit, word };
  return { num: m[1], unit: known || '', word: known ? '' : word };
}

const plain = s => s.replace(/\s+/g, ' ').replace(/ ?<br *\/?> ?/g, '\n').replace(/<sup>([23])<\/sup>/g, (_, p) => (p === '2' ? '²' : '³')).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&[a-z]+;/g, ' ');
// What is printed around each answer box: { before, after, unit } by blank number.
export function boxContext(q) {
  const tpl = String(q.template || ''), out = [];
  const toks = [...tpl.matchAll(/\{(?:[fm]:)?([\d,]+)\}/g)];
  toks.forEach((t, k) => {
    const prevEnd = k ? toks[k - 1].index + toks[k - 1][0].length : 0;
    const before = plain(tpl.slice(prevEnd, t.index)), after = plain(tpl.slice(t.index + t[0].length, toks[k + 1]?.index ?? tpl.length));
    // Only a word right beside the box can be its unit: after a wide gap comes the next box's label ("g = "), and "five {0}s" is a plural.
    const w = /^s(?![\w/])/.test(after) ? null : tidy(after.split('\n')[0]).match(/^\s?([a-z°¢²³/%]+)/);
    const unit = /₱\s*$/.test(before) ? '₱' : (w && ALIAS.get(w[1])) || '';
    for (const i of t[1].split(',')) out[+i] = { before, after, unit: q.blanks?.[i]?.unit ?? unit };
  });
  return out;
}
// Does what was typed after the number agree with the box? '' = yes, 'unit' = another unit, 'word' = not a unit we know.
// With no box to compare with, any known unit passes.
export function unitClash(typed, box) {
  if (!box) return typed.word ? 'word' : '';
  if (typed.word) {
    const one = s => s.toLowerCase().trim().split(/[^\p{L}\p{M}'-]+/u)[0].replace(/s$/, '');
    return one(box.after || '') && one(typed.word) === one(box.after) ? '' : 'word';
  }
  if (typed.unit === '°' && box.unit === '°c') return ''; // 22° in a °C box
  return typed.unit && typed.unit !== box.unit ? 'unit' : '';
}
