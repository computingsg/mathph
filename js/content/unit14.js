// P4 (Grade 4) Unit 13 · Data and Chance — original content, Philippine context.
// Single line graphs. Rainfall: PAGASA climatological normals for Port Area, Manila (long-term monthly averages), rounded to the nearest 10 mm.
import { source, lines, table, MONTHS, C1 } from './charts.js';

const MANILA = [20, 10, 20, 20, 150, 250, 420, 430, 360, 230, 120, 70];
const TEMP = [[6, 9, 12, 3, 6, 9], [14, 17, 21, 22, 18, 16]];                 // a made-up cool day in Baguio
const TIMES = ['6 a.m.', '9 a.m.', '12 nn', '3 p.m.', '6 p.m.', '9 p.m.'];
const GAUGE = [0, 10, 35, 40, 40, 55];                                       // a made-up rainy day: water in the gauge so far
const GT = ['6 a.m.', '8 a.m.', '10 a.m.', '12 nn', '2 p.m.', '4 p.m.'];
const MM = ['Rainfall (mm)', 'Ulan (mm)'];
const SRC = source(['Port Area station, Manila. Source: PAGASA climatological normals (30-year averages), rounded to the nearest 10 mm.', 'Istasyon ng Port Area, Maynila. Pinagmulan: climatological normals ng PAGASA (30-taong average), na ini-round off sa pinakamalapit na 10 mm.']);
const rain = lines(MONTHS, [{ color: C1, data: MANILA }], { max: 450, step: 50, ylab: MM, label: ['Line graph of the average monthly rainfall in Manila', 'Line graph ng karaniwang buwanang ulan sa Maynila'] }) + SRC;
const rainTable = `<div style="overflow-x:auto">${[0, 4, 8].map(i => table([['', ...MONTHS.slice(i, i + 4)], ['mm', ...MANILA.slice(i, i + 4)]])).join('')}</div>` + SRC;
const temp = lines(TIMES, [{ color: C1, data: TEMP[1] }], { max: 24, step: 2, ylab: ['Temperature (°C)', 'Temperatura (°C)'], label: ['Line graph of the temperature during one day in Baguio', 'Line graph ng temperatura sa isang araw sa Baguio'] });
const gauge = lines(GT, [{ color: C1, data: GAUGE }], { max: 60, step: 5, ylab: ['Water in the gauge (mm)', 'Tubig sa rain gauge (mm)'], label: ['Line graph of the water level in a rain gauge during one day', 'Line graph ng taas ng tubig sa rain gauge sa isang araw'] });

