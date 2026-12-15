/* केंद्रस्तरीय कला व क्रीडा स्पर्धा 2026-27: शाळा नोंदणी + केंद्र यादी. school.html व office.html दोन्हीत वापरले जाते. */
var SP=null,SPS={},SPA={},SPOLD={},SPE='',SPQ='',SPD=false,SPM=false; // SPD: उघड्या स्पर्धेची निवड पक्की नाही; SPM: सर्व्हरवर न पाठवलेले बदल
function spPoll(role){var e=document.getElementById('spb');if(!e)return;api(role==='o'?'/api/o/spchk':'/api/s/spchk',{}).then(function(j){if(j&&j.ok)e.innerHTML='<button onclick="'+(role==='o'?'spCen()':'spUi()')+'">🏆 कला व क्रीडा स्पर्धा '+(role==='o'?'– नोंदणी पाहा':(j.open?'– नोंदणी (अंतिम दिनांक '+spDob(j.end)+')':'– नोंदणी पाहा'))+'</button>'})}
function spEv(id){return SP.ev.filter(function(v){return v.id===id})[0]}
function spLab(v){return (v.gr==='P'?'3-5 · ':'6-8 · ')+v.n+(v.g==='M'?' (मुले)':v.g==='F'?' (मुली)':'')}
function spElig(v){return SP.st.filter(function(s){return (v.gr==='P'?s.c>=3&&s.c<=5:s.c>=6&&s.c<=8)&&(!v.g||s.g===v.g)})}
var SPK='A0',SPY=false,SPKN='';
var SPT=[['A0','🎨 कला वैयक्तिक'],['A1','🎭 कला सामूहिक'],['S0','🏃 क्रीडा वैयक्तिक'],['S1','🤼 क्रीडा सांघिक']];
function spSec(v){return v.k+v.tm}
function spIn(k){return SP.ev.filter(function(v){return spSec(v)===k})}
function spUi(){X.innerHTML='<p class="m">लोड होत आहे…</p>';api('/api/s/spget',{}).then(function(j){if(!j||!j.ok){X.innerHTML='<div class="card"><p>लोड झाले नाही.</p><button onclick="spUi()">पुन्हा</button><button class="g" onclick="home()">← मागे</button></div>';return}SP=j;SPKN=j.kn||'';SPS={};SPA={};SPE='';SPQ='';SPD=false;SP.lock=j.lock||[];j.ans.forEach(function(x){SPA[x.ev]=x.yes});j.sel.forEach(function(x){(SPS[x.ev]=SPS[x.ev]||{})[x.pen]=1;SPA[x.ev]=1});spLoad();spDraw();SPPH={};SPGOT=false;api('/api/s/spphget',{}).then(function(k){if(k&&k.ok){SPPH=k.img||{};SPGOT=true}})})}
// अपूर्ण निवड या फोनवर जपली जाते; सर्व्हरवरील नोंद मधल्या काळात बदलली असेल तर ती निवड वापरत नाही
function spKey(){return 'spd'+SP.udise}
function spKeep(){SPM=true;try{localStorage.setItem(spKey(),JSON.stringify({sub:SP.sub||'',S:SPS,A:SPA}))}catch(e){}}
function spLk(id){return (SP.lock||[]).indexOf(id)>=0}
function spLoad(){SPM=false;var S0=SPS,A0=SPA;try{var d=JSON.parse(localStorage.getItem(spKey())||'null');if(d&&SP.open&&d.sub===(SP.sub||'')){SPS=d.S||{};SPA=d.A||{};SPM=true;(SP.lock||[]).forEach(function(id){if(S0[id])SPS[id]=S0[id];else delete SPS[id];if(A0[id]===undefined)delete SPA[id];else SPA[id]=A0[id]})}}catch(e){}
 SP.ev.forEach(function(v){if(!SPS[v.id]||spLk(v.id))return;var ok={};spElig(v).forEach(function(s){ok[s.p]=1});Object.keys(SPS[v.id]).forEach(function(p){if(!ok[p])delete SPS[v.id][p]});if(SP.open&&SPA[v.id]===1&&spCnt(v.id)<v.min)delete SPA[v.id]})}
function spBack(){if((SPD||SPM)&&!confirm('नोंदणी अजून Save झालेली नाही. तरीही बाहेर पडायचे? (पक्की केलेली निवड या फोनवर राहील)'))return;home()}
function spCnt(id){return Object.keys(SPS[id]||{}).length}
function spLeft(k){return SP.ev.filter(function(v){return (!k||spSec(v)===k)&&SPA[v.id]===undefined&&!spLk(v.id)})}
function spBtn(on,t,fn){return '<button class="'+(on?'':'g')+'" style="width:auto;margin:0;padding:8px 14px;white-space:nowrap" onclick="'+fn+'">'+t+'</button>'}
function spRow(v){var a=SPA[v.id],open=SPE===v.id,h='<div style="padding:10px 0;border-bottom:1px solid var(--l)"><div style="display:flex;align-items:center;gap:8px"><span style="flex:1;min-width:0">'+esc(v.n+(v.g==='M'?' (मुले)':v.g==='F'?' (मुली)':''))+'<br><small class="m">'+(a===1?'✔ होय – '+spCnt(v.id)+' विद्यार्थी':a===0?'✖ नाही':'उत्तर बाकी')+(spLk(v.id)?' · 🔒 निकाल जाहीर':'')+'</small></span>';
 if(SP.open&&!spLk(v.id))h+='<span style="display:flex;gap:8px;flex:none">'+spBtn(open||a===1,'होय','spYes(\''+v.id+'\')')+spBtn(!open&&a===0,'नाही','spNahi(\''+v.id+'\')')+'</span>';
 h+='</div>';if(open)h+='<p class="m">निवडले <b id="spc">'+spCnt(v.id)+'</b> / जास्तीत जास्त '+v.max+(v.min>1?' (किमान '+v.min+')':'')+'</p><input placeholder="नाव शोधा" value="'+esc(SPQ)+'" oninput="SPQ=this.value;spList()"><div id="spl"></div><button onclick="spSaveEv()">✔ निवड ठीक</button>';return h+'</div>'}
function spDraw(msg){var y=window.scrollY,tot=SP.ev.length,done=tot-spLeft().length,h='<button class="g" onclick="spBack()">← मागे</button><div class="card"><h2>🏆 केंद्रस्तरीय कला व क्रीडा स्पर्धा</h2><p class="m">'+(SP.open?'नोंदणी '+spDob(SP.end)+' रोजी रात्री 12 पर्यंत.':'<b>नोंदणी बंद झाली आहे.</b>')+'</p><p><b>'+tot+' पैकी '+done+' पूर्ण</b></p>'+(SP.open?'<p class="'+(SPM||done<tot?'er':'m')+'">'+(SPM?'⚠ बदल अजून Save झालेले नाहीत. सर्व '+tot+' स्पर्धांचे होय/नाही देऊन खाली Save करा.':done<tot?'⚠ नोंदणी अपूर्ण आहे.':'✔ सर्व नोंदणी पूर्ण आहे.')+'</p>':'');
 var T=SPT.filter(function(t){return spIn(t[0]).length});if(T.length&&!spIn(SPK).length)SPK=T[0][0];
 h+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'+T.map(function(t){var n=spIn(t[0]).length;return '<button class="'+(SPK===t[0]?'':'g')+'" style="margin:0;padding:10px 4px" onclick="spTab(\''+t[0]+'\')">'+t[1]+'<br><small style="color:inherit">'+(n-spLeft(t[0]).length)+'/'+n+(spLeft(t[0]).length?'':' ✔')+'</small></button>'}).join('')+'</div></div>';
 [['P','इ. 3 ते 5'],['U','इ. 6 ते 8']].forEach(function(g){var R=SP.ev.filter(function(v){return spSec(v)===SPK&&v.gr===g[0]});if(R.length)h+='<div class="card"><h2>'+g[1]+'</h2>'+R.map(spRow).join('')+'</div>'});
 var left=spLeft(SPK).length;h+='<div class="card"><p class="er">'+esc(msg||'')+'</p>'+(SP.open?'<button onclick="spSaveAll()">💾 सर्व नोंदणी Save करा ('+done+'/'+tot+')</button>':'')+(SP.open&&left?'<button class="g" onclick="spRest()">'+SPT.filter(function(t){return t[0]===SPK})[0][1].slice(3)+' मधील उरलेल्या '+left+' स्पर्धांना "नाही"</button>':'')+'<button onclick="spPhSch()">📷 विद्यार्थी फोटो व फोटो यादी</button><button class="g" onclick="spPhS(spFormSch)">🖨 सांघिक खेळाडू यादी (अधिकृत नमुना)</button><button class="g" onclick="spPhS(spArtTmSch)">🖨 कला सामूहिक यादी (अधिकृत नमुना)</button><button class="g" onclick="spPhS(spArtInSch)">🖨 कला वैयक्तिक यादी (अधिकृत नमुना)</button><button class="g" onclick="spPhS(spSpInSch)">🖨 क्रीडा वैयक्तिक यादी (अधिकृत नमुना)</button><button class="g" onclick="spGround()">📐 मैदान आखणी व मापे</button><button class="g" onclick="spRules()">📜 स्पर्धा नियम</button></div>';
 X.innerHTML=h;if(SPE)spList();window.scrollTo(0,y)}
function spDrop(){if(!SPE||!SPD)return true;if(!confirm('आधीची स्पर्धा Save केलेली नाही. बदल सोडायचे?'))return false;SPS[SPE]=SPOLD;SPD=false;return true}
function spTab(k){if(!spDrop())return;SPK=k;SPE='';spDraw()}
function spYes(id){if(SPE===id)return;if(!spDrop())return;SPE=id;SPQ='';SPOLD=Object.assign({},SPS[id]);spDraw()}
function spList(){var el=document.getElementById('spl');if(!el)return;var v=spEv(SPE),q=SPQ.toLowerCase(),R=spElig(v).filter(function(s){return !q||s.n.toLowerCase().indexOf(q)>=0});el.innerHTML=R.map(function(s){return '<label style="display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid var(--l)"><input type="checkbox" style="width:20px;height:20px;margin:0" '+((SPS[SPE]||{})[s.p]?'checked':'')+' onchange="spTog(\''+esc(s.p)+'\',this)"><span>'+esc(s.n)+' <small class="m">इ. '+s.c+(s.d?' '+esc(s.d):'')+'</small></span></label>'}).join('')||'<p class="m">पात्र विद्यार्थी नाहीत.</p>'}
function spTog(p,el){var v=spEv(SPE),m=SPS[SPE]=SPS[SPE]||{};if(el.checked){if(spCnt(SPE)>=v.max){el.checked=false;alert('या स्पर्धेत जास्तीत जास्त '+v.max+' विद्यार्थी.');return}m[p]=1}else delete m[p];SPD=true;document.getElementById('spc').textContent=spCnt(SPE)}
function spFail(j){alert(j&&j.e==='closed'?'नोंदणी बंद झाली आहे.':'Save झाले नाही. पुन्हा प्रयत्न करा.')}
function spSaveEv(){var v=spEv(SPE),n=spCnt(SPE);if(n<v.min){alert('किमान '+v.min+' विद्यार्थी निवडा.');return}SPA[v.id]=1;SPE='';SPD=false;spKeep();spDraw('निवड ठेवली. सर्व पूर्ण झाल्यावर "सर्व नोंदणी Save करा" दाबा.')}
function spNahi(id){if(SPE&&SPE!==id&&!spDrop())return;if(spCnt(id)&&!confirm('निवडलेली नावे काढून "नाही" नोंदवायचे?'))return;SPA[id]=0;delete SPS[id];SPE='';SPD=false;spKeep();spDraw()}
function spRest(){if(!spDrop())return;if(!confirm('उरलेल्या सर्व स्पर्धांना "नाही" नोंदवायचे?'))return;spLeft(SPK).forEach(function(v){SPA[v.id]=0;delete SPS[v.id]});SPE='';spKeep();spDraw()}
function spSaveAll(){if(SPD){alert('उघड्या स्पर्धेचे आधी "निवड ठीक" दाबा.');return}
 var L=spLeft();if(L.length){SPK=spSec(L[0]);SPE='';spDraw();alert('नोंदणी Save झाली नाही!\n\n'+L.length+' स्पर्धांचे होय/नाही बाकी आहे:\n'+SPT.map(function(t){var n=spLeft(t[0]).length;return n?t[1]+' – '+n+'\n':''}).join('')+'\n'+L.slice(0,6).map(spLab).join('\n')+(L.length>6?'\n…':''));return}
 api('/api/s/spall',{ans:SP.ev.map(function(v){return {ev:v.id,yes:SPA[v.id],pens:SPA[v.id]?Object.keys(SPS[v.id]||{}):[]}})}).then(function(j){if(!j||!j.ok){spFail(j);return}SP.sub=j.sub;SPM=false;try{localStorage.removeItem(spKey())}catch(e){}spDraw('✔ सर्व नोंदणी Save झाली.');alert('✔ सर्व नोंदणी Save झाली.')})}
function spWin(title,body,sub){
 var css='body{font:14px system-ui;margin:12px;color:#000}.hd{text-align:center;border-bottom:2px solid #000;padding-bottom:6px;margin-bottom:10px}.hd h2{margin:0;font-size:18px}.hd p{margin:3px 0 0}'
 +'.ev{margin-bottom:16px}.ev h3{margin:0;font-size:14px;background:#e6efee;border:1px solid #555;border-bottom:0;padding:6px 8px;display:flex;justify-content:space-between;gap:8px;break-after:avoid}'
 +'table{width:100%;border-collapse:collapse;table-layout:fixed}td,th{border:1px solid #555;padding:5px 4px;text-align:left;vertical-align:top;overflow-wrap:break-word}th{font-size:12px}tr{break-inside:avoid}.c{text-align:center}.sm{display:none}'
 +'.sn{font-size:15px;margin:14px 0 8px}.pb{display:block;width:100%;padding:12px;font-size:16px;margin-bottom:10px}.sg{margin-top:50px}'
 +'@media screen and (max-width:600px){body{font-size:13px;margin:8px}.sc{display:none}th:nth-child(1){width:15%!important}.sm{display:block;font-size:11px;color:#444;margin-top:2px}}'
 +'@media print{@page{size:A4;margin:12mm}body{margin:0;font-size:12px}.pb{display:none}.ev h3{-webkit-print-color-adjust:exact;print-color-adjust:exact}.ev{break-inside:avoid}.sch+.sch{break-before:page}}';
 var html=('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+'</title><style>'+css+'</style></head><body><button class="pb" onclick="print()">🖨 प्रिंट / PDF</button><div class="hd"><h2>'+esc(title)+'</h2><p>केंद्रस्तरीय शालेय कला व क्रीडा स्पर्धा 2026-27 · '+esc(SPKN)+' केंद्र</p>'+(sub?'<p><b>'+esc(sub)+'</b></p>':'')+'</div>'+body+'</body></html>');var u=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'})),w=window.open(u,'_blank');if(!w){alert('पॉप-अप परवानगी द्या.');return}}
