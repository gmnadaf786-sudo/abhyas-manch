# -*- coding: utf-8 -*-
"""Rewrite weak (random-distractor) grammar questions in data/sch_kn.json with near-miss options.
Idempotent. Run: python3 tools/sch_kn/fix_bank.py   then   python3 tools/sch_kn/build_learn_kn.py"""
import json,re,os,sys,random,glob,importlib
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H)
P=os.path.join(H,'..','..','data','sch_kn.json')
bank=json.load(open(P,encoding='utf-8'));SUB='प्रथम भाषा (मराठी)'
def shuf(i,o,c):
    o=list(o);random.Random(i).shuffle(o);return o,o.index(c)
def pick(i,pool,n,ex):
    p=[x for x in pool if x not in ex];random.Random('p'+i).shuffle(p);return p[:n]
# ---------- gender ----------
FG=[['ದೇವಿ','ಹುಡುಗಿ','ಯಜಮಾನಿ','ರಾಣಿ'],['ಶಿಕ್ಷಕಿ','ಗಾಯಕಿ','ಸೇವಕಿ','ನಟಿ','ಕವಯಿತ್ರಿ','ವಿದ್ಯಾರ್ಥಿನಿ','ಸಿಂಹಿಣಿ'],['ತಾಯಿ','ಅಕ್ಕ','ಅಜ್ಜಿ','ಅತ್ತೆ','ಮಗಳು','ಹೆಂಡತಿ']]
MG=[['ತಂದೆ','ಅಣ್ಣ','ಅಜ್ಜ','ಮಾವ','ಮಗ','ಗಂಡ'],['ಶಿಕ್ಷಕ','ಗಾಯಕ','ಸೇವಕ','ನಟ','ಕವಿ','ವಿದ್ಯಾರ್ಥಿ','ಸೈನಿಕ'],['ರಾಜ','ದೇವ','ಹುಡುಗ','ಸಿಂಹ','ಯಜಮಾನ']]
def grp(G,w):
    for g in G:
        if w in g: return g
    return None
def fix_gender(x):
    q=x['q'];c=x['o'][x['a']];i=x['i']
    m=re.match(r'‘(.+?)’ ಪದದ (ಸ್ತ್ರೀಲಿಂಗ|ಪುಲ್ಲಿಂಗ) ರೂಪ ಯಾವುದು\?',q)
    if m:
        G=FG if m.group(2)=='ಸ್ತ್ರೀಲಿಂಗ' else MG
        g=grp(G,c)
        if not g: return
        d=pick(i,g,3,[c])
        if len(d)<3: d+=pick(i+'x',[w for gg in G for w in gg],3-len(d),[c]+d)
        x['o'],x['a']=shuf(i,[c]+d,c);return
    if re.match(r'‘(.+?)’ ಪದ ಯಾವ ಲಿಂಗ\?',q):
        x['o'],x['a']=shuf(i,['ಪುಲ್ಲಿಂಗ','ಸ್ತ್ರೀಲಿಂಗ','ನಪುಂಸಕಲಿಂಗ'],c)
