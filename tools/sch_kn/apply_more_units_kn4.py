import json,glob,random,itertools
rnd=random.Random(2026)
d=json.load(open('data/sch_kn.json',encoding='utf-8'));L=d['SCH4']['प्रथम भाषा (मराठी)']
have={x['i'] for x in L}
if any(i.startswith('KN4-X') for i in have):raise SystemExit('already applied')
UB='ಒಂದೇ ಶಬ್ದದ ಭಿನ್ನ ಅರ್ಥವನ್ನು ಹುಡುಕುವುದು';US='ಶುದ್ಧ - ಅಶುದ್ಧ ಶಬ್ದಗಳು';UA='ಅಕ್ಷರಗಳನ್ನು ಜೋಡಿಸಿ ಅರ್ಥಪೂರ್ಣ ಶಬ್ದ ತಯಾರಿಸುವುದು'
for u in(UB,US,UA):assert any(x['u']==u for x in L),u
cat={UB:'ಶಬ್ದ ಸಂಪತ್ತಿನ ಮೇಲೆ ಪ್ರಭುತ್ವ',US:'ಕಾರ್ಯಾತ್ಮಕ ವ್ಯಾಕರಣ',UA:'ಶಬ್ದ ಸಂಪತ್ತಿನ ಮೇಲೆ ಪ್ರಭುತ್ವ'}
cat={u:next(x['c'] for x in L if x['u']==u) for u in(UB,US,UA)}
N=[0]
def item(u,q,o,dl):
    ans=o[0];s=list(o);rnd.shuffle(s);N[0]+=1
    return {'c':cat[u],'u':u,'q':q,'o':s,'a':s.index(ans),'i':'KN4-X%03d'%N[0],'dl':dl}
# ---- १. एकाच शब्दाचे भिन्न अर्थ ----
M=[('ಹರಿ','ವಿಷ್ಣು','ಸಿಂಹ'),('ಮಂಗಳ','ಶುಭ','ಒಂದು ಗ್ರಹ'),('ಕರಿ','ಆನೆ','ಕಪ್ಪು ಬಣ್ಣ'),('ಅರ್ಥ','ಹಣ','ಮಾತಿನ ಅರ್ಥ'),('ದಳ','ಸೈನ್ಯ','ಹೂವಿನ ಎಸಳು'),
('ವರ','ವರದಾನ','ಮದುಮಗ'),('ಪತ್ರ','ಎಲೆ','ಕಾಗದ'),('ಅಂಬರ','ಆಕಾಶ','ಬಟ್ಟೆ'),('ಉತ್ತರ','ಜವಾಬು','ಒಂದು ದಿಕ್ಕು'),('ಪೂರ್ವ','ಒಂದು ದಿಕ್ಕು','ಹಿಂದಿನ ಕಾಲ'),
('ಮೂರ್ತಿ','ವಿಗ್ರಹ','ಆಕಾರ'),('ನಾಗ','ಹಾವು','ಆನೆ'),('ಮಾಲೆ','ಹಾರ','ಸಾಲು'),('ಶ್ರೀ','ಲಕ್ಷ್ಮೀ','ಗೌರವಸೂಚಕ ಪದ'),('ಸ್ವರ','ಧ್ವನಿ','ಅ ಆ ಇ ಮುಂತಾದ ಅಕ್ಷರ'),
('ಕಾರ್ಯ','ಕೆಲಸ','ಪರಿಣಾಮ'),('ಗತಿ','ವೇಗ','ದಾರಿ'),('ಅಡಿ','ಕೆಳಗೆ','ಪಾದ'),('ಹೊಳೆ','ನದಿ','ಪ್ರಕಾಶಿಸು'),('ತಿಳಿ','ಅರ್ಥಮಾಡಿಕೊ','ಶುಭ್ರ'),
('ಪದ','ಶಬ್ದ','ಕಾಲು'),('ತಾರೆ','ನಕ್ಷತ್ರ','ಕಣ್ಣಿನ ಪಾಪೆ'),('ಸಾರ','ಸತ್ವ','ಸಾರು'),('ಕವಿ','ಕವನ ಬರೆಯುವವನು','ಅರ್ಥಕವಿ')][:23]
BAN={'ಶ್ರೀ':{'ಹಣ'},'ಅರ್ಥ':{'ಲಕ್ಷ್ಮೀ'},'ಪದ':{'ಪಾದ','ಧ್ವನಿ'},'ಸ್ವರ':{'ಶಬ್ದ'},'ಅಡಿ':{'ಕಾಲು'},'ಕರಿ':{'ನಾಗ'},'ನಾಗ':{'ಕಪ್ಪು ಬಣ್ಣ'},'ಅಂಬರ':{'ಹಣ'},'ಮಂಗಳ':{'ಲಕ್ಷ್ಮೀ'}}
allm=[m for w in M for m in w[1:]]
out=[]
for k,(w,a,b) in enumerate(M):
    dl=1 if k<8 else 2 if k<16 else 3
    ban=BAN.get(w,set())|{a,b}
    if dl<3:
        pairs=[(x[1],x[2]) for x in M if x[0]!=w and not ({x[1],x[2]}&ban)]
        ds=['%s ಮತ್ತು %s'%p for p in rnd.sample(pairs,3)]
    else:
        pool=[m for m in allm if m not in ban]
        ds=['%s ಮತ್ತು %s'%(a,rnd.choice(pool)),'%s ಮತ್ತು %s'%(rnd.choice(pool),b)]
        pairs=[(x[1],x[2]) for x in M if x[0]!=w and not ({x[1],x[2]}&ban)]
        ds.append('%s ಮತ್ತು %s'%rnd.choice(pairs))
    assert len(set(ds+['%s ಮತ್ತು %s'%(a,b)]))==4,w
    out.append(item(UB,'‘%s’ ಪದಕ್ಕಿರುವ ಎರಡು ಅರ್ಥಗಳು ಯಾವುವು?'%w,['%s ಮತ್ತು %s'%(a,b)]+ds,dl))
