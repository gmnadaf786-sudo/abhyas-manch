# ४थी कन्नड: समानार्थी/विरुद्धार्थी नवे प्रश्नप्रकार (अलग शब्द, चुकीची जोडी, बरोबर जोडी) बँकेत भरते व pm01-35 पेपरांमध्ये प्रत्येकी २ बदलते.
import json,random,re,collections
R='/home/claude/abhyas-manch/'
rnd=random.Random(4040)
G='''ಸೂರ್ಯ ರವಿ ಭಾನು ದಿನಕರ ಭಾಸ್ಕರ
ಚಂದ್ರ ಶಶಿ ಇಂದು ಸೋಮ ಚಂದಿರ
ನೀರು ಜಲ ಉದಕ ಅಂಬು
ಹೂವು ಪುಷ್ಪ ಕುಸುಮ ಸುಮ
ಮರ ವೃಕ್ಷ ತರು ಪಾದಪ
ಆನೆ ಗಜ ಕರಿ ಹಸ್ತಿ
ಕಣ್ಣು ನಯನ ಅಕ್ಷಿ ನೇತ್ರ ಲೋಚನ
ಬೆಟ್ಟ ಗಿರಿ ಪರ್ವತ ಶೈಲ
ರಾಜ ಅರಸ ನೃಪ ದೊರೆ ಭೂಪ
ಹಾವು ಸರ್ಪ ಉರಗ ಭುಜಂಗ
ಮನೆ ಗೃಹ ಸದನ ನಿಲಯ
ಸಮುದ್ರ ಕಡಲು ಸಾಗರ ಜಲಧಿ
ಭೂಮಿ ಇಳೆ ಧರೆ ಅವನಿ ಧರಿತ್ರಿ
ಕುದುರೆ ಅಶ್ವ ತುರಗ ಹಯ
ಹಕ್ಕಿ ಪಕ್ಷಿ ಖಗ ವಿಹಗ
ತಾಯಿ ಅಮ್ಮ ಜನನಿ ಮಾತೆ
ಆಕಾಶ ಗಗನ ನಭ ಅಂಬರ
ಬೆಂಕಿ ಅಗ್ನಿ ಕಿಚ್ಚು ಅನಲ
ಗಾಳಿ ವಾಯು ಪವನ ಮಾರುತ
ನದಿ ಹೊಳೆ ಸರಿತೆ ತಟಿನಿ
ಕಮಲ ತಾವರೆ ಪದ್ಮ ನಳಿನ
ಕತ್ತಲೆ ಅಂಧಕಾರ ತಿಮಿರ ತಮಸ್ಸು
ಗೆಳೆಯ ಸ್ನೇಹಿತ ಮಿತ್ರ ಸಖ
ಚಿನ್ನ ಬಂಗಾರ ಸ್ವರ್ಣ ಕನಕ ಹೊನ್ನು
ಮಗ ಪುತ್ರ ಸುತ ತನಯ
ಮಗಳು ಪುತ್ರಿ ಸುತೆ ತನಯೆ
ದೇವರು ಈಶ್ವರ ಭಗವಂತ ಪರಮಾತ್ಮ
ಹೆಂಡತಿ ಸತಿ ಪತ್ನಿ ಮಡದಿ
ಹಸು ಗೋವು ಧೇನು ಆಕಳು
ಸಿಂಹ ಕೇಸರಿ ಮೃಗರಾಜ ಪಂಚಾಸ್ಯ
ಹಣ ದುಡ್ಡು ಧನ ವಿತ್ತ
ಕಾಡು ಅರಣ್ಯ ವನ ಕಾನನ
ಹಾಲು ಕ್ಷೀರ ದುಗ್ಧ ಪಯ
ಪುಸ್ತಕ ಗ್ರಂಥ ಹೊತ್ತಗೆ
ಮುಖ ವದನ ಆನನ ಮೊಗ
ತಲೆ ಶಿರ ಮಸ್ತಕ
ಸಂತೋಷ ಆನಂದ ಹರ್ಷ ಸಂತಸ
ದುಃಖ ನೋವು ವ್ಯಥೆ ಶೋಕ
ಸುಂದರ ಚೆಲುವ ಮನೋಹರ ಚಂದ
ಬೆಳಕು ಪ್ರಕಾಶ ಕಾಂತಿ ಪ್ರಭೆ
ಮೋಡ ಮೇಘ ಮುಗಿಲು
ದಾರಿ ಮಾರ್ಗ ಹಾದಿ ಪಥ
ಹೊಟ್ಟೆ ಉದರ ಜಠರ
ಕಿವಿ ಕರ್ಣ ಶ್ರವಣ
ಶತ್ರು ವೈರಿ ಅರಿ ಹಗೆ'''.split('\n')
G=[g.split() for g in G]
allw=[w for g in G for w in g];assert len(allw)==len(set(allw)),[w for w,c in collections.Counter(allw).items() if c>1]
d=json.load(open(R+'data/sch_kn.json',encoding='utf-8'))
B=d['SCH4']['प्रथम भाषा (मराठी)']
C='ಶಬ್ದ ಸಂಪತ್ತಿನ ಮೇಲೆ ಪ್ರಭುತ್ವ';US='ಸಮಾನಾರ್ಥಕ ಶಬ್ದಗಳು';UA='ವಿರುದ್ಧಾರ್ಥಕ ಶಬ್ದಗಳು'
# ಬँकेतील विरुद्धार्थी जोड्या
A=set()
for x in B:
    if x.get('u')==UA:
        m=re.findall(r'‘([^’]+)’',x['q'])
        if m:
            p=tuple(sorted((m[0],x['o'][x['a']])));A.add(p)
