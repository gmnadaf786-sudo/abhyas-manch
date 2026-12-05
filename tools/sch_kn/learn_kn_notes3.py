# -*- coding: utf-8 -*-
# ಸಮಾನಾರ್ಥಕ ಶಬ್ದಗಳು — ಅಕ್ಷರ ಅಕಾಡೆಮಿ ವ್ಯಾಕರಣ ಪುಸ್ತಕ, ಪುಟ 121-124
import os,random
H=os.path.dirname(__file__)
PAIRS=[]
seen=set()
for l in open(os.path.join(H,'syn_pairs.txt'),encoding='utf-8'):
    l=l.strip()
    if '–' not in l: continue
    a,b=[x.strip() for x in l.split('–',1)]
    if a in seen: continue
    seen.add(a);PAIRS.append((a,b))
N={}
Q={}
U='ಸಮಾನಾರ್ಥಕ ಶಬ್ದಗಳು'
pg=[]
CH=25
for i in range(0,len(PAIRS),CH):
    ch=PAIRS[i:i+CH]
    pg.append(('ಸಮಾನಾರ್ಥಕ ಶಬ್ದಗಳು ('+str(i//CH+1)+')','ಸಮಾನಾರ್ಥಕ ಶಬ್ದ ಎಂದರೆ ಒಂದೇ ಅರ್ಥ ಕೊಡುವ ಬೇರೆ ಬೇರೆ ಶಬ್ದಗಳು.\n\n'+'\n'.join(a+' = '+b for a,b in ch)))
N[U]=pg
rnd=random.Random(7)
qs=[]
for n,(a,b) in enumerate(PAIRS):
    pool=[m for _,m in PAIRS if m!=b and a not in m]
    d=rnd.sample(pool,3)
    o=d+[b];rnd.shuffle(o)
    qs.append({'i':'KS-%03d'%(n+1),'q':'‘'+a+'’ ಪದಕ್ಕೆ ಸಮಾನಾರ್ಥಕ ಪದ ಯಾವುದು?','o':o,'a':o.index(b)})
Q[U]=qs
