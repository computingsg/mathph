// Language: English (default) or Filipino.
//  - The choice is kept in localStorage ('pmt-lang'); ?lang=fil or ?lang=en in the URL sets it once.
//  - t(english, ...args) returns the Filipino version of a UI string in Filipino mode ({0}, {1} are filled from args).
//  - Catalog titles and blurbs: i18n/fil/catalog.json (English → Filipino), applied once at startup.
//  - Topic content: js/i18n/fil/topics/<topic id>.json (built by tools/i18n/build.mjs), applied to a topic just before it is shown.
//    Each entry is "<topicId>|<path>": [hash of the English, Filipino]; a stale or missing entry leaves the English in place.
//  - Words inside drawings: js/i18n/fil/labels.json (English label → Filipino), applied at the same time by js/labels.js.
import { labelTopic } from './labels.js?v=20261229a';
import { walk, hash } from './walk.js';

const KEY = 'pmt-lang';
const browser = typeof window !== 'undefined' && typeof document !== 'undefined';
function detect() {
  if (!browser) return 'en';
  let lang = null;
  try {
    const u = new URL(location.href), q = u.searchParams.get('lang');
    if (q === 'fil' || q === 'en') {
      lang = q;
      try { localStorage.setItem(KEY, q); } catch { /* private mode */ }
      u.searchParams.delete('lang');
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    }
  } catch { /* old browser */ }
  if (!lang) { try { lang = localStorage.getItem(KEY); } catch { /* private mode */ } }
  return lang === 'fil' ? 'fil' : 'en';
}
export const LANG = detect();
export const isFil = LANG === 'fil';
if (browser) document.documentElement.lang = isFil ? 'fil' : 'en-PH';

export function setLang(lang) {
  try { localStorage.setItem(KEY, lang); } catch { /* private mode: the reload falls back to ?lang= */ }
  const u = new URL(location.href);
  u.searchParams.set('lang', lang);
  location.replace(u.pathname + u.search + u.hash);
}

const fill = (s, a) => (a.length ? s.replace(/\{(\d+)\}/g, (m, i) => (a[i] !== undefined ? a[i] : m)) : s);
export function t(s, ...a) { return fill(isFil && FIL[s] !== undefined ? FIL[s] : s, a); }

// SVG drawings from art.js carry English labels; swap the ones the shell shows.
const ART = ['Tarsi the tarsier', 'Learners and Tarsi the tarsier in a Philippine neighborhood'];
export function artLabel(html) {
  if (!isFil) return html;
  for (const s of ART) html = html.split(`aria-label="${s}"`).join(`aria-label="${FIL[s]}"`).split(`<title>${s}</title>`).join(`<title>${FIL[s]}</title>`);
  return html;
}

// ---------- catalog (level pages, topic lists) ----------
export async function translateCatalogs(levels) {
  if (!isFil) return;
  let d;
  try { const r = await fetch('i18n/fil/catalog.json'); if (!r.ok) return; d = await r.json(); } catch { return; }
  const tr = (o, k) => { if (typeof o[k] === 'string' && typeof d[o[k]] === 'string' && d[o[k]].trim()) o[k] = d[o[k]]; };
  for (const L of levels) {
    for (const p of L.parts) { tr(p, 'title'); tr(p, 'blurb'); tr(p, 'tag'); }
    for (const u of L.units) {
      tr(u, 'title'); tr(u, 'kicker'); tr(u, 'chapter');
      for (const x of u.topics) tr(x, 'title');
    }
  }
}

// ---------- topic content ----------
const files = {};
const done = new Set();
const loadWords = id => (files[id] ||= fetch(`js/i18n/fil/topics/${id}.json`)
  .then(r => (r.ok ? r.json() : {})).catch(() => ({})));
const loadLabels = () => (files.labels ||= fetch('js/i18n/fil/labels.json')
  .then(r => (r.ok ? r.json() : {})).catch(() => ({})));