# ---------- number ----------
V={'ಮರ':('ಮರಗಳು',['ಮರರು','ಮರಂದಿರು','ಮರಗಳ']),'ಮಗು':('ಮಕ್ಕಳು',['ಮಗುವರು','ಮಗುಂದಿರು','ಮಗುಗಳು']),
'ಹುಡುಗ':('ಹುಡುಗರು',['ಹುಡುಗಗಳು','ಹುಡುಗಂದಿರು','ಹುಡುಗಿಯರು']),'ಹುಡುಗಿ':('ಹುಡುಗಿಯರು',['ಹುಡುಗಿರು','ಹುಡುಗಿಂದಿರು','ಹುಡುಗರು']),
'ಪುಸ್ತಕ':('ಪುಸ್ತಕಗಳು',['ಪುಸ್ತಕರು','ಪುಸ್ತಕಂದಿರು','ಪುಸ್ತಕಗಳ']),'ಹೂವು':('ಹೂವುಗಳು',['ಹೂವರು','ಹೂವುಗಳ','ಹೂವುಂದಿರು']),
'ಮನೆ':('ಮನೆಗಳು',['ಮನೆಯರು','ಮನೆಗಳ','ಮನೆಂದಿರು']),'ಶಿಕ್ಷಕ':('ಶಿಕ್ಷಕರು',['ಶಿಕ್ಷಕಗಳು','ಶಿಕ್ಷಕಂದಿರು','ಶಿಕ್ಷಕಿಯರು']),
'ತಾಯಿ':('ತಾಯಂದಿರು',['ತಾಯಿಗಳು','ತಾಯಿರು','ತಂದೆಯರು']),'ಅಣ್ಣ':('ಅಣ್ಣಂದಿರು',['ಅಣ್ಣಗಳು','ಅಣ್ಣರು','ಅಕ್ಕಂದಿರು']),
'ಕವಿ':('ಕವಿಗಳು',['ಕವಿರು','ಕವಿಂದಿರು','ಕವಿಗಳ']),'ನದಿ':('ನದಿಗಳು',['ನದಿರು','ನದಿಗಳ','ನದಿಂದಿರು']),
'ಹಕ್ಕಿ':('ಹಕ್ಕಿಗಳು',['ಹಕ್ಕಿರು','ಹಕ್ಕಿಗಳ','ಹಕ್ಕಿಂದಿರು']),'ಹಸು':('ಹಸುಗಳು',['ಹಸುವರು','ಹಸುಗಳ','ಹಸುಂದಿರು']),
'ಕಣ್ಣು':('ಕಣ್ಣುಗಳು',['ಕಣ್ಣರು','ಕಣ್ಣುಗಳ','ಕಣ್ಣುಂದಿರು']),'ಗಿಡ':('ಗಿಡಗಳು',['ಗಿಡರು','ಗಿಡಗಳ','ಗಿಡಂದಿರು']),
'ಬೆಟ್ಟ':('ಬೆಟ್ಟಗಳು',['ಬೆಟ್ಟರು','ಬೆಟ್ಟಗಳ','ಬೆಟ್ಟಂದಿರು']),'ತಂಗಿ':('ತಂಗಿಯರು',['ತಂಗಿರು','ತಂಗಿಗಳು','ತಂಗಿಂದಿರು']),
'ಆನೆ':('ಆನೆಗಳು',['ಆನೆಯರು','ಆನೆಗಳ','ಆನೆಂದಿರು']),'ಕೈ':('ಕೈಗಳು',['ಕೈಯರು','ಕೈಗಳ','ಕೈಂದಿರು'])}
HUM={'ಹುಡುಗ','ಹುಡುಗಿ','ಶಿಕ್ಷಕ','ತಾಯಿ','ಅಣ್ಣ','ಕವಿ','ತಂಗಿ','ಮಗು'}
P2S={v[0]:k for k,v in V.items()}
SENT={'ಅವನು ಬಂದನು':('ಅವರು ಬಂದರು',['ಅವರು ಬಂದನು','ಅವನು ಬಂದರು','ಅವರು ಬರುತ್ತಾರೆ']),
'ಅವಳು ಹಾಡಿದಳು':('ಅವರು ಹಾಡಿದರು',['ಅವರು ಹಾಡಿದಳು','ಅವಳು ಹಾಡಿದರು','ಅವರು ಹಾಡುತ್ತಾರೆ']),
'ನಾನು ಓದುತ್ತೇನೆ':('ನಾವು ಓದುತ್ತೇವೆ',['ನಾವು ಓದುತ್ತೇನೆ','ನಾನು ಓದುತ್ತೇವೆ','ನಾವು ಓದಿದೆವು']),
'ನೀನು ಬರೆದೆ':('ನೀವು ಬರೆದಿರಿ',['ನೀವು ಬರೆದೆ','ನೀನು ಬರೆದಿರಿ','ನೀವು ಬರೆಯುತ್ತೀರಿ']),
'ಮಗು ಆಡಿತು':('ಮಕ್ಕಳು ಆಡಿದರು',['ಮಕ್ಕಳು ಆಡಿತು','ಮಗು ಆಡಿದರು','ಮಕ್ಕಳು ಆಡುತ್ತಾರೆ'])}
def fix_number(x):
    q=x['q'];c=x['o'][x['a']];i=x['i']
    m=re.match(r'‘(.+?)’ ಪದದ ಬಹುವಚನ ರೂಪ ಯಾವುದು\?',q)
    if m and m.group(1) in V:
        cc,f=V[m.group(1)];x['o'],x['a']=shuf(i,[cc]+f,cc);return
    m=re.match(r'‘(.+?)’ ಪದದ ಏಕವಚನ ರೂಪ ಯಾವುದು\?',q)
    if m and m.group(1) in P2S:
        s=P2S[m.group(1)];hum=s in HUM
        d=pick(i,[k for k in V if (k in HUM)==hum],3,[s]);x['o'],x['a']=shuf(i,[s]+d,s);return
    m=re.match(r'‘(.+?)’ ಪದ ಯಾವ ವಚನ\?',q)
    if m:
        w=m.group(1);c=x['o'][x['a']]
        if w in V:   # singular given -> ask which is ekavachana
            x['q']='ಈ ಪದಗಳಲ್ಲಿ ಏಕವಚನ ರೂಪ ಯಾವುದು?';pl=[V[k][0] for k in V if k!=w]
            d=[V[w][0]]+pick(i,pl,2,[V[w][0]]);x['o'],x['a']=shuf(i,[w]+d,w)
        elif w in P2S:
            x['q']='ಈ ಪದಗಳಲ್ಲಿ ಬಹುವಚನ ರೂಪ ಯಾವುದು?';s=P2S[w]
            d=[s]+pick(i,[k for k in V if k not in (s,)],2,[s]);x['o'],x['a']=shuf(i,[w]+d,w)
        return
    m=re.match(r'“(.+?)” ಈ ವಾಕ್ಯವನ್ನು ಬಹುವಚನದಲ್ಲಿ',q)
    if m and m.group(1) in SENT:
        cc,f=SENT[m.group(1)];x['o'],x['a']=shuf(i,[cc]+f,cc)
