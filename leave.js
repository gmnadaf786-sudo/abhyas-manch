/* रजा मागणी अर्ज (शिक्षक लॉगिन) – किरकोळ रजा: वर्षाला १२ (जून ते मे); इतर रजा: संपूर्ण सेवेच्या नोंदी. सर्व नावे rj ने सुरू होतात. */
var RJ=null,RJE=0,RJCL=12,RJK='';
var RJT=['आकस्मिक/किरकोळ रजा','अर्जित रजा','वैद्यकीय रजा','अर्धवेतन रजा','परिवर्तित रजा','प्रसूती रजा','बाल संगोपन रजा','असाधारण रजा','इतर'];
function rjIsCL(t){return /किरकोळ|आकस्मिक|\bCL\b/i.test(String(t||''))}
function rjToday(){return new Date().toLocaleDateString('en-CA')}
/* शैक्षणिक रजा वर्ष: १ जून ते ३१ मे */
function rjYr(s){var y=+s.slice(0,4);return +s.slice(5,7)>=6?y:y-1}
function rjWd(s){return s?['रविवार','सोमवार','मंगळवार','बुधवार','गुरुवार','शुक्रवार','शनिवार'][new Date(s+'T00:00:00').getDay()]:''}
function rjSpan(a,b){return a&&b&&b>=a?Math.round((Date.parse(b)-Date.parse(a))/864e5)+1:0}
/* "घेतलेली" म्हणजे: पूर्वीची नोंद किंवा मुख्याध्यापकांनी मंजूर केलेला अर्ज */
function rjOk(r){return !!r.only||r.st==='A'}
function rjPend(c){return RJ.apps.filter(function(r){return !rjOk(r)&&rjIsCL(r.typ)===c}).sort(function(a,b){return a.fd<b.fd?1:-1})}
/* अर्ज/जुनी नोंद, सेवा नोंदी व शाळेची रजा नोंदवही एकत्र; एकच रजा दोनदा नको */
function rjAll(skip){var seen={},out=[];
 [[RJ.apps.filter(rjOk),'app'],[RJ.school,'school'],[RJ.recs,'rec']].forEach(function(s){s[0].forEach(function(r){var k=r.fd+'|'+r.td+'|'+(rjIsCL(r.typ)?'c':'l');
  if(seen[k])return;seen[k]=1;if(s[1]==='app'&&r.id===skip)return;
  out.push({id:r.id,src:s[1],rs:r.status,only:r.only,st:r.st,hrm:r.hrm,typ:r.typ,fd:r.fd,td:r.td,days:+r.days||rjSpan(r.fd,r.td),rm:r.reason||r.rm||''})})});
 return out.sort(function(a,b){return a.fd<b.fd?-1:a.fd>b.fd?1:0})}
function rjUsed(y,skip){return rjAll(skip).reduce(function(n,r){return n+(rjIsCL(r.typ)&&rjYr(r.fd)===y?r.days:0)},0)}

function rj(){RJK='';d.innerHTML='<button class="g" onclick="home()">← मागे</button><div class="card"><h2>📝 रजा अर्ज</h2><p>⏳ लोड होत आहे…</p></div>';
 post('/api/t/lv',{}).then(function(j){if(!j.ok){d.innerHTML='<button class="g" onclick="home()">← मागे</button><p class="er">लोड झाले नाही.</p>';return}RJ=j;rjHome()}).catch(function(){d.innerHTML='<button class="g" onclick="home()">← मागे</button><p class="er">इंटरनेट तपासा.</p>'})}

