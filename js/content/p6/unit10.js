// P6 (Grade 6) Unit 9 · Data and Chance — original content, Philippine context.
// Pie graphs: percent, amounts and angles. All data on this page is made up.
import { pie } from '../charts.js';

const NOCHE = [[['Food', 'Pagkain'], 50], [['Gifts', 'Regalo'], 25], [['Decorations', 'Dekorasyon'], 15], [['Fares', 'Pamasahe'], 10]];
const RIDE = [['jeepney', 50], [['walk', 'naglalakad'], 25], ['tricycle', 20], [['bus', 'bus'], 5, '?']];
const noche = pie(NOCHE, { label: ['Pie graph of the Noche Buena budget: food 50%, gifts 25%, decorations 15%, fares 10%', 'Pie graph ng badyet sa Noche Buena: pagkain 50%, regalo 25%, dekorasyon 15%, pamasahe 10%'] });
const ride = pie(RIDE, { label: ['Pie graph of how 40 children go to school. The bus slice has no number.', 'Pie graph kung paano pumapasok ang 40 bata. Walang bilang ang hiwa ng bus.'] });
const month = pie([[['Food', 'Pagkain'], 144, ' '], [['Rent', 'Upa'], 90, '90°'], [['School', 'Paaralan'], 54, ' '], [['Savings', 'Ipon'], 72, '72°']], { total: 360, label: ['Pie graph of a monthly budget. Rent is 90 degrees and savings is 72 degrees.', 'Pie graph ng buwanang badyet. 90 degrees ang upa at 72 degrees ang ipon.'] });
const vote = pie([['turon', 150, '150°'], ['lumpia', 120, '120°'], ['puto', 90, '90°']], { total: 360, label: ['Pie graph of votes: turon 150 degrees, lumpia 120 degrees, puto 90 degrees', 'Pie graph ng mga boto: turon 150 degrees, lumpia 120 degrees, puto 90 degrees'] });

