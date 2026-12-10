/* शिष्यवृत्ती सराव OMR तपासणी – शाळा लॉगिन (इ. 4 थी व 7 वी). school.html: X, api, esc, home. नावे om/OM ने सुरू. ES5 */
var OM={cls:4,med:'mr',pid:'',mode:'a',set:'A',pen:'',st:[],rs:[],idx:{},pp:{},key:null,ans:[],q:0,tab:'e'};
var OMSN=['A','B','C','D'];
function omMed(){return OM.med==='kn'?'data/papers_kn/':'data/papers/'}
function omUi(){X.innerHTML='<p class="m">लोड होत आहे…</p>';api('/api/s/omrls',{}).then(function(j){if(!j||!j.ok){X.innerHTML='<button class="g" onclick="home()">← मागे</button><div class="card"><p>लोड झाले नाही.</p></div>';return}OM.st=j.st||[];OM.rs=j.rs||[];omIdx(function(){omDraw()})})}
function omIdx(cb){var k=OM.med;if(OM.idx[k])return cb();fetch(omMed()+'index.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(d){OM.idx[k]=d;cb()}).catch(function(){alert('पेपरची यादी मिळाली नाही.');cb()})}
function omPapers(){var d=OM.idx[OM.med]||{};return (d['SCH'+OM.cls]||[]).filter(function(x){return /^[pq][me]\d{2}$/.test(x.id)})}
function omSel(id,opts,cur,fn){return '<select id="'+id+'" onchange="'+fn+'" style="width:100%;padding:12px;font:inherit;border:1px solid #cbd5e1;border-radius:8px;margin:2px 0 8px">'+opts.map(function(o){return '<option value="'+esc(o[0])+'"'+(String(o[0])===String(cur)?' selected':'')+'>'+esc(o[1])+'</option>'}).join('')+'</select>'}
function omChip(t,on,fn){return '<button class="'+(on?'':'g')+'" style="flex:1;margin:0;padding:12px 0;font-weight:800" onclick="'+fn+'">'+t+'</button>'}
function omHas(pen){var pp=OM.pid+'#'+OM.mode;return OM.rs.some(function(r){return r.pen===pen&&r.paper===pp})}
function omDraw(){
 var P=omPapers();if(P.length&&!P.some(function(x){return x.id===OM.pid}))OM.pid=P[0].id;
 var cur=P.filter(function(x){return x.id===OM.pid})[0],S=cur&&cur.s||['विषय १','विषय २'];
 var stu=OM.st.filter(function(x){return x.c===OM.cls});if(!stu.some(function(x){return x.pen===OM.pen}))OM.pen=stu.length?stu[0].pen:'';
 var h='<button class="g" onclick="home()">← मागे</button><div class="card"><h2>📝 सराव OMR तपासणी</h2><div style="display:flex;gap:8px;margin-bottom:8px">'+omChip('✍ उत्तरे भरा',OM.tab==='e',"OM.tab='e';omDraw()")+omChip('📋 निकाल यादी',OM.tab==='l',"OM.tab='l';omDraw()")+'</div></div>';
 if(OM.tab==='l'){X.innerHTML=h+omListHtml();return}
 h+='<div class="card"><b>वर्ग</b><div style="display:flex;gap:8px;margin:4px 0 8px">'+omChip('इ. ४ थी',OM.cls===4,'omSet(\'cls\',4)')+omChip('इ. ७ वी',OM.cls===7,'omSet(\'cls\',7)')+'</div>'
  +'<b>माध्यम</b><div style="display:flex;gap:8px;margin:4px 0 8px">'+omChip('मराठी',OM.med==='mr',"omSet('med','mr')")+omChip('कन्नड',OM.med==='kn',"omSet('med','kn')")+'</div>'
  +'<b>प्रश्नपत्रिका</b>'+omSel('omp',P.map(function(x){return [x.id,x.t]}),OM.pid,"omSet('pid',this.value)")
  +'<b>विषय (छापताना जसे निवडले तसे)</b>'+omSel('omm',[['a','दोन्ही विषय एकत्र ('+(cur?cur.n:75)+' प्रश्न)'],['0',S[0]],['1',S[1]]],OM.mode,"omSet('mode',this.value)")
  +'<b>संच (OMR वर रंगवलेला)</b><div style="display:flex;gap:8px;margin:4px 0 8px">'+OMSN.map(function(c){return omChip(c,OM.set===c,"omSet('set','"+c+"')")}).join('')+'</div>'
  +'<b>विद्यार्थी</b>'+(stu.length?omSel('omst',stu.map(function(x){return [x.pen,(omHas(x.pen)?'✔ ':'')+x.d+' · '+x.n]}),OM.pen,"OM.pen=this.value"):'<p class="m">या वर्गात विद्यार्थी नाहीत.</p>')
  +(stu.length?'<button onclick="omStart()">✍ उत्तरे टाईप करून भरा</button><button class="g" onclick="omScanStart()">📷 OMR चा फोटो काढून तपासा</button>':'')+'</div>';
 X.innerHTML=h}
function omSet(k,v){OM[k]=v;if(k==='cls'||k==='med'){OM.pid='';OM.key=null;if(k==='med'){omIdx(omDraw);return}}omDraw()}
/* ---- उत्तरसूची (छापलेल्या संचाप्रमाणेच) ---- */
function omLoadFig(cb){var kn=OM.med==='kn'&&OM.cls===4,need=function(f,ok,next){if(ok())return next();var s=document.createElement('script');s.src=f;s.onload=s.onerror=function(){next()};document.head.appendChild(s)};
 need('schfig.js?v=15',function(){return !!window.SCHFIG},function(){need('schfigkn.js?v=4',function(){return !kn||!!window.SCHFIGKN},cb)})}
function omShuf(a,seed){a=a.slice();var x=seed;for(var j=a.length-1;j>0;j--){x=(x*1103515245+12345)&0x7fffffff;var r=x%(j+1),t=a[j];a[j]=a[r];a[r]=t}return a}
function omSetK(qs,k){if(!k)return qs.slice();var B=[],i=0;while(i<qs.length){var q=qs[i],j=i+1;if(q.ps){while(j<qs.length&&qs[j].ps===q.ps)j++}B.push(qs.slice(i,j));i=j}
 var o=[];omShuf(B,k*37+11).forEach(function(b){b.forEach(function(q){o.push(q)})});return o}
function omFig(sn,g,u){var o=SCHFIG.make;
 if(OM.med==='kn'&&OM.cls===4){var E=sn==='तृतीय भाषा (इंग्रजी)',I=sn==='बुद्धिमत्ता चाचणी'||sn==='गणित';if(!E&&!I&&sn!=='प्रथम भाषा (मराठी)')return null;
  if(I){var K=window.SCHFIGKN;if(!K)return null;var out=null,t=0;while(!out&&t<10){t++;var r=[];try{r=o.call(SCHFIG,4,sn,g,u,1)||[]}catch(e){r=[]}
   r.forEach(function(q){if(out)return;var a=K.tx(q.q),b=q.e?K.tx(q.e):'',f=q.f?K.svg(q.f):'',os=q.o.map(K.opt);if(a==null||b==null||f==null||os.indexOf(null)>=0)return;out=q})}return out}}
 if(OM.med==='kn'&&OM.cls===7)return null;
 var r2=null;try{r2=o.call(SCHFIG,4,sn,g,u,1)[0]}catch(e){}return r2||null}
function omKey(cb){var P=omPapers().filter(function(x){return x.id===OM.pid})[0];if(!P)return cb(null);
 var ck=OM.med+OM.pid+OM.mode+OM.set;if(OM.key&&OM.key.ck===ck)return cb(OM.key);
 var go=function(d){omLoadFig(function(){var ks=OM.mode==='a'?[0,1]:[+OM.mode],kk=OMSN.indexOf(OM.set),a=[],sub=[];
  ks.forEach(function(k){var s=d.subs[k],L=[];if(window.SCHSEED)SCHSEED.on(OM.pid+'|'+k);
   try{s.q.forEach(function(q){if(q.fg){var gq=omFig(s.n,q.fg[0],q.fg[1]);if(!gq)return;L.push({a:gq.a,ps:''});return}L.push({a:q.a,ps:q.ps||(q.p&&s.ps?s.ps[q.p]:'')})})}finally{if(window.SCHSEED)SCHSEED.off()}
   var Z=omSetK(L,kk);sub.push([s.n,a.length,Z.length]);Z.forEach(function(q){a.push(q.a+1)})});
  OM.key={ck:ck,a:a,sub:sub};cb(OM.key)})};
 if(OM.pp[OM.med+OM.pid])return go(OM.pp[OM.med+OM.pid]);
 fetch(P.f,{cache:'no-cache'}).then(function(r){return r.json()}).then(function(d){OM.pp[OM.med+OM.pid]=d;go(d)}).catch(function(){alert('प्रश्नपत्रिका मिळाली नाही.');cb(null)})}
/* ---- उत्तरे टाईप करून भरणे ---- */
function omStu(){return OM.st.filter(function(x){return x.pen===OM.pen})[0]||{n:'',d:''}}
function omStart(){if(!OM.pid||!OM.pen)return;X.innerHTML='<p class="m">उत्तरसूची तयार होत आहे…</p>';omKey(function(k){if(!k){omDraw();return}
 var pp=OM.pid+'#'+OM.mode,old=OM.rs.filter(function(r){return r.pen===OM.pen&&r.paper===pp})[0];
 OM.ans=[];for(var i=0;i<k.a.length;i++)OM.ans.push(old&&old.ans.length===k.a.length?+old.ans.charAt(i):0);OM.q=0;OM.res=0;omQ()})}
function omPal(k){var h='<div style="display:grid;grid-template-columns:repeat(8,1fr);gap:4px;margin-top:10px">';OM.ans.forEach(function(a,i){var cur=i===OM.q;h+='<button class="'+(a?'':'g')+'" style="margin:0;padding:8px 0;font-size:13px;'+(cur?'outline:3px solid #f59e0b;':'')+'" onclick="OM.q='+i+';omQ()">'+(i+1)+'</button>'});return h+'</div>'}
function omQ(){var k=OM.key,n=k.a.length,i=OM.q,st=omStu(),sb='';k.sub.forEach(function(s){if(i>=s[1]&&i<s[1]+s[2])sb=s[0]});var done=OM.ans.filter(function(a){return a}).length;
 var btn=function(v,t){return '<button class="'+(OM.ans[i]===v?'':'g')+'" style="margin:0;padding:22px 0;font-size:26px;font-weight:800" onclick="omAns('+v+')">'+t+'</button>'};
 X.innerHTML='<button class="g" onclick="omDraw()">← मागे</button><div class="card"><small class="m">'+esc(st.d+' · '+st.n)+' · संच '+OM.set+'</small><div style="font-weight:700">'+esc(sb)+'</div><div style="font-size:34px;font-weight:800;margin:6px 0">प्रश्न '+(i+1)+' / '+n+'</div><small class="m">भरलेले: '+done+' / '+n+'</small>'
  +'<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:12px 0 8px">'+btn(1,'1')+btn(2,'2')+btn(3,'3')+btn(4,'4')+'</div><button class="'+(OM.ans[i]===0?'':'g')+'" style="width:100%" onclick="omAns(0)">— रिकामे / अवैध (एकापेक्षा जास्त रंगवलेले)</button>'
  +'<div style="display:flex;gap:8px;margin-top:8px"><button class="g" style="flex:1;margin:0" onclick="omGo(-1)">◀ मागील</button><button class="g" style="flex:1;margin:0" onclick="omGo(1)">पुढील ▶</button></div>'+omPal()
  +'<button style="width:100%;margin-top:12px" onclick="omCheck()">✅ तपासा</button></div>'}
function omAns(v){OM.ans[OM.q]=v;if(OM.q<OM.ans.length-1)OM.q++;omQ();window.scrollTo(0,0)}
function omGo(d){OM.q=Math.max(0,Math.min(OM.ans.length-1,OM.q+d));omQ()}
function omScore(ans){var k=OM.key,sc=0,wr=[],sub=k.sub.map(function(s){return [s[0],0,s[2]]});ans.forEach(function(a,i){if(a&&a===k.a[i]){sc++;k.sub.forEach(function(s,z){if(i>=s[1]&&i<s[1]+s[2])sub[z][1]++})}else wr.push(i+1)});return {sc:sc,tot:ans.length,sub:sub,wr:wr}}
function omCheck(){var r=omScore(OM.ans),st=omStu(),blank=OM.ans.filter(function(a){return !a}).length;OM.res=r;
 X.innerHTML='<button class="g" onclick="omQ()">← उत्तरे पाहा / बदला</button><div class="card"><small class="m">'+esc(st.d+' · '+st.n)+'</small><div style="font-size:42px;font-weight:800;margin:6px 0">'+r.sc+' / '+r.tot+'</div>'
  +r.sub.map(function(s){return '<div>'+esc(s[0])+': <b>'+s[1]+' / '+s[2]+'</b></div>'}).join('')+'<p class="m">न सोडवलेले / अवैध: '+blank+'</p><p class="m">चुकलेले प्रश्न क्र.: '+(r.wr.length?r.wr.join(', '):'—')+'</p><button onclick="omSave()">💾 जतन करा</button></div>'}
function omSave(){var r=OM.res,pp=OM.pid+'#'+OM.mode,as=OM.ans.join('');api('/api/s/omrsave',{pen:OM.pen,paper:pp,st:OM.set,ans:as,sc:r.sc,tot:r.tot,sub:r.sub}).then(function(j){if(!j||!j.ok){alert('जतन झाले नाही. पुन्हा प्रयत्न करा.');return}
  OM.rs=OM.rs.filter(function(x){return !(x.pen===OM.pen&&x.paper===pp)});OM.rs.push({pen:OM.pen,paper:pp,st:OM.set,ans:as,sc:r.sc,tot:r.tot,sub:JSON.stringify(r.sub),upd:new Date().toISOString()});
  var L=OM.st.filter(function(x){return x.c===OM.cls}),i=L.map(function(x){return x.pen}).indexOf(OM.pen);if(i>=0&&i<L.length-1)OM.pen=L[i+1].pen;OM.tab='e';omDraw();window.scrollTo(0,0)})}
/* ---- निकाल यादी ---- */
function omPN(pp){var id=pp.split('#')[0],m=pp.split('#')[1],t=id;['mr','kn'].forEach(function(md){var d=OM.idx[md];if(d)['SCH4','SCH7'].forEach(function(c){(d[c]||[]).forEach(function(x){if(x.id===id)t=x.t})})});return t.replace(/^सराव प्रश्नपत्रिका /,'').replace(/ ·.*/,'')+(m==='a'?'':(m==='0'?' (विषय १)':' (विषय २)'))}
function omListHtml(){var nm={};OM.st.forEach(function(x){nm[x.pen]=x});var L=OM.rs.map(function(r){var s=nm[r.pen]||{n:r.pen,d:'',c:''};return {s:s,r:r}}).sort(function(a,b){return (a.s.c-b.s.c)||String(a.s.d).localeCompare(String(b.s.d))||String(a.s.n).localeCompare(String(b.s.n),'mr')});
 if(!L.length)return '<div class="card"><p class="m">अजून कोणतेही निकाल भरलेले नाहीत.</p></div>';
 return '<div class="card"><button class="g" onclick="omCsv()">⬇ CSV (Excel)</button></div><div class="card" style="padding:6px 10px">'+L.map(function(x){var r=x.r,sb='';try{sb=JSON.parse(r.sub).map(function(s){return esc(s[0])+' '+s[1]+'/'+s[2]}).join(' · ')}catch(e){}
  return '<div style="display:flex;gap:8px;align-items:center;padding:8px 0;border-bottom:1px solid #ddd;text-align:left"><div style="flex:1"><b>'+esc(x.s.n)+'</b><br><small class="m">इ.'+x.s.c+' '+esc(x.s.d)+' · '+esc(omPN(r.paper))+' · संच '+esc(r.st)+'<br>'+sb+'</small></div><div style="font-size:20px;font-weight:800">'+r.sc+'/'+r.tot+'</div><button class="g" style="margin:0;padding:6px 10px" onclick="omDel(\''+r.pen+'\',\''+r.paper+'\')">🗑</button></div>'}).join('')+'</div>'}
function omDel(pen,pp){if(!confirm('हा निकाल काढायचा?'))return;api('/api/s/omrdel',{pen:pen,paper:pp}).then(function(j){if(j&&j.ok){OM.rs=OM.rs.filter(function(x){return !(x.pen===pen&&x.paper===pp)});omDraw()}})}
function omCsv(){var nm={};OM.st.forEach(function(x){nm[x.pen]=x});var q=function(v){return '"'+String(v==null?'':v).replace(/"/g,'""')+'"'},o=[['इयत्ता','तुकडी','विद्यार्थी','PEN','प्रश्नपत्रिका','संच','गुण','एकूण','विषयनिहाय'].map(q).join(',')];
 OM.rs.forEach(function(r){var s=nm[r.pen]||{n:'',d:'',c:''},sb='';try{sb=JSON.parse(r.sub).map(function(z){return z[0]+' '+z[1]+'/'+z[2]}).join(' | ')}catch(e){}o.push([s.c,s.d,s.n,r.pen,omPN(r.paper),r.st,r.sc,r.tot,sb].map(q).join(','))});
 var a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['﻿'+o.join('\n')],{type:'text/csv;charset=utf-8'}));a.download='omr_nikal.csv';document.body.appendChild(a);a.click();a.remove()}
function omScanStart(){alert('फोटो स्कॅन लवकरच जोडले जाईल.')}
