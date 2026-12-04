# -*- coding: utf-8 -*-
# new_me.py चे मराठी गणित (प्रति एकक दर) व इंग्रजी प्रश्न data/sch.json मध्ये जोडतो (पुन्हा चालवल्यास जुने बदलते)
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import new_me
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'data', 'sch.json')
d = json.load(open(P, encoding='utf-8'))
for sub, pre, new in (('गणित', 'N4NQM', new_me.build_math('mr')), ('तृतीय भाषा (इंग्रजी)', 'N4NQE', new_me.build_en())):
    L = [q for q in d['SCH4'][sub] if not q['i'].startswith(pre)]
    for n, q in enumerate(new, 1): q['i'] = '%s%04d' % (pre, n)
    d['SCH4'][sub] = L + new
    print(sub, len(new), 'जोडले; एकूण', len(L) + len(new))
json.dump(d, open(P, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
