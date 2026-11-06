"""Build the use_figma code that compares one production page against one Figma frame.

usage: python3 build-diff.py <page.json> <figmaFrameId> [--inner] [--ignore "Texto 1|Texto 2"] [--cut "Texto"] [--max 2]

<page.json>  output of extract-styles.js for one route and viewport.
--inner      drop the header (y < first section) and everything from the footer down;
             use it on every page after the first, where header and footer are already compared.
--ignore     texts to skip anywhere (sticky nav links measured at the scroll position, for example).
--cut        drop this text and everything after it (a closing block repeated on every page).
--max        keep at most N texts per (section, size, weight, line-height, color, tracking);
             keeps the code under the 50 KB use_figma limit without losing a style.
Writes <page>.fig.js next to the JSON and prints its size. Paste its content into use_figma.
"""
import json, os, sys

args = sys.argv[1:]
src, frame = args[0], args[1]
opt = lambda k, d=None: args[args.index(k) + 1] if k in args else d
inner = '--inner' in args
ignore = set(filter(None, (opt('--ignore', '') or '').split('|')))
cut = opt('--cut')
cap = int(opt('--max', '0'))

d = json.load(open(src))
secs = [m for m in d['mods'] if m['tag'] == 'section']
top = secs[0]['y'] if secs else 0
foot = next((m['y'] for m in d['mods'] if m['tag'] == 'footer'), 1e9)
clean = lambda s: s.replace(' ', ' ').replace('\xa0', ' ')

P = []
for t in d['texts']:
    if t['t'] in ignore:
        continue
    if inner and not (top <= t['y'] < foot):
        continue
    P.append([clean(t['t'])[:40], t['x'], t['y'], t['w'], t['fs'], t['fw'], t['lh'], t['ls'], t['c'], t['fst']])

if cut:
    idx = [i for i, p in enumerate(P) if p[0].startswith(cut)]
    if idx:
        P = P[:idx[-1]]

if cap:
    seen, Q = {}, []
    for p in P:
        sec = max([i for i, m in enumerate(secs) if m['y'] <= p[2]] or [0])
        k = (sec, p[4], p[5], p[6], p[8], p[7])
        seen[k] = seen.get(k, 0) + 1
        if seen[k] <= cap:
            Q.append(p)
    P = Q

tpl = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'figma-text-diff.tpl.js')).read()
code = tpl.replace('__FRAME__', frame).replace('__PROD__', json.dumps(P, ensure_ascii=False, separators=(',', ':')))
out = os.path.splitext(src)[0] + '.fig.js'
open(out, 'w').write(code)
print(out, len(code), 'bytes', len(P), 'texts')
