# -*- coding: utf-8 -*-
# ನುಡಿಗಟ್ಟುಗಳು ಮತ್ತು ಅರ್ಥವಿವರಣೆ — ಅಕ್ಷರ ಅಕಾಡೆಮಿ ವ್ಯಾಕರಣ ಪುಸ್ತಕ, ಪುಟ 114-116
import os,random
H=os.path.dirname(__file__)
P=[];seen=set()
for l in open(os.path.join(H,'idioms.txt'),encoding='utf-8'):
    l=l.strip()
    if '|' not in l: continue
    a,b=[x.strip() for x in l.split('|',1)]
    if a in seen: continue
    seen.add(a);P.append((a,b))
U='ನುಡಿಗಟ್ಟುಗಳು'
N={U:[]};Q={}
CH=12
for i in range(0,len(P),CH):
    N[U].append(('ನುಡಿಗಟ್ಟುಗಳು ('+str(i//CH+1)+')','ನುಡಿಗಟ್ಟು ಎಂದರೆ ವಿಶೇಷ ಅರ್ಥ ಕೊಡುವ ಮಾತಿನ ಪ್ರಯೋಗ.\n\n'+'\n\n'.join(a+' = '+b for a,b in P[i:i+CH])))
rnd=random.Random(5)
qs=[]
for n,(a,b) in enumerate(P):
    pool=[m for _,m in P if m!=b]
    d=rnd.sample(pool,3);o=d+[b];rnd.shuffle(o)
    qs.append({'i':'KN-%03d'%(n+1),'q':'‘'+a+'’ ನುಡಿಗಟ್ಟಿನ ಅರ್ಥ ಯಾವುದು?','o':o,'a':o.index(b)})
Q[U]=qs

for _u in ('ಪಡೆನುಡಿ','ಪಡೆನುಡಿಗಳು'):
    N[_u]=N[U];Q[_u]=Q[U]
del N[U];del Q[U]
