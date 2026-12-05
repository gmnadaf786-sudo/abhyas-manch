# -*- coding: utf-8 -*-
# ತತ್ಸಮ - ತದ್ಭವ — ಅಕ್ಷರ ಅಕಾಡೆಮಿ ವ್ಯಾಕರಣ ಪುಸ್ತಕ, ಪುಟ 118-121
import os,random
H=os.path.dirname(__file__)
P=[];seen=set()
for l in open(os.path.join(H,'tatsama.txt'),encoding='utf-8'):
    l=l.strip()
    if '–' not in l: continue
    a,b=[x.strip() for x in l.split('–',1)]
    if a in seen or a==b: continue
    seen.add(a);P.append((a,b))
U='ತತ್ಸಮ - ತದ್ಭವ'
INTRO='ತತ್ಸಮ = ಸಂಸ್ಕೃತದಿಂದ ಕನ್ನಡಕ್ಕೆ ಬದಲಾವಣೆ ಇಲ್ಲದೆ ಬಂದ ಶಬ್ದ.\nತದ್ಭವ = ಸಂಸ್ಕೃತದಿಂದ ಬದಲಾಗಿ ಕನ್ನಡದ ರೂಪ ಪಡೆದ ಶಬ್ದ.\n\n'
N={U:[]};Q={}
CH=25
for i in range(0,len(P),CH):
    N[U].append(('ತತ್ಸಮ - ತದ್ಭವ ('+str(i//CH+1)+')',INTRO+'ತತ್ಸಮ = ತದ್ಭವ\n'+'\n'.join(a+' = '+b for a,b in P[i:i+CH])))
rnd=random.Random(3)
qs=[]
for n,(a,b) in enumerate(P):
    pool=[m for _,m in P if m!=b and m!=a]
    d=rnd.sample(pool,3);o=d+[b];rnd.shuffle(o)
    qs.append({'i':'KT-%03d'%(n+1),'q':'‘'+a+'’ ತತ್ಸಮ ಶಬ್ದದ ತದ್ಭವ ರೂಪ ಯಾವುದು?','o':o,'a':o.index(b)})
Q[U]=qs
