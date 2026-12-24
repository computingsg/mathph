# PH Math Thinkers · Grade 1 to Grade 6

Free, interactive math-thinking (higher-order problem solving) practice for Filipino learners from Grade 1 to Grade 6
(Baitang 1 to 6), mapped to DepEd's MATATAG Mathematics curriculum. In English, with a full **Filipino** toggle on every page.
**Live site:** https://computingsg.github.io/mathph/ (the home page lists every grade; pick any grade and jump straight to any topic)

- 🔍 **Let's Explore** (Tuklasin Natin): worked examples revealed one step at a time
- 💡 **Remember** (Tandaan): the key ideas in a few sentences
- ✏️ **Practice** (Pagsasanay): questions marked Warm-up, Practice or Challenge with instant checking, a hint after a wrong first try, and a worked solution after a second wrong try
- ⭐ **Stars** per topic, saved only in the child's browser (localStorage)

## Why
The Philippines scored 371 in mathematics in PISA 2025, up 16 points from 2022 but still far below the OECD average
(GMA News, 8 Sep 2026). These pages are higher-order problem solving that builds understanding (the "why", not only the
"how"), set in everyday Philippine life: the sari-sari store, the palengke, the jeepney and the tricycle, town fiestas,
Sinulog, Simbang Gabi, the Chocolate Hills and the Banaue rice terraces. Learners meet **Tarsi**, a Philippine tarsier
from Bohol, and four friends: **Amina** (Marawi), **Migo** (Quezon City), **Kidlat** (Banaue) and **Tala** (Cebu City).

## Credits
Adapted from [SG Maths Thinkers](https://github.com/computingsg/mathsg) by ComputingSG (Singapore, Primary 1 to
Secondary 1), by way of its Malaysian edition [MY Maths Thinkers](https://github.com/computingsg/mathmy): the Primary 1
to 6 pages were localized for the Philippines and translated into Filipino. Questions and stories are **original**. Each
grade's topic sequence is modeled on the contents list of a math-thinking workbook; no text or images from those books
are reproduced. Scene illustrations are **AI-generated**; Tarsi the mascot and all math diagrams are hand-coded SVG drawn
to match each question.

## Contents
Routes keep the original level keys (`#/p1` … `#/p6`), and progress is stored by topic id.

| Grade | Route | Pages | Questions | Topics include |
|---|---|---|---|---|
| Grade 1 | `#/p1` | 33 | 270 | place value to 100, comparing length, mass and speed, missing signs, < and >, making tens, solids and flat shapes, patterns, counting shapes, queues, sum and difference, undoing number sentences, pictographs |
| Grade 2 | `#/p2` | 34 | 306 | odd and even, length and mass, the meaning of × and ÷, brackets, perimeter and area on grids, cube puzzles, missing digits, patterns, trees and intervals, sum and times, difference and times, working backwards, pictographs with a scale |
| Grade 3 | `#/p3` | 36 | 324 | decimals and fractions, units of area and volume, grouping to calculate, perimeters and areas, magic shapes, table reasoning, calendars, meeting and catching up, bar models, age problems, counting, overlapping groups, bar graphs and chance |
| Grade 4 | `#/p4` | 34 | 301 | number sense, calculation power, seeing shapes, logical thinking, math modeling, draw a model, work backwards, make a supposition, addition and multiplication principles, overlapping groups, the worst case, line graphs, line symmetry |
| Grade 5 | `#/p5` | 37 | 326 | factors and primes, area and surface area, logical thinking, journey graphs, diagrams, supposition, equations, counting routes, coloring maps, overlapping, the worst case and the pigeonhole principle, double graphs and probability |
| Grade 6 | `#/p6` | 30 | 270 | clever calculation, repeating decimals, defined operations, inequalities, powers, negative numbers, circles, cylinders and cones, arrangements, clock hands, work problems, equations, biggest and smallest, pie graphs |

Each grade ends with a Challenge Zone, and has Math Stories and Math in Life pages along the way.

**MATATAG fit.** The topics are mapped to DepEd's MATATAG Mathematics curriculum (2023 curriculum guide) for Grades 1
to 6, used by all of Grades 1 to 6 from SY 2026–2027. Many pages are enrichment, and some deliberately go beyond Grade 6
(negative numbers and equations with letters, cylinders and cones, arrangements, the pigeonhole principle, clock-hand
problems). Each topic's "Notes for parents & teachers" says where it fits; the topic-by-topic map is in
[docs/MATATAG-ALIGNMENT.md](docs/MATATAG-ALIGNMENT.md) (per-unit tables in `docs/matatag/`).

Every unit has an independent verification script in `tools/verify/` that recomputes each answer, by brute force where
possible, and checks that each puzzle has exactly one solution.

## English and Filipino
The **EN | FIL** switch in the top bar saves the choice in `localStorage` (`pmt-lang`) and reloads the page; a link with
`?lang=fil` (or `?lang=en`) sets it once. `<html lang>` is `en-PH` or `fil`. Answer checking is the same in both
languages: numbers never change, and the answer parser ignores a leading `₱`, `PHP` or `P` and units such as `pesos`,
`centavos`, `cm`, `oras` and `minuto`.

How the Filipino text gets to the page:

1. **Site shell** (buttons, headings, feedback, the For Adults page): the dictionary `FIL` in `js/i18n.js`; `t('English')`
   returns the Filipino in Filipino mode.
2. **Catalog** (grade, part and unit titles, blurbs, topic titles): `i18n/fil/catalog.json`, English → Filipino, fetched at startup.
3. **Topic content**: translators write `i18n/fil/<level>-<unitfile>.json` (keys from `node tools/i18n/extract.mjs <unit file>`),
   then
   ```
   node tools/i18n/build.mjs --check i18n/fil/p1-unit1.json   # check one file (markup, numbers, missing keys)
   node tools/i18n/build.mjs                                   # build js/i18n/fil/p1.json … p6.json
   ```
   Each built entry is `"<topicId>|<path>": [hash of the English, Filipino]`. Before a topic is shown in Filipino mode,
   the browser fetches that grade's file once, walks the topic with `js/walk.js` (the same walker as
   `tools/i18n/walk.mjs`) and swaps in each string whose English hash still matches. A missing, stale or unreachable
   translation simply stays in English.