export const isTranslated = id => !isFil || done.has(id);
function setAt(obj, path, val) {
  const ks = path.split('.');
  let o = obj;
  for (let i = 0; i < ks.length - 1; i++) { o = o[ks[i]]; if (o == null) return; }
  if (typeof o[ks[ks.length - 1]] === 'string') o[ks[ks.length - 1]] = val;
}
// Swap the Filipino into one topic object (once). Resolves quietly to English if the file is missing.
// `loading` is the promise of the topic, so that the topic and its words download at the same time.
export async function translateTopic(id, loading) {
  if (!isFil || done.has(id)) return;
  const [topic, map, labels] = await Promise.all([loading, loadWords(id), loadLabels()]);
  if (done.has(id)) return;
  for (const [p, s] of walk(topic, '', [])) {
    const e = map[id + '|' + p];
    if (Array.isArray(e) && e[0] === hash(s) && typeof e[1] === 'string' && e[1].trim()) setAt(topic, p, e[1]);
  }
  labelTopic(topic, labels);
  done.add(id);
}

// ---------- the Filipino dictionary for the site shell ----------
export const FIL = {
  "Hop on, math thinkers!": "Sakay na, math thinkers!",
  "Free math-thinking practice from Grade 1 to Grade 6, set around the Philippines and built on DepEd's MATATAG curriculum.": "Libreng pagsasanay sa pag-iisip sa matematika mula Baitang 1 hanggang Baitang 6, sa mga tagpo sa iba't ibang dako ng Pilipinas at batay sa kurikulum na MATATAG ng DepEd.",
  "Pick your route": "Piliin ang iyong ruta",
  "Math in Philippine life": "Matematika sa buhay-Pilipino",
  "{0} stars collected here": "{0} bituin ang naipon dito",
  "The sari-sari store": "Ang sari-sari store",
  "Banaue rice terraces": "Hagdan-hagdang palayan ng Banaue",
  "Sinulog, Cebu City": "Sinulog, Lungsod ng Cebu",
  "A beach in Palawan": "Isang dalampasigan sa Palawan",
  "Chocolate Hills, Bohol": "Chocolate Hills, Bohol",
  "Intramuros, Manila": "Intramuros, Maynila",
  "Amina, Migo, Kidlat and Tala wave from the windows of a jeepney painted with stars and flowers": "Kumakaway sina Amina, Migo, Kidlat at Tala mula sa mga bintana ng dyip na may pintang mga bituin at bulaklak",
  // top bar, footer, levels
  'Skip to content': 'Lumaktaw sa nilalaman',
  'PH Math Thinkers home': 'Pangunahing pahina ng PH Math Thinkers',
  'Home': 'Simula',
  'My Stars': 'Aking mga Bituin',
  'For Adults': 'Para sa Matatanda',
  'Language': 'Wika',
  'Grade 1 to 6': 'Baitang 1 hanggang 6',
  'Grade 1': 'Baitang 1', 'Grade 2': 'Baitang 2', 'Grade 3': 'Baitang 3', 'Grade 4': 'Baitang 4', 'Grade 5': 'Baitang 5', 'Grade 6': 'Baitang 6',
  'Grade 1 to Grade 6': 'Baitang 1 hanggang Baitang 6',
  "Free math-thinking practice for Filipino learners from Grade 1 to Grade 6, built on DepEd's MATATAG curriculum. Questions and stories are set in the Philippines. Scene illustrations are AI-generated; Tarsi and all math diagrams are hand-drawn SVG.":
    'Libreng pagsasanay sa matematikong pag-iisip para sa mga batang Pilipino mula Baitang 1 hanggang Baitang 6, batay sa kurikulum na MATATAG ng DepEd. Ang mga tanong at kuwento ay nangyayari sa Pilipinas. Ang mga larawan ng tagpo ay gawa ng AI; si Tarsi at ang lahat ng diagram sa matematika ay iginuhit sa SVG.',
  'Adapted from {0} and {1} by ComputingSG · Progress is saved on this device only.':
    'Hinango mula sa {0} at {1} ng ComputingSG · Sa device na ito lamang naka-save ang iyong progreso.',
  'Choose a grade': 'Pumili ng baitang',
  'All grades': 'Lahat ng baitang',
  'Loading…': 'Naglo-load…',
  'Other countries: {0}': 'Iba pang bansa: {0}',
  'This page did not load. Check the internet connection, then try again.': 'Hindi na-load ang pahinang ito. Tingnan ang koneksiyon sa internet, saka subukan muli.',
  'Try again': 'Subukan muli',
  // lists
  'Coming soon': 'Malapit na',
  '{0} of 3 stars': '{0} sa 3 bituin',
  'Unit {0}': 'Yunit {0}',
  'Part {0}': 'Bahagi {0}',
  'Topic {0}': 'Paksa {0}',
  'Topic {0}: {1}': 'Paksa {0}: {1}',
  'Math in Life': 'Matematika sa Buhay',
  'Math Story': 'Kuwentong Matematika',
  'Method': 'Paraan',
  'Investigation': 'Pagsisiyasat',
  'Challenge': 'Hamon',
  // all-levels index
  'PH Math Thinkers · Grade 1 to Grade 6': 'PH Math Thinkers · Baitang 1 hanggang Baitang 6',
  'Choose where to ': 'Piliin kung saan ka ',
  'start.': 'magsisimula.',
  "Math-thinking practice from <b>Grade 1</b> to <b>Grade 6</b>, set around the Philippines and built on DepEd's MATATAG curriculum. Pick any grade, then jump straight to any topic: you do not have to begin at Topic 1.":
    "Pagsasanay sa matematikong pag-iisip mula <b>Baitang 1</b> hanggang <b>Baitang 6</b>, na nangyayari sa iba't ibang lugar sa Pilipinas at batay sa kurikulum na MATATAG ng DepEd. Pumili ng kahit anong baitang, saka pumunta agad sa kahit anong paksa: hindi mo kailangang magsimula sa Paksa 1.",
  'Grade': 'Baitang',
  'Topic': 'Paksa',
  'Start here →': 'Magsimula rito →',
  'For parents & teachers': 'Para sa mga magulang at guro',
  '{0} pages': '{0} pahina',
  'Open': 'Buksan',
  // level homes
  'Start with Topic {0} →': 'Magsimula sa Paksa {0} →',
  'Check your answers straight away, get hints, and see worked solutions.':
    'Suriin agad ang iyong mga sagot, kumuha ng mga pahiwatig, at tingnan ang buong solusyon.',
  'Tarsi the tarsier': 'Si Tarsi ang tarsier',
  'Learners and Tarsi the tarsier in a Philippine neighborhood': 'Mga bata at si Tarsi ang tarsier sa isang kapitbahayan sa Pilipinas',
  "Hello, I'm ": 'Kumusta, ako si ',
  'Tarsi!': 'Tarsi!',
  "Let's think with ": 'Mag-isip tayo kasama si ',
  'Puzzle time with ': 'Oras ng palaisipan kasama si ',
  'Think like a ': 'Mag-isip na parang ',
  'math detective!': 'detektib ng matematika!',
  'Level up your ': 'Paangatin pa ang iyong ',
  'math thinking!': 'matematikong pag-iisip!',
  'Ready for the ': 'Handa ka na ba sa ',
  'big leagues?': 'mas malalaking hamon?',
  'Grade 1 is here! Tarsi the tarsier brings tens and ones, balances and races, shapes and patterns, counting puzzles and more, all set around the Philippines.':
    "Narito na ang Baitang 1! Hatid ni Tarsi ang tarsier ang sampuan at isahan, timbangan at karera, mga hugis at padron, mga palaisipan sa pagbilang at marami pang iba, sa iba't ibang lugar sa Pilipinas.",
  'Grade 2 is here! Tarsi the tarsier brings odd and even numbers, magic squares, cube puzzles, tree-planting problems, bar models and more, all set around the Philippines.':
    "Narito na ang Baitang 2! Hatid ni Tarsi ang tarsier ang mga bilang na odd at even, magic square, mga palaisipan sa cube, mga problema sa pagtatanim ng puno, bar model at marami pang iba, sa iba't ibang lugar sa Pilipinas.",
  'Grade 3 is here! Tarsi the tarsier brings clever ways to add and multiply, magic number shapes, catch-up races, counting tricks and more, all set around the Philippines.':
    "Narito na ang Baitang 3! Hatid ni Tarsi ang tarsier ang matatalinong paraan ng pagdaragdag at pagpaparami, mga mahiwagang hugis ng bilang, mga karera ng habulan, mga diskarte sa pagbilang at marami pang iba, sa iba't ibang lugar sa Pilipinas.",
  'Join Tarsi the tarsier and friends for Grade 4 puzzles set around the Philippines: the sari-sari store, the jeepney, the night market and more.':
    'Samahan si Tarsi ang tarsier at ang kanyang mga kaibigan sa mga palaisipan ng Baitang 4 sa iba\'t ibang lugar sa Pilipinas: sa sari-sari store, sa dyip, sa night market at marami pang iba.',
  'Grade 5 is here! Tarsi the tarsier is back with new puzzles about factors, areas, journeys, clever counting and more, all set around the Philippines.':
    "Narito na ang Baitang 5! Bumalik si Tarsi ang tarsier dala ang mga bagong palaisipan tungkol sa factor, area, paglalakbay, matalinong pagbilang at marami pang iba, sa iba't ibang lugar sa Pilipinas.",
  'Grade 6 is here! Tarsi the tarsier brings numbers below zero, clever circle shortcuts, arrangements, clock hands, teamwork problems and more, all set around the Philippines.':
    "Narito na ang Baitang 6! Hatid ni Tarsi ang tarsier ang mga bilang na mas mababa sa sero, matatalinong shortcut sa bilog, mga pagkakaayos, mga kamay ng orasan, mga problema sa pagtutulungan at marami pang iba, sa iba't ibang lugar sa Pilipinas.",
  'Amina, Migo, Kidlat and Tala sorting pebbles, seeds and leaves into groups on a woven mat in front of the Chocolate Hills in Bohol':
    'Sina Amina, Migo, Kidlat at Tala na nagpapangkat-pangkat ng mga bato, buto at dahon sa isang banig sa harap ng Chocolate Hills sa Bohol',
  'Migo and Amina pack pandesal into paper bags at the counter of a sari-sari store, under strips of colorful sachets':
    'Naglalagay sina Migo at Amina ng pandesal sa mga supot na papel sa sari-sari store, sa ilalim ng nakasabit na makukulay na sachet',
  'Kidlat sketches the Banaue rice terraces while Tala stretches a measuring rope along a stone wall':
    'Iginuguhit ni Kidlat ang hagdan-hagdang palayan ng Banaue habang inilalatag ni Tala ang panukat na lubid sa pader na bato',
  'Tala and Migo build a pattern from colorful tiles while Sinulog dancers with candles and drums pass an old church in Cebu City':
    'Bumubuo sina Tala at Migo ng padron mula sa makukulay na tisa habang dumaraan sa lumang simbahan sa Lungsod ng Cebu ang mga mananayaw ng Sinulog na may mga kandila at tambol',
  'Amina and Kidlat trace a route on a hand-drawn map on a stone wall in Intramuros while a kalesa passes by':
    'Tinutunton nina Amina at Kidlat ang ruta sa mapang iginuhit-kamay sa ibabaw ng pader na bato sa Intramuros habang may dumaraang kalesa',
  'Migo and Tala pull strings tied to a stick at the center of a big circle of seashells on a beach in Palawan':
    'Hinihila nina Migo at Tala ang mga taling nakatali sa patpat sa gitna ng malaking bilog ng mga kabibe sa dalampasigan sa Palawan',
  // topic page
  "That page isn't ready yet": 'Hindi pa handa ang pahinang iyan',
  'Back to all grades': 'Bumalik sa lahat ng baitang',
  "Let's Explore": 'Tuklasin Natin',
  'Remember': 'Tandaan',
  'Practice': 'Pagsasanay',
  'Next step ▶': 'Susunod na hakbang ▶',
  'Show all': 'Ipakita lahat',
  'Step {0} of {1}': 'Hakbang {0} sa {1}',
  'All done ✓': 'Tapos na ✓',
  'Notes for parents & teachers': 'Mga tala para sa mga magulang at guro',
  'Back to all topics': 'Bumalik sa lahat ng paksa',
  'Start again': 'Magsimulang muli',
  'Clear your answers for this topic?': 'Burahin ang iyong mga sagot sa paksang ito?',
  // progress page
  'My Stars · PH Math Thinkers': 'Aking mga Bituin · PH Math Thinkers',
  'You have collected {0} star so far. Keep going!': 'Nakaipon ka na ng {0} bituin. Ituloy mo lang!',
  'You have collected {0} stars so far. Keep going!': 'Nakaipon ka na ng {0} bituin. Ituloy mo lang!',
  'Stars': 'Bituin',
  'Clear all my progress': 'Burahin ang lahat ng aking progreso',
  'Clear ALL progress on this device?': 'Burahin ang LAHAT ng progreso sa device na ito?',
  // about page title
  'For Parents & Teachers · PH Math Thinkers': 'Para sa mga Magulang at Guro · PH Math Thinkers',
  // engine.js: questions
  '<b>Choose all</b> that are correct.': '<b>Piliin lahat</b> ng tamang sagot.',
  'is less than': 'ay mas maliit kaysa sa',
  'is equal to': 'ay katumbas ng',
  'is greater than': 'ay mas malaki kaysa sa',
  'Write your working or proof here': 'Isulat dito ang iyong solusyon o patunay',
  'Write your argument here first. Then reveal the model answer and tick off what you covered.':
    'Isulat muna rito ang iyong paliwanag. Pagkatapos, buksan ang halimbawang sagot at lagyan ng tsek ang mga naisama mo.',
  'For more than one answer, type them all, e.g. <code>3 or -5</code>.': 'Kung higit sa isa ang sagot, i-type lahat, halimbawa <code>3 or -5</code>.',
  'Type a pair like <code>(2, -1)</code>.': 'Mag-type ng pares gaya ng <code>(2, -1)</code>.',
  'Type an inequality like <code>m &lt; 2</code> or <code>-1 &lt;= x &lt; 3</code> (use &lt;= for ≤).':
    'Mag-type ng inequality gaya ng <code>m &lt; 2</code> o <code>-1 &lt;= x &lt; 3</code> (gamitin ang &lt;= para sa ≤).',
  'Type an expression like <code>3x - 4</code> or <code>a^2 + 2ab</code>.': 'Mag-type ng expression gaya ng <code>3x - 4</code> o <code>a^2 + 2ab</code>.',
  'Reveal model answer': 'Ipakita ang halimbawang sagot',
  'Check my answer': 'Suriin ang aking sagot',
  'Show me how': 'Ipakita kung paano',
  '↻ Try it again': '↻ Subukan muli',
  'Finish first!': 'Tapusin muna!',
  'Pick an answer, then press <b>Check</b>.': 'Pumili ng sagot, saka pindutin ang <b>Suriin</b>.',
  'Fill in every answer first.': 'Punan muna ang lahat ng sagot.',
  'Nearly there!': 'Malapit na!',
  '<b>Hint:</b> {0}': '<b>Pahiwatig:</b> {0}',
  'Read the question again carefully.': 'Basahin muli nang mabuti ang tanong.',
  'Model answer': 'Halimbawang sagot',
  '<b>Check your own answer:</b>': '<b>Suriin ang sarili mong sagot:</b>',
  'Hide solution': 'Itago ang solusyon',
  'Show solution': 'Ipakita ang solusyon',
  "Let's look at it together": 'Tingnan natin ito nang sabay',
  "Here's how to do it": 'Ganito ang paraan',
  'Read the steps, then press <b>Try it again</b> to have another go.': 'Basahin ang mga hakbang, saka pindutin ang <b>Subukan muli</b> para sumubok ulit.',
  'Worked solution': 'Solusyon',
  'Self-check': 'Sariling pagsuri',
  'Not tried': 'Hindi pa nasusubukan',
  '✓ Self-checked': '✓ Nasuri ko na',
  '✓ First try!': '✓ Sa unang subok!',
  // score, difficulty and what counts as solved
  '{0} of {1} questions solved': '{0} sa {1} tanong ang nalutas',
  'Solve questions to earn stars. Your own first tries count most, and opening a solution earns none. ★★★ = 90% or more.':
    'Lutasin ang mga tanong para makakuha ng mga bituin. Pinakamabigat ang sarili mong tamang sagot sa unang subok, at walang bituin sa pagbukas ng solusyon. ★★★ = 90% o higit pa.',
  '{0} on your own': '{0} nang mag-isa',
  '{0} with help': '{0} nang may tulong',
  '{0} solution opened': '{0} solusyong binuksan',
  '{0} solutions opened': '{0} solusyong binuksan',
  '{0} left': '{0} pa ang natitira',
  'Solved': 'Nalutas',
  'This is the work saved in this browser. If several children share this device, their work is mixed together here, so please do not use the stars as a report of what one child can do.':
    'Ito ang gawaing naka-save sa browser na ito. Kung maraming bata ang gumagamit ng device na ito, magkakahalo rito ang gawa nila, kaya huwag gamitin ang mga bituin bilang ulat ng kakayahan ng isang bata.',
  'Warm-up': 'Pampainit',
  '✓ Solved with help': '✓ Nalutas nang may tulong',
  'Solution opened': 'Binuksan ang solusyon',
  'Not solved yet': 'Hindi pa nalulutas',
  // section links and graph tables
  'On this page': 'Sa pahinang ito',
  'Example': 'Halimbawa',
  'Key idea': 'Tandaan',
  'Read this graph as a table': 'Basahin ang graph na ito bilang talahanayan',
  // names of the answer boxes, for screen readers
  'Question {0}': 'Tanong {0}',
  'Question {0}, choices': 'Tanong {0}, mga pagpipilian',
  'whole number': 'buong bilang',
  'numerator': 'numerator',
  'denominator': 'denominator',
  'answer': 'sagot',
  'answer {0} of {1}': 'sagot {0} sa {1}',
  'in {0}': 'sa {0}',
  // marking.js: what is wrong with an answer
  'Check what you typed': 'Suriin ang na-type mo',
  'That is the same answer as before': 'Iyan din ang sagot mo kanina',
  'It has not used up your second try. What would you like to do?': 'Hindi nito naubos ang ikalawa mong subok. Ano ang gusto mong gawin?',
  'Try a different answer': 'Sumubok ng ibang sagot',
  'See the working': 'Tingnan ang solusyon',
  'Have another go': 'Sumubok ulit',
  'Answer {n}': 'Sagot {n}',
  '{box} is right.': 'Tama ang {box}.',
  '{box} is not right yet.': 'Hindi pa tama ang {box}.',
  '{typed} does not have the right value.': 'Hindi tama ang halaga ng {typed}.',
  '{box}: {typed} does not have the right value.': '{box}: hindi tama ang halaga ng {typed}.',
  'Your fraction has the right value, but it is not in its <b>simplest form</b>. Divide the numerator and the denominator by a common factor, then check again.':
    'Tama ang halaga ng iyong fraction, pero wala pa ito sa <b>simplest form</b> (pinakapayak na anyo). Hatiin ang numerator at ang denominator sa isang common factor, saka suriin muli.',
  '{box} has the right value, but it is not in its <b>simplest form</b>.': 'Tama ang halaga ng {box}, pero wala pa ito sa <b>simplest form</b> (pinakapayak na anyo).',
  'Your fraction is equal to the answer, but the question asks for it in another form. Read the question again.':
    'Katumbas ng sagot ang iyong fraction, pero ibang anyo ang hinihingi ng tanong. Basahin muli ang tanong.',
  '{box} is equal to the answer, but the question asks for another form.': 'Katumbas ng sagot ang {box}, pero ibang anyo ang hinihingi ng tanong.',
  'Your expression is equal to the answer, but it still has brackets. Expand and simplify it.': 'Katumbas ng sagot ang iyong expression, pero may mga panaklong pa ito. Palawakin at payakin ito.',
  '{box} is equal to the answer, but it still has brackets.': 'Katumbas ng sagot ang {box}, pero may mga panaklong pa ito.',
  'Check the <b>unit</b>. This answer is in <b>{unit}</b>.': 'Suriin ang <b>yunit</b>. Ang yunit ng sagot na ito ay <b>{unit}</b>.',
  'Check the <b>unit</b> of {box}. It is in <b>{unit}</b>.': 'Suriin ang <b>yunit</b> ng {box}. Ang yunit nito ay <b>{unit}</b>.',
  'Check the <b>unit</b>. This answer does not use the one you typed.': 'Suriin ang <b>yunit</b>. Hindi iyan ang yunit ng sagot na ito.',
  'Check the <b>unit</b> of {box}. It does not use the one you typed.': 'Suriin ang <b>yunit</b> ng {box}. Hindi iyan ang yunit nito.',
  'The denominator cannot be <b>0</b>: nothing can be shared into zero equal parts.': 'Hindi puwedeng <b>0</b> ang denominator: walang mahahati sa zero na magkakaparehong bahagi.',
  '{box}: the denominator cannot be <b>0</b>, because nothing can be shared into zero equal parts.': '{box}: hindi puwedeng <b>0</b> ang denominator, dahil walang mahahati sa zero na magkakaparehong bahagi.',
  'I cannot read that answer. Type just the number, like <b>12</b>, <b>0.5</b> or <b>3/4</b>.': 'Hindi ko mabasa ang sagot na iyan. I-type lang ang bilang, gaya ng <b>12</b>, <b>0.5</b> o <b>3/4</b>.',
  'I cannot read {box}. Type just the number, like <b>12</b>, <b>0.5</b> or <b>3/4</b>.': 'Hindi ko mabasa ang {box}. I-type lang ang bilang, gaya ng <b>12</b>, <b>0.5</b> o <b>3/4</b>.',
  'I cannot read that answer. Look at the example under the box.': 'Hindi ko mabasa ang sagot na iyan. Tingnan ang halimbawa sa ilalim ng kahon.',
  'I cannot read {box}. Look at the example under the boxes.': 'Hindi ko mabasa ang {box}. Tingnan ang halimbawa sa ilalim ng mga kahon.',
  'Slide sideways to see the rest': 'I-slide pakanan para makita ang iba pa',
  'How to type numbers': 'Paano mag-type ng bilang',
  'Type a whole number with digits only. Leave out any comma, point or space you see inside a big number.': 'Mga digit lang ang i-type para sa whole number. Huwag i-type ang kuwit, tuldok o puwang na nakikita mo sa loob ng malaking bilang.',
  'Accepted': 'Tinatanggap',
  'Not accepted': 'Hindi tinatanggap',
  'Whole number': 'Whole number',
  'Decimal': 'Desimal',
  'Fraction': 'Fraction',
  'In a decimal, a point and a comma both work: <b>0.5</b> and <b>0,5</b> are the same.': 'Sa desimal, puwede ang tuldok at puwede rin ang kuwit: magkapareho ang <b>0.5</b> at <b>0,5</b>.',
  'A fraction must be in its simplest form.': 'Dapat nasa simplest form (pinakapayak na anyo) ang fraction.',
  'Check how you typed the number. Type <b>20000</b>, not <b>20,000</b>, <b>20.000</b> or <b>20 000</b>.': 'Suriin kung paano mo na-type ang bilang. I-type ang <b>20000</b>, hindi <b>20,000</b>, <b>20.000</b> o <b>20 000</b>.',
  'Check how you typed {box}. Type <b>20000</b>, not <b>20,000</b>, <b>20.000</b> or <b>20 000</b>.': 'Suriin kung paano mo na-type ang {box}. I-type ang <b>20000</b>, hindi <b>20,000</b>, <b>20.000</b> o <b>20 000</b>.',
  // units.js
  'pesos': 'piso', 'centavos': 'sentimo', 'dollars': 'dolyar', 'liters': 'litro', 'mL': 'mL', 'degrees': 'digri', '°C': '°C', 'seconds': 'segundo', 'minutes': 'minuto', 'hours': 'oras',
  'days': 'araw', 'weeks': 'linggo', 'months': 'buwan', 'years': 'taon', 'pages': 'pahina',
  // engine.js: thinking-skill labels
  'Spot the error': 'Hanapin ang mali',
  'Explain your thinking': 'Ipaliwanag ang iyong pag-iisip',
  'Compare methods': 'Paghambingin ang mga paraan',
  'Read the data': 'Basahin ang datos',
  'Work it out together': 'Lutasin nang sama-sama',
  'Around the world': "Sa iba't ibang bansa",
  'Invent your own': 'Gumawa ng sarili mong tanong',
  'Does it make sense?': 'Makatwiran ba ito?',
  // explorer.js
  'Explore': 'Tuklasin',
  'Play with it': 'Subukan mo',
  'Both {0}': 'Parehong {0}',
  'School': 'Paaralan',
  'Graph': 'Graph',
  'Track': 'Daanan',
  'Progress bar': 'Progress bar',
};
// Praise and gentle "try again" lines (engine.js picks one at random).
export const PRAISE = isFil
  ? ['Magaling!', 'Tumpak!', 'Ang husay ng pag-iisip mo!', 'Galing! Tama ka!', 'Napakahusay!', 'Tama, mahusay na gawa!', 'Ang galing-galing mo!', 'Ayos! Tama ang sagot mo!']
  : ['Well done!', 'Spot on!', 'Excellent thinking!', 'Galing! You got it!', 'Brilliant!', 'Correct, great work!', 'Ang galing mo! Correct!'];
export const TRY = isFil
  ? ['Hindi pa tama…', 'Malapit na! Subukan mo ulit.', 'Hmm, suriin muli.', 'Magandang subok! Tingnan ang pahiwatig.', 'Kaya mo ’yan! Subukan ulit.']
  : ['Not quite yet…', 'Almost! Have another go.', 'Hmm, check again.', 'Good try! Look at the hint.'];