/* पहिले पान: दोन वेगळी बटणे */
function rjHome(){RJK='';var y=rjYr(rjToday()),n=rjAll().filter(function(r){return !rjIsCL(r.typ)}).length;
 var b=function(k,bg,t,sub){return '<button onclick="rjList(\''+k+'\')" style="display:block;width:100%;text-align:left;background:'+bg+';color:#0f172a;border-radius:12px;padding:16px"><b style="font-size:18px">'+t+'</b><br><small>'+sub+'</small></button>'};
 d.innerHTML='<button class="g" onclick="home()">← मागे</button><div class="card"><h2>📝 रजा अर्ज</h2>'+b('c','#fef3c7','🗓️ किरकोळ रजा','शिल्लक '+(RJCL-rjUsed(y))+' / '+RJCL+' · जून '+y+' ते मे '+(y+1))+b('l','#dbeafe','📁 दीर्घ मुदतीची रजा','अर्जित, वैद्यकीय, प्रसूती इ. · '+n+' नोंदी')+'</div>'}

function rjList(k){RJK=k||RJK;if(!RJK)return rjHome();var c=RJK==='c',y=rjYr(rjToday()),u=rjUsed(y),all=rjAll().reverse();
 var row=function(r){var mine=r.src==='app',st=r.only?'':r.st||'D';return '<div style="border:1px solid var(--l);border-radius:10px;padding:8px 10px;margin:6px 0"><b>'+E(r.typ)+'</b> · <b>'+r.days+'</b> दिवस<br>'+dm(r.fd)+(r.td!==r.fd?' ते '+dm(r.td):'')+(r.rm?'<br><small class="m">'+E(r.rm)+'</small>':'')
  +(mine?(st?'<br>'+rjSt(r):'')+'<div class="r" style="margin-top:6px">'+(r.only?'<button class="g" onclick="rjDel('+r.id+')">🗑 काढा</button>':'<button class="g" onclick="rjPrint('+r.id+')">🖨️ अर्ज</button>'+(st==='D'||st==='R'?'<button class="g" onclick="rjForm('+r.id+')">✏ बदला</button><button class="g" onclick="rjDel('+r.id+')">🗑 काढा</button>':''))+'</div>'+(st==='D'||st==='R'?'<button onclick="rjSend('+r.id+')">📤 मुख्याध्यापकांकडे पाठवा</button>':''):'<br><small class="m">'+(r.src==='school'?'🔒 मुख्याध्यापकांनी नोंदवलेली':'पूर्वीची नोंद')+'</small>'+(r.src==='rec'&&(r.rs==='Draft'||r.rs==='Returned')?'<div class="r" style="margin-top:6px"><button class="g" onclick="rjRecDel('+r.id+')">🗑 काढा</button></div>':''))+'</div>'};
 var L=all.filter(function(r){return rjIsCL(r.typ)===c&&(!c||rjYr(r.fd)===y)});
 var W=rjPend(c),wait=W.reduce(function(n,r){return n+(r.st==='F'&&rjYr(r.fd)===y?+r.days:0)},0);
 var h='<button class="g" onclick="rjHome()">← मागे</button><div class="card"><h2>'+(c?'🗓️ किरकोळ रजा · जून '+y+' ते मे '+(y+1):'📁 दीर्घ मुदतीची रजा')+'</h2>';
 if(c)h+='<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;text-align:center;margin-bottom:10px"><div><small>एकूण</small><br><b style="font-size:20px">'+RJCL+'</b></div><div><small>घेतलेली</small><br><b style="font-size:20px">'+u+'</b></div><div><small>शिल्लक</small><br><b style="font-size:20px;color:'+(RJCL-u>0?'#16a34a':'#dc2626')+'">'+(RJCL-u)+'</b></div></div>'+(wait?'<p class="m" style="text-align:center">मंजुरी प्रलंबित: '+wait+' दिवस</p>':'');
 h+='<button onclick="rjForm(0)">➕ नवीन रजा अर्ज</button><button class="g" onclick="rjForm(0,1)">पूर्वी घेतलेली रजा नोंदवा</button>';
 if(c)h+=rjYears().map(function(k){return '<button class="g" onclick="rjReg('+k+')">🖨️ किरकोळ रजेचा तक्ता '+k+'-'+(k+1)+'</button>'}).join('');
 d.innerHTML=h+'</div>'+(W.length?'<div class="card"><h2>अर्ज (अजून मंजूर नाहीत)</h2>'+W.map(function(a){return row({id:a.id,src:'app',only:0,st:a.st,hrm:a.hrm,typ:a.typ,fd:a.fd,td:a.td,days:a.days,rm:a.reason})}).join('')+'</div>':'')+'<div class="card"><h2>'+(c?'या वर्षीची घेतलेली रजा':'संपूर्ण सेवेतील घेतलेली रजा')+'</h2>'+(L.length?L.map(row).join(''):'<p><small>नोंद नाही.</small></p>')+'</div>'}

