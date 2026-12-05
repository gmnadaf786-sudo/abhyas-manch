# ७ वी शिष्यवृत्ती पेपर्स (मराठी/कन्नड, पेपर १ व २): घटक-टक्केवारी + उपघटक-संतुलन. वापर: python3 build_p7.py mr|kn
import json,random,collections,itertools,os,glob,sys
R='/home/claude/abhyas-manch/';MED=sys.argv[1]
KN=MED=='kn'
bank=json.load(open(R+('data/sch_kn.json' if KN else 'data/sch.json'),encoding='utf-8'))['SCH7']
sy=json.load(open(R+('data/sch_syl_kn.json' if KN else 'data/sch_syl.json'),encoding='utf-8'))['SCH7']
PD=R+('data/papers_kn/' if KN else 'data/papers/');PR='data/papers_kn/' if KN else 'data/papers/'
FL='प्रथम भाषा (मराठी)';MA='गणित';EN='तृतीय भाषा (इंग्रजी)';IQ='बुद्धिमत्ता चाचणी'
kd=(lambda s:str(s).translate(str.maketrans('0123456789','೦೧೨೩೪೫೬೭೮೯'))) if KN else (lambda s:str(s))
def quota(sub,total,ov={}):
    w=[(g[0],g[1]) for g in sy[sub]];s=sum(x for _,x in w);q={g:x*total//s for g,x in w}
    for g,_ in sorted(w,key=lambda t:-(t[1]*total%s)):
        if sum(q.values())>=total:break
        q[g]+=1
    return q
ENQ=quota(EN,25);names=[g[0] for g in sy[EN]]
RS=[g for g in names if g=='Reading Skills'][0];ENQ[RS]=3;ENQ[names[0]]=5;ENQ[names[2]]=7;ENQ[names[1]]=2;ENQ[names[3]]=3;ENQ[names[4]]=4;ENQ[names[6]]=1
assert sum(ENQ.values())==25,ENQ
SUBQ={FL:quota(FL,25),MA:quota(MA,50),EN:ENQ,IQ:quota(IQ,50)}
rnd=random.Random(2026+KN);use=collections.Counter()
key=lambda q:q['q']+'|'+(q.get('ps') or '')
def pool(sub,g,u,ps=False):return [q for q in bank[sub] if q['c']==g and q.get('u')==u and bool(q.get('ps'))==ps]
def units(sub,g,ps=False):return [u for u in sy[sub][[x[0] for x in sy[sub]].index(g)][2] if pool(sub,g,u,ps)]
def alloc(sub,g,n,k):
    U=units(sub,g);b,r=divmod(n,len(U));a={u:b for u in U}
    for j in range(r):a[U[(k*r+j)%len(U)]]+=1
    return a
def take(P,n,seen,ds=None):
    out=[]
    for j in range(n):
        want=ds[j] if ds else 0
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
PSG={FL:sy[FL][0][0],EN:RS}
def build(sub_pair,k):
    nn=[0];out=[]
    def mk(x):
        nn[0]+=1;d={'q':x['q'],'o':x['o'],'a':x['a'],'g':x['c'],'u':x['u'],'n':nn[0],'d':x.get('dl',2)}
        if x.get('ps'):d['ps']=x['ps']
        return d
    for sub in sub_pair:
        ql=[];seen=set()
        tot=sum(SUBQ[sub].values());base=[tot*3//10,tot-2*(tot*3//10),tot*3//10]
        if tot==25:base=[8,10,7] if k%2 else [7,10,8]
        left=list(base);gd=[]
        if sub in PSG:
            for j in range(SUBQ[sub][PSG[sub]]//3):
                dd=(k+j)%3;gd.append(dd);left[dd]-=3
        left=[max(0,x) for x in left]
        pl=[1]*left[0]+[2]*left[1]+[3]*left[2]
        nps=tot-3*len(gd)
        while len(pl)<nps:pl.append(2)
        pl=pl[:nps];rnd.shuffle(pl);pi=0
        for g,n in SUBQ[sub].items():
            if sub in PSG and g==PSG[sub]:
                G=groups(sub,g);ts=[u for u in dict.fromkeys(kk[0] for kk in G)];ng=n//3
                if len(ts)>=ng:
                    cm=list(itertools.combinations(ts,ng));pr=cm[k%len(cm)]
                else:pr=[ts[(k+j)%len(ts)] for j in range(ng)]
                used=set()
                for u in pr:
                    jj=len(used);wd=gd[jj]+1
                    cc=[kk for kk in G if kk[0]==u and kk not in used];cd=[kk for kk in cc if G[kk][0].get('dl')==wd] or cc
                    c=sorted(cd,key=lambda kk:(gu[kk],rnd.random()))[0];used.add(c);gu[c]+=1
                    ql+=[mk(x) for x in G[c]]
                continue
            for u,m in alloc(sub,g,n,k).items():
                ds=pl[pi:pi+m];pi+=m;ql+=[mk(x) for x in take(pool(sub,g,u),m,seen,ds)]
        out.append({'n':sub,'q':ql})
    return out
src='ಅಭ್ಯಾಸ ಮಂಚ · ಪಠ್ಯಕ್ರಮ ಆಧಾರಿತ ಸ್ವತಃ ರಚಿಸಿದ ಪ್ರಶ್ನೆಗಳು' if KN else 'अभ्यास मंच · अभ्यासक्रमावर आधारित स्वतः तयार केलेले प्रश्न'
def save(pid,fn,t,subs):
    json.dump({'t':t,'src':src,'std':7,'subs':subs},open(R+fn,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
    return {'id':pid,'t':t,'f':fn,'n':sum(len(s['q']) for s in subs),'s':[s['n'] for s in subs]}
for f in set(glob.glob(PD+'qm[0-9][0-9].json')+glob.glob(PD+'qe[0-9][0-9].json')+[PD+'p1_mg7.json']):
    if os.path.exists(f):os.remove(f)
ij=json.load(open(PD+'index.json',encoding='utf-8'));new=[]
T={'qm':('ಅಭ್ಯಾಸ ಪ್ರಶ್ನೆಪತ್ರಿಕೆ %s · ಕನ್ನಡ ಮತ್ತು ಗಣಿತ','सराव प्रश्नपत्रिका %s · मराठी व गणित',(FL,MA),35),'qe':('ಅಭ್ಯಾಸ ಪ್ರಶ್ನೆಪತ್ರಿಕೆ %s · ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಬುದ್ಧಿಮತ್ತೆ','सराव प्रश्नपत्रिका %s · इंग्रजी व बुद्धिमत्ता',(EN,IQ),35)}
model=save('p1_mg',PR+'p1_mg7.json','ಮಾದರಿ ಪ್ರಶ್ನೆಪತ್ರಿಕೆ · ಕನ್ನಡ ಮತ್ತು ಗಣಿತ' if KN else 'नमुना प्रश्नपत्रिका · मराठी व गणित',build((FL,MA),0))
for p,(tk,tm,sp,N) in T.items():
    for i in range(1,N+1):new.append(save('%s%02d'%(p,i),PR+'%s%02d.json'%(p,i),(tk if KN else tm)%kd(i),build(sp,i)))
ij['SCH7']=[model]+new
json.dump(ij,open(PD+'index.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
bad=0
for e in ij['SCH7']:
    d=json.load(open(R+e['f'],encoding='utf-8'))
    for sb in d['subs']:
        assert len(sb['q'])==(25 if sb['n'] in(FL,EN) else 50),(e['id'],sb['n'],len(sb['q']))
        U={g[0]:len(g[2]) for g in sy[sb['n']]};kk=collections.Counter(q['g'] for q in sb['q'])
        for g,u in set((q['g'],q['u']) for q in sb['q']):
            n=sum(1 for q in sb['q'] if q['g']==g and q['u']==u)
            if g==PSG.get(sb['n']):lim=3
            else:lim=-(-kk[g]//max(1,U[g]))
            if n>lim:bad+=1
dc=collections.Counter()
for e in ij['SCH7']:
    d=json.load(open(R+e['f'],encoding='utf-8'))
    for sb in d['subs']:
        for q in sb['q']:dc[(sb['n'][:6],q['d'])]+=1
print(MED,len(ij['SCH7']),'overuse',bad,sorted(dc.items()))