A=sorted(A);Aany=set(A)|{(b,a) for a,b in A}
Aw=[w for p in A for w in p]
ex={x['q']+'|'+'|'.join(sorted(x['o'])) for x in B}
out=[];nid=max(int(re.sub(r'\D','',x['i'])) for x in B)
def add(u,q,right,wrong,dl):
    global nid
    o=[right]+wrong;rnd.shuffle(o);k=q+'|'+'|'.join(sorted(o))
    if k in ex:return
    ex.add(k);nid+=1;out.append({'c':C,'u':u,'q':q,'o':o,'a':o.index(right),'i':'KN-FL%04d'%nid,'dl':dl})
def other(gi,n):
    c=[j for j in range(len(G)) if j!=gi];rnd.shuffle(c);return c[:n]
# T1: ‘X’ ಪದದ ಸಮಾನಾರ್ಥಕವಲ್ಲದ್ದು (ಗುಂಪು ≥4)
for gi,g in enumerate(G):
    if len(g)>=4:
        for r in range(2):
            t=rnd.choice(g);syn=[w for w in g if w!=t];rnd.shuffle(syn)
            o=rnd.choice(G[other(gi,1)[0]])
            add(US,'ಈ ಕೆಳಗಿನವುಗಳಲ್ಲಿ ‘%s’ ಪದಕ್ಕೆ ಸಮಾನಾರ್ಥಕ ಪದವಲ್ಲದ್ದು ಯಾವುದು?'%t,o,syn[:3],2+r%2)
# T2: ಉಳಿದವುಗಳಿಗೆ ಸಮಾನಾರ್ಥಕವಲ್ಲದ ಪದ (ಗುಂಪು ≥3)
for gi,g in enumerate(G):
    for r in range(2):
        s=rnd.sample(g,3);o=rnd.choice(G[other(gi,1)[0]])
        add(US,'ಕೆಳಗಿನ ಪದಗಳಲ್ಲಿ ಉಳಿದ ಮೂರು ಪದಗಳಿಗೆ ಸಮಾನಾರ್ಥಕವಲ್ಲದ (ಬೇರೆ ಅರ್ಥದ) ಪದ ಯಾವುದು?',o,s,3)
def sp(gi):
    g=G[gi];return '%s – %s'%(g[0],rnd.choice(g[1:]))
# ಸಮಾನಾರ್ಥಕ ಜೋಡಿ: ತಪ್ಪಾದದ್ದು / ಸರಿಯಾದದ್ದು
for r in range(45):
    a=rnd.sample(range(len(G)),5);ok=[sp(i) for i in a[:3]];bad='%s – %s'%(G[a[3]][0],rnd.choice(G[a[4]]))
    add(US,'ಕೆಳಗಿನ ಸಮಾನಾರ್ಥಕ ಪದಗಳ ಜೋಡಿಗಳಲ್ಲಿ ತಪ್ಪಾದ ಜೋಡಿ ಯಾವುದು?',bad,ok,3)
for r in range(15):
    a=rnd.sample(range(len(G)),7);bad=['%s – %s'%(G[a[i]][0],rnd.choice(G[a[i+1]])) for i in (1,3,5)]
    add(US,'ಕೆಳಗಿನ ಜೋಡಿಗಳಲ್ಲಿ ಸಮಾನಾರ್ಥಕ ಪದಗಳ ಸರಿಯಾದ ಜೋಡಿ ಯಾವುದು?',sp(a[0]),bad,2)
# ವಿರುದ್ಧಾರ್ಥಕ ಜೋಡಿ
def ap(p):return '%s – %s'%p
for r in range(45):
    a=rnd.sample(A,5);ok=[ap(p) for p in a[:3]]
    w=a[3][0];x=a[4][1]
    if (w,x) in Aany or (x,w) in Aany or w==x:continue
    add(UA,'ಕೆಳಗಿನ ವಿರುದ್ಧಾರ್ಥಕ ಪದಗಳ ಜೋಡಿಗಳಲ್ಲಿ ತಪ್ಪಾದ ಜೋಡಿ ಯಾವುದು?',ap((w,x)),ok,3)
for r in range(15):
    a=rnd.sample(A,4);bad=[]
    for i in range(3):
        w=a[i][0];x=a[i+1][1]
        if (w,x) in Aany or (x,w) in Aany or w==x:break
        bad.append(ap((w,x)))
    if len(bad)<3:continue
    add(UA,'ಕೆಳಗಿನ ಜೋಡಿಗಳಲ್ಲಿ ವಿರುದ್ಧಾರ್ಥಕ ಪದಗಳ ಸರಿಯಾದ ಜೋಡಿ ಯಾವುದು?',ap(a[0]) if rnd.random()<.5 else ap(a[0]),bad,2)
print(len(out),collections.Counter(x['u'] for x in out))
import sys
if len(sys.argv)>1 and sys.argv[1]=='save':
    B.extend(out)
    json.dump(d,open(R+'data/sch_kn.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
    json.dump(out,open('/home/claude/work/new_syn_ant4.json','w',encoding='utf-8'),ensure_ascii=False)
else:
    for x in rnd.sample(out,10):print(x['q'],x['o'],x['a'])
