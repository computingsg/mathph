# Localising PH Math Thinkers (from the Malaysian and Singapore editions)

This repo started as a copy of `computingsg/mathmy` (Malaysia, Year 1 to 6), itself adapted from `computingsg/mathsg`
(Singapore). We are turning it into a **Philippine** site for Grade 1 to Grade 6: English first (Philippine English,
American spelling), with a full **Filipino** toggle. Read `AUTHORING.md` for how a topic object is built. This file says
what to change and how to translate. The original Singapore wording is in `computingsg/mathsg` if a sentence is unclear.

Why: the Philippines scored 371 in PISA 2025 mathematics, up 16 points from 2022 but still far below the OECD average
(GMA News, 8 Sep 2026). These pages are higher-order problem solving that builds understanding ("why", not only "how"),
set in Philippine life, and mapped to DepEd's MATATAG curriculum.

Already done for every file by a global replace (check it reads well, fix grammar where needed):
`RM` → `₱`, `ringgit` → `pesos`, `Maths` → `Math`, `Year n` → `Grade n`, `tudung` → `hijab`, and the cast names below.

## 1. The cast (already changed in `js/art.js`; keep the `who:` keys)
| key | name | who they are |
|---|---|---|
| `leo` | **Tarsi** | the mascot, a Philippine tarsier from Bohol (big eyes, big ears, long tail). Was a lion, then a tiger: remove any roar, stripes, mane or tiger talk. |
| `aisyah` | **Amina** | Maranao girl from Marawi, Lanao del Sur; wears a hijab |
| `weiming` | **Migo** | boy from Quezon City, Metro Manila |
| `arjun` | **Kidlat** | Ifugao boy from Banaue, Ifugao (rice terraces) |
| `chloe` | **Tala** | Cebuana girl from Cebu City |
Pronouns are unchanged (Amina and Tala are girls; Migo and Kidlat are boys).

## 2. Localise the English (edit the unit `.js` files in place)
Do **not** change any question id, option order, answer, or the maths, except as allowed under Money below.
Change words and settings. If a change would need a different number, keep the number and pick a realistic setting.

- **Spelling and style:** Philippine English uses American spelling: color, favorite, neighbor, center, meter, liter,
  practice (verb and noun), organize, gray, program, math. "Pupils" → "learners" or "kids"; "maths" → "math".
- **Money:** `₱12.50` (no space), `50 centavos` (was sen/cents/¢), "pesos" (was ringgit/dollars). Real money: coins
  1, 5, 25 centavos and ₱1, ₱5, ₱10, ₱20; bills ₱20, ₱50, ₱100, ₱200, ₱500, ₱1000. A "₱2 note" does not exist: say
  "₱2 coupon/token/sticker" or similar instead of "note" when the number must stay.
  Old Malaysian prices are often far too cheap in pesos (₱1 is about 7 sen). First choose an item where the price is
  believable (pandesal, candy, a pencil, fishball sticks, a jeepney fare, a stamp, a ticket for a school fair). If the
  question would still be silly (a ₱45 bicycle), you **may** multiply every money amount in that one question by 10
  or 100, but only if every place agrees: setup/prompt, options, `answer`, `blanks`, hint, solution steps, `art` labels,
  and the question still uses whole numbers the same way. Then recompute the answer yourself and list the question
  in your report as "SCALED ×10: <topic>/<q id>, old answer → new answer". Never scale a worked example
  (`explore`, `master`) unless you scale every line of it. When unsure, keep the number.
- **Levels and school:** Year/Tahun → Grade. Form/Secondary → Junior High School (Grade 7 to 10). Teacher: "Teacher
  Joy", "Ma'am Santos", "Sir Reyes". Co-curricular → school club. Sports day → intramurals. Recess at the canteen.
  No national exam at the end of Grade 6 (just "end of Grade 6"). Ministry/KPM → DepEd. School year June to April
  (SY 2026–2027 has three terms). Brigada Eskwela, flag ceremony, Buwan ng Wika (August), Nutrition Month (July).