NB=list(out)
# ---- २. शुद्ध-अशुद्ध ----
T=[('ಪುಸ್ತಕ',['ಪುಸ್ಥಕ','ಪುಸ್ತಕಾ','ಪುಸತಕ']),('ವಿದ್ಯಾಲಯ',['ವಿಧ್ಯಾಲಯ','ವಿದ್ಯಲಯ','ವಿದ್ಯಾಲಾಯ']),('ಸ್ನೇಹಿತ',['ಸ್ನೇಹೀತ','ಸ್ನೆಹಿತ','ಸ್ನೇಹಿಥ']),
('ಪರಿಸರ',['ಪರಿಸರಾ','ಪರೀಸರ','ಪರಿಸರ್']),('ಆಕಾಶ',['ಆಖಾಶ','ಆಕಾಷ','ಅಕಾಶ']),('ಭೂಮಿ',['ಭೂಮೀ','ಬೂಮಿ','ಭುಮಿ']),('ಸೂರ್ಯ',['ಸೂರ್ಯಾ','ಸುರ್ಯ','ಸೂರ್ಜ']),
('ಶಿಕ್ಷಣ',['ಸಿಕ್ಷಣ','ಶಿಕ್ಷಣಾ','ಶಿಕ್ಶಣ']),('ರೈತ',['ರೈತಾ','ರೈಥ','ರೈತ್ತ']),('ಹಬ್ಬ',['ಹಬ','ಹಬ್ಭ','ಹಬ್ಬಾ']),('ಅಕ್ಷರ',['ಅಕ್ಶರ','ಅಕ್ಷರಾ','ಅಕ್ಷ್ಯರ']),
('ವರ್ಣಮಾಲೆ',['ವರ್ಣಮಾಲೇ','ವರ್ನಮಾಲೆ','ವರ್ಣಮಲೆ']),('ಸಂಜೆ',['ಸಂಜೇ','ಸಂಝೆ','ಸಂಜ್ಜೆ']),('ಹಣ್ಣು',['ಹನ್ನು','ಹಣು','ಹಣ್ಣ']),('ಹೂವು',['ಹುವು','ಹೂವ್ವು','ಹೂವ']),
('ಸಮುದ್ರ',['ಸಮುದ್ರಾ','ಸಮುದ್ರ್ರ','ಸಮುಧ್ರ']),('ಪಕ್ಷಿ',['ಪಕ್ಷೀ','ಪಕ್ಶಿ','ಪಕ್ಷ್ಹಿ']),('ಸ್ವಾತಂತ್ರ್ಯ',['ಸ್ವಾತಂತ್ರ','ಸ್ವಾತಂತ್ಯ','ಸ್ವಾತಂತ್ರ್ಯಾ']),
('ಅಭ್ಯಾಸ',['ಅಭ್ಯಾಸಾ','ಅಬ್ಯಾಸ','ಅಭ್ಯಸ']),('ಉತ್ಸಾಹ',['ಉತ್ಸಾಹಾ','ಉತ್ಸಹ','ಉತ್ಸಾಹ್ಹ']),('ಸಾಮರ್ಥ್ಯ',['ಸಾಮರ್ಥ','ಸಾಮರ್ತ್ಯ','ಸಾಮರ್ಥ್ಯಾ']),('ಸಹಕಾರ',['ಸಹಕಾರಾ','ಸಹಕರ','ಸಹಖಾರ'])]
CORR=[t[0] for t in T];QS='ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಶುದ್ಧ ಶಬ್ದವನ್ನು ಆರಿಸಿ.';QA='ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಅಶುದ್ಧ ಶಬ್ದವನ್ನು ಆರಿಸಿ. (ಉಳಿದ ಮೂರು ಶುದ್ಧ)'
NS=[]
for k,(c,w) in enumerate(T):
    NS.append(item(US,QS,[c]+w,1 if k%2==0 else 2))
    others=[x for x in CORR if x!=c];rnd.shuffle(others)
    NS.append(item(US,QA,[w[k%3]]+others[:3],3 if k%2==0 else 2))
