# ४थी कन्नड प्रथम भाषा: (१) बहु-बरोबर पर्याय तपासणी (२) मध्यम/कठीण (dl>=2) प्रश्नांत जवळचे चुकीचे पर्याय.  python3 improve_kn4.py [save]
import json,re,random,collections,difflib,sys
R='/home/claude/abhyas-manch/';SAVE=len(sys.argv)>1 and sys.argv[1]=='save'
STD='SCH7'
rnd=random.Random(44)
src=open(R+'tools/sch_kn/add_syn_ant4.py',encoding='utf-8').read()
G=[g.split() for g in re.search(r"G='''(.*?)'''",src,re.S).group(1).split('\n')]
for g in G:
    if g[0]=='ಕಾಡು':g.append('ಅಡವಿ')
    if g[0]=='ಮಗ':g.append('ಕುವರ')
    for h,ws in {'ಸೂರ್ಯ':['ತರಣಿ','ಆದಿತ್ಯ'],'ನೀರು':['ಸಲಿಲ'],'ಹಾಲು':['ಪಯಸ್ಸು'],'ಹಣ':['ಸಂಪತ್ತು'],'ಚಂದ್ರ':['ಚಂದ್ರಮ']}.items():
        if g[0]==h:g.extend(w_ for w_ in ws if w_ not in g)
W={w:i for i,g in enumerate(G) for w in g}
head={g[0]:i for i,g in enumerate(G)}
DOM={}
for dn,hs in {'nat':'ಸೂರ್ಯ ಚಂದ್ರ ಆಕಾಶ ಮೋಡ ಗಾಳಿ ಬೆಂಕಿ ನೀರು ಭೂಮಿ ಬೆಳಕು ಕತ್ತಲೆ ಸಮುದ್ರ ನದಿ ಬೆಟ್ಟ ಕಾಡು ದಾರಿ','liv':'ಆನೆ ಕುದುರೆ ಹಸು ಸಿಂಹ ಹಾವು ಹಕ್ಕಿ ಮರ ಹೂವು ಕಮಲ','ppl':'ತಾಯಿ ಮಗ ಮಗಳು ಗೆಳೆಯ ಹೆಂಡತಿ ರಾಜ ಶತ್ರು ದೇವರು','body':'ಕಣ್ಣು ಮುಖ ತಲೆ ಹೊಟ್ಟೆ ಕಿವಿ','thg':'ಮನೆ ಚಿನ್ನ ಹಣ ಪುಸ್ತಕ ಹಾಲು','feel':'ಸಂತೋಷ ದುಃಖ ಸುಂದರ'}.items():
    for h in hs.split():DOM[head[h]]=dn
dd=collections.defaultdict(list)
for gi,dn in DOM.items():dd[dn].append(gi)
d=json.load(open(R+'data/sch_kn.json',encoding='utf-8'))
B=d[STD]['प्रथम भाषा (मराठी)']
US='ಸಮಾನಾರ್ಥಕ ಶಬ್ದಗಳು';UA='ವಿರುದ್ಧಾರ್ಥಕ ಶಬ್ದಗಳು'
Q1=re.compile(r"[‘'“\"]([^’'”\"]+)[’'”\"]")
old=[x for x in B if not re.search(r'-(SA|PR|KP|M2|EP)\d',x['i']) and not x.get('ps')]
# antonym graph
A=collections.defaultdict(set)
for x in old:
    if x.get('u')==UA:
        m=Q1.search(x['q'])
        if m and 'ಜೋಡಿ' not in x['q']:
            k=m.group(1);a=x['o'][x['a']];A[k].add(a);A[a].add(k)
flags=[];changed=0;chg={}
NEAR=[('ಹೂವು','ಕಮಲ'),('ಹಣ','ಚಿನ್ನ'),('ಮರ','ಹೂವು'),('ಬೆಂಕಿ','ಬೆಳಕು'),('ಮನೆ','ಹೆಂಡತಿ'),('ಸಮುದ್ರ','ನದಿ'),('ನೀರು','ನದಿ'),('ನೀರು','ಸಮುದ್ರ'),('ಮಗ','ಮಗಳು')]
NE=collections.defaultdict(set)
for a_,b_ in NEAR:NE[head[a_]].add(head[b_]);NE[head[b_]].add(head[a_])
def pick_dom(gi,excl,n=3):
    excl=set(excl)|NE[gi]
    out=[];pool=[g for g in dd.get(DOM.get(gi),[]) if g!=gi and g not in excl]
    rnd.shuffle(pool)
    rest=[g for g in range(len(G)) if g!=gi and g not in excl and g not in pool];rnd.shuffle(rest)
    for g in pool+rest:
        out.append(g)
        if len(out)==n:break
    return out
