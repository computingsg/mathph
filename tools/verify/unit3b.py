"""Recompute the answers on The Weaver's Mirror (W1) from the grids drawn on the page."""
import json, os, subprocess
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
JS = '''const m = await import(%s);
console.log(JSON.stringify({ P: m.P, A: m.A_PANELS, E: m.E_PANELS,
  q: Object.fromEntries(m.default.W1.practice.map(q => [q.id, q.type === 'mcq' ? q.options[q.answer] : q.blanks.map(b => b.answer)])) }));'''
d = json.loads(subprocess.run(['node', '--input-type=module', '-e', JS % json.dumps('file://' + os.path.realpath(os.path.join(ROOT, 'js/content/unit3b.js')))],
                              capture_output=True, text=True, check=True).stdout)
P, q, ok = d['P'], d['q'], True
def chk(k, got, want):
    global ok
    if got != want: ok = False; print('BAD', k, 'site', got, 'expected', want)
S = lambda rows: {(r, c) for r, row in enumerate(rows) for c, x in enumerate(row) if x == 'X'}
def moves(rows):
    R, C = len(rows), len(rows[0])
    m = dict(v=lambda r, c: (r, C - 1 - c), h=lambda r, c: (R - 1 - r, c), half=lambda r, c: (R - 1 - r, C - 1 - c))
    if R == C: m.update(d1=lambda r, c: (c, r), d2=lambda r, c: (R - 1 - c, C - 1 - r))
    return m
def keeps(rows): return {k for k, f in moves(rows).items() if {f(*p) for p in S(rows)} == S(rows)}
def missing(rows, lines):
    want, m = S(rows), moves(rows)
    while True:
        more = want | {m[k](*p) for k in lines for p in want}
        if more == want: return len(want) - len(S(rows))
        want = more
name = lambda p: 'ABCDEFGHI'[p[1]] + str(p[0] + 1)
only = lambda xs: xs[0] if len(xs) == 1 else xs
chk('a', q['a'], only(['ABCD'[i] for i, g in enumerate(d['A']) if 'v' in keeps(g)]))
chk('b', q['b'], name(moves(P['b'])['v'](*next(iter(S(P['b']))))))
chk('c', q['c'], [len(keeps(P[k]) - {'half'}) for k in ('cA', 'cB')])
chk('d', q['d'], [len(S(P['d'])) + missing(P['d'], 'v')])
chk('e', q['e'], only(['ABCD'[i] for i, g in enumerate(d['E']) if keeps(g) == {'half'}]))
chk('f', q['f'], [missing(P['f'], 'v')])
F = P['flag']; flip = S([r[::-1] for r in F]); m = moves(F)
chk('g', q['g'], 'a reflection across the dashed line' if flip not in ({m['half'](*p) for p in S(F)}, S(F), {(c, 4 - r) for r, c in S(F)}, {(4 - c, r) for r, c in S(F)}) else None)
quarter = [r + '....' for r in P['h']] + ['........'] * 4
chk('h', q['h'], [3 * (len(S(quarter)) + missing(quarter, 'vh'))])
chk('i', q['i'], [missing(P['i'], 'vh')])
full = [r + r[::-1] for r in P['half']]
chk('explore', keeps(full), {'v', 'h', 'half'}); chk('explore slide', 'v' in keeps([r + r for r in P['half']]), False)
print('ALL OK' if ok else 'SOME BAD')
raise SystemExit(0 if ok else 1)