# ---------- prayoga ----------
# (active, passive, agent_nom, agent_instr, agent_acc, obj_nom, obj_acc, obj_instr, active_verb, passive_verb)
PR=[('ರಾಮನು ಪುಸ್ತಕವನ್ನು ಓದಿದನು.','ಪುಸ್ತಕವು ರಾಮನಿಂದ ಓದಲ್ಪಟ್ಟಿತು.','ರಾಮನು','ರಾಮನಿಂದ','ರಾಮನನ್ನು','ಪುಸ್ತಕವು','ಪುಸ್ತಕವನ್ನು','ಪುಸ್ತಕದಿಂದ','ಓದಿದನು','ಓದಲ್ಪಟ್ಟಿತು'),
('ಅಣ್ಣನು ಚಿತ್ರವನ್ನು ಬರೆದನು.','ಚಿತ್ರವು ಅಣ್ಣನಿಂದ ಬರೆಯಲ್ಪಟ್ಟಿತು.','ಅಣ್ಣನು','ಅಣ್ಣನಿಂದ','ಅಣ್ಣನನ್ನು','ಚಿತ್ರವು','ಚಿತ್ರವನ್ನು','ಚಿತ್ರದಿಂದ','ಬರೆದನು','ಬರೆಯಲ್ಪಟ್ಟಿತು'),
('ಹುಡುಗರು ಆಟವನ್ನು ಆಡಿದರು.','ಆಟವು ಹುಡುಗರಿಂದ ಆಡಲ್ಪಟ್ಟಿತು.','ಹುಡುಗರು','ಹುಡುಗರಿಂದ','ಹುಡುಗರನ್ನು','ಆಟವು','ಆಟವನ್ನು','ಆಟದಿಂದ','ಆಡಿದರು','ಆಡಲ್ಪಟ್ಟಿತು'),
('ತಾಯಿ ಅಡುಗೆಯನ್ನು ಮಾಡಿದರು.','ಅಡುಗೆಯು ತಾಯಿಯಿಂದ ಮಾಡಲ್ಪಟ್ಟಿತು.','ತಾಯಿ','ತಾಯಿಯಿಂದ','ತಾಯಿಯನ್ನು','ಅಡುಗೆಯು','ಅಡುಗೆಯನ್ನು','ಅಡುಗೆಯಿಂದ','ಮಾಡಿದರು','ಮಾಡಲ್ಪಟ್ಟಿತು'),
('ರೈತನು ಹೊಲವನ್ನು ಉಳುಮೆ ಮಾಡಿದನು.','ಹೊಲವು ರೈತನಿಂದ ಉಳುಮೆ ಮಾಡಲ್ಪಟ್ಟಿತು.','ರೈತನು','ರೈತನಿಂದ','ರೈತನನ್ನು','ಹೊಲವು','ಹೊಲವನ್ನು','ಹೊಲದಿಂದ','ಉಳುಮೆ ಮಾಡಿದನು','ಉಳುಮೆ ಮಾಡಲ್ಪಟ್ಟಿತು'),
('ಶಿಕ್ಷಕರು ಪಾಠವನ್ನು ಹೇಳಿದರು.','ಪಾಠವು ಶಿಕ್ಷಕರಿಂದ ಹೇಳಲ್ಪಟ್ಟಿತು.','ಶಿಕ್ಷಕರು','ಶಿಕ್ಷಕರಿಂದ','ಶಿಕ್ಷಕರನ್ನು','ಪಾಠವು','ಪಾಠವನ್ನು','ಪಾಠದಿಂದ','ಹೇಳಿದರು','ಹೇಳಲ್ಪಟ್ಟಿತು'),
('ಕವಿ ಕವಿತೆಯನ್ನು ರಚಿಸಿದನು.','ಕವಿತೆಯು ಕವಿಯಿಂದ ರಚಿಸಲ್ಪಟ್ಟಿತು.','ಕವಿ','ಕವಿಯಿಂದ','ಕವಿಯನ್ನು','ಕವಿತೆಯು','ಕವಿತೆಯನ್ನು','ಕವಿತೆಯಿಂದ','ರಚಿಸಿದನು','ರಚಿಸಲ್ಪಟ್ಟಿತು'),
('ಸೈನಿಕರು ದೇಶವನ್ನು ರಕ್ಷಿಸಿದರು.','ದೇಶವು ಸೈನಿಕರಿಂದ ರಕ್ಷಿಸಲ್ಪಟ್ಟಿತು.','ಸೈನಿಕರು','ಸೈನಿಕರಿಂದ','ಸೈನಿಕರನ್ನು','ದೇಶವು','ದೇಶವನ್ನು','ದೇಶದಿಂದ','ರಕ್ಷಿಸಿದರು','ರಕ್ಷಿಸಲ್ಪಟ್ಟಿತು')]
def fix_prayoga(x):
    q=x['q'];i=x['i'];c=x['o'][x['a']]
    if q.startswith('ಈ ವಾಕ್ಯ ಯಾವ ಪ್ರಯೋಗ'):
        x['o'],x['a']=shuf(i,['ಕರ್ತರಿ ಪ್ರಯೋಗ','ಕರ್ಮಣಿ ಪ್ರಯೋಗ','ಭಾವೇ ಪ್ರಯೋಗ'],c);return
    m=re.match(r'“(.+?)” — ಇದನ್ನು (ಕರ್ಮಣಿ|ಕರ್ತರಿ) ಪ್ರಯೋಗಕ್ಕೆ',q)
    if not m: return
    for r in PR:
        a,p,an,ai,aa,on,oa,oi,av,pv=r
        if m.group(2)=='ಕರ್ಮಣಿ' and m.group(1)==a:
            f=[f'{on} {aa} {pv}.',f'{an} {oi} {pv}.',f'{oa} {ai} {av}.'];cc=p
        elif m.group(2)=='ಕರ್ತರಿ' and m.group(1)==p:
            f=[f'{on} {aa} {av}.',f'{aa} {on} {av}.',f'{an} {oi} {av}.'];cc=a
        else: continue
        x['o'],x['a']=shuf(i,[cc]+f,cc);return
