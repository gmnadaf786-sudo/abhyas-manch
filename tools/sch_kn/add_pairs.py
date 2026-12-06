# उपघटकांसाठी जोडी-प्रकार प्रश्न (चुकीची जोडी / बरोबर जोडी) बँकेतील पडताळलेल्या प्रश्नांतून तयार करते.
# वापर: python3 add_pairs.py mr [save]   (mr = SCH4+SCH7 मराठी बँक)
import json,random,re,collections,sys
R='/home/claude/abhyas-manch/'
LANG=sys.argv[1];SAVE=len(sys.argv)>2 and sys.argv[2]=='save'
rnd=random.Random(2026)
Q=r"[‘'“\"]([^’'”\"]+)[’'”\"]"
# नियम: (उपघटक-तुकडा, q-regex [गट1=key], दिशा, जोडी-विभाजक, प्रश्न-शीर्षक)
MR=[
 ('वाक्प्रचार',Q+r' या वाक्प्रचाराचा अर्थ',0,' – ','वाक्प्रचार व त्याचा अर्थ'),
 ('म्हणी',Q+r' या म्हणीचा अर्थ',0,' – ','म्हण व तिचा अर्थ'),
 ('आलंकारिक',Q+r' या आलंकारिक शब्दाचा अर्थ',0,' – ','आलंकारिक शब्द व त्याचा अर्थ'),
 ('शब्दसमूहाबद्दल',Q+r' यासाठी एक शब्द',0,' – ','शब्दसमूह व त्याबद्दलचा एक शब्द'),
 ('लिंग',Q+r' या शब्दाचे स्त्रीलिंगी रूप',0,' – ','पुल्लिंगी शब्द व त्याचे स्त्रीलिंगी रूप'),
 ('वचन',Q+r' या शब्दाचे अनेकवचन',0,' – ','एकवचन व त्याचे अनेकवचन'),
 ('वचन',Q+r' या शब्दाचे एकवचन',1,' – ','एकवचन व त्याचे अनेकवचन'),
 ('पारिभाषिक',Q+r' या मराठी शब्दाचा इंग्रजी',0,' – ','मराठी पारिभाषिक शब्द व त्याचा इंग्रजी शब्द'),
 ('लेखक',Q+r' (?:या )?(?:पुस्तकाचे|ग्रंथाचे|कादंबरीचे|काव्यसंग्रहाचे|साहित्याचे)\s*(?:लेखक|कवी)',0,' – ','ग्रंथ व त्याचे लेखक'),
 ('लेखक',Q+r' हे कोणाचे टोपणनाव',0,' – ','टोपणनाव व मूळ नाव'),
 ('विरामचिन्हे',Q+r' या चिन्हाचे नाव',0,' – ','चिन्ह व त्याचे नाव'),
 ('पिलू',Q+r' हे कोणाचे घर',1,' – ','प्राणी व त्याचे घर'),
 ('पिलू',r'^([^\s‘’]+?)(?:चे|ची|चा) घर कोणते',0,' – ','प्राणी व त्याचे घर'),
]
D={'mr':(MR,'data/sch.json','प्रथम भाषा (मराठी)',{'SCH4':'MR4-PR','SCH7':'MR7-PR'},
 'खालीलपैकी %s यांची चुकीची जोडी कोणती?','खालीलपैकी %s यांची बरोबर जोडी कोणती?')}
RULES,FILE,SUB,PRE,QW,QR=D[LANG]
d=json.load(open(R+FILE,encoding='utf-8'))
tot=0;allnew={}
for STD in ('SCH4','SCH7'):
    B=d[STD][SUB];ex={x['q']+'|'+'|'.join(sorted(x['o'])) for x in B};new=[];nid=0
    groups=collections.defaultdict(lambda:collections.defaultdict(set))  # (unit,rule#,title)->key->answers
    meta={}
    for ri,(ut,rx,dr,sep,ti) in enumerate(RULES):
        for x in B:
            if x.get('ps') or not x.get('u') or ut not in x['u'] or re.search(r'-(SA|PR)\d',x['i']):continue
            m=re.search(rx,x['q'])
            if not m:continue
            k=m.group(1).strip(' .');a=x['o'][x['a']].strip(' .')
            if len(k)>60 or len(a)>60 or k==a:continue
            if dr==1:k,a=a,k
            groups[(ti,sep)]['_c'] if False else None
            groups[(ti,sep)][k].add(a);meta[(ti,sep)]=(x['c'],x['u'])
    print(STD,{ti:len(v) for (ti,sep),v in groups.items()})
    for (ti,sep),kv in groups.items():
        keys=sorted(kv);
        if len(keys)<5:continue
        c,u=meta[(ti,sep)]
        nw=min(30,len(keys));nr=min(12,len(keys)//2)
        def pair(k):return k+sep+sorted(kv[k])[0]
        def add(q,right,wrong,dl):
            nonlocal_nid[0]+=1
            o=[right]+wrong;rnd.shuffle(o);kk=q+'|'+'|'.join(sorted(o))
            if kk in ex or len(set(o))<4:nonlocal_nid[0]-=1;return
            ex.add(kk);new.append({'c':c,'u':u,'q':q,'o':o,'a':o.index(right),'i':'%s%04d'%(PRE[STD],nonlocal_nid[0]),'dl':dl})
        nonlocal_nid=[len(new)+sum(1 for _ in [])]
        nonlocal_nid[0]=nid
        for r in range(nw):
            s=rnd.sample(keys,4);k4=s[3]
            # चुकीचे उत्तर: दुसऱ्या कीचे उत्तर जे k4 साठी योग्य नाही
            cand=[a for kk in keys if kk!=k4 for a in kv[kk] if a not in kv[k4]]
            if not cand:continue
            add(QW%ti,k4+sep+rnd.choice(cand),[pair(k) for k in s[:3]],3)
        for r in range(nr):
            s=rnd.sample(keys,4);bad=[]
            for k in s[1:]:
                cand=[a for kk in keys if kk!=k for a in kv[kk] if a not in kv[k]]
                bad.append(k+sep+rnd.choice(cand))
            add(QR%ti,pair(s[0]),bad,2)
        nid=nonlocal_nid[0]
    allnew[STD]=new;tot+=len(new);print(STD,len(new),collections.Counter(x['u'][:20] for x in new))
    if not SAVE:
        for x in rnd.sample(new,min(6,len(new))):print('  ',x['q'],x['o'],x['a'])
if SAVE:
    for STD in allnew:d[STD][SUB].extend(allnew[STD])
    json.dump(d,open(R+FILE,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
    json.dump(allnew,open('/home/claude/work/new_pairs_%s.json'%LANG,'w',encoding='utf-8'),ensure_ascii=False)
