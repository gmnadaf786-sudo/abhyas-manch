# ४ थी शिष्यवृत्ती पेपर्स (pm01-35, pe01-35; मराठी/कन्नड): सोपे:मध्यम:कठीण = ३०:४०:३०, उपघटक-संतुलन. आकृती-प्रश्न (fg) जसेच्या तसे ठेवतो.
# वापर: python3 build_p4.py mr|kn   (आधी difficulty.py चालवा)
import json,random,collections,itertools,sys,re
R='/home/claude/abhyas-manch/';MED=sys.argv[1];KN=MED=='kn'
bank=json.load(open(R+('data/sch_kn.json' if KN else 'data/sch.json'),encoding='utf-8'))['SCH4']
sy=json.load(open(R+('data/sch_syl_kn.json' if KN else 'data/sch_syl.json'),encoding='utf-8'))['SCH4']
PD=R+('data/papers_kn/' if KN else 'data/papers/')
idx=json.load(open(PD+'index.json',encoding='utf-8'))['SCH4']
rnd=random.Random(404+KN);use=collections.Counter()
key=lambda q:q['q']+'|'+(q.get('ps') or '')
def pool(sub,g,u,ps=False):return [q for q in bank[sub] if q['c']==g and q.get('u')==u and bool(q.get('ps'))==ps and (q['q'].strip() or q.get('f'))]
def units(sub,g,ps=False):return [u for u in sy[sub][[x[0] for x in sy[sub]].index(g)][2] if pool(sub,g,u,ps)]
def alloc(sub,g,n,k):
    U=units(sub,g)
    if not U:return {}
    b,r=divmod(n,len(U));a={u:b for u in U}
    for j in range(r):a[U[(k*r+j)%len(U)]]+=1
    return a
def take(P,n,seen,ds):
    out=[]
    for j in range(n):
        want=ds[j]
        c=[x for x in P if x['q'] not in seen and x.get('dl')==want] or [x for x in P if x['q'] not in seen and abs(x.get('dl',2)-want)==1] or [x for x in P if x['q'] not in seen] or P
        c=sorted(c,key=lambda x:(use[key(x)],rnd.random()));x=c[0];use[key(x)]+=1;seen.add(x['q']);out.append(x)
    return out
GR={};gu=collections.Counter()
def groups(sub,g):
    if (sub,g) not in GR:
        d={}
        for q in bank[sub]:
            if q['c']==g and q.get('ps') and q.get('u'):d.setdefault((q['u'],q['ps']),[]).append(q)
        GR[(sub,g)]={k:v for k,v in d.items() if len(v)==3}
    return GR[(sub,g)]
def mk(x,n):
    d={'q':x['q'],'o':x['o'],'a':x['a'],'g':x['c'],'u':x['u'],'n':n,'d':x.get('dl',2)}
    for k in ('ps','m','f'):
        if x.get(k):d[k]=x[k]
    return d
dc=collections.Counter();fgc=0;over=0
for k,e in enumerate(idx,1):
    if e['id'] in('p1_mg',) or not re.match(r'^p[me]\d+$',e['id']):continue
    old=json.load(open(R+e['f'],encoding='utf-8'));k=int(e['id'][2:])
    subs=[]
    for sb in old['subs']:
        sub=sb['n'];tot=len(sb['q'])
        base=[tot*3//10,tot-2*(tot*3//10),tot*3//10]
        if tot==25:base=[8,10,7] if k%2 else [7,10,8]
        order=list(dict.fromkeys(q['g'] for q in sb['q']))
        cnt=collections.Counter(q['g'] for q in sb['q'])
        fgq=collections.defaultdict(list)
        for q in sb['q']:
            if 'fg' in q:fgq[q['g']].append(q)
        psg=[g for g in order if any(q.get('ps') for q in sb['q'] if q['g']==g)]
        left=list(base);gd={}
        for g in psg:
            gd[g]=[(k+j)%3 for j in range(cnt[g]//3)]
            for dd in gd[g]:left[dd]-=3
        left=[max(0,x) for x in left];pl=[1]*left[0]+[2]*left[1]+[3]*left[2]
        nps=tot-3*sum(len(v) for v in gd.values())
        while len(pl)<nps:pl.append(2)
        pl=pl[:nps];rnd.shuffle(pl);pi=0
        ql=[];seen=set();n=0
        for g in order:
            if g in gd:
                G=groups(sub,g);ts=list(dict.fromkeys(kk[0] for kk in G));ng=len(gd[g])
                pr=list(itertools.combinations(ts,ng))[k%len(list(itertools.combinations(ts,ng)))] if len(ts)>=ng else [ts[(k+j)%len(ts)] for j in range(ng)]
                used=set()
                for u,wd in zip(pr,gd[g]):
                    cc=[kk for kk in G if kk[0]==u and kk not in used];cd=[kk for kk in cc if G[kk][0].get('dl')==wd+1] or cc
                    c=sorted(cd,key=lambda kk:(gu[kk],rnd.random()))[0];used.add(c);gu[c]+=1
                    for x in G[c]:n+=1;ql.append(mk(x,n))
                continue
            f=fgq.get(g,[]);m=cnt[g]-len(f)
            if m>0:
                al=alloc(sub,g,m,k)
                if not al:   # बँकेत या घटकाचे प्रश्न नाहीत -> जुने प्रश्न तसेच
                    for q in [q for q in sb['q'] if q['g']==g and 'fg' not in q]:n+=1;d=dict(q);d['n']=n;d['d']=2;ql.append(d)
                else:
                    for u,mm in al.items():
                        ds=pl[pi:pi+mm];pi+=mm
                        for x in take(pool(sub,g,u),mm,seen,ds):n+=1;ql.append(mk(x,n))
            for q in f:
                n+=1;d=dict(q);d['n']=n;d['d']=pl[pi] if pi<len(pl) else 2;pi+=1;ql.append(d);fgc+=1
        assert len(ql)==tot,(e['id'],sub,len(ql),tot)
        for q in ql:dc[(sub[:6],q['d'])]+=1
        subs.append({'n':sub,'q':ql})
    old['subs']=subs
    json.dump(old,open(R+e['f'],'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print(MED,'fg kept',fgc,sorted(dc.items()))
