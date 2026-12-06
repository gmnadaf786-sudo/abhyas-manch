import json,glob,random,sys
sys.path.insert(0,'tools/sch_kn')
from new_pass_kn7_draft import POEM,PROSE,CLOZE
from new_pass_kn7_more_draft import CLOZE2
CLOZE=CLOZE+CLOZE2
rnd=random.Random(131)
KU={'poem':'ಕವಿತೆ','prose':'ಗದ್ಯಭಾಗ','cloze':'ಪರಿಚ್ಛೇದ'}
INS_CL='ಸೂಚನೆ ಪ್ರಶ್ನೆ {a} ರಿಂದ {b} ಕ್ಕೆ: ಕೆಳಗಿನ ಪರಿಚ್ಛೇದವನ್ನು ಓದಿ, ಖಾಲಿ ಜಾಗಗಳಿಗೆ ಸರಿಯಾದ ಉತ್ತರವನ್ನು ಆಯ್ಕೆಗಳಿಂದ ಆರಿಸಿ.'
def shuf(ans_first):
    ans=ans_first[0];n=list(ans_first);rnd.shuffle(n);return n,n.index(ans)
NEW={'poem':[],'prose':[],'cloze':[]}
for kind,L in (('poem',POEM),('prose',PROSE)):
    for ps,Q in L:
        NEW[kind].append([dict(zip(('q','o','a','dl','ps'),(q,)+shuf(o)+(dl,ps))) for dl,q,o in Q])
for ps,B,dl in CLOZE:
    g=[]
    for j,o in enumerate(B):
        n,a=shuf(o);g.append({'q':'ಖಾಲಿ ಜಾಗ (%s) ಕ್ಕೆ ಸರಿಯಾದ ಉತ್ತರ ಯಾವುದು?'%'೧೨೩'[j],'o':n,'a':a,'dl':dl,'ps':ps})
    NEW['cloze'].append(g)
d=json.load(open('data/sch_kn.json',encoding='utf-8'));L=d['SCH7']['प्रथम भाषा (मराठी)']
out=[];done=set();tag={'poem':'NP','prose':'NG','cloze':'SG'};cnt={k:0 for k in NEW}
kind_of={v:k for k,v in KU.items()}
for x in L:
    k=kind_of.get(x['u']) if x.get('ps') else None
    if not k:out.append(x);continue
    if k in done:continue
    done.add(k)
    for g in NEW[k]:
        for q in g:
            cnt[k]+=1;out.append({'c':x['c'],'u':KU[k],'q':q['q'],'o':q['o'],'a':q['a'],'ps':q['ps'],'i':'KN7-%s%03d'%(tag[k],cnt[k]),'dl':q['dl']})
print('bank',len(L),'->',len(out),cnt)
d['SCH7']['प्रथम भाषा (मराठी)']=out
json.dump(d,open('data/sch_kn.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
tot=0;pc=0
for f in sorted(glob.glob('data/papers_kn/*.json')):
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
            n=pool[(pc:=pc+1)%len(pool)];used[k].add(n);grp=NEW[k][n]
            for m,old in enumerate(qs[i:j]):
                nq=grp[m];new={'q':nq['q'],'o':nq['o'],'a':nq['a'],'g':old['g'],'u':old['u'],'n':old['n'],'d':nq['dl'],'ps':nq['ps']}
                if 'ins' in old:new['ins']=INS_CL if k=='cloze' else old['ins']
                res.append(new);tot+=1
            i=j;ch=True
        sb['q']=res
    if ch:json.dump(p,open(f,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('paper qs',tot)