/* तक्त्यासाठी वर्षे: चालू वर्ष + किरकोळ रजा नोंद असलेली आधीची वर्षे */
function rjSt(r){var s=r.st||'D',n=r.hrm?' – '+E(r.hrm):'';return s==='F'?'<small>⏳ मुख्याध्यापकांकडे पाठवली 🔒</small>':s==='A'?'<small style="color:#16a34a">✅ '+(rjIsCL(r.typ)?'मंजूर':'शिफारस करून पुढे पाठवली')+' 🔒</small>':s==='R'?'<small class="er">↩ परत आली'+n+'</small>':s==='X'?'<small class="er">✖ रद्द'+n+'</small>':'<small class="m">📝 मसुदा (अजून पाठवलेली नाही)</small>'}
function rjSend(id){if(!confirm('पाठवल्यानंतर या अर्जात बदल करता येणार नाही. पाठवायचा?'))return;post('/api/t/lvsend',{id:id}).then(function(j){if(!j.ok)alert(j.e==='dup'?'या तारखांची रजा आधीच पाठवलेली किंवा मंजूर आहे.':j.e==='school'?'तुमची शाळा (UDISE) नोंदलेली नाही.':'पाठवता आला नाही.');return rjReload()})}
function rjReload(){return post('/api/t/lv',{}).then(function(k){RJ=k;rjList()})}
function rjYears(){var o={};o[rjYr(rjToday())]=1;rjAll().concat(rjPend(true)).forEach(function(r){if(rjIsCL(r.typ))o[rjYr(r.fd)]=1});return Object.keys(o).map(Number).sort().reverse()}
/* किरकोळ रजेचा तक्ता (A4 आडवा) – अर्ज व रजेहून परत आल्याचा रिपोर्ट */
function rjReg(y){var L=rjAll().concat(rjPend(true).filter(function(a){return a.st!=='X'}).map(function(a){return {id:a.id,src:'app',typ:a.typ,fd:a.fd,td:a.td,days:+a.days,rm:a.reason,wait:1}})).filter(function(r){return rjIsCL(r.typ)&&rjYr(r.fd)===y}).sort(function(a,b){return a.fd<b.fd?-1:1}),sum=0,T=rjToday();
 var span=function(r){return dm(r.fd)+(r.td!==r.fd?'<br>ते<br>'+dm(r.td):'')};
 var adate=function(r){var a=r.src==='app'?RJ.apps.filter(function(q){return q.id===r.id})[0]:null,x={};try{x=JSON.parse(a&&a.data||'{}')}catch(e){}return x.ad?dm(x.ad):''};
 var td=function(v){return '<td>'+(v===0?0:v||'')+'</td>'};
 var rows='';for(var i=0;i<Math.max(8,L.length);i++){var r=L[i];
  var done=r&&!r.wait&&r.td<T;
  rows+='<tr>'+td(r?i+1:'')+td(r?adate(r):'')+td(r?E(r.rm):'')+td(r?span(r):'')+td(r?r.days:'')+td(r?sum:'')+td()+'<td style="padding:0"><div style="height:24px;border-bottom:1px solid #000"></div><div style="height:24px"></div></td>'+td()+td(done?span(r):'')+td(done?r.days:'')+td()+td()+td()+'</tr>';
  if(r&&!r.wait)sum+=r.days}
 var W=[3,8,11,8,4,7,7,11,8,8,4,7,7,7],dot=function(v){return '<b style="border-bottom:1px dotted #000;padding:0 6px">'+E(v||'\u2003\u2003\u2003\u2003')+'</b>'};
 var th=function(t,a){return '<th '+(a||'')+'>'+t+'</th>'};
 pv('<style>@page{size:A4 landscape;margin:7mm}#pv .rg table{table-layout:fixed;font-size:10px;line-height:1.35}#pv .rg th,#pv .rg td{text-align:center;vertical-align:middle;padding:2px;overflow-wrap:anywhere}#pv .rg td{height:48px}#pv .rg tr{page-break-inside:avoid}</style>'
  +'<div class="tc rg" style="font-size:13px;line-height:1.8"><div style="text-align:center;font-weight:700;font-size:15px">जिल्हा परिषद '+E(RJ.district||'सांगली')+' (शिक्षण विभाग प्राथमिक)<br>किरकोळ रजेचा तक्ता</div>'
  +'<div style="display:flex;justify-content:space-between;flex-wrap:wrap"><span>शाळेचे नाव - '+dot(RJ.sc)+'</span><span>केंद्र - '+dot(RJ.kendra)+'</span><span>तालुका - '+dot(RJ.taluka)+'</span><span>जिल्हा - '+dot(RJ.district)+'</span></div>'
  +'<div>शिक्षकाचे नाव :- '+dot(RJ.name)+'</div><div style="text-align:center">यांचा किरकोळ रजेचा तक्ता सन '+y+'-'+(y+1)+' (जून ते मे)</div>'
  +'<table><colgroup>'+W.map(function(w){return '<col style="width:'+w+'%">'}).join('')+'</colgroup>'
  +'<tr>'+th('अ.क्र','rowspan="2"')+th('दिनांक','rowspan="2"')+th('रजेचे संक्षिप्त कारण','rowspan="2"')+th('किरकोळ रजेचा अर्ज','colspan="5"')+th('')+th('रजेहून परत आल्यावर रिपोर्ट करणे','colspan="5"')+'</tr>'
  +'<tr>'+['कोणत्या तारखेपासून कोणत्या तारखेपर्यंत','किती दिवस','ता. १ जून पासून या अर्जापर्यंत भोगलेल्या किरकोळ रजेचे एकंदर दिवस','मागितलेल्या रजेस जोडून कोणत्या सणाची सुट्टी येते','रजा मागणारा व त्याच्या रजेच्या मुदतीत काम करणारा त्या दोघांच्या सह्या','विस्तार अधिकारी / केंद्रप्रमुख / मुख्याध्यापक सही','कोणत्या तारखेपासून कोणत्या तारखेपर्यंत रजा भोगली','किती दिवस रजा भोगली ते दिवस','रजेहून परत येऊन रुजू झाल्याची तारीख व वेळ','रजेहून हजर झाल्याची शिक्षकाची सही','विस्तार अधिकारी / केंद्रप्रमुख / मुख्याध्यापक सही'].map(function(t){return th(t)}).join('')+'</tr>'
  +rows+'</table></div>')}