for x in old:
    u=x.get('u');o=x['o'];a=x['a'];ans=o[a];m=Q1.search(x['q'])
    if not m:continue
    key=m.group(1)
    if u==US and key in W:
        gi=W[key]
        if ans in W and W[ans]!=gi:flags.append(('syn-ans-not-in-group',x['i'],x['q'],o,a));continue
        if ans not in W:flags.append(('syn-ans-unknown',x['i'],x['q'],o,a))
        bad=[w for j,w in enumerate(o) if j!=a and w in W and W[w]==gi]
        if bad:
            flags.append(('syn-multi-correct',x['i'],x['q'],o,a))
            n=list(o)
            for j,w in enumerate(o):
                if j!=a and w in W and W[w]==gi:n[j]=rnd.choice(G[pick_dom(gi,{gi},1)[0]])
            chg[x['i']]=(n,a)
        if x.get('dl',2)>=2 and 'ಅಲ್ಲದ್ದು' not in x['q'] and ans in W:
            ds=[rnd.choice(G[g]) for g in pick_dom(gi,{gi})]
            n=[ans]+ds;rnd.shuffle(n);chg[x['i']]=(n,n.index(ans))
    elif u==UA:
        bad=[w for j,w in enumerate(o) if j!=a and w in A.get(key,())]
        if bad:flags.append(('ant-multi-correct',x['i'],x['q'],o,a))
        if x.get('dl',2)>=2 and 'ಜೋಡಿ' not in x['q'] and (key in W or ans in W):
            src_g=W.get(key,None)
            if src_g is not None:
                pool=[w for w in G[src_g] if w!=key and w!=ans and w not in A.get(key,())]
                if ans in W:pool=[w for w in pool if W.get(w)!=W[ans]]
                rnd.shuffle(pool)
                if len(pool)>=2:
                    ds=pool[:2];ex=[w for j,w in enumerate(o) if j!=a and w not in ds and w not in A.get(key,())]
                    ds=ds+ex[:1];n=[ans]+ds[:3]
                    if len(n)==4:rnd.shuffle(n);chg[x['i']]=(n,n.index(ans))
    elif u=='ವಚನ' and 'ಬಹುವಚನ' in x['q'] and x.get('dl',2)>=2:
        cs=[]
        if ans.endswith('ಗಳು'):b=ans[:-3];cs=[b+'ಗಳ',b[:-1]+'ಗಳು' if b.endswith('ು') else b+'ಗಳೆ',b+'ರು']
        elif ans.endswith('ಂದಿರು'):b=ans[:-5];cs=[b+'ರು',b+'ಗಳು',b+'ಯರು']
        elif ans.endswith('ಯರು'):b=ans[:-3];cs=[b+'ರು',b+'ಗಳು',b+'ಂದಿರು']
        elif ans.endswith('ರು'):b=ans[:-2];cs=[b+'ಗಳು',b+'ಂದಿರು',b+'ಯರು']
        cs=[c for c in dict.fromkeys(cs) if c!=ans and c not in (key,)]
        if len(cs)>=3:n=[ans]+cs[:3];rnd.shuffle(n);chg[x['i']]=(n,n.index(ans))
    elif u=='ಲಿಂಗ' and re.search(r'(ಸ್ತ್ರೀಲಿಂಗ|ಪುಲ್ಲಿಂಗ) ರೂಪ',x['q']) and x.get('dl',2)>=2:
        pool=[y['o'][y['a']] for y in old if y.get('u')=='ಲಿಂಗ' and re.search(r'(ಸ್ತ್ರೀಲಿಂಗ|ಪುಲ್ಲಿಂಗ) ರೂಪ',y['q']) and y['o'][y['a']] not in (ans,key)]
        pool=list(dict.fromkeys(pool))
        # ಅದೇ ದಿಕ್ಕಿನ ಉತ್ತರಗಳು (ಸ್ತ್ರೀ/ಪುಲ್ಲಿಂಗ) — ಹೋಲಿಕೆಯ ಆಧಾರದ ಮೇಲೆ
        same=[y['o'][y['a']] for y in old if y.get('u')=='ಲಿಂಗ' and ('ಸ್ತ್ರೀಲಿಂಗ ರೂಪ' in y['q'])==('ಸ್ತ್ರೀಲಿಂಗ ರೂಪ' in x['q']) and y['o'][y['a']] not in (ans,key) and 'ರೂಪ' in y['q']]
        same=list(dict.fromkeys(same))
        same.sort(key=lambda w:-difflib.SequenceMatcher(None,w,ans).ratio())
        if len(same)>=3:
            n=[ans]+same[:3];rnd.shuffle(n);chg[x['i']]=(n,n.index(ans))
print('flags',collections.Counter(f[0] for f in flags),'improved',len(chg))
for f in flags[:12]:print(' ',f[0],f[1],f[2][:50],f[3],f[4])
if not SAVE:
    for i in rnd.sample(sorted(chg),8):
        x=next(y for y in B if y['i']==i);print(' ',x['q'][:50],x['o'][x['a']],'->',chg[i][0])
    sys.exit()
byi={x['i']:x for x in B}
qmap={}
for i,(n,k) in chg.items():
    x=byi[i];qmap[(x['q'],x['o'][x['a']])]=(n,k);x['o']=n;x['a']=k
json.dump(d,open(R+'data/sch_kn.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
tot=0
idx=json.load(open(R+'data/papers_kn/index.json',encoding='utf-8'))[STD]
for e in idx:
    if not re.match(r'^q[me]\d+$',e['id']):continue
    f=R+e['f'];p=json.load(open(f,encoding='utf-8'));ch=False
    for sb in p['subs']:
        for q in sb['q']:
            if not q['o'] or not 0<=q['a']<len(q['o']):continue
            key=(q['q'],q['o'][q['a']])
            if key in qmap and 'ps' not in q:q['o'],q['a']=qmap[key][0],qmap[key][1];ch=True;tot+=1
    if ch:json.dump(p,open(f,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
json.dump([{'i':f[1],'t':f[0],'q':f[2],'o':f[3],'a':f[4]} for f in flags],open('/home/claude/work/kn7_flags.json','w',encoding='utf-8'),ensure_ascii=False)
print('papers updated',tot)
