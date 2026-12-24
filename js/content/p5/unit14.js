// P5 (Grade 5) Unit 13 · Data and Chance — original content, Philippine context.
// Double line and double bar graphs; theoretical probability.
// Rainfall: PAGASA climatological normals for Port Area (Manila) and Davao City (long-term monthly averages), rounded to the nearest 10 mm.
import { source, bars, lines, table, MONTHS, C1, C2 } from '../charts.js';

const MANILA = [20, 10, 20, 20, 150, 250, 420, 430, 360, 230, 120, 70];
const DAVAO = [140, 110, 110, 120, 160, 190, 170, 170, 170, 170, 140, 110];
const SACKS = { plastic: [25, 30, 20], paper: [15, 20, 35] };                 // a made-up clean-up drive
const cities = [{ name: ['Manila', 'Maynila'], color: C1, data: MANILA }, { name: 'Davao', color: C2, data: DAVAO, dash: true }];
const SRC = source(['Port Area (Manila) and Davao City stations. Source: PAGASA climatological normals (30-year averages), rounded to the nearest 10 mm.', 'Mga istasyon ng Port Area (Maynila) at Davao City. Pinagmulan: climatological normals ng PAGASA (30-taong average), na ini-round off sa pinakamalapit na 10 mm.']);
const rain = lines(MONTHS, cities, { max: 450, step: 50, ylab: ['Rainfall (mm)', 'Ulan (mm)'], label: ['Double line graph of average monthly rainfall in Manila and Davao', 'Double line graph ng karaniwang buwanang ulan sa Maynila at Davao'] }) + SRC;
const M = ['Manila', 'Maynila'];
const rainTable = `<div style="overflow-x:auto">${[0, 4, 8].map(i => table([['mm', ...MONTHS.slice(i, i + 4)], [M, ...MANILA.slice(i, i + 4)], ['Davao', ...DAVAO.slice(i, i + 4)]])).join('')}</div>` + SRC;
const sacks = bars([['Grade 4', 'Baitang 4'], ['Grade 5', 'Baitang 5'], ['Grade 6', 'Baitang 6']], [{ name: ['Plastic', 'Plastik'], color: C1, data: SACKS.plastic }, { name: ['Paper', 'Papel'], color: C2, data: SACKS.paper }],
  { max: 40, step: 5, ylab: ['Sacks', 'Sako'], label: ['Double bar graph of sacks of plastic and paper collected by Grades 4, 5 and 6', 'Double bar graph ng mga sako ng plastik at papel na nakolekta ng Baitang 4, 5 at 6'] });