function rjForm(id,only){RJE=id||0;var a=id?RJ.apps.filter(function(r){return r.id===id})[0]:null,x={};
 var last=RJ.apps.filter(function(r){return !r.only}).slice(-1)[0];
 try{x=JSON.parse((a||last||{}).data||'{}')}catch(e){}
 if(a){only=a.only;RJK=rjIsCL(a.typ)?'c':'l'}
 var cf=RJK==='c',types=RJT.filter(function(t){return rjIsCL(t)===cf});
 var v=function(k,def){return E(x[k]!=null&&x[k]!==''?x[k]:def||'')};
 var inp=function(i,l,val,type){return '<label>'+l+'</label><input id="'+i+'" type="'+(type||'text')+'" value="'+val+'">'};
 var h='<button class="g" onclick="rjList()">← मागे</button><div class="card"><h2>'+(only?'पूर्वी घेतलेली रजा':'रजा मागणी अर्ज')+(cf?' (किरकोळ)':'')+'</h2><div'+(cf?' style="display:none"':'')+'><label>रजेचा प्रकार</label><select id="rjy" onchange="rjCalc(0,1)">'+types.map(function(t){return '<option'+(a&&a.typ===t?' selected':'')+'>'+E(t)+'</option>'}).join('')+'</select></div>'
  +inp('rjf','कधीपासून',a?a.fd:'','date')+inp('rjt','कधीपर्यंत',a?a.td:'','date')
  +'<label>किती दिवस (अर्धा दिवस असल्यास 0.5)</label><input id="rjn" type="number" step="0.5" min="0.5" value="'+(a?a.days:'')+'"><p id="rji" class="m" style="margin:0 0 8px"></p>'
  +'<label>रजेचे सविस्तर कारण</label><input id="rjr" value="'+E(a?a.reason:'')+'" maxlength="300">';
 if(!only)h+=rjSubUi(a?x.sub||'':'')
  +'<details'+(last?'':' open')+'><summary><b>माझा तपशील (एकदा तपासा)</b></summary>'
  +inp('rj_name','शिक्षकाचे नाव',v('name',RJ.name))+inp('rj_post','हुद्दा',v('post',RJ.post||'उपशिक्षक'))+inp('rj_school','शाळा',v('school',RJ.sc))
  +inp('rj_pay','पगार विभाग (केंद्र)',v('pay',RJ.kendra))+inp('rj_join','अखंड नेमणूक दिनांक',v('join',dm(RJ.join)))
  +'<label>कायम / हंगामी</label><select id="rj_perm"><option>कायम</option><option'+(x.perm==='हंगामी'?' selected':'')+'>हंगामी</option></select>'
  +inp('rj_to','अर्ज कोणाकडे (पंचायत समिती / तालुका)',v('to','पंचायत समिती '+(RJ.taluka||'जत')+', जि. '+(RJ.district||'सांगली')))+'</details>'
  +'<label style="display:block;margin:8px 0"><input type="checkbox" id="rj_let" style="width:auto;margin:0 6px 0 0">मुख्याध्यापकांचे पत्रही छापा</label>';
 d.innerHTML=h+'<p id="rjm" class="er"></p><button onclick="rjSave('+(only?1:0)+')">'+(only?'नोंद जतन करा':'जतन करा व अर्ज पाहा')+'</button></div>';
 document.getElementById('rjf').onchange=document.getElementById('rjt').onchange=function(){rjCalc(1)};
 var lt=document.getElementById('rj_let');if(lt)lt.checked=a?!!x.letter:!cf;
 rjCalc(0)}
