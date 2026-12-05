# ७ वी प्रश्नबँक (मराठी + कन्नड): प्रत्येक प्रश्नाला 'd' = 1 सोपे / 2 मध्यम / 3 कठीण (प्रत्येक उपघटकात ३०:४०:३०).
# अंदाज = प्रश्नाची जटिलता (अंकसंख्या/मोठ्या संख्या/लांबी/पर्यायांची लांबी) – शिक्षकांनी पडताळणी करावी.
import json,re,math,hashlib,collections,sys
R='/home/claude/abhyas-manch/'
def feat(q,sub):
    t=q['q'];o=q['o'];nums=re.findall(r'\d+(?:[.,/]\d+)?',t);ln=len(t)
    mx=max([len(re.sub(r'\D','',x)) for x in nums] or [0])
    ol=sum(len(str(x)) for x in o)/4
    if sub=='गणित':
        on=[len(re.sub(r'\D','',str(x))) for x in o]
        return len(nums)*1.0+2*mx+1.5*len(re.findall(r'[./]\d',t))+ln/40+max(on)*0.5
    if sub=='बुद्धिमत्ता चाचणी':return ln/25+len(nums)*0.4+mx*0.3+ol/12
    return ln/30+ol/10+len(t.split())/15
def h(s):return int(hashlib.md5(s.encode()).hexdigest()[:6],16)/0xffffff
def run(fn):
    d=json.load(open(R+fn,encoding='utf-8'));S=d['SCH7']
    for sub,L in S.items():
        keys=collections.defaultdict(list)
        for i,q in enumerate(L):keys[(q['c'],q.get('u',''))].append(i)
        for (c,u),ix in keys.items():
            units=[]  # (score, [idx])
            seen={}
            for i in ix:
                q=L[i]
                if q.get('ps'):seen.setdefault(q['ps'],[]).append(i)
                else:units.append([feat(q,sub)+h(q['q'])*1e-3,[i]])
            for ps,g in seen.items():
                units.append([len(ps)/40+sum(feat(L[i],sub) for i in g)/len(g)+h(ps)*1e-3,g])
            units.sort(key=lambda x:x[0]);n=len(units)
            for r,(s,g) in enumerate(units):
                p=(r+0.5)/n;dd=1 if p<0.3 else 2 if p<0.7 else 3
                for i in g:L[i]['d']=dd
    json.dump(d,open(R+fn,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
    for sub,L in S.items():print(fn[-12:],sub[:8],dict(collections.Counter(q['d'] for q in L)))
run('data/sch.json') if False else None
if __name__=='__main__':
    # sch.json मध्ये SCH4 आधीच्या रचनेसह आहे; फक्त SCH7 बदलतो
    for fn in ('data/sch.json','data/sch_kn.json'):
        d=json.load(open(R+fn,encoding='utf-8'));s7=d['SCH7']
        import types
        tmp=R+'/tmp_%s'%fn.split('/')[-1]
        json.dump({'SCH7':s7},open(tmp,'w',encoding='utf-8'),ensure_ascii=False)
        run('tmp_'+fn.split('/')[-1]);t=json.load(open(tmp,encoding='utf-8'))['SCH7']
        d['SCH7']=t;json.dump(d,open(R+fn,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
        import os;os.remove(tmp)
