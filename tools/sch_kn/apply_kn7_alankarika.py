import json,glob,random
rnd=random.Random(7007)
d=json.load(open('data/sch_kn.json',encoding='utf-8'));L7=d['SCH7']['प्रथम भाषा (मराठी)']
if any(x['i'].startswith('KN7-A') for x in L7):raise SystemExit('already applied')
U=next(x['u'] for x in L7 if x['u'].startswith('ಅಲಂಕಾರಿಕ'));C=next(x['c'] for x in L7 if x['u']==U)
W=[('ಆಮೆ ನಡಿಗೆ','ತುಂಬಾ ನಿಧಾನವಾದ ನಡಿಗೆ',1),('ಸಿಂಹ ಗರ್ಜನೆ','ಧೈರ್ಯದ ಜೋರಾದ ಮಾತು',1),('ಕೋಗಿಲೆ ಕಂಠ','ಇಂಪಾದ ಹಾಡುವ ಧ್ವನಿ',1),('ಇರುವೆ ಸಾಲು','ಒಂದರ ಹಿಂದೊಂದು ಶಿಸ್ತಿನ ಸಾಲು',1),('ಕುದುರೆ ಓಟ','ವೇಗದ ಓಟ',1),
('ಬಂಗಾರದ ಮನುಷ್ಯ','ಅತ್ಯುತ್ತಮ ಗುಣದ ವ್ಯಕ್ತಿ',2),('ಹೂವಿನ ಹಾಸಿಗೆ','ಆರಾಮದ ಸುಖದ ಜೀವನ',2),('ಕಲ್ಲು ಹೃದಯ','ಕರುಣೆ ಇಲ್ಲದ ಮನಸ್ಸು',2),('ಜೇನಿನ ಮಾತು','ಸಿಹಿಯಾದ ಪ್ರೀತಿಯ ಮಾತು',2),('ಹಂಸ ನಡಿಗೆ','ಸೊಗಸಾದ ಲಯಬದ್ಧ ನಡಿಗೆ',2),
('ಕಬ್ಬಿಣದ ಕಡಲೆ','ಬಹಳ ಕಷ್ಟದ ಕೆಲಸ',3),('ಗಿಳಿ ಪಾಠ','ಅರ್ಥ ತಿಳಿಯದೆ ಉರು ಹೊಡೆಯುವುದು',3),('ಕುರುಡು ನಂಬಿಕೆ','ವಿವೇಚನೆ ಇಲ್ಲದ ನಂಬಿಕೆ',3),('ಕುರಿಮಂದೆ','ಯೋಚಿಸದೆ ಇತರರನ್ನು ಅನುಸರಿಸುವ ಗುಂಪು',3)]
OLD=[('ನರಿಬುದ್ಧಿ','ಕುತಂತ್ರ ಬುದ್ಧಿ'),('ಕತ್ತೆ ಚಾಕರಿ','ಹೆಚ್ಚು ದುಡಿಮೆ ಆದರೆ ಫಲ ಕಡಿಮೆ'),('ಮೊಸಳೆ ಕಣ್ಣೀರು','ನಕಲಿ ದುಃಖ'),('ಸಿಂಹಸ್ವಪ್ನ','ತುಂಬಾ ಭಯ'),('ಜೇನುಗೂಡು','ಒಗ್ಗಟ್ಟಿನ ಸ್ಥಳ')]
ALL=[(w,m) for w,m,_ in W]+OLD
def conflict(m1,m2):
    if ('ಜೋರಾದ' in m1 and 'ಭಯ' in m2) or ('ಭಯ' in m1 and 'ಜೋರಾದ' in m2):return True
    for k in('ನಡಿಗೆ','ಮಾತು','ಕೆಲಸ','ದುಡಿಮೆ','ಸಾಲು'):
        if k in m1 and k in m2:return True
    if {'ಕೆಲಸ','ದುಡಿಮೆ'}&{k for k in('ಕೆಲಸ','ದುಡಿಮೆ') if k in m1} and {k for k in('ಕೆಲಸ','ದುಡಿಮೆ') if k in m2}:return True
    return False
N=[0]
def item(q,o,dl):
    ans=o[0];s=list(o);rnd.shuffle(s);N[0]+=1
    return {'c':C,'u':U,'q':q,'o':s,'a':s.index(ans),'i':'KN7-A%03d'%N[0],'dl':dl}
def wrongm(w,m,n):
    pool=[mm for ww,mm in ALL if ww!=w and not conflict(m,mm)];return rnd.sample(pool,n)
NEW=[]
for k,(w,m,dl) in enumerate(W):
    NEW.append(item('‘%s’ ಎಂಬ ಅಲಂಕಾರಿಕ ಶಬ್ದದ ಅರ್ಥವೇನು?'%w,[m]+wrongm(w,m,3),dl))
    ds=[]
    for mm in wrongm(w,m,3):ds.append('%s – %s'%(w,mm))
    NEW.append(item('ಕೆಳಗಿನ ಅಲಂಕಾರಿಕ ಶಬ್ದ ಮತ್ತು ಅದರ ಅರ್ಥ ಜೋಡಿಗಳಲ್ಲಿ ಸರಿಯಾದ ಜೋಡಿ ಯಾವುದು?',['%s – %s'%(w,m)]+ds,2 if dl<3 else 3))
    others=rnd.sample([(ww,mm) for ww,mm in ALL if ww!=w and not conflict(m,mm)],3)
    NEW.append(item('ಕೆಳಗಿನ ಅಲಂಕಾರಿಕ ಶಬ್ದ ಮತ್ತು ಅದರ ಅರ್ಥ ಜೋಡಿಗಳಲ್ಲಿ ತಪ್ಪಾದ ಜೋಡಿ ಯಾವುದು?',['%s – %s'%(w,wrongm(w,m,1)[0])]+['%s – %s'%x for x in others],3))
for w,m,dl in W[::2]:
    ds=rnd.sample([ww for ww,mm in ALL if ww!=w and not conflict(m,mm)],3)
    NEW.append(item('“%s” ಈ ಅರ್ಥಕ್ಕೆ ಹೊಂದುವ ಅಲಂಕಾರಿಕ ಶಬ್ದ ಯಾವುದು?'%m,[w]+ds,2 if dl<3 else 3))
for q in NEW:assert len(set(q['o']))==4,q
pos=max(i for i,x in enumerate(L7) if x['u']==U)+1;L7[pos:pos]=NEW
json.dump(d,open('data/sch_kn.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('new',len(NEW),'unit total',sum(1 for x in L7 if x['u']==U))
P={}
for x in L7:
    if x['u']==U:P.setdefault(x['dl'],[]).append(x)
for k in P:rnd.shuffle(P[k])
cnt={};tot=0
for f in sorted(glob.glob('data/papers_kn/*.json')):
    if f.endswith('index.json'):continue
    p=json.load(open(f,encoding='utf-8'))
    if str(p.get('std'))!='7':continue
    ch=False
    for sb in p['subs']:
        for q in sb['q']:
            if q['u']==U:
                dd=q.get('d') or 3;pool=P.get(dd) or [y for v in P.values() for y in v]
                cnt[dd]=cnt.get(dd,-1)+1;g=pool[cnt[dd]%len(pool)]
                q['q'],q['o'],q['a']=g['q'],g['o'],g['a'];ch=True;tot+=1
    if ch:json.dump(p,open(f,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('papers',tot,cnt,{k:len(v) for k,v in P.items()})