/* वर्ग सांभाळणारे शिक्षक: शाळेतील यादी, नसल्यास हाताने नाव */
function rjSubUi(cur){var L=RJ.staff||[],other=cur&&L.indexOf(cur)<0,show=!L.length||other;
 return '<label>वर्ग सांभाळणाऱ्या शिक्षकाचे नाव व पद</label>'
  +(L.length?'<select id="rj_pick" onchange="rjPick()"><option value="">— निवडा —</option>'+L.map(function(n){return '<option'+(n===cur?' selected':'')+'>'+E(n)+'</option>'}).join('')+'<option value="*"'+(other?' selected':'')+'>इतर (नाव लिहा)</option></select>':'')
  +'<input id="rj_sub" placeholder="शिक्षकाचे नाव व पद" value="'+E(cur)+'"'+(show?'':' style="display:none"')+'>'}
function rjPick(){var p=document.getElementById('rj_pick').value,i=document.getElementById('rj_sub');i.style.display=p==='*'?'':'none';i.value=p==='*'?'':p}
function rjCalc(days,typ){var f=document.getElementById('rjf'),t=document.getElementById('rjt'),n=document.getElementById('rjn'),y=document.getElementById('rjy').value;
 if(f.value&&(!t.value||t.value<f.value))t.value=f.value;
 if(days&&f.value)n.value=rjSpan(f.value,t.value);
 var lt=document.getElementById('rj_let');if(typ&&lt)lt.checked=!rjIsCL(y);
 var h=f.value?rjWd(f.value)+' ते '+rjWd(t.value):'';
 if(rjIsCL(y)){var yr=rjYr(f.value||rjToday());h+=(h?' · ':'')+'शिल्लक किरकोळ रजा: '+(RJCL-rjUsed(yr,RJE))}
 document.getElementById('rji').textContent=h}