# ---------- misc spelling ----------
SP={'ರವಿನು':'ರವಿಯು','ರಾಜುನು':'ರಾಜುವು'}
n=0
for sc in ('SCH4','SCH7'):
    L=bank[sc][SUB]
    for x in L:
        b=json.dumps([x['q'],x['o'],x['a']],ensure_ascii=False)
        for k,v in SP.items():
            x['q']=x['q'].replace(k,v);x['o']=[o.replace(k,v) for o in x['o']]
        if x['u']=='ಲಿಂಗ': fix_gender(x)
        elif x['u']=='ವಚನ': fix_number(x)
        elif x['u'].startswith('ಪ್ರಯೋಗ'): fix_prayoga(x)
        if b!=json.dumps([x['q'],x['o'],x['a']],ensure_ascii=False): n+=1
# ---------- merge generated near-miss sandhi/samasa/vibhakti MCQs into the bank ----------
N={};QX={};DROP={}
for f in sorted(glob.glob(os.path.join(H,'learn_kn_notes*.py'))):
    m=importlib.import_module(os.path.basename(f)[:-3]);QX.update(getattr(m,'Q',{}));DROP.update(getattr(m,'DROP',{}))
for sc,units in (('SCH7',['ಸಂಧಿ','ಸಮಾಸ','ವಿಭಕ್ತಿ ಪ್ರತ್ಯಯ']),):
    L=bank[sc][SUB];have={x['i'] for x in L}
    for u in units:
        cat=next((x['c'] for x in L if x['u']==u),None)
        k=len(L)
        L[:]=[x for x in L if not(x['u']==u and any(s in x['q'] for s in DROP.get(u,[])))]
        dr=k-len(L)
        add=[{'c':cat,'u':u,'q':g['q'],'o':g['o'],'a':g['a'],'i':g['i'],'dl':2} for g in QX.get(u,[]) if g['i'] not in have]
        L.extend(add);print(sc,u,'dropped',dr,'added',len(add))
json.dump(bank,open(P,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('rewritten',n)
