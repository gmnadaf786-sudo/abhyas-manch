# -*- coding: utf-8 -*-
# ವಿರುದ್ಧಾರ್ಥಕ ಶಬ್ದಗಳು — ಅಕ್ಷರ ಅಕಾಡೆಮಿ ವ್ಯಾಕರಣ ಪುಸ್ತಕ, ಪುಟ 109-113
import os,random
H=os.path.dirname(__file__)
PAIRS=[];seen=set()
for l in open(os.path.join(H,'ant_pairs.txt'),encoding='utf-8'):
    l=l.strip()
    if '×' not in l: continue
    a,b=[x.strip() for x in l.split('×',1)]
    if a in seen: continue
    seen.add(a);PAIRS.append((a,b))
U='ವಿರುದ್ಧಾರ್ಥಕ ಶಬ್ದಗಳು'
N={U:[]};Q={}
CH=25
for i in range(0,len(PAIRS),CH):
    ch=PAIRS[i:i+CH]
    N[U].append(('ವಿರುದ್ಧಾರ್ಥಕ ಶಬ್ದಗಳು ('+str(i//CH+1)+')','ವಿರುದ್ಧಾರ್ಥಕ ಶಬ್ದ ಎಂದರೆ ವಿರುದ್ಧ ಅರ್ಥ ಕೊಡುವ ಶಬ್ದಗಳು.\n\n'+'\n'.join(a+' ↔ '+b for a,b in ch)))
rnd=random.Random(11)
qs=[]
for n,(a,b) in enumerate(PAIRS):
    pool=[m for _,m in PAIRS if m!=b and m!=a]
    d=rnd.sample(pool,3);o=d+[b];rnd.shuffle(o)
    qs.append({'i':'KV-%03d'%(n+1),'q':'‘'+a+'’ ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ ಯಾವುದು?','o':o,'a':o.index(b)})
Q[U]=qs
