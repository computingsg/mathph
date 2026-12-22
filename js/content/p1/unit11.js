// P1 (Grade 1) Unit 10 · Data and Chance — original content, Philippine context.
// Picture graphs without a scale: one picture stands for one child.
import { pictograph } from '../charts.js';

const FRUIT = [[['mango', 'mangga'], 6], [['banana', 'saging'], 4], [['calamansi', 'kalamansi'], 2]];
const PETS = [[['dog', 'aso'], 6], [['cat', 'pusa'], 4], [['fish', 'isda'], 1], [['chicken', 'manok'], 3]];
const RIDE = [[['walk', 'naglalakad'], 5], [['tricycle', 'tricycle'], 7], [['jeepney', 'jeepney'], 3]];
const pets = pictograph(PETS, { label: ['Picture graph of pets: dog 6, cat 4, fish 1, chicken 3', 'Pictograph ng mga alaga: aso 6, pusa 4, isda 1, manok 3'] });
const ride = pictograph(RIDE, { label: ['Picture graph of how children go to school', 'Pictograph kung paano pumapasok ang mga bata'] });

const D1 = {
  id: 'p1D1',
  title: 'Our Favorite Fruit',
  intro: 'Want to know what your class likes best? Ask everyone, then draw one picture for each answer. A <b>picture graph</b> lets you see the winner at once!',
  skills: ['Ask and record', 'Read a picture graph', 'Compare'],
  img: { src: 'img/p1/d1-banner.webp', alt: 'At recess, Amina stands by a table of mangoes, bananas and calamansi while her classmates line up, some of them holding a fruit.' },
  explore: {
    setup: 'Amina asks <b>12</b> classmates, "What is your favorite fruit?" Each child picks <b>one</b>: mango, banana or calamansi. How can she show all the answers?',
    img: { src: 'img/p1/d1-explore.webp', alt: 'Amina and Kidlat sit on the classroom floor and place fruit cards in neat rows.' },
    steps: [
      { who: 'aisyah', mood: 'think', text: 'Everyone is talking at once! I will draw <b>one fruit</b> for each child.' },
      { who: 'leo', mood: 'teach', text: 'Good idea. Put the same fruits in <b>one row</b>. Start every row at the same line, and leave the same space between pictures.', art: () => pictograph(FRUIT, { icons: ['mango', 'banana', 'calamansi'], label: ['Picture graph: mango 6, banana 4, calamansi 2', 'Pictograph: mangga 6, saging 4, kalamansi 2'] }) },
      { who: 'arjun', text: 'The mango row is the longest. Mango is the <b>favorite</b>! I count 6 mangoes, so <b>6</b> children like mango.' },
      { who: 'weiming', text: 'Banana has 4 and calamansi has 2. So <b>2 more</b> children like banana than calamansi, because 4 − 2 = 2.' },
      { who: 'leo', mood: 'happy', text: 'Check: 6 + 4 + 2 = <b>12</b>. That is everyone Amina asked. No one is missing!' },
    ],
  },
  keys: [
    { title: 'One picture, one child', text: 'Here, each picture stands for <b>1</b> answer.' },
    { title: 'Line them up', text: 'Start every row at the same line. Then the longest row has the most.' },
    { title: 'How many more?', text: 'Take away the smaller number from the bigger number.' },
    { title: 'Check the total', text: 'Add all the rows. You should get the number of children you asked.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'This graph shows the pets of some children. Each face is <b>1</b> child. How many children have a <b>cat</b>?',
      art: pets, template: '{0} children', blanks: [{ answer: 4 }], hint: 'Find the cat row. Count the faces.', solution: ['The cat row has <b>4</b> faces.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Look at the pets graph again. Which pet do the <b>most</b> children have?',
      art: pets, options: ['dog', 'cat', 'fish', 'chicken'], answer: 0, hint: 'Which row is the longest?', solution: ['The longest row is <b>dog</b>, with 6 faces.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How do these children go to school? Read the graph and fill in the numbers.',
      art: ride, template: 'walk {0} &nbsp; tricycle {1} &nbsp; jeepney {2}', blanks: [{ answer: 5, label: 'walk' }, { answer: 7, label: 'tricycle' }, { answer: 3, label: 'jeepney' }], hint: 'Count one row at a time.', solution: ['Walk <b>5</b>, tricycle <b>7</b>, jeepney <b>3</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Look at the pets. How many <b>more</b> children have a dog than a chicken?',
      art: pets, template: '{0} more', blanks: [{ answer: 3 }], hint: 'Dogs: 6. Chickens: 3.', solution: ['6 − 3 = <b>3</b> more.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'How many children are in the pets graph <b>altogether</b>?',
      art: pets, template: '{0} children', blanks: [{ answer: 14 }], hint: 'Add the four rows. Can you make 10 first?', solution: ['6 + 4 = 10.', '10 + 1 + 3 = <b>14</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Look at how children go to school. How many <b>fewer</b> children ride a jeepney than a tricycle?',
      art: ride, template: '{0} fewer', blanks: [{ answer: 4 }], hint: 'Tricycle: 7. Jeepney: 3.', solution: ['7 − 3 = <b>4</b> fewer.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: '<b>2</b> new children join the school graph. Both of them walk. How many children walk now, and how many children are there altogether?',
      art: ride, template: 'walk: {0} &nbsp; altogether: {1}', blanks: [{ answer: 7, label: 'children who walk' }, { answer: 17, label: 'children altogether' }], hint: 'Draw 2 more faces in the walk row.', solution: ['Walk: 5 + 2 = <b>7</b>.', 'Altogether: 7 + 7 + 3 = <b>17</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '<b>10</b> children choose taho or turon. <b>2 more</b> children choose taho than turon. How many choose taho?',
      template: '{0} children', blanks: [{ answer: 6 }], hint: 'Try 5 and 5 first. That is a tie. What if one child changes from turon to taho?', solution: ['5 and 5 is a tie. Move one child: 6 and 4.', '6 − 4 = 2 and 6 + 4 = 10 ✓. So <b>6</b> choose taho.'] },
  ],
  adult: '<b>MATATAG link:</b> <b>Grade 1</b>, Q2, Data and Probability: collect data with a simple interview, and show and read it in a pictograph without a scale.<br><b>Common mistakes:</b> drawing pictures of different sizes or with uneven gaps, so that a row looks longer than it should; counting one person twice.<br><b>Tip:</b> ask your family one question at dinner, such as "adobo or sinigang?", and let your child draw one spoon for each answer.',
};
export default { p1D1: D1 };
