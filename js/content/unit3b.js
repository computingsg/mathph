// P4 (Grade 4) Unit 3 · Math in Life: The Weaver's Mirror — original content, Philippine context.
// Line symmetry, reflections and half turns on woven grids. Every pattern here was made up for this page; none copies a community's own design.
// 'X' is a colored square, '.' is a plain one. All drawings come from these rows, so pictures and answers match.
import { svg, T, INK } from './p5/draw.js';
import { isFil } from '../i18n.js?v=20261224c';

const w = (en, fil) => (isFil ? fil : en);
const RED = '#b3261e', PLAIN = '#fbf3e4', EDGE = '#d9c7a6', MIRROR = '#0b6fb8', TODO = '#e6e9ef';
export const mirrorV = rows => rows.map(r => [...r].reverse().join(''));
export const halfTurn = rows => mirrorV(rows).reverse();
export const beside = (a, b) => a.map((r, i) => r + b[i]);

// Draws one woven grid. v / h / d: mirror lines; todo(r, c): squares not colored yet; names: letters and numbers along the edges; dot: turning point
function cloth(rows, { c = 26, x = 0, y = 0, v = false, h = false, d = false, todo = null, names = false, dot = false } = {}) {
  const W = rows[0].length * c, H = rows.length * c, dash = 'stroke-width="3.5" stroke-dasharray="8 5" stroke-linecap="round"';
  let g = '';
  rows.forEach((row, r) => [...row].forEach((q, k) => { const t = todo && todo(r, k); g += `<rect x="${x + k * c}" y="${y + r * c}" width="${c}" height="${c}" fill="${t ? TODO : q === 'X' ? RED : PLAIN}" stroke="${t ? '#fff' : EDGE}" stroke-width="1.2"/>`; }));
  g += `<rect x="${x}" y="${y}" width="${W}" height="${H}" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
  if (v) g += `<path d="M${x + W / 2} ${y - 9} V${y + H + 9}" stroke="${MIRROR}" ${dash}/>`;
  if (h) g += `<path d="M${x - 9} ${y + H / 2} H${x + W + 9}" stroke="${MIRROR}" ${dash}/>`;
  if (d) g += `<path d="M${x - 6} ${y - 6} L${x + W + 6} ${y + H + 6} M${x + W + 6} ${y - 6} L${x - 6} ${y + H + 6}" stroke="${MIRROR}" ${dash}/>`;
  if (dot) g += `<circle cx="${x + W / 2}" cy="${y + H / 2}" r="6" fill="#ffbf1f" stroke="${INK}" stroke-width="2"/>`;
  if (names) { [...rows[0]].forEach((_, k) => { g += T(x + (k + .5) * c, y - 13, 'ABCDEFGHIJ'[k], { size: 14 }); }); rows.forEach((_, r) => { g += T(x - 13, y + (r + .5) * c + 5, r + 1, { size: 14 }); }); }
  return g;
}
const one = (rows, label, o = {}) => { const c = o.c || 26, p = o.names ? 30 : 14, W = rows[0].length * c + 2 * p, H = rows.length * c + 2 * p; return svg(`0 0 ${W} ${H}`, cloth(rows, { ...o, x: p, y: p }), label, `style="max-width:${Math.round(W * 1.05)}px"`); };
// several grids, two in a row, each with a name above it
function panel(list, label, o = {}) {
  const c = o.c || 22, cw = Math.max(...list.map(l => l[1][0].length)) * c + 36, ch = Math.max(...list.map(l => l[1].length)) * c + 46;
  const g = list.map(([n, rows, extra], i) => { const X = (i % 2) * cw, Y = Math.floor(i / 2) * ch, W = rows[0].length * c; return T(X + cw / 2, Y + 18, n, { size: 16 }) + cloth(rows, { ...o, ...extra, c, x: X + (cw - W) / 2, y: Y + 32 }); }).join('');
  const W = cw * Math.min(2, list.length), H = ch * Math.ceil(list.length / 2);
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${Math.min(400, W)}px"`);
}

