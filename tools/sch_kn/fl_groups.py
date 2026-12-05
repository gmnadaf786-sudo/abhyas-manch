# -*- coding: utf-8 -*-
# आकलन: एक उतारा/कविता/संवाद/परिच्छेद = ३ प्रश्न. पेपरमध्ये २ गट (६ प्रश्न).
import itertools, collections
def group(qs):
    g = collections.OrderedDict()
    for q in qs:
        if q.get('ps'): g.setdefault((q['u'], q['ps']), []).append(q)
    return g
def pick(groups, types, k, use, rnd, n=6):
    """groups: {(u,ps):[q..]} ; types: list of unit names; paper index k -> returns 6 questions (2 groups x 3)"""
    combos = list(itertools.combinations(types, 2))
    pair = list(combos[k % len(combos)])
    for t in types:
        if len(pair) * 3 >= n: break
        if t not in pair: pair.append(t)
    out = []
    for t in pair:
        c = [(key, v) for key, v in groups.items() if key[0] == t and len(v) >= 3]
        if not c: c = [(key, v) for key, v in groups.items() if len(v) >= 3 and key[0] not in pair]
        c.sort(key=lambda x: (use[x[0]], rnd.random()))
        key, v = c[0]; use[key] += 1
        sel = v if len(v) == 3 else [v[i] for i in sorted(rnd.sample(range(len(v)), 3))]
        out += sel
    return out[:n]
