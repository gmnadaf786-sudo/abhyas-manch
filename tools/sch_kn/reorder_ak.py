# पेपरमध्ये प्रथम भाषेचा आकलन: पहिला गट (३ प्रश्न) प्रश्न १-३ ला; दुसरा गट कुठेही (पेपरनुसार वेगळ्या जागी); प्रत्येक गटाच्या पहिल्या प्रश्नावर 'ins' (सूचना; {a},{b} = प्रश्न क्रमांक)
# वापर: python3 reorder_ak.py   (build_p4/build_p7 नंतर चालवा)
import json,glob,re,os
R='/home/claude/abhyas-manch/'
MR={'उतारा':'उतारा','कविता':'कविता','संवाद':'संवाद','जाहिरात':'जाहिरात','परिच्छेद':'परिच्छेद'}
KNW={'उतारा':'ಗದ್ಯಭಾಗವನ್ನು','कविता':'ಕವಿತೆಯನ್ನು','संवाद':'ಸಂವಾದವನ್ನು','जाहिरात':'ಜಾಹೀರಾತನ್ನು','परिच्छेद':'ಪರಿಚ್ಛೇದವನ್ನು'}
def kind(u):
    for a,b in (('उतारा','ಗದ್ಯ'),('कविता','ಕವಿತೆ'),('संवाद','ಸಂವಾದ'),('जाहिरात','ಜಾಹೀರಾತು'),('परिच्छेद','ಪರಿಚ್ಛೇದ')):
        if a in u or b in u:return a
    return 'उतारा'
def ins(u,kn):
    k=kind(u)
    if kn:return 'ಸೂಚನೆ ಪ್ರಶ್ನೆ {a} ರಿಂದ {b} ಕ್ಕೆ: ಕೆಳಗಿನ '+KNW[k]+' ಓದಿ, ಅದರ ಕೆಳಗೆ ಕೊಟ್ಟಿರುವ ಪ್ರಶ್ನೆಗಳಿಗೆ ಸರಿಯಾದ ಉತ್ತರವನ್ನು ಆಯ್ಕೆಗಳಿಂದ ಆರಿಸಿ.'
    w={'उतारा':'उतारा','कविता':'कविता','संवाद':'संवाद','जाहिरात':'जाहिरात','परिच्छेद':'परिच्छेद'}[k]
    if k=='उतारा':w='परिच्छेद'
    return 'सूचना प्रश्न {a} ते {b} साठी: खालील '+w+' वाचून त्या खाली दिलेल्या प्रश्नांची योग्य उत्तरे पर्यायांतून निवडा.'
cnt=0
for kn,pd in ((0,R+'data/papers/'),(1,R+'data/papers_kn/')):
    ix=json.load(open(pd+'index.json',encoding='utf-8'))
    for cl in ('SCH4','SCH7'):
        for e in ix[cl]:
            if e['id']=='p1_mg' and cl=='SCH4':continue
            if not re.match(r'^(pm\d+|qm\d+|p1_mg)$',e['id']):continue
            d=json.load(open(R+e['f'],encoding='utf-8'));sb=d['subs'][0]
            if not any(q.get('ps') for q in sb['q']):continue
            k=int(re.sub(r'\D','',e['id']) or 0)
            L=sb['q'];groups=[];rest=[];cur=None
            for q in L:
                if q.get('ps'):
                    if cur is None or cur[0]['ps']!=q['ps'] or len(cur)==3:cur=[q];groups.append(cur)
                    else:cur.append(q)
                else:rest.append(q)
            assert len(groups)==2 and all(len(g)==3 for g in groups),(e['id'],[len(g) for g in groups])
            if k%2:groups=groups[::-1]
            pos=3+(k*7)%(len(rest)-3)        # दुसरा गट 'rest' मधील या जागेवर (पहिला गट प्रश्न १-३ ला)
            out=list(groups[0])+rest[:pos-3]+list(groups[1])+rest[pos-3:]
            for g in groups:
                for q in g:q.pop('ins',None)
                g[0]['ins']=ins(g[0]['u'],kn)
            for j,q in enumerate(out,1):q['n']=j
            sb['q']=out;
            json.dump(d,open(R+e['f'],'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'));cnt+=1
print('papers reordered',cnt)