export const P = {
  half: ['..XX', '.XX.', 'XX.X', 'XX.X', '.XX.', '..XX'],
  aHalf: ['..X', '.X.', 'X.X', '.X.', 'X..'],
  b: ['........', '.X......', '........', '........'],
  cA: ['...X...', '.X.X.X.', 'XX.X.XX', '.X.X.X.', '...X...'],
  cB: ['...X...', '..X.X..', '.X...X.', 'X..X..X', '.X...X.', '..X.X..', '...X...'],
  d: ['..X.X....', '.X.......', 'XX.XX....', '.X.X.....', '..X.X....'],
  arrow: ['..X..', '.XXX.', 'XXXXX', '..X..', '..X..'],
  diamond: ['..X..', '.X.X.', 'X...X', '.X.X.', '..X..'],
  ell: ['X....', 'X....', 'X....', 'X....', 'XXXX.'],
  ess: ['XXX..', '..X..', '..X..', '..X..', '..XXX'],
  f: ['X..XX...', '.XX..X..', '..X..X.X', 'XX....XX', '...X....', '.X....X.'],
  flag: ['.XXX.', '.X.X.', '.XXX.', '.X...', '.X...'],
  h: ['...X', '..XX', '.X.X', 'XX..'],
  i: ['X.....', '..X...', 'X....X', 'X.....', '......', '.....X'],
};
const full = beside(P.half, mirrorV(P.half)), slid = beside(P.half, P.half);
const oneOff = beside(P.aHalf, mirrorV(P.aHalf).map((r, i) => (i === 3 ? 'X..' : r)));
export const A_PANELS = [beside(P.aHalf, P.aHalf), beside(P.aHalf, halfTurn(P.aHalf)), beside(P.aHalf, mirrorV(P.aHalf)), oneOff];
export const E_PANELS = [P.arrow, P.diamond, P.ell, P.ess];
const L4 = ['A', 'B', 'C', 'D'];
const quarter = [...P.h.map(r => r + '....'), ...P.h.map(() => '........')];

