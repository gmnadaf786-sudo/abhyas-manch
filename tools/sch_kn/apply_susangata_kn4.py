import json,glob,random,sys
sys.path.insert(0,'tools/sch_kn')
from new_susangata_kn4_draft import D
from new_susangata_kn4_more_draft import D2
rnd=random.Random(91)
U='ಸುಸಂಗತ ವಾಕ್ಯಗಳ ಪರಿಚ್ಛೇದ'
DL=[1,3,2,2,1,2,3,2]+[x[2] for x in D2]
D=list(D)+[(x[0],x[1]) for x in D2]
INS='ಸೂಚನೆ ಪ್ರಶ್ನೆ {a} ರಿಂದ {b} ಕ್ಕೆ: ಕೆಳಗಿನ ಪರಿಚ್ಛೇದವನ್ನು ಓದಿ, ಖಾಲಿ ಜಾಗಗಳಿಗೆ ಸರಿಯಾದ ಉತ್ತರವನ್ನು ಆಯ್ಕೆಗಳಿಂದ ಆರಿಸಿ.'
NEW=[]
for k,(ps,B) in enumerate(D):
    g=[]
    for j,o in enumerate(B):
        ans=o[0];n=list(o);rnd.shuffle(n)
        g.append({'q':'ಖಾಲಿ ಜಾಗ (%s) ಕ್ಕೆ ಸರಿಯಾದ ಉತ್ತರ ಯಾವುದು?'%'೧೨೩'[j],'o':n,'a':n.index(ans),'ps':ps,'dl':DL[k]})
    NEW.append(g)
d=json.load(open('data/sch_kn.json',encoding='utf-8'));L=d['SCH4']['प्रथम भाषा (मराठी)']
old=[x for x in L if x.get('u')==U];print('old',len(old),old[0].get('c'))
c=old[0].get('c','ಆಕಲನ');pos=next(i for i,x in enumerate(L) if x.get('u')==U)
L2=[x for x in L if x.get('u')!=U];add=[];n=0
for g in NEW:
    for q in g:
        n+=1;add.append({'c':c,'u':U,'q':q['q'],'o':q['o'],'a':q['a'],'ps':q['ps'],'i':'KN4-SG%03d'%n,'dl':q['dl']})
L2[pos:pos]=add;d['SCH4']['प्रथम भाषा (मराठी)']=L2
json.dump(d,open('data/sch_kn.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'));print('bank',len(L),'->',len(L2))
tot=0;cnt={1:0,2:0,3:0}
for f in sorted(glob.glob('data/papers_kn/*.json')):
    if f.endswith('index.json'):continue
    p=json.load(open(f,encoding='utf-8'))
    if str(p.get('std'))!='4':continue
    ch=False
    for sb in p['subs']:
        qs=sb['q'];i=0;out=[]
        while i<len(qs):
            q=qs[i]
            if q.get('u')==U and q.get('ps'):
                j=i
                while j<len(qs) and qs[j].get('ps')==q['ps']:j+=1
                dd=q.get('d',2);pool=[g for g in NEW if g[0]['dl']==dd] or NEW
                grp=pool[(sum(map(ord,f))+cnt.setdefault(dd,0))%len(pool)];cnt[dd]+=1
                for k,old in enumerate(qs[i:j]):
                    nq=grp[k];new={'q':nq['q'],'o':nq['o'],'a':nq['a'],'g':old['g'],'u':U,'ps':nq['ps'],'n':old['n'],'d':nq['dl']}
                    if k==0:new['ins']=INS
                    out.append(new);tot+=1
                i=j;ch=True
            else:out.append(q);i+=1
        sb['q']=out
    if ch:json.dump(p,open(f,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('paper qs',tot)