const D1 = {
  id: 'p5D1',
  title: 'Two Cities, Two Kinds of Rain',
  intro: 'Does it rain the same way all over the Philippines? Not at all! Put two cities on <b>one</b> graph and the difference jumps out.',
  skills: ['Double line graphs', 'Double bar graphs', 'Draw conclusions'],
  img: { src: 'img/p5/d1-banner.webp', alt: 'On the left, people with umbrellas walk by Manila Bay in heavy rain. On the right, sunny Davao with a fruit stall and a tall green mountain.' },
  explore: {
    setup: 'Migo lives in Metro Manila. His cousin Bea lives in <b>Davao</b>. "It rains more in Manila," says Migo. "No, more in Davao!" says Bea. They compare PAGASA\'s <b>long-term average</b> rainfall, rounded to the nearest 10 mm.',
    img: { src: 'img/p5/d1-explore.webp', alt: 'Migo talks to his cousin on a video call. It is raining outside his window and sunny outside hers.' },
    art: () => rainTable,
    steps: [
      { who: 'leo', mood: 'teach', text: 'Two sets of data, the same months, the same unit. Use a <b>double line graph</b>. The <b>legend</b> tells you which line is which.', art: () => rain },
      { who: 'weiming', text: 'Add up the months: Manila gets about <b>2100 mm</b> a year and Davao gets about <b>1760 mm</b>. I win!' },
      { who: 'chloe', mood: 'think', text: 'But look at January to March. Davao\'s line is far <b>above</b> Manila\'s. In January it is 140 mm against 20 mm.' },
      { who: 'arjun', text: 'So count the months. Davao has more rain in January, February, March, April, May, November and December. That is <b>7 months out of 12</b>.' },
      { who: 'aisyah', text: 'Then Bea is right too! It depends on the question: the <b>whole year</b>, or <b>most months</b>.' },
      { who: 'leo', mood: 'happy', text: 'And look at the shapes. Manila\'s line has a tall peak: a dry season and a wet season. Davao\'s line is nearly <b>level</b>: some rain all year round. The shape tells a story that the totals hide.' },
    ],
  },
  keys: [
    { title: 'Read the legend', text: 'Check which line or bar belongs to which group before you read any number.' },
    { title: 'Line or bar?', text: 'Use lines for change <b>over time</b>. Use bars to compare <b>groups</b>.' },
    { title: 'Look at the gap', text: 'The bigger the gap between the lines, the bigger the difference. Where they cross, the lead changes.' },
    { title: 'Careful conclusions', text: 'Say only what the data shows. A total and a month-by-month look can give different answers.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'In which month does <b>Davao</b> get the most rain?',
      art: rain, options: ['January', 'June', 'August', 'October'], answer: 1, hint: 'Follow the dashed line with square dots.', solution: ['Davao\'s highest point is in <b>June</b>, at 190 mm.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Use the table. In <b>July</b>, how much more rain does Manila get than Davao?',
      art: rainTable, template: '{0} mm', blanks: [{ answer: 250 }], hint: 'Read both rows in the July column.', solution: ['420 − 170 = <b>250</b> mm.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'In a school clean-up drive, three grades collect sacks of plastic and paper. How many sacks of <b>paper</b> did Grade 6 collect?',
      art: sacks, template: '{0} sacks', blanks: [{ answer: 35 }], hint: 'Use the legend to find the paper bar.', solution: ['The paper bar for Grade 6 reaches <b>35</b>.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Which grade collected the <b>most sacks altogether</b>?',
      art: sacks, options: ['Grade 4', 'Grade 5', 'Grade 6', 'Grades 5 and 6 tie'], answer: 2, hint: 'Add the two bars for each grade.', solution: ['Grade 4: 25 + 15 = 40. Grade 5: 30 + 20 = 50. Grade 6: 20 + 35 = 55.', 'The answer is <b>Grade 6</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'How many more sacks of <b>plastic</b> than <b>paper</b> did the three grades collect altogether?',
      art: sacks, template: '{0} more', blanks: [{ answer: 5 }], hint: 'Add the three plastic bars. Then add the three paper bars.', solution: ['Plastic: 25 + 30 + 20 = 75. Paper: 15 + 20 + 35 = 70.', '75 − 70 = <b>5</b> more.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Use the table. For each city, find the difference between its <b>wettest</b> month and its <b>driest</b> month.',
      art: rainTable, template: 'Manila: {0} mm &nbsp; Davao: {1} mm', blanks: [{ answer: 420, label: 'difference for Manila' }, { answer: 80, label: 'difference for Davao' }], hint: 'Manila: August and February. Davao: June, and the lowest number in its row.', solution: ['Manila: 430 − 10 = <b>420</b> mm.', 'Davao: 190 − 110 = <b>80</b> mm. Davao\'s rain is much steadier.'] },
    { id: 'g', level: 2, type: 'mcq', prompt: 'Which data is best shown with a <b>double bar graph</b>?',
      options: ['The temperature every hour in Baguio and in Manila', 'The number of boys and girls in each school club', 'The height of one bamboo shoot every week', 'The favorite color of one person'], answer: 1, hint: 'You need two sets of data that compare groups, not change over time.', solution: ['<b>The number of boys and girls in each school club</b> has two sets (boys, girls) for each group (club).', 'Hourly temperature in two cities changes over time, so a double line graph is better.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'A crop needs <b>at least 100 mm</b> of rain every month for 4 months. A farmer wants to plant in <b>January</b> and use only rain. Which conclusion does the data support?',
      art: rainTable, options: ['Manila, because it gets more rain in a year', 'Davao, because every month from January to April averages 110 mm or more', 'Both cities, because both get more than 1000 mm a year', 'Neither city gets enough rain from January to April'], answer: 1, hint: 'The yearly total does not matter here. Check January, February, March and April.', solution: ['Manila: 20, 10, 20 and 20 mm. Not enough.', 'Davao: 140, 110, 110 and 120 mm. Every month is at least 100 mm.', 'The data supports <b>Davao</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Manila\'s total for the year is <b>2100 mm</b>. If the same amount fell every month, how much would fall each month? In how many months does Manila <b>really</b> get more than that?',
      art: rainTable, template: '{0} mm each month; more in {1} months', blanks: [{ answer: 175, label: 'mm each month' }, { answer: 5, label: 'number of months' }], hint: 'Divide 2100 by 12. Then compare each month with your answer.', solution: ['2100 ÷ 12 = <b>175</b> mm.', 'June 250, July 420, August 430, September 360 and October 230 are more than 175: <b>5</b> months.'] },
  ],
  adult: '<b>MATATAG link:</b> <b>Grade 5</b>, Q3, Data and Probability: choose between bar and line graphs, interpret double bar and double line graphs, and draw conclusions. Sharing a total equally (question i) leads to the average, which is enrichment here.<br><b>About the numbers:</b> the rainfall comes from PAGASA\'s climatological normals for Port Area (Manila) and Davao City, rounded to the nearest 10 mm. The <a href="https://www.pagasa.dost.gov.ph/climate/climatological-normals" target="_blank" rel="noopener">PAGASA page</a> says these are 30-year averages but does not say which years. PAGASA\'s separate station sheet for 1991–2020 gives slightly different figures (for example, 476 mm for August in Manila), so don\'t mix the two. The clean-up drive is a made-up example.<br><b>Common mistakes:</b> mixing up the two lines; using the yearly total to answer a question about certain months.<br><b>Tip:</b> ask relatives in another province when their rainy months are, then compare with yours.',
};

/* ---------- What are the chances? ---------- */
const HT = [['heads', 'kara'], ['tails', 'krus']];
const diceTable = `<div style="overflow-x:auto">${table([['+', 1, 2, 3, 4, 5, 6], ...[1, 2, 3, 4, 5, 6].map(a => [a, ...[1, 2, 3, 4, 5, 6].map(b => a + b)])])}</div>`;
const D2 = {
  id: 'p5D2',
  title: 'What Are the Chances?',
  intro: 'Time for <b>monito-monita</b>, the Christmas gift exchange! Whose name will you draw? Nobody can tell, but math can tell you <b>how likely</b> each result is.',
  skills: ['List all outcomes', 'Probability as a fraction', 'Compare chances'],
  img: { src: 'img/p5/d2-banner.webp', alt: 'In a classroom full of wrapped gifts and parols, Migo draws a folded paper from a basket while his classmates watch with excitement.' },
  explore: {
    setup: 'For monito-monita, <b>10</b> names go into a basket: <b>6</b> girls and <b>4</b> boys. Migo draws first, without looking. What is the chance that he draws a girl\'s name?',
    img: { src: 'img/p5/d2-explore.webp', alt: 'Close to the basket, Migo, Amina and Kidlat look at folded paper slips and talk about who might be drawn.' },
    steps: [
      { who: 'weiming', mood: 'think', text: 'I could draw a girl or a boy. That is two things, so the chance is 1 out of 2. Right?' },
      { who: 'aisyah', text: 'Hmm, there are more girls\' names than boys\' names. That can\'t be fair to both.' },
      { who: 'leo', mood: 'teach', text: 'List <b>every slip</b>, because each slip has the same chance. There are <b>10</b> possible outcomes, and <b>6</b> of them are girls. The probability is [[f:6/10]] = <b>[[f:3/5]]</b>.' },
      { who: 'arjun', text: 'And a boy\'s name: [[f:4/10]] = [[f:2/5]]. Look, [[f:3/5]] + [[f:2/5]] = 1. It is certain to be one or the other!' },
      { who: 'chloe', mood: 'think', text: 'What if Migo draws his <b>own</b> name? Only 1 slip out of 10 has it, so the probability is [[f:1/10]]. Then he must put it back and draw again.' },
      { who: 'leo', mood: 'happy', text: 'Probability goes from <b>0</b> (impossible) to <b>1</b> (certain). The closer it is to 1, the more likely it is.' },
    ],
  },
  keys: [
    { title: 'The fraction', text: 'Probability = number of outcomes you want ÷ number of all possible outcomes.' },
    { title: 'Equally likely', text: 'This works only when every outcome has the same chance. So count slips, not kinds.' },
    { title: 'From 0 to 1', text: '0 means impossible. 1 means certain. [[f:1/2]] means it is as likely to happen as not.' },
    { title: 'Will it or won\'t it?', text: 'Probability of happening + probability of not happening = 1.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'You roll a fair die with the numbers 1 to 6. What is the probability of rolling a <b>4</b>?',
      template: '{f:0,1}', blanks: [{ answer: 1 }, { answer: 6 }], hint: 'How many numbers can come up? How many of them are 4?', solution: ['6 possible outcomes, and 1 of them is a 4: <b>[[f:1/6]]</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Which event has a probability of <b>1</b>?',
      options: ['A coin lands on heads', 'A die shows a number less than 7', 'A die shows an 8', 'You draw your own name in monito-monita'], answer: 1, hint: 'A probability of 1 means it is certain.', solution: ['Every number on a die (1 to 6) is less than 7, so <b>a die shows a number less than 7</b> is certain.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'The letters of the word <b>MABUHAY</b> are on 7 cards. You pick one card without looking. What is the probability of picking an <b>A</b>?',
      template: '{f:0,1}', blanks: [{ answer: 2 }, { answer: 7 }], hint: 'M, A, B, U, H, A, Y. Count the A cards.', solution: ['7 cards, and 2 of them are A: <b>[[f:2/7]]</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A jar has <b>5</b> ube, <b>3</b> pinipig and <b>2</b> cashew polvorón, all wrapped the same way. You take one without looking. What is the probability that it is <b>ube</b>? Write it in simplest form.',
      template: '{f:0,1}', blanks: [{ answer: 1 }, { answer: 2 }], hint: 'How many polvorón are there altogether?', solution: ['5 + 3 + 2 = 10 polvorón, and 5 are ube.', '[[f:5/10]] = <b>[[f:1/2]]</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'The same jar has <b>5</b> ube, <b>3</b> pinipig and <b>2</b> cashew polvorón. Bea is allergic to cashew. What is the probability that the one she takes is <b>not cashew</b>? Write it in simplest form.',
      template: '{f:0,1}', blanks: [{ answer: 4 }, { answer: 5 }], hint: 'Count the ones that are not cashew. Or start from 1 and take away the cashew part.', solution: ['5 + 3 = 8 are not cashew.', '[[f:8/10]] = <b>[[f:4/5]]</b>.', 'With an allergy, a 1 in 5 chance of cashew is far too risky. She should not guess!'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'At the school fair, Box A has <b>5</b> tickets and <b>2</b> of them win. Box B has <b>10</b> tickets and <b>3</b> of them win. Which box gives you the better chance?',
      options: ['Box A', 'Box B, because it has more winning tickets', 'They are the same', 'You cannot tell'], answer: 0, hint: 'Write both chances as fractions with the same denominator.', solution: ['Box A: [[f:2/5]] = [[f:4/10]]. Box B: [[f:3/10]].', '[[f:4/10]] is greater than [[f:3/10]], so choose <b>Box A</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'You toss <b>two</b> coins, a ₱5 and a ₱10. What is the probability of getting <b>exactly one head</b>? Write it in simplest form.',
      art: table([['₱5', '₱10'], [HT[0], HT[0]], [HT[0], HT[1]], [HT[1], HT[0]], [HT[1], HT[1]]]), template: '{f:0,1}', blanks: [{ answer: 1 }, { answer: 2 }], hint: 'The table lists all 4 outcomes. How many have one head and one tail?', solution: ['Heads-tails and tails-heads each have exactly one head: 2 outcomes out of 4.', '[[f:2/4]] = <b>[[f:1/2]]</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'You roll two dice and add the numbers. The table shows all <b>36</b> outcomes. What is the probability that the sum is <b>7</b>? Write it in simplest form.',
      art: diceTable, template: '{f:0,1}', blanks: [{ answer: 1 }, { answer: 6 }], hint: 'Count the 7s in the table. They make a diagonal line.', solution: ['There are 6 sevens out of 36 outcomes.', '[[f:6/36]] = <b>[[f:1/6]]</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A bag has <b>12</b> marbles. The probability of picking a red one is [[f:1/4]]. Then <b>3 more red</b> marbles go into the bag. What is the probability of picking red <b>now</b>? Write it in simplest form.',
      template: '{f:0,1}', blanks: [{ answer: 2 }, { answer: 5 }], hint: 'First find how many red marbles there were. Remember that the total changes too.', solution: ['Red at first: [[f:1/4]] of 12 = 3.', 'Now there are 3 + 3 = 6 red marbles and 12 + 3 = 15 marbles.', '[[f:6/15]] = <b>[[f:2/5]]</b>.'] },
  ],
  adult: '<b>MATATAG link:</b> <b>Grade 5</b>, Q3, Data and Probability: describe probability as a measure of chance, and find the theoretical probability of a simple event by listing all outcomes. Two coins and two dice (g, h) are a stretch.<br><b>Common mistakes:</b> thinking "two kinds of result" always means [[f:1/2]]; comparing the number of winners without the number of tickets.<br><b>Tip:</b> before your family draws names for monito-monita, ask your child for the chance that someone draws a cousin, a tita or their own name.',
};
export default { p5D1: D1, p5D2: D2 };
