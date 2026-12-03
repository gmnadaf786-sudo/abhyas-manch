/* schpaper.js — शिष्यवृत्ती: "प्रश्नपत्रिका" विभाग (पूर्ण पेपर सोडवा → उपघटकनिहाय निकाल). schQ/schAns/schNext (index.html) वापरतो. नावे schPaper* ने सुरू. */
var SCHPI=null,SCHPP={};
function schPapers(){SCHBK='';var c=schCls();toolHead('📝 प्रश्नपत्रिका','इयत्ता '+c,'schOpen()');m.innerHTML='<p style="text-align:center;color:var(--mut)">लोड होत आहे…</p>';
 (SCHPI?Promise.resolve(SCHPI):fetch('data/papers/index.json',{cache:'no-cache'}).then(function(r){return r.json()})).then(function(d){SCHPI=d;var L=d['SCH'+c]||[];
  if(!L.length){m.innerHTML='<div class="card" style="background:var(--card);border-radius:14px;padding:16px;margin:8px 0;text-align:center"><div style="font-size:40px">📝</div><p>या इयत्तेच्या प्रश्नपत्रिका लवकरच येतील.</p></div>';return}
  m.innerHTML='<small style="color:var(--mut)">पूर्ण पेपर सोडवा. शेवटी उपघटकनिहाय निकाल दिसेल — कुठे चुकले ते कळेल.</small>'+L.map(function(p,i){return '<button class="les" style="justify-content:flex-start;background:#ecfeff" onclick="schPaperOpen('+i+')"><div class="n" style="--c:#0891b2">'+(i+1)+'</div><span class="t">'+sx(p.t)+'<br><small>'+p.n+' प्रश्न</small></span></button>'}).join('')}).catch(function(){m.innerHTML='<p style="text-align:center;color:var(--mut)">लोड झाले नाही. इंटरनेट तपासा.</p>'})}
function schPaperGet(i,cb){var c=schCls(),p=SCHPI['SCH'+c][i];if(SCHPP[p.id])return cb(SCHPP[p.id]);m.innerHTML='<p style="text-align:center;color:var(--mut)">पेपर लोड होत आहे…</p>';fetch(p.f,{cache:'no-cache'}).then(function(r){return r.json()}).then(function(d){SCHPP[p.id]=d;cb(d)}).catch(function(){m.innerHTML='<p style="text-align:center;color:var(--mut)">पेपर लोड झाला नाही. इंटरनेट तपासा.</p>'})}
function schPaperOpen(i){var p=SCHPI['SCH'+schCls()][i];toolHead('📝 '+p.t,'','schPapers()');schPaperGet(i,function(d){var tot=d.subs.reduce(function(a,s){return a+s.q.length},0);
 m.innerHTML='<div class="card" style="background:var(--card);border-radius:14px;padding:14px;margin:8px 0"><b>'+sx(d.t)+'</b><br><small style="color:var(--mut)">स्रोत: '+sx(d.src)+'</small></div>'
  +'<button class="les" style="justify-content:flex-start;background:#ede9fe" onclick="schPaperRun('+i+',-1)"><div class="n" style="--c:#7c3aed">▶</div><span class="t">संपूर्ण पेपर<br><small>'+tot+' प्रश्न · सर्व विषय एकापाठोपाठ</small></span></button>'
  +d.subs.map(function(s,k){return '<button class="les" style="justify-content:flex-start" onclick="schPaperRun('+i+','+k+')"><div class="n" style="--c:#4f46e5">'+(k+1)+'</div><span class="t">'+sx(s.n)+'<br><small>'+s.q.length+' प्रश्न</small></span></button>'}).join('')})}
