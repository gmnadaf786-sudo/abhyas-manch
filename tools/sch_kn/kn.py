# -*- coding: utf-8 -*-
import re,json,glob,os,collections,importlib.util
HERE=os.path.dirname(os.path.abspath(__file__))
DIG=re.compile(r'[०-९0-9]+(?:[,.][०-९0-9]+)*')
SVG=re.compile(r'<svg.*?</svg>',re.S)
LET=re.compile(r'[ऀ-॥॰-ॿ]+')   # देवनागरी शब्द (अंक वगळून)
KD=str.maketrans('0123456789०१२३४५६७८९','೦೧೨೩೪೫೬೭೮೯೦೧೨೩೪೫೬೭೮೯')
KEEP=[False]   # आंतरराष्ट्रीय अंक घटक: ASCII अंक (0-9) तसेच ठेवा, देवनागरी अंक → कन्नड अंक
KD2=str.maketrans('०१२३४५६७८९','೦೧೨೩೪೫೬೭೮೯')
def kd(s):
    tr=KD2 if KEEP[0] else KD
    parts=re.split(r'(<svg.*?</svg>)',s,flags=re.S)
    r=''.join(p if p.startswith('<svg') else p.translate(tr) for p in parts)
    return '\u2060'+r if KEEP[0] and re.search('[0-9]',r) else r
def _load(pattern,name):
    d={}
    for f in sorted(glob.glob(os.path.join(HERE,pattern))):
        sp=importlib.util.spec_from_file_location('m',f);m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
        d.update(getattr(m,name,{}))
    return d
GROUPS=[
 [('सोमवार','ಸೋಮವಾರ'),('मंगळवार','ಮಂಗಳವಾರ'),('बुधवार','ಬುಧವಾರ'),('गुरुवार','ಗುರುವಾರ'),('शुक्रवार','ಶುಕ್ರವಾರ'),('शनिवार','ಶನಿವಾರ'),('रविवार','ಭಾನುವಾರ')],
 [('जानेवारी','ಜನವರಿ'),('फेब्रुवारी','ಫೆಬ್ರವರಿ'),('मार्च','ಮಾರ್ಚ್'),('एप्रिल','ಏಪ್ರಿಲ್'),('जून','ಜೂನ್'),('जुलै','ಜುಲೈ'),('ऑगस्ट','ಆಗಸ್ಟ್'),('सप्टेंबर','ಸೆಪ್ಟೆಂಬರ್'),('ऑक्टोबर','ಅಕ್ಟೋಬರ್'),('नोव्हेंबर','ನವೆಂಬರ್'),('डिसेंबर','ಡಿಸೆಂಬರ್')],
]
def expand(SK):
    # वार/महिना बदललेले प्रकार आपोआप तयार करतो (मराठी व कन्नड दोन्हीत एकाच वेळी बदल)
    new={}
    for k,v in list(SK.items()):
        for g in GROUPS:
            for m,kk in g:
                if m in k and kk in v and k.count(m)>=1:
                    for m2,kk2 in g:
                        if m2!=m:
                            new.setdefault(k.replace(m,m2),v.replace(kk,kk2))
    import string
    pat=re.compile(r'(?<![A-Za-z])([A-Z])(?= (?:च्या|पासून))')
    for k,v in list(SK.items()):
        m=pat.search(k)
        if not m or k.count(m.group(1))!=1:continue
        L=m.group(1);vm=re.search(r'(?<![A-Za-z])'+L+r'(?![A-Za-z])',v)
        if not vm or len(re.findall(r'(?<![A-Za-z])[A-Z](?![A-Za-z])',v))!=1:continue
        for L2 in string.ascii_uppercase:
            if L2!=L:
                new.setdefault(re.sub(r'(?<![A-Za-z])'+L+r'(?![A-Za-z])',L2,k),re.sub(r'(?<![A-Za-z])'+L+r'(?![A-Za-z])',L2,v))
    for k,v in new.items():SK.setdefault(k,v)
    return SK
def tables():
    return dict(SK=expand(_load('sk_*.py','SK')),WORDS=_load('words*.py','WORDS'),OPT=_load('opt*.py','OPT'))
