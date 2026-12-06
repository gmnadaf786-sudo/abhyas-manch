import json,glob,random,sys
sys.path.insert(0,'tools/sch_kn')
from new_pass_kn4_draft import D
rnd=random.Random(77)
UP='ಗದ್ಯಭಾಗ ಮತ್ತು ಅದರ ಮೇಲೆ ಆಧರಿಸಿದ ಪ್ರಶ್ನೆಗಳು';UV='ಕವಿತೆ ಮತ್ತು ಅದರ ಮೇಲೆ ಆಧರಿಸಿದ ಪ್ರಶ್ನೆಗಳು'
def mk(kind):
    out=[]
    for k,ps,Q in D:
        if k!=kind:continue
        grp=[]
        for dl,q,o in Q:
            ans=o[0];n=list(o);rnd.shuffle(n)
            grp.append({'q':q,'o':n,'a':n.index(ans),'ps':ps,'dl':dl})
        out.append(grp)
    return out
NEW={'ಕವಿತೆ':mk('ಕವಿತೆ'),'ಗದ್ಯ':mk('ಗದ್ಯ')}
# bank
d=json.load(open('data/sch_kn.json',encoding='utf-8'));L=d['SCH4']['प्रथम भाषा (मराठी)']
isold=lambda x:x.get('ps') and x['u'].startswith((UV[:5],UP[:5]))
pos=[i for i,x in enumerate(L) if isold(x)];print('old',len(pos))
first=pos[0];L2=[x for x in L if not isold(x)];n=0
add=[]
for kind,u in (('ಗದ್ಯ',UP),('ಕವಿತೆ',UV)):
    for grp in NEW[kind]:
        for q in grp:
            n+=1;add.append({'c':'ಆಕಲನ','u':u,'q':q['q'],'o':q['o'],'a':q['a'],'ps':q['ps'],'i':'KN4-NP%03d'%n,'dl':q['dl']})
L2[first:first]=add;d['SCH4']['प्रथम भाषा (मराठी)']=L2
json.dump(d,open('data/sch_kn.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('bank',len(L),'->',len(L2))
# papers
tot=0
for f in sorted(glob.glob('data/papers_kn/*.json')):
    if f.endswith('index.json'):continue
    p=json.load(open(f,encoding='utf-8'))
    if str(p.get('std'))!='4':continue
    ch=False;used={'ಕವಿತೆ':0,'ಗದ್ಯ':0}
    for sb in p['subs']:
        qs=sb['q'];i=0;out=[]
        while i<len(qs):
            q=qs[i]
            if q.get('ps') and q['u'].startswith((UV[:5],UP[:5])):
                j=i
                while j<len(qs) and qs[j].get('ps')==q['ps']:j+=1
                kind='ಕವಿತೆ' if q['u'].startswith(UV[:5]) else 'ಗದ್ಯ'
                pool=NEW[kind];grp=pool[(hash_i:=sum(map(ord,f))+used[kind])%len(pool)];used[kind]+=1
                for k,old in enumerate(qs[i:j]):
                    nq=dict(grp[k]);new={'q':nq['q'],'o':nq['o'],'a':nq['a'],'g':old['g'],'u':old['u'],'ps':nq['ps'],'n':old['n']}
                    if 'ins' in old:new['ins']=old['ins']
                    for kk in old:
                        if kk not in new and kk not in('d',):new[kk]=old[kk]
                    out.append(new);tot+=1
                i=j;ch=True
            else:out.append(q);i+=1
        sb['q']=out
    if ch:json.dump(p,open(f,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('paper qs',tot)
