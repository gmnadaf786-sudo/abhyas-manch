import json,glob,random,itertools
rnd=random.Random(707)
F='data/sch_kn.json'
d=json.load(open(F,encoding='utf-8'));L4=d['SCH4']['प्रथम भाषा (मराठी)'];L7=d['SCH7']['प्रथम भाषा (मराठी)']
if any(x['i'].startswith('KN7-X') for x in L7):raise SystemExit('already applied')
# ---------- A. उत्तराची जागा (पर्याय ४) कडे झुकलेले विभाग: पर्याय फिरवणे ----------
POS=('ಹೇಳಲು ಬರುವುದಿಲ್ಲ','ಎಲ್ಲವೂ','ಮೇಲಿನ','ಯಾವುದೂ ಅಲ್ಲ','ಎರಡೂ')
SK={'SCH4':('ಕಾಲಗಳು',),'SCH7':('ವರ್ಣಮಾಲೆ','ವಿರಾಮ ಚಿಹ್ನೆಗಳು','ಸಾಹಿತ್ಯ ಹಾಗೂ ಸಾಹಿತ್ಯ ಪ್ರಕಾರ')}
MAP={}
for k,L in(('SCH4',L4),('SCH7',L7)):
    for x in L:
        if x['u'].startswith(SK[k]) and not x.get('ps') and not any(p in o for o in x['o'] for p in POS):
            key=(k,x['q'],tuple(sorted(x['o'])));ans=x['o'][x['a']];s=list(x['o']);rnd.shuffle(s)
            x['o']=s;x['a']=s.index(ans);MAP[key]=(s,x['a'])
print('shuffled',len(MAP))
# ---------- B. नवे प्रश्न (वर्ग ७) ----------
N=[0]
def item(u,q,o,dl):
    c=next(x['c'] for x in L7 if x['u']==u);ans=o[0];s=list(o);rnd.shuffle(s);N[0]+=1
    return {'c':c,'u':u,'q':q,'o':s,'a':s.index(ans),'i':'KN7-X%03d'%N[0],'dl':dl}
UG=next(x['u'] for x in L7 if x['u'].startswith('ಗಾದೆ'));UV=next(x['u'] for x in L7 if x['u'].startswith('ವರ್ಣಮಾಲೆ'));UP=next(x['u'] for x in L7 if x['u'].startswith('ವಿರಾಮ'))
# ಗಾದೆ
G=[('ಹನಿ ಹನಿ ಕೂಡಿದರೆ','ಹಳ್ಳ'),('ಕೈ ಕೆಸರಾದರೆ','ಬಾಯಿ ಮೊಸರು'),('ಅತಿ ಆಸೆ','ಗತಿ ಕೇಡು'),('ಆಳಾಗಿ ದುಡಿ','ಅರಸನಾಗಿ ಉಣ್ಣು'),('ತಾಳಿದವನು','ಬಾಳಿಯಾನು'),('ದೀಪದ ಬುಡದಲ್ಲಿ','ಕತ್ತಲೆ'),
('ಮನಸ್ಸಿದ್ದರೆ','ಮಾರ್ಗ'),('ಕೆಟ್ಟ ಮೇಲೆ','ಬುದ್ಧಿ ಬಂತು'),('ಮಾಡಿದ್ದುಣ್ಣೋ','ಮಹಾರಾಯ'),('ಕಳ್ಳನ ಮನಸ್ಸು','ಹುಳ್ಳುಳ್ಳಗೆ'),('ದುಡಿಮೆಯೇ','ದುಡ್ಡಿನ ತಾಯಿ'),('ಕಾಯಕವೇ','ಕೈಲಾಸ'),
('ಒಗ್ಗಟ್ಟಿನಲ್ಲಿ','ಬಲವಿದೆ'),('ಚಿಂತೆ ಇಲ್ಲದವನಿಗೆ','ಸಂತೆಯಲ್ಲೂ ನಿದ್ದೆ'),('ಹತ್ತು ಜನರ ಕೋಲು','ಒಬ್ಬನ ಹೊರೆ'),('ನುಡಿದರೆ','ಮುತ್ತಿನ ಹಾರದಂತಿರಬೇಕು'),
('ಉಪ್ಪಿಗಿಂತ ರುಚಿಯಿಲ್ಲ','ತಾಯಿಗಿಂತ ದೇವರಿಲ್ಲ'),('ಬಂದದ್ದೆಲ್ಲ ಬರಲಿ','ಗೋವಿಂದನ ದಯೆ ಇರಲಿ')]
NEW=[]
for k,(a,b) in enumerate(G):
    ds=rnd.sample([y for x,y in G if y!=b],3)
    NEW.append(item(UG,'ಗಾದೆ ಮಾತನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ: ‘%s ___’'%a,[b]+ds,1 if k<6 else 2 if k<12 else 3))
