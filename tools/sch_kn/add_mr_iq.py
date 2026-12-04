# -*- coding: utf-8 -*-
# new_iq.py चे मराठी प्रश्न data/sch.json (SCH4 बुद्धिमत्ता चाचणी) मध्ये जोडतो (पुन्हा चालवल्यास जुने N4NQ बदलते)
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import new_iq
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'data', 'sch.json')
d = json.load(open(P, encoding='utf-8'))
L = [q for q in d['SCH4']['बुद्धिमत्ता चाचणी'] if not q['i'].startswith('N4NQ')]
new = new_iq.build('mr')
for n, q in enumerate(new, 1):
    q['i'] = 'N4NQ%04d' % n
L += new
d['SCH4']['बुद्धिमत्ता चाचणी'] = L
json.dump(d, open(P, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(new), 'जोडले; एकूण', len(L))
