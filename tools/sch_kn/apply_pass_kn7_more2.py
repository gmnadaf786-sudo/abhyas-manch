import json,glob,random,sys
sys.path.insert(0,'tools/sch_kn')
from new_pass_kn7_more2_draft import PROSE2,POEM2
rnd=random.Random(2112)
KU={'poem':'ಕವಿತೆ','prose':'ಗದ್ಯಭಾಗ'}
d=json.load(open('data/sch_kn.json',encoding='utf-8'));L=d['SCH7']['प्रथम भाषा (मराठी)']
if any(x['i'].startswith('KN7-NP0') and int(x['i'][6:])>18 for x in L):raise SystemExit('already applied')
tag={'poem':'NP','prose':'NG'}
for kind,SRC in(('poem',POEM2),('prose',PROSE2)):
    u=KU[kind];c=next(x['c'] for x in L if x['u']==u);n=max(int(x['i'][6:]) for x in L if x['i'].startswith('KN7-'+tag[kind]));add=[]
    for ps,Q in SRC:
        assert len(Q)==3
        for dl,q,o in Q:
            assert len(set(o))==4,(q,o)
            s=list(o);rnd.shuffle(s);n+=1;add.append({'c':c,'u':u,'q':q,'o':s,'a':s.index(o[0]),'ps':ps,'i':'KN7-%s%03d'%(tag[kind],n),'dl':dl})
    pos=max(i for i,x in enumerate(L) if x['u']==u)+1;L[pos:pos]=add
G={}
for kind,u in KU.items():
    gs=[];cur=None
    for x in L:
        if x['u']==u:
            if cur and cur[0]['ps']==x['ps']:cur.append(x)
            else:cur=[x];gs.append(cur)
    G[kind]=gs;print(kind,len(gs),[len(g) for g in gs])
json.dump(d,open('data/sch_kn.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
kind_of={v:k for k,v in KU.items()};ctr={k:0 for k in KU};tot=0
for f in sorted(glob.glob('data/papers_kn/*.json')):
    if f.endswith('index.json'):continue
    p=json.load(open(f,encoding='utf-8'))
    if str(p.get('std'))!='7':continue
    ch=False
    for sb in p['subs']:
        qs=sb['q'];i=0;res=[]
        while i<len(qs):
            q=qs[i];k=kind_of.get(q.get('u')) if q.get('ps') else None
            if not k:res.append(q);i+=1;continue
            j=i
            while j<len(qs) and qs[j].get('ps')==q['ps'] and qs[j].get('u')==q['u']:j+=1
            assert j-i==3
            grp=G[k][ctr[k]%len(G[k])];ctr[k]+=1
            for m,old in enumerate(qs[i:j]):
                g=grp[m];new={'q':g['q'],'o':g['o'],'a':g['a'],'g':old['g'],'u':old['u'],'n':old['n'],'d':g['dl'],'ps':g['ps']}
                if 'ins' in old:new['ins']=old['ins']
                res.append(new);tot+=1
            i=j;ch=True
        sb['q']=res
    if ch:json.dump(p,open(f,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('paper qs',tot,ctr)
