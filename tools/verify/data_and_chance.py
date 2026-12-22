"""Recompute the answers on the Data and Chance pages (p1D1, p2D1, p3D1, D1, p5D1, p5D2, p6D1)
and compare them with the answers stored in js/content."""
import json, os, subprocess
from fractions import Fraction as F
from itertools import product
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
FILES = {'p1D1': 'p1/unit11.js', 'p2D1': 'p2/unit11.js', 'p3D1': 'p3/unit13.js', 'D1': 'unit14.js',
         'p5D1': 'p5/unit14.js', 'p5D2': 'p5/unit14.js', 'p6D1': 'p6/unit10.js'}
JS = '''const out = {};
for (const f of %s) for (const [id, t] of Object.entries((await import(f)).default))
  out[id] = Object.fromEntries(t.practice.map(q => [q.id, q.type === 'mcq' ? q.options[q.answer] : q.blanks.map(b => b.answer)]));
console.log(JSON.stringify(out));'''
paths = ['file://' + os.path.realpath(os.path.join(ROOT, 'js/content', f)) for f in sorted(set(FILES.values()))]
site = json.loads(subprocess.run(['node', '--input-type=module', '-e', JS % json.dumps(paths)], capture_output=True, text=True, check=True).stdout)
ok = True
def chk(tid, want):
    global ok
    got = site[tid]
    for q in sorted(set(got) | set(want)):
        g, w = got.get(q), want.get(q)
        if isinstance(w, (int, float, F)): w = [w.numerator, w.denominator] if isinstance(w, F) else [w]
        if g != w: ok = False; print('BAD', tid, q, 'site', g, 'expected', w)
    print('checked', tid, len(want))
top = lambda d: max(d, key=d.get)

pets = dict(dog=6, cat=4, fish=1, chicken=3); ride = dict(walk=5, tricycle=7, jeepney=3)
chk('p1D1', dict(a=pets['cat'], b=top(pets), c=[5, 7, 3], d=pets['dog'] - pets['chicken'], e=sum(pets.values()),
    f=ride['tricycle'] - ride['jeepney'], g=[ride['walk'] + 2, sum(ride.values()) + 2],
    h=[t for t in range(11) if t - (10 - t) == 2][0]))

halo = dict(Fri=3 * 10, Sat=4 * 10 + 5, Sun=5 * 10)
keys = [k for k in (1, 2, 10, 100) if all(n % k == 0 and n // k <= 5 for n in (20, 40, 50, 30))]
chk('p2D1', dict(a=3 * 2, b=7 * 2, c=40 // 5, d=halo['Sat'], e=halo['Sun'] - halo['Fri'], f=f'1 picture = {keys[0]}' if len(keys) == 1 else None,
    g=sum(halo.values()), h=24 // 6, i=30 // 5 - 30 // 10))

die = {1: 4, 2: 6, 3: 5, 4: 7, 5: 3, 6: 5}; snack = dict(banana=8, turon=12, fishball=14, taho=6)
bag = dict(red=5, blue=2, yellow=1)
chk('p3D1', dict(a='impossible', b=die[2], c=str(top(die)), d=sum(die[k] for k in (2, 4, 6)), e=snack['fishball'] - snack['taho'],
    f=sum(snack.values()), g=', '.join(sorted(bag, key=bag.get, reverse=True)), h='Heads and tails are equally likely.',
    i=[m for m in range(15) if snack['fishball'] - m == snack['banana'] + m][0]))
if sum(die.values()) != 30: ok = False; print('BAD die total')

# PAGASA climatological normals (mm), rounded here the way the pages say: to the nearest 10 mm
MANILA = [17.3, 14.2, 15.8, 23.7, 147.2, 253.5, 420.5, 432.4, 355.1, 234.8, 121.7, 67.4]
DAVAO = [140.3, 109.4, 108.4, 124.7, 158.7, 186.7, 165.0, 170.0, 170.4, 174.8, 138.1, 112.6]
r10 = lambda x: int(x / 10 + 0.5) * 10
M, D = [r10(x) for x in MANILA], [r10(x) for x in DAVAO]
mon = 'January February March April May June July August September October November December'.split()
for f, series in (('unit14.js', [M]), ('p5/unit14.js', [M, D])):
    src = open(os.path.join(ROOT, 'js/content', f), encoding='utf8').read().replace(' ', '')
    for s in series:
        if ','.join(map(str, s)) not in src: ok = False; print('BAD rainfall numbers in', f, s)
if (sum(M), sum(D)) != (2100, 1760) or sum(M[5:10]) != 1690 or sum(d > m for m, d in zip(M, D)) != 7: ok = False; print('BAD rainfall story')
baguio = (14, 22); gauge = [0, 10, 35, 40, 40, 55]
falls = [b - a for a, b in zip(gauge, gauge[1:])]
slots = ['6 a.m. to 8 a.m.', '8 a.m. to 10 a.m.', '10 a.m. to 12 nn', '12 nn to 2 p.m.', '2 p.m. to 4 p.m.']
down = [f'{mon[i]} to {mon[i+1]}' for i in (3, 4, 5, 7) if M[i + 1] < M[i]]
chk('D1', dict(a=M[4], b=down[0], c=baguio[0], d=baguio[1] - baguio[0], e=M[8] // M[10], f=sum(M[:4]),
    g='The height of a mongo seedling every day for two weeks', h=slots[falls.index(0)], i=max(falls)))

plastic, paper = [25, 30, 20], [15, 20, 35]; tot = [a + b for a, b in zip(plastic, paper)]
crop = [n for n, s in (('Manila', M), ('Davao', D)) if min(s[:4]) >= 100]
chk('p5D1', dict(a=mon[D.index(max(D))], b=M[6] - D[6], c=paper[2], d=['Grade 4', 'Grade 5', 'Grade 6'][tot.index(max(tot))],
    e=sum(plastic) - sum(paper), f=[max(M) - min(M), max(D) - min(D)], g='The number of boys and girls in each school club',
    h='Davao, because every month from January to April averages 110 mm or more' if crop == ['Davao'] else None,
    i=[sum(M) // 12, sum(m > sum(M) / 12 for m in M)]))

dice = list(product(range(1, 7), repeat=2)); coins = list(product('HT', repeat=2))
chk('p5D2', dict(a=F(1, 6), b='A die shows a number less than 7', c=F('MABUHAY'.count('A'), 7), d=F(5, 10), e=1 - F(2, 10),
    f='Box A' if F(2, 5) > F(3, 10) else None, g=F(sum(c.count('H') == 1 for c in coins), 4), h=F(sum(a + b == 7 for a, b in dice), 36),
    i=F(12 // 4 + 3, 12 + 3)))

deg = 360 / 72
chk('p6D1', dict(a=100 - 50 - 25 - 20, b=40 * 25 // 100, c=360 * 20 // 100, d=45 / 360 * 100, e=18 * 100 // 30,
    f='School B has more volleyball players.' if 500 * .2 > 200 * .3 else None, g=(3600 - 3000) // 2,
    h=[18000 * 72 // 360, 18000 * 90 // 360], i=int((150 - 90) / deg)))
print('ALL OK' if ok else 'SOME BAD')
raise SystemExit(0 if ok else 1)
