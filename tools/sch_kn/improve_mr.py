# मराठी ४थी/७वी प्रथम भाषा: बहु-बरोबर पर्याय तपासणी + मध्यम/कठीण (dl>=2) प्रश्नांत जवळचे चुकीचे पर्याय. python3 improve_mr.py [save]
import json,re,random,collections,difflib,sys
R='/home/claude/abhyas-manch/';SAVE=len(sys.argv)>1 and sys.argv[1]=='save'
rnd=random.Random(55)
src=open(R+'tools/sch_kn/add_syn_ant.py',encoding='utf-8').read()
G=[g.split() for g in re.search(r"MR='''(.*?)'''",src,re.S).group(1).split('\n')]
EXTRA={'सूर्य':['आदित्य'],'पाणी':['सलिल'],'आई':['जननी'],'राजा':['राज'],'डोळा':['अक्षी'],'पैसा':['संपत्ती']}
for g in G:
    for w in EXTRA.get(g[0],[]):
        if w not in g:g.append(w)
W={w:i for i,g in enumerate(G) for w in g};head={g[0]:i for i,g in enumerate(G)}
DOM={}
for dn,hs in {'nat':'सूर्य चंद्र आकाश ढग वारा आग पाणी पृथ्वी प्रकाश अंधार समुद्र नदी पर्वत जंगल रस्ता रात्र तलाव','liv':'हत्ती घोडा पक्षी साप गाय सिंह वाघ झाड फूल कमळ','ppl':'आई मुलगा मुलगी मित्र पत्नी राजा शत्रू देव स्त्री','body':'डोळा तोंड डोके पोट कान','thg':'घर सोने पैसा पुस्तक दूध बाग नाव किल्ला आवाज','feel':'आनंद दुःख सुंदर'}.items():
    for h in hs.split():DOM[head[h]]=dn
dd=collections.defaultdict(list)
for gi,dn in DOM.items():dd[dn].append(gi)
NE=collections.defaultdict(set)
for a_,b_ in [('फूल','कमळ'),('सोने','पैसा'),('झाड','फूल'),('आग','प्रकाश'),('घर','पत्नी'),('समुद्र','नदी'),('पाणी','नदी'),('पाणी','समुद्र'),('मुलगा','मुलगी'),('तलाव','नदी'),('तलाव','समुद्र'),('तलाव','पाणी'),('बाग','झाड'),('बाग','फूल'),('जंगल','झाड'),('झाड','कमळ'),('नाव','पाणी'),('घर','बाग'),('किल्ला','घर'),('रात्र','अंधार')]:NE[head[a_]].add(head[b_]);NE[head[b_]].add(head[a_])
def pick_dom(gi,excl,n=3):
    excl=set(excl)|NE[gi];pool=[g for g in dd.get(DOM.get(gi),[]) if g!=gi and g not in excl];rnd.shuffle(pool)
    rest=[g for g in range(len(G)) if g!=gi and g not in excl and g not in pool];rnd.shuffle(rest)
    return (pool+rest)[:n]
