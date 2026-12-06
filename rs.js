/* इयत्ता ९वी-१०वी: विषयनिहाय गुण भरणे + प्रथम सत्र / वार्षिक निकाल (शाळा लॉगिन) */
var RSN={mr:0};
var RSS=[
 {k:'mr',n:'मराठी',t:'L'},{k:'hi',n:'हिंदी',t:'L'},{k:'en',n:'इंग्रजी',t:'L'},
 {k:'ma',n:'गणित',t:'T',p:['गणित १','गणित २']},{k:'sc',n:'विज्ञान',t:'S',p:['विज्ञान १','विज्ञान २']},{k:'ss',n:'सामाजिक शास्त्रे',t:'T',p:['इतिहास','भूगोल']},
 {k:'pe',n:'शारीरिक शिक्षण व आरोग्य',t:'P'},{k:'sg',n:'स्काऊट गाईड',t:'G'},{k:'ws',n:'जलसुरक्षा',t:'W'}];
var RSC={cls:0,dv:'',yr:'',ST:[],M:{}},RSDV=null;
function rsYr(){var d=new Date(Date.now()+19800000),y=d.getUTCFullYear(),s=d.getUTCMonth()>=5?y:y-1;return s+'-'+String(s+1).slice(2)}
function rsN(v){var x=parseFloat(v);return isNaN(x)?0:x}
function rsSub(k){for(var i=0;i<RSS.length;i++)if(RSS[i].k===k)return RSS[i]}
/* सत्रातील रकाने: [key,label,max] */
function rsSF(s,sem){var p=s.p||[],t=s.t;
 if(t==='L')return[['w','लेखी',80],['i1','स्वाध्याय १',5],['i2','स्वाध्याय २',5],['i3','श्रवण',5],['i4','भाषण',5]];
 if(t==='T')return[['w1',p[0]+' लेखी',40],['w2',p[1]+' लेखी',40],['h1',p[0]+' गृहपाठ',10],['h2',p[1]+' गृहपाठ',10],['m1',p[0]+' बहुपर्याय/प्रात्य.',10],['m2',p[1]+' बहुपर्याय/प्रात्य.',10]];
 if(t==='S')return[['w1',p[0]+' लेखी',40],['w2',p[1]+' लेखी',40],['e1',p[0]+' प्रयोग',6],['u1',p[0]+' उपक्रम/नोंद',4],['e2',p[1]+' प्रयोग',6],['u2',p[1]+' उपक्रम/नोंद',4]];
 if(t==='P')return sem===1?[['a','लेखन कार्य',50],['b','सीट अप्स/पूल अप्स',10],['c','रन वॉक रन',10],['d','सिट & रिच',10],['e','पुश अप्स',10],['f','सिटींगबॉल थ्रो',10]]:[['a','लेखन कार्य',50],['b','५० मी धावणे',10],['c','४×१० शटल रन',10],['d','स्टँडिंग ब्रॉड जम्प',10],['e','रोप स्किपींग',10],['f','वॉल-व्हॉली',10]];
 if(t==='G')return[['w','लेखी काम',50],['u','उपक्रम/प्रत्यक्ष सहभाग/नोंदवही',50]];
 return[['u','उपक्रम',20],['pr','प्रकल्प',15],['o','तोंडी/लेखी परीक्षा',10],['n','उपक्रम व प्रकल्प नोंदवही',5]]}
function rsTF(s){var m=(s.t==='L')?30:40;return(s.t==='L'||s.t==='T'||s.t==='S')?[['t1','प्रथम चाचणी',m],['t2','द्वितीय चाचणी',m]]:[]}
/* एका सत्राची बेरीज */
function rsSem(s,d,pf){var g=function(k){return rsN(d[pf+k])},t=s.t;
 if(t==='L')return g('w')+g('i1')+g('i2')+g('i3')+g('i4');
 if(t==='T')return g('w1')+g('w2')+Math.round((g('h1')+g('h2'))/2)+Math.round((g('m1')+g('m2'))/2);
 if(t==='S')return g('w1')+g('w2')+g('e1')+g('u1')+g('e2')+g('u2');
 if(t==='P')return g('a')+g('b')+g('c')+g('d')+g('e')+g('f');
 if(t==='G')return g('w')+g('u');
 return g('u')+g('pr')+g('o')+g('n')}
