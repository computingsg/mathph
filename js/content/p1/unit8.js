// P1 Unit 8 · Draw a Diagram — original content, Philippine context.
// Topics: queue problems; giving to make equal; sum and difference.
import { bars, queue } from '../p2/unit8.js';

const U = (n, fill, text = '') => ({ n, fill, text });

// ---------- t22 · Queue problems ----------
const t22 = {
  id: 'p1t22',
  title: 'Queue Problems',
  intro: 'In a queue, draw each person as a circle. "4th from the front" means 3 people are in front. If you count from the front <b>and</b> from the back, the person in the middle gets counted <b>twice</b>, so take 1 away.',
  skills: ['Draw the queue', 'In front and behind', 'Don\'t count anyone twice'],
  img: { src: 'img/p1/t22-banner.webp', alt: 'A sorbetero (ice-cream vendor) at his cart under a big umbrella serves a family in the park.' },
  explore: {
    setup: 'At Mang Ramon\'s sorbetes cart in Rizal Park, Tala waits patiently for her turn. She is <b>4th from the front</b> and <b>3rd from the back</b> of the queue. How many people are in the queue?',
    img: { src: 'img/p1/t22-explore.webp', alt: 'Six children line up at a painted sorbetes cart with a big umbrella. The sorbetero holds an ice-cream cone.' },
    art: () => queue(6, { hl: [4], label: 'A queue of 6 people; the 4th from the front, Tala, is in red' }),
    steps: [
      { who: 'chloe', mood: 'think', text: '4 + 3 = 7 people?' },
      { who: 'leo', mood: 'teach', text: 'Let\'s draw it. From the front: 1, 2, 3, then Tala is <b>4th</b>. From the back: 1, 2, then Tala is <b>3rd</b>.' },
      { who: 'arjun', text: 'So 3 people in front of Tala, Tala herself, and 2 people behind her.' },
      { who: 'leo', mood: 'teach', text: '3 + 1 + 2 = <b>6</b>. When you did 4 + 3, Tala was counted twice. 7 − 1 = 6 ✓.' },
      { who: 'chloe', mood: 'happy', text: 'I am only one person, so I should be counted once!' },
    ],
  },
  keys: [
    { title: 'Draw it', text: 'One circle for each person.' },
    { title: '4th from the front', text: 'means 3 people are in front.' },
    { title: 'Counted twice', text: 'Front place + back place − 1 = everyone.' },
    { title: 'People between', text: 'Between the 3rd and the 8th: 8 − 3 − 1 = 4 people.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Migo is <b>5th</b> from the front of a queue. How many people are in front of him?',
      art: queue(7, { hl: [5], label: 'A queue of 7 with the 5th from the front in red' }),
      template: '{0} people', blanks: [{ answer: 4 }], hint: 'Count the people before him.', solution: ['1st, 2nd, 3rd and 4th are in front of him.', '<b>4</b> people.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: '<b>3</b> people are in front of Amina and <b>2</b> people are behind her. How many people are in the queue?',
      template: '{0} people', blanks: [{ answer: 6 }], hint: 'Don\'t forget Amina!', solution: ['3 + 1 + 2 = <b>6</b> people.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: '<b>9</b> children stand in a row. Kidlat is <b>4th</b> from the left. What place is he from the right?',
      art: queue(9, { hl: [4], label: '9 children in a row; the 4th from the left is in red' }),
      template: '{0}th', blanks: [{ answer: 6 }], hint: 'How many are to his right? Then add 1.', solution: ['To his right: 9 − 4 = 5 children.', 'So he is 5 + 1 = <b>6th</b> from the right.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Tala is <b>3rd</b> from the front. Kidlat is <b>8th</b> from the front. How many people are <b>between</b> them?',
      art: queue(9, { hl: [3, 8], label: 'A queue with the 3rd and the 8th from the front in red' }),
      template: '{0} people', blanks: [{ answer: 4 }], hint: 'The 4th, 5th, 6th and 7th.', solution: ['Between them: 4th, 5th, 6th, 7th.', '<b>4</b> people (8 − 3 − 1 = 4).'] },
    { id: 'e', level: 2, type: 'blanks', prompt: '<b>10</b> people line up for pancit at the carinderia. Amina is <b>3rd</b> from the front. How many people are <b>behind</b> her?',
      template: '{0} people', blanks: [{ answer: 7 }], hint: 'Take away Amina and the people in front.', solution: ['In front: 2. Amina: 1.', '10 − 2 − 1 = <b>7</b> people behind.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Migo is <b>6th</b> from the front and <b>6th</b> from the back. How many people are in the queue?',
      template: '{0} people', blanks: [{ answer: 11 }], hint: '6 + 6, but he is counted twice.', solution: ['5 in front + Migo + 5 behind.', '5 + 1 + 5 = <b>11</b> people.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: '<b>12</b> learners line up for the flag ceremony. Tala is <b>5th</b> from the front. Kidlat is <b>5th</b> from the back. How many learners are between them?',
      template: '{0} learners', blanks: [{ answer: 2 }], hint: 'What place is Kidlat from the front?', solution: ['Kidlat is 12 − 5 + 1 = 8th from the front.', 'Between the 5th and the 8th: 6th and 7th, <b>2</b> learners.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '<b>15</b> children stand in a row. Migo is <b>7th</b> from the left. Amina is <b>4</b> places to his right. What place is Amina from the <b>right</b>?',
      template: '{0}th', blanks: [{ answer: 5 }], hint: 'First find Amina\'s place from the left.', solution: ['Amina is 7 + 4 = 11th from the left.', 'From the right: 15 − 11 + 1 = <b>5th</b>.'] },
  ],
  adult: '<b>MATATAG link:</b> Within MATATAG Mathematics Grade 1, Q1 (ordinal numbers to 10th) and Q2 (addition and subtraction under 100). Places beyond 10th (h: 11th) are Grade 2, Q1 (ordinals to 20th). Two-way counting is Enrichment (higher-order thinking).<br><b>Common mistakes:</b> adding the two positions without taking away the person counted twice; forgetting the person themselves.<br><b>Tip:</b> line up soft toys and act out each question, or count places in the line at the canteen or the jeepney terminal.',
};

// ---------- t23 · Give and make equal ----------
const t23 = {
  id: 'p1t23',
  title: 'Give and Make Equal',
  intro: 'If one person has <b>more</b> and wants to share so that both have the <b>same</b>, they do not give away all the extra. They give away <b>half of the difference</b>. Draw two bars to see it: cut the extra part into two equal halves.',
  skills: ['Find the difference', 'Give half of the difference', 'Check both are the same'],
  img: { src: 'img/p1/t23-banner.webp', alt: 'A girl shares candies from a jar with a younger boy on the living-room floor.' },
  explore: {
    setup: 'Kidlat has <b>12</b> candies. His sister Bugan has <b>6</b> candies. How many candies should Kidlat give her so that they have the <b>same</b>?',
    img: { src: 'img/p1/t23-explore.webp', alt: 'Kidlat sits on the floor sharing candies with his little sister, with a tin of candies between them.' },
    art: () => bars([{ name: 'Sister', segs: [U(6, '#3a97e8', '6')] }, { name: 'Kidlat', segs: [U(6, '#3a97e8', '6'), U(3, '#ee4b38', '3'), U(3, '#ffd27a', '3')] }], { u: 20, braces: [{ row: 1, from: 6, to: 12, text: '6 more' }], label: 'Bar model: sister 6; Kidlat 12, with his extra 6 split into 3 and 3' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'I have 6 more than her. Do I give her all 6?' },
      { who: 'leo', mood: 'teach', text: 'Then you would have 6 and she would have 12. Now <b>she</b> has more! Look at the bars.' },
      { who: 'aisyah', text: 'The extra part is 6. Cut it into two halves: 3 and 3. Give her <b>one half</b>.' },
      { who: 'leo', mood: 'teach', text: 'Kidlat gives <b>3</b>. Then Kidlat has 12 − 3 = 9 and his sister has 6 + 3 = 9.' },
      { who: 'arjun', mood: 'happy', text: '9 and 9. Fair and square!' },
    ],
  },
  keys: [
    { title: 'Difference', text: 'Bigger − smaller = the extra part.' },
    { title: 'Half of it', text: 'Give away half of the extra part.' },
    { title: 'Check', text: 'Both should end up with the same number.' },
    { title: 'Middle', text: 'They both end up halfway between: 6 and 12 meet at 9.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Migo has <b>8</b> stickers. Tala has <b>4</b>. How many should Migo give Tala so that they have the same?',
      art: bars([{ name: 'Tala', segs: [U(4, '#3a97e8', '4')] }, { name: 'Migo', segs: [U(4, '#3a97e8', '4'), U(2, '#ee4b38'), U(2, '#ffd27a')] }], { u: 24, braces: [{ row: 1, from: 4, to: 8, text: '4 more' }], label: 'Bar model: Tala 4, Migo 8 with an extra 4 split in two' }),
      template: '{0} stickers', blanks: [{ answer: 2 }], hint: 'The difference is 4. Give half.', solution: ['8 − 4 = 4. Half of 4 is 2.', 'He gives <b>2</b>: then both have 6.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'For the town fiesta, Kidlat\'s Nanay fills two plates with puto for the neighbors. One plate has <b>10</b> and the other has <b>6</b>. After moving some so that both plates are the same, how many puto are on each plate?',
      template: '{0} puto', blanks: [{ answer: 8 }], hint: 'Altogether 16. Half each.', solution: ['10 + 6 = 16 puto altogether.', 'Half of 16 is <b>8</b> on each plate (move 2).'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Kidlat has <b>9</b> marbles and Amina has <b>3</b>. How many should Kidlat give Amina so that they have the same?',
      template: '{0} marbles', blanks: [{ answer: 3 }], hint: 'The difference is 6.', solution: ['9 − 3 = 6. Half of 6 is 3.', 'He gives <b>3</b>: both have 6.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'After Tala gives Migo <b>2</b> marbles, they each have <b>7</b>. How many did each of them have at first?',
      template: 'Tala {0}, Migo {1}', blanks: [{ answer: 9 }, { answer: 5 }], hint: 'Undo it: Tala takes the 2 back.', solution: ['Tala had 7 + 2 = 9.', 'Migo had 7 − 2 = <b>5</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Kidlat has <b>6</b> more pencils than Tala. How many should he give her so that they have the same?',
      template: '{0} pencils', blanks: [{ answer: 3 }], hint: 'Half of the difference.', solution: ['The difference is 6.', 'Half of 6 is <b>3</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Three friends have <b>5</b>, <b>7</b> and <b>9</b> stickers. The friend with 9 gives some to the friend with 5 so that <b>all three</b> have the same. How many does she give?',
      template: '{0} stickers', blanks: [{ answer: 2 }], hint: 'Everyone should end up with the middle number.', solution: ['5 + 7 + 9 = 21, and 21 shared by 3 is 7 each.', 'The friend with 9 gives <b>2</b> to the friend with 5.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Migo gives Amina <b>4</b> cards. Now they have the <b>same</b>. How many <b>more</b> cards did Migo have than Amina at first?',
      art: bars([{ name: 'Amina', segs: [U(5, '#3a97e8')] }, { name: 'Migo', segs: [U(5, '#3a97e8'), U(4, '#ee4b38', '4'), U(4, '#ffd27a', '4')] }], { u: 20, label: 'Bar model: Migo had two parts of 4 more than Amina' }),
      template: '{0} more', blanks: [{ answer: 8 }], hint: 'The 4 he gave is only half of the difference.', solution: ['Giving 4 makes them equal, so 4 is half of the difference.', 'The difference was 4 + 4 = <b>8</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'For Eid\'l Fitr, three jars hold <b>12</b>, <b>8</b> and <b>4</b> cookies. Amina\'s Lola moves cookies so all three jars are the same. What is the <b>fewest</b> number of cookies she must move?',
      template: '{0} cookies', blanks: [{ answer: 4 }], hint: 'Each jar should have 8.', solution: ['12 + 8 + 4 = 24, so each jar needs 8.', 'Move 4 cookies from the first jar to the third: <b>4</b> cookies.'] },
  ],
  adult: '<b>MATATAG link:</b> Within MATATAG Mathematics Grade 1, Q1 (addition with sums to 20) and Q2 (subtraction, comparing two amounts: "how many more"). Equalizing by giving half the difference is Enrichment (higher-order thinking) and a first bar model idea.<br><b>Common mistakes:</b> giving the whole difference; forgetting that the giver also loses what they give.<br><b>Tip:</b> act it out with two piles of ₱1 coins and move them one at a time.',
};

// ---------- t24 · Sum and difference ----------
const t24 = {
  id: 'p1t24',
  title: 'Sum and Difference',
  intro: 'If you know how many two people have <b>altogether</b> (the sum) and how many <b>more</b> one has (the difference), draw two bars. Take away the extra part: what is left is <b>two equal parts</b>. Halve it to find the smaller amount, then add the extra for the bigger amount.',
  skills: ['Draw two bars', 'Take away the extra', 'Halve, then add back'],
  img: { src: 'img/p1/t24-banner.webp', alt: 'Children play marbles (holen) in a chalk circle under a big tree in the barangay plaza, near a basketball hoop and a parked tricycle.' },
  explore: {
    setup: 'Tala and Kidlat have <b>10</b> marbles altogether. Tala has <b>2 more</b> than Kidlat. How many marbles does each of them have?',
    img: { src: 'img/p1/t24-explore.webp', alt: 'Tala and Kidlat squat on the ground outside a nipa hut and play holen (marbles) around a ring drawn in the soil.' },
    art: () => bars([{ name: 'Kidlat', segs: [U(4, '#3a97e8', '?')] }, { name: 'Tala', segs: [U(4, '#3a97e8', '?'), U(2, '#ee4b38', '2')] }], { u: 26, braces: [{ row: 1, from: 4, to: 6, text: '2 more', top: true }], label: 'Bar model: Kidlat one part; Tala one part and 2 more; 10 altogether' }),
    steps: [
      { who: 'chloe', mood: 'think', text: '10 altogether… 5 and 5? But then I wouldn\'t have 2 more.' },
      { who: 'leo', mood: 'teach', text: 'Look at the bars. Take away Tala\'s <b>extra 2</b>: 10 − 2 = 8.' },
      { who: 'arjun', text: 'Now the bars are the same. 8 shared into 2 equal parts is <b>4</b> each. So I have 4.' },
      { who: 'leo', mood: 'teach', text: 'Tala has 4 + 2 = <b>6</b>. Check: 6 + 4 = 10 ✓ and 6 − 4 = 2 ✓.' },
      { who: 'chloe', mood: 'happy', text: 'Take away the extra, halve it, then add the extra back!' },
    ],
  },
  keys: [
    { title: 'Two bars', text: 'The bigger bar has an extra piece.' },
    { title: 'Take away the extra', text: 'Sum − difference = two equal parts.' },
    { title: 'Halve', text: 'Half of that is the smaller amount.' },
    { title: 'Add back', text: 'Smaller + difference = bigger. Then check the sum.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Two numbers add up to <b>8</b>. One is <b>2 more</b> than the other. What are they?',
      template: 'bigger {0}, smaller {1}', blanks: [{ answer: 5 }, { answer: 3 }], hint: '8 − 2 = 6. Half of 6?', solution: ['8 − 2 = 6, and half of 6 is 3.', 'Smaller <b>3</b>, bigger 3 + 2 = <b>5</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Migo and Amina have <b>12</b> stickers altogether. Migo has <b>4 more</b> than Amina. How many does each have?',
      art: bars([{ name: 'Amina', segs: [U(4, '#3a97e8', '?')] }, { name: 'Migo', segs: [U(4, '#3a97e8', '?'), U(4, '#ee4b38', '4')] }], { u: 22, label: 'Bar model: Amina one part; Migo one part and 4 more; 12 altogether' }),
      template: 'Migo {0}, Amina {1}', blanks: [{ answer: 8 }, { answer: 4 }], hint: '12 − 4 = 8. Half of 8?', solution: ['12 − 4 = 8. Half of 8 is 4: Amina has 4.', 'Migo has 4 + 4 = <b>8</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Two boxes hold <b>15</b> pencils altogether. The red box has <b>3 more</b> than the blue box. How many in each?',
      template: 'red {0}, blue {1}', blanks: [{ answer: 9 }, { answer: 6 }], hint: '15 − 3 = 12.', solution: ['15 − 3 = 12, half is 6: blue has 6.', 'Red has 6 + 3 = <b>9</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'There are <b>20</b> learners in the school choir. There are <b>6 more</b> girls than boys. How many girls and how many boys?',
      template: 'girls {0}, boys {1}', blanks: [{ answer: 13 }, { answer: 7 }], hint: '20 − 6 = 14.', solution: ['20 − 6 = 14, half is 7: 7 boys.', '7 + 6 = <b>13</b> girls.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Kidlat is <b>2 years older</b> than his sister. Their ages add up to <b>12</b>. How old is each of them?',
      template: 'Kidlat {0}, sister {1}', blanks: [{ answer: 7 }, { answer: 5 }], hint: '12 − 2 = 10.', solution: ['12 − 2 = 10, half is 5: his sister is 5.', 'Kidlat is 5 + 2 = <b>7</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Two numbers add up to <b>17</b>. Their difference is <b>5</b>. What are they?',
      template: 'bigger {0}, smaller {1}', blanks: [{ answer: 11 }, { answer: 6 }], hint: '17 − 5 = 12.', solution: ['17 − 5 = 12, half is 6.', 'Smaller <b>6</b>, bigger <b>11</b>. Check: 11 + 6 = 17 ✓.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Two numbers add up to <b>30</b>. One is <b>10 more</b> than the other. What are they?',
      template: 'bigger {0}, smaller {1}', blanks: [{ answer: 20 }, { answer: 10 }], hint: '30 − 10 = 20.', solution: ['30 − 10 = 20, half is 10.', 'Smaller <b>10</b>, bigger <b>20</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Amina and Tala have <b>24</b> beads altogether. If Amina gives Tala <b>2</b> beads, they will have the <b>same</b>. How many did each have at first?',
      template: 'Amina {0}, Tala {1}', blanks: [{ answer: 14 }, { answer: 10 }], hint: 'After giving, each has half of 24.', solution: ['After giving, each has 12.', 'At first Amina had 12 + 2 = <b>14</b> and Tala had 12 − 2 = <b>10</b>.'] },
  ],
  adult: '<b>MATATAG link:</b> Within MATATAG Mathematics Grade 1, Q1 and Q2 (addition and subtraction: problem solving). Sum-and-difference problems with bar models are Enrichment (higher-order thinking) that prepares for 1- and 2-step problems in Grade 2, Q2 and bar models in later grades.<br><b>Common mistakes:</b> halving the total straight away; forgetting to add the difference back for the bigger amount.<br><b>Tip:</b> draw the two bars every time, even when the numbers are small.',
};

export default { p1t22: t22, p1t23: t23, p1t24: t24 };
