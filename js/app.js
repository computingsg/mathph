import { PARTS, UNITS } from './content/catalog.js';
import { PARTS as P5_PARTS, UNITS as P5_UNITS } from './content/p5/catalog.js';
import { PARTS as P6_PARTS, UNITS as P6_UNITS } from './content/p6/catalog.js';
import { PARTS as P3_PARTS, UNITS as P3_UNITS } from './content/p3/catalog.js';
import { PARTS as P1_PARTS, UNITS as P1_UNITS } from './content/p1/catalog.js';
import { PARTS as P2_PARTS, UNITS as P2_UNITS } from './content/p2/catalog.js';
import { TOPICS, loadTopic, isLoaded } from './content/load.js';
import { fmt } from './format.js';
// The ?v= makes returning visitors load a matching set of files. Change it in every file at once: see AUTHORING.md section 16.
import { renderQuestion } from './engine.js?v=20261229a';
import { getQ, topicScore, scoreLine, resetTopic, resetAll } from './store.js?v=20261229a';
import { t as tr, isFil, setLang, artLabel, translateCatalogs, translateTopic, isTranslated } from './i18n.js?v=20261229a';
import { sectionNav, clearSectionNav } from './lesson.js?v=20261229a';
import * as A from './art.js';
import { mountNumberNote } from './numbers.js?v=20261229a';
import { fitLabels } from './fit.js';
import { mountWide } from './wide.js?v=20261229c';

const main = document.getElementById('main');
fitLabels(main);
mountWide(main, tr);
const SITE = 'PH Math Thinkers';

// Levels: #/ is the all-levels index; each level has its own home (#/p1 … #/p6). Topic links (#/t/id) work from anywhere.
// Routes keep the p1…p6 keys (and progress is stored by topic id), but every label says Grade / Baitang.
const LEVELS = {
  p1: { key: 'p1', label: tr('Grade 1'), home: '#/p1', parts: P1_PARTS, units: P1_UNITS },
  p2: { key: 'p2', label: tr('Grade 2'), home: '#/p2', parts: P2_PARTS, units: P2_UNITS },
  p3: { key: 'p3', label: tr('Grade 3'), home: '#/p3', parts: P3_PARTS, units: P3_UNITS },
  p4: { key: 'p4', label: tr('Grade 4'), home: '#/p4', parts: PARTS, units: UNITS },
  p5: { key: 'p5', label: tr('Grade 5'), home: '#/p5', parts: P5_PARTS, units: P5_UNITS },
  p6: { key: 'p6', label: tr('Grade 6'), home: '#/p6', parts: P6_PARTS, units: P6_UNITS },
};
await translateCatalogs(Object.values(LEVELS)); // Filipino titles and blurbs, before anything copies them
const allTopics = Object.values(LEVELS).flatMap(L => L.units.flatMap(u => u.topics.map(t => ({ ...t, unit: u, level: L.key }))));
let current = LEVELS.p4;

// ---------- the static shell (index.html) ----------
function shell() {
  document.getElementById('brandLogo').innerHTML = artLabel(A.leoFace('happy'));
  document.querySelector('.skip').textContent = tr('Skip to content');
  document.querySelector('.brand').setAttribute('aria-label', tr('PH Math Thinkers home'));
  document.querySelector('.brand-text small').textContent = tr('Grade 1 to 6');
  const nav = document.querySelector('.topnav');
  nav.querySelector('a[href="#/"]').textContent = tr('Home');
  nav.querySelector('a[href="#/progress"]').textContent = tr('My Stars');
  nav.querySelector('a[href="#/about"]').textContent = tr('For Adults');
  // Language toggle: two buttons, the current language pressed. Choosing the other saves it and reloads.
  const box = document.createElement('span');
  box.className = 'lang-toggle';
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', isFil ? 'Wika / Language' : 'Language / Wika');
  box.innerHTML = [['en', 'EN', 'English', 'en'], ['fil', 'FIL', 'Filipino', 'fil']].map(([code, short, name, lang]) => {
    const on = (code === 'fil') === isFil;
    return `<button type="button" lang="${lang}" data-lang="${code}" aria-pressed="${on}" aria-label="${name}" title="${name}">${short}</button>`;
  }).join('');
  box.addEventListener('click', e => {
    const b = e.target.closest('button[data-lang]');
    if (b && b.getAttribute('aria-pressed') !== 'true') setLang(b.dataset.lang);
  });
  nav.append(box);
  const foot = document.querySelector('.foot');
  foot.innerHTML = `<p>${tr("Free math-thinking practice for Filipino learners from Grade 1 to Grade 6, built on DepEd's MATATAG curriculum. Questions and stories are set in the Philippines. Scene illustrations are AI-generated; Tarsi and all math diagrams are hand-drawn SVG.")}</p>
  <p>${tr('Adapted from {0} and {1} by ComputingSG · Progress is saved on this device only.', '<a href="https://computing.sg/mathsg/" rel="noopener">SG Maths Thinkers</a>', '<a href="https://computing.sg/mathmy/" rel="noopener">MY Maths Thinkers</a>')}</p>
  <p>${tr('Other countries: {0}', '<a href="https://computing.sg/aseanmath/">Maths Thinkers around ASEAN</a>')}</p>`;
}
shell();