function rsGr(v){return v>=60?'अ':v>=45?'ब':v>=35?'क':'ड'}
function rsCalc(s,d){d=d||{};var a=rsSem(s,d,'a'),b=rsSem(s,d,'b'),tot=a+b,w=s.t==='W',pass=w?35:35,avg=w?tot:Math.round(tot/2),th=w?17:35;
 return{a:a,b:b,tot:tot,avg:avg,pa:a>=th?'पात्र':'अपात्र',pb:b>=th?'पात्र':'अपात्र',pt:avg>=pass?'पात्र':'अपात्र',gr:rsGr(avg)}}
function rsHas(d){for(var k in d)if(d[k]!==''&&d[k]!=null)return true;return false}
function rsMD(subj,pen){var m=RSC.M[subj];return(m&&m[pen])||{}}
/* ---------- निवड ---------- */
function rsUi(){X.innerHTML='<button class="g" onclick="home()">← मागे</button>'+shPgt('📝','निकाल – ९वी / १०वी')+'<div class="card"><p class="m">⏳ तुकड्या…</p></div>';
 api('/api/s/rsdv',{}).then(function(j){if(!j||!j.ok){X.innerHTML='<button class="g" onclick="home()">← मागे</button><div class="card"><p class="er">लोड झाले नाही.</p></div>';return}RSDV=j.rows;rsPick()})}
function rsPick(){var h='<button class="g" onclick="home()">← मागे</button>'+shPgt('📝','निकाल – ९वी / १०वी');
 if(!RSDV.length){X.innerHTML=h+'<div class="card"><p>९वी / १०वी चे विद्यार्थी अजून नोंदवलेले नाहीत. आधी "विद्यार्थी" मध्ये पट नोंदवा (इयत्ता ९/१०, तुकडी).</p></div>';return}
 var yr=RSC.yr||rsYr(),y0=parseInt(yr),ys=[y0,y0-1,y0-2].map(function(y){var v=y+'-'+String(y+1).slice(2);return'<option value="'+v+'"'+(v===yr?' selected':'')+'>'+v+'</option>'}).join('');
 X.innerHTML=h+'<div class="card"><label class="m">शैक्षणिक वर्ष</label><select id="rsy" style="width:auto">'+ys+'</select><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">'+RSDV.map(function(r){return'<button onclick="rsOpen('+r.c+',\''+esc(r.d)+'\')" style="margin:0">इयत्ता '+r.c+' · तुकडी '+esc(r.d)+'<br><small>'+r.n+' विद्यार्थी</small></button>'}).join('')+'</div></div>'}
function rsOpen(c,d){RSC.yr=document.getElementById('rsy')?document.getElementById('rsy').value:(RSC.yr||rsYr());RSC.cls=c;RSC.dv=d;X.innerHTML='<div class="card"><p class="m">⏳ माहिती येत आहे…</p></div>';
 api('/api/s/rsget',{cls:c,div:d,yr:RSC.yr}).then(function(j){if(!j||!j.ok){X.innerHTML='<button class="g" onclick="rsPick()">← मागे</button><div class="card"><p class="er">लोड झाले नाही.</p></div>';return}
  RSC.ST=j.st;RSC.M={};j.m.forEach(function(r){var d;try{d=JSON.parse(r.d)}catch(e){d={}}(RSC.M[r.s]=RSC.M[r.s]||{})[r.p]=d});rsMenu()})}
