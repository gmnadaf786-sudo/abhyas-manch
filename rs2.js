/* ९वी-१०वी निकाल टप्पा २: शिक्षक नावे, ग्रीन बुक, प्रगती पत्रक, गोषवारा */
function rsTN(){return(RSC.M._tn&&RSC.M._tn[''])||{}}
function rsDt(v){v=String(v||'');var m=v.match(/^(\d{4})-(\d\d)-(\d\d)/);return m?m[3]+'/'+m[2]+'/'+m[1]:v}
function rsMenu2(){return'<div class="card"><div style="font-weight:700;margin-bottom:8px">📚 छापायचे निकाल कागद</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px"><button onclick="rsGb()" style="margin:0">📗 ग्रीन बुक</button><button onclick="rsPc()" style="margin:0">🧾 प्रगती पत्रक</button><button onclick="rsGo()" style="margin:0">📑 गोषवारा</button><button class="g" onclick="rsTnUi()" style="margin:0">👩‍🏫 शिक्षकांची नावे</button></div></div>'}
function rsTnUi(){var t=rsTN(),f=[['ct','वर्गशिक्षक'],['hm','मुख्याध्यापक'],['sp','पर्यवेक्षक (असल्यास)'],['dh','उपमुख्याध्यापक (असल्यास)']],h='<button class="g" onclick="rsMenu()">← मागे</button>'+shPgt('👩‍🏫','शिक्षकांची नावे – '+RSC.cls+esc(RSC.dv))+'<div class="card">';
 f.forEach(function(x){h+='<label class="m">'+x[1]+'</label><input id="tn_'+x[0]+'" value="'+esc(t[x[0]]||'')+'" maxlength="30">'});
 h+='<div style="font-weight:700;margin:12px 0 4px">विषय शिक्षक</div>';RSS.forEach(function(s){h+='<label class="m">'+esc(s.n)+'</label><input id="tn_'+s.k+'" value="'+esc(t[s.k]||'')+'" maxlength="30">'});
 h+='<button onclick="rsTnSave()" style="width:100%;margin-top:10px">💾 जतन करा</button><p id="tne" class="m"></p></div>';X.innerHTML=h}
function rsTnSave(){var d={},ks=['ct','hm','sp','dh'].concat(RSS.map(function(s){return s.k}));ks.forEach(function(k){var v=document.getElementById('tn_'+k).value.trim();if(v)d[k]=v.slice(0,30)});var e=document.getElementById('tne');e.textContent='जतन होत आहे…';
 api('/api/s/rssave',{cls:RSC.cls,div:RSC.dv,yr:RSC.yr,subj:'_tn',rows:[{pen:'',d:d}]}).then(function(j){if(j&&j.ok){RSC.M._tn={'':d};e.textContent='✔ जतन झाले'}else e.textContent='जतन झाले नाही (नावे लांब आहेत?).'})}
/* विषयाचे भाग: [लेखी...,अंतर्गत,एकूण] एका सत्रासाठी */
function rsPt(s,d,pf){var g=function(k){return rsN(d[pf+k])},t=s.t,tot=rsSem(s,d,pf);
 if(t==='L')return[g('w'),tot-g('w'),tot];
 if(t==='T'||t==='S')return[g('w1'),g('w2'),tot-g('w1')-g('w2'),tot];return[tot]}
