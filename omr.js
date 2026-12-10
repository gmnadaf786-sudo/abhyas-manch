/* शिष्यवृत्ती सराव OMR तपासणी – शाळा लॉगिन (इ. 4 थी व 7 वी). school.html: X, api, esc, home. नावे om/OM ने सुरू. ES5 */
var OM={cls:4,med:'mr',pid:'',mode:'a',set:'A',pen:'',st:[],rs:[],idx:{},pp:{},key:null,ans:[],q:0,tab:'e'};
var OMSN=['A','B','C','D'];
/* दोन्ही ठिकाणी चालते: शाळा लॉगिन (school.html: X, api, esc) व शिक्षक लॉगिन (index.html: m, sx, सत्र टोकन) */
function omTch(){return typeof schPapers==='function'||typeof schCls==='function'}
function OMX(){return typeof X!=='undefined'&&X?X:m}
if(typeof esc!=='function')window.esc=function(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
function omApi(a,b){b=b||{};if(!omTch())return api('/api/s/'+a,b);var t='';try{t=sessionStorage.getItem('am_t')||''}catch(e){}b.token=t;return fetch('/api/t/'+a,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)}).then(function(r){return r.json()}).catch(function(){return null})}
function omBack(){if(omTch()&&OM.back){eval(OM.back);return}home()}
function omOpenT(i,si){var d=SCHPI['SCH'+schCls()][i];OM.cls=schCls();OM.med=schKn()?'kn':'mr';OM.pid=d.id;OM.mode=si<0?'a':String(si);OM.back='schPaperRun('+i+','+si+')';OM.tab='e';OM.key=null;OM.idx={};omUi()}
function omMed(){return OM.med==='kn'?'data/papers_kn/':'data/papers/'}
function omUi(){OMX().innerHTML='<p class="m">लोड होत आहे…</p>';omApi('omrls',{}).then(function(j){if(!j||!j.ok){OMX().innerHTML='<button class="g" onclick="omBack()">← मागे</button><div class="card"><p>लोड झाले नाही.</p><p class="m">'+(!j?'सर्व्हरशी संपर्क झाला नाही किंवा नवी आवृत्ती अजून आली नाही. १-२ मिनिटांनी पान रिफ्रेश करून पुन्हा प्रयत्न करा.':j.e==='auth'?'सत्र संपले आहे. पुन्हा लॉगिन करा.':'त्रुटी: '+esc(j.e||'?'))+'</p></div>';return}OM.st=j.st||[];OM.rs=j.rs||[];omIdx(function(){omDraw()})})}
function omIdx(cb){var k=OM.med;if(OM.idx[k])return cb();fetch(omMed()+'index.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(d){OM.idx[k]=d;cb()}).catch(function(){alert('पेपरची यादी मिळाली नाही.');cb()})}
function omPapers(){var d=OM.idx[OM.med]||{};return (d['SCH'+OM.cls]||[]).filter(function(x){return /^[pq][me]\d{2}$/.test(x.id)})}
function omSel(id,opts,cur,fn){return '<select id="'+id+'" onchange="'+fn+'" style="width:100%;padding:12px;font:inherit;border:1px solid #cbd5e1;border-radius:8px;margin:2px 0 8px">'+opts.map(function(o){return '<option value="'+esc(o[0])+'"'+(String(o[0])===String(cur)?' selected':'')+'>'+esc(o[1])+'</option>'}).join('')+'</select>'}
function omChip(t,on,fn){return '<button class="'+(on?'':'g')+'" style="flex:1;margin:0;padding:12px 0;font-weight:800" onclick="'+fn+'">'+t+'</button>'}
function omHas(pen){var pp=OM.pid+'#'+OM.mode;return OM.rs.some(function(r){return r.pen===pen&&r.paper===pp})}
function omDraw(){
 var P=omPapers();if(P.length&&!P.some(function(x){return x.id===OM.pid}))OM.pid=P[0].id;
 var cur=P.filter(function(x){return x.id===OM.pid})[0],S=cur&&cur.s||['विषय १','विषय २'];
 var stu=OM.st.filter(function(x){return x.c===OM.cls});if(!stu.some(function(x){return x.pen===OM.pen}))OM.pen=stu.length?stu[0].pen:'';
 if(omTch())toolHead('📝 OMR तपासणी','इयत्ता '+OM.cls,OM.back||'schPapers()');
 var h=(omTch()?'':'<button class="g" onclick="omBack()">← मागे</button>')+'<div class="card"><h2>📝 सराव OMR तपासणी</h2><div style="display:flex;gap:8px;margin-bottom:8px">'+omChip('✍ उत्तरे भरा',OM.tab==='e',"OM.tab='e';omDraw()")+omChip('📋 निकाल यादी',OM.tab==='l',"OM.tab='l';omDraw()")+'</div></div>';
 if(OM.tab==='l'){OMX().innerHTML=h+omListHtml();return}
 h+='<div class="card"><b>वर्ग</b><div style="display:flex;gap:8px;margin:4px 0 8px">'+omChip('इ. ४ थी',OM.cls===4,'omSet(\'cls\',4)')+omChip('इ. ७ वी',OM.cls===7,'omSet(\'cls\',7)')+'</div>'
  +'<b>माध्यम</b><div style="display:flex;gap:8px;margin:4px 0 8px">'+omChip('मराठी',OM.med==='mr',"omSet('med','mr')")+omChip('कन्नड',OM.med==='kn',"omSet('med','kn')")+'</div>'
  +'<b>प्रश्नपत्रिका</b>'+omSel('omp',P.map(function(x){return [x.id,x.t]}),OM.pid,"omSet('pid',this.value)")
  +'<b>विषय (छापताना जसे निवडले तसे)</b>'+omSel('omm',[['a','दोन्ही विषय एकत्र ('+(cur?cur.n:75)+' प्रश्न)'],['0',S[0]],['1',S[1]]],OM.mode,"omSet('mode',this.value)")
  +'<b>संच (OMR वर रंगवलेला)</b><div style="display:flex;gap:8px;margin:4px 0 8px">'+OMSN.map(function(c){return omChip(c,OM.set===c,"omSet('set','"+c+"')")}).join('')+'</div>'
  +'<b>विद्यार्थी</b>'+(stu.length?omSel('omst',stu.map(function(x){return [x.pen,(omHas(x.pen)?'✔ ':'')+x.d+' · '+x.n]}),OM.pen,"OM.pen=this.value"):'<p class="m">या वर्गात विद्यार्थी नाहीत.</p>')
  +(stu.length?'<button onclick="omStart()">✍ उत्तरे टाईप करून भरा</button><button class="g" onclick="omScanStart()">📷 OMR चा फोटो काढून तपासा</button>':'')+'</div>';
 OMX().innerHTML=h}
function omSet(k,v){OM[k]=v;if(k==='cls'||k==='med'){OM.pid='';OM.key=null;if(k==='med'){omIdx(omDraw);return}}omDraw()}
/* ---- उत्तरसूची (छापलेल्या संचाप्रमाणेच) ---- */
function omLoadFig(cb){if(omTch()&&typeof schFigLoad==='function')return schFigLoad(cb);var kn=OM.med==='kn'&&OM.cls===4,need=function(f,ok,next){if(ok())return next();var s=document.createElement('script');s.src=f;s.onload=s.onerror=function(){next()};document.head.appendChild(s)};
 need('schfig.js?v=15',function(){return !!window.SCHFIG},function(){need('schfigkn.js?v=4',function(){return !kn||!!window.SCHFIGKN},cb)})}
function omShuf(a,seed){a=a.slice();var x=seed;for(var j=a.length-1;j>0;j--){x=(x*1103515245+12345)&0x7fffffff;var r=x%(j+1),t=a[j];a[j]=a[r];a[r]=t}return a}
function omSetK(qs,k){if(!k)return qs.slice();var B=[],i=0;while(i<qs.length){var q=qs[i],j=i+1;if(q.ps){while(j<qs.length&&qs[j].ps===q.ps)j++}B.push(qs.slice(i,j));i=j}
 var o=[];omShuf(B,k*37+11).forEach(function(b){b.forEach(function(q){o.push(q)})});return o}
function omFig(sn,g,u){var o=SCHFIG.make;if(SCHFIG._kp){var r0=null;try{r0=o.call(SCHFIG,4,sn,g,u,1)[0]}catch(e){}return r0||null}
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
function omStart(){if(!OM.pid||!OM.pen)return;OMX().innerHTML='<p class="m">उत्तरसूची तयार होत आहे…</p>';omKey(function(k){if(!k){omDraw();return}
 var pp=OM.pid+'#'+OM.mode,old=OM.rs.filter(function(r){return r.pen===OM.pen&&r.paper===pp})[0];
 OM.ans=[];for(var i=0;i<k.a.length;i++)OM.ans.push(old&&old.ans.length===k.a.length?+old.ans.charAt(i):0);OM.q=0;OM.res=0;omQ()})}
function omPal(k){var h='<div style="display:grid;grid-template-columns:repeat(8,1fr);gap:4px;margin-top:10px">';OM.ans.forEach(function(a,i){var cur=i===OM.q;h+='<button class="'+(a?'':'g')+'" style="margin:0;padding:8px 0;font-size:13px;'+(cur?'outline:3px solid #f59e0b;':'')+'" onclick="OM.q='+i+';omQ()">'+(i+1)+'</button>'});return h+'</div>'}
function omQ(){var k=OM.key,n=k.a.length,i=OM.q,st=omStu(),sb='';k.sub.forEach(function(s){if(i>=s[1]&&i<s[1]+s[2])sb=s[0]});var done=OM.ans.filter(function(a){return a}).length;
 var btn=function(v,t){return '<button class="'+(OM.ans[i]===v?'':'g')+'" style="margin:0;padding:22px 0;font-size:26px;font-weight:800" onclick="omAns('+v+')">'+t+'</button>'};
 OMX().innerHTML='<button class="g" onclick="omDraw()">← मागे</button><div class="card"><small class="m">'+esc(st.d+' · '+st.n)+' · संच '+OM.set+'</small><div style="font-weight:700">'+esc(sb)+'</div><div style="font-size:34px;font-weight:800;margin:6px 0">प्रश्न '+(i+1)+' / '+n+'</div><small class="m">भरलेले: '+done+' / '+n+'</small>'
  +'<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:12px 0 8px">'+btn(1,'1')+btn(2,'2')+btn(3,'3')+btn(4,'4')+'</div><button class="'+(OM.ans[i]===0?'':'g')+'" style="width:100%" onclick="omAns(0)">— रिकामे / अवैध (एकापेक्षा जास्त रंगवलेले)</button>'
  +'<div style="display:flex;gap:8px;margin-top:8px"><button class="g" style="flex:1;margin:0" onclick="omGo(-1)">◀ मागील</button><button class="g" style="flex:1;margin:0" onclick="omGo(1)">पुढील ▶</button></div>'+omPal()
  +'<button style="width:100%;margin-top:12px" onclick="omCheck()">✅ तपासा</button></div>'}
function omAns(v){OM.ans[OM.q]=v;if(OM.q<OM.ans.length-1)OM.q++;omQ();window.scrollTo(0,0)}
function omGo(d){OM.q=Math.max(0,Math.min(OM.ans.length-1,OM.q+d));omQ()}
function omScore(ans){var k=OM.key,sc=0,wr=[],sub=k.sub.map(function(s){return [s[0],0,s[2]]});ans.forEach(function(a,i){if(a&&a===k.a[i]){sc++;k.sub.forEach(function(s,z){if(i>=s[1]&&i<s[1]+s[2])sub[z][1]++})}else wr.push(i+1)});return {sc:sc,tot:ans.length,sub:sub,wr:wr}}
function omCheck(){var r=omScore(OM.ans),st=omStu(),blank=OM.ans.filter(function(a){return !a}).length;OM.res=r;
 OMX().innerHTML='<button class="g" onclick="omQ()">← उत्तरे पाहा / बदला</button><div class="card"><small class="m">'+esc(st.d+' · '+st.n)+'</small><div style="font-size:42px;font-weight:800;margin:6px 0">'+r.sc+' / '+r.tot+'</div>'
  +r.sub.map(function(s){return '<div>'+esc(s[0])+': <b>'+s[1]+' / '+s[2]+'</b></div>'}).join('')+'<p class="m">न सोडवलेले / अवैध: '+blank+'</p><p class="m">चुकलेले प्रश्न क्र.: '+(r.wr.length?r.wr.join(', '):'—')+'</p><button onclick="omSave()">💾 जतन करा</button></div>'}
function omSave(){var r=OM.res,pp=OM.pid+'#'+OM.mode,as=OM.ans.join('');omApi('omrsave',{pen:OM.pen,paper:pp,st:OM.set,ans:as,sc:r.sc,tot:r.tot,sub:r.sub}).then(function(j){if(!j||!j.ok){alert('जतन झाले नाही. पुन्हा प्रयत्न करा.');return}
  OM.rs=OM.rs.filter(function(x){return !(x.pen===OM.pen&&x.paper===pp)});OM.rs.push({pen:OM.pen,paper:pp,st:OM.set,ans:as,sc:r.sc,tot:r.tot,sub:JSON.stringify(r.sub),upd:new Date().toISOString()});
  var L=OM.st.filter(function(x){return x.c===OM.cls}),i=L.map(function(x){return x.pen}).indexOf(OM.pen);if(i>=0&&i<L.length-1)OM.pen=L[i+1].pen;OM.tab='e';omDraw();window.scrollTo(0,0)})}
/* ---- निकाल यादी ---- */
function omPN(pp){var id=pp.split('#')[0],m=pp.split('#')[1],t=id;['mr','kn'].forEach(function(md){var d=OM.idx[md];if(d)['SCH4','SCH7'].forEach(function(c){(d[c]||[]).forEach(function(x){if(x.id===id)t=x.t})})});return t.replace(/^सराव प्रश्नपत्रिका /,'').replace(/ ·.*/,'')+(m==='a'?'':(m==='0'?' (विषय १)':' (विषय २)'))}
function omListHtml(){var nm={};OM.st.forEach(function(x){nm[x.pen]=x});var L=OM.rs.map(function(r){var s=nm[r.pen]||{n:r.pen,d:'',c:''};return {s:s,r:r}}).sort(function(a,b){return (a.s.c-b.s.c)||String(a.s.d).localeCompare(String(b.s.d))||String(a.s.n).localeCompare(String(b.s.n),'mr')});
 if(!L.length)return '<div class="card"><p class="m">अजून कोणतेही निकाल भरलेले नाहीत.</p></div>';
 return '<div class="card"><button class="g" onclick="omCsv()">⬇ CSV (Excel)</button></div><div class="card" style="padding:6px 10px">'+L.map(function(x){var r=x.r,sb='';try{sb=JSON.parse(r.sub).map(function(s){return esc(s[0])+' '+s[1]+'/'+s[2]}).join(' · ')}catch(e){}
  return '<div style="display:flex;gap:8px;align-items:center;padding:8px 0;border-bottom:1px solid #ddd;text-align:left"><div style="flex:1"><b>'+esc(x.s.n)+'</b><br><small class="m">इ.'+x.s.c+' '+esc(x.s.d)+' · '+esc(omPN(r.paper))+' · संच '+esc(r.st)+'<br>'+sb+'</small></div><div style="font-size:20px;font-weight:800">'+r.sc+'/'+r.tot+'</div><button class="g" style="margin:0;padding:6px 10px" onclick="omDel(\''+r.pen+'\',\''+r.paper+'\')">🗑</button></div>'}).join('')+'</div>'}
function omDel(pen,pp){if(!confirm('हा निकाल काढायचा?'))return;omApi('omrdel',{pen:pen,paper:pp}).then(function(j){if(j&&j.ok){OM.rs=OM.rs.filter(function(x){return !(x.pen===pen&&x.paper===pp)});omDraw()}})}
function omCsv(){var nm={};OM.st.forEach(function(x){nm[x.pen]=x});var q=function(v){return '"'+String(v==null?'':v).replace(/"/g,'""')+'"'},o=[['इयत्ता','तुकडी','विद्यार्थी','PEN','प्रश्नपत्रिका','संच','गुण','एकूण','विषयनिहाय'].map(q).join(',')];
 OM.rs.forEach(function(r){var s=nm[r.pen]||{n:'',d:'',c:''},sb='';try{sb=JSON.parse(r.sub).map(function(z){return z[0]+' '+z[1]+'/'+z[2]}).join(' | ')}catch(e){}o.push([s.c,s.d,s.n,r.pen,omPN(r.paper),r.st,r.sc,r.tot,sb].map(q).join(','))});
 var a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['﻿'+o.join('\n')],{type:'text/csv;charset=utf-8'}));a.download='omr_nikal.csv';document.body.appendChild(a);a.click();a.remove()}
/* ---- OMR फोटो स्कॅन ---- */
/* जाळीची मापे (mm) schpaper.js मधील schPrOmr शी तंतोतंत जुळली पाहिजेत */
function omGeo(n){var CW=44,H0=6,RP=5.4,BX=13,BP=8,MG=10,per=25,C=n>50?3:n>25?2:1,rows=Math.min(n,per),W=CW*C+2*MG,H=H0+RP*rows+2*MG;
 return {C:C,W:W,H:H,mk:[[4,4],[W-4,4],[4,H-4],[W-4,H-4]],pos:function(i,j){var k=Math.floor(i/per),r=i%per;return [MG+CW*k+BX+BP*j,MG+H0+RP*r+RP/2]}}}
function omGray(d,w,h){var g=new Uint8Array(w*h),i;for(i=0;i<w*h;i++)g[i]=(d[4*i]*77+d[4*i+1]*150+d[4*i+2]*29)>>8;return g}
function omDark(g,w,h){var I=new Float64Array((w+1)*(h+1)),x,y,s=Math.max(15,Math.round(w/14)),D=new Uint8Array(w*h);
 for(y=0;y<h;y++){var rs=0;for(x=0;x<w;x++){rs+=g[y*w+x];I[(y+1)*(w+1)+x+1]=I[y*(w+1)+x+1]+rs}}
 for(y=0;y<h;y++)for(x=0;x<w;x++){var x0=Math.max(0,x-s),x1=Math.min(w,x+s+1),y0=Math.max(0,y-s),y1=Math.min(h,y+s+1),m=(I[y1*(w+1)+x1]-I[y0*(w+1)+x1]-I[y1*(w+1)+x0]+I[y0*(w+1)+x0])/((x1-x0)*(y1-y0));D[y*w+x]=g[y*w+x]<m*0.72?1:0}
 return D}
function omBlobs(D,w,h){var seen=new Uint8Array(w*h),out=[],st=new Int32Array(w*h),x,y,tot=w*h;
 for(y=0;y<h;y++)for(x=0;x<w;x++){var p0=y*w+x;if(!D[p0]||seen[p0])continue;var sp=0,a=0,x0=x,x1=x,y0=y,y1=y,sx=0,sy=0;st[sp++]=p0;seen[p0]=1;
  while(sp){var p=st[--sp],px=p%w,py=(p-px)/w;a++;sx+=px;sy+=py;if(px<x0)x0=px;if(px>x1)x1=px;if(py<y0)y0=py;if(py>y1)y1=py;
   if(px>0&&D[p-1]&&!seen[p-1]){seen[p-1]=1;st[sp++]=p-1}if(px<w-1&&D[p+1]&&!seen[p+1]){seen[p+1]=1;st[sp++]=p+1}if(py>0&&D[p-w]&&!seen[p-w]){seen[p-w]=1;st[sp++]=p-w}if(py<h-1&&D[p+w]&&!seen[p+w]){seen[p+w]=1;st[sp++]=p+w}}
  var bw=x1-x0+1,bh=y1-y0+1;if(a<tot*0.00005||a>tot*0.012)continue;var ar=bw/bh;if(ar<0.7||ar>1.43)continue;if(a/(bw*bh)<0.55)continue;out.push({x:sx/a,y:sy/a,a:a})}
 return out}
function omQuad(B,W,H){B=B.sort(function(p,q){return q.a-p.a}).slice(0,40);var best=null,bs=0,n=B.length,a,b,c,d,exp=(W-8)/(H-8);
 for(a=0;a<n;a++)for(b=a+1;b<n;b++)for(c=b+1;c<n;c++)for(d=c+1;d<n;d++){var q=[B[a],B[b],B[c],B[d]],mn=Math.min(q[0].a,q[1].a,q[2].a,q[3].a),mx=Math.max(q[0].a,q[1].a,q[2].a,q[3].a);if(mx>mn*1.5)continue;
  var by=q.slice().sort(function(u,v){return (u.x+u.y)-(v.x+v.y)}),TL=by[0],BR=by[3],rest=[by[1],by[2]].sort(function(u,v){return (u.x-u.y)-(v.x-v.y)}),BL=rest[0],TR=rest[1];
  var dg=Math.hypot(BR.x-TL.x,BR.y-TL.y);if(Math.hypot(TL.x+BR.x-TR.x-BL.x,TL.y+BR.y-TR.y-BL.y)>0.12*dg)continue;
  var wd=(Math.hypot(TR.x-TL.x,TR.y-TL.y)+Math.hypot(BR.x-BL.x,BR.y-BL.y))/2,ht=(Math.hypot(BL.x-TL.x,BL.y-TL.y)+Math.hypot(BR.x-TR.x,BR.y-TR.y))/2;if(!(wd>0&&ht>0))continue;var r=wd/ht;if(r<exp*0.8||r>exp*1.25)continue;
  var ar=q[0].a+q[1].a+q[2].a+q[3].a;if(ar>bs){bs=ar;best=[TL,TR,BL,BR]}}
 return best}
function omHomog(src,dst){var A=[],i,j,k;for(i=0;i<4;i++){var x=src[i][0],y=src[i][1],u=dst[i][0],v=dst[i][1];A.push([x,y,1,0,0,0,-u*x,-u*y,u]);A.push([0,0,0,x,y,1,-v*x,-v*y,v])}
 for(i=0;i<8;i++){var m=i;for(j=i+1;j<8;j++)if(Math.abs(A[j][i])>Math.abs(A[m][i]))m=j;var t=A[i];A[i]=A[m];A[m]=t;if(Math.abs(A[i][i])<1e-12)return null;for(j=i+1;j<8;j++){var f=A[j][i]/A[i][i];for(k=i;k<9;k++)A[j][k]-=f*A[i][k]}}
 var x=new Array(8);for(i=7;i>=0;i--){var sm=A[i][8];for(j=i+1;j<8;j++)sm-=A[i][j]*x[j];x[i]=sm/A[i][i]}return x}
function omMap(H,x,y){var w=H[6]*x+H[7]*y+1;return [(H[0]*x+H[1]*y+H[2])/w,(H[3]*x+H[4]*y+H[5])/w]}
function omRead(g,w,h,n){var G=omGeo(n),D=omDark(g,w,h),B=omBlobs(D,w,h),Q=omQuad(B,G.W,G.H);if(!Q)return {err:1};
 var H=omHomog(G.mk,Q.map(function(q){return [q.x,q.y]}));if(!H)return {err:1};
 var sc=Math.hypot(Q[1].x-Q[0].x,Q[1].y-Q[0].y)/(G.W-8),rad=Math.max(2,1.7*sc),ps=[],i,j,pl=[];
 /* कागदाचा पांढरेपणा: जाळीतील नमुने */
 for(i=0;i<n;i++){var c=omMap(H,G.pos(i,0)[0]-5,G.pos(i,0)[1]);var xx=Math.round(c[0]),yy=Math.round(c[1]);if(xx>=0&&yy>=0&&xx<w&&yy<h)pl.push(g[yy*w+xx])}
 pl.sort(function(a,b){return a-b});var paper=pl.length?pl[Math.floor(pl.length*0.7)]:230;if(paper<120)paper=230;
 var dd=[],ans=[],fl=[];
 for(i=0;i<n;i++){var row=[];for(j=0;j<4;j++){var p=G.pos(i,j),c2=omMap(H,p[0],p[1]),sm=0,cn=0,dx,dy,R=Math.ceil(rad);
   for(dy=-R;dy<=R;dy++)for(dx=-R;dx<=R;dx++){if(dx*dx+dy*dy>rad*rad)continue;var X1=Math.round(c2[0])+dx,Y1=Math.round(c2[1])+dy;if(X1<0||Y1<0||X1>=w||Y1>=h)continue;sm+=g[Y1*w+X1];cn++}
   row.push(cn?Math.max(0,Math.min(1,1-(sm/cn)/paper)):0);ps.push([c2[0],c2[1]])}
  var base=Math.min.apply(null,row),mk=[];row.forEach(function(v,z){if(v-base>0.25)mk.push(z)});dd.push(row);
  if(mk.length===1){ans.push(mk[0]+1);fl.push(0)}else if(mk.length===0){ans.push(0);fl.push(1)}else{ans.push(0);fl.push(2)}}
 return {ans:ans,fl:fl,ps:ps,rad:rad,Q:Q}}
function omScanStart(){omKey(function(k){if(!k)return;var inp=document.createElement('input');inp.type='file';inp.accept='image/*';inp.setAttribute('capture','environment');inp.style.display='none';
 inp.onchange=function(){var f=inp.files&&inp.files[0];inp.remove();if(!f)return;OMX().innerHTML='<p class="m">फोटो वाचत आहे…</p>';omScanImg(f)};document.body.appendChild(inp);inp.click()})}
function omScanImg(f){var im=new Image(),u=URL.createObjectURL(f);im.onload=function(){var mx=1800,sc=Math.min(1,mx/Math.max(im.naturalWidth,im.naturalHeight)),w=Math.round(im.naturalWidth*sc),h=Math.round(im.naturalHeight*sc),cv=document.createElement('canvas');cv.width=w;cv.height=h;var cx=cv.getContext('2d');cx.drawImage(im,0,0,w,h);URL.revokeObjectURL(u);
  setTimeout(function(){var d=cx.getImageData(0,0,w,h).data,g=omGray(d,w,h),r=omRead(g,w,h,OM.key.a.length);
   if(r.err){OMX().innerHTML='<button class="g" onclick="omDraw()">← मागे</button><div class="card"><p class="er">OMR च्या चार कोपऱ्यांतील काळ्या चौकोनी खुणा दिसल्या नाहीत.</p><p class="m">• संपूर्ण OMR (चारही कोपऱ्यांच्या खुणांसह) फोटोत यावा.<br>• उजेड चांगला असावा, सावली नको.<br>• कागद सपाट आणि फोटो सरळ वरून घ्या.<br>• निवडलेल्या पेपरचा OMR आहे का ते पाहा (प्रश्नसंख्या जुळली पाहिजे).</p><button onclick="omScanStart()">📷 पुन्हा फोटो घ्या</button><button class="g" onclick="omStart()">✍ टाईप करून भरा</button></div>';return}
   OM.ans=r.ans;OM.fl=r.fl;OM.cv=cv;OM.scn=r;omScanView()},30)};im.onerror=function(){alert('फोटो उघडता आला नाही.')};im.src=u}
function omScanView(){var r=OM.scn,cv=OM.cv,cx=cv.getContext('2d'),o=document.createElement('canvas');o.width=cv.width;o.height=cv.height;var c=o.getContext('2d');c.drawImage(cv,0,0);
 r.fl.forEach(function(f,i){for(var j=0;j<4;j++){var p=r.ps[i*4+j],on=OM.ans[i]===j+1;c.beginPath();c.arc(p[0],p[1],r.rad*(on?1.5:1.1),0,6.2832);c.lineWidth=on?3:1.5;c.strokeStyle=on?'#16a34a':f===2?'#dc2626':f===1?'#f59e0b':'rgba(80,80,80,.45)';c.stroke()}});
 var nb=r.fl.filter(function(f){return f===1}).length,nm=r.fl.filter(function(f){return f===2}).length,ok=r.fl.length-nb-nm,st=omStu(),bad=[];r.fl.forEach(function(f,i){if(f)bad.push((i+1)+(f===2?'(दोन)':'(रिकामे)'))});
 OM.res=0;OMX().innerHTML='<button class="g" onclick="omDraw()">← मागे</button><div class="card"><small class="m">'+esc(st.d+' · '+st.n)+' · संच '+OM.set+'</small><h2>📷 स्कॅन निकाल</h2><p>वाचलेली उत्तरे: <b>'+ok+'</b> / '+r.fl.length+'<br>रिकामे: <b>'+nb+'</b> · एकापेक्षा जास्त रंगवलेले: <b>'+nm+'</b></p>'
  +(bad.length?'<p class="m">तपासा: '+bad.join(', ')+'</p>':'')+'<div style="overflow:auto;border:1px solid #ccc;margin:8px 0"><img id="omimg" style="width:100%;display:block" alt=""></div><small class="m">हिरवी वर्तुळे = वाचलेले उत्तर, पिवळे = रिकामे, लाल = एकापेक्षा जास्त. फोटो मोठा करून पाहता येईल.</small>'
  +'<button onclick="omCheck()">✅ तपासा</button><button class="g" onclick="OM.q=Math.max(0,OM.fl.findIndex(function(f){return f}));omQ()">✍ उत्तरे पाहा / दुरुस्त करा</button><button class="g" onclick="omScanStart()">📷 पुन्हा फोटो घ्या</button></div>';
 document.getElementById('omimg').src=o.toDataURL('image/jpeg',0.85)}
