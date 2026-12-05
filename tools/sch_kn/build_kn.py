# -*- coding: utf-8 -*-
# कन्नड शिष्यवृत्ती डेटा बनवतो: data/sch_kn.json, data/sch_syl_kn.json, data/papers_kn/*.json
import sys,os,json,random,collections,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import kn
from names import NAMES
R='/home/claude/abhyas-manch/'
MR='प्रथम भाषा (मराठी)'
SUBS=['गणित','तृतीय भाषा (इंग्रजी)','बुद्धिमत्ता चाचणी']
T=kn.tables()
def nm(s):return NAMES.get(s,s) if s else s
bank=json.load(open(R+'data/sch.json',encoding='utf-8'))['SCH4']
out={};stat={}
for s in SUBS:
    L=[];tot=0
    for q in bank[s]:
        tot+=1
        if q['i'].startswith('N4NQ'):continue
        if not q['q'].strip():continue
        if 'f' in q and kn.has_lang(kn.SVG.sub('',q['f'])) and False:continue
        try:t=kn.tqo(q,T)
        except kn.Miss:continue
        if any(kn.has_lang(kn.SVG.sub('',x)) for x in [t['q']]+t['o']) and s!=MR:
            # देवनागरी उरली तर वगळा
            continue
        n={'i':q['i'],'c':nm(q['c']),'u':nm(q.get('u','')),'q':t['q'],'o':t['o'],'a':q['a']}
        if 'm' in q:n['m']=q['m']
        if 'f' in q:n['f']=q['f']
        L.append(n)
    out[s]=L;stat[s]=(len(L),tot)
import native_iq
import new_iq
NEW=new_iq.build('kn')
for _n,_q in enumerate(NEW,1):_q['i']='KN-IQX%04d'%_n
import new_me
MA=new_me.build_math('kn');EN=new_me.build_en()
_UM={'ಗುಣಾಕಾರ':'गुणाकार (तीन अंकी गुणिले दोन अंकी संख्येपर्यंत) शाब्दिक उदाहरणे','ಭಾಗಾಕಾರ':'भागाकार (तीन अंकी भागिले दोन अंकी संख्येपर्यंत) शाब्दिक उदाहरणे','ನಾಣ್ಯ':'नाणी - नोटा (रुपये-पैसे) परस्पर रुपांतर, मूलभूत क्रियांवर आधारित शाब्दिक उदाहरणे'}
for _n,_q in enumerate(MA,1):
    _q['i']='KN-MAX%04d'%_n;_q['c']=nm('मापन / महत्त्वमापन' if _q['u'].startswith('ನಾಣ್ಯ') else 'संख्यांवरील क्रिया');_q['u']=nm([v for k,v in _UM.items() if _q['u'].startswith(k)][0])