function rsW(title,css,body){var w=window.open('','_blank');if(!w){alert('पॉप-अप परवानगी द्या.');return}w.document.write('<!doctype html><meta charset="utf-8"><title>'+esc(title+' - इ. '+RSC.cls+RSC.dv+' - '+RSC.yr+' - '+String((function(){try{return rsSch()}catch(e){return ''}})()).replace(/<[^>]*>/g,''))+'</title><style>body{font:12px system-ui,sans-serif;margin:0}table{border-collapse:collapse}th,td{border:1px solid #444;padding:2px 4px;text-align:center}th{background:#eee;font-size:10.5px}'+css+'</style>'+body+'<script>setTimeout(function(){print()},500)<\/script>');w.document.close()}
function rsSch(){return esc(sg('am_ss')||SC||'')}
function rsRem(r){return r.res==='AB'?'गैरहजर':r.res==='NS'?'नाव कमी':r.res}
/* ---------- ग्रीन बुक ---------- */
function rsGb(){var rows=rsRows(0),M6=RSS.slice(0,6),b='';
 var head=function(){return'<tr><th>विषय</th>'+M6.map(function(s){var n=(s.t==='L'?2:3)+1;return'<th colspan="'+(s.t==='L'?3:4)+'">'+esc(s.n)+'</th>'}).join('')+'<th>एकूण गुण</th><th>शेकडा</th><th>शेरा</th></tr><tr><th>परीक्षा</th>'+M6.map(function(s){return s.t==='L'?'<th>लेखी</th><th>अंतर्गत</th><th>एकूण</th>':'<th>भाग १</th><th>भाग २</th><th>अंतर्गत</th><th>एकूण</th>'}).join('')+'<th></th><th></th><th></th></tr>'};
 rows.forEach(function(r,i){var st=r.st,sem=function(pf){var o='';M6.forEach(function(s){var d=rsMD(s.k,st.p);o+=rsHas(d)?rsPt(s,d,pf).map(function(x){return'<td>'+x+'</td>'}).join(''):'<td colspan="'+(s.t==='L'?3:4)+'"></td>'});return o},
  tot=function(){var o='';M6.forEach(function(s){var d=rsMD(s.k,st.p),c=rsCalc(s,d),n=s.t==='L'?3:4;o+=rsHas(d)?'<td colspan="'+n+'">'+c.tot+'</td>':'<td colspan="'+n+'"></td>'});return o},
  avg=function(){var o='';M6.forEach(function(s,j){var n=s.t==='L'?3:4;o+=r.any?'<td colspan="'+n+'"><b>'+r.m[j]+'</b></td>':'<td colspan="'+n+'"></td>'});return o},
  act=RSS.slice(6).map(function(s,j){return esc(s.n)+': <b>'+(r.act[j]||'')+'</b>'}).join(' &nbsp; ');
  var a=r.any;
  b+='<div class="gb"><div class="gi"><b>परीक्षा क्र.:</b> '+(i+1)+'<br><b>स्टुडंट आयडी (PEN):</b> '+esc(st.p)+'<br><b>रजि. नं.:</b> '+esc(st.gr||'')+'<br><b>नाव:</b> '+esc(st.n)+'<br><b>आईचे नाव:</b> '+esc(st.mo||'')+'<br><b>जन्म दि.:</b> '+esc(rsDt(st.b))+'<br><b>जात:</b> '+esc(st.k||'')+'<br><b>पत्ता:</b> '+esc(st.a||'')+'<br><b>मोबाईल:</b> '+esc(st.mb||'')+'</div><table class="gt">'+head()
   +'<tr><td>गुण</td>'+M6.map(function(s){var m=(s.t==='L')?[80,20,100]:[40,40,20,100];return m.map(function(x){return'<td>'+x+'</td>'}).join('')}).join('')+'<td>600</td><td>100</td><td></td></tr>'
   +'<tr><td>प्रथम (अ)</td>'+sem('a')+'<td></td><td></td><td></td></tr><tr><td>द्वितीय (ब)</td>'+sem('b')+'<td></td><td></td><td></td></tr>'
   +'<tr><td>अ+ब</td>'+tot()+'<td></td><td></td><td></td></tr><tr><td>सरासरी</td>'+avg()+'<td><b>'+(a?r.tot:'')+'</b></td><td><b>'+(a?r.pc.toFixed(1):'')+'</b></td><td><b>'+rsRem(r)+'</b></td></tr>'
   +'<tr><td style="text-align:left" colspan="'+(M6.reduce(function(n,s){return n+(s.t==='L'?3:4)},0)+4)+'">वार्षिक निकाल: <b>'+rsRem(r)+'</b> &nbsp;|&nbsp; श्रेणी: <b>'+r.gr+'</b> &nbsp;|&nbsp; क्रमांक: <b>'+r.rank+'</b> &nbsp;|&nbsp; '+act+'</td></tr></table></div>'});
 rsW('ग्रीन बुक','@page{size:A4 landscape;margin:8mm}.gb{display:flex;gap:6px;height:92mm;page-break-inside:avoid;margin-bottom:6px;font-size:10px}.gi{width:150px;border:1px solid #444;padding:4px;text-align:left;line-height:1.5}.gt{flex:1;font-size:10px}.gt td,.gt th{padding:1px 2px}','<h3 style="margin:0">संकलित वार्षिक निकाल नोंदपत्र '+esc(RSC.yr)+'</h3><p style="margin:2px 0 6px">'+rsSch()+' · इयत्ता '+RSC.cls+' · तुकडी '+esc(RSC.dv)+'</p>'+b)}
