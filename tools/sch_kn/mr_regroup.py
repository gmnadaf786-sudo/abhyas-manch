# -*- coding: utf-8 -*-
import sys,json,re,collections,random,itertools,glob
sys.path.insert(0,'tools/sch_kn')
from mr_groups import split
FL='प्रथम भाषा (मराठी)'
D=json.load(open('data/sch.json',encoding='utf-8'))
b=D['SCH4'][FL]
# old unit map from prebuilt papers
umap={}
idx=json.load(open('data/papers/index.json',encoding='utf-8'))['SCH4']
for e in idx:
    p=json.load(open(e['f'],encoding='utf-8'))
    for sb in p['subs']:
        if sb['n']==FL:
            for q in sb['q']:
                if q['g']=='आकलन':
                    ps,_=split(q['q'])
                    if ps:umap[ps.strip('“” ')[:40]]=q.get('u')
G=collections.OrderedDict();rest=[]
for q in b:
    if q['c']!='आकलन':rest.append(q);continue
    p,qq=split(q['q'])
    if p:G.setdefault(p.strip('“” '),[]).append((q,qq))
def unit(ps):
    u=umap.get(ps[:40])
    if u:return u
    if ps.startswith('जाहिरात'):return 'जाहिरातीवर आधारित प्रश्न'
    return 'उतारा व त्यावर आधारित प्रश्न'
new=[];n=0
for ps,v in G.items():
    if len(v)<3:continue
    u=unit(ps)
    for q,qq in v:
        n+=1;new.append({'i':'MG%04d'%n,'c':'आकलन','u':u,'ps':ps,'q':qq,'o':q['o'],'a':q['a']})
# susangata
L='अबकडइ'
for q in b:
    if q['c']=='आकलन' and split(q['q'])[0] is None and q['i'].startswith('N4M'):
        s=dict(re.findall(r'\(([अ-ह])\)\s*(.+)',q['q']))
        if len(s)<3:continue
        order=[x.strip() for x in re.split(r'[–-]',q['o'][q['a']])]
        sents=[s[k] for k in order]
        keys=list(s);
        ps='\n'.join('(%s) %s'%(k,s[k]) for k in keys)
        n+=1;u='सुसंगत परिच्छेद'
        new.append({'i':'MG%04d'%n,'c':'आकलन','u':u,'ps':ps,'q':'वाक्ये योग्य क्रमाने लावल्यावर योग्य क्रम कोणता?','o':q['o'],'a':q['a']})
        first,last=sents[0],sents[-1]
        n+=1;new.append({'i':'MG%04d'%n,'c':'आकलन','u':u,'ps':ps,'q':'योग्य क्रमाने लावल्यावर पहिले वाक्य कोणते?','o':sents[:]+['वरीलपैकी एकही नाही'],'a':0})
        n+=1;new.append({'i':'MG%04d'%n,'c':'आकलन','u':u,'ps':ps,'q':'योग्य क्रमाने लावल्यावर शेवटचे वाक्य कोणते?','o':sents[::-1]+['वरीलपैकी एकही नाही'],'a':0})

import random as R
R.seed(7)
for x in new:
    if x['q'].startswith(('योग्य क्रमाने लावल्यावर पहिले','योग्य क्रमाने लावल्यावर शेवटचे')):
        r=x['o'][0];o=x['o'][:];R.shuffle(o);x['a']=o.index(r)
        # keep 'एकही नाही' last
        o=[y for y in o if y!='वरीलपैकी एकही नाही']+['वरीलपैकी एकही नाही'];x['o']=o;x['a']=o.index(r)
print('groups',len(set(x['ps'] for x in new)),'q',len(new))

D['SCH4'][FL]=rest+new
json.dump(D,open('data/sch.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
# papers
by=collections.defaultdict(list)
for q in new:by[q['ps']].append(q)
types=['उतारा व त्यावर आधारित प्रश्न','कविता व त्यावर आधारित प्रश्न','संवादावर आधारित प्रश्न','जाहिरातीवर आधारित प्रश्न','सुसंगत परिच्छेद']
print(collections.Counter(v[0]['u'] for v in by.values()))
use=collections.Counter();rnd=random.Random(11)
tl=sorted(set(v[0]['u'] for v in by.values()))
combos=list(itertools.combinations(tl,2))
for k,e in enumerate(idx):
    if e['id']=='p1_mg':continue
    p=json.load(open(e['f'],encoding='utf-8'))
    sb=[x for x in p['subs'] if x['n']==FL]
    if not sb:continue
    sb=sb[0]
    pair=combos[k%len(combos)];ak=[]
    for t in pair:
        c=[(ps,v) for ps,v in by.items() if v[0]['u']==t]
        c.sort(key=lambda x:(use[x[0]],rnd.random()));ps,v=c[0];use[ps]+=1
        ak+=v[:3] if len(v)==3 else [v[i] for i in sorted(rnd.sample(range(len(v)),3))]
    out=[];i=0
    for q in sb['q']:
        if q['g']=='आकलन':
            x=ak[i];i+=1
            out.append({'q':x['q'],'o':x['o'],'a':x['a'],'g':'आकलन','u':x['u'],'ps':x['ps'],'n':q['n']})
        else:out.append(q)
    assert i==6
    sb['q']=out
    json.dump(p,open(e['f'],'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('papers done',max(use.values()))
