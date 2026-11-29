/* दिव्यांग (CWSN) विद्यार्थी: data/cwsn_2026-27.json – शाळा लॉगिन (स्वतःची शाळा) व KP/BEO/AEO (केंद्र/तालुका) */
var CWI={1:'अंध',2:'अल्पदृष्टी',3:'कर्णबधिर',4:'वाचा व भाषा दोष',5:'अस्थिव्यंग',6:'मानसिक आजार',7:'विशिष्ट अध्ययन अक्षमता',8:'मेंदूचा पक्षाघात',9:'स्वमग्नता',10:'बहुविकलांग',11:'कुष्ठरोगमुक्त',12:'बुटकेपणा',13:'बौद्धिक अक्षमता',14:'स्नायूंची विकृती',15:'चेतासंस्थेचे दीर्घ आजार',16:'मल्टिपल स्क्लेरोसिस',17:'थॅलेसेमिया'};
var CWR=[],CWS={},CWF={u:'',i:'',c:'',q:''},CWYR='';
function cwO(){return typeof LB!=='undefined'}
function cwE(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function cwBack(){if(cwO()){TAB='H';draw()}else home()}
function cwUi(){X.innerHTML='<p class="m">⏳ लोड होत आहे…</p>';
 api(cwO()?'/api/o/cwsn':'/api/s/cwsn',{}).then(function(j){
  if(!j||!j.ok){X.innerHTML=(cwO()?hdr():'')+'<div class="card"><p class="er">लोड झाले नाही.</p><button onclick="cwBack()">मागे</button></div>';return}
  CWYR=j.yr;CWR=[];CWS=j.sch||{};
  if(cwO()){(j.rows||[]).forEach(function(e){e[1].forEach(function(r){CWR.push([e[0]].concat(r))})})}
  else{var u='_';CWS={_:[typeof SC!=='undefined'?SC:'']};(j.rows||[]).forEach(function(r){CWR.push([u].concat(r))})}
  /* CWR: [udise,pen,name,g,cls,sec,imp] */
  CWF={u:'',i:'',c:'',q:''};cwDraw()})}
function cwRows(){var q=CWF.q.toLowerCase();return CWR.filter(function(r){return(!CWF.u||r[0]===CWF.u)&&(!CWF.i||String(r[6])===CWF.i)&&(!CWF.c||String(r[4])===CWF.c)&&(!q||(r[2].toLowerCase().indexOf(q)>=0||r[1].indexOf(q)>=0))})}
function cwSn(u){var s=CWS[u];return s&&s[0]?s[0]:u}
function cwDraw(){var all=CWR,R=cwRows(),m=0,f=0,I={},U={},C={};
 R.forEach(function(r){if(r[3]==='M')m++;else if(r[3]==='F')f++;I[r[6]]=(I[r[6]]||0)+1;U[r[0]]=1});
 all.forEach(function(r){C[r[4]]=1});
 var uo=Object.keys(all.reduce(function(a,r){a[r[0]]=1;return a},{})).sort(function(a,b){return cwSn(a).localeCompare(cwSn(b),'mr')}),
 io=Object.keys(CWI).filter(function(k){return all.some(function(r){return String(r[6])===k})}),
 co=Object.keys(C).sort(function(a,b){return (+a||0)-(+b||0)}),
 sel=function(id,cur,opts,ph){return '<select id="'+id+'" onchange="cwSet()" style="margin:0;flex:1;min-width:0;width:100%;padding:10px;border-radius:12px;border:1px solid #cbd5e1;font-size:14px;background:#fff">'+'<option value="">'+ph+'</option>'+opts.map(function(o){return '<option value="'+o[0]+'"'+(String(cur)===String(o[0])?' selected':'')+'>'+cwE(o[1])+'</option>'}).join('')+'</select>'},
 h=(cwO()?hdr():'')+'<div class="card"><div style="display:flex;gap:6px"><button class="g" onclick="cwBack()">← मागे</button><button class="g" onclick="cwCsv()">⬇ CSV</button></div>'
 +'<h3 style="margin:10px 0 2px">♿ दिव्यांग (CWSN) विद्यार्थी '+cwE(CWYR)+'</h3><p class="m" style="margin:0 0 8px">स्रोत: शासकीय CWSN यादी (UDISE+)</p>'
 +'<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:8px">'
 +[['एकूण',R.length,'#7c3aed'],['मुले',m,'#2563eb'],['मुली',f,'#db2777'],['शाळा',Object.keys(U).length,'#0f766e']].map(function(x){return '<div style="background:'+x[2]+';color:#fff;border-radius:12px;padding:8px 4px;text-align:center"><div style="font-size:20px;font-weight:900">'+x[1]+'</div><div style="font-size:11px;font-weight:700">'+x[0]+'</div></div>'}).join('')+'</div>'
 +(cwO()?'<div style="display:flex;gap:6px;margin-bottom:6px">'+sel('cwu',CWF.u,uo.map(function(u){return[u,cwSn(u)]}),'सर्व शाळा')+'</div>':'')
 +'<div style="display:flex;gap:6px;margin-bottom:6px">'+sel('cwi',CWF.i,io.map(function(k){return[k,CWI[k]]}),'सर्व प्रकार')+sel('cwc',CWF.c,co.map(function(c){return[c,'इयत्ता '+c]}),'सर्व इयत्ता')+'</div>'
 +'<input id="cwq" placeholder="नाव / PEN शोधा" value="'+cwE(CWF.q)+'" oninput="cwQ()" style="margin:0 0 8px">'
 +'<div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px">'+Object.keys(I).sort(function(a,b){return I[b]-I[a]}).map(function(k){return '<span style="background:#f3e8ff;color:#6b21a8;border-radius:99px;padding:3px 9px;font-size:11px;font-weight:800">'+cwE(CWI[k]||k)+' · '+I[k]+'</span>'}).join('')+'</div></div>'
 +'<div id="cwl"></div>';
 X.innerHTML=h;cwList()}
function cwSet(){CWF.u=(document.getElementById('cwu')||{}).value||'';CWF.i=document.getElementById('cwi').value;CWF.c=document.getElementById('cwc').value;CWF.q=document.getElementById('cwq').value;cwDraw()}
function cwQ(){CWF.q=document.getElementById('cwq').value;cwList()}
function cwList(){var R=cwRows(),e=document.getElementById('cwl');if(!e)return;
 if(!R.length){e.innerHTML='<div class="card"><p class="m">या निवडीसाठी कोणताही विद्यार्थी नाही.</p></div>';return}
 var g={},o=[];R.forEach(function(r){if(!g[r[0]]){g[r[0]]=[];o.push(r[0])}g[r[0]].push(r)});
 o.sort(function(a,b){return cwSn(a).localeCompare(cwSn(b),'mr')});
 e.innerHTML=o.map(function(u){return '<div class="card" style="padding:10px"><div style="font-weight:900;color:#0f766e;margin-bottom:6px">🏫 '+cwE(cwSn(u))+' <span class="m">('+g[u].length+')</span></div>'
  +g[u].map(function(r){return '<div style="display:flex;gap:8px;align-items:center;padding:7px 0;border-top:1px solid #e5e7eb"><div style="flex:1;min-width:0"><div style="font-weight:800">'+(r[3]==='F'?'👧':r[3]==='M'?'👦':'🧒')+' '+cwE(r[2])+'</div><div class="m" style="font-size:11px">PEN '+cwE(r[1])+' · इयत्ता '+cwE(r[4])+(r[5]?'-'+cwE(r[5]):'')+'</div></div><span style="background:#f3e8ff;color:#6b21a8;border-radius:10px;padding:3px 8px;font-size:11px;font-weight:800;text-align:center;max-width:42%">'+cwE(CWI[r[6]]||r[6])+'</span></div>'}).join('')+'</div>'}).join('')}
function cwCsv(){var R=cwRows(),l=[['शाळा','UDISE','PEN','नाव','लिंग','इयत्ता','तुकडी','दिव्यांग प्रकार']];
 R.forEach(function(r){l.push([cwSn(r[0]),r[0],r[1],r[2],r[3]==='F'?'मुलगी':r[3]==='M'?'मुलगा':'',r[4],r[5],CWI[r[6]]||r[6]])});
 var t='﻿'+l.map(function(a){return a.map(function(c){return '"'+String(c).replace(/"/g,'""')+'"'}).join(',')}).join('\r\n'),
 a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv'}));a.download='CWSN_'+CWYR+'.csv';document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},500)}