for _n,_q in enumerate(EN,1):_q['i']='KN-ENX%04d'%_n;_q['c']=nm(_q['c']);_q['u']=nm(_q['u'])
out['गणित']+=MA;out['तृतीय भाषा (इंग्रजी)']+=EN;stat['गणित']=(len(out['गणित']),stat['गणित'][1]);stat['तृतीय भाषा (इंग्रजी)']=(len(out['तृतीय भाषा (इंग्रजी)']),stat['तृतीय भाषा (इंग्रजी)'][1])
out['बुद्धिमत्ता चाचणी']+=native_iq.OUT+NEW;stat['बुद्धिमत्ता चाचणी']=(len(out['बुद्धिमत्ता चाचणी']),stat['बुद्धिमत्ता चाचणी'][1])
import native_fl
import fl_groups
FL=native_fl.OUT
for _n,_q in enumerate(FL,1):_q['i']='KN-FL%04d'%_n
out={MR:FL,**out};stat[MR]=(len(FL),len(FL))
json.dump({'SCH4':out},open(R+'data/sch_kn.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
# syllabus
sy=json.load(open(R+'data/sch_syl.json',encoding='utf-8'))['SCH4']
def mapsy(v):
    if isinstance(v,list):return [mapsy(x) for x in v]
    if isinstance(v,str):return nm(v)
    return v
sk={}
for k,v in sy.items():
    if k!=MR:sk[k]=mapsy(v)
_U=native_fl.UN
sk[MR]=[[native_fl.G1,24,[_U[x] for x in ('gadya','kavite','samvada','susangata','jahirat')]],[native_fl.G2,40,[_U[x] for x in ('samanartha','viruddha','samuha','ondu','alankara','jodi','padabandha','bhinna','akshara','padenudi','gade')]],[native_fl.G3,32,[_U[x] for x in ('varna','kosha','prabheda','linga','vachana','kala','virama','vakya','shuddha')]],[native_fl.G4,4,[_U['gk']]]]
json.dump({'SCH4':sk},open(R+'data/sch_syl_kn.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
# पेपर
os.makedirs(R+'data/papers_kn',exist_ok=True)
pool=collections.defaultdict(list)
for s in SUBS:
    for q in out[s]:pool[(s,q['c'])].append({'q':q['q'],'o':q['o'],'a':q['a'],'g':q['c'],'u':q['u'],**({'m':q['m']} if 'm' in q else {})})
use=collections.Counter();fb=collections.Counter();reuse=0;idx=json.load(open(R+'data/papers/index.json',encoding='utf-8'));ni=[];random.seed(11)
FLG=fl_groups.group(out[MR]);GUSE=collections.Counter()
for pidx,e in enumerate(idx['SCH4']):
    p=json.load(open(R+e['f'],encoding='utf-8'));subs=[]
    for sb in p['subs']:
        if sb['n']==MR:
            used=set();ql=[];uc=collections.Counter()
            G_={'कार्यात्मक व्याकरण':native_fl.G3,'शब्दसंपत्तीवरील प्रभुत्व':native_fl.G2,'आकलन':native_fl.G1,'भाषाविषयक सामान्यज्ञान':native_fl.G4}
            ak=fl_groups.pick(FLG,[native_fl.UN[x] for x in ('gadya','kavite','samvada','susangata','jahirat')],pidx,GUSE,random,sum(1 for q in sb['q'] if q['g']=='आकलन'))
            ai=0
            for q in sb['q']:
                g=G_[q['g']]
                if g==native_fl.G1:
                    x=ak[ai];ai+=1
                    ql.append({'q':x['q'],'o':x['o'],'a':x['a'],'g':g,'u':x['u'],'ps':x['ps'],'n':q['n']});continue
                c=[x for x in out[MR] if x['c']==g and x['q'] not in used]
                c.sort(key=lambda x:(uc[x['u']],use[x['q']],random.random()));x=c[0];use[x['q']]+=1;uc[x['u']]+=1;used.add(x['q']);reuse+=1
                ql.append({'q':x['q'],'o':x['o'],'a':x['a'],'g':g,'u':x['u'],'n':q['n']})
            assert ai==len(ak),ai
            subs.append({'n':sb['n'],'q':ql});continue
        used=set();ql=[]
        for q in sb['q']:
            g=nm(q['g']);u=nm(q.get('u',''))
            if sb['n'] in('बुद्धिमत्ता चाचणी','गणित') and 'fg' in q:
                n=dict(q);n['g']=g;n['u']=u;ql.append(n);continue
            if sb['n']=='तृतीय भाषा (इंग्रजी)' and 'fg' in q:  # इंग्रजी आकृती-प्रश्न (इंग्रजी मजकूर) तसेच
                n=dict(q);n['g']=g;n['u']=u;n['fg']=[nm(x) for x in q['fg']];ql.append(n);continue
            nq=None
            if 'fg' not in q and q.get('q','').strip():
                try:
                    t=kn.tqo(q,T)
                    if not any(kn.has_lang(kn.SVG.sub('',x)) for x in [t['q']]+t['o']):nq=dict(q,q=t['q'],o=t['o'],g=g,u=u)
                except kn.Miss:pass
            if nq is None:
                c=[x for x in pool[(sb['n'],g)] if x['q'] not in used]
                if not c:
                    c=[x for (ss,gg),L in pool.items() if ss==sb['n'] and gg!=g for x in L if x['q'] not in used]
                    fb[g]+=1
                if not c:nq=None
                else:
                    c.sort(key=lambda x:(use[x['q']],random.random()));x=c[0];use[x['q']]+=1;reuse+=1
                    nq=dict(x,n=q['n'])
            if nq is None:raise SystemExit('no substitute %s %s'%(sb['n'],g))
            used.add(nq['q']);ql.append(nq)
        subs.append({'n':sb['n'],'q':ql,**({'ps':sb['ps']} if 'ps' in sb else {})})
    p['subs']=subs;p['t']=p['t'].replace('सराव प्रश्नपत्रिका','ಅಭ್ಯಾಸ ಪ್ರಶ್ನೆಪತ್ರಿಕೆ').replace('नमुना प्रश्नपत्रिका','ಮಾದರಿ ಪ್ರಶ್ನೆಪತ್ರಿಕೆ').replace(' · मराठी व गणित',' · ಗಣಿತ').replace(' · इंग्रजी व बुद्धिमत्ता',' · ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಬುದ್ಧಿಮತ್ತೆ')
    p['t']=re.sub(r'(\d+)',lambda m:kn.kd(m.group(1)),p['t'])
    p['src']='ಅಭ್ಯಾಸ ಮಂಚ · ಪಠ್ಯಕ್ರಮ ಆಧಾರಿತ ಸ್ವತಃ ರಚಿಸಿದ ಪ್ರಶ್ನೆಗಳು'
    fn='data/papers_kn/%s.json'%e['id'];json.dump(p,open(R+fn,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
    ne=dict(e);ne['f']=fn;ne['t']=p['t'];ne['s']=[x['n'] for x in subs];ne['n']=sum(len(x['q']) for x in subs);ni.append(ne)
json.dump({'SCH4':ni},open(R+'data/papers_kn/index.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('fallback other-ghatak',dict(fb));print('bank',stat);print('substituted',reuse,'distinct',len(use),'reused>1',sum(1 for v in use.values() if v>1))