GM=[('ಹನಿ ಹನಿ ಕೂಡಿದರೆ ಹಳ್ಳ','ಸಣ್ಣ ಸಣ್ಣ ಉಳಿತಾಯ ಸೇರಿ ದೊಡ್ಡದಾಗುತ್ತದೆ'),('ಕೈ ಕೆಸರಾದರೆ ಬಾಯಿ ಮೊಸರು','ಶ್ರಮಪಟ್ಟರೆ ಮಾತ್ರ ಫಲ ಸಿಗುತ್ತದೆ'),('ಅತಿ ಆಸೆ ಗತಿ ಕೇಡು','ದುರಾಸೆಯಿಂದ ಕೆಡುಕಾಗುತ್ತದೆ'),
('ತಾಳಿದವನು ಬಾಳಿಯಾನು','ತಾಳ್ಮೆಯುಳ್ಳವನು ಜೀವನದಲ್ಲಿ ಯಶಸ್ವಿಯಾಗುತ್ತಾನೆ'),('ಒಗ್ಗಟ್ಟಿನಲ್ಲಿ ಬಲವಿದೆ','ಒಟ್ಟಾಗಿದ್ದರೆ ಶಕ್ತಿ ಹೆಚ್ಚು'),('ಕಾಯಕವೇ ಕೈಲಾಸ','ದುಡಿಮೆಯೇ ಪವಿತ್ರ'),
('ಮನಸ್ಸಿದ್ದರೆ ಮಾರ್ಗ','ಇಚ್ಛಾಶಕ್ತಿ ಇದ್ದರೆ ದಾರಿ ಸಿಗುತ್ತದೆ'),('ಕೆಟ್ಟ ಮೇಲೆ ಬುದ್ಧಿ ಬಂತು','ನಷ್ಟವಾದ ಮೇಲೆ ತಿಳುವಳಿಕೆ ಬರುತ್ತದೆ')]
for a,m in GM:
    ds=rnd.sample([y for x,y in GM if y!=m],3)
    NEW.append(item(UG,'‘%s’ ಈ ಗಾದೆಯ ಅರ್ಥವೇನು?'%a,[m]+ds,3))
# ವರ್ಣಮಾಲೆ
VG={'ಕ':'ಕ ಖ ಗ ಘ ಙ','ಚ':'ಚ ಛ ಜ ಝ ಞ','ಟ':'ಟ ಠ ಡ ಢ ಣ','ತ':'ತ ಥ ದ ಧ ನ','ಪ':'ಪ ಫ ಬ ಭ ಮ'}
for k,(l,v) in enumerate([('ಖ','ಕ'),('ಛ','ಚ'),('ಡ','ಟ'),('ಧ','ತ'),('ಭ','ಪ'),('ಘ','ಕ'),('ಝ','ಚ'),('ಢ','ಟ'),('ಥ','ತ'),('ಫ','ಪ')]):
    o=[v+' ವರ್ಗ']+['%s ವರ್ಗ'%x for x in rnd.sample([y for y in VG if y!=v],3)]
    NEW.append(item(UV,'‘%s’ ಅಕ್ಷರ ಯಾವ ವರ್ಗಕ್ಕೆ ಸೇರಿದೆ?'%l,o,1 if k<4 else 2))