- **Names:** a mix from every region: Tagalog (Juan, Andrea, Paolo, Bea, Carlo, Aling Nena, Mang Ramon), Ilocano
  (Apolinario, Leah), Bicolano (Rhea, Nonoy), Kapampangan (Dindo, Malou), Cebuano/Visayan (Dodong, Inday, Kristine, Jun-jun),
  Hiligaynon (Ana Mae, Toto), Waray (Lorna, Bong), Moro/Muslim (Amina, Farhana, Norhaya, Abdul, Datu Ali, Hadji Omar,
  Nurhan (Tausug), Sittie (Maranao), Alimuddin), Indigenous peoples (Bugan and Kidlat (Ifugao), Lumad: Dulay (T'boli),
  Sunggod (Manobo), Ambo (Mangyan), Kawayan (Aeta), Lagtaw), Filipino-Chinese (Jun Wei, Mei, Mr. Tan, Ama Lim).
  Family words: Lola, Lolo, Tita, Tito, Ate, Kuya, Nanay, Tatay. Replace the Malaysian names that sound out of place
  (Hafiz, Nurul, Siti, Ah Ma, Kavitha, Ganesh, Rajan, Jalong, Nyanggau…) with names from this list. Keep gender.
- **Places:** Malaysia → the Philippines (or a city). Spread across Luzon (Manila, Quezon City, Baguio, Vigan, Banaue,
  Tagaytay, Batangas, Lucban, Legazpi and Mayon Volcano, Puerto Princesa, El Nido), Visayas (Cebu City, Iloilo,
  Bacolod, Bohol and the Chocolate Hills, Tacloban, Dumaguete, Kalibo, Boracay) and Mindanao (Davao, Mt. Apo,
  Cagayan de Oro, Zamboanga, Marawi and Lake Lanao, Cotabato, General Santos, Siargao, Jolo, Butuan, Bukidnon).
  Flats/taman → condo, apartment building, subdivision, barangay; "block-floor-unit" numbers → "Unit 5-12, Tower B".
  Kampung house → bahay kubo / house in the province. Lobby/void deck → covered court, barangay hall.
  Transport: jeepney, tricycle, bus, LRT/MRT (Metro Manila), beep card, ferry, bangka, habal-habal, P2P bus.
  KLCC/Petronas → SM Mall of Asia / Rizal Park / Intramuros; Zoo Negara → Manila Zoo / Avilon; Petrosains → The Mind
  Museum; KLIA → NAIA / Mactan-Cebu airport; Langkawi/Redang → Boracay / Palawan; Penang Hill → Baguio; Putrajaya →
  Rizal Park; a beach → Mactan, Siargao, Batangas.
- **Food:** roti canai/nasi lemak/teh tarik/kuih/laksa/satay/cendol → pandesal, adobo, sinigang, pancit, lumpia, lechon,
  chicken inasal, halo-halo, taho, turon, banana cue, fishball, bibingka, puto bumbong, kakanin, ensaymada, buko pie,
  calamansi juice, Guimaras mangoes, Davao durian and pomelo, satti (Zamboanga), pastil (Maguindanao), piaya (Bacolod).
  Shops: sari-sari store, palengke (wet market), carinderia, panaderya (bakery), night market, tiangge, mall.
  Mamak stall → carinderia; pasar malam → night market / tiangge; tamu → palengke.
- **Festivals and events:** Merdeka → Independence Day (12 June); Malaysia Day → Philippine flag days / National
  Heroes Day; Hari Raya → Eid'l Fitr (Hari Raya Puasa) and Eid'l Adha; ang pau → ang pao; open house → handaan / fiesta.
  Add: Sinulog (Cebu, January), Ati-Atihan (Kalibo), Dinagyang (Iloilo), Panagbenga (Baguio, February), Pahiyas (Lucban,
  15 May), Kadayawan (Davao, August), MassKara (Bacolod, October), town fiesta, Christmas season (parol, Simbang Gabi,
  Noche Buena, from September!), Undas (1 November), Chinese New Year, Shariff Kabunsuan Festival (Cotabato).
  Gawai/Kaamatan/Deepavali/Thaipusam → a local festival from the list. Christmas, Eid and CNY can stay.
- **Values (light touch, never preachy):** bayanihan (helping together), malasakit (caring), pakikipagkapwa, respect for
  elders (po/opo, mano), saving in an alkansya, sharing pasalubong, caring for the environment (clean-up drives,
  mangrove planting), honesty, being ready for typhoons (bagyo). Where a story has a moral, make it a Filipino one.
- **Weather:** tropical, wet and dry seasons, typhoons, hot summer (March to May). No snow, no haze.
- **Adult notes (`adult`):** replace "KSSR link:" with "MATATAG link:" and map to the DepEd MATATAG curriculum using §5,
  e.g. "Within MATATAG Mathematics Grade 4, Q2 (Number and Algebra: multiplication up to 1 000 000)" or
  "Enrichment: a problem-solving strategy beyond the MATATAG Grade 4 content". Keep the common-mistakes and tip parts,
  localise the tip (sari-sari store, palengke, jeepney). "Model bar" → "bar model". "BM version" → "Filipino version".
  "KBAT" → "higher-order thinking".
- **Images:** each `img` has `alt` text describing an AI picture from the Singapore edition. Update the alt to the new
  names and places when the picture still fits (a girl, a classroom, a block of flats, a market, a food stall).
  **Delete the whole `img` property** (the SVG `art` fallback then shows) only if the picture shows something that is
  clearly not Philippine (Merlion, Marina Bay, Petronas towers, a Malaysian flag, snow) or the lion/tiger mascot.
- **SVG text** inside drawings: change only words that are Malaysia/Singapore-specific. "₱" works in SVG text.

## 3. Translate to Filipino (a JSON file, not the JS)
After your English edits, for each unit file run
`node tools/i18n/extract.mjs js/content/p1/unit1.js > /tmp/<name>.en.json`
and write `i18n/fil/<level>-<unitfile>.json` (e.g. `i18n/fil/p1-unit1.json`; P4 files live at `js/content/unit4b.js`
and go to `i18n/fil/p4-unit4b.json`) with **the same keys** and the Filipino text as values. Translate every key.
Then check it with `node tools/i18n/build.mjs --check i18n/fil/p1-unit1.json` and fix every MARKUP MISMATCH,
UNKNOWN KEY and MISSING line. Read the NUMBERS DIFFER lines too: a number should only differ if it was written in words.

Rules:
- Standard Filipino (Ortograpiyang Pambansa / KWF), as in DepEd Filipino learning materials, warm and simple for
  children. Address the learner as "ikaw/mo/ka". Use "po" sparingly in dialogue to elders. Natural, not word-for-word.
- Keep **exactly**: `{0}`, `{f:0,1}`, `{m:0,1,2}`, `[[f:3/4]]`, `[[m:1 3/4]]`, `[[r:0.1(6)]]`, `**bold**` pairs, every HTML tag
  and attribute, digits, ₱ amounts, names, symbols (+ − × ÷ = < >), units (cm, m, km, kg, g, L, mL, km/h).
  Times stay as written (3:00 p.m.). Translate the words around them.
- Math terms as in DepEd Filipino materials. Where Filipino classrooms normally keep the English term, keep it (it is
  fine to write e.g. "ang **perimeter**"). Glossary:
  isahan/sampuan/sandaanan/sanlibuhan (ones/tens/hundreds/thousands), place value, pagdaragdag/pagsasama (addition),
  kabuuan (sum), pagbabawas (subtraction), diperensiya (difference), pagpaparami (multiplication), produkto (product),
  paghahati (division), kusyente (quotient), remainder, fraction/praksiyon, numerator, denominator, improper fraction,
  mixed number, desimal, porsiyento, ratio, proporsiyon, factor, multiple, prime number, composite number, GCF, LCM,
  even/odd number (bilang na even/odd), perimeter, area, volume, anggulo, parisukat (square), parihaba (rectangle),
  tatsulok (triangle), bilog (circle), radius, diameter, circumference, cube, rectangular prism, cylinder, cone,
  pyramid, sphere, average, bar model, pictograph, bar graph, pie graph, pattern/padron, tantiyahin (estimate),
  i-round off (round), paggawa nang paurong (working backwards), hula at suri (guess and check), pagpapalagay
  (supposition), pigeonhole principle, Venn diagram, pinakamasamang kaso (worst case).
- Story titles and topic titles: short and child-friendly.
- A hint stays a hint (no answer), an option stays short.
- A `kind: 'text'` answer (a word typed in a box) is checked against the English answer. If its answer is an English
  word (not a symbol or letter), add the Filipino word in the JS answer as an array, e.g. `answer: 'left'` becomes
  `answer: ['left', 'kaliwa']`. If the Filipino text keeps the English word (e.g. "even"), nothing is needed.

## Words inside drawings
The content files draw pictures with `art()` functions, so their labels are not part of `i18n/fil/*.json`. They are in
`js/i18n/fil/labels.json` (edit it by hand, there is no build step): the English label with every number written as `#`,
then the Filipino with the same number of `#`, for example `"Tap A: # h": "Gripo A: # h"`. Keep labels short, because
the drawing was laid out for the English. `node tools/i18n/test.mjs` lists any label that has no entry.

## 4. Check, then report
- `node tests.mjs` must print `0 problems` for your files (other helpers may be mid-edit in other files).
- Run your level's verify scripts (`python3 tools/verify/p1/*.py`; P4 scripts are `tools/verify/unit*.py`) if they
  cover your units, and fix anything you broke (a scaled money answer must be scaled there too).
- `grep -niE "malaysia|kssr|kbat|\\bsen\\b|rimau|tiger|tudung|kampung|mamak|pasar|nasi|roti canai|teh tarik|merdeka|raya|gawai|kaamatan|deepavali|kuala|selangor|sabah|sarawak|johor|penang|ipoh|singapore|hdb|leo\\b|dayang|aisyah|arjun|wei ming|\\bBM\\b" <your files>`
  should only show things you kept on purpose.
- Write `docs/matatag/<level>-<unitfile>.md`: a heading, then one table row per topic:
  `| topic id | English title | MATATAG grade, quarter and topic (or "Enrichment") | fit: Core / Partly / Enrichment / Beyond Grade 6 | note |`
  Note anything taught in a different grade in the Philippines, or not in MATATAG Grades 1–6 at all.
- Do not edit `catalog.js`, `index.js`, `app.js`, `engine.js`, `art.js`, `i18n.js`, `css`, other helpers' files; do not run git.

## 5. MATATAG Mathematics (DepEd, 2023 curriculum guide) at a glance
Strands: Number and Algebra; Measurement and Geometry; Data and Probability. Grade 1 to 3 is Key Stage 1, Grade 4 to 6 is
Key Stage 2. Rolled out 2024–2026; all of Grades 1–6 use it from SY 2026–2027 (three terms, same standards).
- **Grade 1:** Q1 triangles/squares/rectangles; numbers to 100 (count, read, write), ordinals to 10th, compare and
  order to 20, compose/decompose to 10; addition with sums to 20. Q2 length with non-standard units; tens and ones,
  skip counting by 2s, 5s, 10s; addition to 100 without regrouping; subtraction under 100 without regrouping; missing
  numbers; repeating patterns; pictographs without scale. Q3 halves and fourths; coins and bills to ₱100 (add, subtract).
  Q4 half and quarter turns; time (hour, half hour, quarter hour), days, weeks, months, calendar.
- **Grade 2:** Q1 circles, half/quarter circles; slides; numbers to 1 000, ordinals to 20th, place value, skip counting;
  addition to 1 000 with regrouping. Q2 money to ₱1 000; length in m and cm; subtraction under 1 000 with regrouping,
  1- and 2-step problems; increasing/decreasing patterns. Q3 pictographs with a scale; × and ÷ facts for 2, 3, 4, 5, 10
  (repeated addition, arrays, equal groups); odd and even numbers. Q4 unit and similar fractions (denominators 2–8);
  time with a.m./p.m., elapsed time; straight/curved lines, flat/curved surfaces; perimeter of triangles, squares, rectangles.
- **Grade 3:** Q1 area of squares and rectangles (sq. cm, sq. m); points, lines, rays, parallel/perpendicular lines;
  numbers to 10 000, rounding. Q2 mass (g, kg) and capacity (L, mL); money to ₱10 000; + and − to 10 000; 3–4 numbers
  with order of operations. Q3 experiments with coins and dice, tables, single bar graphs, likelihood words; × facts
  6–9, products to 10 000; patterns. Q4 division with and without remainders; fractions ≥ 1, adding/subtracting similar
  fractions; translations, line symmetry.
- **Grade 4:** Q1 acute/right/obtuse angles, protractor; triangles and quadrilaterals; perimeter of composite figures;
  numbers to 1 000 000, rounding, estimating; + and − to 1 000 000. Q2 multiplication and division (up to 3–4 digit by
  1–2 digit), MDAS order of operations, multi-step money problems; converting units of length, mass, capacity, time;
  elapsed time; proper/improper fractions and mixed numbers, number lines; adding similar fractions. Q3 equivalent
  and dissimilar fractions, simplest form; factors and multiples to 100; adding/subtracting dissimilar fractions and
  mixed numbers; line symmetry, reflections. Q4 line graphs and tables; rules of simple patterns, number sentences with
  properties; decimals to hundredths (relate to fractions, compare, order, round).
- **Grade 5:** Q1 12- and 24-hour time, world time zones; GMDAS; multiplying fractions; area of parallelograms,
  triangles, trapezoids. Q2 dividing fractions; decimals to thousandths, adding/subtracting decimals, money; divisibility
  rules; prime and composite numbers. Q3 double bar and double line graphs; theoretical probability; multiplying and
  dividing decimals. Q4 GMDAS with fractions and decimals; prisms and pyramids, nets; surface area; cubes and
  rectangular prisms (volume with non-standard units); rotation about a point.
- **Grade 6:** Q1 tessellations, transformations; four operations with decimals (to 4 places), × and ÷ by 0.1, 10, …;
  repeating decimals; four operations with fractions and mixed numbers. Q2 ratio and proportion (tables, double number
  lines); percent ↔ fractions ↔ decimals; exponents, GEMDAS. Q3 volume and capacity (cu. cm ↔ L), volume of cubes and
  rectangular prisms; area of composite figures; perimeter and area of triangles, parallelograms, trapezoids; circle
  parts, π, circumference. Q4 area of circles and composite figures with circles; pie graphs; GCF and LCM.
- **Not in MATATAG Grades 1–6 (say "Enrichment" or "Beyond Grade 6"):** negative numbers / integers and algebraic
  equations with letters (Grade 7), inequalities (Grade 7–8), speed as a rate and journey graphs (rates: Grade 7),
  volume of cylinders and cones (Grade 7–9), counting arrangements (permutations/combinations: Grade 10), pigeonhole
  principle, chickens-and-rabbits supposition, clock-hand angles, work-rate problems, defined operations, one-stroke
  routes, map colouring. Percent problems beyond Grade 6 basics (discount, interest) are Grade 7. Keep them as
  enrichment and mark them so in `adult` and the table.