function schPaperQs(d,si){var out=[];d.subs.forEach(function(s,k){if(si>=0&&k!==si)return;s.q.forEach(function(q){if(q.fg){var gq=null;try{if(window.SCHFIG)gq=SCHFIG.make(4,s.n,q.fg[0],q.fg[1],1)[0]}catch(e){}if(!gq)return;out.push({c:(q.g||''),q:gq.q,f:gq.f,o:gq.o,a:gq.a,e:gq.e,g:q.g,u:q.u,sub:s.n,pn:q.n,ps:''});return}out.push({c:(q.g||''),q:q.q,o:q.o,a:q.a,g:q.g,u:q.u,sub:s.n,pn:q.n,ps:q.p&&s.ps?s.ps[q.p]:''})})});return out}
function schMins(n){return Math.ceil(n*1.2)}
function schPaperRun(i,si){schPaperGet(i,function(d){var p=SCHPI['SCH'+schCls()][i],n=0;d.subs.forEach(function(x,k){if(si<0||k===si)n+=x.q.length});var mn=schMins(n),nm=si>=0?d.subs[si].n:'संपूर्ण पेपर';
 toolHead('📝 '+nm,'',SCHBK||'schPaperOpen('+i+')');
 m.innerHTML='<div class="card" style="background:var(--card);border-radius:14px;padding:14px;margin:8px 0"><b>'+sx(p.t)+'</b><br>'+sx(nm)+' · '+SD(n)+' प्रश्न · वेळ '+SD(mn)+' मिनिटे</div>'
  +'<button class="les" style="justify-content:flex-start;background:#fee2e2" onclick="schPaperGo('+i+','+si+',1)"><div class="n">⏱</div><span class="t">परीक्षा मोड<br><small>वेळेसह · उत्तर शेवटी कळेल · प्रश्न सोडता येतो</small></span></button>'
  +'<button class="les" style="justify-content:flex-start;background:#ecfeff" onclick="schPaperGo('+i+','+si+',0)"><div class="n">🎯</div><span class="t">सराव मोड<br><small>वेळ नाही · प्रत्येक उत्तराचे लगेच स्पष्टीकरण</small></span></button>'})}
function schPaperGo(i,si,ex){schPaperGet(i,function(d){schFigLoad(function(){var p=SCHPI['SCH'+schCls()][i];SQ={l:schPaperQs(d,si),i:0,s:0,nm:si>=0?d.subs[si].n:'संपूर्ण पेपर',i0:'',pp:1,pi:i,ps:si,res:[],pt:p.t,bk:SCHBK};
 clearInterval(window.SCHTID);if(ex){SQ.ex=1;SQ.an=[];SQ.sk=[];SQ.t0=Date.now();SQ.dur=schMins(SQ.l.length)*60000;SCHTID=setInterval(schExTick,1000)}schQ()})})}