function rjSave(only){var g=function(i){var e=document.getElementById(i);return e?e.value.trim():''},m=document.getElementById('rjm');
 var b={id:RJE,only:only,typ:g('rjy'),fd:g('rjf'),td:g('rjt'),days:+g('rjn'),reason:g('rjr'),data:{}};
 if(!b.fd||!b.td||b.td<b.fd){m.textContent='रजेच्या तारखा बरोबर भरा.';return}
 if(!(b.days>0)||b.days>rjSpan(b.fd,b.td)){m.textContent='दिवसांची संख्या तारखांशी जुळत नाही.';return}
 if(!only){if(!b.reason){m.textContent='रजेचे कारण लिहा.';return}
  var old=RJ.apps.filter(function(r){return r.id===RJE})[0],ox={};try{ox=JSON.parse(old&&old.data||'{}')}catch(e){}b.data.ad=ox.ad||rjToday();
  ['sub','name','post','school','pay','join','perm','to'].forEach(function(k){b.data[k]=g('rj_'+k)});b.data.letter=document.getElementById('rj_let').checked?1:0}
 if(rjIsCL(b.typ)){var left=RJCL-rjUsed(rjYr(b.fd),RJE);if(b.days>left&&!confirm('शिल्लक किरकोळ रजा फक्त '+left+' आहे. तरीही जतन करायचे?'))return}
 m.textContent='जतन होत आहे…';
 post('/api/t/lvsave',b).then(function(j){if(!j.ok){m.textContent='जतन झाले नाही.';return}
  return post('/api/t/lv',{}).then(function(k){RJ=k;rjList();if(!only)rjPrint(j.id)})}).catch(function(){m.textContent='इंटरनेट तपासा.'})}
function rjRecDel(id){if(!confirm('ही जुनी रजा नोंद काढायची?'))return;post('/api/t/recdel',{id:id}).then(rjReload)}
function rjDel(id){if(!confirm('ही रजा नोंद काढायची?'))return;post('/api/t/lvdel',{id:id}).then(rjReload)}