function rsMenu(){var h='<button class="g" onclick="rsPick()">← मागे</button>'+shPgt('📝','इयत्ता '+RSC.cls+' · '+esc(RSC.dv)+' · '+RSC.yr)+'<div class="card"><div style="font-weight:700;margin-bottom:8px">✍️ विषयनिहाय गुण भरा ('+RSC.ST.length+' विद्यार्थी)</div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px">'
 +RSS.map(function(s){var m=RSC.M[s.k]||{},n=0;for(var p in m)if(rsHas(m[p]))n++;return'<button class="g" onclick="rsGrid(\''+s.k+'\')" style="margin:0;padding:10px 6px">'+esc(s.n)+'<br><small class="m">'+n+'/'+RSC.ST.length+' भरले</small></button>'}).join('')+'</div></div>'
 +'<div class="card"><div style="font-weight:700;margin-bottom:8px">📊 निकाल</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button onclick="rsRes(1)" style="margin:0">प्रथम सत्र निकाल</button><button onclick="rsRes(0)" style="margin:0">वार्षिक निकाल</button></div></div>'+(window.rsMenu2?rsMenu2():'');X.innerHTML=h}
/* ---------- गुण भरणे ---------- */
var RSG={k:'',ci:'',data:{},dirty:false,cols:[]};
function rsCols(s){var tf=rsTF(s),cols=[];tf.forEach(function(f,i){cols.push({k:f[0],l:'चाचणी '+(i+1),m:f[2],g:'t'})});
 rsSF(s,1).forEach(function(f){cols.push({k:'a'+f[0],l:f[1],m:f[2],g:'a'})});rsSF(s,2).forEach(function(f){cols.push({k:'b'+f[0],l:f[1],m:f[2],g:'b'})});return cols}
var RSGN={t:'चाचणी',a:'सत्र १',b:'सत्र २'};
function rsGrid(k,ci){var s=rsSub(k);if(RSG.k!==k||!RSG.cols.length){RSG.k=k;RSG.dirty=false;RSG.cols=rsCols(s);RSG.data={};RSC.ST.forEach(function(st){RSG.data[st.p]=JSON.parse(JSON.stringify(rsMD(k,st.p)))})}
 var cols=RSG.cols,c=null;cols.forEach(function(x){if(x.k===(ci||RSG.ci))c=x});if(!c)c=cols[0];RSG.ci=c.k;
 var idx=cols.indexOf(c),filled=0;RSC.ST.forEach(function(st){var v=RSG.data[st.p][c.k];if(v!==undefined&&v!=='')filled++});
 var h='<div style="position:sticky;top:0;z-index:20;background:var(--bg,#f8fafc);padding:4px 0 6px;border-bottom:1px solid #cbd5e1;margin-bottom:8px"><div style="display:flex;align-items:center;gap:10px"><button class="g" onclick="rsBack()" style="margin:0;width:auto;padding:8px 14px;white-space:nowrap">← मागे</button><b style="font-size:17px;white-space:nowrap">'+esc(s.n)+' · इयत्ता '+RSC.cls+esc(RSC.dv)+'</b></div>'
 +'<div style="display:flex;gap:6px;padding:6px 0 2px">'+['t','a','b'].filter(function(g){return cols.some(function(x){return x.g===g})}).map(function(g){var first=cols.filter(function(x){return x.g===g})[0];return'<button class="'+(g===c.g?'':'g')+'" onclick="rsGrid(\''+k+'\',\''+first.k+'\')" style="margin:0;flex:1;padding:8px 6px;font-weight:700">'+RSGN[g]+'</button>'}).join('')+'</div>'
 +'<div style="display:flex;gap:6px;overflow-x:auto;padding:4px 0 6px">'+cols.filter(function(x){return x.g===c.g}).map(function(x){return'<button class="'+(x===c?'':'g')+'" onclick="rsGrid(\''+k+'\',\''+x.k+'\')" style="margin:0;white-space:nowrap;padding:6px 11px;font-size:13px;'+(x===c?'':'background:#f1f5f9;')+'">'+esc(x.l)+'</button>'}).join('')+'</div>'
 +'<small><b>'+(c.g==='t'?'':RSGN[c.g]+' · ')+esc(c.l)+' · कमाल गुण '+c.m+'</b> · भरले '+filled+'/'+RSC.ST.length+'</small></div>'
 +'<div class="card" style="padding:6px 10px"><div style="display:flex;justify-content:space-between;font-size:12px;color:#64748b;padding:2px 0 6px"><span>विद्यार्थी</span><span>गुण &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; विषय एकूण</span></div>';
 RSC.ST.forEach(function(st,n){var v=RSG.data[st.p][c.k];h+='<div class="rsr" data-p="'+esc(st.p)+'" style="display:flex;align-items:center;gap:8px;padding:5px 0;border-top:1px solid #e2e8f0"><span style="flex:1;font-size:13.5px;line-height:1.25"><small style="color:#94a3b8">'+(n+1)+'.</small> '+esc(st.n)+'</span><input inputmode="decimal" data-m="'+c.m+'" value="'+(v==null?'':esc(v))+'" oninput="rsIn(this)" enterkeyhint="next" onkeydown="if(event.key===\'Enter\'){var q=document.querySelectorAll(\'.rsr input\')['+(n+1)+'];if(q){q.focus();event.preventDefault()}}" style="width:76px;margin:0;padding:9px 4px;text-align:center;font-size:19px;font-weight:700;color:#0f172a;border:2px solid #0f766e;border-radius:10px;background:#f0fdfa;box-shadow:inset 0 1px 3px rgba(15,118,110,.25)"><small class="rsx" style="width:74px;text-align:right"></small></div>'});
 h+='</div><div style="display:flex;gap:8px;margin-bottom:12px"><button onclick="rsSave()" style="flex:1">💾 जतन करा</button>'+(idx<cols.length-1?'<button class="g" onclick="rsNext()" style="flex:1">पुढील: '+esc(cols[idx+1].l)+' ›</button>':'')+'</div><p id="rse" class="m"></p>';X.innerHTML=h;
 var rs=X.querySelectorAll('.rsr');for(var i=0;i<rs.length;i++)rsSum(rs[i])}