/* ---------- प्रगती पत्रक ---------- */
function rsPc(){var A=rsRows(0),S1=rsRows(1),b='',yr=RSC.yr,t=rsTN(),next=RSC.cls===9?'दहावी':'';
 var card=function(r,sem,i){var st=r.st,v=function(j){return r.any?r.m[j]:''},sub=['मराठी','हिंदी /संस्कृत','इंग्रजी','गणित','सा.विज्ञान','सामाजिक शास्त्रे'],
  g=function(j){var s=RSS[6+j],d=rsMD(s.k,st.p);if(!rsHas(d))return'';var c=rsCalc(s,d);return rsGr(sem?(s.t==='W'?c.a*2:c.a):c.avg)},
  mon=sem?['जून','जुलै','ऑगस्ट','सप्टें.','ऑक्टो.']:['नोव्हें.','डिसें.','जाने.','फेब्रु.','मार्च','एप्रिल'];
  return'<div class="pc"><div style="text-align:center;font-weight:700">'+rsSch()+'</div><div style="text-align:center;font-weight:700;margin:2px 0">विद्यार्थी प्रगती पत्रक – '+(sem?'प्रथम सत्र':'वार्षिक')+' निकाल '+esc(yr)+'</div>'
  +'<div style="text-align:left;margin:3px 0"><b>नाव:</b> '+esc(st.n)+'<br><b>इयत्ता:</b> '+RSC.cls+' &nbsp; <b>तुकडी:</b> '+esc(RSC.dv)+' &nbsp; <b>परीक्षा क्र.:</b> '+(i+1)+'</div>'
  +'<table style="width:100%"><tr><th>विषय</th><th>पैकी</th><th>प्राप्त</th></tr>'+sub.map(function(n,j){return'<tr><td style="text-align:left">'+n+'</td><td>100</td><td>'+v(j)+'</td></tr>'}).join('')+'<tr><td><b>एकूण गुण</b></td><td>600</td><td><b>'+(r.any?r.tot:'')+'</b></td></tr><tr><td><b>शेकडा गुण / श्रेणी</b></td><td></td><td><b>'+(r.any?r.pc.toFixed(1)+' / '+r.gr:'')+'</b></td></tr><tr><td><b>शेरा</b></td><td colspan="2"><b>'+rsRem(r)+'</b></td></tr></table>'
  +'<table style="width:100%;margin-top:3px"><tr><td style="text-align:left">आरोग्य व शारीरिक शिक्षण श्रेणी</td><td><b>'+g(0)+'</b></td></tr><tr><td style="text-align:left">स्काऊट गाईड श्रेणी</td><td><b>'+g(1)+'</b></td></tr><tr><td style="text-align:left">जलसुरक्षा श्रेणी</td><td><b>'+g(2)+'</b></td></tr></table>'
  +'<div style="text-align:left;margin-top:3px">शाळेतील महिनावार उपस्थिती</div><table style="width:100%"><tr><th>महिना</th>'+mon.map(function(x){return'<th>'+x+'</th>'}).join('')+'</tr><tr><td>कामाचे दिवस</td>'+mon.map(function(){return'<td>&nbsp;</td>'}).join('')+'</tr><tr><td>हजर दिवस</td>'+mon.map(function(){return'<td>&nbsp;</td>'}).join('')+'</tr></table>'
  +(sem?'':'<div style="text-align:left;margin-top:3px">पुढील वर्षाची इयत्ता: <b>'+next+'</b> &nbsp; तुकडी: ______ &nbsp; शाळा सुरू होण्याची तारीख: __________</div>')
  +'<div style="display:flex;justify-content:space-between;margin-top:16px"><span>वर्गशिक्षक<br><small>'+esc(t.ct||'')+'</small></span><span>मुख्याध्यापक<br><small>'+esc(t.hm||'')+'</small></span></div></div>'};
 A.forEach(function(r,i){b+='<div class="pp">'+card(S1[i],1,i)+card(r,0,i)+'</div>'});
 rsW('प्रगती पत्रक','@page{size:A4 landscape;margin:8mm}.pp{display:flex;gap:10px;height:190mm;page-break-after:always}.pc{flex:1;border:1px solid #444;padding:6px;font-size:11px;text-align:center}',b||'<p>विद्यार्थी नाहीत</p>')}
