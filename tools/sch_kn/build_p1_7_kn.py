# ७ वी कन्नड माध्यम – पेपर १ (कन्नड २५ + गणित ५०): घटक-टक्केवारी + उपघटक-संतुलन (एका पेपरमध्ये एकच उपघटक पुन्हा पुन्हा नाही)
import json,random,collections,itertools,os,glob
R='/home/claude/abhyas-manch/'
kb=json.load(open(R+'data/sch_kn.json',encoding='utf-8'))['SCH7']
sy=json.load(open(R+'data/sch_syl_kn.json',encoding='utf-8'))['SCH7']
FL='प्रथम भाषा (मराठी)';MA='गणित'
kd=lambda s:str(s).translate(str.maketrans('0123456789','೦೧೨೩೪೫೬೭೮೯'))
def quota(sub,total):
    w=[(g[0],g[1]) for g in sy[sub]];s=sum(x for _,x in w);q={g:x*total//s for g,x in w}
    for g,_ in sorted(w,key=lambda t:-(t[1]*total%s)):
        if sum(q.values())>=total:break
        q[g]+=1
    return q
QF=quota(FL,25);QM=quota(MA,50)
rnd=random.Random(2026);use=collections.Counter()
key=lambda q:q['q']+'|'+(q.get('ps') or '')
def pool(sub,g,u,ps=False):return [q for q in kb[sub] if q['c']==g and q['u']==u and bool(q.get('ps'))==ps]
def alloc(sub,g,n,k):
    U=[u for u in sy[sub][[x[0] for x in sy[sub]].index(g)][2] if pool(sub,g,u)]
    b,r=divmod(n,len(U));a={u:b for u in U}
    for j in range(r):a[U[(k*r+j)%len(U)]]+=1
    return a
def take(P,n,seen):
    out=[]
    for _ in range(n):
        c=[x for x in P if x['q'] not in seen] or P
        c=sorted(c,key=lambda x:(use[key(x)],rnd.random()));x=c[0];use[key(x)]+=1;seen.add(x['q']);out.append(x)
    return out
GA=sy[FL][0][0];AU=[u for u in sy[FL][0][2]]
G3={}
for q in kb[FL]:
    if q['c']==GA and q.get('ps'):G3.setdefault((q['u'],q['ps']),[]).append(q)
G3={k:v for k,v in G3.items() if len(v)==3};gu=collections.Counter()
def build(k,model=False):
    nn=[0];subs=[]
    def mk(x):
        nn[0]+=1;d={'q':x['q'],'o':x['o'],'a':x['a'],'g':x['c'],'u':x['u'],'n':nn[0]}
        if x.get('ps'):d['ps']=x['ps']
        return d
    ql=[];seen=set()
    combos=list(itertools.combinations([u for u in AU if any(kk[0]==u for kk in G3)],2));pr=combos[k%len(combos)]
    for u in pr:
        c=sorted([kk for kk in G3 if kk[0]==u],key=lambda kk:(gu[kk],rnd.random()))[0];gu[c]+=1
        ql+= [mk(x) for x in G3[c]]
    for g,n in QF.items():
        if g==GA:continue
        a=alloc(FL,g,n,k)
        for u,m in a.items():ql+=[mk(x) for x in take(pool(FL,g,u),m,seen)]
    subs.append({'n':FL,'q':ql});ql=[];seen=set()
    for g,n in QM.items():
        a=alloc(MA,g,n,k)
        for u,m in a.items():ql+=[mk(x) for x in take(pool(MA,g,u),m,seen)]
    subs.append({'n':MA,'q':ql});return subs
for f in glob.glob(R+'data/papers_kn/qm*.json')+glob.glob(R+'data/papers_kn/pm017*.json'):os.remove(f)
ij=json.load(open(R+'data/papers_kn/index.json',encoding='utf-8'));old=ij['SCH7']
qe=[e for e in old if e['id'].startswith('qe')];new=[]
src='ಅಭ್ಯಾಸ ಮಂಚ · ಪಠ್ಯಕ್ರಮ ಆಧಾರಿತ ಸ್ವತಃ ರಚಿಸಿದ ಪ್ರಶ್ನೆಗಳು'
def save(pid,t,subs):
    fn='data/papers_kn/%s.json'%pid if pid!='p1_mg' else 'data/papers_kn/p1_mg7.json'
    json.dump({'t':t,'src':src,'std':7,'subs':subs},open(R+fn,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
    return {'id':pid,'t':t,'f':fn,'n':sum(len(s['q']) for s in subs),'s':[FL,MA]}
mod=save('p1_mg','ಮಾದರಿ ಪ್ರಶ್ನೆಪತ್ರಿಕೆ · ಕನ್ನಡ ಮತ್ತು ಗಣಿತ',build(0))
for i in range(1,36):new.append(save('qm%02d'%i,'ಅಭ್ಯಾಸ ಪ್ರಶ್ನೆಪತ್ರಿಕೆ %s · ಕನ್ನಡ ಮತ್ತು ಗಣಿತ'%kd(i),build(i)))
ij['SCH7']=[mod]+new+qe
json.dump(ij,open(R+'data/papers_kn/index.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
# तपासणी
bad=0
for e in [mod]+new:
    d=json.load(open(R+e['f'],encoding='utf-8'))
    for sb in d['subs']:
        c=collections.Counter(q['u'] for q in sb['q']);kk=collections.Counter(q['g'] for q in sb['q'])
        U={g[0]:len(g[2]) for g in sy[sb['n']]}
        for (g,u) in set((q['g'],q['u']) for q in sb['q']):
            n=sum(1 for q in sb['q'] if q['u']==u and q['g']==g);lim=-(-kk[g]//max(1,U[g])) if g!=GA else 3
            if n>lim:bad+=1
print('papers',len(new)+1,'qe kept',len(qe),'unit overuse',bad)
