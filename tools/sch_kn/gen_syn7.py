import json,re,random,collections,sys
sys.argv=['x'];sys.path.insert(0,'tools/sch_kn')
import importlib.util
src=open('tools/sch_kn/pairs_convert.py',encoding='utf-8').read().split("cnt=collections.Counter()")[0]
ns={};exec(src,ns);parse=ns['parse'];kind=ns['kind']
rnd=random.Random(77)
T={'mr':dict(syn='समानार्थी',ant='विरुद्धार्थी',S='समानार्थी',L=['अ','ब','क','ड'],
  two="‘%s’ या शब्दाचे दोन समानार्थी शब्द कोणते?",match="खालील शब्दांच्या %s शब्दांच्या जोड्या जुळवा.",mq='%s',
  both="‘%s’ या शब्दाचे समानार्थी आणि विरुद्धार्थी शब्द अनुक्रमे कोणते?",and_=' व '),
 'kn':dict(syn='ಸಮಾನಾರ್ಥಕ',ant='ವಿರುದ್ಧಾರ್ಥಕ',L=['ಅ','ಆ','ಇ','ಈ'],
  two="‘%s’ ಪದಕ್ಕೆ ಸಮಾನಾರ್ಥಕವಾದ ಎರಡು ಪದಗಳು ಯಾವುವು?",match="ಕೆಳಗಿನ ಪದಗಳಿಗೆ %s ಪದಗಳನ್ನು ಹೊಂದಿಸಿ ಬರೆಯಿರಿ.",
  both="‘%s’ ಪದದ ಸಮಾನಾರ್ಥಕ ಮತ್ತು ವಿರುದ್ಧಾರ್ಥಕ ಪದಗಳು ಕ್ರಮವಾಗಿ ಯಾವುವು?",and_=' ಮತ್ತು ')}
D=[]
for fn,lang,dig in (('data/sch.json','mr','१२३'),('data/sch_kn.json','kn','೧೨೩')):
    items=json.load(open(fn,encoding='utf-8'))['SCH7']['प्रथम भाषा (मराठी)']
    pool={'syn':collections.defaultdict(set),'ant':collections.defaultdict(set)};dis=collections.defaultdict(set);adj=collections.defaultdict(set)
    for x in items:
        k=kind(x.get('u'));p=parse(x) if k else None
        if not p:continue
        X,C,Ds=p;pool[k][X].add(C);dis[X].update(Ds)
        if k=='syn':adj[X].add(C);adj[C].add(X)
    t=T[lang];allw=sorted({w for k in pool for w in pool[k]}|{c for k in pool for cs in pool[k].values() for c in cs})
    # A: दोन समानार्थी
    for X in sorted(adj):
        s=sorted(adj[X])
        if len(s)<2:continue
        a,b=s[0],s[1];bad=[w for w in sorted(dis[X]) if w not in adj[X]]
        extra=[w for w in rnd.sample(allw,12) if w not in adj[X] and w!=X]
        bad=(bad+extra)[:6]
        if len(bad)<4:continue
        correct=a+', '+b;opts=[correct,a+', '+bad[0],bad[1]+', '+b,bad[2]+', '+bad[3]]
        o=list(opts);rnd.shuffle(o);D.append(dict(lang=lang,k='two',q=t['two']%X,o=o,a=o.index(correct)))
    # B: जोड्या जुळवा
    for k in ('syn','ant'):
        ws=[w for w in sorted(pool[k]) if len(pool[k][w])==1]
        rnd.shuffle(ws)
        for i in range(0,len(ws)-2,3):
            tri=ws[i:i+3];cs=[sorted(pool[k][w])[0] for w in tri]
            if len(set(cs))<3 or len(set(tri))<3:continue
            perm=[0,1,2];rnd.shuffle(perm)   # right-column order: right[j]=cs[perm[j]]
            right=[cs[perm[j]] for j in range(3)]
            def lab(m):return ', '.join('%s-%s'%(dig[n],t['L'][m[n]]) for n in range(3))
            truem=[perm.index(n) for n in range(3)]   # left n -> right index
            allp=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];allp=[p for p in allp if p!=truem]
            rnd.shuffle(allp);opts=[lab(truem)]+[lab(p) for p in allp[:3]]
            o=list(opts);rnd.shuffle(o)
            q=(t['match']%t[k])+'\n'+'\n'.join('%s. %s'%(dig[n],tri[n]) for n in range(3))+'\n'+'\n'.join('%s. %s'%(t['L'][j],right[j]) for j in range(3))
            D.append(dict(lang=lang,k='match_'+k,q=q,o=o,a=o.index(opts[0])))
    # C: समानार्थी + विरुद्धार्थी
    for X in sorted(set(pool['syn'])&set(pool['ant'])):
        if len(pool['syn'][X])!=1 or len(pool['ant'][X])!=1:continue
        s=sorted(pool['syn'][X])[0];a=sorted(pool['ant'][X])[0]
        d=[w for w in rnd.sample(allw,10) if w not in (X,s,a)]
        j=lambda p,q_:p+t['and_']+q_
        opts=[j(s,a),j(a,s),j(s,d[0]),j(d[1],a)]
        o=list(opts);rnd.shuffle(o);D.append(dict(lang=lang,k='both',q=t['both']%X,o=o,a=o.index(opts[0])))
cnt=collections.Counter((d['lang'],d['k']) for d in D);print(cnt)
json.dump(D,open('tools/sch_kn/syn7_new_draft.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
seen=collections.Counter()
for d in D:
    seen[d['lang'],d['k']]+=1
    if seen[d['lang'],d['k']]<=1 or (d['k']=='both' and seen[d['lang'],d['k']]<=2):print(d['lang'],d['k'],'\n',d['q'],'\n',d['o'],d['a'])