const D1 = {
  id: 'D1',
  title: 'When Does the Rain Come?',
  intro: 'PAGASA, the country\'s weather agency, has measured rain for many years. Put its numbers on a <b>line graph</b> and you can watch the rainy season arrive, month by month.',
  skills: ['Read a line graph', 'See change over time', 'Use a table'],
  img: { src: 'img/p4/d1-banner.webp', alt: 'Rain pours on a Manila street with a tricycle and palm trees while Migo and Amina check a clear rain gauge from a covered porch.' },
  explore: {
    setup: 'Migo\'s family wants to hold a big outdoor reunion in <b>Manila</b>. Which months are usually dry? Migo finds PAGASA\'s <b>long-term average</b> rainfall for each month, rounded to the nearest 10 mm.',
    img: { src: 'img/p4/d1-explore.webp', alt: 'Migo and his lola sit by the window while it rains, with paper and colored pencils on the table.' },
    art: () => rainTable,
    steps: [
      { who: 'weiming', mood: 'think', text: 'Rain is measured in <b>millimeters</b>. 250 mm in June means that all of June\'s rain would stand 250 mm deep, if none of it flowed away. That is almost as deep as my 30 cm ruler is long!' },
      { who: 'leo', mood: 'teach', text: 'Time goes <b>along the bottom</b>. The amount goes <b>up the side</b>. Put one dot for each month, then join the dots in order.', art: () => rain },
      { who: 'aisyah', text: 'The line is low and flat from January to April. Those are the dry months! It climbs fast from May and reaches its peak in <b>August</b>, at 430 mm.' },
      { who: 'arjun', text: 'The <b>steepest</b> climb is from June to July: 420 − 250 = <b>170 mm</b> more. A steep line means a big change.' },
      { who: 'chloe', text: 'From June to October: 250 + 420 + 430 + 360 + 230 = <b>1690 mm</b>. The whole year has 2100 mm. (These are estimates, because we added rounded numbers.) So most of the rain falls in just 5 months.' },
      { who: 'weiming', mood: 'happy', text: 'February is the driest, with only 10 mm. Let\'s plan the reunion for February!' },
      { who: 'leo', text: 'Good choice. But an average is not a promise. May\'s average is 150 mm. Does <b>every</b> May get 150 mm? No! Some Mays get much more and some get much less. One February can surprise you too.' },
    ],
  },
  keys: [
    { title: 'Time along the bottom', text: 'A line graph is best for something that <b>changes over time</b>.' },
    { title: 'Read a point', text: 'Go up from the time to the dot, then across to the scale.' },
    { title: 'Look at the slope', text: 'Going up means more. Going down means less. <b>Flat</b> means no change.' },
    { title: 'Steep means fast', text: 'The steeper the line, the bigger the change.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Here is the Manila rainfall graph. What is the average rainfall in <b>May</b>?',
      art: rain, template: '{0} mm', blanks: [{ answer: 150 }], hint: 'The dot for May is exactly on a line. Each line is worth 50 mm.', solution: ['The dot for May is on the <b>150</b> mm line.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Between which two months does the rainfall <b>go down</b>?',
      art: rain, options: ['April to May', 'May to June', 'June to July', 'August to September'], answer: 3, hint: 'Look for a part of the line that slopes down.', solution: ['From <b>August to September</b> the line slopes down, from 430 mm to 360 mm.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'This graph shows the temperature on one cool day in <b>Baguio</b>. What was the temperature at <b>6 a.m.</b>?',
      art: temp, template: '{0} °C', blanks: [{ answer: 14 }], hint: 'Each line on the scale is worth 2 °C.', solution: ['The first dot is on the <b>14</b> °C line.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'By how many degrees did the temperature <b>rise</b> from 6 a.m. to its highest point?',
      art: temp, template: '{0} °C', blanks: [{ answer: 8 }], hint: 'The highest dot is at 3 p.m.', solution: ['Highest: 22 °C at 3 p.m. At 6 a.m.: 14 °C.', '22 − 14 = <b>8</b> °C.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Use the table. September\'s rainfall in Manila is <b>how many times</b> November\'s?',
      art: rainTable, template: '{0} times', blanks: [{ answer: 3 }], hint: 'Find both numbers, then divide.', solution: ['September: 360 mm. November: 120 mm.', '360 ÷ 120 = <b>3</b> times.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Use the table. How much rain falls in the four dry months, <b>January to April</b>, altogether?',
      art: rainTable, template: '{0} mm', blanks: [{ answer: 70 }], hint: 'Add four small numbers.', solution: ['20 + 10 + 20 + 20 = <b>70</b> mm. That is as much as in December alone!'] },
    { id: 'g', level: 2, type: 'mcq', prompt: 'Which of these is <b>best</b> shown with a line graph?',
      options: ['The favorite ulam of each child in a class', 'The height of a mongo seedling every day for two weeks', 'The number of dogs, cats and birds in a barangay', 'The colors of the jeepneys on a street'], answer: 1, hint: 'Which one changes over time?', solution: ['A line graph shows change over time.', '<b>The height of a mongo seedling every day</b> changes over time. The others compare groups, so use a bar graph.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'On a rainy day, Amina reads the water level in her rain gauge every 2 hours. She does <b>not</b> empty it. When did it <b>not rain at all</b>?',
      art: gauge, options: ['6 a.m. to 8 a.m.', '8 a.m. to 10 a.m.', '10 a.m. to 12 nn', '12 nn to 2 p.m.', '2 p.m. to 4 p.m.'], answer: 3, hint: 'If no rain falls, the water level stays the same. What does the line look like?', solution: ['The line is flat from <b>12 nn to 2 p.m.</b> The level stayed at 40 mm, so no rain fell.', 'Careful: the gauge <b>adds up</b> the rain. In the monthly graph, a flat line would mean that each month gets the <b>same</b> amount, not zero.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Look at Amina\'s rain gauge again. In which 2 hours did it rain the <b>hardest</b>? How many millimeters fell in those 2 hours?',
      art: gauge, template: '{0} mm', blanks: [{ answer: 25 }], hint: 'Find the steepest part. Then subtract the two readings.', solution: ['The steepest part is from 8 a.m. to 10 a.m.', 'The level rose from 10 mm to 35 mm: 35 − 10 = <b>25</b> mm.'] },
  ],
  adult: '<b>MATATAG link:</b> <b>Grade 4</b>, Q4, Data and Probability: show and interpret data over time in a table or a single line graph, and solve problems with it.<br><b>About the numbers:</b> the monthly rainfall comes from PAGASA\'s climatological normals for Port Area, Manila, rounded to the nearest 10 mm. The <a href="https://www.pagasa.dost.gov.ph/climate/climatological-normals" target="_blank" rel="noopener">PAGASA page</a> says these are 30-year averages but does not say which years. PAGASA\'s separate station sheet for 1991–2020 gives slightly different figures (for example, 476 mm for August in Manila), so don\'t mix the two. The Baguio day and Amina\'s rain gauge are made-up examples.<br><b>Common mistakes:</b> reading a flat line in the rain gauge graph as "steady rain", when it means no rain; misreading a scale that does not go up by 1.<br><b>Tip:</b> put a straight-sided clear container outside and measure the rain with a ruler. During a typhoon, stay indoors and follow PAGASA\'s bulletins instead.',
};
export default { D1 };