function rjPrint(id){var a=RJ.apps.filter(function(r){return r.id===id})[0];if(!a)return;var x={};try{x=JSON.parse(a.data||'{}')}catch(e){}
 var y=rjYr(a.fd),cl=rjIsCL(a.typ),line=function(s){return '<span style="border-bottom:1px dotted #000;padding:0 4px"><b>'+E(s||'')+'</b></span>'};
 var item=function(n,l,val){return '<tr><td style="border:0;width:38%">'+n+') '+l+'</td><td style="border:0;width:3%">:</td><td style="border:0;border-bottom:1px dotted #000"><b>'+E(val||'')+'</b></td></tr>'};
 var tbl=function(rows){return '<table style="margin:4px 0 8px"><tr><th rowspan="2">रजेचा प्रकार</th><th colspan="2">कोठून</th><th colspan="2">कोठपर्यंत</th><th rowspan="2">किती दिवस</th><th rowspan="2">शेरा</th></tr><tr><th>तारीख</th><th>वार</th><th>तारीख</th><th>वार</th></tr>'
  +rows.map(function(r){return r?'<tr><td>'+E(r.typ)+'</td><td>'+dm(r.fd)+'</td><td>'+rjWd(r.fd)+'</td><td>'+dm(r.td)+'</td><td>'+rjWd(r.td)+'</td><td style="text-align:center">'+r.days+'</td><td></td></tr>':'<tr>'+new Array(8).join('<td>&nbsp;</td>')+'</tr>'}).join('')+'</table>'};
 /* यापूर्वीच्या रजा: किरकोळ साठी चालू वर्ष, इतरांसाठी संपूर्ण सेवा; अर्जावर शेवटच्या ६ */
 var prev=rjAll(a.id).filter(function(r){return r.fd<a.fd&&rjIsCL(r.typ)===cl&&(!cl||rjYr(r.fd)===y)}),used=prev.reduce(function(n,r){return n+r.days},0);
 var h='<div class="tc" style="font-size:13px;line-height:1.7"><h2 style="text-align:center;margin:0 0 6px;font-size:18px">रजा मागणी अर्ज</h2>'
  +'<div>मा. गटशिक्षणाधिकारीसो,<br>'+E(x.to)+'.</div><div style="text-align:center;margin:6px 0"><b>विषय : '+E(a.typ)+' मंजूर होणेबाबत</b></div>'
  +'<div>अर्जदार : '+line(x.name)+'</div><div style="margin:6px 0;text-indent:30px">मला खाली नमूद केलेल्या कारणासाठी रजेची आवश्यकता आहे तरी सदरची रजा मंजूर व्हावी, ही नम्र विनंती.</div>'
  +'<table style="border:0">'+item(1,'शिक्षकाचे नाव',x.name)+item(2,'हुद्दा व शाळा',[x.post,x.school].filter(Boolean).join(', '))+item(3,'पगार विभाग',x.pay)+item(4,'अखंड नेमणूक',x.join)+item(5,'कायम / हंगामी',x.perm)+item(6,'रजेचा प्रकार',a.typ)+'</table>'
  +'<div>७) यापूर्वीच्या रजेचा तपशील'+(cl?' (जून '+y+' पासून एकूण '+used+' दिवस)':'')+' :</div>'+tbl(prev.length?prev.slice(-6):[null])
  +'<div>८) आता मागणी केलेल्या रजेचा तपशील :</div>'+tbl([a])
  +'<div>९) रजेचे सविस्तर कारण : '+line(a.reason)+'</div>'
  +'<div style="text-align:right;margin:18px 20px 6px 0">कळावे,<br>आपला विश्वासू,<br><br><br>('+E(x.name)+')</div>'
  +'<div>१०) रजा काळातील वर्ग ताब्यात घेणाऱ्या शिक्षकाचे नाव व पद : '+line(x.sub)+'</div>'
  +'<div style="margin-top:14px">मुख्याध्यापक अभिप्राय : ............................................................................</div>'
  +'<div style="text-align:right;margin:40px 20px 0 0">मुख्याध्यापक<br>(सही व शिक्का)</div></div>';
 if(x.letter)h+='<div class="tc" style="font-size:15px;line-height:2;page-break-before:always;padding-top:10px"><div style="text-align:right">दि. '+dm(rjToday())+'</div>'
  +'<div>प्रति,<br>मा. गटशिक्षणाधिकारी (शि.वि.)<br>'+E(x.to)+'.<br>यांना,</div>'
  +'<div style="margin:14px 0 6px 40px"><b>विषय :</b> '+E(x.name)+' यांची '+E(a.typ)+' मंजूर होणेबाबत.</div>'
  +'<div style="margin:0 0 10px 40px"><b>रिपोर्ट :</b> मुख्याध्यापक, '+E(x.school)+'</div><div>महोदय,</div>'
  +'<div style="text-indent:40px;text-align:justify">वरील विषयास अनुसरून, '+E(x.name)+' हे आमच्या शाळेत '+E(x.post)+' म्हणून कार्यरत असून त्यांनी दि. '+dm(a.fd)+' ते '+dm(a.td)+' पर्यंत ('+a.days+' दिवस) '+E(a.typ)+' मागितली आहे. कारण : '+E(a.reason)+'. त्यांचा रजा अर्ज पुढील कार्यवाहीसाठी सादर करीत आहे.</div>'
  +'<div style="text-align:right;margin:60px 20px 0 0">आपला विश्वासू,<br><br><br>मुख्याध्यापक<br>(सही व शिक्का)</div></div>';
 pv(h)}
