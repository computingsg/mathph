// P2 (Grade 2) Unit 10 · Data and Chance — original content, Philippine context.
// Picture graphs with a scale: one picture stands for 2, 5 or 10.
import { pictograph, table } from '../charts.js';

const PAROL = [[['Monday', 'Lunes'], 20], [['Tuesday', 'Martes'], 15], [['Wednesday', 'Miyerkoles'], 30], [['Thursday', 'Huwebes'], 25]];
const BOOKS = [[['Team Mayon', 'Mayon'], 10], [['Team Apo', 'Apo'], 6], [['Team Taal', 'Taal'], 14]];
const HALO = [[['Friday', 'Biyernes'], 30], [['Saturday', 'Sabado'], 45], [['Sunday', 'Linggo'], 50]];
const books = pictograph(BOOKS, { icon: 'book', key: 2, keyText: ['2 books', '2 aklat'], label: ['Picture graph of books read. One picture is 2 books.', 'Pictograph ng mga nabasang aklat. Ang isang larawan ay 2 aklat.'] });
const halo = pictograph(HALO, { icon: 'cup', key: 10, keyText: ['10 cups', '10 baso'], label: ['Picture graph of halo-halo sold. One picture is 10 cups. Saturday has four and a half pictures.', 'Pictograph ng nabentang halo-halo. Ang isang larawan ay 10 baso. Apat at kalahating larawan ang Sabado.'] });

