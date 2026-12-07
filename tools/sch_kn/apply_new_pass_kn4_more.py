import json,glob,random,sys
sys.path.insert(0,'tools/sch_kn')
from new_pass_kn4_more_draft import D
rnd=random.Random(91)
UP='ಗದ್ಯಭಾಗ ಮತ್ತು ಅದರ ಮೇಲೆ ಆಧರಿಸಿದ ಪ್ರಶ್ನೆಗಳು';UV='ಕವಿತೆ ಮತ್ತು ಅದರ ಮೇಲೆ ಆಧರಿಸಿದ ಪ್ರಶ್ನೆಗಳು'
U={'ಗದ್ಯ':UP,'ಕವಿತೆ':UV}
d=json.load(open('data/sch_kn.json',encoding='utf-8'));L=d['SCH4']['प्रथम भाषा (मराठी)']
have={x['ps'] for x in L if x.get('ps') and x['u'] in(UP,UV)}
mx=max(int(x['i'][6:]) for x in L if x['i'].startswith('KN4-NP'))
n=mx;added=0
for kind in('ಗದ್ಯ','ಕವಿತೆ'):
    pos=max(i for i,x in enumerate(L) if x['u']==U[kind])+1;add=[]
    for k,ps,Q in D:
        if k!=kind or ps in have:continue
        assert len(Q)==3
        for dl,q,o in Q:
            assert len(set(o))==4,(q,o)
            ans=o[0];s=list(o);rnd.shuffle(s);n+=1
            add.append({'c':'ಆಕಲನ','u':U[kind],'q':q,'o':s,'a':s.index(ans),'ps':ps,'i':'KN4-NP%03d'%n,'dl':dl});added+=1
    L[pos:pos]=add
json.dump(d,open('data/sch_kn.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('added',added)
# groups per kind, in bank order
G={}
for kind in('ಗದ್ಯ','ಕವಿತೆ'):
    gs=[];cur=None
    for x in L:
        if x['u']==U[kind]:
            if cur and cur[0]['ps']==x['ps']:cur.append(x)
            else:cur=[x];gs.append(cur)
    G[kind]=gs;print(kind,'groups',len(gs))
tot=0;ctr={'ಗದ್ಯ':0,'ಕವಿತೆ':0}
for f in sorted(glob.glob('data/papers_kn/*.json')):
    if f.endswith('index.json'):continue
    p=json.load(open(f,encoding='utf-8'))
    if str(p.get('std'))!='4':continue
    ch=False
    for sb in p['subs']:
        qs=sb['q'];i=0;out=[]
        while i<len(qs):
            q=qs[i]
            if q.get('ps') and q['u'] in(UP,UV):
                j=i
                while j<len(qs) and qs[j].get('ps')==q['ps']:j+=1
                kind='ಗದ್ಯ' if q['u']==UP else 'ಕವಿತೆ'
                grp=G[kind][ctr[kind]%len(G[kind])];ctr[kind]+=1
                assert j-i==len(grp)==3
                for k,old in enumerate(qs[i:j]):
                    g=grp[k];new={'q':g['q'],'o':g['o'],'a':g['a'],'g':old['g'],'u':old['u'],'ps':g['ps'],'n':old['n']}
                    if 'ins' in old:new['ins']=old['ins']
                    for kk in old:
                        if kk not in new and kk!='d':new[kk]=old[kk]
                    out.append(new);tot+=1
                i=j;ch=True
            else:out.append(q);i+=1
        sb['q']=out
    if ch:json.dump(p,open(f,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('paper qs',tot,ctr)