const W1 = {
  id: 'W1',
  title: 'The Weaver\'s Mirror',
  intro: 'Look closely at handwoven cloth from many parts of the Philippines and you may find a hidden mirror. Find the <b>line of symmetry</b>, and half a pattern tells you the whole!',
  skills: ['Lines of symmetry', 'Reflections', 'Half turns'],
  img: { src: 'img/p4/w1-banner.webp', alt: 'On a porch above the rice terraces, Kidlat watches a weaver make a red cloth with diamonds on a backstrap loom.' },
  explore: {
    setup: 'Kidlat\'s Tita Lida is a weaver in <b>Banaue</b>. She plans a new design on grid paper. The left half is colored. "The dashed line is a mirror," she says. "Can you color the right half?"',
    img: { src: 'img/p4/w1-explore.webp', alt: 'Kidlat and Tala sit at a wooden table and color a diamond pattern on grid paper.' },
    art: () => one(beside(P.half, P.half.map(() => '....')), w('A grid. The left half has a red pattern. The right half is not colored yet. A dashed line runs down the middle.', 'Isang grid. May pulang disenyo ang kaliwang kalahati. Hindi pa nakukulayan ang kanan. May putol-putol na linya sa gitna.'), { v: true, todo: (r, k) => k > 3 }),
    steps: [
      { who: 'chloe', text: 'Easy! I copied the left half onto the right side.', art: () => one(slid, w('The left half was copied by sliding it to the right. The two sides do not mirror each other.', 'Kinopya ang kaliwang kalahati sa pamamagitan ng pag-slide pakanan. Hindi magkasalamin ang dalawang panig.'), { v: true }) },
      { who: 'arjun', mood: 'think', text: 'Let me fold the paper on the dashed line. The red squares do not land on red squares. That is a <b>slide</b>, not a mirror.' },
      { who: 'leo', mood: 'teach', text: 'In a mirror, a square and its image are the <b>same distance</b> from the line, on opposite sides. If a red square is 3rd from the line on the left, its image is 3rd from the line on the right.' },
      { who: 'arjun', mood: 'happy', text: 'So I count from the line, row by row. Look, the two halves make a diamond!', art: () => one(full, w('The finished pattern is a diamond with a smaller shape inside. The dashed line down the middle is a line of symmetry.', 'Diyamante ang natapos na disenyo na may mas maliit na hugis sa loob. Line of symmetry ang putol-putol na linya sa gitna.'), { v: true }) },
      { who: 'aisyah', text: 'Now I can fold it top to bottom too, and it still matches. This design has <b>2 lines of symmetry</b>.', art: () => one(full, w('The diamond pattern with two lines of symmetry: one down the middle and one across the middle.', 'Ang disenyong diyamante na may dalawang line of symmetry: isang patayo at isang pahiga sa gitna.'), { v: true, h: true }) },
      { who: 'weiming', text: 'And if I turn the paper upside down, it looks the same! That is a <b>half turn</b>.' },
      { who: 'leo', text: 'Careful, those are two different ideas. This hook shape looks the same after a half turn around the yellow dot, but it has <b>no</b> line of symmetry. Try folding it!', art: () => one(P.ess, w('A hook shape like a Z made of red squares, with a yellow dot at its center.', 'Hugis-kawit na parang Z na gawa sa pulang parisukat, may dilaw na tuldok sa gitna.'), { dot: true }) },
    ],
  },
  keys: [
    { title: 'The fold test', text: 'Fold on a <b>line of symmetry</b> and the two halves match exactly.' },
    { title: 'Same distance', text: 'A square and its mirror image are equally far from the line.' },
    { title: 'Slide or flip?', text: 'A slide keeps the shape facing the same way. A <b>reflection</b> flips it.' },
    { title: 'Half turn', text: 'Turn it upside down. Some patterns look the same, even with no line of symmetry.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'In which cloth is the dashed line a <b>line of symmetry</b>?',
      art: panel(L4.map((n, i) => [n, A_PANELS[i]]), w('Four woven grids, A to D, each with a dashed line down the middle', 'Apat na hinabing grid, A hanggang D, bawat isa ay may putol-putol na linya sa gitna'), { v: true }), options: L4, answer: 2, hint: 'Start at the dashed line in each row. Count the same number of squares to the left and to the right.', solution: ['In <b>C</b>, every red square has a partner at the same distance on the other side of the line.', 'A is a slide, B is a half turn, and D has one row that does not match.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'The dashed line is a mirror. The red square is at <b>B2</b>. Where is its mirror image?',
      art: one(P.b, w('A grid with columns A to H and rows 1 to 4. A dashed line runs between columns D and E. Square B2 is red.', 'Grid na may hanay na A hanggang H at hilera na 1 hanggang 4. May putol-putol na linya sa pagitan ng D at E. Pula ang B2.'), { v: true, names: true }), options: ['F2', 'G2', 'H2', 'B3'], answer: 1, hint: 'How many squares is B from the line? Count D, C, B.', solution: ['B is the 3rd square to the left of the line.', 'The 3rd square to the right is E, F, <b>G</b>. The row stays the same: <b>G2</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'How many lines of symmetry does each design have? Remember to try <b>slanted</b> folds too.',
      art: panel([['A', P.cA], ['B', P.cB]], w('Design A is wider than it is tall. Design B is a diamond on a square grid.', 'Mas malapad kaysa mataas ang disenyong A. Diyamante sa parisukat na grid ang disenyong B.')), template: 'A: {0} &nbsp; B: {1}', blanks: [{ answer: 2, label: 'lines of symmetry in design A' }, { answer: 4, label: 'lines of symmetry in design B' }], hint: 'Try four folds: up-down, left-right, and the two slanted ones from corner to corner.', solution: ['Design A matches when folded down the middle and across the middle: <b>2</b> lines. Slanted folds do not work, because it is wider than it is tall.', 'Design B matches on those two folds and on both slanted folds: <b>4</b> lines.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'This time the mirror line runs <b>through the middle</b> of column E. Finish the design in your head. How many red squares will the whole design have?',
      art: one(P.d, w('A grid with columns A to I and rows 1 to 5. Columns A to E are finished. Columns F to I are not colored yet. The dashed line runs through the middle of column E.', 'Grid na may hanay na A hanggang I at hilera na 1 hanggang 5. Tapos na ang A hanggang E. Hindi pa nakukulayan ang F hanggang I. Dumaraan ang putol-putol na linya sa gitna ng hanay na E.'), { v: true, names: true, todo: (r, k) => k > 4 }), template: '{0} red squares', blanks: [{ answer: 19 }], hint: 'The squares in column E are on the mirror line. Do they get a partner?', solution: ['Columns A to D have 8 red squares. Their mirror images make 8 more.', 'Column E has 3 red squares. They lie on the line, so count them only once.', '8 + 8 + 3 = <b>19</b>.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Which design looks the same after a <b>half turn</b> but has <b>no</b> line of symmetry?',
      art: panel(L4.map((n, i) => [n, E_PANELS[i]]), w('Four designs: A is an arrow, B is a diamond, C is an L shape, D is a hook shape like a Z', 'Apat na disenyo: A ay palaso, B ay diyamante, C ay hugis-L, D ay hugis-kawit na parang Z')), options: L4, answer: 3, hint: 'Turn your screen or your head upside down. Then try to fold each design.', solution: ['A has a line of symmetry, but it points down after a half turn.', 'B has both. C has neither.', '<b>D</b> looks the same after a half turn, and no fold makes it match.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Tita Lida wants the dashed line to be a line of symmetry. What is the <b>smallest</b> number of plain squares she must color red?',
      art: one(P.f, w('A grid with columns A to H and rows 1 to 6 and a dashed line between columns D and E. Some red squares have no partner.', 'Grid na may hanay na A hanggang H at hilera na 1 hanggang 6, may putol-putol na linya sa pagitan ng D at E. May mga pulang parisukat na walang kapareha.'), { v: true, names: true }), template: '{0} squares', blanks: [{ answer: 4 }], hint: 'Check one row at a time. Which red squares have no partner?', solution: ['Row 1: A1 needs H1. Row 2: B2 needs G2. Row 3: H3 needs A3. Row 5: D5 needs E5.', 'Rows 4 and 6 already match. She must color <b>4</b> squares.'] },
    { id: 'g', level: 2, type: 'mcq', prompt: 'The shape on the left moved to make the shape on the right. Which <b>one</b> move did it make?',
      art: one(beside(P.flag, mirrorV(P.flag)), w('A flag shape on the left of a dashed line and the same flag facing the other way on the right', 'Hugis-bandila sa kaliwa ng putol-putol na linya at ang parehong bandila na nakaharap sa kabila sa kanan'), { v: true }), options: ['a slide to the right', 'a reflection across the dashed line', 'a half turn', 'a quarter turn'], answer: 1, hint: 'Is the pole still at the bottom? Which way does the flag point now?', solution: ['The flag now points the other way, so it is not a slide.', 'The pole is still at the bottom, so it is not a half turn or a quarter turn.', 'It is <b>a reflection across the dashed line</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Only one quarter of this design is drawn. <b>Both</b> dashed lines are lines of symmetry. Each red square needs <b>3 cm</b> of red thread. How much red thread does the whole design need?',
      art: one(quarter, w('A grid of 8 by 8 squares with two dashed lines. Only the top left quarter is colored: it has 7 red squares.', 'Grid na 8 por 8 parisukat na may dalawang putol-putol na linya. Ang kaliwang itaas na sangkapat lang ang may kulay: may 7 pulang parisukat.'), { v: true, h: true, todo: (r, k) => r > 3 || k > 3 }), template: '{0} cm', blanks: [{ answer: 84 }], hint: 'Count the red squares in one quarter. How many quarters are there?', solution: ['One quarter has 7 red squares. Two mirrors make 4 equal quarters: 4 × 7 = 28.', '28 × 3 = <b>84</b> cm.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: '<b>Both</b> dashed lines must be lines of symmetry. What is the <b>smallest</b> number of plain squares to color red?',
      art: one(P.i, w('A grid with columns A to F and rows 1 to 6 and two dashed lines. Red squares: A1, C2, A3, F3, A4 and F6.', 'Grid na may hanay na A hanggang F at hilera na 1 hanggang 6 at may dalawang putol-putol na linya. Pulang parisukat: A1, C2, A3, F3, A4 at F6.'), { v: true, h: true, names: true }), template: '{0} squares', blanks: [{ answer: 6 }], hint: 'With two mirrors, squares come in groups of 4. Find each group and see which squares are missing.', solution: ['Corners A1, F1, A6, F6: two are red, so 2 are missing.', 'C2, D2, C5, D5: one is red, so 3 are missing.', 'A3, F3, A4, F4: three are red, so 1 is missing.', '2 + 3 + 1 = <b>6</b>.'] },
  ],
  adult: '<b>MATATAG link:</b> <b>Grade 4</b>, Q3, Measurement and Geometry: identify line symmetry, complete a symmetric figure, and draw a reflection. It builds on Grade 3, Q4 (line symmetry). Half turns come from Grade 1, Q3 and return as rotation in Grade 5, Q4.<br><b>About the designs:</b> the patterns on this page were made up for practice. They are not the traditional designs of any community. Those often have names and meanings of their own, so ask a weaver when you can. Tita Lida is a made-up character.<br><b>Real cloth and baskets:</b> <i>binakol</i>, associated with Ilocos, uses only straight lines but seems to bulge and spin. Mathematicians who studied the weaves of the Batak people of Palawan found many reflections and half turns.<br><b>Common mistakes:</b> copying a half by sliding it; counting squares on the mirror line twice; forgetting slanted folds.<br><b>Tip:</b> look for lines of symmetry on a banig, a malong or a woven bag at home, or fold a sheet of grid paper and try your own design.',
};
export default { W1 };