d=json.load(open(R+'data/sch.json',encoding='utf-8'))
Q1=re.compile(r"[‘'“\"]([^’'”\"]+)[’'”\"]")
US='समानार्थी शब्द';UA='विरुद्धार्थी शब्द'
allchg={};allflags=[]
for STD in ('SCH4','SCH7'):
    B=d[STD]['प्रथम भाषा (मराठी)']
    old=[x for x in B if not re.search(r'-(SA|PR|P2|M2|EP|KP)\d',x['i']) and not x.get('ps') and x['o']]
    A=collections.defaultdict(set)
    for x in old:
        if x.get('u')==UA and '×' not in x['o'][x['a']] and 'जोडी' not in x['q']:
            m=Q1.search(x['q'])
            if m:A[m.group(1)].add(x['o'][x['a']]);A[x['o'][x['a']]].add(m.group(1))
    chg={};flags=[]
    sim=lambda w,ans:-difflib.SequenceMatcher(None,w,ans).ratio()
    gend=[y for y in old if y.get('u') and 'लिंग' in y['u'] and re.search(r'(स्त्रीलिंगी|पुल्लिंगी) रूप',y['q'])]
    plur=[y for y in old if y.get('u') and 'वचन' in y['u'] and re.search(r'(एकवचन|अनेकवचन) कोणते',y['q'])]
    for x in old:
        u=x.get('u') or '';o=x['o'];a=x['a'];ans=o[a];m=Q1.search(x['q'])
        if not m or re.search(r'नाही|नसलेला|नसणारा|वेगळा|चुकीची|चुकीचा|अयोग्य|नव्हे',x['q']):continue
        key=m.group(1)
        if u==US and 'जोडी' not in x['q'] and key in W:
            gi=W[key]
            if ans in W and W[ans]!=gi:allflags.append((STD,'syn-ans-not-in-group',x['i'],x['q'],o,a));continue
            if ans not in W:allflags.append((STD,'syn-ans-unknown',x['i'],x['q'],o,a))
            bad=[j for j,w in enumerate(o) if j!=a and w in W and W[w]==gi]
            if bad:
                allflags.append((STD,'syn-multi-correct',x['i'],x['q'],o,a));n=list(o)
                for j in bad:n[j]=rnd.choice(G[pick_dom(gi,{gi},1)[0]])
                chg[x['i']]=(n,a)
            elif x.get('dl',2)>=2 and ans in W:
                n=[ans]+[rnd.choice(G[g]) for g in pick_dom(gi,{gi})];rnd.shuffle(n);chg[x['i']]=(n,n.index(ans))
        elif u==UA and 'जोडी' not in x['q'] and '×' not in ans:
            bad=[j for j,w in enumerate(o) if j!=a and w in A.get(key,())]
            if bad:allflags.append((STD,'ant-multi-correct',x['i'],x['q'],o,a))
            if x.get('dl',2)>=2 and key in W:
                pool=[w for w in G[W[key]] if w!=key and w!=ans and w not in A.get(key,())]
                if ans in W:pool=[w for w in pool if W.get(w)!=W[ans]]
                rnd.shuffle(pool)
                if len(pool)>=2:
                    ex=[w for j,w in enumerate(o) if j!=a and w not in pool[:2] and w not in A.get(key,())]
                    n=[ans]+pool[:2]+ex[:1]
                    if len(n)==4:rnd.shuffle(n);chg[x['i']]=(n,n.index(ans))
        elif ('लिंग' in u and re.search(r'(स्त्रीलिंगी|पुल्लिंगी) रूप',x['q'])) or ('वचन' in u and re.search(r'(एकवचन|अनेकवचन) कोणते',x['q'])):
            if x.get('dl',2)<2:continue
            L=gend if 'लिंग' in u else plur
            tag=re.search(r'(स्त्रीलिंगी|पुल्लिंगी|एकवचन|अनेकवचन)',x['q']).group(1)
            same=[y['o'][y['a']] for y in L if tag in y['q'] and y['o'][y['a']] not in (ans,key)]
            BL={'मुले','मुलगा','मुलगे','मुल','मूल'}
            same=[w for w in dict.fromkeys(same) if not (key in BL and w in BL)];same.sort(key=lambda w:sim(w,ans))
            if len(same)>=3:
                n=[ans]+same[:3];rnd.shuffle(n);chg[x['i']]=(n,n.index(ans))
    allchg[STD]=chg
    print(STD,'improved',len(chg),collections.Counter(f[1] for f in allflags if f[0]==STD))
for f in allflags[:14]:print(' ',f[0],f[1],f[2],f[3][:45],f[4],f[5])
if not SAVE:
    for STD in allchg:
        B={x['i']:x for x in d[STD]['प्रथम भाषा (मराठी)']}
        for i in rnd.sample(sorted(allchg[STD]),6):x=B[i];print(' ',x['q'][:45],x['o'][x['a']],'->',allchg[STD][i][0])
    sys.exit()
tot=0
for STD,chg in allchg.items():
    B=d[STD]['प्रथम भाषा (मराठी)'];byi={x['i']:x for x in B};qmap={}
    for i,(n,k) in chg.items():
        x=byi[i];qmap[(x['q'],x['o'][x['a']])]=(n,k);x['o']=n;x['a']=k
    idx=json.load(open(R+'data/papers/index.json',encoding='utf-8'))[STD];pre='pm' if STD=='SCH4' else 'qm'
    for e in idx:
        if not re.match(r'^%s\d+$'%pre,e['id']):continue
        f=R+e['f'];p=json.load(open(f,encoding='utf-8'));ch=False
        for sb in p['subs']:
            for q in sb['q']:
                if not q['o'] or not 0<=q['a']<len(q['o']) or 'ps' in q:continue
                kk=(q['q'],q['o'][q['a']])
                if kk in qmap:q['o'],q['a']=qmap[kk];ch=True;tot+=1
        if ch:json.dump(p,open(f,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
json.dump(d,open(R+'data/sch.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('papers updated',tot)