# ---- ३. अक्षरे जोडणे ----
W=[('ಗೆ','ಳೆ','ಯ'),('ನ','ವಿ','ಲು'),('ಕೋ','ಗಿ','ಲೆ'),('ಹ','ಸಿ','ರು'),('ಬಾ','ಳೆ','ಹ','ಣ್ಣು'),('ಚಂ','ದಿ','ರ'),('ಸುಂ','ದ','ರ'),('ಮಂ','ದಿ','ರ'),
('ನ','ಕ್ಷ','ತ್ರ'),('ಪ್ರ','ಕೃ','ತಿ'),('ಗ','ಣಿ','ತ'),('ಕ','ನ್ನ','ಡ'),('ವಿ','ದ್ಯಾ','ರ್ಥಿ'),('ಸಂ','ತೋ','ಷ'),('ಗು','ಲಾ','ಬಿ')]
NA=[]
for k,p in enumerate(W):
    word=''.join(p);perms=[''.join(x) for x in itertools.permutations(p) if ''.join(x)!=word]
    shown=list(p)
    while ''.join(shown)==word:rnd.shuffle(shown)
    NA.append(item(UA,'ಈ ಅಕ್ಷರಗಳನ್ನು ಜೋಡಿಸಿ ಅರ್ಥಪೂರ್ಣ ಪದ ಮಾಡಿ: '+' – '.join(shown),[word]+rnd.sample(perms,3),1 if k<5 else 2 if k<10 else 3))
for u,new in((UB,NB),(US,NS),(UA,NA)):
    pos=max(i for i,x in enumerate(L) if x['u']==u)+1;L[pos:pos]=new
print('added',len(NB),len(NS),len(NA))
json.dump(d,open('data/sch_kn.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
# ---- पेपर पुन्हा निवड (स्लॉटचा d जपून) ----
P={u:{} for u in(UB,US,UA)}
for x in L:
    if x['u'] in P:P[x['u']].setdefault(x['dl'],[]).append(x)
for u in P:
    for k in P[u]:rnd.shuffle(P[u][k])
ctr=collections=None
cnt={}
tot=0
for f in sorted(glob.glob('data/papers_kn/*.json')):
    if f.endswith('index.json'):continue
    p=json.load(open(f,encoding='utf-8'))
    if str(p.get('std'))!='4':continue
    ch=False
    for sb in p['subs']:
        for q in sb['q']:
            u=q['u']
            if u not in P:continue
            dd=q.get('d') or 1
            pool=P[u].get(dd) or [y for v in P[u].values() for y in v]
            k=(u,dd);cnt[k]=cnt.get(k,-1)+1
            g=pool[cnt[k]%len(pool)]
            q['q'],q['o'],q['a']=g['q'],g['o'],g['a'];ch=True;tot+=1
    if ch:json.dump(p,open(f,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('paper qs',tot,{k[0][:6]+str(k[1]):v+1 for k,v in cnt.items()})
print({u[:6]:{k:len(v) for k,v in P[u].items()} for u in P})