See `LOCALISE.md` for the localization and translation rules.

## Develop
A plain static site, with no build step (only the Filipino content files are built, see above).
```
python3 -m http.server     # then open http://localhost:8000
node tests.mjs             # checks every answer key against the site's own checker
node tools/i18n/test.mjs   # Filipino layer: walker copies agree, catalog.json complete, built files have valid keys, every t() string has Filipino
for f in tools/verify/*.py tools/verify/p*/*.py; do python3 $f | tail -1; done   # independent recomputation
```
Content lives in `js/content/unitN.js` (Grade 4) and `js/content/p1/` … `js/content/p6/` (the other grades); each folder
has a `catalog.js` course map. SVG drawings (Tarsi, the kids and the math diagrams) are in `js/art.js` and the unit
files; AI illustrations are in `img/p1/` … `img/p6/`. See `AUTHORING.md` before adding content.

### Question types
- `mcq`: one answer (`answer: 2`) or several (`answer: [0, 2]`)
- `compare`: rows of `[left, right, '<' | '=' | '>']`
- `blanks`: a template with `{0}` input boxes, `{f:0,1}` fraction boxes, and `{m:0,1,2}` mixed-number boxes

Math markup in text: `[[f:7/4]]` fraction · `[[m:1 3/4]]` mixed number · `[[r:0.1(6)]]` repeating decimal.

## License
Code: MIT. Content and illustrations: CC BY-NC-SA 4.0, © ComputingSG, adapted from
[computingsg/mathsg](https://github.com/computingsg/mathsg) and [computingsg/mathmy](https://github.com/computingsg/mathmy).