class Miss(Exception):pass
def has_lang(t):return bool(LET.search(SVG.sub('',t)))
_D2={c:str(i) for i,c in enumerate('೦೧೨೩೪೫೬೭೮೯')}
def _n(x):return int(''.join(_D2[c] for c in x))
def _kn(x):return ''.join('೦೧೨೩೪೫೬೭೮೯'[int(c)] for c in str(x))
NW=['ಸೊನ್ನೆ','ಒಂದು','ಎರಡು','ಮೂರು','ನಾಲ್ಕು','ಐದು','ಆರು','ಏಳು','ಎಂಟು','ಒಂಬತ್ತು','ಹತ್ತು','ಹನ್ನೊಂದು','ಹನ್ನೆರಡು','ಹದಿಮೂರು','ಹದಿನಾಲ್ಕು','ಹದಿನೈದು','ಹದಿನಾರು','ಹದಿನೇಳು','ಹದಿನೆಂಟು','ಹತ್ತೊಂಬತ್ತು','ಇಪ್ಪತ್ತು']
def _w(n):return NW[n] if n<len(NW) else _kn(n)
def _half(n):
    if n==1:return 'ಒಂದೂವರೆ'
    if n==2:return 'ಎರಡೂವರೆ'
    return _w(n)+'ವರೆ' if n<len(NW) else _kn(n)+' ವರೆ'
def fix(s):
    # ಸವ್ವಾ N → N ಕಾಲು ; ಸಾಡೆ N → N ವರೆ ; ಪಾವಣೆ N → (N-1) ಮುಕ್ಕಾಲು (ಅಕ್ಷರಗಳಲ್ಲಿ)
    s=re.sub(r'ಸವ್ವಾ\s*([೦-೯]+)',lambda m:_w(_n(m.group(1)))+' ಕಾಲು',s)
    s=re.sub(r'ಸಾಡೆ\s*([೦-೯]+)',lambda m:_half(_n(m.group(1))),s)
    s=re.sub(r'ಪಾವಣೆ\s*([೦-೯]+)',lambda m:_w(max(_n(m.group(1))-1,0))+' ಮುಕ್ಕಾಲು',s)
    return s.replace('ಮೀ..','ಮೀ.')
def tq(q,T):
    return fix(_tq(q,T))
def _tq(q,T):
    t=q
    if not has_lang(t):return kd(t)
    s=DIG.sub('#',SVG.sub('',t)) if '<svg' not in t else None
    if s is None:raise Miss('svg')
    k=T['SK'].get(s)
    if not k:
        s2=re.sub(r'\s*\?$',' ?',s) if not s.endswith(' ?') else s[:-2]+'?'
        k=T['SK'].get(s2)
    if not k:raise Miss('Q:'+s)
    nums=[kd(x) for x in DIG.findall(t)]
    it=iter(nums)
    return re.sub('#',lambda m:next(it),k)
def to(o,T):
    return fix(_to(o,T))
def _to(o,T):
    if '<svg' in o:return o
    if not has_lang(o):return kd(o)
    if o in T['OPT']:return T['OPT'][o]
    def w(m):
        x=m.group(0)
        if x in T['WORDS']:return T['WORDS'][x]
        raise Miss('O:'+o)
    return kd(LET.sub(w,o))
def tqo(q,T):
    KEEP[0]='आंतरराष्ट्रीय संख्याचिन्हे' in q.get('u','')
    try:return _tqo(q,T)
    finally:KEEP[0]=False
def _tqo(q,T):
    return dict(q,q=tq(q['q'],T),o=[to(o,T) for o in q['o']])
def run(sub,T=None,show=8):
    T=T or tables();b=json.load(open('/home/claude/abhyas-manch/data/sch.json',encoding='utf-8'))['SCH4'][sub]
    ok=[];miss=collections.Counter()
    for q in b:
        if not q['q'].strip():continue
        try:ok.append(tqo(q,T))
        except Miss as e:miss[str(e)]+=1
    return ok,miss,len(b)
if __name__=='__main__':
    import sys
    ok,miss,n=run(sys.argv[1])
    print(sys.argv[1],'अनुवादित',len(ok),'/',n)
    for k,c in miss.most_common(int(sys.argv[2]) if len(sys.argv)>2 else 5):print(c,k[:140])
