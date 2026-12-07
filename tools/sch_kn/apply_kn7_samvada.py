import json,glob,random,sys
sys.path.insert(0,'tools/sch_kn')
from new_pass_kn7_samvada_draft import S
rnd=random.Random(77);U='ಸಂವಾದ'
d=json.load(open('data/sch_kn.json',encoding='utf-8'));L=d['SCH7']['प्रथम भाषा (मराठी)']
if any(x['i'].startswith('KN7-SV') for x in L):raise SystemExit('already applied')
c=next(x['c'] for x in L if x['u']==U);add=[];n=0
for dl,ps,Q in S:
    assert len(Q)==3
    for q,o in Q:
        assert len(set(o))==4
        s=list(o);rnd.shuffle(s);n+=1;add.append({'c':c,'u':U,'q':q,'o':s,'a':s.index(o[0]),'ps':ps,'i':'KN7-SV%03d'%n,'dl':dl})
pos=max(i for i,x in enumerate(L) if x['u']==U)+1;L[pos:pos]=add
G={1:[],2:[],3:[]};cur=None
for x in L:
    if x['u']==U:
        if cur and cur[0]['ps']==x['ps']:cur.append(x)
        else:cur=[x];G[x['dl']].append(cur)
print({k:len(v) for k,v in G.items()},[len(g) for v in G.values() for g in v])
assert all(len(g)==3 and len({y['dl'] for y in g})==1 for v in G.values() for g in v)
json.dump(d,open('data/sch_kn.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
ctr={1:0,2:0,3:0};tot=0
for f in sorted(glob.glob('data/papers_kn/*.json')):
    if f.endswith('index.json'):continue
    p=json.load(open(f,encoding='utf-8'))
    if str(p.get('std'))!='7':continue
    ch=False
    for sb in p['subs']:
        qs=sb['q'];i=0;res=[]
        while i<len(qs):
            q=qs[i]
            if q.get('u')!=U:res.append(q);i+=1;continue
            j=i
            while j<len(qs) and qs[j].get('u')==U:j+=1
            assert j-i==3;k=q['d'];pool=G[k];grp=pool[ctr[k]%len(pool)];ctr[k]+=1
            for m,old in enumerate(qs[i:j]):
                g=grp[m];new={'q':g['q'],'o':g['o'],'a':g['a'],'g':old['g'],'u':U,'n':old['n'],'d':k,'ps':g['ps']}
                if 'ins' in old:new['ins']=old['ins']
                res.append(new);tot+=1
            i=j;ch=True
        sb['q']=res
    if ch:json.dump(p,open(f,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('paper qs',tot,ctr)
