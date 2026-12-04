# -*- coding: utf-8 -*-
import json,re,collections,sys
DIG=re.compile(r'[०-९0-9]+(?:[,.][०-९0-9]+)*')
def strip(t):return re.sub(r'<svg.*?</svg>','',t,flags=re.S)
def skel(t):
    t=strip(t);return DIG.sub('#',t)
def load():return json.load(open('/home/claude/abhyas-manch/data/sch.json',encoding='utf-8'))['SCH4']
if __name__=='__main__':
    sub=sys.argv[1];a=int(sys.argv[2]);b=int(sys.argv[3])
    v=load()[sub];c=collections.Counter(skel(q['q']) for q in v if q['q'].strip())
    for i,(s,n) in enumerate(c.most_common()[a:b],a):print(i,n,'|',s.replace('\n','\\n'))