for k,(v,a) in enumerate([('ಕ','ಙ'),('ಚ','ಞ'),('ಟ','ಣ'),('ತ','ನ'),('ಪ','ಮ')]):
    ots=[x for x in 'ಙಞಣನಮ' if x!=a]
    NEW.append(item(UV,'‘%s’ ವರ್ಗದ ಅನುನಾಸಿಕ ಅಕ್ಷರ ಯಾವುದು?'%v,[a]+rnd.sample(ots,3),2 if k<3 else 3))
for q,a,ds,dl in [('ಹ್ರಸ್ವ ಸ್ವರ ಯಾವುದು?','ಅ',['ಆ','ಈ','ಊ'],1),('ದೀರ್ಘ ಸ್ವರ ಯಾವುದು?','ಆ',['ಇ','ಉ','ಎ'],1),('ಮಹಾಪ್ರಾಣ ಅಕ್ಷರ ಯಾವುದು?','ಖ',['ಕ','ಗ','ಚ'],2),
 ('ಅಲ್ಪಪ್ರಾಣ ಅಕ್ಷರ ಯಾವುದು?','ಗ',['ಖ','ಘ','ಛ'],2),('ಅವರ್ಗೀಯ ವ್ಯಂಜನ ಯಾವುದು?','ಷ',['ಕ','ಟ','ತ'],2),('ಅಂತಃಸ್ಥಗಳು ಯಾವುವು?','ಯ, ರ, ಲ, ವ',['ಶ, ಷ, ಸ, ಹ','ಕ, ಚ, ಟ, ತ','ಅ, ಇ, ಉ, ಎ'],3),
 ('ಊಷ್ಮಗಳು ಯಾವುವು?','ಶ, ಷ, ಸ, ಹ',['ಯ, ರ, ಲ, ವ','ಕ, ಖ, ಗ, ಘ','ಪ, ಫ, ಬ, ಭ'],3)]:
    NEW.append(item(UV,q,[a]+ds,dl))
for w,n in [('ಕಮಲ',6),('ಮನೆ',4),('ಹಣ್ಣು',5),('ಶಾಲೆ',4),('ಹಕ್ಕಿ',5),('ಚಂದ್ರ',6)]:
    ds=[x for x in (3,4,5,6,7,8) if x!=n];ds=sorted(rnd.sample(ds,3))
    NEW.append(item(UV,'‘%s’ ಪದದಲ್ಲಿರುವ ವರ್ಣಗಳ ಸಂಖ್ಯೆ ಎಷ್ಟು?'%w,[str(n)]+[str(x) for x in ds],3))
# ವಿರಾಮ ಚಿಹ್ನೆ
SE=[('ಅಮ್ಮ ಅಡುಗೆ ಮಾಡುತ್ತಿದ್ದಾರೆ','.'),('ನಮ್ಮ ಶಾಲೆ ಊರ ಹೊರಗಿದೆ','.'),('ಮಳೆಗಾಲದಲ್ಲಿ ನದಿ ತುಂಬಿ ಹರಿಯುತ್ತದೆ','.'),('ನೀನು ಯಾವ ತರಗತಿಯಲ್ಲಿ ಓದುತ್ತಿದ್ದೀಯೆ','?'),('ನಿಮ್ಮ ಮನೆ ಎಲ್ಲಿದೆ','?'),
('ನಾಳೆ ಯಾವ ಹಬ್ಬ','?'),('ಈ ಪುಸ್ತಕ ಯಾರದು','?'),('ಭಲೇ ಭಲೇ','!'),('ಅಬ್ಬಾ ಎಷ್ಟು ಬಿಸಿಲು','!'),('ಶಾಬಾಸ್ ಚೆನ್ನಾಗಿ ಮಾಡಿದೆ','!'),('ಅಯ್ಯೋ ಬಿದ್ದುಬಿಟ್ಟೆ','!'),('ಸೂರ್ಯ ಪೂರ್ವದಲ್ಲಿ ಉದಯಿಸುತ್ತಾನೆ','.')]
for k,(s,c) in enumerate(SE):
    NEW.append(item(UP,'ಈ ವಾಕ್ಯದ ಕೊನೆಗೆ ಬರಬೇಕಾದ ಚಿಹ್ನೆ ಯಾವುದು? “%s ___”'%s,[c]+[x for x in ['.','?','!',','] if x!=c],1 if k<4 else 2 if k<8 else 3))
