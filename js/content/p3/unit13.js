// P3 (Grade 3) Unit 12 · Data and Chance — original content, Philippine context.
// Coin and dice experiments, tables, single bar graphs (vertical and horizontal), and words for chance.
import { bars, hbars, table, C1 } from '../charts.js';

const TOSS = [12, 8];                       // Kidlat's 20 tosses: heads, tails (a made-up record)
const MORE = [52, 48];                      // the class's 100 tosses (a made-up record)
const DIE = [4, 6, 5, 7, 3, 5];             // 30 rolls: how many times each of 1–6 came up (a made-up record)
const SNACK = [[['turon', 'turon'], 12], [['banana cue', 'banana cue'], 8], [['fishball', 'fishball'], 14], [['taho', 'taho'], 6]];
const SIDES = [['heads', 'kara'], ['tails', 'krus']];
const coin = (d, max, step, label) => bars(SIDES, [{ color: C1, data: d }], { max, step, W: 260, ylab: ['Number of tosses', 'Bilang ng hagis'], label });
const die = bars([1, 2, 3, 4, 5, 6], [{ color: C1, data: DIE }], { max: 8, step: 1, ylab: ['Number of rolls', 'Bilang ng gulong'], label: ['Bar graph of 30 rolls of a die', 'Bar graph ng 30 paggulong ng dice'] });
const snack = hbars(SNACK, { max: 16, step: 2, xlab: ['Number of children', 'Bilang ng mga bata'], label: ['Bar graph of favorite merienda', 'Bar graph ng paboritong meryenda'] });