function rsNext(){if(RSG.dirty){rsSave(function(){rsGoNext()});return}rsGoNext()}
function rsGoNext(){var i=0;RSG.cols.forEach(function(x,n){if(x.k===RSG.ci)i=n});if(i<RSG.cols.length-1)rsGrid(RSG.k,RSG.cols[i+1].k)}
function rsBack(){if(RSG.dirty&&!confirm('जतन न केलेले बदल जातील. मागे जायचे?'))return;RSG.k='';RSG.cols=[];RSG.dirty=false;rsMenu()}
function rsSum(row){var s=rsSub(RSG.k),pen=row.dataset.p,d=RSG.data[pen]||{},has=rsHas(d),c=rsCalc(s,d),x=row.querySelector('.rsx'),inp=row.querySelector('input'),m=+inp.dataset.m,t=inp.value.trim(),v=parseFloat(t);
 var bd=t!==''&&(isNaN(v)||v<0||v>m);inp.style.background=bd?'#fecaca':t!==''?'#dcfce7':'#f0fdfa';inp.style.borderColor=bd?'#dc2626':t!==''?'#16a34a':'#0f766e';
 x.textContent=has?(s.t==='W'?c.tot:c.tot+' → '+c.avg):'';x.style.color=has?(c.pt==='पात्र'?'#15803d':'#b91c1c'):''}
function rsIn(el){var row=el.closest('.rsr'),pen=row.dataset.p,t=el.value.trim();RSG.dirty=true;if(t==='')delete RSG.data[pen][RSG.ci];else RSG.data[pen][RSG.ci]=t;rsSum(row)}
function rsSave(cb){var bad=X.querySelectorAll('.rsr input[style*="254, 202, 202"],.rsr input[style*="#fecaca"]');if(bad.length){alert('लाल रंगाच्या रकान्यात चुकीचे/जास्त गुण आहेत. दुरुस्त करा.');return}
 var rows=RSC.ST.map(function(st){return{pen:st.p,d:RSG.data[st.p]||{}}}),e=document.getElementById('rse');if(e)e.textContent='जतन होत आहे…';
 api('/api/s/rssave',{cls:RSC.cls,div:RSC.dv,yr:RSC.yr,subj:RSG.k,rows:rows}).then(function(j){if(j&&j.ok){RSC.M[RSG.k]={};rows.forEach(function(r){RSC.M[RSG.k][r.pen]=JSON.parse(JSON.stringify(r.d))});RSG.dirty=false;var e2=document.getElementById('rse');if(e2)e2.textContent='✔ जतन झाले';if(typeof cb==='function')cb()}else{var e3=document.getElementById('rse');if(e3)e3.textContent='जतन झाले नाही. पुन्हा प्रयत्न करा.'}})}
