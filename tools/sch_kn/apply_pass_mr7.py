import json,glob,random,sys
sys.path.insert(0,'tools/sch_kn')
from new_pass_mr7_draft import POEM,PROSE,CLOZE
rnd=random.Random(207)
KU={'poem':'कविता व त्यावर आधारित प्रश्न','prose':'उतारा व त्यावर आधारित प्रश्न','cloze':'सुसंगत वाक्यांचा परिच्छेद'}
INS_CL='सूचना प्रश्न {a} ते {b} साठी: खालील परिच्छेद वाचून रिकाम्या जागांसाठी योग्य उत्तर पर्यायांतून निवडा.'
def shuf(o):
    a=o[0];n=list(o);rnd.shuffle(n);return n,n.index(a)
NEW={'poem':[],'prose':[],'cloze':[]}
for kind,L in (('poem',POEM),('prose',PROSE)):
    for ps,Q in L:
        NEW[kind].append([dict(zip(('q','o','a','dl','ps'),(q,)+shuf(o)+(dl,ps))) for dl,q,o in Q])
for ps,B,dl in CLOZE:
    g=[]
    for j,o in enumerate(B):
        n,a=shuf(o);g.append({'q':'रिकाम्या जागी (%s) साठी योग्य उत्तर कोणते?'%'१२३'[j],'o':n,'a':a,'dl':dl,'ps':ps})
    NEW['cloze'].append(g)
kind_of={v:k for k,v in KU.items()}
d=json.load(open('data/sch.json',encoding='utf-8'));L=d['SCH7']['प्रथम भाषा (मराठी)']
out=[];done=set();tag={'poem':'NP','prose':'NG','cloze':'SG'};cnt={k:0 for k in NEW}
for x in L:
    k=kind_of.get(x.get('u')) if x.get('ps') else None
    if not k:out.append(x);continue
    if k in done:continue
    done.add(k)
    for g in NEW[k]:
        for q in g:
            cnt[k]+=1;out.append({'i':'MR7-%s%03d'%(tag[k],cnt[k]),'c':'आकलन','u':KU[k],'q':q['q'],'o':q['o'],'a':q['a'],'ps':q['ps'],'dl':q['dl']})
print('bank',len(L),'->',len(out),cnt)
d['SCH7']['प्रथम भाषा (मराठी)']=out
if 'save' in sys.argv:json.dump(d,open('data/sch.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
tot=0;pc=0
for f in sorted(glob.glob('data/papers/qm*.json')):
    if f.endswith('index.json'):continue
    p=json.load(open(f,encoding='utf-8'))
    if str(p.get('std'))!='7':continue
    ch=False;used={k:set() for k in NEW}
    for sb in p['subs']:
        qs=sb['q'];i=0;res=[]
        while i<len(qs):
            q=qs[i];k=kind_of.get(q.get('u')) if q.get('ps') else None
            if not k:res.append(q);i+=1;continue
            j=i
            while j<len(qs) and qs[j].get('ps')==q['ps'] and qs[j].get('u')==q['u']:j+=1
            assert j-i==3,(f,j-i)
            pool=[n for n in range(len(NEW[k])) if n not in used[k]] or list(range(len(NEW[k])))
            pc+=1;n=pool[pc%len(pool)];used[k].add(n);grp=NEW[k][n]
            for m,old in enumerate(qs[i:j]):
                nq=grp[m];new={'q':nq['q'],'o':nq['o'],'a':nq['a'],'g':old['g'],'u':old['u'],'n':old['n'],'d':nq['dl'],'ps':nq['ps']}
                if 'ins' in old:new['ins']=INS_CL if k=='cloze' else old['ins']
                res.append(new);tot+=1
            i=j;ch=True
        sb['q']=res
    if ch and 'save' in sys.argv:json.dump(p,open(f,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('paper qs',tot)