/* ---------- गोषवारा ---------- */
function rsCt(k){k=String(k||'').toUpperCase().replace(/[\s.]/g,'');if(k==='SC')return 1;if(k==='ST')return 2;if(/^(VJA|VJ|NTB|NTC|NTD|DTA|VJNT)$/.test(k))return 3;if(k==='SBC')return 4;if(k==='OBC')return 5;return 6}
function rsGo(){var rows=rsRows(0),CN=['अनुसूचित जाती','अनुसूचित जमाती','भज / विज','विशेष मागासवर्ग','इतर मागास','बिगर मागासवर्ग'],t=rsTN(),
 z=function(){return{en:[0,0],pr:[0,0],ab:[0,0],ns:[0,0],pa:[0,0],fa:[0,0]}},T=[1,2,3,4,5,6].map(z),tot=z(),noMark=0;
 rows.forEach(function(r){var c=T[rsCt(r.st.k)-1],gi=r.st.g==='F'?1:0,add=function(key){c[key][gi]++;tot[key][gi]++};add('en');
  if(r.res==='NS')add('ns');else if(r.res==='AB')add('ab');else{add('pr');if(r.res==='पात्र')add('pa');else if(r.res==='अपात्र')add('fa');else noMark++}});
 var line=function(n,c){var o='<tr><td style="text-align:left">'+n+'</td>';['en','pr','ab','ns','pa','fa'].forEach(function(k){o+='<td>'+c[k][0]+'</td><td>'+c[k][1]+'</td><td><b>'+(c[k][0]+c[k][1])+'</b></td>'});return o+'</tr>'},
 hd='<tr><th rowspan="2">प्रवर्ग</th>'+['एकूण पट','परीक्षेस उपस्थित','गैरहजर','नाव कमी','उत्तीर्ण','अनुत्तीर्ण'].map(function(x){return'<th colspan="3">'+x+'</th>'}).join('')+'</tr><tr>'+[0,1,2,3,4,5].map(function(){return'<th>मुले</th><th>मुली</th><th>एकूण</th>'}).join('')+'</tr>',
 tb=hd+T.map(function(c,i){return line(CN[i],c)}).join('')+line('<b>एकूण</b>',tot),
 pa=tot.pa[0]+tot.pa[1],fa=tot.fa[0]+tot.fa[1],pc=pa+fa?Math.round(pa*1000/(pa+fa))/10:0;
 /* विषयनिहाय उत्तीर्ण प्रतिशत */
 var sp=RSS.map(function(s,j){var n=0,p=0;RSC.ST.forEach(function(st){if(rsStat(st.p))return;var d=rsMD(s.k,st.p);if(!rsHas(d))return;n++;if(rsCalc(s,d).pt==='पात्र')p++});return'<tr><td>'+(j+1)+'</td><td style="text-align:left">'+esc(s.n)+'</td><td>'+(n?Math.round(p*1000/n)/10+'%':'')+'</td><td style="text-align:left">'+esc(t[s.k]||'')+'</td></tr>'}).join('');
 /* पहिले ३ */
 var top=function(list){return list.filter(function(r){return r.res==='पात्र'}).sort(function(a,b){return b.pc-a.pc}).slice(0,3).map(function(r,i){return'<tr><td>'+(i+1)+'</td><td style="text-align:left">'+esc(r.st.n)+'</td><td>'+r.tot+'</td><td>'+r.pc.toFixed(1)+'%</td><td>'+r.gr+'</td></tr>'}).join('')||'<tr><td colspan="5">—</td></tr>'},
 th='<tr><th>क्र.</th><th>विद्यार्थ्याचे नाव</th><th>गुण</th><th>टक्केवारी</th><th>श्रेणी</th></tr>',
 bk=rows.filter(function(r){return rsCt(r.st.k)<6}),
 body='<h3 style="margin:0;text-align:center">वार्षिक संकलित निकालपत्रक '+esc(RSC.yr)+'</h3><p style="text-align:center;margin:2px 0 8px">'+rsSch()+' · इयत्ता '+RSC.cls+' · तुकडी '+esc(RSC.dv)+'</p><table style="width:100%;font-size:11px">'+tb+'</table><p><b>वर्गाचा शेकडा निकाल: '+pc+'%</b> &nbsp; (पात्र '+pa+', अपात्र '+fa+', गैरहजर '+(tot.ab[0]+tot.ab[1])+', नाव कमी '+(tot.ns[0]+tot.ns[1])+(noMark?', गुण न भरलेले '+noMark:'')+')</p>'
  +'<div style="display:flex;gap:14px"><div style="flex:1"><b>एकूण विद्यार्थी – पहिले ३</b><table style="width:100%">'+th+top(rows)+'</table><b>मागास विद्यार्थी – पहिले ३</b><table style="width:100%">'+th+top(bk)+'</table></div><div style="flex:1"><b>विषयनिहाय उत्तीर्ण प्रतिशत</b><table style="width:100%"><tr><th>क्र.</th><th>विषय</th><th>उत्तीर्ण %</th><th>विषय शिक्षक</th></tr>'+sp+'</table></div></div>'
  +'<div style="display:flex;justify-content:space-between;margin-top:40px"><span>वर्गशिक्षक<br><small>'+esc(t.ct||'')+'</small></span>'+(t.sp?'<span>पर्यवेक्षक<br><small>'+esc(t.sp)+'</small></span>':'')+(t.dh?'<span>उपमुख्याध्यापक<br><small>'+esc(t.dh)+'</small></span>':'')+'<span>मुख्याध्यापक<br><small>'+esc(t.hm||'')+'</small></span></div>';
 var h='<button class="g" onclick="rsMenu()">← मागे</button>'+shPgt('📑','गोषवारा – '+RSC.cls+esc(RSC.dv))+'<div class="w"><table style="font-size:11px">'+tb+'</table></div><div class="card"><b>वर्गाचा शेकडा निकाल: '+pc+'%</b><br>पात्र '+pa+' · अपात्र '+fa+' · गैरहजर '+(tot.ab[0]+tot.ab[1])+' · नाव कमी '+(tot.ns[0]+tot.ns[1])+(noMark?' · गुण न भरलेले '+noMark:'')+'</div><button onclick="rsGoP()" style="width:100%">🖨️ छापा</button>';window.RSGB=body;X.innerHTML=h}
function rsGoP(){rsW('गोषवारा','@page{size:A4 landscape;margin:10mm}',window.RSGB)}
