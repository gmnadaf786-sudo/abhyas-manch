# -*- coding: utf-8 -*-
import re
def split(t):
    m=re.match(r'^(?:उतारा|कविता|जाहिरात|संवाद|परिच्छेद)\s*:\s*(.*?)\s*प्रश्न\s*:\s*(.*)$',t,re.S)
    if m:return m.group(1).strip(),m.group(2).strip()
    p=t.split('\n\n')
    if len(p)>=2:
        f,l=p[0].strip(),p[-1].strip()
        fq=bool(re.search(r'[?？]\s*$',f)) and len('\n\n'.join(p[1:]))>len(f)
        lq=bool(re.search(r'[?？]\s*$',l)) and len('\n\n'.join(p[:-1]))>len(l)
        if fq and not lq:return '\n\n'.join(p[1:]).strip(),f
        if lq and not fq:return '\n\n'.join(p[:-1]).strip(),l
    m=re.match(r'^((?:उतारा|कविता|जाहिरात|संवाद|परिच्छेद|खालील[^:]*)\s*:\s*[“"‘].+?[”"’])\s*(.+?[?？])\s*$',t,re.S)
    if m:return re.sub(r'^[^:]*:\s*','',m.group(1)).strip(' “”"‘’'),m.group(2).strip()
    m=re.match(r'^(.+?[?？])\s*\((?:उतारा|कविता|संवाद)\s*:\s*[\'“‘](.+)[\'”’]\s*\)\s*$',t,re.S)
    if m:return m.group(2).strip(),m.group(1).strip()
    return None,None