/* ---------- निकाल ---------- */
var RSR={sem:0};
function rsStat(pen){return(RSC.M._st&&RSC.M._st[pen]&&RSC.M._st[pen].s)||''}
function rsRows(sem){var main=RSS.slice(0,6),rows=RSC.ST.map(function(st,i){var m=[],tot=0,st0=rsStat(st.p),any=false;
  main.forEach(function(s){var d=rsMD(s.k,st.p),c=rsCalc(s,d);if(rsHas(d))any=true;var v=sem?c.a:c.avg;m.push(v);tot+=v});
  var pc=tot/6,res;
  if(st0)res=st0;else if(!any)res='';else if(sem)res=m.every(function(x){return x>=35})?'पात्र':'अपात्र';
  else res=(m[0]+m[1]+m[2]>=105&&m[0]>=25&&m[1]>=25&&m[2]>=25&&m[3]>=25&&m[4]>=25&&m[3]+m[4]>=70&&m[5]>=35)?'पात्र':'अपात्र';
  var act=RSS.slice(6).map(function(s){var c=rsCalc(s,rsMD(s.k,st.p));return rsHas(rsMD(s.k,st.p))?c.gr:''});
  return{i:i,st:st,m:m,tot:tot,pc:pc,res:res,gr:(st0||!any)?(st0||''):rsGr(pc),act:act,any:any}});
 var ok=rows.filter(function(r){return r.res==='पात्र'||r.res==='अपात्र'}).map(function(r){return r.pc}).sort(function(a,b){return b-a});
 rows.forEach(function(r){r.rank=(r.any&&!rsStat(r.st.p))?ok.indexOf(r.pc)+1:''});return rows}
function rsRes(sem){RSR.sem=sem;var rows=rsRows(sem),h='<button class="g" onclick="rsMenu()">← मागे</button>'+shPgt('📊',(sem?'प्रथम सत्र':'वार्षिक')+' निकाल – '+RSC.cls+esc(RSC.dv));
 h+='<div class="w"><table style="font-size:12px"><tr><th>#</th><th style="min-width:130px">नाव</th>'+RSS.slice(0,6).map(function(s){return'<th>'+esc(s.n)+'</th>'}).join('')+'<th>एकूण</th><th>%</th>'+(sem?'':RSS.slice(6).map(function(s){return'<th>'+esc(s.n.split(' ')[0])+'</th>'}).join(''))+'<th>निकाल</th><th>श्रेणी</th><th>क्र.</th><th>स्थिती</th></tr>';
 rows.forEach(function(r){var col=r.res==='पात्र'?'#15803d':r.res==='अपात्र'?'#b91c1c':'#64748b';h+='<tr><td>'+(r.i+1)+'</td><td style="text-align:left">'+esc(r.st.n)+'</td>'+r.m.map(function(x){return'<td'+(x<(sem?35:25)?' style="color:#b91c1c;font-weight:700"':'')+'>'+(r.any?x:'')+'</td>'}).join('')+'<td>'+(r.any?r.tot:'')+'</td><td>'+(r.any?r.pc.toFixed(1):'')+'</td>'+(sem?'':r.act.map(function(x){return'<td>'+x+'</td>'}).join(''))+'<td style="color:'+col+';font-weight:700">'+r.res+'</td><td>'+r.gr+'</td><td>'+r.rank+'</td><td><select onchange="rsStSet(\''+esc(r.st.p)+'\',this.value)" style="width:auto;margin:0;padding:2px"><option value="">—</option><option value="AB"'+(rsStat(r.st.p)==='AB'?' selected':'')+'>गैरहजर</option><option value="NS"'+(rsStat(r.st.p)==='NS'?' selected':'')+'>नाव कमी</option></select></td></tr>'});
 var pa=rows.filter(function(r){return r.res==='पात्र'}).length,ap=rows.filter(function(r){return r.res==='अपात्र'}).length,ab=rows.filter(function(r){return r.res==='AB'}).length,ns=rows.filter(function(r){return r.res==='NS'}).length,tt=rows.length-ns,pr=pa+ap?Math.round(pa*1000/(pa+ap))/10:0;
 h+='</table></div><div class="card"><b>सारांश:</b> एकूण '+rows.length+' · पात्र '+pa+' · अपात्र '+ap+' · गैरहजर '+ab+' · नाव कमी '+ns+' · निकाल '+pr+'%</div><button onclick="rsPrint()" style="width:100%">🖨️ छापा</button>';X.innerHTML=h}