const D1 = {
  id: 'p6D1',
  title: 'Slicing Up the Noche Buena Budget',
  intro: 'A <b>pie graph</b> shows how a whole is shared. Tala\'s family uses one to plan their Christmas Eve feast, and to see where their money goes.',
  skills: ['Read a pie graph', 'Percent and angle', 'Find the whole'],
  img: { src: 'img/p6/d1-banner.webp', alt: 'At the dining table, Tala and her parents sort money into bowls beside fruits and a bibingka, with a parol glowing in the window.' },
  explore: {
    setup: 'Tala\'s family in Cebu has saved <b>₱3,000</b> for Noche Buena. They plan to use <b>50%</b> for food, <b>25%</b> for gifts, <b>15%</b> for decorations and <b>10%</b> for fares. How can Tala show the plan in one picture?',
    img: { src: 'img/p6/d1-explore.webp', alt: 'Tala and Kidlat draw a circle divided into colored slices on a big sheet of paper.' },
    steps: [
      { who: 'chloe', mood: 'think', text: 'First I check that nothing is missing: 50 + 25 + 15 + 10 = <b>100</b>. The whole budget is there.' },
      { who: 'leo', mood: 'teach', text: 'The whole circle is <b>360°</b>, and it stands for 100%. So 1% is 360° ÷ 100 = <b>3.6°</b>.' },
      { who: 'arjun', text: 'Food: 50% is half, 180°. Gifts: 25% is a quarter, 90°. Decorations: 15 × 3.6° = <b>54°</b>. Fares: 10 × 3.6° = <b>36°</b>.', art: () => noche },
      { who: 'aisyah', text: 'Check the angles: 180 + 90 + 54 + 36 = 360 ✓. Now you can draw each slice with a protractor.' },
      { who: 'chloe', text: 'How much money is that? Decorations: 15% of ₱3,000 = <b>₱450</b>. Gifts: 25% of ₱3,000 = <b>₱750</b>.' },
      { who: 'leo', mood: 'happy', text: 'So one slice has three names: a <b>percent</b>, an <b>angle</b> and an <b>amount</b>. If you know one of them and the whole, you can find the others.' },
    ],
  },
  keys: [
    { title: 'The whole', text: 'All the slices make 100%, or 360°.' },
    { title: 'Percent to angle', text: 'Percent × 3.6° = angle. For example, 20% → 72°.' },
    { title: 'Percent to amount', text: 'Percent × total = amount.' },
    { title: 'Same slice, different whole', text: 'A pie graph shows shares, not sizes. To compare two pie graphs, you need both totals.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'The graph shows how <b>40</b> children go to school. What percent of them ride a <b>bus</b>?',
      art: ride, template: '{0}%', blanks: [{ answer: 5 }], hint: 'All the slices together make 100%.', solution: ['50 + 25 + 20 = 95.', '100 − 95 = <b>5</b>%.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Look at the same <b>40</b> children. How many of them <b>walk</b> to school?',
      art: ride, template: '{0} children', blanks: [{ answer: 10 }], hint: '25% is one quarter.', solution: ['25% of 40 = 40 ÷ 4 = <b>10</b> children.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'You draw a pie graph. What angle should you use for a slice of <b>20%</b>?',
      template: '{0}°', blanks: [{ answer: 72 }], hint: 'The whole circle is 360°. Find 10% first.', solution: ['10% of 360° = 36°.', '20% = 2 × 36° = <b>72</b>°.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A slice of a pie graph has an angle of <b>45°</b>. What percent of the whole is it?',
      template: '{0}%', blanks: [{ answer: 12.5 }], hint: 'What fraction of 360° is 45°?', solution: ['[[f:45/360]] = [[f:1/8]].', '1 ÷ 8 = 0.125 = <b>12.5</b>%.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'In a pie graph of favorite sports, <b>30%</b> of the learners chose basketball. That is <b>18</b> learners. How many learners were asked altogether?',
      template: '{0} learners', blanks: [{ answer: 60 }], hint: 'If 30% is 18, how many is 10%?', solution: ['10% is 18 ÷ 3 = 6 learners.', '100% is 6 × 10 = <b>60</b> learners.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'School A has <b>200</b> learners, and <b>30%</b> of them play volleyball. School B has <b>500</b> learners, and <b>20%</b> of them play volleyball. Which statement is true?',
      options: ['School A has more volleyball players, because 30% is more than 20%.', 'School B has more volleyball players.', 'Both schools have the same number of volleyball players.', 'You cannot tell from this information.'], answer: 1, hint: 'Work out the number of players in each school.', solution: ['School A: 30% of 200 = 60. School B: 20% of 500 = 100.', '<b>School B has more volleyball players</b>, even though its slice is smaller.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Tala\'s family spends <b>₱3,000</b> as in the graph. Next year they will have <b>₱3,600</b> and keep the <b>same</b> percents. How much <b>more</b> will they spend on food next year?',
      art: noche, template: '₱{0} more', blanks: [{ answer: 300 }], hint: 'Find the food money for each year. Or find how much bigger the whole budget is.', solution: ['This year: 50% of ₱3,000 = ₱1,500. Next year: 50% of ₱3,600 = ₱1,800.', '₱1,800 − ₱1,500 = <b>₱300</b> more.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A family has a monthly budget of <b>₱18,000</b>. The savings slice is <b>72°</b> and the rent slice is <b>90°</b>. How much do they save, and how much is the rent?',
      art: month, template: 'Savings: ₱{0} &nbsp; Rent: ₱{1}', blanks: [{ answer: 3600, label: 'savings' }, { answer: 4500, label: 'rent' }], hint: 'What fraction of 360° is each slice?', solution: ['Savings: [[f:72/360]] = [[f:1/5]], and ₱18,000 ÷ 5 = <b>₱3,600</b>.', 'Rent: [[f:90/360]] = [[f:1/4]], and ₱18,000 ÷ 4 = <b>₱4,500</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: '<b>72</b> learners vote for the class party snack. The graph shows the angle of each slice. How many <b>more</b> votes did turon get than puto?',
      art: vote, template: '{0} more votes', blanks: [{ answer: 12 }], hint: 'How many degrees does one vote take?', solution: ['360° ÷ 72 = 5° for each vote.', 'Turon: 150 ÷ 5 = 30 votes. Puto: 90 ÷ 5 = 18 votes.', '30 − 18 = <b>12</b> more votes.'] },
  ],
  adult: '<b>MATATAG link:</b> <b>Grade 6</b>, Q4, Data and Probability: find the angles and percents for a pie graph, interpret it, and solve problems with it. It uses percent from Grade 6, Q2.<br><b>About the numbers:</b> the budgets and surveys on this page are made-up examples.<br><b>Common mistakes:</b> reading degrees as percent (a 90° slice is 25%, not 90%); comparing slices from two graphs without checking the totals.<br><b>Tip:</b> let your child draw a pie graph of one week of baon money, or of how they spend the 24 hours of a day. For the day, each hour is 15°.',
};
export default { p6D1: D1 };