const D1 = {
  id: 'p3D1',
  title: 'Coins, Dice and Bar Graphs',
  intro: 'Will the coin land on heads or tails? You can\'t know for sure, but you can do an <b>experiment</b>, record what happens and let a <b>bar graph</b> tell the story.',
  skills: ['Record an experiment', 'Read bar graphs', 'Words for chance'],
  img: { src: 'img/p3/d1-banner.webp', alt: 'On a woven mat at home, Kidlat tosses a coin while Tala gets ready to write in her notebook. A die lies between them and a cat looks on.' },
  explore: {
    setup: 'Kidlat and Tala can\'t agree who goes first, so they toss a coin. "Heads always wins!" says Kidlat. Is that true? They toss the coin <b>20</b> times to find out.',
    img: { src: 'img/p3/d1-explore.webp', alt: 'Tala and Kidlat look closely at a coin on the mat while Tala records the result in her notebook.' },
    steps: [
      { who: 'chloe', text: 'I made a tally mark for each toss. Then I counted: heads <b>12</b>, tails <b>8</b>. That is 20 tosses.', art: () => table([['', ...SIDES], [['Tosses', 'Hagis'], ...TOSS]]) },
      { who: 'leo', mood: 'teach', text: 'Now draw a <b>bar graph</b>. The height of each bar shows the number. Read across from the top of the bar to the scale.', art: () => coin(TOSS, 14, 2, ['Bar graph: heads 12, tails 8', 'Bar graph: kara 12, krus 8']) },
      { who: 'arjun', mood: 'happy', text: 'See? Heads has 4 more. Heads is luckier!' },
      { who: 'weiming', mood: 'think', text: 'Wait. 20 tosses is not many. Let\'s ask the whole class to help and toss <b>100</b> times.', art: () => coin(MORE, 60, 10, ['Bar graph: heads 52, tails 48', 'Bar graph: kara 52, krus 48']) },
      { who: 'chloe', text: 'Heads 52, tails 48. Now the bars are almost the same height!' },
      { who: 'leo', mood: 'teach', text: 'A coin has 2 sides, and each side has the same chance. We say heads and tails are <b>equally likely</b>. A few tosses can look uneven, but that is just luck.' },
    ],
  },
  keys: [
    { title: 'Read the scale', text: 'Check what each line on the scale is worth. It may go up by 1, 2, 5 or 10.' },
    { title: 'Tall or long', text: 'Bars can stand up or lie down. The tallest or longest bar has the most.' },
    { title: 'Words for chance', text: '<b>Impossible</b>, <b>less likely</b>, <b>equally likely</b>, <b>more likely</b>, <b>certain</b>.' },
    { title: 'The coin has no memory', text: 'What happened before does not change the next toss.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'You roll a die with the numbers 1 to 6. What is the chance of rolling a <b>7</b>?',
      options: ['impossible', 'less likely', 'more likely', 'certain'], answer: 0, hint: 'Is there a 7 on the die?', solution: ['There is no 7 on the die, so it is <b>impossible</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Amina rolls a die <b>30</b> times and draws this graph. How many times did she roll a <b>2</b>?',
      art: die, template: '{0} times', blanks: [{ answer: 6 }], hint: 'Go to the top of the bar for 2, then read across.', solution: ['The bar for 2 reaches <b>6</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which number did Amina roll <b>most often</b>?',
      art: die, options: ['2', '3', '4', '6'], answer: 2, hint: 'Look for the tallest bar.', solution: ['The tallest bar is for <b>4</b>. It came up 7 times.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'How many times did Amina roll an <b>even</b> number?',
      art: die, template: '{0} times', blanks: [{ answer: 18 }], hint: 'The even numbers are 2, 4 and 6.', solution: ['2 came up 6 times, 4 came up 7 times and 6 came up 5 times.', '6 + 7 + 5 = <b>18</b> times.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'This graph shows the favorite merienda of Grade 3. How many <b>more</b> children chose fishball than taho?',
      art: snack, template: '{0} more', blanks: [{ answer: 8 }], hint: 'Each line on the scale is worth 2.', solution: ['Fishball: 14. Taho: 6.', '14 − 6 = <b>8</b> more.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'How many children are in the merienda graph <b>altogether</b>?',
      art: snack, template: '{0} children', blanks: [{ answer: 40 }], hint: 'Read the four bars. Look for a pair that makes 20.', solution: ['12 + 8 = 20 and 14 + 6 = 20.', '20 + 20 = <b>40</b> children.'] },
    { id: 'g', level: 2, type: 'mcq', prompt: 'A bag has <b>5</b> red, <b>2</b> blue and <b>1</b> yellow marble. You take one without looking. Which list goes from <b>most likely</b> to <b>least likely</b>?',
      options: ['yellow, blue, red', 'red, blue, yellow', 'blue, red, yellow', 'All three are equally likely'], answer: 1, hint: 'Which color has the most marbles?', solution: ['More marbles of a color means a better chance.', '5 is more than 2, and 2 is more than 1: <b>red, blue, yellow</b>.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'Kidlat tosses a fair coin. It lands on heads <b>5 times in a row</b>! What about the next toss?',
      options: ['Heads is more likely, because the coin is on a streak.', 'Tails is more likely, because it is tails\' turn.', 'Heads and tails are equally likely.', 'It is certain to be heads.'], answer: 2, hint: 'Does the coin remember the last five tosses?', solution: ['The coin has no memory. It still has 2 sides with the same chance.', '<b>Heads and tails are equally likely.</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Look at the merienda graph. Some children move from <b>fishball</b> to <b>banana cue</b>. Now the two bars are <b>equal</b>. How many children moved?',
      art: snack, template: '{0} children', blanks: [{ answer: 3 }], hint: 'Each child who moves makes one bar shorter by 1 and the other longer by 1.', solution: ['Fishball 14, banana cue 8. The difference is 6.', 'Each move closes the gap by 2, so 6 ÷ 2 = <b>3</b> children.', 'Check: 14 − 3 = 11 and 8 + 3 = 11 ✓'] },
  ],
  adult: '<b>MATATAG link:</b> <b>Grade 3</b>, Q3, Data and Probability: collect data from coin and die experiments, show it in tables and single bar graphs (vertical and horizontal), and describe chance in words.<br><b>About the numbers:</b> the results here are made-up examples. Yours will be different, and that is the point.<br><b>Common mistakes:</b> reading every line on the scale as 1; believing a coin is "due" to land on tails after many heads.<br><b>Tip:</b> toss a coin 20 times together, draw the graph, then do it again. Ask your child why the two graphs are not the same.',
};
export default { p3D1: D1 };