// तक्ता: cols = [शीर्षक, रुंदी, वर्ग]
function spTbl(v,cols,rows,unit){return '<div class="ev"><h3><span>'+esc(v.n+(v.g==='M'?' (मुले)':v.g==='F'?' (मुली)':'')+' – '+(v.gr==='P'?'इ. 3 ते 5':'इ. 6 ते 8'))+'</span><span>'+rows.length+' '+(unit||'विद्यार्थी')+'</span></h3><table><tr>'+cols.map(function(c){return '<th class="'+(c[2]||'')+'" style="width:'+c[1]+'">'+c[0]+'</th>'}).join('')+'</tr>'+rows.map(function(r){return '<tr>'+r.map(function(x,i){return '<td class="'+(cols[i][2]||'')+'">'+x+'</td>'}).join('')+'</tr>'}).join('')+'</table></div>'}
function spPrint(){if(SPD||SPM){alert('आधी "सर्व नोंदणी Save करा" दाबा.');return}var by={};SP.st.forEach(function(s){by[s.p]=s});var body=SP.ev.filter(function(v){return spCnt(v.id)}).map(function(v){return spTbl(v,[['अ.क्र.','14%','c'],['इयत्ता','14%','c'],['विद्यार्थी नाव','72%']],Object.keys(SPS[v.id]).sort(function(a,b){var x=by[a]||{},y=by[b]||{};return x.c-y.c||String(x.n).localeCompare(String(y.n),'mr')}).map(function(p,i){var s=by[p]||{};return [i+1,s.c||'',esc(s.n)]}))}).join('');spWin('प्रवेश यादी',(body||'<p class="c">अजून एकही विद्यार्थी निवडून Save केलेला नाही.</p>')+'<p class="sg">मुख्याध्यापक सही व शिक्का:</p>',SP.school)}
var SPC=null;
function spCen(){X.innerHTML='<p class="m">लोड होत आहे…</p>';api('/api/o/splist',{}).then(function(j){if(!j||!j.ok){X.innerHTML='<div class="card"><p>लोड झाले नाही.</p><button class="g" onclick="draw()">← मागे</button></div>';return}SPC=j;SPKN=j.kn||'';
 var done=j.schools.filter(function(s){return s.total&&s.done>=s.total}),left=j.schools.filter(function(s){return !(s.total&&s.done>=s.total)});
 X.innerHTML='<button class="g" onclick="draw()">← मागे</button><div class="card"><h2>🏆 स्पर्धा नोंदणी</h2><p>पूर्ण: <b>'+done.length+'</b> / '+j.schools.length+' शाळा · प्रवेश: <b>'+j.rows.length+'</b></p><button onclick="spDrawList()">🎲 सांघिक खेळ – चिठ्ठी काढा व सामने</button><button class="g" onclick="spCen()">↻ ताजे करा</button><button class="g" onclick="spRules()">📜 स्पर्धा नियम</button><button class="g" onclick="spCenPrint(\'A0\')">🖨 कला वैयक्तिक यादी</button><button class="g" onclick="spCenPrint(\'S0\')">🖨 क्रीडा वैयक्तिक यादी</button><button class="g" onclick="spCenPrint()">🖨 स्पर्धानिहाय यादी (सर्व)</button><button class="g" onclick="spSchPrint()">🖨 शाळानिहाय यादी</button><button class="g" onclick="spPhCen()">🖼 विद्यार्थी फोटो यादी</button><button class="g" onclick="spCsv()">⬇ CSV</button></div><div class="card"><h2>🤝 सांघिक याद्या</h2><button class="g" onclick="spTeamPrint(\'A\')">🎭 कला – सांघिक यादी</button><button class="g" onclick="spTeamPrint(\'S\')">🤼 क्रीडा – सांघिक यादी</button><button class="g" onclick="spPhC(spFormCen)">🖨 सांघिक खेळाडू यादी (अधिकृत नमुना)</button><button class="g" onclick="spPhC(spArtTmCen)">🖨 कला सामूहिक यादी (अधिकृत नमुना)</button><button class="g" onclick="spPhC(spArtInCen)">🖨 कला वैयक्तिक यादी (अधिकृत नमुना)</button><button class="g" onclick="spPhC(spSpInCen)">🖨 क्रीडा वैयक्तिक यादी (अधिकृत नमुना)</button><button class="g" onclick="spGround()">📐 मैदान आखणी व मापे</button></div><div class="card"><h2>👥 कला / क्रीडा समिती (पंच)</h2><button onclick="spCm()">✍ शिक्षकांमधून निवड करा</button></div><div class="card"><h2>📝 गुणपत्रक व निकाल</h2><button class="g" onclick="spMarkPrint()">🖨 गुणपत्रक छापा (परीक्षकांसाठी)</button><button class="g" onclick="spArtGp()">🖨 कला गुणपत्रक (अधिकृत निकष)</button><button onclick="spResUi()">✍ गुण / क्रमांक भरा</button><button class="g" onclick="spResPrint()">🏅 निकाल यादी छापा</button><button class="g" onclick="spCertUi()">🎓 विजेत्यांची प्रमाणपत्रे छापा</button></div>'+'<div class="card"><h2>बाकी / अपूर्ण शाळा ('+left.length+')</h2>'+(left.map(function(s){return '<div>'+esc(s.n)+' <small class="m">'+(s.done?s.total+' पैकी '+s.done:'सुरू नाही')+'</small></div>'}).join('')||'<p>सर्व शाळा पूर्ण.</p>')+'</div><div class="card"><h2>स्पर्धानिहाय संख्या</h2><table>'+j.ev.map(function(v){return '<tr><td>'+esc(spLabC(v))+'</td><td>'+j.rows.filter(function(r){return r.ev===v.id}).length+'</td></tr>'}).join('')+'</table></div>'})}
function spLabC(v){return spLab(v)}
function spChest(){var m={},n=100;SPC.rows.forEach(function(r){if(!m[r.pen])m[r.pen]=++n});return m}
// शाळानिहाय यादी: प्रत्येक शाळा वेगळ्या पानावर, आत स्पर्धानिहाय तक्ते (शाळा लॉगिनप्रमाणे)
function spSchPrint(){var c=spChest();
 var body=SPC.schools.map(function(s){var h=SPC.ev.map(function(v){var R=SPC.rows.filter(function(r){return r.udise===s.u&&r.ev===v.id});return R.length?spTbl(v,[['अ.क्र.','12%','c'],['चेस्ट','13%','c'],['इयत्ता','13%','c'],['विद्यार्थी नाव','62%']],R.map(function(r,i){return [i+1,c[r.pen],r.c,esc(r.n)]})):''}).join('');
  return h?'<div class="sch"><h2 class="sn">'+esc(s.n)+'</h2>'+h+'<p class="sg">मुख्याध्यापक सही व शिक्का:</p></div>':''}).join('');
 spWin('शाळानिहाय प्रवेश यादी',body||'<p class="c">अजून नोंद नाही.</p>')}
function spCenPrint(sec){var c=spChest(),sn={};SPC.schools.forEach(function(s){sn[s.u]=s.n});var body=SPC.ev.filter(function(v){return !sec||v.k+v.tm===sec}).map(function(v){var R=SPC.rows.filter(function(r){return r.ev===v.id});return R.length?spTbl(v,[['अ.क्र.','9%','c'],['चेस्ट','10%','c'],['इ.','7%','c'],['विद्यार्थी नाव','37%'],['शाळा','24%','sc'],['निकाल','13%']],R.map(function(r,i){return [i+1,c[r.pen],r.c,esc(r.n)+'<span class="sm">'+esc(sn[r.udise])+'</span>',esc(sn[r.udise]),'']})):''}).join('');spWin((sec==='A0'?'कला वैयक्तिक – ':sec==='S0'?'क्रीडा वैयक्तिक – ':'')+'स्पर्धानिहाय प्रवेश यादी',body||'<p class="c">अजून नोंद नाही.</p>')}
// सांघिक याद्या: स्पर्धा → शाळेचा संघ → खेळाडू (A = कला सामूहिक, S = क्रीडा सांघिक)
function spTeamPrint(k){var c=spChest(),sn=spSn(),body=SPC.ev.filter(function(v){return v.tm&&v.k===k}).map(function(v){var R=SPC.rows.filter(function(r){return r.ev===v.id});if(!R.length)return '';var by={},us=[];R.forEach(function(r){if(!by[r.udise]){by[r.udise]=[];us.push(r.udise)}by[r.udise].push(r)});us.sort(function(a,b){return String(sn[a]).localeCompare(String(sn[b]),'mr')});
 var rows=us.map(function(u,i){return '<tr><td colspan="4" style="background:#f3f3f3"><b>संघ '+(i+1)+': '+esc(sn[u]||u)+'</b> — '+by[u].length+' खेळाडू</td></tr>'+by[u].map(function(r,j){return '<tr><td class="c">'+(j+1)+'</td><td class="c">'+c[r.pen]+'</td><td class="c">'+r.c+'</td><td>'+esc(r.n)+'</td></tr>'}).join('')}).join('');
 return '<div class="ev"><h3><span>'+esc(spLab(v))+'</span><span>'+us.length+' संघ · '+R.length+' खेळाडू</span></h3><table><tr><th class="c" style="width:10%">अ.क्र.</th><th class="c" style="width:14%">चेस्ट</th><th class="c" style="width:10%">इ.</th><th>विद्यार्थी नाव</th></tr>'+rows+'</table></div>'}).join('');
 spWin(k==='A'?'कला सांघिक (सामूहिक) यादी':'क्रीडा सांघिक यादी',body||'<p class="c">अजून नोंद नाही.</p>')}