function schPaperRetry(){var w=[];SQ.res.forEach(function(r,k){if(!r.ok)w.push(SQ.l[k])});if(!w.length)return;SQ={l:w,i:0,s:0,nm:'चुकलेले प्रश्न',i0:'',pp:1,pi:SQ.pi,ps:SQ.ps,res:[],pt:SQ.pt,rt:1,bk:SQ.bk};schQ()}
function schPaperResult(){var t=SQ.l.length,p=Math.round(SQ.s*100/t),by={};
 SQ.res.forEach(function(r,k){var q=SQ.l[k],key=(q.sub||'')+'|'+(q.u||q.g||'');by[key]=by[key]||{sub:q.sub,g:q.g,u:q.u,ok:0,n:0};by[key].n++;if(r.ok)by[key].ok++});
 var rows=Object.keys(by).map(function(k){return by[k]}).sort(function(a,b){return a.ok/a.n-b.ok/b.n}),wrong=SQ.res.length-SQ.s,dg=function(n){return String(n).replace(/\d/g,function(x){return '०१२३४५६७८९'.charAt(x)})};
 schResSave();toolHead('📝 निकाल',SQ.nm,SQ.bk||'schPaperOpen('+SQ.pi+')');
 m.innerHTML='<div class="card" style="text-align:center;background:var(--card);border-radius:14px;padding:18px;margin:8px 0"><div style="font-size:42px">'+(p>=75?'🏆':p>=50?'👍':'💪')+'</div><h2 style="margin:4px 0">'+dg(SQ.s)+' / '+dg(t)+'</h2><p style="margin:0">'+dg(p)+'%</p>'+(SQ.tk?'<p style="margin:6px 0 0;color:var(--mut)">⏱ '+dg(Math.floor(SQ.tk/60000))+' मि. '+dg(Math.floor(SQ.tk/1000)%60)+' से. · सोडलेले '+dg(SQ.sc)+(SQ.auto?' · वेळ संपली':'')+'</p>':'')+'</div>'
  +'<div class="card" style="background:var(--card);border-radius:14px;padding:12px;margin:8px 0"><b>उपघटकनिहाय निकाल</b> <small style="color:var(--mut)">(कमजोर आधी)</small>'
  +rows.map(function(r){var f=r.ok/r.n,col=f>=.75?'#16a34a':f>=.5?'#ca8a04':'#dc2626';return '<div style="border-top:1px solid var(--l,#e2e8f0);padding:8px 0;margin-top:6px"><div style="display:flex;justify-content:space-between;gap:8px;font-size:14px"><span>'+sx(r.u||r.g)+'</span><b style="color:'+col+';white-space:nowrap">'+dg(r.ok)+'/'+dg(r.n)+'</b></div><div style="height:6px;background:#e2e8f0;border-radius:3px;margin-top:4px"><div style="height:6px;width:'+Math.round(f*100)+'%;background:'+col+';border-radius:3px"></div></div></div>'}).join('')+'</div>'
  +(wrong?'<button onclick="schPaperRetry()" style="width:100%;padding:12px;margin:4px 0;background:#dc2626;color:#fff">🔁 चुकलेले '+dg(wrong)+' प्रश्न पुन्हा सोडवा</button>':'')
  +'<button onclick="schPaperRun(SQ.pi,SQ.ps)" style="width:100%;padding:12px;margin:4px 0">🔄 पूर्ण पेपर पुन्हा सोडवा</button><button class="back" onclick="'+(SQ.bk||'schPaperOpen(SQ.pi)')+'" style="width:100%;padding:12px;margin:4px 0">← मागे</button>';
 try{if(PROF&&PROF.token)fetch('/api/ai/score',{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+PROF.token},body:JSON.stringify({sub:'शिष्यवृत्ती पेपर: '+SQ.nm,les:'इ. '+schCls(),type:'mcq',level:'',score:SQ.s,total:t,kind:'sch'})})}catch(e){}}

