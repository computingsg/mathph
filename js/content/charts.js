// Graphs for the Data and Chance unit (all grades). Everything is computed from the data passed in, so graphs match the numbers.
// Words inside a graph are given as [English, Filipino] pairs, because the translation layer does not reach into drawings.
import { dataTable } from '../datatable.js?v=20261229a';
import { svg, T, INK } from './p5/draw.js';
import { isFil } from '../i18n.js?v=20261229a';

export const w = x => (Array.isArray(x) ? x[isFil ? 1 : 0] : String(x));
export const C1 = '#0c8b95', C2 = '#c93a2e';
const GRID = '#cfd8e6';
export const MONTHS = [['Jan', 'Ene'], ['Feb', 'Peb'], ['Mar', 'Mar'], ['Apr', 'Abr'], ['May', 'May'], ['Jun', 'Hun'], ['Jul', 'Hul'], ['Aug', 'Ago'], ['Sep', 'Set'], ['Oct', 'Okt'], ['Nov', 'Nob'], ['Dec', 'Dis']];
// Source line under a graph or table: [English, Filipino]
export const source = pair => `<p class="src">${w(pair)}</p>`;
const say = s => s.replace(/"/g, '');

// Small pictures for pictographs, each drawn in a 28 × 28 box centred on (0, 0).
export const ICON = {
  mango: `<path d="M-10 4 C-12 -8 2 -13 9 -6 C14 2 6 12 -2 11 C-7 11 -10 8 -10 4z" fill="#ffbf1f" stroke="${INK}" stroke-width="2"/><path d="M7 -8 q3 -6 8 -4 q-2 6 -8 4z" fill="#2ea35f" stroke="${INK}" stroke-width="1.5"/>`,
  banana: `<path d="M-11 -7 C-9 8 5 12 12 3 C4 5 -4 1 -7 -9z" fill="#ffe27a" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`,
  calamansi: `<circle cx="0" cy="2" r="10" fill="#6fcf7c" stroke="${INK}" stroke-width="2"/><path d="M0 -8 q4 -6 9 -4 q-2 6 -9 4z" fill="#2f9e55" stroke="${INK}" stroke-width="1.5"/>`,
  child: `<circle cx="0" cy="0" r="11" fill="#ffd9a8" stroke="${INK}" stroke-width="2"/><path d="M-11 -2 a11 11 0 0 1 22 0 q-11 -6 -22 0z" fill="${INK}"/><circle cx="-4" cy="2" r="1.6" fill="${INK}"/><circle cx="4" cy="2" r="1.6" fill="${INK}"/><path d="M-4 6 q4 3 8 0" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>`,
  parol: `<path d="${[...Array(10)].map((_, i) => { const r = i % 2 ? 5.5 : 13, a = -Math.PI / 2 + i * Math.PI / 5; return (i ? 'L' : 'M') + (r * Math.cos(a)).toFixed(1) + ' ' + (r * Math.sin(a)).toFixed(1); }).join(' ')}z" fill="#ee4b38" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><circle r="3" fill="#ffe27a"/>`,
  book: `<path d="M0 -8 q-6 -4 -12 -1 v16 q6 -3 12 1 q6 -4 12 -1 v-16 q-6 -3 -12 1z" fill="#8fd0ff" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M0 -8 v16" stroke="${INK}" stroke-width="2"/>`,
  cup: `<path d="M-9 -7 h18 l-3 19 h-12z" fill="#e7d7ff" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M-9 -7 a9 7 0 0 1 18 0z" fill="#b79cf0" stroke="${INK}" stroke-width="2"/>`,
};
// rows: [[label, amount], …]; key: how many one picture stands for (null leaves the key out); half pictures are allowed
export function pictograph(rows, { icon = 'child', key = 1, keyText = null, icons = null, label = 'Picture graph' } = {}) {
  const lw = 106, s = 31, rh = 38, n = Math.max(...rows.map(r => r[1] / (key || 1))), W = lw + Math.ceil(n) * s + 14, H = rows.length * rh + (keyText ? 42 : 8);
  let g = '';
  rows.forEach(([name, amount], i) => {
    const y = 4 + i * rh, k = amount / (key || 1), ic = ICON[icons ? icons[i] : icon];
    g += `<rect x="4" y="${y}" width="${W - 8}" height="${rh}" fill="${i % 2 ? '#fff' : '#f3f6fb'}" stroke="${GRID}" stroke-width="1.5"/>` + T(lw - 8, y + rh / 2 + 5, w(name), { size: 14, anchor: 'end' });
    for (let j = 0; j < Math.floor(k); j++) g += `<g transform="translate(${lw + s / 2 + j * s} ${y + rh / 2})">${ic}</g>`;
    if (k % 1) g += `<svg aria-hidden="true" x="${lw + Math.floor(k) * s}" y="${y}" width="${s / 2}" height="${rh}" viewBox="${-s / 2} ${-rh / 2} ${s / 2} ${rh}">${ic}</svg>`;
  });
  if (keyText) g += `<g transform="translate(22 ${H - 18})">${ICON[icon]}</g>` + T(40, H - 13, '= ' + w(keyText), { size: 15, anchor: 'start' });
  const W2 = Math.max(W, 230);
  return svg(`0 0 ${W2} ${H}`, g, say(w(label)), `style="max-width:${W2}px"`)
    + dataTable(['', w(['Pictures', 'Mga larawan'])], rows.map(([n, a]) => [w(n), String(a / (key || 1)).replace('.5', '½')]), keyText ? w(['One picture', 'Isang larawan']) + ' = ' + w(keyText) : '');
}
// value axis, gridlines and axis titles shared by the bar and line graphs
function frame({ L, R, top, bot, max, step, ylab }) {
  const y = v => bot - v * (bot - top) / max;
  let g = '';
  for (let v = 0; v <= max; v += step) g += `<path d="M${L} ${y(v).toFixed(1)} H${R}" stroke="${v ? GRID : INK}" stroke-width="${v ? 1.3 : 2.5}"/>` + T(L - 7, y(v) + 4, v, { size: 12, anchor: 'end' });
  if (ylab) g += T(4, top - 14, w(ylab), { size: 12.5, anchor: 'start' });
  return { g, y };
}
const legend = (series, y, x0) => { let x = x0, g = ''; for (const s of series) { g += `<rect x="${x}" y="${y - 11}" width="14" height="14" rx="3" fill="${s.color}" stroke="${INK}" stroke-width="1.5"/>` + T(x + 20, y + 1, w(s.name), { size: 13, anchor: 'start' }); x += 36 + w(s.name).length * 7.6; } return g; };
const AMOUNT = () => w(['Amount', 'Dami']);
const seriesTable = (cats, series, ylab) => dataTable(['', ...series.map(s => (series.length > 1 ? w(s.name) : w(ylab) || AMOUNT()))], cats.map((c, i) => [w(c), ...series.map(s => s.data[i])]), series.length > 1 && ylab ? w(ylab) : '');
// vertical bars. cats: labels; series: [{ name, color, data }]
export function bars(cats, series, { max, step, ylab = '', label = 'Bar graph', W = 380 } = {}) {
  const L = 40, R = W - 8, two = series.length > 1, top = two ? 54 : 32, bot = top + 180, H = bot + 28;
  const { g: base, y } = frame({ L, R, top, bot, max, step, ylab });
  const cw = (R - L) / cats.length, bw = Math.min(34, (cw - 12) / series.length);
  let g = base;
  cats.forEach((c, i) => {
    const mid = L + cw * (i + .5), x0 = mid - (bw * series.length + 2 * (series.length - 1)) / 2;
    series.forEach((s, j) => { const h = bot - y(s.data[i]); g += `<path d="M${(x0 + j * (bw + 2)).toFixed(1)} ${bot} v${(-h + 3).toFixed(1)} q0 -3 3 -3 h${(bw - 6).toFixed(1)} q3 0 3 3 v${(h - 3).toFixed(1)}z" fill="${s.color}"/>`; });
    g += T(mid, bot + 18, w(c), { size: 13 });
  });
  if (two) g += legend(series, 16, L);
  return svg(`0 0 ${W} ${H}`, g, say(w(label)), `style="max-width:${W}px"`) + seriesTable(cats, series, ylab);
}
// horizontal bars, one series
export function hbars(rows, { max, step, xlab = '', label = 'Bar graph', W = 380, color = C1 } = {}) {
  const L = 96, R = W - 14, rh = 34, bot = 8 + rows.length * rh, x = v => L + v * (R - L) / max;
  let g = '';
  for (let v = 0; v <= max; v += step) g += `<path d="M${x(v).toFixed(1)} 6 V${bot}" stroke="${v ? GRID : INK}" stroke-width="${v ? 1.3 : 2.5}"/>` + T(x(v), bot + 17, v, { size: 12 });
  rows.forEach(([n, v], i) => { const y = 8 + i * rh; g += `<path d="M${L} ${y + 6} H${(x(v) - 3).toFixed(1)} q3 0 3 3 v${rh - 18} q0 3 -3 3 H${L}z" fill="${color}"/>` + T(L - 8, y + rh / 2 + 5, w(n), { size: 14, anchor: 'end' }); });
  if (xlab) g += T((L + R) / 2, bot + 36, w(xlab), { size: 12.5 });
  return svg(`0 0 ${W} ${bot + (xlab ? 44 : 26)}`, g, say(w(label)), `style="max-width:${W}px"`)
    + dataTable(['', w(xlab) || AMOUNT()], rows.map(([n, v]) => [w(n), v]));
}
// line graph with a dot at each value
export function lines(cats, series, { max, step, ylab = '', label = 'Line graph', W = 400 } = {}) {
  const L = 40, R = W - 8, two = series.length > 1, top = two ? 54 : 32, bot = top + 200, H = bot + 28;
  const { g: base, y } = frame({ L, R, top, bot, max, step, ylab });
  const cw = (R - L) / cats.length, x = i => L + cw * (i + .5);
  let g = base;
  cats.forEach((c, i) => { g += T(x(i), bot + 18, w(c), { size: cats.length > 8 ? 11 : 12.5 }); });
  for (const s of series) {
    g += `<path d="${s.data.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1)).join(' ')}" fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linejoin="round" ${s.dash ? 'stroke-dasharray="7 4"' : ''}/>`;
    s.data.forEach((v, i) => { g += s.dash ? `<rect x="${(x(i) - 4.5).toFixed(1)}" y="${(y(v) - 4.5).toFixed(1)}" width="9" height="9" fill="${s.color}" stroke="#fff" stroke-width="1.5"/>` : `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="5" fill="${s.color}" stroke="#fff" stroke-width="1.5"/>`; });
  }
  if (two) g += legend(series, 16, L);
  return svg(`0 0 ${W} ${H}`, g, say(w(label)), `style="max-width:${W}px"`) + seriesTable(cats, series, ylab);
}
// slices: [[label, share, text?], …]; shares are parts of `total` (100 for percent, 360 for degrees). Text sits outside the circle.
export function pie(slices, { total = 100, unit = '%', label = 'Pie graph', maxw = 340 } = {}) {
  const cols = [C1, '#ffbf1f', '#ee4b38', '#8fd0ff', '#b79cf0'], r = 78, cx = 170, cy = 112;
  let a = -Math.PI / 2, g = '', t = '';
  slices.forEach(([n, v, txt], i) => {
    const b = a + v / total * 2 * Math.PI, m = (a + b) / 2, P = (q, k = r) => `${(cx + k * Math.cos(q)).toFixed(1)} ${(cy + k * Math.sin(q)).toFixed(1)}`;
    g += `<path d="M${cx} ${cy} L${P(a)} A${r} ${r} 0 ${b - a > Math.PI ? 1 : 0} 1 ${P(b)}z" fill="${cols[i % cols.length]}" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/>`;
    const c = Math.cos(m), x = cx + (r + 12) * c, y = cy + (r + 16) * Math.sin(m), anchor = Math.abs(c) < .25 ? 'middle' : c > 0 ? 'start' : 'end';
    t += T(x, y - 2, w(n), { size: 13.5, anchor }) + T(x, y + 14, txt ?? `${v}${unit}`, { size: 13.5, anchor });
    a = b;
  });
  return svg('0 0 340 226', g + t, say(w(label)), `style="max-width:${maxw}px"`)
    + dataTable(['', AMOUNT()], slices.map(([n, v, txt]) => [w(n), txt === undefined ? `${v}${unit}` : txt.trim() || '?']));
}
// table with a header row and a header column; cells are numbers or [English, Filipino]
export const table = rows => `<table class="tbl">${rows.map((r, i) => `<tr>${r.map((c, j) => (i && j ? `<td>${w(c)}</td>` : `<th>${w(c)}</th>`)).join('')}</tr>`).join('')}</table>`;