function rsStSet(pen,v){RSC.M._st=RSC.M._st||{};RSC.M._st[pen]=v?{s:v}:{};var rows=[];RSC.ST.forEach(function(s){rows.push({pen:s.p,d:(RSC.M._st[s.p]||{})})});
 api('/api/s/rssave',{cls:RSC.cls,div:RSC.dv,yr:RSC.yr,subj:'_st',rows:rows}).then(function(j){if(j&&j.ok)rsRes(RSR.sem);else alert('जतन झाले नाही.')})}
function rsPrint(){var sem=RSR.sem,rows=rsRows(sem),w=window.open('','_blank');if(!w){alert('पॉप-अप परवानगी द्या.');return}
 var hd='<th>#</th><th>विद्यार्थ्याचे नाव</th>'+RSS.slice(0,6).map(function(s){return'<th>'+esc(s.n)+'</th>'}).join('')+'<th>एकूण</th><th>%</th>'+(sem?'':RSS.slice(6).map(function(s){return'<th>'+esc(s.n)+'</th>'}).join(''))+'<th>निकाल</th><th>श्रेणी</th><th>क्र.</th>',
 b=rows.map(function(r){return'<tr><td>'+(r.i+1)+'</td><td style="text-align:left">'+esc(r.st.n)+'</td>'+r.m.map(function(x){return'<td>'+(r.any?x:'')+'</td>'}).join('')+'<td>'+(r.any?r.tot:'')+'</td><td>'+(r.any?r.pc.toFixed(1):'')+'</td>'+(sem?'':r.act.map(function(x){return'<td>'+x+'</td>'}).join(''))+'<td>'+(r.res==='AB'?'गैरहजर':r.res==='NS'?'नाव कमी':r.res)+'</td><td>'+r.gr+'</td><td>'+r.rank+'</td></tr>'}).join('');
 var pa=rows.filter(function(r){return r.res==='पात्र'}).length,ap=rows.filter(function(r){return r.res==='अपात्र'}).length;
 w.document.write('<!doctype html><meta charset="utf-8"><title>'+esc((sem?'प्रथम सत्र निकाल':'वार्षिक निकाल')+' - इ. '+RSC.cls+RSC.dv+' - '+RSC.yr+' - '+(sg('am_ss')||SC))+'</title><style>@page{size:A4 landscape;margin:10mm}body{font:12px system-ui,sans-serif}table{border-collapse:collapse;width:100%}th,td{border:1px solid #444;padding:3px 4px;text-align:center}th{background:#e5e7eb;font-size:11px}thead{display:table-header-group}tr{page-break-inside:avoid}</style><h2 style="margin:0">'+(sem?'संकलित प्रथम सत्र निकाल':'संकलित वार्षिक निकाल')+' '+esc(RSC.yr)+'</h2><p style="margin:2px 0 8px">'+esc(sg('am_ss')||SC)+' · इयत्ता '+RSC.cls+' · तुकडी '+esc(RSC.dv)+'</p><table><thead><tr>'+hd+'</tr></thead><tbody>'+b+'</tbody></table><p>एकूण '+rows.length+' · पात्र '+pa+' · अपात्र '+ap+' · निकाल '+(pa+ap?Math.round(pa*1000/(pa+ap))/10:0)+'%</p><p style="margin-top:36px;display:flex;justify-content:space-between"><span>वर्गशिक्षक</span><span>मुख्याध्यापक</span></p><script>setTimeout(function(){print()},400)<\/script>');w.document.close()}
