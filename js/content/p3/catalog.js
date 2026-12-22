// Grade 3 course map. The topic list follows the structure of the source workbook (topics only);
// all questions, stories and art in this site are original and set in the Philippines.
// Topic ids carry a "p3" prefix so they never clash with other levels (progress is stored by id).
export const PARTS = [
  { id: 'A', title: 'Math Abilities', blurb: 'Build your number sense, sense of size, calculation power, shape sense, logical thinking and modeling skills.', color: '#0b4fae' },
  { id: 'B', title: 'Math Methods', blurb: 'Learn powerful methods: draw a diagram, work backwards, add up cases, multiply choices and handle overlaps.', color: '#c9261c' },
];
export const UNITS = [
  { id: 1, part: 'A', title: 'Number Sense', icon: 'number', color: '#0b4fae',
    topics: [
      { id: 'p3t01', n: 1, title: 'Meet Decimals' },
      { id: 'p3t02', n: 2, title: 'Fractions: Meet and Compare' },
      { id: 'p3L1', n: 'Life', title: 'Math in Life: Counting with Only 0 and 1', feature: true },
    ] },
  { id: 2, part: 'A', title: 'Sense of Size', icon: 'bar', color: '#0a7285',
    topics: [
      { id: 'p3t03', n: 3, title: 'Units of Area' },
      { id: 'p3t04', n: 4, title: 'Units of Volume and Capacity' },
      { id: 'p3S1', n: 'Story', title: 'Math Story: Counting Dots on the Geoboard', feature: true },
    ] },
  { id: 3, part: 'A', title: 'Calculation Power', icon: 'calc', color: '#c9261c',
    topics: [
      { id: 'p3t05', n: 5, title: 'Group to Add and Subtract' },
      { id: 'p3t06', n: 6, title: 'Group to Multiply and Divide' },
      { id: 'p3t07', n: 7, title: 'Pick a Base Number' },
      { id: 'p3S2', n: 'Story', title: 'Math Story: The Sudoku Corner', feature: true },
      { id: 'p3L5', n: 'Life', title: 'Math in Life: Bayad Po! Jeepney Fares and Change', feature: true },
    ] },
  { id: 4, part: 'A', title: 'Shape Sense', icon: 'geometry', color: '#ffbf1f',
    topics: [
      { id: 'p3t08', n: 8, title: 'Clever Perimeters' },
      { id: 'p3t09', n: 9, title: 'Clever Areas' },
    ] },
  { id: 5, part: 'A', title: 'Logical Thinking', icon: 'logic', color: '#b81e6e',
    topics: [
      { id: 'p3t10', n: 10, title: 'Magic Number Shapes' },
      { id: 'p3t11', n: 11, title: 'Reasoning with a Table' },
      { id: 'p3t12', n: 12, title: 'Number Patterns' },
      { id: 'p3t13', n: 13, title: 'Number Tables and Calendars' },
      { id: 'p3L2', n: 'Life', title: 'Math in Life: The Question You Can\'t Say No To', feature: true },
    ] },
  { id: 6, part: 'A', title: 'Math Modeling', icon: 'model', color: '#0a7a48',
    topics: [
      { id: 'p3t14', n: 14, title: 'Meeting Problems' },
      { id: 'p3t15', n: 15, title: 'Catching Up' },
      { id: 'p3t16', n: 16, title: 'Overlapping Lengths' },
      { id: 'p3L3', n: 'Life', title: 'Math in Life: The Counting-Off Game', feature: true },
    ] },
  { id: 7, part: 'B', title: 'Draw a Diagram', icon: 'bar', color: '#0b4fae',
    topics: [
      { id: 'p3t17', n: 17, title: 'Draw to Solve Tricky Sums' },
      { id: 'p3t18', n: 18, title: 'Sum, Difference and Times' },
      { id: 'p3t19', n: 19, title: 'Age Problems' },
      { id: 'p3t20', n: 20, title: 'Repeating Patterns' },
      { id: 'p3t21', n: 21, title: 'Gaps and Intervals' },
    ] },
  { id: 8, part: 'B', title: 'Work Backwards', icon: 'back', color: '#0a7285',
    topics: [
      { id: 'p3t22', n: 22, title: 'Fixing Mistakes in × and ÷' },
      { id: 'p3S3', n: 'Story', title: 'Math Story: The Monkeys and the Rambutans', feature: true },
    ] },
  { id: 9, part: 'B', title: 'Adding Up Cases', icon: 'add', color: '#c9261c',
    topics: [
      { id: 'p3t23', n: 23, title: 'Passing the Ball' },
      { id: 'p3L4', n: 'Life', title: 'Math in Life: The Postman\'s Route', feature: true },
    ] },
  { id: 10, part: 'B', title: 'Multiplying Choices', icon: 'mult', color: '#ffbf1f',
    topics: [
      { id: 'p3t24', n: 24, title: 'Counting Shapes' },
      { id: 'p3t25', n: 25, title: 'Making Numbers with Rules' },
    ] },
  { id: 11, part: 'B', title: 'Overlapping Groups', icon: 'venn', color: '#b81e6e',
    topics: [{ id: 'p3t26', n: 26, title: 'Two Overlapping Groups' }] },
  { id: 12, part: 'B', title: 'Data and Chance', icon: 'data', color: '#0a7285',
    topics: [
      { id: 'p3D1', n: 'Life', title: 'Math in Life: Coins, Dice and Bar Graphs', feature: true },
    ] },
  { id: 13, part: 'B', title: 'Challenge Zone', icon: 'star', color: '#0a7a48',
    topics: [{ id: 'p3CZ', n: '★', title: 'Mixed Challenge Problems', feature: true }] },
];
