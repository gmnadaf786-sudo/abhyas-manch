import json,glob,collections,sys
sys.argv=['x']
src=open('tools/sch_kn/pairs_convert.py',encoding='utf-8').read().split("cnt=collections.Counter()")[0]
ns={};exec(src,ns);parse=ns['parse'];kind=ns['kind']
D=json.load(open('tools/sch_kn/syn7_new_draft.json',encoding='utf-8'))
def kd(d):return 'ant' if d['k']=='match_ant' else 'syn'
tot=collections.Counter()
for fn,lang,pre,dr in (('data/sch.json','mr','MR7','data/papers'),('data/sch_kn.json','kn','KN7','data/papers_kn')):
    d=json.load(open(fn,encoding='utf-8'));L=d['SCH7']['प्रथम भाषा (मराठी)']
    items=[x for x in D if x['lang']==lang]
    U={k:next(x for x in L if kind(x.get('u'))==k) for k in('syn','ant')}
    for n,x in enumerate(items,1):
        k=kd(x);b=U[k]
        L.append({'i':'%s-SY%03d'%(pre,n),'c':b['c'],'u':b['u'],'q':x['q'],'o':x['o'],'a':x['a'],'dl':3})
    json.dump(d,open(fn,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
    cur=collections.Counter()
    for f in sorted(glob.glob(dr+'/*.json')):
        if 'index' in f:continue
        p=json.load(open(f,encoding='utf-8'))
        if str(p.get('std'))!='7':continue
        used=set();ch=False
        for sb in p['subs']:
            for q in sb['q']:
                k=kind(q.get('u'))
                if not k or not parse(q):continue
                pool=[i for i,x in enumerate(items) if kd(x)==k and i not in used]
                if not pool:continue
                pool.sort(key=lambda i:(cur[i],i));i=pool[0];used.add(i);cur[i]+=1
                x=items[i];q['q']=x['q'];q['o']=x['o'];q['a']=x['a'];q['d']=3;tot[lang]+=1;ch=True
        if ch:json.dump(p,open(f,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print(dict(tot),len(D))