/* ===== शिष्यवृत्ती मुख्य रचना: मुख्य पान → विषय → (पेपर / घटकानुसार सराव / चुकलेले प्रश्न) ===== */
var SCHI={'प्रथम भाषा (मराठी)':['📖','मराठी','#fef3c7'],'गणित':['🔢','गणित','#dcfce7'],'तृतीय भाषा (इंग्रजी)':['🔤','English','#dbeafe'],'बुद्धिमत्ता चाचणी':['🧠','बुद्धिमत्ता','#fce7f3']},SCHBK='';
function SD(n){return String(n).replace(/\d/g,function(x){return '०१२३४५६७८९'.charAt(x)})}
function schLS(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function schLSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function schTag(q,k){var o={};for(var z in q)o[z]=q[z];o.sub=k;return o}
function schKs(){return Object.keys(SCHD['SCH'+schCls()]||{})}
function schIdx(cb){if(SCHPI)return cb();fetch('data/papers/index.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(d){SCHPI=d;cb()}).catch(function(){m.innerHTML='<p style="text-align:center;color:var(--mut)">लोड झाले नाही. इंटरनेट तपासा.</p>'})}
function schHub(){var c=schCls(),e=SCHD['SCH'+c]||{},ks=Object.keys(e),res=schLS('sch_res'+c,{}),wr=schLS('sch_wr'+c,[]);toolHead('🎓 शिष्यवृत्ती सराव','इयत्ता '+c);
 var card=function(k,i){var I=SCHI[k]||['📚',k,'#eee'],done=0,key;for(key in res)if(key.split('|')[1]===k)done++;var w=wr.filter(function(x){return x.s===k}).length;
  return '<button onclick="schSub('+i+')" style="background:'+I[2]+';color:#1e293b;border:0;border-radius:18px;padding:18px 8px;font:inherit;text-align:center;box-shadow:0 1px 4px rgba(0,0,0,.12)"><div style="font-size:40px">'+I[0]+'</div><div style="font-weight:800;font-size:19px;margin:4px 0">'+I[1]+'</div><small>'+SD(e[k].length)+' प्रश्न'+(done?'<br>✅ '+SD(done)+' पेपर सोडवले':'')+(w?'<br>🔁 '+SD(w)+' चुकलेले':'')+'</small></button>'};
 m.innerHTML='<button onclick="schDaily()" style="width:100%;padding:16px;border:0;border-radius:16px;background:linear-gradient(135deg,#f59e0b,#ef4444);color:#fff;font:inherit;font-weight:800;font-size:18px;margin:4px 0 12px">⚡ आजचे १० प्रश्न<br><small style="font-weight:400">रोज ५ मिनिटे · चारही विषय</small></button>'
  +'<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px">'+ks.map(card).join('')+'</div>'
  +'<button class="les" style="justify-content:flex-start;background:#fef3c7;margin-top:14px" onclick="schSyl(\'\')"><div class="n">📋</div><span class="t">अभ्यासक्रम व शिकूया<br><small>राज्य परीक्षा परिषद, पुणे</small></span></button>'}
function schDaily(){var c=schCls(),e=SCHD['SCH'+c]||{},ks=Object.keys(e),d=new Date(),seed=d.getFullYear()*400+d.getMonth()*32+d.getDate(),out=[];
 var rnd=function(){seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff};
 ks.forEach(function(k,ki){var a=e[k].filter(function(q){return q.q&&q.q.trim()&&!q.m}),n=ki<2?3:2,used={},t=0;while(t<n&&a.length>n){var j=Math.floor(rnd()*a.length);if(used[j])continue;used[j]=1;t++;out.push(schTag(a[j],k))}});
 for(var j=out.length-1;j>0;j--){var r=Math.floor(rnd()*(j+1)),x=out[j];out[j]=out[r];out[r]=x}
 SQ={l:out,i:0,s:0,nm:'आजचे १० प्रश्न',i0:'',bk:'schOpen()',re:'schDaily()'};schQ()}
function schSub(ki){var c=schCls(),ks=schKs(),k=ks[ki],I=SCHI[k]||['📚',k,'#eee'],wr=schLS('sch_wr'+c,[]).filter(function(x){return x.s===k}).length;toolHead(I[0]+' '+I[1],'इयत्ता '+c,'schOpen()');
 var b=function(bg,ic,t,s,fn,dis){return '<button class="les" style="justify-content:flex-start;background:'+bg+(dis?';opacity:.5':'')+'" onclick="'+fn+'"><div class="n">'+ic+'</div><span class="t">'+t+'<br><small>'+s+'</small></span></button>'};
 m.innerHTML=b('#ecfeff','📝','पूर्ण पेपर सोडवा','३५ सराव प्रश्नपत्रिका · शेवटी निकाल','schSubPapers('+ki+')')+b('#ede9fe','🎯','घटकानुसार सराव','आवडता किंवा कमजोर घटक निवडा','schSubG('+ki+')')+b('#fee2e2','🔁','माझे चुकलेले प्रश्न',wr?SD(wr)+' प्रश्न पुन्हा सोडवा':'अजून चुकलेले प्रश्न नाहीत','schWrongRun('+ki+')',!wr)+b('#f1f5f9','🎲','यादृच्छिक २० प्रश्न','सर्व घटकांतून मिश्र','schStart('+ki+')')}
function schSubPapers(ki){var c=schCls(),k=schKs()[ki],I=SCHI[k]||['📚',k];toolHead('📝 '+I[1]+' · पेपर','','schSub('+ki+')');m.innerHTML='<p style="text-align:center;color:var(--mut)">लोड होत आहे…</p>';
 schIdx(function(){var L=SCHPI['SCH'+c]||[],res=schLS('sch_res'+c,{}),cells='',samp='';SCHBK='schSubPapers('+ki+')';
  L.forEach(function(p,i){var si=(p.s||[]).indexOf(k);if(si<0)return;var r=res[p.id+'|'+k],pct=r?Math.round(r.s*100/r.t):-1,col=pct<0?'#e2e8f0':pct>=75?'#bbf7d0':pct>=50?'#fef08a':'#fecaca',num=(p.id.match(/\d+$/)||[''])[0];
   if(!/^p[me]\d+$/.test(p.id)){samp='<button class="les" style="justify-content:flex-start;background:'+col+'" onclick="schPaperRun('+i+','+si+')"><div class="n">📄</div><span class="t">नमुना प्रश्नपत्रिका (MSCE)<br><small>'+(r?'✅ '+SD(r.s)+'/'+SD(r.t):'सोडवला नाही')+'</small></span></button>';return}
   cells+='<button onclick="schPaperRun('+i+','+si+')" style="background:'+col+';color:#1e293b;border:0;border-radius:14px;padding:12px 0;font:inherit;text-align:center"><b style="font-size:22px">'+SD(parseInt(num,10))+'</b><br><small>'+(r?SD(r.s)+'/'+SD(r.t):'—')+'</small></button>'});
  m.innerHTML='<small style="color:var(--mut)">⬜ सोडवला नाही · 🟩 ७५%+ · 🟨 ५०%+ · 🟥 ५०% पेक्षा कमी</small>'+samp+'<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:10px 0">'+cells+'</div>'})}
var SCHG={};
function schSylGet(cb){if(window.SYLD)return cb(SYLD);fetch('data/sch_syl.json').then(function(r){return r.json()}).then(function(d){window.SYLD=d;cb(d)}).catch(function(){cb({})})}
function schGBuild(ki,cb){var c=schCls(),e=SCHD['SCH'+c]||{},k=schKs()[ki];schFigLoad(function(){schSylGet(function(sy){var by={},cs=[],G=((sy['SCH'+c]||{})[k])||[];
 var add=function(g,u,st){if(!by[g]){by[g]={n:0,us:[],u:{}};cs.push(g)}var B=by[g];if(!B.u[u]){B.u[u]={n:0,gen:0};B.us.push(u)}if(st){B.u[u].n++;B.n++}};
 G.forEach(function(x){add(x[0],'',0);by[x[0]].us=[];by[x[0]].u={};x[2].forEach(function(u){add(x[0],u,0)})});
 e[k].forEach(function(q){if(!(q.q&&q.q.trim())&&!q.m)return;add(q.c||'इतर',q.u||'इतर',1)});
 cs.forEach(function(g){by[g].us.forEach(function(u){var ok=0;try{ok=window.SCHFIG&&SCHFIG.make(c,k,g,u,1).length}catch(x){}if(ok){by[g].u[u].gen=1;by[g].gen=1}})});
 cs=cs.filter(function(g){return by[g].n||by[g].gen});SCHG[ki]={cs:cs,by:by};cb(SCHG[ki])})})}
function schSubG(ki){var c=schCls(),k=schKs()[ki],I=SCHI[k]||['📚',k];toolHead('🎯 '+I[1]+' · घटक','','schSub('+ki+')');m.innerHTML='<p style="text-align:center;color:var(--mut)">लोड होत आहे…</p>';
 schGBuild(ki,function(D){var cs=D.cs,by=D.by;
 m.innerHTML='<small style="color:var(--mut)">घटकावर टिचकी मारा → उपघटक निवडा → १० प्रश्न · ♾ = प्रत्येक वेळी नवीन आकृती-प्रश्न</small>'+cs.map(function(g,ci){var B=by[g];return '<details style="background:var(--card);border-radius:14px;margin:8px 0;padding:4px 12px"><summary style="font-weight:800;padding:10px 0;cursor:pointer">'+sx(g)+' <small style="color:var(--mut);font-weight:400">· '+(B.gen?'♾ ':'')+SD(B.n)+' प्रश्न</small></summary><button onclick="schGRun('+ki+','+ci+',-1)" style="width:100%;padding:10px;margin:2px 0;border:0;border-radius:10px;background:#4f46e5;color:#fff;font:inherit;font-weight:700">▶ संपूर्ण घटक (१० प्रश्न)</button>'+B.us.filter(function(u){return B.u[u].n||B.u[u].gen}).map(function(u){var U=B.u[u],ui=B.us.indexOf(u);return '<button onclick="schGRun('+ki+','+ci+','+ui+')" style="width:100%;text-align:left;padding:10px;margin:4px 0;border:0;border-radius:10px;background:#ede9fe;color:#3730a3;font:inherit">'+sx(u)+' <small style="float:right">'+(U.gen?'♾ ':'')+(U.n?SD(U.n):'')+' ▶</small></button>'}).join('')+'<div style="height:6px"></div></details>'}).join('')})}
function schGRun(ki,ci,ui){var c=schCls(),e=SCHD['SCH'+c]||{},k=schKs()[ki],D=SCHG[ki];if(!D)return schGBuild(ki,function(){schGRun(ki,ci,ui)});
 var g=D.cs[ci],B=D.by[g],us=ui>=0?[B.us[ui]]:B.us,u=ui>=0?us[0]:'',pool=[],gen=[];
 e[k].forEach(function(q){if(!(q.q&&q.q.trim())&&!q.m)return;if((q.c||'इतर')!==g)return;if(us.indexOf(q.u||'इतर')>=0)pool.push(schTag(q,k))});
 var gu=us.filter(function(x){return B.u[x]&&B.u[x].gen}),per=gu.length?Math.ceil(10/gu.length)+1:0;
 gu.forEach(function(x){try{SCHFIG.make(c,k,g,x,per).forEach(function(q){q.c=g;q.u=x;gen.push(schTag(q,k))})}catch(z){}});
 pool=schShuf(pool);var mix=gen.length?schShuf(gen.concat(pool.slice(0,Math.max(0,gen.length>=10?Math.floor(pool.length?3:0):10-gen.length)))):pool;
 SQ={l:mix.slice(0,10),i:0,s:0,nm:u||g,i0:'',sj:k,bk:'schSubG('+ki+')',re:'schGRun('+ki+','+ci+','+ui+')'};schQ()}
function schWrongRun(ki){var c=schCls(),k=schKs()[ki],L=schLS('sch_wr'+c,[]).filter(function(x){return x.s===k}).map(function(x){return x.q});if(!L.length)return;
 SQ={l:schShuf(L).slice(0,20),i:0,s:0,nm:'चुकलेले प्रश्न',i0:'',sj:k,bk:'schSub('+ki+')',re:'schWrongRun('+ki+')'};schQ()}
function schWrongNote(q,ok){var sj=q.sub||SQ.sj;if(!sj||q.f||q.m||!q.q||/<svg/.test((q.o||[]).join('')))return;var k='sch_wr'+schCls(),L=schLS(k,[]),ix=-1;L.forEach(function(x,j){if(x.q.q===q.q)ix=j});
 if(ok){if(ix>=0)L.splice(ix,1)}else if(ix<0){L.push({s:sj,q:{q:q.q,o:q.o,a:q.a,c:q.c,u:q.u,e:q.e||'',ps:q.ps||'',sub:sj}});if(L.length>150)L.shift()}schLSet(k,L)}
function schResSave(){try{if(SQ.rt||SQ.ps<0)return;var c=schCls(),p=SCHPI['SCH'+c][SQ.pi],r=schLS('sch_res'+c,{});r[p.id+'|'+SQ.nm]={s:SQ.s,t:SQ.l.length};schLSet('sch_res'+c,r)}catch(e){}}

/* ===== परीक्षा मोड: वेळ + प्रश्न सोडणे ===== */
function schExTick(){var el=document.getElementById('schtm');if(!el||!SQ||!SQ.ex||SQ.fin){clearInterval(window.SCHTID);return}var l=SQ.t0+SQ.dur-Date.now();if(l<=0){schExSubmit(1);return}var t=Math.floor(l/1000);el.textContent=SD(('0'+Math.floor(t/60)).slice(-2)+':'+('0'+t%60).slice(-2));el.style.color=l<300000?'#fca5a5':'#fff'}
function schExUI(){var n=SQ.l.length,done=0,j,pal='';for(j=0;j<n;j++){if(SQ.an[j]>=0)done++;pal+='<button onclick="schExGo('+j+')" style="padding:8px 0;border:'+(j===SQ.i?'3px solid #4f46e5':'0')+';border-radius:8px;font:inherit;font-weight:700;background:'+(SQ.an[j]>=0?'#bbf7d0':SQ.sk[j]?'#fef08a':'#e2e8f0')+';color:#1e293b">'+SD(j+1)+'</button>'}
 m.insertAdjacentHTML('afterbegin','<div style="position:sticky;top:0;z-index:5;background:#1e293b;color:#fff;border-radius:12px;padding:8px 12px;margin:0 0 6px;display:flex;justify-content:space-between;font-weight:700"><span>⏱ <span id="schtm">'+'</span></span><span>✍️ '+SD(done)+' / '+SD(n)+'</span></div>');
 m.insertAdjacentHTML('beforeend','<div style="display:flex;gap:8px;margin:10px 0"><button '+(SQ.i?'':'disabled ')+'onclick="schExGo(SQ.i-1)" style="flex:1;padding:12px">← मागील</button><button onclick="schExSkip()" style="flex:1;padding:12px;background:#fef08a;color:#713f12">⏭ नंतर</button><button '+(SQ.i<n-1?'':'disabled ')+'onclick="schExGo(SQ.i+1)" style="flex:1;padding:12px">पुढील →</button></div>'
  +'<div style="display:grid;grid-template-columns:repeat(8,1fr);gap:6px;margin:8px 0"><small style="grid-column:1/-1;color:var(--mut)">🟩 उत्तर दिले · 🟨 सोडलेले · ⬜ पाहिले नाही</small>'+pal+'</div>'
  +'<button onclick="schExSubmit(0)" style="width:100%;padding:14px;margin:8px 0;background:#16a34a;color:#fff;font-weight:800">✅ पेपर सबमिट करा</button>');
 var a=SQ.an[SQ.i],b=document.getElementById('so'+a);if(a>=0&&b){b.style.outline='3px solid #4f46e5';b.style.background='#e0e7ff'}schExTick()}
function schExGo(j){if(j<0||j>=SQ.l.length)return;SQ.i=j;schQ();window.scrollTo(0,0)}
function schExAns(k){SQ.an[SQ.i]=k;SQ.sk[SQ.i]=0;var y=window.scrollY;schQ();window.scrollTo(0,y)}
function schExSkip(){var n=SQ.l.length,i=SQ.i,k,j;if(!(SQ.an[i]>=0))SQ.sk[i]=1;for(k=1;k<n;k++){j=(i+k)%n;if(!(SQ.an[j]>=0)){schExGo(j);return}}schExGo(i)}
function schExSubmit(auto){var left=0;SQ.l.forEach(function(q,j){if(!(SQ.an[j]>=0))left++});if(!auto&&left&&!confirm(SD(left)+' प्रश्न राहिले आहेत. तरीही सबमिट करायचे?'))return;
 clearInterval(window.SCHTID);SQ.fin=1;SQ.res=[];SQ.s=0;SQ.sc=left;SQ.tk=Math.min(Date.now()-SQ.t0,SQ.dur);SQ.auto=auto;
 SQ.l.forEach(function(q,j){var a=SQ.an[j],ok=a===q.a?1:0;SQ.res.push({ok:ok});if(a>=0){try{schWrongNote(q,ok)}catch(e){}}if(ok)SQ.s++});
 schPaperResult()}