for s,n in [('?','ಪ್ರಶ್ನಾರ್ಥಕ ಚಿಹ್ನೆ'),('.','ಪೂರ್ಣ ವಿರಾಮ'),(',','ಅಲ್ಪ ವಿರಾಮ'),('!','ಭಾವಸೂಚಕ ಚಿಹ್ನೆ'),(';','ಅರ್ಧ ವಿರಾಮ'),(':','ದ್ವಿಬಿಂದು'),('“ ”','ಉದ್ಧರಣ ಚಿಹ್ನೆ'),('( )','ಆವರಣ ಚಿಹ್ನೆ')]:
    ots=[y for _,y in[('?','ಪ್ರಶ್ನಾರ್ಥಕ ಚಿಹ್ನೆ'),('.','ಪೂರ್ಣ ವಿರಾಮ'),(',','ಅಲ್ಪ ವಿರಾಮ'),('!','ಭಾವಸೂಚಕ ಚಿಹ್ನೆ'),(';','ಅರ್ಧ ವಿರಾಮ'),(':','ದ್ವಿಬಿಂದು'),('“ ”','ಉದ್ಧರಣ ಚಿಹ್ನೆ'),('( )','ಆವರಣ ಚಿಹ್ನೆ')] if y!=n]
    NEW.append(item(UP,'‘%s’ ಈ ಚಿಹ್ನೆಯ ಹೆಸರೇನು?'%s,[n]+rnd.sample(ots,3),1 if s in '?.,!' else 2))
for q in NEW:assert len(set(q['o']))==4,q
print('new',len(NEW))
for u in(UG,UV,UP):
    pos=max(i for i,x in enumerate(L7) if x['u']==u)+1;L7[pos:pos]=[q for q in NEW if q['u']==u]
json.dump(d,open(F,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
# ---------- C. पेपर ----------
P={u:{} for u in(UG,UV,UP)}
for x in L7:
    if x['u'] in P:P[x['u']].setdefault(x['dl'],[]).append(x)
for u in P:
    for k in P[u]:rnd.shuffle(P[u][k])
cnt={};tot=0;sh=0
for f in sorted(glob.glob('data/papers_kn/*.json')):
    if f.endswith('index.json'):continue
    p=json.load(open(f,encoding='utf-8'));std=str(p.get('std'));ch=False
    for sb in p['subs']:
        for q in sb['q']:
            if std=='7' and q['u'] in P:
                dd=q.get('d') or 2;pool=P[q['u']].get(dd) or [y for v in P[q['u']].values() for y in v]
                k=(q['u'],dd);cnt[k]=cnt.get(k,-1)+1;g=pool[cnt[k]%len(pool)]
                q['q'],q['o'],q['a']=g['q'],g['o'],g['a'];ch=True;tot+=1
            else:
                key=('SCH'+std,q['q'],tuple(sorted(q['o'])))
                if key in MAP:q['o'],q['a']=list(MAP[key][0]),MAP[key][1];ch=True;sh+=1
    if ch:json.dump(p,open(f,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('paper re-picked',tot,'reordered',sh,{k[0][:6]+str(k[1]):v+1 for k,v in cnt.items()})