function setLevel(L) {
  current = L;
  document.querySelector('.brand-text small').textContent = L ? L.label : tr('Grade 1 to 6');
  document.body.dataset.level = L ? L.key : 'all';
}
const levelSwitch = () => `<nav class="level-switch" aria-label="${tr('Choose a grade')}">${Object.values(LEVELS).map(L =>
  `<a href="${L.home}" class="${L === current ? 'on' : ''}" ${L === current ? 'aria-current="page"' : ''}>${L.label}</a>`).join('')}<a href="#/">${tr('All grades')}</a></nav>`;
// Three parols (Christmas star lanterns) that light up as stars are earned.
const parols = n => [1, 2, 3].map(i => A.ICONS.parol(i <= n)).join('');
const starStr = n => `${'★'.repeat(n)}<span class="off">${'★'.repeat(3 - n)}</span>`;

let routeNo = 0;
async function route() {
  const no = ++routeNo;
  clearSectionNav();
  const hash = location.hash || '#/';
  const [, page, arg] = hash.split('/');
  main.removeAttribute('aria-busy');
  if (page === 't' && arg) {
    const m = allTopics.find(x => x.id === arg);
    if (m) setLevel(LEVELS[m.level]);
    if (TOPICS[arg] && !(isLoaded(arg) && isTranslated(arg))) {
      main.setAttribute('aria-busy', 'true');
      main.innerHTML = `<div class="card loading"><p>${tr('Loading…')}</p></div>`;
      const topic = loadTopic(arg);
      const arrived = await Promise.all([topic, translateTopic(arg, topic)]).then(() => true, () => false);
      if (no !== routeNo) return; // the reader has moved on
      main.removeAttribute('aria-busy');
      if (!arrived) return renderNotLoaded();
    }
    renderTopic(arg);
  }
  else if (page === 'progress') { setLevel(null); renderProgress(); }
  else if (page === 'about') { setLevel(null); renderAbout(); }
  else if (LEVELS[page]) { setLevel(LEVELS[page]); renderHome(); }
  else { setLevel(null); renderIndex(); }
  const here = page === 'progress' || page === 'about' ? '#/' + page : (page === 't' ? null : '#/');
  document.querySelectorAll('.topnav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === here));
  main.focus({ preventScroll: true });
  if (!location.hash.includes('#q-')) window.scrollTo({ top: 0 });
}
window.addEventListener('hashchange', route);
function renderNotLoaded() {
  main.innerHTML = `<div class="card loading" role="alert" style="text-align:center"><p>${tr('This page did not load. Check the internet connection, then try again.')}</p><p><button type="button" class="btn">${tr('Try again')}</button></p></div>`;
  main.querySelector('button').addEventListener('click', () => location.reload());
}

// Signboard colors: white lettering, except on mango, where only dark lettering is readable.
const paint = c => `--uc:${c};--ut:${c === '#ffbf1f' ? '#17224d' : '#fff'}`;
const FEAT = { Life: A.ICONS.jeepney, Story: A.ICONS.book, Method: '🔧', Explore: '🔭', Challenge: '★' };
const FEAT_LABEL = { Life: tr('Math in Life'), Story: tr('Math Story'), Method: tr('Method'), Explore: tr('Investigation'), Challenge: tr('Challenge') };
const unitKicker = u => u.kicker || tr('Unit {0}', u.id);
function topicLink(t) {
  const ready = !!TOPICS[t.id];
  const num = `<span class="num ${t.feature ? 'feat' : ''}">${t.feature ? (FEAT[t.n] || '★') : t.n}</span>`;
  if (!ready) return `<li><span class="soon">${num}<span>${t.title}</span><em>${tr('Coming soon')}</em></span></li>`;
  const sc = topicScore(TOPICS[t.id]);
  return `<li><a href="#/t/${t.id}">${num}<span>${t.title}</span><span class="stars" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</span></a></li>`;
}

// A feature page shows its kind in the kicker, so the heading drops a repeated "Math Story:" prefix (English or Filipino).
const bareTitle = s => String(s).replace(/^(Math Story|Math in Life|Method|Investigation|Kuwentong Matematika|Matematika sa Buhay|Paraan|Pagsisiyasat): /, '');
const topicLabel = t => (t.feature ? (FEAT_LABEL[t.n] || t.n) + ': ' : tr('Topic {0}', t.n) + ': ') + bareTitle(t.title);
const btnAdults = (style = '') => `<a class="btn alt" href="#/about"${style ? ` style="${style}"` : ''}>${tr('For parents & teachers')}</a>`;

// Each grade is a jeepney route: a signboard color and the place shown in that grade's picture.
const ROUTES = {
  p1: { color: '#0a7a48', to: 'Chocolate Hills, Bohol' }, p2: { color: '#c9261c', to: 'The sari-sari store' }, p3: { color: '#0b4fae', to: 'Banaue rice terraces' },
  p4: { color: '#ffbf1f', to: 'Sinulog, Cebu City' }, p5: { color: '#b81e6e', to: 'Intramuros, Manila' }, p6: { color: '#0a7285', to: 'A beach in Palawan' },
};
const LIFE = ['p2D1', 'p3L5', 'W1', 'D1', 'p5L4', 'p6D1']; // lessons where Philippine life is the math

// The all-levels index: a jeepney, six routes (grades), and a few lessons from Philippine life. The picker jumps to any topic.
function renderIndex() {
  document.title = tr('PH Math Thinkers · Grade 1 to Grade 6');
  const ready = Object.values(LEVELS).map(L => ({ L, topics: allTopics.filter(t => t.level === L.key && TOPICS[t.id]) }));
  const opts = L => ready.find(r => r.L === L).topics.map(t => `<option value="${t.id}">${unitKicker(t.unit) + ' · ' + topicLabel(t)}</option>`).join('');
  main.innerHTML = `
  <section class="fiesta">
    ${A.bunting()}
    <img class="fiesta-pic" src="img/home.webp" width="1600" height="900" alt="${tr('Amina, Migo, Kidlat and Tala wave from the windows of a jeepney painted with stars and flowers')}">
    <div class="signboard">
      <h1>${tr('Hop on, math thinkers!')}</h1>
      <p>${tr("Free math-thinking practice from Grade 1 to Grade 6, set around the Philippines and built on DepEd's MATATAG curriculum.")}</p>
      <form class="picker" id="picker">
        <label>${tr('Grade')} <select id="pkLevel">${Object.values(LEVELS).map(L => `<option value="${L.key}">${L.label}</option>`).join('')}</select></label>
        <label>${tr('Topic')} <select id="pkTopic">${opts(LEVELS.p1)}</select></label>
        <button class="btn go" type="submit">${tr('Start here →')}</button>
      </form>
    </div>
  </section>
  <section class="band">
    <h2>${tr('Pick your route')}</h2>
    <div class="routes">${ready.map(({ L, topics }) => {
      const stars = topics.reduce((n, t) => n + topicScore(TOPICS[t.id]).stars, 0);
      return `<a class="route" href="${L.home}" style="${paint(ROUTES[L.key].color)}">
        <span class="route-no">${L.key.slice(1)}</span>
        <span class="route-to"><b>${L.label}</b><span>${tr(ROUTES[L.key].to)}</span><small>${tr('{0} pages', topics.length)} · ${stars}/${topics.length * 3} ★</small></span>
        <img src="${HEROES[L.key].img.src}" alt="" width="1200" height="675" loading="lazy">
      </a>`; }).join('')}</div>
  </section>
  <section class="band life">
    <h2>${tr('Math in Philippine life')}</h2>
    <div class="posters">${LIFE.map(id => { const t = allTopics.find(x => x.id === id); return `<a class="poster" href="#/t/${id}" style="${paint(ROUTES[t.level].color)}">
        <img src="${TOPICS[id].img.src}" alt="" width="1200" height="675" loading="lazy"><b>${bareTitle(t.title)}</b><small>${LEVELS[t.level].label}</small></a>`; }).join('')}</div>
    <p class="adults">${btnAdults()}</p>
  </section>`;
  const lv = main.querySelector('#pkLevel'), tp = main.querySelector('#pkTopic');
  lv.addEventListener('change', () => { tp.innerHTML = opts(LEVELS[lv.value]); });
  main.querySelector('#picker').addEventListener('submit', e => { e.preventDefault(); if (tp.value) location.hash = '#/t/' + tp.value; });
}

// Grade pages: words and picture.
const HEROES = {
  p1: { h: ["Hello, I'm ", 'Tarsi!'], p: 'Grade 1 is here! Tarsi the tarsier brings tens and ones, balances and races, shapes and patterns, counting puzzles and more, all set around the Philippines.',
    img: { src: 'img/p1/hero.webp', h: 675, alt: 'Amina, Migo, Kidlat and Tala sorting pebbles, seeds and leaves into groups on a woven mat in front of the Chocolate Hills in Bohol' } },
  p2: { h: ["Let's think with ", 'Tarsi!'], p: 'Grade 2 is here! Tarsi the tarsier brings odd and even numbers, magic squares, cube puzzles, tree-planting problems, bar models and more, all set around the Philippines.',
    img: { src: 'img/p2/hero.webp', h: 675, alt: 'Migo and Amina pack pandesal into paper bags at the counter of a sari-sari store, under strips of colorful sachets' } },
  p3: { h: ['Puzzle time with ', 'Tarsi!'], p: 'Grade 3 is here! Tarsi the tarsier brings clever ways to add and multiply, magic number shapes, catch-up races, counting tricks and more, all set around the Philippines.',
    img: { src: 'img/p3/hero.webp', h: 675, alt: 'Kidlat sketches the Banaue rice terraces while Tala stretches a measuring rope along a stone wall' } },
  p4: { h: ['Think like a ', 'math detective!'], p: 'Join Tarsi the tarsier and friends for Grade 4 puzzles set around the Philippines: the sari-sari store, the jeepney, the night market and more.',
    img: { src: 'img/p4/hero.webp', h: 675, alt: 'Tala and Migo build a pattern from colorful tiles while Sinulog dancers with candles and drums pass an old church in Cebu City' } },
  p5: { h: ['Level up your ', 'math thinking!'], p: 'Grade 5 is here! Tarsi the tarsier is back with new puzzles about factors, areas, journeys, clever counting and more, all set around the Philippines.',
    img: { src: 'img/p5/hero.webp', h: 675, alt: 'Amina and Kidlat trace a route on a hand-drawn map on a stone wall in Intramuros while a kalesa passes by' } },
  p6: { h: ['Ready for the ', 'big leagues?'], p: 'Grade 6 is here! Tarsi the tarsier brings numbers below zero, clever circle shortcuts, arrangements, clock hands, teamwork problems and more, all set around the Philippines.',
    img: { src: 'img/p6/hero.webp', h: 675, alt: 'Migo and Tala pull strings tied to a stick at the center of a big circle of seashells on a beach in Palawan' } },
};
function renderHome() {
  const L = current, H = HEROES[L.key];
  document.title = `${SITE} · ${L.label}`;
  const first = allTopics.find(t => t.level === L.key && TOPICS[t.id]);
  const done = allTopics.filter(t => t.level === L.key && TOPICS[t.id]).reduce((n, t) => n + topicScore(TOPICS[t.id]).stars, 0);
  main.innerHTML = `
  <section class="stop" style="${paint(ROUTES[L.key].color)}">
    ${A.bunting()}
    <div class="stop-board">
      <p class="stop-to"><span class="route-no">${L.key.slice(1)}</span> ${tr(ROUTES[L.key].to)}</p>
      <h1>${tr(H.h[0])}${tr(H.h[1])}</h1>
      <p>${tr(H.p)} ${tr('Check your answers straight away, get hints, and see worked solutions.')}</p>
      ${first ? `<a class="btn go" href="#/t/${first.id}">${tr('Start with Topic {0} →', first.feature ? 1 : first.n)}</a>` : ''}
      ${done ? `<p class="stop-stars">${tr('{0} stars collected here', done)}</p>` : ''}
    </div>
    <div class="stop-pic"><img src="${H.img.src}" width="1200" height="${H.img.h}" alt="${tr(H.img.alt)}">
      <div class="tarsi float">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), tr('Tarsi the tarsier'))}</div></div>
  </section>
  ${levelSwitch()}
  ${L.parts.map(p => `
    <div class="part-head"><span class="tag" style="${paint(p.color)}">${p.tag || tr('Part {0}', p.id)}</span><div><h2>${p.title}</h2><p>${p.blurb}</p></div></div>
    <div class="units">${L.units.filter(u => u.part === p.id).map(u => `
      <section class="unit" style="${paint(u.color)}">
        <div class="unit-top">${A.UNIT_ICONS[u.icon]()}<div><small>${unitKicker(u)}</small><h3>${u.title}</h3></div></div>
        <ol>${u.topics.map(t => topicLink({ ...t, unit: u })).join('')}</ol>
      </section>`).join('')}</div>`).join('')}`;
}

const WHO = {
  leo: m => artLabel(A.leoFace(m || 'teach')),
  weiming: m => A.kidFace('weiming', m), aisyah: m => A.kidFace('aisyah', m),
  arjun: m => A.kidFace('arjun', m), chloe: m => A.kidFace('chloe', m),
};

function renderTopic(id) {
  const t = TOPICS[id];
  const meta = allTopics.find(x => x.id === id);
  if (!t || !meta) { main.innerHTML = `<div class="card"><h2>${tr("That page isn't ready yet")}</h2><p><a href="#/">${tr('Back to all grades')}</a></p></div>`; return; }
  document.title = `${meta.title} · ${SITE}`;
  const u = meta.unit;
  const ready = allTopics.filter(x => x.level === meta.level && TOPICS[x.id]);
  const i = ready.findIndex(x => x.id === id);
  const prev = ready[i - 1], next = ready[i + 1];
  const label = meta.feature ? (FEAT_LABEL[meta.n] || tr('Challenge')) : tr('Topic {0}', meta.n);

  main.innerHTML = `
  <div class="crumbs"><a href="${LEVELS[meta.level].home}">${LEVELS[meta.level].label}</a> › ${unitKicker(u)}: ${u.title}</div>
  <section class="topic-hero" style="${paint(u.color)}">
    <div>
      <div class="kicker">${label}</div>
      <h1>${bareTitle(t.title || meta.title)}</h1>
      <p>${fmt(t.intro)}</p>
      <div class="chips">${(t.skills || []).map(s => `<span class="chip">${s}</span>`).join('')}</div>
    </div>
    <div class="art${t.img ? ' photo' : ''}">${t.img ? pic(t.img) : t.art ? t.art() : ''}</div>
  </section>

  <section class="section" id="explore">
    <div class="section-title"><div class="ico">${A.ICONS.glass}</div><h2>${t.explore.title || tr("Let's Explore")}</h2></div>
    <div class="card"><div class="story">
      <div><p style="margin-top:0">${fmt(t.explore.setup)}</p>${t.explore.img && t.explore.art ? `<div class="art-inline setup-art">${t.explore.art()}</div>` : ''}<div class="steps" id="steps"></div>
        <div class="step-controls"><button class="btn sun" id="nextStep">${tr('Next step ▶')}</button><button class="btn alt small" id="allSteps">${tr('Show all')}</button><span class="step-count" id="stepCount"></span></div></div>
      <div class="art${t.explore.img ? ' photo' : ''}">${t.explore.img ? pic(t.explore.img) : t.explore.art ? t.explore.art() : ''}</div>
    </div></div>
  </section>

  <section class="section" id="keys">
    <div class="section-title"><div class="ico">${A.ICONS.parol(true)}</div><h2>${tr('Remember')}</h2></div>
    <div class="keys">${t.keys.map(k => `<div class="key"><h4>${k.title}</h4><p>${fmt(k.text)}</p></div>`).join('')}</div>
  </section>

  <section class="section" id="practice">
    <div class="section-title"><div class="ico">${A.ICONS.pencil}</div><h2>${tr('Practice')}</h2></div>
    <div class="card score-card" id="score" style="margin-bottom:18px"></div>
    <div class="qlist" id="qlist"></div>
  </section>

  ${t.adult ? `<details class="adult card"><summary>${tr('Notes for parents & teachers')}</summary><div>${fmt(t.adult)}</div></details>` : ''}

  <div class="navrow">
    ${prev ? `<a class="btn alt" href="#/t/${prev.id}">← ${prev.feature ? prev.title : tr('Topic {0}', prev.n)}</a>` : '<span></span>'}
    ${next ? `<a class="btn" href="#/t/${next.id}">${next.feature ? next.title : tr('Topic {0}: {1}', next.n, next.title)} →</a>` : `<a class="btn" href="${LEVELS[meta.level].home}">${tr('Back to all topics')}</a>`}
  </div>`;

  // explore steps
  const stepsEl = main.querySelector('#steps');
  let shown = 0;
  const steps = t.explore.steps;
  const addStep = () => {
    if (shown >= steps.length) return;
    const s = steps[shown++];
    const who = WHO[s.who] ? WHO[s.who](s.mood) : '';
    stepsEl.insertAdjacentHTML('beforeend', `<div class="step"><div class="who">${who}</div><div class="bubble">${fmt(s.text)}${s.art ? `<div class="art-inline">${s.art()}</div>` : ''}</div></div>`);
    main.querySelector('#stepCount').textContent = tr('Step {0} of {1}', shown, steps.length);
    if (shown >= steps.length) { main.querySelector('#nextStep').disabled = true; main.querySelector('#nextStep').textContent = tr('All done ✓'); main.querySelector('#allSteps').style.display = 'none'; }
  };
  addStep();
  main.querySelector('#nextStep').addEventListener('click', addStep);
  main.querySelector('#allSteps').addEventListener('click', () => { while (shown < steps.length) addStep(); });

  // practice
  const ql = main.querySelector('#qlist');
  const update = () => {
    const sc = topicScore(t);
    main.querySelector('#score').innerHTML = `<div class="bigstars" role="img" aria-label="${tr('{0} of 3 stars', sc.stars)}">${parols(sc.stars)}</div>
      <div style="flex:1;min-width:200px"><b>${tr('{0} of {1} questions solved', sc.done, sc.total)}</b><div>${scoreLine(sc)}</div><div class="meter" style="margin-top:6px"><i style="width:${sc.total ? Math.round(100 * sc.done / sc.total) : 0}%"></i></div>
      <small style="color:var(--ink-soft)">${tr('Solve questions to earn stars. Your own first tries count most, and opening a solution earns none. ★★★ = 90% or more.')}</small></div>
      <button class="btn alt small" id="resetT">${tr('Start again')}</button>`;
    main.querySelector('#resetT').onclick = () => { if (confirm(tr('Clear your answers for this topic?'))) { resetTopic(t.id); renderTopic(id); } };
  };
  t.practice.forEach((q, k) => ql.append(renderQuestion(q, k + 1, t.id, update)));
  mountNumberNote(main, tr);
  update();
  sectionNav(main, [
    { label: tr('Example'), el: main.querySelector('#explore') },
    { label: tr('Key idea'), el: main.querySelector('#keys') },
    { el: main.querySelector('#practice') },
  ], el => !['first', 'later', 'proof'].includes(getQ(t.id, el.id.slice(2))?.status));
}

// AI illustration: { src, alt, w, h }
const pic = p => `<img src="${p.src}" alt="${p.alt}" width="${p.w || 1200}" height="${p.h || 676}" loading="lazy" decoding="async">`;

function renderProgress() {
  document.title = tr('My Stars · PH Math Thinkers');
  const rows = Object.values(LEVELS).map(L => {
    const ts = allTopics.filter(t => t.level === L.key && TOPICS[t.id]);
    if (!ts.length) return '';
    return `<tr class="lvl-row"><th colspan="3" style="text-align:left">${L.label}</th></tr>` + ts.map(t => {
      const sc = topicScore(TOPICS[t.id]);
      return `<tr><td style="text-align:left"><a href="#/t/${t.id}">${t.feature ? t.title : tr('Topic {0}: {1}', t.n, t.title)}</a></td><td>${sc.done}/${sc.total}${sc.done ? `<br><small>${tr('{0} on your own', sc.independent)}</small>` : ''}</td><td style="color:var(--mango);font-size:22px;white-space:nowrap" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</td></tr>`;
    }).join('');
  }).join('');
  const total = allTopics.filter(t => TOPICS[t.id]).reduce((a, t) => a + topicScore(TOPICS[t.id]).stars, 0);
  const big = `<b style="font-size:26px;color:var(--blue)">${total}</b>`;
  main.innerHTML = `<div class="card" style="display:flex;gap:20px;align-items:center;flex-wrap:wrap">
    <div style="width:120px">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), tr('Tarsi the tarsier'))}</div>
    <div><h1 style="margin:0">${tr('My Stars')}</h1><p style="margin:0">${tr(total === 1 ? 'You have collected {0} star so far. Keep going!' : 'You have collected {0} stars so far. Keep going!', big)}</p><p style="margin:6px 0 0"><small>${tr('This is the work saved in this browser. If several children share this device, their work is mixed together here, so please do not use the stars as a report of what one child can do.')}</small></p></div></div>
    <div class="card" style="margin-top:18px;overflow-x:auto"><table class="tbl" style="width:100%"><thead><tr><th style="text-align:left">${tr('Topic')}</th><th>${tr('Solved')}</th><th>${tr('Stars')}</th></tr></thead><tbody>${rows}</tbody></table>
    <p><button class="btn alt small" id="resetAll">${tr('Clear all my progress')}</button></p></div>`;
  main.querySelector('#resetAll').onclick = () => { if (confirm(tr('Clear ALL progress on this device?'))) { resetAll(); renderProgress(); } };
}

// ---------- For parents & teachers (English and Filipino versions) ----------
// PISA 2025 source: GMA News, 8 September 2026 (cited by name; no link kept here).
const MATATAG_DOC = 'https://github.com/computingsg/mathph/blob/main/docs/MATATAG-ALIGNMENT.md';
const ORIGINAL = 'https://computing.sg/mathsg/';
const MY_EDITION = 'https://computing.sg/mathmy/';
const LICENCE = 'https://creativecommons.org/licenses/by-nc-sa/4.0/';
const ISSUES = 'https://github.com/computingsg/mathph/issues';
const ABOUT_EN = `
  <h1>For parents &amp; teachers</h1>
  <p><b>PH Math Thinkers</b> is free, interactive math-thinking practice for learners from <b>Grade 1</b> to <b>Grade 6</b> in the Philippines. It is in English, with a <b>Filipino</b> version of every page: press <b>FIL</b> at the top. Questions and stories are set in everyday Philippine life, from the sari-sari store, the palengke and the jeepney to town fiestas, Sinulog, Simbang Gabi and the Banaue rice terraces. Learners meet Tarsi, a tarsier from Bohol, and four friends: Amina, Migo, Kidlat and Tala.</p>
  <h3>Why this site</h3>
  <p>The Philippines scored <b>371</b> in mathematics in PISA 2025, <b>16 points</b> higher than in 2022 but still far below the OECD average (GMA News, 8 September 2026). Children need strong foundations and an understanding of <b>"the why behind the how"</b>. These pages are higher-order problem solving designed to build exactly that understanding: children reason, draw a bar model, make a guess and check it, work backwards and explain, instead of memorizing steps.</p>
  <h3>How it works</h3>
  <ul>
    <li><b>Let's Explore</b>: a short worked example, revealed one step at a time, so children think before they see the next step.</li>
    <li><b>Remember</b>: the key ideas in a few sentences.</li>
    <li><b>Practice</b>: questions marked Warm-up, Practice or Challenge. A wrong first try gives a <i>hint</i>; a second, different wrong try shows the <i>worked solution</i>, and the child can try again. Children can also press "Show me how" at any time.</li>
    <li><b>Stars</b>: earned per topic for solved questions (★★★ for 90% or more, with first tries counting most). Opening a solution earns no star, and a question solved after a hint or a solution is counted separately as "with help". Stars are encouragement, not an assessment: to check understanding, ask your child to explain an answer or solve a similar question with new numbers. Progress is stored only in this browser, so nothing is sent anywhere, and children who share a device share one record.</li>
  </ul>
  <h3>MATATAG alignment</h3>
  <p>The topics are mapped to DepEd's <b>MATATAG Mathematics curriculum</b> (2023 curriculum guide) for Grades 1 to 6, which all of Grades 1 to 6 follow from SY 2026–2027. It has three strands: <b>Number and Algebra</b>; <b>Measurement and Geometry</b>; and <b>Data and Probability</b>. Grades 1 to 3 form Key Stage 1 and Grades 4 to 6 form Key Stage 2.</p>
  <p>Many pages are <b>enrichment</b>: they use the grade's content in non-routine, higher-order problems. Some go <b>beyond MATATAG Grades 1 to 6</b> on purpose for curious learners, for example negative numbers and equations with letters (Grade 7), the volume of cylinders and cones, arrangements, the pigeonhole principle and clock-hand problems. Each topic has a "Notes for parents &amp; teachers" box saying where it fits in MATATAG, common mistakes and a tip. The full topic-by-topic map is in <a href="${MATATAG_DOC}" rel="noopener">docs/MATATAG-ALIGNMENT.md</a>.</p>
  <h3>Typing answers</h3>
  <p>Answer boxes accept whole numbers, decimals (<code>0.625</code>), fractions (<code>7/4</code>), mixed numbers (<code>1 3/4</code>) and negative numbers (<code>-5</code>). Whole numbers are typed with digits only: <code>20000</code>, not <code>20,000</code>, <code>20.000</code> or <code>20 000</code>. A decimal can have a point or a comma (<code>0.5</code> or <code>0,5</code>). Fractions must be in their <b>simplest form</b>: an equal but unsimplified fraction such as <code>10/24</code> gets a gentle "simplify it" nudge. You can leave the unit out. If your child types one, English and Filipino words both work (<code>pesos</code> or <code>piso</code>, <code>minutes</code> or <code>minuto</code>), but it must be the unit the question asks for, so <code>80 kg</code> is not accepted for a length in centimeters.</p>
  <h3>Credits and license</h3>
  <p>PH Math Thinkers is adapted from <a href="${ORIGINAL}" rel="noopener">SG Maths Thinkers</a> by ComputingSG, a Singapore site for Primary 1 to Secondary 1, by way of its Malaysian edition, <a href="${MY_EDITION}" rel="noopener">MY Maths Thinkers</a>. Its Primary 1 to 6 pages were localized for the Philippines and translated into Filipino. Each grade's topic sequence follows the contents list of a math-thinking workbook; no text or images from those books are reproduced. The <b>scene illustrations are AI-generated</b>; Tarsi the tarsier and all math diagrams are hand-coded SVG, and every diagram is drawn to match the numbers in its question. Content and illustrations are shared under <a href="${LICENCE}" rel="noopener">CC BY-NC-SA 4.0</a>; the code is MIT.</p>
  <p class="note">Spotted a mistake or have an idea? Let us know via the <a href="${ISSUES}" rel="noopener">GitHub project page</a>.</p>`;
const ABOUT_FIL = `
  <h1>Para sa mga magulang at guro</h1>
  <p>Ang <b>PH Math Thinkers</b> ay libre at interaktibong pagsasanay sa matematikong pag-iisip para sa mga batang nasa <b>Baitang 1</b> hanggang <b>Baitang 6</b> sa Pilipinas. Nasa Ingles ito, at may bersiyong <b>Filipino</b> ang bawat pahina: pindutin ang <b>FIL</b> o <b>EN</b> sa itaas. Ang mga tanong at kuwento ay hango sa pang-araw-araw na buhay sa Pilipinas, mula sa sari-sari store, palengke at dyip hanggang sa pista ng bayan, Sinulog, Simbang Gabi at hagdan-hagdang palayan ng Banaue. Makikilala ng mga bata si Tarsi, isang tarsier mula sa Bohol, at ang apat niyang kaibigan: sina Amina, Migo, Kidlat at Tala.</p>
  <h3>Bakit may ganitong site</h3>
  <p>Nakakuha ang Pilipinas ng <b>371</b> sa matematika sa PISA 2025, <b>16 na puntos</b> na mas mataas kaysa noong 2022 pero malayo pa rin sa karaniwang marka ng mga bansang OECD (GMA News, 8 Setyembre 2026). Kailangan ng mga bata ng matibay na pundasyon at ng pag-unawa sa <b>"kung bakit, hindi lamang kung paano"</b> (<i>the why behind the how</i>). Ang mga pahinang ito ay paglutas ng problema na gumagamit ng mataas na antas ng pag-iisip, at ginawa para buuin ang ganitong pag-unawa: nangangatwiran ang mga bata, gumuguhit ng bar model, humuhula at sumusuri, gumagawa nang paurong at nagpapaliwanag, sa halip na magsaulo lamang ng mga hakbang.</p>
  <h3>Paano ito gumagana</h3>
  <ul>
    <li><b>Tuklasin Natin</b>: isang maikling halimbawang may solusyon na ipinapakita nang paisa-isang hakbang, para mag-isip muna ang bata bago makita ang susunod na hakbang.</li>
    <li><b>Tandaan</b>: ang mahahalagang ideya sa ilang pangungusap.</li>
    <li><b>Pagsasanay</b>: mga tanong na may markang Pampainit, Pagsasanay o Hamon. Kapag mali ang unang subok, may lalabas na <i>pahiwatig</i>; kapag mali ulit at iba ang sagot, ipapakita ang <i>solusyon</i>, at puwedeng sumubok muli ang bata. Puwede ring pindutin ng bata ang "Ipakita kung paano" anumang oras.</li>
    <li><b>Mga Bituin</b>: nakukuha sa bawat paksa para sa mga nalutas na tanong (★★★ para sa 90% o higit pa, at pinakamabigat ang mga tamang sagot sa unang subok). Walang bituin sa pagbukas ng solusyon, at hiwalay na binibilang bilang "may tulong" ang tanong na nalutas pagkatapos ng pahiwatig o solusyon. Pampasigla ang mga bituin, hindi pagtatasa: para malaman kung naintindihan ng bata, ipapaliwanag sa kanya ang isang sagot o magbigay ng katulad na tanong na may bagong mga bilang. Sa browser na ito lamang naka-save ang progreso, kaya walang ipinapadala kahit saan, at iisa ang rekord ng mga batang naghihiraman ng device.</li>
  </ul>
  <h3>Pagkakaugnay sa MATATAG</h3>
  <p>Ang mga paksa ay iniugnay sa <b>kurikulum na MATATAG sa Matematika</b> ng DepEd (curriculum guide ng 2023) para sa Baitang 1 hanggang 6, na sinusunod ng lahat ng Baitang 1 hanggang 6 simula SY 2026–2027. Tatlo ang strand nito: <b>Number and Algebra</b> (Bilang at Alhebra); <b>Measurement and Geometry</b> (Pagsukat at Heometriya); at <b>Data and Probability</b> (Datos at Probabilidad). Ang Baitang 1 hanggang 3 ay Key Stage 1, at ang Baitang 4 hanggang 6 ay Key Stage 2.</p>
  <p>Maraming pahina ang <b>pagpapayaman</b> (enrichment): ginagamit nila ang nilalaman ng baitang sa mga problemang hindi karaniwan at nangangailangan ng mataas na antas ng pag-iisip. May ilan pang sadyang <b>lampas sa MATATAG Baitang 1 hanggang 6</b> para sa mga batang mausisa, halimbawa ang mga negatibong bilang at equation na may titik (Baitang 7), ang volume ng cylinder at cone, mga pagkakaayos (arrangements), ang pigeonhole principle at mga problema sa kamay ng orasan. Bawat paksa ay may kahong "Mga tala para sa mga magulang at guro" na nagsasabi kung saan ito bagay sa MATATAG, ang mga karaniwang pagkakamali at isang tip. Nasa <a href="${MATATAG_DOC}" rel="noopener">docs/MATATAG-ALIGNMENT.md</a> ang buong mapa ng bawat paksa.</p>
  <h3>Pag-type ng sagot</h3>
  <p>Tumatanggap ang mga kahon ng sagot ng whole number, desimal (<code>0.625</code>), fraction (<code>7/4</code>), mixed number (<code>1 3/4</code>) at negatibong bilang (<code>-5</code>). Mga digit lang ang ita-type sa whole number: <code>20000</code>, hindi <code>20,000</code>, <code>20.000</code> o <code>20 000</code>. Puwedeng tuldok o kuwit ang gamitin sa desimal (<code>0.5</code> o <code>0,5</code>). Dapat nasa <b>simplest form</b> (pinakapayak na anyo) ang fraction: ang fraction na kapareho ang halaga pero hindi pa pinapayak, gaya ng <code>10/24</code>, ay makatatanggap ng magiliw na paalala na payakin ito. Puwedeng hindi ilagay ang yunit. Kung mag-type ang bata ng yunit, tinatanggap ang salitang Ingles at Filipino (<code>pesos</code> o <code>piso</code>, <code>minutes</code> o <code>minuto</code>), pero dapat ito ang yunit na hinihingi ng tanong, kaya hindi tinatanggap ang <code>80 kg</code> para sa haba na nasa sentimetro.</p>
  <h3>Pagkilala at lisensiya</h3>
  <p>Ang PH Math Thinkers ay hinango mula sa <a href="${ORIGINAL}" rel="noopener">SG Maths Thinkers</a> ng ComputingSG, isang site sa Singapore para sa Primary 1 hanggang Secondary 1, sa pamamagitan ng bersiyon nito para sa Malaysia, ang <a href="${MY_EDITION}" rel="noopener">MY Maths Thinkers</a>. Ang mga pahina nito para sa Primary 1 hanggang 6 ay iniangkop para sa Pilipinas at isinalin sa Filipino. Ang pagkakasunod-sunod ng mga paksa sa bawat baitang ay sumusunod sa talaan ng nilalaman ng isang workbook sa matematikong pag-iisip; walang teksto o larawang kinopya mula sa mga aklat na iyon. Ang <b>mga larawan ng tagpo ay gawa ng AI</b>; si Tarsi ang tarsier at ang lahat ng diagram sa matematika ay iginuhit sa code na SVG, at bawat diagram ay iginuhit para tumugma sa mga bilang sa tanong nito. Ang nilalaman at mga larawan ay ibinabahagi sa ilalim ng <a href="${LICENCE}" rel="noopener">CC BY-NC-SA 4.0</a>; ang code ay nasa lisensiyang MIT.</p>
  <p class="note">May nakita kang mali o may mungkahi ka? Ipaalam sa amin sa <a href="${ISSUES}" rel="noopener">pahina ng proyekto sa GitHub</a>.</p>`;
function renderAbout() {
  document.title = tr('For Parents & Teachers · PH Math Thinkers');
  main.innerHTML = `<div class="card about" lang="${isFil ? 'fil' : 'en-PH'}">${isFil ? ABOUT_FIL : ABOUT_EN}</div>`;
}

route();
