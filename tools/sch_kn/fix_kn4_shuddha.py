import json,glob,random,re
rnd=random.Random(44)
# (अशुद्ध X, शुद्ध C, [इतर अशुद्ध रूपे ×2])
T={'ಕನ್ನಢ':('ಕನ್ನಡ',['ಕನ್ಡ','ಕನ್ನಡಾ']),'ವಿದ್ಯರ್ಥಿ':('ವಿದ್ಯಾರ್ಥಿ',['ವಿಧ್ಯಾರ್ಥಿ','ವಿದ್ಯಾರ್ತಿ']),
'ಸಂತೋಸ':('ಸಂತೋಷ',['ಸಂತೋಶ','ಸಂತೊಷ']),'ಪ್ರಕೃತೀ':('ಪ್ರಕೃತಿ',['ಪ್ರಕ್ರುತಿ','ಪ್ರಕೃತೆ']),
'ಸಿಕ್ಷಕ':('ಶಿಕ್ಷಕ',['ಶಿಕಷಕ','ಶಿಕ್ಶಕ']),'ಕೃಶಿ':('ಕೃಷಿ',['ಕ್ರುಷಿ','ಕೃಷೀ']),
'ಅಧ್ಯಪಕ':('ಅಧ್ಯಾಪಕ',['ಅದ್ಯಾಪಕ','ಅಧ್ಯಾಪಖ']),'ಧನ್ಯವದ':('ಧನ್ಯವಾದ',['ಧನ್ಯವಾದಾ','ಧನ್ಯಾವಾದ']),
'ಅರಣ್ಯಾ':('ಅರಣ್ಯ',['ಅರನ್ಯ','ಅರಣ್ಯು']),'ಪರಿಕ್ಷೆ':('ಪರೀಕ್ಷೆ',['ಪರೀಕ್ಶೆ','ಪರೀಕ್ಷೇ']),
'ಗ್ರಂಥಲಯ':('ಗ್ರಂಥಾಲಯ',['ಗ್ರಂಧಾಲಯ','ಗ್ರಂಥಾಲಯಾ']),'ಸಹೋಧರ':('ಸಹೋದರ',['ಸಹೊದರ','ಸಹೋದರಾ']),
'ಆಶೀರ್ವದ':('ಆಶೀರ್ವಾದ',['ಆಶಿರ್ವಾದ','ಆಶೀರ್ವಾದಾ']),'ಪ್ರಾನಿ':('ಪ್ರಾಣಿ',['ಪ್ರಾಣೀ','ಪ್ರಾಣ್ನಿ']),
'ಗಣಿಥ':('ಗಣಿತ',['ಗಣೀತ','ಗಣಿತಾ']),'ವಿಗ್ನಾನ':('ವಿಜ್ಞಾನ',['ವಿಜ್ನಾನ','ವಿಜ್ಞಾನಾ']),
'ಸ್ವಚ್ಛಾ':('ಸ್ವಚ್ಛ',['ಸ್ವಚ್ಛು','ಸ್ವಛ್ಚ']),'ಸುಂದರಾ':('ಸುಂದರ',['ಸುಂಧರ','ಸೂಂದರ'])}
CORR=[v[0] for v in T.values()]
QS='ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಶುದ್ಧ ಶಬ್ದವನ್ನು ಆರಿಸಿ.'
QA='ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಅಶುದ್ಧ ಶಬ್ದವನ್ನು ಆರಿಸಿ. (ಉಳಿದ ಮೂರು ಶುದ್ಧ)'
NEW={}
for k,(X,(C,W)) in enumerate(T.items()):
    if k%2==0: opts=[C,X]+W;q=QS
    else:
        others=[c for c in CORR if c!=C];rnd.shuffle(others);opts=[X]+others[:3];q=QA
    o=list(opts);rnd.shuffle(o);NEW[X]=(q,o,o.index(opts[0]))
pat=re.compile(r"^[‘']([^’']+)[’'] ಇದು ಶುದ್ಧ ರೂಪವೇ\?")
d=json.load(open('data/sch_kn.json',encoding='utf-8'));b=d['SCH4']['प्रथम भाषा (मराठी)'];nb=0
for x in b:
    m=pat.match(x['q'])
    if m and m.group(1) in NEW:x['q'],x['o'],x['a']=NEW[m.group(1)];nb+=1
json.dump(d,open('data/sch_kn.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
npq=0
for f in glob.glob('data/papers_kn/*.json'):
    if 'index' in f:continue
    p=json.load(open(f,encoding='utf-8'));ch=False
    for sb in p['subs']:
        for q in sb['q']:
            m=pat.match(q['q'])
            if m and m.group(1) in NEW:q['q'],q['o'],q['a']=NEW[m.group(1)];ch=True;npq+=1
    if ch:json.dump(p,open(f,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print(nb,npq)
for X,v in list(NEW.items())[:4]:print(v)