const D1 = {
  id: 'p2D1',
  title: 'One Parol Means Five',
  intro: 'What if you have 90 things to show? Drawing 90 pictures takes all day! Let <b>one picture stand for many</b>. The <b>key</b> tells everyone how many.',
  skills: ['Read the key', 'Skip count', 'Choose a good key'],
  img: { src: 'img/p2/d1-banner.webp', alt: 'In a lantern workshop in Pampanga, Tala and Kidlat help an old lantern maker sort glowing star-shaped parols.' },
  explore: {
    setup: 'In San Fernando, Pampanga, Lolo Ben makes <b>parols</b>. He sells <b>20</b> on Monday, <b>15</b> on Tuesday, <b>30</b> on Wednesday and <b>25</b> on Thursday. Tala wants to show this in a picture graph.',
    img: { src: 'img/p2/d1-explore.webp', alt: 'Tala and Kidlat sit at a workshop table and arrange small paper stars in rows.' },
    art: () => table([['', ['Parols', 'Parol']], ...PAROL]),
    steps: [
      { who: 'chloe', mood: 'think', text: '20 + 15 + 30 + 25 = 90. I would have to draw <b>90</b> stars!' },
      { who: 'leo', mood: 'teach', text: 'Use a <b>key</b>. Let one star stand for <b>5</b> parols. Then 20 parols need 20 ÷ 5 = <b>4</b> stars.' },
      { who: 'arjun', text: 'Tuesday: 15 ÷ 5 = 3 stars. Wednesday: 30 ÷ 5 = 6 stars. Thursday: 25 ÷ 5 = 5 stars.', art: () => pictograph(PAROL, { icon: 'parol', key: 5, keyText: ['5 parols', '5 parol'], label: ['Picture graph of parols sold. One star is 5 parols: 4, 3, 6 and 5 stars.', 'Pictograph ng nabentang parol. Ang isang bituin ay 5 parol: 4, 3, 6 at 5 bituin.'] }) },
      { who: 'chloe', mood: 'happy', text: 'Only 18 stars! To read it, I skip count by 5s. Wednesday: 5, 10, 15, 20, 25, <b>30</b>.' },
      { who: 'weiming', text: 'Wednesday has 3 more stars than Tuesday. That is not 3 more parols. It is 3 × 5 = <b>15</b> more parols!' },
      { who: 'leo', text: 'Well spotted. Always <b>look at the key first</b>.' },
    ],
  },
  keys: [
    { title: 'Read the key first', text: 'The key says how many things <b>one</b> picture stands for.' },
    { title: 'From picture to number', text: 'Number of pictures × key = how many things.' },
    { title: 'From number to picture', text: 'How many things ÷ key = number of pictures.' },
    { title: 'Half a picture', text: 'If one picture is 10, half a picture is <b>5</b>.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Three teams read books. One picture stands for <b>2</b> books. How many books did Team <b>Apo</b> read?',
      art: books, template: '{0} books', blanks: [{ answer: 6 }], hint: 'Count by 2s along the row.', solution: ['3 pictures × 2 = <b>6</b> books.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many books did Team <b>Taal</b> read?',
      art: books, template: '{0} books', blanks: [{ answer: 14 }], hint: 'There are 7 pictures.', solution: ['7 × 2 = <b>14</b> books.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Lolo Ben sells <b>40</b> parols on Friday. One star stands for <b>5</b> parols. How many stars should Tala draw?',
      template: '{0} stars', blanks: [{ answer: 8 }], hint: 'How many 5s make 40?', solution: ['40 ÷ 5 = <b>8</b> stars.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A stall sells halo-halo. One picture stands for <b>10</b> cups. How many cups were sold on <b>Saturday</b>?',
      art: halo, template: '{0} cups', blanks: [{ answer: 45 }], hint: 'Half a picture is half of 10.', solution: ['4 whole pictures: 4 × 10 = 40.', 'Half a picture: 5.', '40 + 5 = <b>45</b> cups.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'How many <b>more</b> cups of halo-halo were sold on Sunday than on Friday?',
      art: halo, template: '{0} more', blanks: [{ answer: 20 }], hint: 'Sunday has 2 more pictures than Friday. How many cups is that?', solution: ['Sunday: 50. Friday: 30.', '50 − 30 = <b>20</b> more cups.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'You want to show these numbers on a small card: <b>20, 40, 50, 30</b>. Which key gives a clear graph with only whole pictures and no more than 5 in a row?',
      options: ['1 picture = 1', '1 picture = 2', '1 picture = 10', '1 picture = 100'], answer: 2, hint: 'Try 50. How many pictures does each key need?', solution: ['With 1 = 1, the longest row needs 50 pictures. With 1 = 2, it needs 25. That is too many.', 'With 1 = 100, there is not even one whole picture.', 'With <b>1 picture = 10</b>, the rows have 2, 4, 5 and 3 pictures.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'How many cups of halo-halo were sold on the three days <b>altogether</b>?',
      art: halo, template: '{0} cups', blanks: [{ answer: 125 }], hint: 'Read each day first, then add.', solution: ['30 + 45 + 50 = <b>125</b> cups.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Oh no, the key is missing! A row of <b>6</b> pictures shows <b>24</b> pairs of tsinelas. How many pairs does <b>one</b> picture stand for?',
      template: '{0} pairs', blanks: [{ answer: 4 }], hint: 'Share 24 equally among 6 pictures.', solution: ['24 ÷ 6 = <b>4</b> pairs.', 'Check: 6 × 4 = 24 ✓'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Kidlat and Tala each draw a graph of <b>30</b> eggs. Kidlat uses 1 picture = 5 eggs. Tala uses 1 picture = 10 eggs. How many <b>fewer</b> pictures does Tala draw?',
      template: '{0} fewer', blanks: [{ answer: 3 }], hint: 'Find how many pictures each child draws.', solution: ['Kidlat: 30 ÷ 5 = 6 pictures. Tala: 30 ÷ 10 = 3 pictures.', '6 − 3 = <b>3</b> fewer.'] },
  ],
  adult: '<b>MATATAG link:</b> <b>Grade 2</b>, Q3, Data and Probability: show data in a pictograph with a scale and interpret it. It uses the × and ÷ facts for 2, 5 and 10 from the same quarter.<br><b>Common mistakes:</b> counting pictures and forgetting the key; reading half a picture as "half" rather than half of the key.<br><b>Tip:</b> the Giant Lantern Festival in San Fernando, Pampanga is held every December. Count the parols on your street and let your child choose a key.',
};
export default { p2D1: D1 };
