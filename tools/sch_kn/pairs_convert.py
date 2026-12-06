import json,re,glob,random,zlib,sys,collections
SAVE='save' in sys.argv
Q=re.compile(r"[‘'’]([^‘’']+)[’']")
def kind(u):
    if re.search('समानार्थी|ಸಮಾನಾರ್ಥ',u or ''):return 'syn'
    if re.search('विरुद्धार्थी|ವಿರುದ್ಧಾರ್ಥ',u or ''):return 'ant'
TX={'mr':{'syn':('समानार्थी','='),'ant':('विरुद्धार्थी','×'),
  'ok':'खालीलपैकी %s शब्दांची योग्य जोडी कोणती?','bad':'खालीलपैकी %s शब्दांची चुकीची जोडी कोणती?','odd':'खालीलपैकी वेगळा शब्द कोणता? (बाकीचे तीन शब्द समानार्थी आहेत)'},
 'kn':{'syn':('ಸಮಾನಾರ್ಥಕ','='),'ant':('ವಿರುದ್ಧಾರ್ಥಕ','×'),
  'ok':'ಕೆಳಗಿನವುಗಳಲ್ಲಿ %s ಪದಗಳ ಸರಿಯಾದ ಜೋಡಿ ಯಾವುದು?','bad':'ಕೆಳಗಿನವುಗಳಲ್ಲಿ %s ಪದಗಳ ತಪ್ಪಾದ ಜೋಡಿ ಯಾವುದು?','odd':'ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಬೇರೆ ಪದ ಯಾವುದು? (ಉಳಿದ ಮೂರು ಪದಗಳು ಸಮಾನಾರ್ಥಕ)'}}
def parse(x):
    f=Q.findall(x['q'])
    if len(f)!=1 or any(c in x['q'] for c in '×=–'):return None
    if not re.search('समानार्थी|विरुद्धार्थी|ಸಮಾನಾರ್ಥ|ವಿರುದ್ಧಾರ್ಥ',x['q']) or re.search('नाही|नसलेला|नसणारा|वेगळा|चुकीची|अयोग्य|नव्हे|ಅಲ್ಲದ|ಅಲ್ಲ|ವಲ್ಲ|ಲ್ಲದ|ಬೇರೆ|ತಪ್ಪಾದ|ಹೊರತು',x['q']):return None
    return f[0],x['o'][x['a']],[o for j,o in enumerate(x['o']) if j!=x['a']]
def build(items,lang):
    pool={'syn':{},'ant':{}};adj=collections.defaultdict(set)
    for x in items:
        k=kind(x.get('u'));p=parse(x) if k else None
        if p:
            pool[k][p[0]]=p[1]
            if k=='syn':adj[p[0]].add(p[1]);adj[p[1]].add(p[0])
    return pool,adj
def conv(x,lang,pool,adj):
    k=kind(x.get('u'))
    if not k:return False
    p=parse(x)
    if not p:return False
    X,C,D=p;h=zlib.crc32((X+k).encode())%100;rnd=random.Random(zlib.crc32((x['q']+'|'.join(x['o'])).encode()))
    t=TX[lang];nm,sg=t[k]
    lo,m1,m2=(40,70,85) if k=='syn' else (40,75,101)
    if h<lo:return False
    if h>=m1 and h<m2 or (k=='ant' and h>=m1):
        others=[(w,c) for w,c in pool[k].items() if w!=X and c!=C and w!=C and c!=X]
        if len(others)>=3 and D:
            tr=rnd.sample(others,3);ws=[w for w,c in tr]
            if len(set(ws))==3:
                opts=['%s %s %s'%(w,sg,c) for w,c in tr]+['%s %s %s'%(X,sg,D[0])]
                o=list(opts);rnd.shuffle(o);x['q']=t['bad']%nm;x['o']=o;x['a']=o.index(opts[-1]);return True
    if h>=m2 and k=='syn':
        rel=[w for w in adj.get(X,()) if w!=C]
        if rel and D:
            s=[X,C,rel[0]];opts=[D[0]]+s;o=list(opts);rnd.shuffle(o)
            if len(set(o))==4:x['q']=t['odd'];x['o']=o;x['a']=o.index(D[0]);return True
    opts=['%s %s %s'%(X,sg,c) for c in x['o']];x['q']=t['ok']%nm;x['o']=opts;return True
cnt=collections.Counter();samples=[]
def dash(q):
    k=kind(q.get('u'))
    if k and 'ಜೋಡಿ' in q['q'] and any(' – ' in o for o in q['o']):
        sg='=' if k=='syn' else '×';q['o']=[o.replace(' – ',' %s '%sg) for o in q['o']];return True
def run(items,lang,pool,adj,tag):
    for x in items:
        before=(x['q'],list(x['o']),x['a'])
        if dash(x):cnt['dash',tag]+=1
        if conv(x,lang,pool,adj):
            cnt[tag,kind(x['u']),x['q'][:14]]+=1
            assert 0<=x['a']<len(x['o']) and len(set(x['o']))==len(x['o']),x
            if len(samples)<14 and rnd0.random()<.15:samples.append((before,x['q'],x['o'],x['a']))
rnd0=random.Random(1)
for fn,lang in (('data/sch.json','mr'),('data/sch_kn.json','kn')):
    d=json.load(open(fn,encoding='utf-8'));
    for st in d:
        items=d[st]['प्रथम भाषा (मराठी)'];pool,adj=build(items,lang);run(items,lang,pool,adj,(lang,st))
        if st=='SCH4' or True:
            pools={st:(pool,adj)} if 'P' not in globals() else P
            globals().setdefault('P',{})[(lang,st[-1])]=(pool,adj)
    if SAVE:json.dump(d,open(fn,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
for dr,lang in (('data/papers','mr'),('data/papers_kn','kn')):
    for f in glob.glob(dr+'/*.json'):
        if 'index' in f:continue
        p=json.load(open(f,encoding='utf-8'));std=str(p.get('std'))
        if (lang,std) not in P:continue
        pool,adj=P[(lang,std)];ch=0
        for sb in p['subs']:
            for q in sb['q']:
                if dash(q):ch+=1;cnt['pdash']+=1
                if kind(q.get('u')) and parse(q):
                    if conv(q,lang,pool,adj):ch+=1;cnt['paper',lang,kind(q['u'])]+=1
        if ch and SAVE:json.dump(p,open(f,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
for k,v in sorted(cnt.items(),key=str):print(k,v)
for s in samples:print(s)
