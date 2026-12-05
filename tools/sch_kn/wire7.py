# -*- coding: utf-8 -*-
# build_kn.py नंतर चालवा: ७वी कन्नड (SCH7) जोडतो
import sys,json,collections
sys.path.insert(0,'tools/sch_kn')
import native_fl7, native_ma7, native_iq7, native_en7
MR='प्रथम भाषा (मराठी)'
b=json.load(open('data/sch_kn.json',encoding='utf-8'))
s=json.load(open('data/sch_syl_kn.json',encoding='utf-8'))
S7=b.get('SCH7',{});Y7=s.get('SCH7',{})
fl=[]
for k,q in enumerate(native_fl7.FL7):
    d=dict(q);d['i']='KN7-FL%04d'%(k+1);fl.append(d)
S7[MR]=fl
un=collections.OrderedDict()
for q in fl:
    un.setdefault(q['c'],[])
    if q['u'] not in un[q['c']]:un[q['c']].append(q['u'])
cnt={'ಆಕಲನ':24,'ಶಬ್ದ ಸಂಪತ್ತಿನ ಮೇಲೆ ಪ್ರಭುತ್ವ':24,'ಕಾರ್ಯಾತ್ಮಕ ವ್ಯಾಕರಣ':48,'ಭಾಷಾವಿಷಯಕ ಸಾಮಾನ್ಯಜ್ಞಾನ':4}
Y7[MR]=[[c,cnt[c],un[c]] for c in ['ಆಕಲನ','ಶಬ್ದ ಸಂಪತ್ತಿನ ಮೇಲೆ ಪ್ರಭುತ್ವ','ಕಾರ್ಯಾತ್ಮಕ ವ್ಯಾಕರಣ','ಭಾಷಾವಿಷಯಕ ಸಾಮಾನ್ಯಜ್ಞಾನ']]
MA='गणित'
ma=[]
for k,q in enumerate(native_ma7.MA7):
    d=dict(q);d['i']='KN7-MA%04d'%(k+1);ma.append(d)
S7[MA]=ma
Y7[MA]=[[native_ma7.C[i],w,native_ma7.UN[i]] for i,w in zip(range(1,8),(8,18,22,16,6,14,16))]
IQ='बुद्धिमत्ता चाचणी'
iq=[]
for k,q in enumerate(native_iq7.IQ7):
    d=dict(q);d['i']='KN7-IQ%04d'%(k+1);iq.append(d)
S7[IQ]=iq
Y7[IQ]=[[native_iq7.C[i],native_iq7.WT[i],native_iq7.UN[i]] for i in range(1,14)]
EN='तृतीय भाषा (इंग्रजी)'
en=[]
for k,q in enumerate(native_en7.EN7):
    d=dict(q);d['i']='KN7-EN%04d'%(k+1);en.append(d)
S7[EN]=en
Y7[EN]=[[native_en7.G[i],native_en7.WT[i],native_en7.UN[i]] for i in range(7)]
b['SCH7']=S7;s['SCH7']=Y7
json.dump(b,open('data/sch_kn.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
json.dump(s,open('data/sch_syl_kn.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print(len(en),len(iq),len(ma),len(fl),[(c,len(u)) for c,u in un.items()])
