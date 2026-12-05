# -*- coding: utf-8 -*-
import json,sys,os
sys.path.insert(0,os.path.dirname(__file__))
import importlib,glob
R=os.path.join(os.path.dirname(__file__),'..','..')
N={};QX={};DROP={}
for f in sorted(glob.glob(os.path.join(os.path.dirname(__file__),'learn_kn_notes*.py'))):
    m=importlib.import_module(os.path.basename(f)[:-3]);N.update(m.N);QX.update(getattr(m,'Q',{}));DROP.update(getattr(m,'DROP',{}))
syl=json.load(open(R+'/data/sch_syl_kn.json',encoding='utf-8'))
bank=json.load(open(R+'/data/sch_kn.json',encoding='utf-8'))
SUB='प्रथम भाषा (मराठी)'
out={};miss=[]
for sc in ('SCH4','SCH7'):
    for cat,w,units in syl[sc][SUB]:
        for u in units:
            if u not in N: continue
            q=[{'i':x.get('i',''),'c':x['c'],'q':x['q'],'o':x['o'],'a':x['a'],**({'e':x['e']} if x.get('e') else {})}
               for x in bank[sc][SUB] if x.get('u')==u and not x.get('ps') and not x.get('f') and len(x['o'])>=2 and not any(k in x['q'] for k in DROP.get(u,[]))]
            ids={x['i'] for x in q}
            q=q+[{'i':x['i'],'c':cat,'q':x['q'],'o':x['o'],'a':x['a']} for x in QX.get(u,[]) if x['i'] not in ids]
            if len(q)<4: miss.append((sc,u,len(q)))
            out.setdefault(sc,{}).setdefault(SUB,{}).setdefault(cat,{})[u]={'learn':[{'h':h,'t':t} for h,t in N[u]],'q':q}
json.dump(out,open(R+'/data/sch_learn_kn.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print({sc:sum(len(v) for v in out[sc][SUB].values()) for sc in out},'low-q:',miss)
