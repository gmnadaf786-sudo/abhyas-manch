# जोडी-प्रकार प्रश्न (चुकीची/बरोबर जोडी): python3 add_pairs2.py kn|mr2|en_mr|en_kn [save]
import json,random,re,collections,sys
R='/home/claude/abhyas-manch/'
JOB=sys.argv[1];SAVE=len(sys.argv)>2 and sys.argv[2]=='save'
rnd=random.Random({'kn':11,'mr2':12,'en_mr':13,'en_kn':14}[JOB])
Q=r"[‘'“\"]([^’'”\"]+)[’'”\"]"
KNR=[
 ('ಪಡೆನುಡಿ',Q+r' ಎಂಬ ನುಡಿಗಟ್ಟಿನ ಅರ್ಥ',0,' – ','ನುಡಿಗಟ್ಟು ಮತ್ತು ಅದರ ಅರ್ಥ'),
 ('ಗಾದೆ',Q+r' ಈ ಗಾದೆಯ ಅರ್ಥ',0,' – ','ಗಾದೆ ಮತ್ತು ಅದರ ಅರ್ಥ'),
 ('ಅಲಂಕಾರ',Q+r' ಎಂಬ ಅಲಂಕಾರಿಕ (?:ನುಡಿಯ|ಶಬ್ದದ) ಅರ್ಥ',0,' – ','ಅಲಂಕಾರಿಕ ಶಬ್ದ ಮತ್ತು ಅದರ ಅರ್ಥ'),
 ('ಶಬ್ದ ಸಮೂಹ',Q+r' — ಇದಕ್ಕೆ ಒಂದೇ ಪದ',0,' – ','ಶಬ್ದ ಸಮೂಹ ಮತ್ತು ಅದಕ್ಕೆ ಒಂದೇ ಪದ'),
 ('ಲಿಂಗ',Q+r' ಪದದ ಸ್ತ್ರೀಲಿಂಗ ರೂಪ',0,' – ','ಪುಲ್ಲಿಂಗ ಮತ್ತು ಸ್ತ್ರೀಲಿಂಗ ರೂಪ'),
 ('ಲಿಂಗ',Q+r' ಪದದ ಪುಲ್ಲಿಂಗ ರೂಪ',1,' – ','ಪುಲ್ಲಿಂಗ ಮತ್ತು ಸ್ತ್ರೀಲಿಂಗ ರೂಪ'),
 ('ವಚನ',Q+r' ಪದದ ಬಹುವಚನ ರೂಪ',0,' – ','ಏಕವಚನ ಮತ್ತು ಬಹುವಚನ ರೂಪ'),
 ('ವಚನ',Q+r' ಪದದ ಏಕವಚನ ರೂಪ',1,' – ','ಏಕವಚನ ಮತ್ತು ಬಹುವಚನ ರೂಪ'),
 ('ಪಾರಿಭಾಷಿಕ',Q+r' ಎಂಬ ಪಾರಿಭಾಷಿಕ ಶಬ್ದದ ಇಂಗ್ಲಿಷ್',0,' – ','ಪಾರಿಭಾಷಿಕ ಶಬ್ದ ಮತ್ತು ಅದರ ಇಂಗ್ಲಿಷ್ ರೂಪ'),
 ('ವಿರಾಮ',Q+r' ಈ ಚಿಹ್ನೆಯ ಹೆಸರೇನು',0,' – ','ಚಿಹ್ನೆ ಮತ್ತು ಅದರ ಹೆಸರು'),
 ('ಲೇಖಕ',Q+r' ಕೃತಿಯನ್ನು ಬರೆದವರು',0,' – ','ಕೃತಿ ಮತ್ತು ಅದರ ಕರ್ತೃ'),
 ('ಲೇಖಕ',Q+r' ಅವರು ರಚಿಸಿದ ಕೃತಿ',1,' – ','ಕೃತಿ ಮತ್ತು ಅದರ ಕರ್ತೃ'),
 ('ಸಂಧಿ',Q+r' ಪದವನ್ನು ಸಂಧಿ ಬಿಡಿಸಿ',0,' – ','ಸಂಧಿ ಪದ ಮತ್ತು ಅದರ ಬಿಡಿರೂಪ'),
 ('ಸಂಧಿ',Q+r' — ಇದು ಯಾವ ಸಂಧಿ',0,' – ','ಪದ ಮತ್ತು ಅದರಲ್ಲಿರುವ ಸಂಧಿ'),
 ('ಸಮಾಸ',Q+r' — ಇದು ಯಾವ ಸಮಾಸ',0,' – ','ಪದ ಮತ್ತು ಅದರ ಸಮಾಸ'),
 ('ವಿಭಕ್ತಿ',Q+r' ಎಂಬ ಪದದಲ್ಲಿ ಇರುವ ವಿಭಕ್ತಿ',0,' – ','ಪದ ಮತ್ತು ಅದರಲ್ಲಿರುವ ವಿಭಕ್ತಿ'),
 ('ಶಬ್ದ ಪ್ರಭೇದ',Q+r' ಎಂಬುದು ಯಾವ ಬಗೆಯ (?:ಪದ|ಶಬ್ದ)',0,' – ','ಪದ ಮತ್ತು ಅದರ ಪ್ರಭೇದ'),
 ('ವರ್ಣಮಾಲೆ',Q+r' ಅಕ್ಷರವು ಯಾವ ವರ್ಗಕ್ಕೆ',0,' – ','ಅಕ್ಷರ ಮತ್ತು ಅದರ ವರ್ಗ'),
 ('ಕಾಲ',r'ಈ ವಾಕ್ಯ ಯಾವ ಕಾಲದ್ದು\? '+Q,0,' – ','ವಾಕ್ಯ ಮತ್ತು ಅದರ ಕಾಲ'),
 ('ಪ್ರಯೋಗ',r'ಈ ವಾಕ್ಯ ಯಾವ ಪ್ರಯೋಗ\? '+Q,0,' – ','ವಾಕ್ಯ ಮತ್ತು ಅದರ ಪ್ರಯೋಗ'),
 ('ವಾಕ್ಯಗಳ ಪ್ರಕಾರ',r'ಈ ವಾಕ್ಯ ಯಾವ ಬಗೆಯದು\? '+Q,0,' – ','ವಾಕ್ಯ ಮತ್ತು ಅದರ ಬಗೆ'),
 ('ಸಮೂಹ ದರ್ಶಕ',Q+r' ಗಳ ___',0,' – ','ವಸ್ತು ಮತ್ತು ಅದರ ಸಮೂಹ ದರ್ಶಕ ಪದ'),
]
MR2=[
 ('काळ',r'काळ ओळखा\s*:\s*(.+?)\s*$',0,' – ','वाक्य व त्याचा काळ'),
 ('काळ',Q+r' या वाक्याचा काळ व त्याचा प्रकार',0,' – ','वाक्य व त्याचा काळ'),
 ('विभक्ती',Q+r' या शब्दातील विभक्ती',0,' – ','शब्द व त्यातील विभक्ती'),
 ('संधी',Q+r' या शब्दांची संधी होऊन',0,' – ','जोडशब्द व त्यांची संधी'),
 ('संधी',Q+r' या शब्दात कोणती संधी',0,' – ','शब्द व त्यातील संधीचा प्रकार'),
 ('प्रयोग',Q+r' या वाक्यातील प्रयोग',0,' – ','वाक्य व त्यातील प्रयोग'),
 ('वाक्यांचे प्रकार',Q+r' हे वाक्य कोणत्या प्रकारचे',0,' – ','वाक्य व त्याचा प्रकार'),
 ('शब्दांच्या जाती',Q+r' हे कोणत्या प्रकारचे नाम',0,' – ','नाम व त्याचा प्रकार'),
 ('वर्णविचार',Q+r' हे व्यंजन उच्चारस्थानानुसार',0,' – ','व्यंजन व त्याचा उच्चारस्थानानुसार प्रकार'),
 ('वर्णविचार',Q+r' हा कोणत्या प्रकारचा स्वर',0,' – ','स्वर व त्याचा प्रकार'),
]
EN=[
 ('Opposite',r"[Oo]pposite (?:word )?of "+Q,0,' x ','opposite words'),
 ('Opposite',r"opposite in meaning to "+Q,0,' x ','opposite words'),
 ('Singular',r"plural (?:form )?of "+Q,0,' – ','singular and plural'),
 ('Singular',r"singular (?:form )?of "+Q,1,' – ','singular and plural'),
 ('Rhyming',r"rhymes with "+Q,0,' – ','rhyming words'),
 ('Figures',r"figure of speech used in the sentence\.\s*(.+?)\s*$",0,' – ','sentence and figure of speech'),
 ('Types of Sentences',r"What type of sentence is this\?\s*(.+?)\s*$",0,' – ','sentence and its type'),
 ('Tenses',r"Identify the tense of the sentence\.\s*(.+?)\s*$",0,' – ','sentence and its tense'),
 ('Phrases',r"What does the phrase "+Q+" mean",0,' – ','phrase and its meaning'),
 ('one word substitute',r"Choose one word for:\s*(.+?)\.?\s*$",0,' – ','clue and one word'),
]
if JOB=='kn':RULES,FILE,SUB,TAG,PD=KNR,'data/sch_kn.json','प्रथम भाषा (मराठी)','KP','data/papers_kn/'
elif JOB=='mr2':RULES,FILE,SUB,TAG,PD=MR2,'data/sch.json','प्रथम भाषा (मराठी)','M2','data/papers/'
else:RULES,FILE,SUB,TAG=EN,('data/sch.json' if JOB=='en_mr' else 'data/sch_kn.json'),'तृतीय भाषा (इंग्रजी)','EP';PD='data/papers/' if JOB=='en_mr' else 'data/papers_kn/'
if JOB=='kn':QW,QR='ಕೆಳಗಿನ %s ಜೋಡಿಗಳಲ್ಲಿ ತಪ್ಪಾದ ಜೋಡಿ ಯಾವುದು?','ಕೆಳಗಿನ %s ಜೋಡಿಗಳಲ್ಲಿ ಸರಿಯಾದ ಜೋಡಿ ಯಾವುದು?'
elif JOB=='mr2':QW,QR='खालीलपैकी %s यांची चुकीची जोडी कोणती?','खालीलपैकी %s यांची बरोबर जोडी कोणती?'
else:QW,QR='Choose the incorrect pair of %s.','Choose the correct pair of %s.'
d=json.load(open(R+FILE,encoding='utf-8'))
allnew={}
for STD in ('SCH4','SCH7'):
    B=d[STD][SUB];ex={x['q']+'|'+'|'.join(sorted(x['o'])) for x in B};new=[];cnt=[0]
    groups=collections.defaultdict(lambda:collections.defaultdict(set));meta={}
    for ri,(ut,rx,dr,sep,ti) in enumerate(RULES):
        for x in B:
            if x.get('ps') or not x.get('u') or ut not in x['u'] or re.search(r'-(SA|PR|KP|M2|EP)\d',x['i']):continue
            m=re.search(rx,x['q'].replace('\n',' '))
            if not m:continue
            k=m.group(1).strip(' .');a=x['o'][x['a']].strip(' .')
            if len(k)>70 or len(a)>70 or k==a:continue
            if dr==1:k,a=a,k
            groups[(ti,sep)][k].add(a);meta[(ti,sep)]=(x['c'],x['u'])
    print(JOB,STD,{ti:len(v) for (ti,sep),v in groups.items()})
    for (ti,sep),kv in groups.items():
        keys=sorted(kv)
        if len(keys)<6:continue
        c,u=meta[(ti,sep)]
        nw=min(30,len(keys));nr=min(12,len(keys)//2)
        pair=lambda k:k+sep+sorted(kv[k])[0]
        def add(q,right,wrong,dl):
            cnt[0]+=1
            o=[right]+wrong;rnd.shuffle(o);kk=q+'|'+'|'.join(sorted(o))
            if kk in ex or len(set(o))<4:cnt[0]-=1;return
            ex.add(kk);new.append({'c':c,'u':u,'q':q,'o':o,'a':o.index(right),'i':'%s-%s%04d'%(STD[-1],TAG,cnt[0]),'dl':dl})
        for r in range(nw):
            s=rnd.sample(keys,4);k4=s[3]
            cand=[a for kk in keys if kk!=k4 for a in kv[kk] if a not in kv[k4]]
            if cand:add(QW%ti,k4+sep+rnd.choice(cand),[pair(k) for k in s[:3]],3)
        for r in range(nr):
            s=rnd.sample(keys,4);bad=[]
            for k in s[1:]:
                cand=[a for kk in keys if kk!=k for a in kv[kk] if a not in kv[k]]
                bad.append(k+sep+rnd.choice(cand))
            add(QR%ti,pair(s[0]),bad,2)
    allnew[STD]=new;print(' ->',STD,len(new),collections.Counter(x['u'][:22] for x in new))
    if not SAVE:
        for x in rnd.sample(new,min(5,len(new))):print('   ',x['q'],x['o'],x['a'])
if not SAVE:sys.exit()
for STD in allnew:d[STD][SUB].extend(allnew[STD])
json.dump(d,open(R+FILE,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
pm_pre={'SCH4':('pm' if SUB.startswith('प्रथम') else 'pe'),'SCH7':('qm' if SUB.startswith('प्रथम') else 'qe')}
tot=0
for STD in allnew:
    byu=collections.defaultdict(list)
    for x in allnew[STD]:byu[x['u']].append(x)
    for L in byu.values():rnd.shuffle(L)
    ptr=collections.Counter()
    idx=json.load(open(R+PD+'index.json',encoding='utf-8'))[STD]
    for e in idx:
        if not re.match(r'^%s\d+$'%pm_pre[STD],e['id']):continue
        f=R+e['f'];p=json.load(open(f,encoding='utf-8'));k=int(e['id'][2:])
        for sb in p['subs']:
            if sb['n']!=SUB:continue
            for u,L in byu.items():
                c=[q for q in sb['q'] if q.get('u')==u and not q.get('ps')]
                if not c or (len(c)==1 and k%2==0):continue
                s=L[ptr[u]%len(L)];ptr[u]+=1
                c[0]['q']=s['q'];c[0]['o']=s['o'];c[0]['a']=s['a'];tot+=1
        json.dump(p,open(f,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('papers replaced',tot)
