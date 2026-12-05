# प्रथम भाषा आकलन: एक उतारा/कविता/संवाद/जाहिरात = ठीक ३ प्रश्न. ३ पेक्षा जास्त असतील तर 'शीर्षक' प्रश्न आधी, मग शेवटचे काढतो.
import json,collections
R='/home/claude/abhyas-manch/'
TITLE=('ಶೀರ್ಷಿಕೆ','शीर्षक','Title')
for fn in ('data/sch.json','data/sch_kn.json'):
    d=json.load(open(R+fn,encoding='utf-8'));rm=0
    for cl in ('SCH4','SCH7'):
        L=d[cl]['प्रथम भाषा (मराठी)'];g=collections.defaultdict(list)
        for i,q in enumerate(L):
            if q.get('ps'):g[(q['u'],q['ps'])].append(i)
        drop=set()
        for k,ix in g.items():
            if len(ix)<=3:continue
            ex=len(ix)-3
            ts=[i for i in ix if any(t in L[i]['q'] for t in TITLE)]
            for i in (ts+[i for i in reversed(ix) if i not in ts])[:ex]:drop.add(i)
        d[cl]['प्रथम भाषा (मराठी)']=[q for i,q in enumerate(L) if i not in drop];rm+=len(drop)
    json.dump(d,open(R+fn,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'));print(fn,'removed',rm)
