# समानार्थी/विरुद्धार्थी नवे प्रश्नप्रकार: python3 add_syn_ant.py mr4|mr7|kn7 [save]
# प्रकार: (१) 'X' चा समानार्थी नसलेला शब्द (२) उरलेल्यांशी समानार्थी नसलेला शब्द (३) चुकीची जोडी (४) बरोबर जोडी — समानार्थी व विरुद्धार्थी दोन्हींसाठी.
import json,random,re,collections,sys
R='/home/claude/abhyas-manch/'
T=sys.argv[1];SAVE=len(sys.argv)>2 and sys.argv[2]=='save'
KN=T.startswith('kn');STD='SCH4' if T.endswith('4') else 'SCH7'
rnd=random.Random({'mr4':91,'mr7':92,'kn7':93}[T])
MR='''सूर्य रवी भानू दिनकर भास्कर
चंद्र शशी इंदू सोम
पाणी जल नीर उदक
फूल पुष्प कुसुम सुमन
झाड वृक्ष तरू पादप
हत्ती गज कुंजर हस्ती
डोळा नयन नेत्र चक्षू लोचन
पर्वत डोंगर गिरी शैल
राजा नृप भूप नरेश नृपती
साप सर्प भुजंग नाग
घर गृह सदन निवास
समुद्र सागर जलधी रत्नाकर
पृथ्वी धरती भूमी वसुंधरा धरा अवनी
घोडा अश्व तुरंग हय
पक्षी खग विहग पाखरू
आई माता जननी माय
आकाश गगन नभ अंबर
आग अग्नी अनल पावक
वारा पवन वात समीर अनिल
नदी सरिता तटिनी प्रवाहिनी
कमळ पद्म अंबुज पंकज नलिनी
अंधार तिमिर काळोख तम
मित्र सखा सोबती स्नेही
सोने सुवर्ण कनक हेम कांचन
मुलगा पुत्र सुत तनय
मुलगी कन्या तनया सुता
देव ईश्वर परमेश्वर भगवान प्रभू
पत्नी बायको भार्या अर्धांगिनी
गाय धेनू गोमाता गौ
सिंह केसरी वनराज मृगराज
पैसा धन द्रव्य वित्त
जंगल अरण्य वन कानन
दूध क्षीर पय दुग्ध
पुस्तक ग्रंथ पोथी
तोंड मुख वदन आनन
डोके मस्तक शिर माथा
आनंद हर्ष उल्हास संतोष
दुःख खेद व्यथा शोक वेदना
सुंदर मनोहर रमणीय देखणा
प्रकाश तेज उजेड प्रभा
ढग मेघ अभ्र जलद पयोद
रस्ता मार्ग वाट पथ
पोट उदर जठर
कान कर्ण श्रवण श्रोत्र
शत्रू वैरी अरी दुश्मन रिपू
वाघ व्याघ्र शार्दूल
रात्र रजनी निशा यामिनी
स्त्री महिला वनिता ललना कामिनी नारी
बाग उद्यान उपवन वाटिका
नाव होडी नौका तारू
तलाव सरोवर तळे जलाशय
किल्ला गड दुर्ग कोट
आवाज ध्वनी स्वर नाद'''.split('\n')
src=open(R+'tools/sch_kn/add_syn_ant4.py',encoding='utf-8').read()
KG=re.search(r"G='''(.*?)'''",src,re.S).group(1).split('\n')
G=[g.split() for g in (KG if KN else MR)]
aw=[w for g in G for w in g];assert len(aw)==len(set(aw)),[w for w,c in collections.Counter(aw).items() if c>1]
FILE='data/sch_kn.json' if KN else 'data/sch.json'
SUB='प्रथम भाषा (मराठी)'
if KN:
    C='ಶಬ್ದ ಸಂಪತ್ತಿನ ಮೇಲೆ ಪ್ರಭುತ್ವ';US='ಸಮಾನಾರ್ಥಕ ಶಬ್ದಗಳು';UA='ವಿರುದ್ಧಾರ್ಥಕ ಶಬ್ದಗಳು'
    Q1='ಈ ಕೆಳಗಿನವುಗಳಲ್ಲಿ ‘%s’ ಪದಕ್ಕೆ ಸಮಾನಾರ್ಥಕ ಪದವಲ್ಲದ್ದು ಯಾವುದು?'
    Q2='ಕೆಳಗಿನ ಪದಗಳಲ್ಲಿ ಉಳಿದ ಮೂರು ಪದಗಳಿಗೆ ಸಮಾನಾರ್ಥಕವಲ್ಲದ (ಬೇರೆ ಅರ್ಥದ) ಪದ ಯಾವುದು?'
    PWS='ಕೆಳಗಿನ ಸಮಾನಾರ್ಥಕ ಪದಗಳ ಜೋಡಿಗಳಲ್ಲಿ ತಪ್ಪಾದ ಜೋಡಿ ಯಾವುದು?';PCS='ಕೆಳಗಿನ ಜೋಡಿಗಳಲ್ಲಿ ಸಮಾನಾರ್ಥಕ ಪದಗಳ ಸರಿಯಾದ ಜೋಡಿ ಯಾವುದು?'
    PWA='ಕೆಳಗಿನ ವಿರುದ್ಧಾರ್ಥಕ ಪದಗಳ ಜೋಡಿಗಳಲ್ಲಿ ತಪ್ಪಾದ ಜೋಡಿ ಯಾವುದು?';PCA='ಕೆಳಗಿನ ಜೋಡಿಗಳಲ್ಲಿ ವಿರುದ್ಧಾರ್ಥಕ ಪದಗಳ ಸರಿಯಾದ ಜೋಡಿ ಯಾವುದು?'
    SS=AS=' – '