function spCsv(){var c=spChest(),sn={},ev={};SPC.schools.forEach(function(s){sn[s.u]=s.n});SPC.ev.forEach(function(v){ev[v.id]=spLab(v)});var q=function(x){x=String(x==null?'':x);if(/^[=+\-@]/.test(x))x="'"+x;return '"'+x.replace(/"/g,'""')+'"'},L=[['स्पर्धा','चेस्ट क्र.','इयत्ता','विद्यार्थी नाव','शाळा']].concat(SPC.rows.map(function(r){return [ev[r.ev],c[r.pen],r.c,r.n,sn[r.udise]]}));var a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['﻿'+L.map(function(x){return x.map(q).join(',')}).join('\n')],{type:'text/csv'}));a.download='spardha_nondani.csv';document.body.appendChild(a);a.click();a.remove()}

/* ---- गुणपत्रक व निकाल (केंद्र लॉगिन) ---- */
function spSn(){var m={};SPC.schools.forEach(function(s){m[s.u]=s.n});return m}
// स्पर्धेचे घटक: वैयक्तिक = विद्यार्थी (k=pen), सांघिक = शाळा संघ (k=udise)
function spUnits(v){var sn=spSn(),c=spChest(),R=SPC.rows.filter(function(r){return r.ev===v.id});if(!v.tm)return R.map(function(r){return {k:r.pen,t:r.n,s:sn[r.udise]||'',c:r.c,ch:c[r.pen]}});var m={},L=[];R.forEach(function(r){if(!m[r.udise]){m[r.udise]={k:r.udise,t:sn[r.udise]||'',s:sn[r.udise]||'',n:0};L.push(m[r.udise])}m[r.udise].n++});(SPC.xt||[]).forEach(function(x){if(x.ev===v.id&&!m[x.udise]){m[x.udise]={k:x.udise,t:sn[x.udise]||'',s:sn[x.udise]||'',n:0};L.push(m[x.udise])}});return L.sort(function(a,b){return String(a.t).localeCompare(String(b.t),'mr')})}
function spCrit(v){return v.k==='A'&&v.tm?(/song/.test(v.id)?['सूर-ताल','उच्चार/सादरीकरण','वेशभूषा/समन्वय']:/dance/.test(v.id)?['ताल/लय','सादरीकरण','वेशभूषा/समन्वय']:/quiz/.test(v.id)?['अचूक उत्तरे','वेग','सांघिक कामगिरी']:['अभिनय','संवाद/सादरीकरण','वेशभूषा/समन्वय']):null}
function spMarkPrint(){var sig='<p class="sg">परीक्षक 1: ____________ &nbsp; परीक्षक 2: ____________ &nbsp; केंद्र समन्वयक: ____________</p>';
 var body=SPC.ev.map(function(v){var U=spUnits(v);if(!U.length)return '';var cr=spCrit(v);
  if(spAtt(v))return spTbl(v,[['अ.क्र.','6%','c'],['चेस्ट','8%','c'],['इ.','5%','c'],['विद्यार्थी नाव','24%'],['शाळा','15%','sc'],['चान्स १','10%'],['चान्स २','10%'],['चान्स ३','10%'],['सर्वोत्तम','8%'],['क्र.','6%']],U.map(function(u,i){return [i+1,u.ch,u.c,esc(u.t)+'<span class="sm">'+esc(u.s)+'</span>',esc(u.s),'','','','','']}));
  if(!v.tm)return spTbl(v,[['अ.क्र.','9%','c'],['चेस्ट','10%','c'],['इ.','7%','c'],['विद्यार्थी नाव','31%'],['शाळा','21%','sc'],[v.k==='A'?'गुण':'गुण / वेळ / अंतर','13%'],['क्रमांक','9%']],U.map(function(u,i){return [i+1,u.ch,u.c,esc(u.t)+'<span class="sm">'+esc(u.s)+'</span>',esc(u.s),'','']}))+'';
  if(cr)return spTbl(v,[['अ.क्र.','7%','c'],['शाळा','26%'],['खेळाडू','8%','c'],[cr[0]+' (10)','14%'],[cr[1]+' (10)','14%'],[cr[2]+' (10)','14%'],['एकूण (30)','9%'],['क्र.','8%']],U.map(function(u,i){return [i+1,esc(u.t),u.n,'','','','','']}),'संघ');
  return spTbl(v,[['अ.क्र.','9%','c'],['शाळा','41%'],['खेळाडू','12%','c'],['गुण / निकाल','24%'],['क्रमांक','14%']],U.map(function(u,i){return [i+1,esc(u.t),u.n,'','']}),'संघ')}).join('');
 spWin('गुणपत्रक',(body||'<p class="c">अजून नोंद नाही.</p>')+sig)}
var SPRK=null,SPRM={};
function spResMap(){var m={};(SPC.res||[]).forEach(function(r){m[r.ev+'|'+r.k]=r});return m}
var SPBK='spResUi'; // सामने स्क्रीनवरून "मागे" कुठे जायचे
function spDrawList(){if(!SPC){spCen();return}SPBK='spDrawList';
 var L=SPC.ev.filter(function(v){return spBrEv(v)&&spUnits(v).length});
 X.innerHTML='<button class="g" onclick="spCen()">← मागे</button><div class="card"><h2>🎲 चिठ्ठी व सामने</h2><p class="m">1. खालील खेळ निवडा.<br>2. गैरहजर संघांचा ✔ काढा.<br>3. "चिठ्ठी काढा" दाबा. जिंकणाऱ्याच्या नावावर बटण दाबा.</p>'
 +L.map(function(v){var n=spUnits(v).length;return '<button class="g" onclick="spBrUi(\''+v.id+'\')">'+esc(spLab(v))+' – '+n+(v.tm?' संघ':' खेळाडू')+(spBrGet(v.id)?' · ✔ चिठ्ठी काढली':n<2?' · किमान 2 हवेत':' · 🎲 बाकी')+'</button>'}).join('')
 +(L.length?'':'<p>अजून एकाही शाळेने सांघिक खेळाची नोंदणी Save केलेली नाही.</p>')+'</div>'}
function spResUi(){if(!SPC){spCen();return}SPBK='spResUi';var m=spResMap(),L=SPC.ev.filter(function(v){return spUnits(v).length}),
 h='<button class="g" onclick="spCen()">← मागे</button><div class="card"><h2>✍ गुण / क्रमांक भरा</h2><p class="m">स्पर्धा निवडा. 🟢 = निकाल भरला.</p>'+L.map(function(v){var d=SPC.res.some(function(r){return r.ev===v.id&&r.rk>0});return '<button class="g" onclick="spResEv(\''+v.id+'\')">'+(d?'🟢 ':'')+esc(spLab(v))+(v.tm?' (संघ)':'')+'</button>'}).join('')+(L.length?'':'<p>अजून नोंद नाही.</p>')+'</div>';X.innerHTML=h}
var SPATT=['उंच उडी','लांब उडी','गोळा फेक','थाळी फेक'];
function spAtt(v){return !v.tm&&SPATT.indexOf(v.n)>=0}
function spAttArr(mk){var a=String(mk||'').split(';');while(a.length<3)a.push('');return a.slice(0,3).map(function(x){var n=parseFloat(String(x).replace(',','.'));return isNaN(n)?'':n})}
function spBest(a){var b=0;a.forEach(function(x){if(x!==''&&x>b)b=x});return b}
function spSortKey(a){return a.filter(function(x){return x!==''}).sort(function(x,y){return y-x})}
function spCmp(a,b){var x=spSortKey(a),y=spSortKey(b);for(var i=0;i<3;i++){var p=x[i]||0,q=y[i]||0;if(p!==q)return q-p}return 0}
function spMkShow(v,mk){if(!mk)return '';if(spAtt(v)){var b=spBest(spAttArr(mk));return b?b.toFixed(2):''}return mk}
function spAutoRank(v,vals){var R=vals.map(function(a,i){return {i:i,a:a,b:spBest(a)}}).filter(function(x){return x.b>0}).sort(function(x,y){return spCmp(x.a,y.a)}),out={},rk=0;R.forEach(function(x,j){if(j===0||spCmp(R[j-1].a,x.a)!==0)rk=j+1;out[x.i]=rk});return out}
function spResEv(id){var v=SPC.ev.filter(function(x){return x.id===id})[0],m=spResMap(),U=spUnits(v);SPRK=id;if(spBrEv(v)){spBrUi(id);return}var att=spAtt(v);
 var h='<button class="g" onclick="spResUi()">← मागे</button><div class="card"><h2>'+esc(spLab(v))+'</h2><p class="m">'+(att?'तीन चान्स भरा. सर्वोत्तम (जास्तीत जास्त) आपोआप घेतला जाईल आणि क्रमांक आपोआप ठरेल. बरोबरी असल्यास दुसरा सर्वोत्तम चान्स पाहिला जातो.':'प्रथम/द्वितीय/तृतीय क्रमांक निवडा; गुण ऐच्छिक.')+'</p>'+U.map(function(u,i){var r=m[id+'|'+u.k]||{};
  var head='<div>'+(u.ch?'<small class="m">चेस्ट '+u.ch+' · </small>':'')+'<b>'+esc(u.t)+'</b>'+(v.tm?' <small class="m">('+(u.n?u.n+' खेळाडू':'खेळाडू यादी नाही')+')</small>':'<br><small class="m">'+esc(u.s)+' · इ. '+u.c+'</small>')+'</div>';
  if(att){var a=spAttArr(r.mk);return '<div style="padding:8px 0;border-bottom:1px solid var(--l)">'+head+'<div style="display:flex;gap:6px;margin-top:6px">'+[0,1,2].map(function(k){return '<input id="a'+i+'_'+k+'" inputmode="decimal" placeholder="चान्स '+(k+1)+'" value="'+(a[k]===''?'':a[k])+'" oninput="spAttLive()" style="flex:1;min-width:0">'}).join('')+'</div><small class="m" id="ab'+i+'"></small></div>'}
  return '<div style="padding:8px 0;border-bottom:1px solid var(--l)">'+head+'<div style="display:flex;gap:6px;margin-top:6px;align-items:center"><input type="hidden" id="rk'+i+'" value="'+(r.rk||0)+'">'+[1,2,3].map(function(n){return '<button id="rb'+i+'_'+n+'" class="'+(r.rk==n?'':'g')+'" style="width:auto;margin:0;padding:8px 14px" onclick="spPickRk('+i+','+n+')">'+n+'</button>'}).join('')+'<input id="mk'+i+'" placeholder="गुण / वेळ" value="'+esc(r.mk||'')+'" style="flex:1;min-width:0"></div></div>'}).join('')+(att?'<div id="spsum" class="m" style="margin:8px 0"></div>':'')+'<p class="er" id="spre"></p><button onclick="spResSave()">✔ Save</button></div>';X.innerHTML=h;if(att)spAttLive()}
function spAttVals(U){return U.map(function(u,i){return [0,1,2].map(function(k){var e=document.getElementById('a'+i+'_'+k),n=parseFloat(String(e&&e.value||'').replace(',','.'));return isNaN(n)||n<=0?'':n})})}
function spAttLive(){var v=SPC.ev.filter(function(x){return x.id===SPRK})[0],U=spUnits(v),V=spAttVals(U),R=spAutoRank(v,V),NM=['','प्रथम','द्वितीय','तृतीय'];
 U.forEach(function(u,i){var e=document.getElementById('ab'+i),b=spBest(V[i]);if(e)e.textContent=b?'सर्वोत्तम: '+b.toFixed(2)+(R[i]&&R[i]<=3?' · '+NM[R[i]]:''):''});
 var top=U.map(function(u,i){return {u:u,r:R[i]}}).filter(function(x){return x.r&&x.r<=3}).sort(function(a,b){return a.r-b.r}),e=document.getElementById('spsum');
 if(e)e.innerHTML=top.length?'<b>निकाल:</b> '+top.map(function(x){return NM[x.r]+' – '+esc(x.u.t)}).join(' · '):''}
function spResSave(){var v=SPC.ev.filter(function(x){return x.id===SPRK})[0],U=spUnits(v),items=[],att=spAtt(v),cnt={};
 if(att){var V=spAttVals(U),R=spAutoRank(v,V);for(var i=0;i<U.length;i++){var b=spBest(V[i]),mk=V[i].map(function(x){return x===''?'':x}).join(';');items.push({k:U[i].k,rk:R[i]&&R[i]<=3?R[i]:0,mk:b?mk:''})}}
 else for(var i=0;i<U.length;i++){var rk=+document.getElementById('rk'+i).value,mk=document.getElementById('mk'+i).value;if(rk){cnt[rk]=(cnt[rk]||0)+1;if(cnt[rk]>1){document.getElementById('spre').textContent='एकच क्रमांक एकापेक्षा जास्त जणांना दिला आहे — तपासा.';return}}items.push({k:U[i].k,rk:rk,mk:mk})}
 api('/api/o/spsave',{ev:v.id,items:items}).then(function(j){if(!j||!j.ok){document.getElementById('spre').textContent='Save झाले नाही. पुन्हा प्रयत्न करा.';return}
  SPC.res=SPC.res.filter(function(r){return r.ev!==v.id});items.forEach(function(it){if(it.rk||String(it.mk).trim())SPC.res.push({ev:v.id,k:it.k,rk:it.rk,mk:String(it.mk).trim()})});spResUi()})}
function spResPrint(){var m=spResMap(),NM=['','प्रथम','द्वितीय','तृतीय'],medal={};
 var body=SPC.ev.map(function(v){var U=spUnits(v),R=[];U.forEach(function(u){var r=m[v.id+'|'+u.k];if(r&&r.rk>0)R.push({u:u,r:r})});if(!R.length)return '';R.sort(function(a,b){return a.r.rk-b.r.rk});
  R.forEach(function(x){var s=x.u.s;medal[s]=medal[s]||[0,0,0,0];medal[s][x.r.rk]++;medal[s][0]++});
  return spTbl(v,[['क्रमांक','18%','c'],[v.tm?'संघ (शाळा)':'विद्यार्थी नाव','42%'],['शाळा','26%','sc'],['गुण','14%']],R.map(function(x){return [NM[x.r.rk],esc(x.u.t)+(v.tm?'':'<span class="sm">'+esc(x.u.s)+'</span>'),esc(x.u.s),esc(spMkShow(v,x.r.mk))]}),'विजेते')}).join('');
 var sch=Object.keys(medal).sort(function(a,b){return medal[b][1]-medal[a][1]||medal[b][2]-medal[a][2]||medal[b][3]-medal[a][3]||String(a).localeCompare(String(b),'mr')});
 var tbl=sch.length?'<div class="ev"><h3><span>शाळानिहाय यश</span></h3><table><tr><th style="width:46%">शाळा</th><th class="c">प्रथम</th><th class="c">द्वितीय</th><th class="c">तृतीय</th><th class="c">एकूण</th></tr>'+sch.map(function(s){var d=medal[s];return '<tr><td>'+esc(s)+'</td><td class="c">'+d[1]+'</td><td class="c">'+d[2]+'</td><td class="c">'+d[3]+'</td><td class="c">'+d[0]+'</td></tr>'}).join('')+'</table></div>':'';
 spWin('निकाल यादी',(body||'<p class="c">अजून निकाल भरलेला नाही.</p>')+tbl+'<p class="sg">केंद्र समन्वयक सही: ____________</p>')}

// क्रमांक 1/2/3 बटणे (धावणे, बुद्धिबळ, सांघिक): परत दाबल्यास काढले जाते; एकच क्रमांक दुसऱ्याला दिल्यास आधीच्यावरून जातो
function spPickRk(i,n){var v=SPC.ev.filter(function(x){return x.id===SPRK})[0],N=spUnits(v).length,cur=+document.getElementById('rk'+i).value;
 for(var j=0;j<N;j++){var h=document.getElementById('rk'+j);if(j!==i&&+h.value===n)h.value=0}
 document.getElementById('rk'+i).value=cur===n?0:n;
 for(var j=0;j<N;j++){var val=+document.getElementById('rk'+j).value;[1,2,3].forEach(function(m){var b=document.getElementById('rb'+j+'_'+m);if(b)b.className=val===m?'':'g'})}}

/* ---- बाद फेरी (Knockout): बुद्धिबळ, खो-खो, कबड्डी, लंगडी ---- */
var SPB=null;
function spBrEv(v){return v.n==='बुद्धिबळ'||(v.tm&&v.k==='S'&&v.n.indexOf('रिले')<0)}
function spBrGet(id){var r=(SPC.br||[]).filter(function(x){return x.ev===id})[0];if(!r)return null;try{return JSON.parse(r.js)}catch(e){return null}}
function spBrBuild(keys){var a=keys.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}
 var N=a.length,size=2;while(size<N)size*=2;var b=size-N,half=size/2,bye={},p=[],idx=0,i2;
 for(i2=0;i2<b;i2++)bye[Math.floor(i2*half/b)]=1;
 for(var m=0;m<half;m++){p.push(a[idx++]);p.push(bye[m]?null:a[idx++])}
 return {p:p,w:{}}}
function spBrLoser(m){return m.w?(m.w===m.a?m.b:m.a):null}
function spBrCalc(js){var p=js.p,size=p.length,R=[],m0=[],m,prev;
 for(m=0;m<size/2;m++){var a=p[2*m],b=p[2*m+1],w=js.w['0,'+m];if(a&&!b)w=a;else if(!a&&b)w=b;else if(w!==a&&w!==b)w=null;m0.push({a:a,b:b,w:w||null,auto:!(a&&b)})}
 R.push(m0);prev=m0;
 while(prev.length>1){var nx=[];for(m=0;m<prev.length/2;m++){var a2=prev[2*m].w,b2=prev[2*m+1].w,w2=js.w[R.length+','+m];if(!w2||(w2!==a2&&w2!==b2))w2=null;nx.push({a:a2,b:b2,w:w2,auto:false})}R.push(nx);prev=nx}
 var L=R.length-1,fin=R[L][0],T=null,rk={};
 if(L>=1&&!(SPB&&SPB.v&&SPB.v.tm)){var sA=R[L-1][0],sB=R[L-1][1],la=spBrLoser(sA),lb=spBrLoser(sB),ready=!!(sA.w&&sB.w),tw=null;
  if(ready){if(la&&lb){tw=js.w.t;if(tw!==la&&tw!==lb)tw=null}else tw=la||lb||null}
  T={a:la,b:lb,w:tw,ready:ready,auto:ready&&!(la&&lb)}}
 if(fin.w){rk[fin.w]=1;var l2=spBrLoser(fin);if(l2)rk[l2]=2}
 if(T&&T.w)rk[T.w]=3;
 return {R:R,T:T,rk:rk,L:L}}
function spBrUi(id){var v=SPC.ev.filter(function(x){return x.id===id})[0],U=spUnits(v),js=spBrGet(id);SPB={id:id,v:v,U:U,js:js};
 var map={};U.forEach(function(u){map[u.k]=u});SPB.map=map;
 if(U.length<2){X.innerHTML='<button class="g" onclick="'+SPBK+'()">← मागे</button><div class="card"><h2>'+esc(spLab(v))+'</h2><p>सामने घेण्यासाठी किमान २ '+(v.tm?'संघ':'खेळाडू')+' लागतात (सध्या '+U.length+').</p></div>';return}
 if(js){var ab=js.ab||[],cur=U.map(function(u){return u.k}).filter(function(k){return ab.indexOf(k)<0}).sort().join(','),old=js.p.filter(function(x){return x}).sort().join(',');if(cur!==old){SPB.stale=1}}
 spBrDraw()}
function spBrNm(k){var u=SPB.map[k];if(!u)return '—';return u.t+(SPB.v.tm?'':' · '+u.s)}
function spBrDraw(){var v=SPB.v,js=SPB.js,NM=['','प्रथम','द्वितीय','तृतीय'],h='<button class="g" onclick="'+SPBK+'()">← मागे</button><div class="card"><h2>'+esc(spLab(v))+' – सामने</h2><p class="m">'+SPB.U.length+(v.tm?' संघ':' खेळाडू')+'. जोडी चिठ्ठीने ठरते. जिंकणाऱ्याच्या नावावर बटण दाबा. '+(v.tm?'सांघिक स्पर्धेत फक्त प्रथम व द्वितीय क्रमांक.':'उपांत्य फेरीत हरलेल्यांचा तृतीय क्रमांकाचा सामना होतो.')+'</p>';
 if(!js){var ab0=SPB.ab||[];h+='<p><b>उपस्थित असलेल्यांवरच ✔ ठेवा.</b> गैरहजर असलेल्यांचा ✔ काढा; त्यांना चिठ्ठीत घेतले जाणार नाही.</p>'+SPB.U.map(function(u,i){return '<label style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid #ddd;text-align:left;margin:0;width:100%"><input type="checkbox" class="brp" value="'+esc(u.k)+'"'+(ab0.indexOf(u.k)<0?' checked':'')+' style="width:26px;height:26px;min-width:26px;margin:0;flex:none"><span style="flex:1;text-align:left">'+esc(spBrNm(u.k))+'</span></label>'}).join('')+'<button onclick="spBrDraw0()">🎲 चिठ्ठी काढा (जोड्या ठरवा)</button>'+(spHasGp(v)?'<button class="g" onclick="spGp()">🖨 कोरे गुणपत्रक (अधिकृत नमुना)</button>':'')+'</div>';X.innerHTML=h;return}
 if(js.ab&&js.ab.length)h+='<p class="m">गैरहजर: '+js.ab.map(spBrNm).map(esc).join(', ')+'</p>';
 if(SPB.stale)h+='<p class="er">नोंदणी बदलली आहे, म्हणून नवी चिठ्ठी काढा.</p>';
 var c=spBrCalc(js),R=c.R;
 var sm=[1,2,3].map(function(n){var k=Object.keys(c.rk).filter(function(x){return c.rk[x]===n})[0];return k?'<b>'+NM[n]+':</b> '+esc(spBrNm(k)):''}).filter(function(x){return x}).join('<br>');
 h+=(sm?'<div style="padding:8px;background:var(--l,#eef);border-radius:8px;margin:8px 0">'+sm+'</div>':'')+'</div>';
 R.forEach(function(rd,r){var nm=r===c.L?'अंतिम सामना':r===c.L-1?'उपांत्य फेरी':'फेरी '+(r+1);h+='<div class="card"><h2>'+nm+'</h2>'+rd.map(function(m,mi){return spBrMatch(r+','+mi,m,mi+1)}).join('')+'</div>'});
 if(c.T)h+='<div class="card"><h2>तृतीय क्रमांकाचा सामना</h2>'+(c.T.ready?(c.T.auto?'<p class="m">'+(c.T.w?esc(spBrNm(c.T.w))+' आपोआप तृतीय (समोर कोणी नाही).':'—')+'</p>':spBrMatch('t',c.T,'')):'<p class="m">उपांत्य फेरी संपल्यावर येथे सामना येईल.</p>')+'</div>';
 h+='<div class="card"><button class="g" onclick="spBrPrint()">🖨 सामना पत्रक छापा</button>'+(spHasGp(v)?' <button class="g" onclick="spGp()">🖨 गुणपत्रक (अधिकृत नमुना)</button>':'')+(SPB.v.tm?' <button class="g" onclick="spBrTally()">🖨 गुणनोंद तक्ता (खेळताना)</button>':'')+(SPB.v.tm&&SPB.v.n.indexOf('खो')>=0?' <button class="g" onclick="spKkSheet()">🖨 खो-खो गुणपत्रक (अधिकृत नमुना)</button>':'')+' <button class="g" onclick="spBrRedo()">🎲 पुन्हा चिठ्ठी काढा (निकाल पुसला जाईल)</button></div>';X.innerHTML=h}
function spBrMatch(key,m,no){var h='<div style="padding:8px 0;border-bottom:1px solid var(--l)">'+(no?'<small class="m">सामना '+no+'</small>':'');
 if(m.auto&&!(m.a&&m.b))return h+'<div>'+esc(spBrNm(m.a||m.b))+' <small class="m">(बाय – पुढे)</small></div></div>';
 var sc=(SPB.js.sc||{})[key]||{};
 [m.a,m.b].forEach(function(k){h+=k?'<div style="display:flex;gap:6px;align-items:center;margin:4px 0"><button class="'+(m.w===k?'':'g')+'" style="flex:1;text-align:left" onclick="spBrPick(\''+key+'\',\''+k+'\')">'+(m.w===k?'✔ ':'')+esc(spBrNm(k))+'</button><input type="number" inputmode="numeric" placeholder="गुण" style="width:70px" value="'+(sc[k]==null?'':esc(sc[k]))+'" onchange="spBrScore(\''+key+'\',\''+k+'\',this.value)"></div>':'<div class="m" style="margin:4px 0">… (मागील सामना बाकी)</div>'});
 return h+'</div>'}
function spBrScore(key,k,val){var js=SPB.js;js.sc=js.sc||{};js.sc[key]=js.sc[key]||{};if(val==='')delete js.sc[key][k];else js.sc[key][k]=+val;
 var c=spBrCalc(js),m=key==='t'?c.T:c.R[+key.split(',')[0]][+key.split(',')[1]];
 if(m&&m.a&&m.b&&js.sc[key][m.a]!=null&&js.sc[key][m.b]!=null){var x=js.sc[key][m.a],y=js.sc[key][m.b];if(x!==y){var w=x>y?m.a:m.b;if(js.w[key]!==w){js.w[key]=w;var c2=spBrCalc(js),nw={};c2.R.forEach(function(rd,r){rd.forEach(function(mm,mi){if(mm.w&&!mm.auto)nw[r+','+mi]=mm.w})});if(c2.T&&c2.T.w&&!c2.T.auto)nw.t=c2.T.w;js.w=nw}}}
 spBrSave()}
function spBrPrint(){var js=SPB.js;if(!js)return;var c=spBrCalc(js),rows=[],nm=function(k){return k?esc(spBrNm(k)):'………'};
 c.R.forEach(function(rd,r){var t=r===c.L?'अंतिम सामना':r===c.L-1&&c.L>0?'उपांत्य फेरी':'फेरी '+(r+1);rd.forEach(function(m,mi){if(m.auto&&!(m.a&&m.b))return;rows.push([t,mi+1,nm(m.a),'',nm(m.b),'',''])})});
 if(c.T)rows.push(['तृतीय क्रमांक',1,nm(c.T.a),'',nm(c.T.b),'','']);
 spWin(spLab(SPB.v)+' – सामना पत्रक',spTbl(SPB.v,[['फेरी','13%'],['क्र.','5%','c'],['संघ/खेळाडू अ','27%'],['गुण','8%'],['संघ/खेळाडू ब','27%'],['गुण','8%'],['विजेता','12%']],rows,'सामने'),'')}
function spBrTally(){var js=SPB.js;if(!js)return;var c=spBrCalc(js),L=[],nm=function(k){return k?esc(spBrNm(k)):'………………'};
 c.R.forEach(function(rd,r){var t=r===c.L?'अंतिम सामना':r===c.L-1&&c.L>0?'उपांत्य फेरी':'फेरी '+(r+1);rd.forEach(function(m,mi){if(m.auto&&!(m.a&&m.b))return;L.push([t+' – सामना '+(mi+1),m.a,m.b])})});
 var box=function(n){var o='';for(var i=1;i<=n;i++)o+='<span class="bx">'+i+'</span>';return o};
 var h=L.map(function(x){return '<div class="mt"><h3>'+esc(spLab(SPB.v))+' · '+x[0]+'</h3>'+[x[1],x[2]].map(function(k){return '<table><tr><th colspan="3" style="text-align:left">संघ: '+nm(k)+'</th></tr>'
  +['पहिला डाव','दुसरा डाव'].map(function(d){return '<tr><td style="width:14%"><b>'+d+'</b></td><td style="width:14%">गुण (गोल करा)</td><td>'+box(25)+'</td></tr><tr><td></td><td>बाद (गोल करा)</td><td>'+box(12)+'</td></tr>'}).join('')
  +'<tr><td colspan="2"><b>एकूण गुण</b></td><td style="height:26px"></td></tr></table>'}).join('')+'<p style="margin:6px 0">विजेता संघ: ____________________ &nbsp; पंच सही: ____________</p></div>'}).join('');
 var w=document.createElement('style');
 spWin(spLab(SPB.v)+' – गुणनोंद तक्ता','<style>.mt{break-inside:avoid;margin-bottom:14px;border:2px solid #000;padding:6px}.mt h3{margin:0 0 6px;font-size:14px}.mt table{width:100%;border-collapse:collapse;margin-bottom:6px}.mt td,.mt th{border:1px solid #000;padding:3px;font-size:12px}.bx{display:inline-block;width:20px;height:20px;line-height:20px;text-align:center;border:1px solid #777;margin:1px;font-size:11px}</style>'+h,'')}
function spKkSheet(){var js=SPB.js;if(!js)return;var c=spBrCalc(js),v=SPB.v,M=[],dv=function(n){return String(n).replace(/\d/g,function(d){return '०१२३४५६७८९'.charAt(d)})};
 c.R.forEach(function(rd,r){var t=r===c.L?'अंतिम सामना':r===c.L-1&&c.L>0?'उपांत्य फेरी':'फेरी '+(r+1);rd.forEach(function(m,mi){if(m.auto&&!(m.a&&m.b))return;M.push([t+' – सामना '+(mi+1),m.a,m.b])})});
 var pl=function(k){return k?SPC.rows.filter(function(r){return r.ev===v.id&&r.udise===k}).map(function(r){return r.n}):[]};
 var cell=function(n){var o='';for(var i=0;i<n;i++)o+='<td></td>';return o};
 var half=function(k,nm){var P=pl(k),h='<div class="hf"><table><tr><td colspan="8">संघाचे नाव :- <b>'+(k?esc(spBrNm(k)):'')+'</b></td></tr><tr><td class="l">पहिले सात खेळाडू</td>'+cell(7)+'</tr><tr><td class="l">बदली खेळाडू</td>'+cell(5)+'<td></td><td></td></tr>'
  +'<tr><td class="l" rowspan="2">बुडीत काळ</td><td colspan="2">पहिला डाव</td><td>अधिकृत</td><td colspan="2">दुसरा डाव</td><td colspan="2">अधिकृत</td></tr><tr><td colspan="2">&nbsp;</td><td></td><td colspan="2"></td><td colspan="2"></td></tr>'
  +'<tr><td class="l">ताकीद दिलेल्या खेळाडूंचा क्र.</td>'+cell(7)+'</tr><tr><td class="l">निलंबित केलेल्या खेळाडूंचा क्र.</td>'+cell(7)+'</tr><tr><td class="l">वेळ सामना</td>'+cell(7)+'</tr></table>'
  +'<table><tr><td></td><td colspan="2">सामना</td><td colspan="2">एकूण</td><td colspan="2">सामना</td><td>एकूण</td></tr><tr><td class="l">क्रमांकाने ५ चढाई करणारे</td>'+cell(7)+'</tr><tr><td class="l">गुण</td>'+cell(7)+'</tr></table>'
  +'<table><tr><th style="width:8%">अ.क्र.</th><th>खेळाडूचे नाव</th><th style="width:22%">खेळाडू क्रमांक</th></tr>';
  for(var i=0;i<12;i++)h+='<tr><td class="c">'+dv(i+1)+'</td><td>'+(P[i]?esc(P[i]):'')+'</td><td></td></tr>';
  h+='<tr><td colspan="3">व्यवस्थापक :-</td></tr></table><p class="gp">गुण :-</p><table class="g">';
  for(var r2=0;r2<5;r2++){h+='<tr>';for(var q=1;q<=10;q++)h+='<td class="c">'+dv(r2*10+q)+'</td>';h+='</tr>'}
  h+='</table><table><tr><th>तपशील</th><th>बाद</th><th>बोनस गुण</th><th>लोन</th><th>तांत्रिक गुण</th><th>एकूण</th></tr>'+['पहिला डाव','दुसरा डाव','५ चढाया','आकस्मिक चढाई','एकूण'].map(function(x){return '<tr><td>'+x+'</td><td></td><td></td><td></td><td></td><td></td></tr>'}).join('')+'</table>'
  +'<p class="sg">'+(nm?'रेषा पंच :- १) ........................ सही ........<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;२) ........................ सही ........':'गुण लेखक :- ........................ सही ........<br>वेळाधिकारी ........................ सही ........')+'</p></div>';return h};
 var css='<style>body{font:10px system-ui}.pg{break-after:page;padding-bottom:2mm}.pg:last-child{break-after:auto}.hd{text-align:center;margin:0 0 3px}.hd b{font-size:15px}.hd i{font-size:13px;font-style:normal;font-weight:700}.pg p{margin:3px 0}.cols{display:flex;gap:6mm}.hf{flex:1;min-width:0}.hf table{width:100%;border-collapse:collapse;margin-bottom:2px;table-layout:fixed}.hf td,.hf th{border:1px solid #000;padding:2px 3px;height:14px;font-size:9.5px;word-break:break-word}.hf td.l{width:26%;font-size:9px}.hf td.c{text-align:center}.hf table.g td{height:15px;padding:1px}.gp{font-weight:700;margin:2px 0}.sg{line-height:1.8;font-size:9.5px}</style>';
 var h=css+M.map(function(m){return '<div class="pg"><p class="hd"><b>जिल्हा क्रीडा अधिकारी कार्यालय, सांगली</b><br><i>खो - खो गुणपत्रक</i></p><p>स्पर्धेचे नाव / प्रकार :- <b>केंद्रस्तरीय कला व क्रीडा स्पर्धा 2026-27 · '+esc(spLab(v))+' · '+m[0]+'</b></p><p>संघाचे नाव :- <b>'+(m[1]?esc(spBrNm(m[1])):'………')+'</b> &nbsp;&nbsp; संघाचे नाव :- <b>'+(m[2]?esc(spBrNm(m[2])):'………')+'</b></p><p>दिनांक :- ............ &nbsp; वेळ :- ............ &nbsp; ठिकाण :- ................ &nbsp; ........... संघाने नाणेफेक जिंकली, निवड : क्रीडांगण / चढाई</p><div class="cols">'+half(m[1],1)+half(m[2],0)+'</div></div>'}).join('');
 spWin('खो-खो गुणपत्रक',h,'')}
function spBrDraw0(){var bx=document.querySelectorAll('.brp'),keys=[],ab=[];if(!bx.length){keys=SPB.U.map(function(u){return u.k})}else for(var i=0;i<bx.length;i++)(bx[i].checked?keys:ab).push(bx[i].value);
 if(keys.length<2){alert('किमान २ उपस्थित '+(SPB.v.tm?'संघ':'खेळाडू')+' हवेत.');return}
 SPB.js=spBrBuild(keys);SPB.js.ab=ab;SPB.stale=0;spBrSave()}
function spBrRedo(){if(!confirm('नवी चिठ्ठी काढली तर आधीचे सर्व सामन्यांचे निकाल पुसले जातील. पुढे जायचे?'))return;SPB.ab=SPB.js.ab||[];SPB.js=null;spBrDraw()}
function spBrPick(key,k){var js=SPB.js,cur=spBrCalc(js);if(js.w[key]===k)delete js.w[key];else js.w[key]=k;
 var c=spBrCalc(js),w={};c.R.forEach(function(rd,r){rd.forEach(function(m,mi){if(m.w&&!m.auto)w[r+','+mi]=m.w})});if(c.T&&c.T.w&&!c.T.auto)w.t=c.T.w;js.w=w;spBrSave()}
function spBrSave(){var js=SPB.js,c=spBrCalc(js),items=SPB.U.map(function(u){return {k:u.k,rk:c.rk[u.k]||0,mk:''}}),id=SPB.id;
 api('/api/o/spbr',{ev:id,js:JSON.stringify(js),items:items}).then(function(j){if(!j||!j.ok){alert('Save झाले नाही. पुन्हा प्रयत्न करा.');return}
  SPC.br=(SPC.br||[]).filter(function(x){return x.ev!==id});SPC.br.push({ev:id,js:JSON.stringify(js)});
  SPC.res=SPC.res.filter(function(r){return r.ev!==id});items.forEach(function(it){if(it.rk)SPC.res.push({ev:id,k:it.k,rk:it.rk,mk:''})});spBrDraw()})}

/* ---- कला / क्रीडा समिती (पंच) ---- */
var SPCM=null;
function spCm(){X.innerHTML='<p class="m">लोड होत आहे…</p>';api('/api/o/spcm',{}).then(function(j){if(!j||!j.ok){X.innerHTML='<div class="card"><p>लोड झाले नाही.</p></div>';return}SPCM=j;spCmDraw()})}
function spCmDraw(){var j=SPCM,sn={};j.schools.forEach(function(s){sn[s.u]=s.n||s.u});
 var h='<button class="g" onclick="spCen()">← मागे</button><div class="card"><h2>👥 कला / क्रीडा समिती (पंच)</h2><p class="m">प्रत्येक शिक्षकासमोर कला, क्रीडा आणि/किंवा प्रश्नमंजुषा-बुद्धिबळ समितीसाठी ✔ करा. एकच शिक्षक दोन्हींत असू शकतो.</p><p><b>कला: <span id="cmA">0</span> · क्रीडा: <span id="cmS">0</span> · प्रश्नमंजुषा/बुद्धिबळ: <span id="cmQ">0</span></b></p><button onclick="spCmSave()">💾 जतन करा</button> <button class="g" onclick="spCmPrint()">🖨 समिती यादी छापा</button></div>',last='';
 j.t.forEach(function(x,i){if(x.u!==last){last=x.u;h+='<div class="card" style="margin-bottom:0"><h2 style="font-size:15px">'+esc(sn[x.u]||x.u)+'</h2></div>'}
  h+='<div style="display:flex;align-items:center;gap:10px;padding:10px 6px;border-bottom:1px solid #ddd;text-align:left"><span style="flex:1;text-align:left">'+esc(x.n)+(x.m?'<br><small class="m">'+esc(x.m)+'</small>':'')+'</span>'
  +'<label style="display:flex;align-items:center;gap:4px;margin:0;width:auto"><input type="checkbox" class="cmA" data-i="'+i+'"'+(x.g.indexOf('A')>=0?' checked':'')+' onchange="spCmCnt()" style="width:24px;height:24px;margin:0;flex:none">कला</label>'
  +'<label style="display:flex;align-items:center;gap:4px;margin:0;width:auto"><input type="checkbox" class="cmS" data-i="'+i+'"'+(x.g.indexOf('S')>=0?' checked':'')+' onchange="spCmCnt()" style="width:24px;height:24px;margin:0;flex:none">क्रीडा</label>'
  +'<label style="display:flex;align-items:center;gap:4px;margin:0;width:auto"><input type="checkbox" class="cmQ" data-i="'+i+'"'+(x.g.indexOf('Q')>=0?' checked':'')+' onchange="spCmCnt()" style="width:24px;height:24px;margin:0;flex:none">प्रश्न/बु.</label></div>'});
 X.innerHTML=h;spCmCnt()}
function spCmCnt(){document.getElementById('cmA').textContent=document.querySelectorAll('.cmA:checked').length;document.getElementById('cmS').textContent=document.querySelectorAll('.cmS:checked').length;document.getElementById('cmQ').textContent=document.querySelectorAll('.cmQ:checked').length}
function spCmGet(){var o=SPCM.t.map(function(x){return {sh:x.sh,g:[]}});document.querySelectorAll('.cmA:checked').forEach(function(e){o[+e.dataset.i].g.push('A')});document.querySelectorAll('.cmS:checked').forEach(function(e){o[+e.dataset.i].g.push('S')});document.querySelectorAll('.cmQ:checked').forEach(function(e){o[+e.dataset.i].g.push('Q')});return o}
function spCmSave(){var sel=spCmGet();api('/api/o/spcm',{sel:sel}).then(function(j){if(!j||!j.ok){alert('जतन झाले नाही. पुन्हा प्रयत्न करा.');return}SPCM=j;alert('समिती जतन झाली.');spCmDraw()})}
function spCmPrint(){var sel=spCmGet(),sn={};SPCM.schools.forEach(function(s){sn[s.u]=s.n||s.u});
 var blk=function(g,t){var L=SPCM.t.filter(function(x,i){return sel[i].g.indexOf(g)>=0});return '<div class="ev"><h3><span>'+t+'</span><span>'+L.length+' सदस्य</span></h3><table><tr><th class="c" style="width:7%">अ.क्र.</th><th style="width:34%">नाव</th><th style="width:34%">शाळा</th><th style="width:25%">सही</th></tr>'+L.map(function(x,i){return '<tr><td class="c">'+(i+1)+'</td><td>'+esc(x.n)+'</td><td>'+esc(sn[x.u]||x.u)+'</td><td></td></tr>'}).join('')+'</table></div>'};
 spWin('कला / क्रीडा समिती (पंच)',blk('A','कला समिती')+blk('S','क्रीडा समिती')+blk('Q','प्रश्नमंजुषा / बुद्धिबळ समिती'),'')}

/* ---- अधिकृत नमुने: सांघिक खेळाडू यादी, गुणपत्रक (लंगडी / खो-खो / कबड्डी) ---- */
function spDist(){return SPKN==='कडबगाव'?['सोलापूर','अक्कलकोट']:['सांगली','जत']}
function spDob(d){var m=String(d||'').match(/^(\d{4})-(\d\d?)-(\d\d?)/);return m?('0'+m[3]).slice(-2)+'/'+('0'+m[2]).slice(-2)+'/'+m[1]:String(d||'')}
// विद्यार्थ्यांनुसार एकच: मुले, मुली किंवा (मिश्र संघ) मुले-मुली
function spMG(R){var m=R.some(function(r){return r.g==='M'}),f=R.some(function(r){return r.g==='F'});return m&&f?'मुले-मुली':m?'मुले':f?'मुली':'मुले / मुली'}
function spGat(v){return (v.gr==='P'?'इ. 3 री ते 5 वी':'इ. 6 वी ते 8 वी')+' · '+(v.g==='M'?'मुले':'मुली')}
function spOffHd(t){var D=spDist();return '<div class="oh"><b>महाराष्ट्र शासन, शालेय शिक्षण विभाग</b><br>जिल्हा परिषद शिक्षण विभाग, '+D[0]+'<br>शालेय कला व क्रीडा स्पर्धा – 2026<br><u><b>'+t+'</b></u></div>'}
// spWin चे नेहमीचे शीर्षक लपवून अधिकृत शीर्षक वापरतो
var SPOCSS='<style>.hd{display:none}.pg{break-after:page;margin-bottom:24px;padding:0 1mm}.pg:last-child{break-after:auto}.oh{text-align:center;border-bottom:2px solid #000;padding-bottom:6px;margin-bottom:8px;line-height:1.5}.pg p{margin:8px 0}.ft{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:44px}.pg table{width:100%;border-collapse:collapse;table-layout:fixed}.pg td,.pg th{border:1px solid #000;padding:4px 3px;font-size:12px;overflow-wrap:break-word}.pg td{height:20px}.pg .c{text-align:center}.sph{display:block;margin:0 auto;width:100%;max-width:14mm;aspect-ratio:4/5;object-fit:cover}@media print{.sph{width:10mm;height:12.5mm}}.two{display:flex;gap:6mm}.two>div{flex:1;min-width:0}.pg .nt td,.pg .nt th{height:14px;padding:2px 1px;text-align:center;font-size:11px}@media screen and (max-width:600px){.pg th:nth-child(1){width:7%!important}.pg td,.pg th{font-size:9px;padding:2px 1px}.two{gap:6px}}</style>';
// संघ = {v: स्पर्धा, s: शाळा, R: [{n,c,b,j}]}
// अधिकृत याद्यांसाठी फोटो: शाळेत आधीच आणून ठेवतो; नसल्यास आणून "यादी उघडा" बटण (पॉप-अप अडू नये म्हणून)
var SPGOT=false,SPGO=null;
function spPhCell(r){var u=SPPH[r.p||r.pen];return u?'<img class="sph" src="'+esc(u)+'" alt="">':''}
function spPhLoad(us,fn,back){var img={},i=0;spPhWait();
 function done(){SPPH=img;SPGOT=!us;SPGO=fn;X.innerHTML='<button class="g" onclick="'+back+'()">← मागे</button><div class="card"><p>यादी तयार आहे. फोटो: <b>'+Object.keys(img).length+'</b></p><button onclick="SPGO()">📄 यादी उघडा</button></div>'}
 function next(){if(us&&i>=us.length){done();return}api(us?'/api/o/spph':'/api/s/spphget',us?{udise:us[i++]}:{}).then(function(j){if(!j||!j.ok){spPhFail(back+'()');return}Object.assign(img,j.img||{});if(us)next();else done()})}
 next()}
function spPhS(fn){if(SPGOT||SPD||SPM)fn();else spPhLoad(null,fn,'spDraw')}
function spPhC(fn){var us={};SPC.rows.forEach(function(r){us[r.udise]=1});us=Object.keys(us);if(!us.length)fn();else spPhLoad(us,fn,'spCen')}
function spFormPrint(T){if(!T.length){alert('अजून एकही सांघिक खेळ संघ नोंदवलेला नाही.');return}var D=spDist();
 var body=T.map(function(t){var h='<div class="pg">'+spOffHd('खेळाडू यादी')+'<p><b>शाळा:</b> '+esc(t.s)+' &nbsp; <b>केंद्र:</b> '+esc(SPKN)+' &nbsp; <b>ता.:</b> '+D[1]+'</p><p><b>खेळ बाब:</b> '+esc(t.v.n)+' &nbsp; <b>गट:</b> '+spGat(t.v)+'</p><table><tr><th style="width:6%">अ.क्र.</th><th style="width:34%">खेळाडूचे नाव</th><th style="width:7%">इयत्ता</th><th style="width:18%">जन्म तारीख</th><th style="width:8%">ज.र.नं</th><th style="width:15%">फोटो</th><th style="width:12%">स्वाक्षरी</th></tr>';
  for(var i=0;i<Math.max(15,t.R.length);i++){var r=t.R[i]||{};h+='<tr><td class="c">'+(i+1)+'</td><td>'+esc(r.n||'')+'</td><td class="c">'+(r.c||'')+'</td><td class="c">'+esc(spDob(r.b))+'</td><td class="c">'+esc(r.j||'')+'</td><td>'+spPhCell(r)+'</td><td></td></tr>'}
  return h+'</table><p>क्रीडा मार्गदर्शक: ________________ &nbsp; व्यवस्थापक: ________________</p><div class="ft"><span>क्रीडा शिक्षक स्वाक्षरी</span><span>केंद्रप्रमुख</span><span>मुख्याध्यापक (सही व शिक्का)</span></div></div>'}).join('');
 spWin('खेळाडू यादी',SPOCSS+body,'')}
function spFormEv(v){return v.tm&&v.k==='S'}
function spFormSch(){if(SPD||SPM){alert('आधी "सर्व नोंदणी Save करा" दाबा.');return}var by={};SP.st.forEach(function(s){by[s.p]=s});
 spFormPrint(SP.ev.filter(function(v){return spFormEv(v)&&spCnt(v.id)}).map(function(v){return {v:v,s:SP.school,R:Object.keys(SPS[v.id]).map(function(p){return by[p]||{}}).sort(function(a,b){return a.c-b.c||String(a.n).localeCompare(String(b.n),'mr')})}}))}
function spFormCen(){var sn=spSn(),T=[];SPC.ev.filter(spFormEv).forEach(function(v){var m={};SPC.rows.forEach(function(r){if(r.ev===v.id)(m[r.udise]=m[r.udise]||[]).push(r)});Object.keys(m).forEach(function(u){T.push({v:v,s:sn[u]||u,R:m[u]})})});
 T.sort(function(a,b){return String(a.s).localeCompare(String(b.s),'mr')});spFormPrint(T)}
function spHasGp(v){return /लंगडी|खो-खो|कबड्डी/.test(v.n)}
function spGp(){var v=SPB.v,D=spDist(),M=[];
 if(SPB.js){var c=spBrCalc(SPB.js);c.R.forEach(function(rd,r){rd.forEach(function(m,mi){if(m.auto&&!(m.a&&m.b))return;M.push([(r===c.L?'अंतिम सामना':r===c.L-1&&c.L>0?'उपांत्य फेरी':'फेरी '+(r+1))+' – सामना '+(mi+1),m.a,m.b])})})}
 if(!M.length)M=[['',null,null]];
 var grid=function(n){var h='<table class="nt">';for(var i=1;i<=n;i++){if((i-1)%10===0)h+='<tr>';h+='<td>'+i+'</td>';if(i%10===0||i===n){for(var k=i;k%10;k++)h+='<td></td>';h+='</tr>'}}return h+'</table>'},lg=v.n==='लंगडी';
 var dav=function(t){return '<p><b>'+t+' – संरक्षक बाद</b></p>'+grid(30)+'<p>एकूण बाद =</p>'+(lg?'<p>लंगडी बाद</p><table class="nt"><tr>'+[1,2,3,4,5,6,7,8,9].map(function(i){return '<td>'+i+'</td>'}).join('')+'</tr></table>':'')};
 var side=function(nm,k){return '<div><p><b>'+nm+' संघ:</b> '+(k?esc(spBrNm(k)):'……………')+'</p>'+dav('पहिला डाव')+dav('दुसरा डाव')+'</div>'};
 var body=M.map(function(m){return '<div class="pg">'+spOffHd('गुणपत्रक')+'<p class="c">पंचायत समिती, शिक्षण विभाग, '+D[1]+'</p><p><b>खेळ बाब:</b> '+esc(v.n)+' &nbsp; <b>गट:</b> '+spGat(v)+'</p><p><b>केंद्रस्तर:</b> '+esc(SPKN)+(m[0]?' &nbsp; <b>'+m[0]+'</b>':'')+'</p><p>स्थळ: ................................................ &nbsp; दिनांक: ..... / ..... / 20.....</p><p>............................ संघाने नाणेफेक जिंकून आक्रमण / संरक्षण स्वीकारले.</p><div class="two">'+side('अ',m[1])+side('ब',m[2])+'</div><p style="margin-top:16px">............................ संघाने ............................ वर .......... गुणांनी विजय मिळविला.</p><div class="ft"><span>पंच 1: ...........</span><span>पंच 2: ...........</span><span>सरपंच: ...........</span>'+(lg?'<span>वेळाधिकारी: ...........</span>':'')+'</div></div>'}).join('');
 spWin(v.n+' गुणपत्रक',SPOCSS+body,'')}

/* ---- कला स्पर्धा: अधिकृत गुणपत्रक व याद्या ---- */
var SPAG={
 'वक्तृत्व':{t:'वक्तृत्व स्पर्धा',x:'विषय निवड क्रमांक',P:'विषय (वेळ २.३० ते ५.०० मिनिटे): १) माझा समृद्ध महाराष्ट्र २) मी शेतकरी बोलतोय ३) पाणी वाचवा जीवन वाचवा',U:'विषय (वेळ ४.३० ते ५ मिनिटे): १) माझा समृद्ध भारत २) दुष्काळ: नैसर्गिक आपत्ती की मानवी चूक? ३) कृत्रिम बुद्धिमत्ता (AI) दैनंदिन जीवनासाठी वरदान की शाप?',
  c:[['विषयाची मांडणी व विषय ज्ञान',25],['विचारांची मांडणी व सुसंगती',20],['भाषाशैली व शब्दसंपत्ती',15],['उच्चार, आवाजातील चढउतार व स्पष्टता',15],['आत्मविश्वास, देहबोली व हावभाव',15],['प्रभावी सुरुवात व समर्पक समारोप',10]]},
 'चित्रकला':{t:'चित्रकला स्पर्धा',P:'विषय: माझा निसर्गरम्य गाव. कागद आकार २९×३० सें.मी. (२ सें.मी. बॉर्डर).',U:'विषय: निसर्गाची हाक विद्यार्थ्यांची साथ. कागद आकार २८×३८ सें.मी. (२ सें.मी. बॉर्डर).',n:'वेळ ९० मिनिटे. कागदाच्या मागे विद्यार्थ्याचे नाव, शाळा, इयत्ता, गट लिहून पर्यवेक्षकाची दिनांकित स्वाक्षरी घ्यावी.',
  c:[['विषयानुरूप चित्र',25],['कल्पकता व सर्जनशीलता',20],['रंगसंगती व रंगाचा योग्य वापर',20],['रेखाटन व आकारांचे प्रमाण',15],['स्वच्छता, नीटनेटकेपणा व सादरीकरण',10],['एकंदरीत प्रभाव',10]]},
 'हस्ताक्षर':{t:'हस्ताक्षर स्पर्धा',P:'विरामचिन्हे व जोडाक्षरे असलेला २० ते २५ ओळींचा उतारा.',U:'विरामचिन्हे व जोडाक्षरे असलेला ३० ते ३५ ओळींचा उतारा.',n:'झेरॉक्स प्रत व आखीव कागद दिला जाईल. लेखन वेळ कमाल २० मिनिटे. कागदाच्या मागे विद्यार्थ्याचे नाव, शाळा, इयत्ता, गट लिहून पर्यवेक्षकाची दिनांकित स्वाक्षरी घ्यावी.',
  c:[['अक्षराची सुंदरता व वळण',25],['आकार व एकसारखेपणा',20],['शुद्धलेखन व विरामचिन्हे',20],['शब्द व अक्षरातील योग्य अंतर',15],['ओळींचे नियोजन व सरळपणा',10],['स्वच्छता व नीटनेटकेपणा',5],['मजकुराची पूर्णता',5]]},
 'निबंध':{t:'निबंध स्पर्धा',P:'विषय (२०० शब्द): १) माझ्या स्वप्नातील माझे गाव २) जलसाक्षरता काळाची गरज',U:'विषय (३०० शब्द): १) वृक्ष संवर्धन व मानवी जीवन २) दुष्काळ ते जलसमृद्धी – आपली भूमिका',n:'दोन्ही गटांसाठी वेळ ६० मिनिटे (आखीव फुलस्केप कागद). कागदाच्या मागे विद्यार्थ्याचे नाव, शाळा, इयत्ता, गट लिहून पर्यवेक्षकाची दिनांकित स्वाक्षरी घ्यावी.',
  c:[['विचार व मुद्द्यांची मांडणी, सुसंगती',30],['विषयाची समज व विषयानुरूप लेखन',20],['भाषाशैली व शब्दसंपत्ती',15],['शुद्धलेखन, व्याकरण, विरामचिन्हे',15],['प्रस्तावना, निष्कर्ष व समारोप',10],['कल्पकता, मौलिकता व नीटनेटकेपणा',10]]},
 'समूहगीत':{t:'समूहगीत स्पर्धा',n:'विषय: देशभक्तीपर गीत किंवा महाराष्ट्र गौरव गीत (मराठी / हिंदी). कमाल १० विद्यार्थी (मुले-मुली एकत्र चालेल). वेळ ४ ते ७ मिनिटे. फक्त शालेय गणवेश.',
  c:[['वाद्यसंगीत साथ-समन्वय व सांघिक शिस्त',10],['स्वरांचा अचूकपणा व सुरेलपणा',10],['ताल व लय समन्वय',20],['एकसंधता व समन्वय',15],['गोडवा व भावपूर्ण गायन',15],['गीताची निवड व आशय',10],['शब्दोच्चार, आत्मविश्वास व मुद्राभिनय',10],['एकंदरीत प्रभाव व वेळेचे पालन',10]]},
 'समूहनृत्य':{t:'समूहनृत्य स्पर्धा',P:'सादरीकरण वेळ ४ ते ६ मिनिटे.',U:'सादरीकरण वेळ ५ ते ७ मिनिटे.',n:'विषय: लोकनृत्य (एकाच गीतावर आधारित). कमाल १२ विद्यार्थी. पूर्वतयारी १० मिनिटे.',
  c:[['समूह समन्वय, एकसंधता व पदन्यास',10],['ताल, लय व संगीत सुसंगती',10],['हालचाली व कौशल्य',20],['हावभाव व मुद्राभिनय',15],['नृत्यरचना व सर्जनशीलता',15],['नृत्याची निवड',10],['वेशभूषा व रंगभूषा',10],['रंगमंच सादरीकरण व वेळेचे पालन',10]]}};
function spArtGp(){var D=spDist(),P=[];SPC.ev.forEach(function(v){var G=Object.hasOwn(SPAG,v.n)&&SPAG[v.n],U=spUnits(v);if(!G||!U.length)return;
  var h='<div class="pg">'+spOffHd('गुणपत्रक – '+G.t)+'<p>पंचायत समिती, शिक्षण विभाग, '+D[1]+' &nbsp; <b>केंद्रस्तर:</b> '+esc(SPKN)+' &nbsp; <b>गट:</b> '+(v.gr==='P'?'इ. 3 री ते 5 वी':'इ. 6 वी ते 8 वी')+' · '+spMG(SPC.rows.filter(function(r){return r.ev===v.id}))+'</p><p>स्थळ: ........................................ &nbsp; दिनांक: ..... / ..... / 20.....</p>'+(G[v.gr]?'<p>'+G[v.gr]+'</p>':'')+(G.n?'<p>'+G.n+'</p>':'');
  h+='<table><tr><th style="width:5%">अ.क्र.</th><th style="width:'+(G.x?21:27)+'%">'+(v.tm?'संघ (शाळा)':'स्पर्धकाचे नाव / शाळा')+'</th>'+(G.x?'<th style="width:6%">'+G.x+'</th>':'')+G.c.map(function(c){return '<th>'+c[0]+'</th>'}).join('')+'<th style="width:7%">एकूण</th></tr><tr><td></td><td class="c"><b>गुण</b></td>'+(G.x?'<td></td>':'')+G.c.map(function(c){return '<td class="c"><b>'+c[1]+'</b></td>'}).join('')+'<td class="c"><b>100</b></td></tr>';
  for(var i=0;i<Math.max(7,U.length);i++){var u=U[i];h+='<tr><td class="c">'+(i+1)+'</td><td>'+(u?(u.ch&&!v.tm?'<b>'+u.ch+'.</b> ':'')+esc(u.t)+(v.tm?'':'<br><small>'+esc(u.s)+'</small>'):'')+'</td>'+(G.x?'<td></td>':'')+G.c.map(function(){return '<td></td>'}).join('')+'<td></td></tr>'}
  P.push(h+'</table><div class="ft"><span>परीक्षक: ........................ स्वाक्षरी ............</span><span>परीक्षक: ........................ स्वाक्षरी ............</span></div></div>')});
 if(!P.length){alert('कला स्पर्धेत अजून नोंद नाही.');return}
 spWin('कला गुणपत्रक',SPOCSS+'<style>@media print{@page{size:A4 landscape;margin:8mm}}</style>'+P.join(''),'')}
// यादीतील ओळ
function spStRow(no,r){r=r||{};return '<tr><td class="c">'+no+'</td><td>'+esc(r.n||'')+'</td><td class="c">'+(r.c||'')+'</td><td class="c">'+esc(spDob(r.b))+'</td><td class="c">'+esc(r.j||'')+'</td><td>'+spPhCell(r)+'</td><td></td></tr>'}
var SPSTH='<tr><th style="width:6%">अ.क्र.</th><th style="width:34%">विद्यार्थी नाव</th><th style="width:7%">इयत्ता</th><th style="width:18%">जन्म तारीख</th><th style="width:8%">ज.र.नं</th><th style="width:15%">फोटो</th><th style="width:12%">स्वाक्षरी</th></tr>';
var SPSFT='<div class="ft"><span>शिक्षक स्वाक्षरी</span><span>केंद्रप्रमुख</span><span>मुख्याध्यापक (सही व शिक्का)</span></div></div>';
function spStHd(t,s){return '<div class="pg">'+spOffHd(t)+'<p><b>शाळा:</b> '+esc(s)+' &nbsp; <b>केंद्र:</b> '+esc(SPKN)+' &nbsp; <b>ता.:</b> '+spDist()[1]+'</p>'}
// T = [{v,s,R}] : समूहगीत / समूहनृत्य / नाट्य
function spArtTm(T){if(!T.length){alert('कला सामूहिक स्पर्धेत अजून नोंद नाही.');return}
 spWin('विद्यार्थी यादी',SPOCSS+T.map(function(t){var h=spStHd('विद्यार्थी यादी',t.s)+'<p><b>बाब:</b> '+esc(t.v.n)+' &nbsp; <b>गट:</b> '+(t.v.gr==='P'?'इ. 3 री ते 5 वी':'इ. 6 वी ते 8 वी')+' · '+spMG(t.R)+'</p><table>'+SPSTH;for(var i=0;i<Math.max(12,t.R.length);i++)h+=spStRow(i+1,t.R[i]);return h+'</table><p>मार्गदर्शक: ________________</p>'+SPSFT}).join(''),'')}
// S = [{s,m:{स्पर्धा id:[विद्यार्थी]}}] : प्रति शाळा व गट वैयक्तिक यादी
function spArtIn(S){var P=[];S.forEach(function(x){['P','U'].forEach(function(g){var E=['वक्तृत्व','निबंध','हस्ताक्षर','चित्रकला','प्रश्नमंजुषा'].map(function(n){return (SP&&SP.ev||[]).concat(SPC&&SPC.ev||[]).filter(function(v){return v.gr===g&&v.n===n})[0]}).filter(function(v){return v});
  if(!E.some(function(v){return (x.m[v.id]||[]).length}))return;var h=spStHd('स्पर्धक विद्यार्थी यादी',x.s)+'<p><b>वैयक्तिक स्पर्धा</b> &nbsp; <b>गट:</b> '+(g==='P'?'इ. 3 री ते 5 वी':'इ. 6 वी ते 8 वी')+' · '+spMG([].concat.apply([],E.map(function(v){return x.m[v.id]||[]})))+'</p><table>'+SPSTH;
  E.forEach(function(v){var R=x.m[v.id]||[];h+='<tr><td colspan="7" class="c"><b>'+esc(v.n)+' स्पर्धा</b></td></tr>';for(var i=0;i<Math.max(2,R.length);i++)h+=spStRow(i+1,R[i])});P.push(h+'</table>'+SPSFT)})});
 if(!P.length){alert('कला वैयक्तिक स्पर्धेत अजून नोंद नाही.');return}
 spWin('स्पर्धक विद्यार्थी यादी',SPOCSS+P.join(''),'')}
function spArtTmEv(v){return v.tm&&v.k==='A'&&v.n!=='प्रश्नमंजुषा'}
function spMine(id){var by={};SP.st.forEach(function(s){by[s.p]=s});return Object.keys(SPS[id]||{}).map(function(p){return by[p]||{}}).sort(function(a,b){return a.c-b.c||String(a.n).localeCompare(String(b.n),'mr')})}
function spArtTmSch(){if(SPD||SPM){alert('आधी "सर्व नोंदणी Save करा" दाबा.');return}spArtTm(SP.ev.filter(function(v){return spArtTmEv(v)&&spCnt(v.id)}).map(function(v){return {v:v,s:SP.school,R:spMine(v.id)}}))}
function spArtInSch(){if(SPD||SPM){alert('आधी "सर्व नोंदणी Save करा" दाबा.');return}var m={};SP.ev.forEach(function(v){m[v.id]=spMine(v.id)});spArtIn([{s:SP.school,m:m}])}
function spArtTmCen(){var sn=spSn(),T=[];SPC.ev.filter(spArtTmEv).forEach(function(v){var m={};SPC.rows.forEach(function(r){if(r.ev===v.id)(m[r.udise]=m[r.udise]||[]).push(r)});Object.keys(m).forEach(function(u){T.push({v:v,s:sn[u]||u,R:m[u]})})});
 T.sort(function(a,b){return String(a.s).localeCompare(String(b.s),'mr')});spArtTm(T)}
function spArtInCen(){var sn=spSn(),S={};SPC.rows.forEach(function(r){var x=S[r.udise]=S[r.udise]||{s:sn[r.udise]||r.udise,m:{}};(x.m[r.ev]=x.m[r.ev]||[]).push(r)});
 spArtIn(Object.keys(S).map(function(u){return S[u]}).sort(function(a,b){return String(a.s).localeCompare(String(b.s),'mr')}))}

/* ---- क्रीडा वैयक्तिक: अधिकृत खेळाडू यादी (शाळा, गट, मुले/मुली निहाय) ---- */
function spSpIn(S,EV){var P=[];S.forEach(function(x){['P','U'].forEach(function(g){['M','F'].forEach(function(sx){
  var E=EV.filter(function(v){return v.gr===g&&v.g===sx&&!v.tm&&v.k==='S'});if(!E.some(function(v){return (x.m[v.id]||[]).length}))return;
  var h=spStHd('खेळाडू विद्यार्थी यादी',x.s)+'<p><b>वैयक्तिक स्पर्धा</b> &nbsp; <b>गट:</b> '+spGat({gr:g,g:sx})+'</p><table>'+SPSTH;
  E.forEach(function(v){var R=x.m[v.id]||[];h+='<tr><td colspan="7" class="c"><b>'+esc(v.n)+'</b></td></tr>';for(var i=0;i<Math.max(2,R.length);i++)h+=spStRow(i+1,R[i])});
  P.push(h+'</table><div class="ft"><span>शिक्षक स्वाक्षरी</span><span>केंद्रप्रमुख</span><span>मुख्याध्यापक (सही व शिक्का)</span></div></div>')})})});
 if(!P.length){alert('क्रीडा वैयक्तिक स्पर्धेत अजून नोंद नाही.');return}
 spWin('खेळाडू विद्यार्थी यादी',SPOCSS+P.join(''),'')}
function spSpInSch(){if(SPD||SPM){alert('आधी "सर्व नोंदणी Save करा" दाबा.');return}var m={};SP.ev.forEach(function(v){m[v.id]=spMine(v.id)});spSpIn([{s:SP.school,m:m}],SP.ev)}
function spSpInCen(){var sn=spSn(),S={};SPC.rows.forEach(function(r){var x=S[r.udise]=S[r.udise]||{s:sn[r.udise]||r.udise,m:{}};(x.m[r.ev]=x.m[r.ev]||[]).push(r)});
 spSpIn(Object.keys(S).map(function(u){return S[u]}).sort(function(a,b){return String(a.s).localeCompare(String(b.s),'mr')}),SPC.ev)}

/* ---- मैदान आखणी व मापे (खो-खो, कबड्डी, लंगडी) ---- */
function spSvg(w,h,b){return '<svg viewBox="0 0 '+w+' '+h+'" style="width:100%;height:auto;font:13px system-ui" fill="none" stroke="#000" stroke-width="1.5">'+b+'</svg>'}
function spR(x,y,w,h){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>'}
function spL(a,b,c,d,dash){return '<line x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'"'+(dash?' stroke-dasharray="5 4"':'')+'/>'}
function spTx(x,y,t,rot,sz){return '<text x="'+x+'" y="'+y+'" fill="#000" stroke="none" text-anchor="middle"'+(sz?' font-size="'+sz+'"':'')+(rot?' transform="rotate(-90 '+x+' '+y+')"':'')+'>'+t+'</text>'}
// आडवे / उभे मापाचे बाण
function spDh(a,b,y,t){return spL(a,y,b,y)+spL(a,y-5,a,y+5)+spL(b,y-5,b,y+5)+spTx((a+b)/2,y-5,t)}
function spDv(x,a,b,t){return spL(x,a,x,b)+spL(x-5,a,x+5,a)+spL(x-5,b,x+5,b)+spTx(x-6,(a+b)/2,t,1)}
function spKhoSvg(){var k=30,X0=40,Y0=45,h=spR(X0,Y0,23*k,14*k),p1=X0+1.5*k,p2=X0+21.5*k,cy=Y0+7*k;
 h+=spL(p1,Y0,p1,Y0+14*k,1)+spL(p2,Y0,p2,Y0+14*k,1)+spR(p1,cy-.15*k,20*k,.3*k);
 for(var i=0;i<8;i++){var x=p1+(2.15+i*2.2)*k;h+=spR(x,Y0,.3*k,14*k)+spTx(x+.15*k,Y0+14*k+16,i+1)}
 h+='<circle cx="'+p1+'" cy="'+cy+'" r="6" fill="#000"/><circle cx="'+p2+'" cy="'+cy+'" r="6" fill="#000"/>'+spTx(p1,cy-12,'पोल')+spTx(p2,cy-12,'पोल');
 h+=spDh(X0,X0+23*k,22,'23 मी')+spDv(24,Y0,Y0+14*k,'14 मी')+spDh(p1,p2,Y0+2*k,'दोन पोलमधील अंतर 20 मी')+spDh(p1,p1+2.15*k,cy+2*k,'2.15')+spDh(p1+2.45*k,p1+4.35*k,cy+2*k,'1.90')+spDh(p2-2.15*k,p2,cy+2*k,'2.15')+spDh(X0,p1,Y0+14*k+40,'1.5 मी')+spDh(p2,X0+23*k,Y0+14*k+40,'1.5 मी');
 return spSvg(760,520,h)}
function spKabSvg(){var k=55,X0=45,Y0=45,m=X0+5.5*k,h=spR(X0,Y0,11*k,8*k)+spL(X0,Y0+k,X0+11*k,Y0+k)+spL(X0,Y0+7*k,X0+11*k,Y0+7*k)+spL(m,Y0,m,Y0+8*k);
 [-4,-3,3,4].forEach(function(d){h+=spL(m+d*k,Y0+k,m+d*k,Y0+7*k)});
 h+=spTx(m-3*k-6,Y0+4*k,'बॉक रेषा',1)+spTx(m-4*k-6,Y0+4*k,'बोनस रेषा',1)+spTx(m+3*k+16,Y0+4*k,'बॉक रेषा',1)+spTx(m+4*k+16,Y0+4*k,'बोनस रेषा',1)+spTx(m-6,Y0+4*k,'मध्य रेषा',1)+spTx(m-2*k,Y0+k*.65,'लॉबी 1 मी')+spTx(m-2*k,Y0+7*k+k*.65,'लॉबी 1 मी');
 h+=spDh(X0,X0+11*k,22,'11 मी')+spDv(24,Y0,Y0+8*k,'8 मी')+spDh(m,m+3*k,Y0+2.5*k,'3 मी')+spDh(m+3*k,m+4*k,Y0+3*k,'1 मी')+spDh(m+4*k,m+5.5*k,Y0+2.5*k,'1.5 मी');
 h+=spR(m-3*k,Y0+10*k,6*k,k);for(var i=1;i<6;i++)h+=spL(m-3*k+i*k,Y0+10*k,m-3*k+i*k,Y0+11*k);
 h+=spDv(m-3*k-14,Y0+8*k,Y0+10*k,'2 मी')+spTx(m,Y0+11*k+20,'बसण्याची जागा 6 × 1 मी (मैदानापासून 2 मी)');
 return spSvg(700,690,h)}
function spLanSvg(){var k=50,X0=150,Y0=45,h=spR(X0,Y0,8*k,8*k)+spL(X0+4*k,Y0,X0+4*k,Y0+8*k),s=.5*k;
 var grid=function(x,y){var o='';for(var i=0;i<3;i++)for(var j=0;j<3;j++)o+=spR(x+i*s,y+j*s,s,s);return o};
 h+=grid(X0-3*s,Y0)+grid(X0-3*s,Y0+8*k-3*s)+grid(X0+8*k,Y0)+grid(X0+8*k,Y0+8*k-3*s)+spR(X0-k,Y0+3.5*k,k,k)+spR(X0+8*k,Y0+3.5*k,k,k);
 h+=spDh(X0,X0+8*k,22,'8 मी')+spDv(X0-3*s-25,Y0,Y0+8*k,'8 मी')+spDh(X0,X0+4*k,Y0+8*k+25,'4 मी')+spDh(X0+4*k,X0+8*k,Y0+8*k+25,'4 मी')+spTx(X0-1.5*s,Y0+3*s+18,'0.5 × 0.5 मी बॉक्स')+spTx(X0+8*k+k,Y0+4.5*k+18,'1 × 1 मी बॉक्स');
 return spSvg(700,490,h)}
function spGround(){var pg=function(t,s,n){return '<div class="pg"><div class="oh"><b>'+t+'</b><br>'+s+'</div>'+n+'</div>'};
 var css='<style>.hd{display:none}.pg{break-after:page;margin-bottom:30px}.pg:last-child{break-after:auto}.oh{text-align:center;border-bottom:2px solid #000;padding-bottom:6px;margin-bottom:10px;line-height:1.6}</style>';
 spWin('मैदान आखणी व मापे',css+pg('खो-खो मैदान (किशोर गट)','23 मी × 14 मी',spKhoSvg()+'<p>पोलमधील अंतर 20 मी · मधली पाटी 30 सेमी रुंद · पोलपासून पहिली फाटी 2.15 मी · फाट्यांमधील अंतर 1.90 मी · प्रत्येक फाटी 30 सेमी · दोन्ही टोकांना 1.5 मी मोकळी जागा (डी) · बसण्याचा बॉक्स 30 × 30 सेमी</p>')
  +pg('कबड्डी मैदान (14 वर्षाखालील गट)','11 मी × 8 मी',spKabSvg()+'<p>मध्य रेषेपासून बॉक रेषा 3 मी · बॉक ते बोनस रेषा 1 मी · बोनस ते अंतिम रेषा 1.5 मी · दोन्ही बाजूंना लॉबी 1 मी · रेषेची रुंदी 3 ते 5 सेमी</p>')
  +pg('लंगडी मैदान','8 मी × 8 मी',spLanSvg()),'')}

/* ---- विद्यार्थी फोटो (CCE प्रगती पुस्तकाशी सामायिक) व फोटो यादी ---- */
var SPPH={},SPPW=null; // SPPW = {s:शाळा, E:[{v,R:[{p,n,c,b,j}]}]}
function spPhWait(){X.innerHTML='<p class="m">फोटो लोड होत आहेत…</p>'}
function spPhFail(back){X.innerHTML='<div class="card"><p>फोटो लोड झाले नाहीत.</p><button class="g" onclick="'+back+'">← मागे</button></div>'}
/* ---- स्पर्धा नियम (प्रचलित शालेय/संघटना नियमांचे सार) ---- */
var SPRU=[['खो-खो (इ. 6 वी ते 8 वी)',['12 खेळाडू; मैदानात 9, राखीव 3.','मैदान (14 वर्षांखालील, संघटना माप): 23 × 14 मीटर.','2 डाव; प्रत्येक पाळी 7 मिनिटे. पाळीमध्ये 2 व डावांमध्ये 5 मिनिटे विश्रांती.','बसलेल्या खेळाडूच्या पाठीला हात लावून स्पष्ट "खो" द्यावा. खो मिळण्याआधी उठू नये.','पाठलाग करणाऱ्याने हात लावल्यास किंवा दोन्ही पाय हद्दीबाहेर गेल्यास बाद.','3 बाद झाल्यावर पुढील 3 जण पुढचा खो होण्यापूर्वी आत यावेत.','प्रत्येक बाद गड्याला 1 गुण. समान गुण झाल्यास जादा डाव.']],
['कबड्डी (इ. 6 वी ते 8 वी)',['मैदानात 7; शालेय नियमांत 3 राखीव. ऍपमधील नोंद 12 पर्यंत; संख्या समितीने ठरवावी.','मैदान: 11 × 8 मीटर.','वजन: 11 ते 14 वयोगटासाठी 50 किलोपेक्षा कमी (प्रचलित निकष).','वेळ: 10 + 10 मिनिटे, मध्ये 5 मिनिटे विश्रांती.','चढाईत "कबड्डी" दम स्पष्ट व अखंड; कमाल 30 सेकंद.','प्रत्येक बाद गडी 1 गुण; लोण 2 जादा; 3 किंवा कमी बचावपटू असताना पकड 2 गुण.','किमान 6 बचावपटू असताना बोनस रेषा ओलांडून परतल्यास 1 गुण.']],
['लंगडी (इ. 3 री ते 5 वी)',['12 खेळाडू; 9 खेळतात, 3 राखीव.','मैदान: 8 × 8 मीटर चौरस (मैदान आखणीनुसार).','5 मिनिटांचे 4 डाव (2 लंगडी, 2 पळती); 10 मिनिटांनंतर विश्रांती.','लंगडी घालणाऱ्याने तळहाताने स्पर्श केल्यास किंवा पळणारा मैदानाबाहेर गेल्यास बाद.','लंगडी घालणाऱ्याचा हात किंवा उचललेला पाय जमिनीला टेकल्यास, अथवा पाय बदलल्यास तो बाद.','प्रत्येक बाद खेळाडूला 1 गुण. 10 सेकंदांत पुढील लंगडी घालणारा न आल्यास प्रतिस्पर्ध्याला तांत्रिक गुण.','बरोबरी झाल्यास 5 मिनिटांचा जादा डाव.']],
['धावणे (100 व 200 मीटर)',['आपल्या लेनमध्येच धावावे.','इशाऱ्यापूर्वी धावल्यास चुकीची सुरुवात; ताकीद द्यायची की बाद करायचे हे समितीने आधी ठरवावे.','धड अंतिम रेषेवर आधी पोहोचेल तो क्रमांक.']],
['4 × 100 मीटर रिले',['4 खेळाडू; बॅटन हातातच द्यावे, फेकू नये.','बदल 30 मीटरच्या ठरलेल्या क्षेत्रातच; नाहीतर संघ बाद.','बॅटन पडल्यास टाकणाऱ्याने उचलावे; इतरांना अडथळा नको.']],
['लांब उडी व उंच उडी',['लांब उडी: 3 प्रयत्न; फळीच्या पुढे पाय पडल्यास फाऊल. मातीतील सर्वात जवळच्या खुणेपर्यंत मोजावे.','उंच उडी: एका पायाने झेप; प्रत्येक उंचीला 3 प्रयत्न; सलग 3 अपयशानंतर बाहेर.']],
['गोळा फेक व थाळी फेक (इ. 6 वी ते 8 वी)',['वजन (14 वर्षांखालील, प्रचलित): गोळा – मुले 4 किलो, मुली 3 किलो; थाळी – 1 किलो.','3 प्रयत्न; उत्तम फेक धरावी.','गोळा खांद्याजवळून एका हाताने ढकलावा.','वर्तुळाबाहेर पाय गेल्यास किंवा साधन क्षेत्राबाहेर पडल्यास फाऊल. साधन पडल्यावर मागील बाजूने बाहेर यावे.']],
['बुद्धिबळ',['पांढऱ्याची पहिली चाल. हात लावलेली मोहरी चालावी लागते.','शहमात झाल्यास विजय; स्टेलमेट किंवा संमतीने बरोबरी.','वेळमर्यादा व फेऱ्यांची पद्धत समितीने आधी जाहीर करावी.']]];
function spRules(){var h=SPRU.map(function(x){return '<div class="ev"><h3>'+x[0]+'</h3><table><tr><td><ul style="margin:0;padding-left:18px">'+x[1].map(function(l){return '<li>'+l+'</li>'}).join('')+'</ul></td></tr></table></div>'}).join('');
 h+='<div class="ev"><h3>कला स्पर्धा</h3><table>'+[['वक्तृत्व','इ. 3–5: 2.30 ते 5 मि.; इ. 6–8: 4.30 ते 5 मि. दिलेल्या विषयांपैकी एक.'],['चित्रकला','90 मिनिटे. इ. 3–5: माझा निसर्गरम्य गाव; इ. 6–8: निसर्गाची हाक विद्यार्थ्यांची साथ.'],['हस्ताक्षर','कमाल 20 मिनिटे. इ. 3–5: 20–25 ओळी; इ. 6–8: 30–35 ओळींचा उतारा.'],['निबंध','60 मिनिटे. इ. 3–5: 200 शब्द; इ. 6–8: 300 शब्द.'],['समूहगीत','4 ते 7 मिनिटे. देशभक्ती किंवा महाराष्ट्र गौरव गीत (मराठी/हिंदी); शालेय गणवेश; फॉर्मनुसार कमाल 10 विद्यार्थी.'],['समूहनृत्य','इ. 3–5: 4–6 मि.; इ. 6–8: 5–7 मि. एकाच गीतावर लोकनृत्य; कमाल 12; पूर्वतयारी 10 मिनिटे.']].map(function(r){return '<tr><td style="width:24%"><b>'+r[0]+'</b></td><td>'+r[1]+'</td></tr>'}).join('')+'</table></div>';
 h+='<p><b>सूचना:</b> हे प्रचलित नियमांचे सार आहे, या स्पर्धेचा अधिकृत आदेश नाही. वेळ, वजन व संघसंख्या क्रीडा समितीने स्पर्धेपूर्वी निश्चित करावी. प्रश्नमंजुषा व नाट्य यांचे नियम समितीने ठरवावेत. पंचांचा निर्णय अंतिम.</p>';
 spWin('स्पर्धा नियम',h,'')}
function spPhSch(){if(SPD||SPM){alert('आधी "सर्व नोंदणी Save करा" दाबा.');return}var E=SP.ev.filter(function(v){return spCnt(v.id)}).map(function(v){return {v:v,R:spMine(v.id)}});
 if(!E.length){alert('आधी स्पर्धेसाठी विद्यार्थी निवडून Save करा.');return}
 spPhWait();api('/api/s/spphget',{}).then(function(j){if(!j||!j.ok){spPhFail('spDraw()');return}SPPH=j.img||{};SPPW={s:SP.school,E:E};spPhDraw()})}
function spPhList(){var m={},L=[];SPPW.E.forEach(function(e){e.R.forEach(function(r){if(!m[r.p]){m[r.p]=1;L.push(r)}})});return L.sort(function(a,b){return a.c-b.c||String(a.n).localeCompare(String(b.n),'mr')})}
function spPhImg(p,w,h){return SPPH[p]?'<img src="'+esc(SPPH[p])+'" alt="" style="width:'+w+'px;height:'+h+'px;object-fit:cover">':''}
function spPhDraw(){var y=window.scrollY,L=spPhList(),n=L.filter(function(r){return SPPH[r.p]}).length;
 var pick=function(p,t,cap){return '<label style="flex:1;text-align:center;margin:0;padding:9px 4px;border-radius:10px;border:1px solid #0f766e;color:#0f766e;font-size:13px">'+t+'<input type="file" accept="image/*"'+(cap?' capture="environment"':'')+' style="display:none" onchange="spPhPick(\''+esc(p)+'\',this)"></label>'};
 X.innerHTML='<button class="g" onclick="spDraw()">← मागे</button><div class="card"><h2>📷 विद्यार्थी फोटो</h2><p><b>'+L.length+' पैकी '+n+' फोटो</b></p><p class="m">पालकांच्या संमतीनेच फोटो घ्या. हाच फोटो CCE प्रगती पुस्तकातही दिसेल.</p><button onclick="spPhPrint()">🖨 फोटो यादी छापा</button></div><div class="card">'+L.map(function(r){return '<div style="display:flex;gap:10px;padding:10px 0;border-bottom:1px solid var(--l);align-items:center"><div style="width:60px;height:75px;border:1px dashed #999;flex:none;overflow:hidden;text-align:center;line-height:75px">'+(spPhImg(r.p,60,75)||'👦')+'</div><div style="flex:1;min-width:0"><b>'+esc(r.n)+'</b> <small class="m">इ. '+r.c+'</small><div style="display:flex;gap:6px;margin-top:6px">'+pick(r.p,'📷 कॅमेरा',1)+pick(r.p,'🖼 गॅलरी',0)+(SPPH[r.p]?'<button class="g" style="width:auto;margin:0;padding:8px 10px" onclick="spPhDel(\''+esc(r.p)+'\')">✖</button>':'')+'</div></div></div>'}).join('')+'</div>';window.scrollTo(0,y)}
// 240×300 JPEG (CCE फोटोइतकाच आकार)
function spPhSize(f,cb){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var c=document.createElement('canvas');c.width=240;c.height=300;var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,240,300);var k=Math.max(240/im.width,300/im.height),w=im.width*k,h=im.height*k;x.drawImage(im,(240-w)/2,(300-h)/2,w,h);cb(c.toDataURL('image/jpeg',.72))};im.onerror=function(){cb(null)};im.src=r.result};r.onerror=function(){cb(null)};r.readAsDataURL(f)}
function spPhSend(p,u){api('/api/s/spphput',{pen:p,img:u}).then(function(j){if(!j||!j.ok){alert('फोटो Save झाला नाही. पुन्हा प्रयत्न करा.');return}if(u)SPPH[p]=u;else delete SPPH[p];spPhDraw()}).catch(function(){alert('फोटो Save झाला नाही. इंटरनेट तपासा.')})}
function spPhPick(p,el){var f=el.files&&el.files[0];if(!f)return;spPhSize(f,function(u){if(!u){alert('फोटो वाचता आला नाही.');return}spPhSend(p,u)})}
function spPhDel(p){if(confirm('हा फोटो काढायचा? CCE मधूनही निघेल.'))spPhSend(p,'')}
function spPhPrint(){var body=SPPW.E.map(function(e){return '<div class="pg">'+spStHd('विद्यार्थी फोटो यादी',SPPW.s)+'<p><b>बाब:</b> '+esc(e.v.n)+' &nbsp; <b>गट:</b> '+(e.v.gr==='P'?'इ. 3 री ते 5 वी':'इ. 6 वी ते 8 वी')+' · '+(e.v.g==='M'?'मुले':e.v.g==='F'?'मुली':spMG(e.R))+'</p><table><tr><th style="width:8%">अ.क्र.</th><th style="width:20%">फोटो</th><th>विद्यार्थी नाव</th><th style="width:8%">इयत्ता</th><th style="width:16%">जन्म तारीख</th><th style="width:10%">ज.र.नं</th></tr>'
  +e.R.map(function(r,i){return '<tr style="break-inside:avoid"><td class="c">'+(i+1)+'</td><td class="c" style="height:82px">'+spPhImg(r.p,60,75)+'</td><td>'+esc(r.n)+'</td><td class="c">'+r.c+'</td><td class="c">'+esc(spDob(r.b))+'</td><td class="c">'+esc(r.j||'')+'</td></tr>'}).join('')+'</table><div class="ft"><span>शिक्षक स्वाक्षरी</span><span>केंद्रप्रमुख</span><span>मुख्याध्यापक (सही व शिक्का)</span></div></div></div>'}).join('');
 spWin('विद्यार्थी फोटो यादी',SPOCSS+body,'')}
function spPhCen(){var sn=spSn(),m={};SPC.rows.forEach(function(r){(m[r.udise]=m[r.udise]||{})[r.pen]=1});var U=Object.keys(m).sort(function(a,b){return String(sn[a]).localeCompare(String(sn[b]),'mr')});
 X.innerHTML='<button class="g" onclick="spCen()">← मागे</button><div class="card"><h2>🖼 विद्यार्थी फोटो यादी</h2><p class="m">शाळा निवडा.</p>'+(U.map(function(u){return '<button class="g" onclick="spPhOne(\''+esc(u)+'\')">'+esc(sn[u]||u)+' ('+Object.keys(m[u]).length+')</button>'}).join('')||'<p>अजून नोंद नाही.</p>')+'</div>'}
function spPhOne(u){var sn=spSn();spPhWait();api('/api/o/spph',{udise:u}).then(function(j){if(!j||!j.ok){spPhFail('spPhCen()');return}SPPH=j.img||{};
 SPPW={s:sn[u]||u,E:SPC.ev.map(function(v){return {v:v,R:SPC.rows.filter(function(r){return r.ev===v.id&&r.udise===u}).map(function(r){return {p:r.pen,n:r.n,c:r.c,b:r.b,j:r.j,g:r.g}})}}).filter(function(e){return e.R.length})};
 var L=spPhList();X.innerHTML='<button class="g" onclick="spPhCen()">← मागे</button><div class="card"><h2>'+esc(SPPW.s)+'</h2><p><b>'+L.length+' पैकी '+L.filter(function(r){return SPPH[r.p]}).length+' फोटो</b></p><button onclick="spPhPrint()">🖨 फोटो यादी छापा</button></div>'})}