else:
    C='शब्दसंपत्तीवरील प्रभुत्व' if STD=='SCH4' else 'शब्दसंपत्ती'
    US='समानार्थी शब्द';UA='विरुद्धार्थी शब्द'
    Q1='खालीलपैकी ‘%s’ या शब्दाचा समानार्थी नसलेला शब्द कोणता?'
    Q2='खालील शब्दांपैकी उरलेल्या तीन शब्दांशी समानार्थी नसलेला (वेगळा) शब्द कोणता?'
    PWS='खालील समानार्थी शब्दांच्या जोड्यांपैकी चुकीची जोडी कोणती?';PCS='खालीलपैकी समानार्थी शब्दांची बरोबर जोडी कोणती?'
    PWA='खालील विरुद्धार्थी शब्दांच्या जोड्यांपैकी चुकीची जोडी कोणती?';PCA='खालीलपैकी विरुद्धार्थी शब्दांची बरोबर जोडी कोणती?'
    SS=' = ';AS=' × '
d=json.load(open(R+FILE,encoding='utf-8'));B=d[STD][SUB]
if not KN:C=next(x['c'] for x in B if x.get('u')==US)
else:C=next(x['c'] for x in B if x.get('u')==US)
PRE={'mr4':'MR4-SA','mr7':'MR7-SA','kn7':'KN7-SA'}[T]
# विरुद्धार्थी जोड्या (बँकेतून)
A=set()
for x in B:
    if x.get('u')!=UA:continue
    ans=x['o'][x['a']]
    if '×' in ans:
        p=[s.strip() for s in ans.split('×')]
        if len(p)==2 and all(p):A.add(tuple(sorted(p)))
        continue
    m=re.findall(r"[‘'’]([^‘’']+)[’']",x['q'])
    if m and len(ans.split())==1 and len(m[0].split())==1:A.add(tuple(sorted((m[0],ans))))
A=sorted(A);Aany=set(A)|{(b,a) for a,b in A}
print('antonym pairs',len(A))
ex={x['q']+'|'+'|'.join(sorted(x['o'])) for x in B};out=[];nid=0
def add(u,q,right,wrong,dl):
    global nid
    o=[right]+wrong;rnd.shuffle(o);k=q+'|'+'|'.join(sorted(o))
    if k in ex or len(set(o))<4:return
    ex.add(k);nid+=1;out.append({'c':C,'u':u,'q':q,'o':o,'a':o.index(right),'i':'%s%04d'%(PRE,nid),'dl':dl})
def other(gi):return rnd.choice([j for j in range(len(G)) if j!=gi])
for gi,g in enumerate(G):
    if len(g)>=4:
        for r in range(2):
            t=rnd.choice(g);syn=[w for w in g if w!=t];rnd.shuffle(syn)
            add(US,Q1%t,rnd.choice(G[other(gi)]),syn[:3],2+r%2)
for gi,g in enumerate(G):
    for r in range(2):add(US,Q2,rnd.choice(G[other(gi)]),rnd.sample(g,3),3)
def sp(gi):g=G[gi];return g[0]+SS+rnd.choice(g[1:])
for r in range(45):
    a=rnd.sample(range(len(G)),5);add(US,PWS,G[a[3]][0]+SS+rnd.choice(G[a[4]]),[sp(i) for i in a[:3]],3)
for r in range(15):
    a=rnd.sample(range(len(G)),7);add(US,PCS,sp(a[0]),[G[a[i]][0]+SS+rnd.choice(G[a[i+1]]) for i in (1,3,5)],2)
ap=lambda p:p[0]+AS+p[1]
for r in range(45):
    a=rnd.sample(A,5);w=a[3][0];x=a[4][1]
    if (w,x) in Aany or w==x:continue
    add(UA,PWA,ap((w,x)),[ap(p) for p in a[:3]],3)
for r in range(15):
    a=rnd.sample(A,4);bad=[]
    for i in range(3):
        w=a[i][0];x=a[i+1][1]
        if (w,x) in Aany or w==x:break
        bad.append(ap((w,x)))
    if len(bad)==3:add(UA,PCA,ap(a[0]),bad,2)
print(T,len(out),collections.Counter(x['u'] for x in out))
if not SAVE:
    for x in rnd.sample(out,8):print(x['q'],x['o'],x['a'])
    sys.exit()
B.extend(out)
json.dump(d,open(R+FILE,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
# पेपर बदल
PD=R+('data/papers_kn/' if KN else 'data/papers/');pre='pm' if STD=='SCH4' else 'qm'
idx=json.load(open(PD+'index.json',encoding='utf-8'))[STD]
SYN=[x for x in out if x['u']==US];ANT=[x for x in out if x['u']==UA];rnd.shuffle(SYN);rnd.shuffle(ANT);i=j=ch=0
for e in idx:
    if not re.match(r'^%s\d+$'%pre,e['id']):continue
    f=R+e['f'];p=json.load(open(f,encoding='utf-8'))
    for sb in p['subs']:
        if sb['n']!=SUB:continue
        for u,L,k in ((US,SYN,'i'),(UA,ANT,'j')):
            c=[q for q in sb['q'] if q.get('u')==u and not q.get('ps')]
            if not c:continue
            s=L[(i if k=='i' else j)%len(L)]
            if k=='i':i+=1
            else:j+=1
            c[0]['q']=s['q'];c[0]['o']=s['o'];c[0]['a']=s['a'];ch+=1
    json.dump(p,open(f,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('papers replaced',ch)
