/* रजा अर्ज नोंदी (शाळा लॉगिन → KP/BEO पाहतात) आणि केंद्रप्रमुख डायरी (KP भरतो → BEO पाहतो).
   school.html आणि office.html दोन्हीत वापर (X, api, esc, T, U, ROLE, mDt, mMons, mLb ग्लोबल). */
var PH=[],LV=null,LO=null,DY=null,DM='',DYC='';
var LVT=['अर्जित रजा','वैद्यकीय रजा','अर्धवेतन रजा','परिवर्तित रजा','प्रसूती रजा','आकस्मिक/किरकोळ रजा','असाधारण रजा','इतर'];
var DYK=['शाळा भेट','मीटिंग','प्रशिक्षण/कार्यशाळा','केंद्र परिषद','कार्यालयीन काम','इतर'],DYP=['शाळा','BRC','ZP','इतर'];
function rOffBack(){return '<button class="g" onclick="TAB=\'H\';draw()">← मागे</button>'}
function rSchBack(){return '<button class="g" onclick="home()">← मागे</button>'}
function rOpt(a,v){return a.map(function(x){return '<option'+(x===v?' selected':'')+'>'+esc(x)+'</option>'}).join('')}
function rToday(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function rD(x){return x?String(x).split('-').reverse().join('/'):''}
function rEr(e){return e==='noimg'?'फोटो साठवण सध्या उपलब्ध नाही.':e==='img'?'फोटो खूप मोठा आहे.':e==='pdf'?'PDF खूप मोठी (2 MB पेक्षा कमी हवी) किंवा चुकीची आहे.':e==='teacher'?'शिक्षक निवडा.':e==='max'?'मर्यादा संपली.':'जतन झाले नाही. माहिती तपासा.'}

/* ---- फोटो ---- */
function phComp(f){return new Promise(function(res,rej){var fr=new FileReader();if(f.type==='application/pdf'||/\.pdf$/i.test(f.name)){if(f.size>2200000){rej('big');return}fr.onload=function(){res(String(fr.result).replace(/^data:[^;]*;/,'data:application/pdf;'))};fr.onerror=rej;fr.readAsDataURL(f);return}fr.onload=function(){var im=new Image();im.onload=function(){var s=Math.min(1,1500/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.7))};im.onerror=rej;im.src=fr.result};fr.onerror=rej;fr.readAsDataURL(f)})}
function phPick(inp){var fs=[].slice.call(inp.files).slice(0,3-PH.length);if(!fs.length)return;Promise.all(fs.map(phComp)).then(function(a){PH=PH.concat(a).slice(0,3);phShow();inp.value=''}).catch(function(x){var e=document.getElementById('phs');if(e)e.textContent=x==='big'?'PDF 2 MB पेक्षा मोठी आहे; लहान PDF निवडा किंवा फोटो घ्या.':'फाइल वाचता आली नाही.'})}
function phShow(){var e=document.getElementById('phs');if(!e)return;e.innerHTML=PH.map(function(d,i){return '<span style="display:inline-block;margin:4px 8px 0 0;position:relative">'+(d.indexOf('data:application/pdf')===0?'<span style="display:inline-block;height:60px;line-height:60px;padding:0 12px;border-radius:6px;border:1px solid #ccc;background:#fef2f2">📄 PDF</span>':'<img src="'+d+'" style="height:60px;border-radius:6px;border:1px solid #ccc">')+'<a href="#" style="position:absolute;top:-6px;right:-6px;background:#fff;border-radius:50%;padding:0 5px;text-decoration:none" onclick="PH.splice('+i+',1);phShow();return false">✖</a></span>'}).join('')}
function phForm(old,lb,pdf){return '<label>'+lb+' (जास्तीत जास्त 3)</label><input type="file" accept="'+(pdf?'image/*,application/pdf':'image/*')+'" multiple onchange="phPick(this)"><div id="phs"></div>'+(old?'<small class="m">आधी '+old+' फोटो आहेत; नवीन निवडल्यास ते बदलतील.</small>':'')}
function phBtns(ep,id,n,lb){var h='';for(var i=0;i<n;i++)h+='<button class="g" style="padding:3px 9px;margin:2px 6px 2px 0" onclick="phView(\''+ep+'\','+id+','+i+')">📎 '+lb+' '+(i+1)+'</button>';return h?'<div>'+h+'</div>':''}
function phView(ep,id,n){var b={id:id,n:n,token:T};if(window.ROLE)b.u=U;fetch(ep,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)}).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(bl){var u=URL.createObjectURL(bl),d=document.createElement('div'),pf=bl.type==='application/pdf';d.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.85);z-index:99;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:10px';d.innerHTML=(pf?'<iframe src="'+u+'" style="width:100%;height:80%;background:#fff;border:0"></iframe><a href="'+u+'" target="_blank" download="raja-form.pdf" style="color:#fff;margin-top:8px">📄 PDF वेगळी उघडा / डाउनलोड करा</a>':'<img src="'+u+'" style="max-width:100%;max-height:85%;object-fit:contain">')+'<button style="margin-top:10px;padding:10px 24px">बंद करा</button>';d.querySelector('button').onclick=function(){URL.revokeObjectURL(u);d.remove()};document.body.appendChild(d)}).catch(function(){alert('फोटो उघडता आला नाही.')})}

/* ---- शाळा लॉगिन: रजा अर्ज नोंदी ---- */
function lvGo(){X.innerHTML=rSchBack()+'<div class="card"><p class="m">⏳ लोड होत आहे…</p></div>';api('/api/s/lv',{}).then(function(j){if(!j.ok){X.innerHTML=rSchBack()+'<div class="card"><p class="er">लोड झाले नाही.</p><button onclick="lvGo()">पुन्हा प्रयत्न</button></div>';return}LV=j;lvDraw()})}
var LSM='';
function lvCL(t){return /किरकोळ|आकस्मिक/.test(t)}
function lvLine(r){return '<b>'+esc(r.tn)+'</b> · '+esc(r.typ)+'<br>'+rD(r.fd)+(r.td!==r.fd?' ते '+rD(r.td):'')+' · <b>'+r.days+'</b> दिवस'+(r.rm?'<br><small class="m">'+esc(r.rm)+'</small>':'')}
function lvDraw(){var h=rSchBack()+'<div class="card"><h2>📝 रजा नोंदी व मंजुरी</h2><p class="m" style="margin:0 0 8px;font-size:13px">शिक्षकांनी पाठवलेले अर्ज येथे मंजूर करा, किंवा स्वतः रजा नोंदवा. मंजूर नोंद बदलता येत नाही; चूक झाल्यास कारणासह रद्द करून नवीन नोंद करा. केंद्रप्रमुख व BEO यांना मंजूर रजा दिसते.</p><button onclick="lvForm(0)">➕ शिक्षकाची रजा नोंदवा</button><label>महिना (प्रिंट फॉर्मसाठी)</label><select onchange="LSM=this.value;lvDraw()"><option value="">सर्व</option>'+mMons().map(function(m){return '<option value="'+m+'"'+(m===LSM?' selected':'')+'>'+esc(mLb(m))+'</option>'}).join('')+'</select>'+(LSM?'<div class="row"><button class="g" onclick="lvSchPrint()">🖨 '+esc(mLb(LSM))+' – दीर्घ रजा फॉर्म (PDF)</button></div>':'')+'</div>';
 var P=LV.pend||[];
 if(P.length)h+='<div class="card" style="border:2px solid #f59e0b"><h2>⏳ मंजुरीसाठी आलेले अर्ज ('+P.length+')</h2>'+P.map(function(r){return '<div style="border-top:1px solid #e2e8f0;padding:8px 0">'+lvLine(r)+'<div class="row" style="margin-top:6px"><button onclick="lvAct('+r.id+',\'ok\')">✅ '+(lvCL(r.typ)?'मंजूर करा':'शिफारस करून पुढे पाठवा')+'</button><button class="g" onclick="lvAct('+r.id+',\'ret\')">↩ परत करा</button></div></div>'}).join('')+'</div>';
 var LR=LV.rows.filter(function(r){return !LSM||(r.fd<=LSM+'-31'&&r.td>=LSM+'-01')});
 if(!LR.length)h+='<div class="card"><p class="m">मंजूर नोंद नाही.</p></div>';
 LR.forEach(function(r){h+='<div class="card">🔒 '+lvLine(r)+phBtns('/api/s/lvimg',r.id,r.n,'अर्ज')+'<div class="row" style="margin-top:6px"><button class="g" onclick="lvForm('+r.id+')">📷 अर्ज फोटो</button><button class="g" onclick="lvDel('+r.id+')">✖ रद्द करा</button></div></div>'});
 if((LV.cx||[]).length)h+='<details class="card"><summary><b>रद्द केलेल्या नोंदी ('+LV.cx.length+')</b></summary>'+LV.cx.map(function(r){return '<div style="border-top:1px solid #e2e8f0;padding:8px 0">'+lvLine(r)+'<br><small class="er">रद्द: '+esc(r.why)+'</small></div>'}).join('')+'</details>';
 X.innerHTML=h}
/* रजा नोंद फॉर्मची शैली (फक्त .lvf च्या आत) */
var LVCSS='<style>.lvf .hd{background:linear-gradient(135deg,#0f766e,#14b8a6);color:#fff;border-radius:14px;padding:14px 16px;margin-bottom:12px}.lvf .hd b{font-size:19px}.lvf .hd small{display:block;color:#fff!important;opacity:1}'
 +'.lvf .sec{background:var(--c,#fff);border:1px solid #e2e8f0;border-radius:14px;padding:12px;margin-bottom:12px}.lvf .tt{display:block;font-weight:700;margin:0 0 8px;color:#0f766e}'
 +'.lvf select,.lvf input[type=date],.lvf input:not([type]){display:block;width:100%;box-sizing:border-box;font:inherit;padding:12px;border-radius:10px;border:1.5px solid #cbd5e1;background:var(--c,#fff);color:inherit;margin:0}'
 +'.lvf .ch{display:grid;grid-template-columns:1fr 1fr;gap:8px}.lvf .ch button{margin:0;padding:10px 6px;border-radius:10px;border:1.5px solid #cbd5e1;background:var(--c,#fff);color:inherit;font-size:14px}.lvf .ch button.on{background:#ccfbf1;border-color:#0f766e;color:#0f172a;font-weight:700}'
 +'.lvf .two{display:grid;grid-template-columns:1fr 1fr;gap:8px}.lvf .two label{margin:0 0 4px;display:block;font-size:13px}.lvf .tot{margin-top:10px;background:#fef3c7;color:#111;border-radius:10px;padding:10px;text-align:center}'
 +'.lvf .half{display:flex;align-items:center;gap:8px;margin-top:8px}.lvf .half input{width:20px;height:20px;margin:0}.lvf .go{width:100%;padding:14px;font-size:17px;font-weight:700;border-radius:14px}</style>';
function lvForm(id){var r=id?LV.rows.filter(function(x){return x.id===id})[0]:null;PH=[];
 var h=LVCSS+'<div class="lvf"><button class="g" onclick="lvDraw()">← मागे</button><div class="hd"><b>'+(r?'📷 अर्जाचा फोटो':'📝 शिक्षकाची रजा नोंद')+'</b><small>'+(r?'मंजूर नोंदीला अर्ज जोडा':'जतन केल्यावर रजा मंजूर होते')+'</small></div>';
 if(r)h+='<div class="sec">'+lvLine(r)+'</div>';
 else h+='<div class="sec"><span class="tt">👤 शिक्षक</span><select id="lvt"><option value="">— शिक्षक निवडा —</option>'+LV.teachers.map(function(t){return '<option value="'+esc(t.sh)+'">'+esc(t.n)+'</option>'}).join('')+'</select></div>'
  +'<div class="sec"><span class="tt">🗂️ रजेचा प्रकार</span><input type="hidden" id="lvy"><div class="ch">'+['आकस्मिक/किरकोळ रजा'].concat(LVT.filter(function(t){return !lvCL(t)})).map(function(t){return '<button type="button" onclick="lvPick(this)">'+esc(t)+'</button>'}).join('')+'</div></div>'
  +'<div class="sec"><span class="tt">📅 कालावधी</span><div class="two"><div><label>पासून</label><input type="date" id="lvf" onchange="lvDays()"></div><div><label>पर्यंत</label><input type="date" id="lvd" onchange="lvDays()"></div></div><label class="half" id="lvhw" style="display:none"><input type="checkbox" id="lvh" onchange="lvDays()"> अर्धा दिवस</label><input type="hidden" id="lvn"><div class="tot" id="lvtot">तारीख निवडा</div></div>'
  +'<div class="sec"><span class="tt">✍️ कारण (ऐच्छिक)</span><input id="lvr" maxlength="300" placeholder="उदा. वैयक्तिक काम"></div>';
 X.innerHTML=h+'<div class="sec"><span class="tt">📎 अर्जाचा फोटो / PDF</span>'+phForm(r?r.n:0,'रजा अर्ज / फॉर्म (फोटो किंवा PDF)',1)+'</div><button class="go" onclick="lvSave('+(id||0)+')">'+(r?'💾 फोटो जतन करा':'✅ जतन करा व मंजूर करा')+'</button><p id="lvm" class="m" style="text-align:center"></p></div>'}
function lvPick(b){[].forEach.call(b.parentNode.children,function(x){x.className=x===b?'on':''});document.getElementById('lvy').value=b.textContent}
function lvDays(){var g=function(i){return document.getElementById(i)},f=g('lvf').value,t=g('lvd');if(f&&(!t.value||t.value<f))t.value=f;
 var n=f?Math.round((Date.parse(t.value)-Date.parse(f))/864e5)+1:0,one=n===1;g('lvhw').style.display=one?'flex':'none';if(!one)g('lvh').checked=false;
 var half=g('lvh').checked;g('lvn').value=half?0.5:'';g('lvtot').innerHTML=f?'एकूण <b style="font-size:22px">'+(half?0.5:n)+'</b> दिवस':'तारीख निवडा'}
function lvEr(e){return e==='dup'?'या तारखांची रजा आधीच नोंदलेली आहे.':rEr(e)}
function lvSave(id){var m=document.getElementById('lvm'),b={id:id,imgs:PH};
 if(!id){var sh=document.getElementById('lvt').value,fd=document.getElementById('lvf').value,td=document.getElementById('lvd').value||fd;if(!sh){m.textContent='शिक्षक निवडा.';return}if(!document.getElementById('lvy').value){m.textContent='रजेचा प्रकार निवडा.';return}if(!fd){m.textContent='रजेची तारीख भरा.';return}if(td<fd){m.textContent='"पर्यंत" तारीख "पासून" पेक्षा मागे आहे.';return}
  if(!confirm('मंजूर केल्यानंतर या नोंदीत बदल करता येणार नाही. पुढे जायचे?'))return;
  b={id:0,sh:sh,typ:document.getElementById('lvy').value,fd:fd,td:td,days:+document.getElementById('lvn').value||0,rm:document.getElementById('lvr').value,imgs:PH}}
 m.textContent='जतन होत आहे…';api('/api/s/lvsave',b).then(function(j){if(!j.ok){m.innerHTML='<span class="er">'+lvEr(j.e)+'</span>';return}lvGo()})}
function lvAct(id,act){var rm='';if(act==='ret'){rm=prompt('परत करण्याचे कारण लिहा:');if(rm==null)return;if(rm.trim().length<3){alert('कारण लिहा.');return}}else if(!confirm('मंजूर केल्यानंतर बदल करता येणार नाही. पुढे जायचे?'))return;
 api('/api/s/lvact',{id:id,act:act,rm:rm}).then(function(j){if(!j.ok)alert(lvEr(j.e));lvGo()})}
function lvDel(id){var why=prompt('ही मंजूर रजा रद्द करण्याचे कारण लिहा:');if(why==null)return;if(why.trim().length<3){alert('कारण लिहा.');return}api('/api/s/lvdel',{id:id,why:why}).then(function(j){if(!j.ok)alert(lvEr(j.e));lvGo()})}

/* ---- दीर्घ रजा माहिती पत्र (एकत्रित) ---- */
if(typeof pprint==='undefined')window.pprint=function(html){var d=document.createElement('div');d.id='pv';d.innerHTML=html;document.body.appendChild(d);document.body.classList.add('pr');window.onafterprint=function(){document.body.classList.remove('pr');if(d.parentNode)d.parentNode.removeChild(d)};window.print()};
function lvDn(n){return String(n).replace(/\d/g,function(d){return '०१२३४५६७८९'[d]})}
function lvDt(x){return x?lvDn(String(x).split('-').reverse().join('/')):''}
function lvLetter(o){var rs=o.rows.slice().sort(function(a,b){return String(a.sc||'').localeCompare(String(b.sc||''))||(a.fd<b.fd?-1:1)}),tb='';
 var bd='border:1px solid #000;padding:4px',td=function(t,c){return '<td style="'+bd+(c?';text-align:center':'')+'">'+t+'</td>'};
 rs.forEach(function(r,i){tb+='<tr>'+td(lvDn(i+1),1)+td(esc(r.tn))+td(esc(r.sc||r.u||''))+td(lvDt(r.fd),1)+td(lvDt(r.td),1)+td(esc(r.typ))+td(lvDn(r.days)+' दिवस',1)+'</tr>'});
 if(!rs.length)tb='<tr><td colspan="7" style="'+bd+';text-align:center">या महिन्यात दीर्घ रजा नोंद नाही.</td></tr>';
 var b='1px solid #000';
 return '<div style="font:14px/1.6 system-ui,sans-serif;color:#000"><div style="text-align:center;border-bottom:2px solid #1e3a8a;padding-bottom:6px"><div style="font-size:22px;font-weight:700;color:#c00">'+esc(o.head)+'</div><div style="color:#1e6091">'+esc(o.sub1||'')+'</div>'+(o.sub2?'<div>'+esc(o.sub2)+'</div>':'')+'</div>'
 +'<div style="display:flex;justify-content:space-between;margin:8px 0"><span>जा.क्र.-'+esc(o.no||'')+'</span><span>दि.-'+lvDt(o.date)+'</span></div>'
 +'<p style="margin:6px 0"><b>प्रति,</b><br>'+o.to.map(esc).join('<br>')+'</p><p style="text-align:center;margin:6px 0">यांचे सेवेशी.....</p>'
 +'<p style="margin:6px 0"><b>विषय :- माहे '+esc(o.mon)+' ची दीर्घ रजा माहिती सादर करणेबाबत.</b></p><p style="margin:6px 0"><b>अर्जदार :- </b>'+esc(o.by)+'<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+esc(o.byd)+'</p>'
 +'<div style="text-align:center;margin:10px 0 4px">शिक्षकांची दीर्घ रजा माहिती<br>माहे :- '+esc(o.mon)+'</div>'
 +'<table style="width:100%;border-collapse:collapse;font-size:13px"><tr><th rowspan="2" style="border:'+b+';padding:4px">अ.न</th><th rowspan="2" style="border:'+b+';padding:4px">शिक्षकाचे नाव</th><th rowspan="2" style="border:'+b+';padding:4px">शाळा</th><th colspan="2" style="border:'+b+';padding:4px">रजेचा कालावधी</th><th rowspan="2" style="border:'+b+';padding:4px">रजेचा प्रकार</th><th rowspan="2" style="border:'+b+';padding:4px">दिवस</th></tr><tr><th style="border:'+b+';padding:4px">पासून</th><th style="border:'+b+';padding:4px">पर्यंत</th></tr>'
 +tb+'</table>'
 +'<div style="margin:36px 0 0 55%;text-align:center">'+esc(o.sign)+'<br>'+esc(o.signd)+'</div></div>'}
function lvSchPrint(){var rows=LV.rows.filter(function(r){return r.fd<=LSM+'-31'&&r.td>=LSM+'-01'}),sc=sg('am_ss')||'';window.PDFT='दीर्घ रजा माहिती - '+mLb(LSM)+' - '+sc;
 pprint(lvLetter({rows:rows,head:sc,sub1:'मुख्याध्यापक – दीर्घ रजा माहिती',sub2:'',no:'',date:new Date().toISOString().slice(0,10),to:['मा. केंद्रप्रमुख साहेब,','केंद्र'],mon:mLb(LSM),by:'मुख्याध्यापक, '+sc,byd:'',sign:'मुख्याध्यापक',signd:sc}));window.PDFT=''}
var LRO={};
function lvRepUi(){var ks=['kn','mob','tal','dist','no','beo'],v=function(k){try{return localStorage.getItem('lvrep_'+k)||''}catch(e){return ''}};
 var h=hdr()+'<button class="g" onclick="lvOffLoad()">← मागे</button><div class="card"><h2>📄 एकत्रित दीर्घ रजा माहिती (PDF)</h2><p class="m" style="font-size:13px">निवडलेल्या महिन्यातील '+(FL||ROLE==='KP'?'केंद्रातील':'सर्व केंद्रातील')+' सर्व शाळांची शिक्षकांची रजा माहिती एका पत्रात तयार होते.</p>'
 +'<label>महिना</label><select id="lrm">'+mMons().map(function(m){return '<option value="'+m+'"'+(m===(LOM||mMons()[1])?' selected':'')+'>'+esc(mLb(m))+'</option>'}).join('')+'</select>'
 +'<label>केंद्रप्रमुखाचे नाव</label><input id="lr_kn" value="'+esc(v('kn'))+'"><label>मोबाईल</label><input id="lr_mob" value="'+esc(v('mob'))+'"><label>तालुका</label><input id="lr_tal" value="'+esc(v('tal'))+'"><label>जिल्हा</label><input id="lr_dist" value="'+esc(v('dist'))+'"><label>जा.क्र.</label><input id="lr_no" value="'+esc(v('no'))+'"><label>पत्र कोणाला (गट शिक्षणाधिकारी)</label><input id="lr_beo" placeholder="उदा. मा. गटशिक्षणाधिकारी साहेब" value="'+esc(v('beo'))+'">'
 +'<div class="row"><button onclick="lvRepGo()">🖨 पत्र तयार करा / PDF</button></div><p id="lrm2" class="m"></p></div>';X.innerHTML=h}
function lvRepGo(){var g=function(k){return document.getElementById('lr_'+k).value.trim()},mon=document.getElementById('lrm').value,m=document.getElementById('lrm2');
 ['kn','mob','tal','dist','no','beo'].forEach(function(k){try{localStorage.setItem('lvrep_'+k,g(k))}catch(e){}});m.textContent='लोड होत आहे…';
 api('/api/o/lv',{mon:mon}).then(function(j){if(!j.ok){m.textContent='लोड झाले नाही.';return}var rows=j.rows.filter(function(r){return !FL||r.c===FL}),cn=(FL||ROLE==='KP')?(CEN[FL||U]||LB):'',kn=g('kn'),mob=g('mob'),tal=g('tal'),dist=g('dist');
  window.PDFT='दीर्घ रजा माहिती - '+mLb(mon)+' - '+(cn||LB);
  pprint(lvLetter({rows:rows,head:'समूह साधन केंद्र (CRC) '+cn,sub1:(tal?'ता. '+tal:'')+(dist?' , जि. '+dist:''),sub2:'केंद्रप्रमुख: '+(kn||'')+(mob?' (मो.'+mob+')':''),no:g('no'),date:new Date().toISOString().slice(0,10),to:[g('beo')||'मा. गटशिक्षणाधिकारी साहेब,','पंचायत समिती'+(tal?', ता. '+tal:'')+(dist?', जि. '+dist:'')],mon:mLb(mon),by:kn||'केंद्रप्रमुख',byd:'केंद्रप्रमुख, '+(cn||''),sign:'केंद्रप्रमुख',signd:'केंद्र '+(cn||'')}));window.PDFT='';m.textContent=rows.length+' नोंदी पत्रात घेतल्या.'})}

/* ---- KP / BEO: रजा अर्ज पाहणे ---- */
var LOM='',LOP=[];
function lvOffGo(){if(LOM===undefined)LOM='';lvOffLoad()}
function lvOffLoad(){X.innerHTML=hdr()+rOffBack()+'<div class="card"><p class="m">⏳ लोड होत आहे…</p></div>';api('/api/o/lv',{mon:LOM}).then(function(j){if(!j.ok){if(j.$s===401){location.reload();return}X.innerHTML=hdr()+rOffBack()+'<div class="card"><p class="er">लोड झाले नाही.</p><button onclick="lvOffLoad()">पुन्हा प्रयत्न</button></div>';return}LO=j.rows;LOP=j.pend||[];lvOffDraw()})}
function lvOffDraw(){var R=LO.filter(function(r){return !FL||r.c===FL}),tot=0;R.forEach(function(r){tot+=r.days||0});
 var h=hdr()+rOffBack()+'<div class="card"><h2>📝 रजा अर्ज नोंदी</h2><label>महिना</label><select onchange="LOM=this.value;lvOffLoad()"><option value="">सर्व (नवीनतम)</option>'+mMons().map(function(m){return '<option value="'+m+'"'+(m===LOM?' selected':'')+'>'+esc(mLb(m))+'</option>'}).join('')+'</select><p style="margin:8px 0 0"><b>'+R.length+'</b> नोंदी · एकूण <b>'+tot+'</b> दिवस</p><div class="row"><button onclick="lvRepUi()">📄 एकत्रित PDF पत्र</button><button class="g" onclick="lvCsv()">⬇ CSV</button></div></div>';
 var P=(LOP||[]).filter(function(r){return !FL||r.c===FL});
 if(P.length)h+='<div class="card" style="border:2px solid #f59e0b"><h2>⏳ HM मंजुरी प्रलंबित ('+P.length+')</h2>'+P.map(function(r){return '<div style="border-top:1px solid #e2e8f0;padding:8px 0">'+lvLine(r)+'<br><small>'+esc(r.sc||r.udise)+'</small></div>'}).join('')+'</div>';
 if(!R.length)h+='<div class="card"><p class="m">मंजूर नोंद नाही.</p></div>';
 R.forEach(function(r){h+='<div class="card"><b>'+esc(r.tn)+'</b> · '+esc(r.typ)+'<br><small>'+esc(r.sc||r.u)+(ROLE==='KP'?'':' · '+esc(CEN[r.c]||''))+'</small><br>'+rD(r.fd)+(r.td!==r.fd?' ते '+rD(r.td):'')+' · <b>'+r.days+'</b> दिवस'+(r.rm?'<br><small class="m">'+esc(r.rm)+'</small>':'')+phBtns('/api/o/lvimg',r.id,r.n,'अर्ज')+'</div>'});
 X.innerHTML=h}
function lvCsv(){var R=LO.filter(function(r){return !FL||r.c===FL});save('raja_arj.csv',[['शिक्षक','शालार्थ ID','शाळा','केंद्र','प्रकार','पासून','पर्यंत','दिवस','कारण','अर्ज फोटो']].concat(R.map(function(r){return [r.tn,r.sh,r.sc,CEN[r.c]||'',r.typ,r.fd,r.td,r.days,r.rm,r.n?'होय':'नाही']})))}

/* ---- केंद्रप्रमुख डायरी ---- */
function dyGo(){if(!DM){var d=new Date();DM=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)}dyLoad()}
function dyLoad(){X.innerHTML=hdr()+rOffBack()+'<div class="card"><p class="m">⏳ लोड होत आहे…</p></div>';api('/api/o/dy',{mon:DM,c:DYC}).then(function(j){if(!j.ok){if(j.$s===401){location.reload();return}X.innerHTML=hdr()+rOffBack()+'<div class="card"><p class="er">लोड झाले नाही.</p><button onclick="dyLoad()">पुन्हा प्रयत्न</button></div>';return}DY=j.rows;dyDraw()})}
function dyDraw(){var kp=ROLE==='KP',h=hdr()+rOffBack()+'<div class="card"><h2>📔 '+(kp?'माझी डायरी':'केंद्रप्रमुख डायरी')+'</h2><label>महिना</label><select onchange="DM=this.value;dyLoad()">'+mMons().map(function(m){return '<option value="'+m+'"'+(m===DM?' selected':'')+'>'+esc(mLb(m))+'</option>'}).join('')+'</select>'
 +(kp?'':'<label>केंद्र</label><select onchange="DYC=this.value;dyLoad()"><option value="">सर्व केंद्र</option>'+Object.keys(CEN).sort(function(a,b){return String(CEN[a]).localeCompare(String(CEN[b]))}).map(function(c){return '<option value="'+c+'"'+(c===DYC?' selected':'')+'>'+esc(CEN[c])+'</option>'}).join('')+'</select>')
 +'<p style="margin:8px 0 0"><b>'+DY.length+'</b> नोंदी</p><div class="row">'+(kp?'<button onclick="dyForm(0)">➕ नवीन नोंद</button>':'')+'<button class="g" onclick="dyCsv()">⬇ CSV</button></div></div>';
 if(!DY.length)h+='<div class="card"><p class="m">नोंद नाही.</p></div>';
 DY.forEach(function(r){h+='<div class="card"><b>'+rD(r.dt)+'</b> · '+esc(r.kind)+(kp?'':' <small class="m">· '+esc(CEN[r.c]||r.c)+'</small>')+'<br><small>📍 '+esc(r.place)+(r.pn?' – '+esc(r.pn):'')+'</small><p style="margin:6px 0;white-space:pre-wrap">'+esc(r.rm)+'</p>'+phBtns('/api/o/dyimg',r.id,r.n,'फोटो')+(kp?'<div class="row" style="margin-top:6px"><button class="g" onclick="dyForm('+r.id+')">✏ बदला</button><button class="g" onclick="dyDel('+r.id+')">🗑 काढा</button></div>':'')+'</div>'});
 X.innerHTML=h}
function dyForm(id){var r=id?DY.filter(function(x){return x.id===id})[0]:null,sl=(window.DATA||[]).filter(function(x){return !FL||x.c===FL});PH=[];
 X.innerHTML='<button class="g" onclick="dyDraw()">← मागे</button><div class="card"><h2>'+(r?'नोंद बदला':'नवीन डायरी नोंद')+'</h2><label>दिनांक</label><input type="date" id="dyd" value="'+(r?r.dt:rToday())+'"><label>कामाचे स्वरूप</label><select id="dyk" onchange="dyKd()">'+rOpt(DYK,r&&r.kind)+'</select><div id="dypw"><label>स्थळ</label><select id="dyp" onchange="dyPl()">'+rOpt(DYP,r&&r.place)+'</select></div><div id="dyw"></div><label>थोडक्यात विवरण</label><textarea id="dyr" rows="5" maxlength="1500" style="width:100%">'+esc(r?r.rm:'')+'</textarea>'+phForm(r?r.n:0,'फोटो')+'<div class="row"><button onclick="dySave('+(id||0)+')">💾 जतन करा</button></div><p id="dym" class="m"></p></div>';
 window.DYE=r;window.DYS=sl.slice().sort(function(a,b){return String(a.nm||a.u).localeCompare(String(b.nm||b.u))});dyKd()}
/* "शाळा भेट" निवडली की स्थळ निवड लपते व थेट केंद्रातील शाळांची यादी येते; इतर कामांसाठी स्थळ (शाळा / BRC / ZP / इतर) दिसते */
function dyKd(){var k=document.getElementById('dyk').value,r=window.DYE,p=document.getElementById('dyp'),w=document.getElementById('dypw'),sv=k==='शाळा भेट'&&(!r||r.place==='शाळा');if(sv)p.value='शाळा';w.style.display=sv?'none':'block';dyPl()}
function dyPl(){var p=document.getElementById('dyp').value,r=window.DYE,e=document.getElementById('dyw');if(p==='शाळा')e.innerHTML='<label>शाळा'+(window.DYS.length?' <small class="m">(केंद्रातील '+window.DYS.length+' शाळा)</small>':'')+'</label><select id="dys"><option value="">— निवडा —</option>'+window.DYS.map(function(s){return '<option value="'+s.u+'"'+(r&&r.u===s.u?' selected':'')+'>'+esc(s.nm||s.u)+'</option>'}).join('')+'</select>';else e.innerHTML='<label>ठिकाणाचे नाव (ऐच्छिक)</label><input id="dyn" maxlength="100" value="'+esc(r&&r.place===p?r.pn:'')+'">'}
function dySave(id){var m=document.getElementById('dym'),p=document.getElementById('dyp').value,u=p==='शाळा'?document.getElementById('dys').value:'',n=p==='शाळा'?'':document.getElementById('dyn').value,rm=document.getElementById('dyr').value.trim();if(p==='शाळा'&&!u){m.textContent='शाळा निवडा.';return}if(rm.length<2){m.textContent='विवरण लिहा.';return}m.textContent='जतन होत आहे…';api('/api/o/dysave',{id:id,dt:document.getElementById('dyd').value,kind:document.getElementById('dyk').value,place:p,udise:u,pn:n,rm:rm,imgs:PH}).then(function(j){if(!j.ok){m.innerHTML='<span class="er">'+rEr(j.e)+'</span>';return}dyLoad()})}
function dyDel(id){if(!confirm('ही नोंद (व फोटो) कायमची काढायची?'))return;api('/api/o/dydel',{id:id}).then(function(){dyLoad()})}
function dyCsv(){save('kp_diary.csv',[['दिनांक','केंद्र','कामाचे स्वरूप','स्थळ','ठिकाण','विवरण','फोटो']].concat(DY.map(function(r){return [r.dt,CEN[r.c]||r.c,r.kind,r.place,r.pn,r.rm,r.n]})))}


/* ---- शाळा लॉगिन: शाळा मालमत्ता (७/१२ व ८अ उतारा अपलोड) ---- */
var PRP=null,PRK=[[1,'७/१२ उतारा','🌾'],[2,'८अ उतारा','📄']];
function prGo(){X.innerHTML=rSchBack()+'<div class="card"><p class="m">⏳ लोड होत आहे…</p></div>';api('/api/s/prop',{}).then(function(j){if(!j.ok){X.innerHTML=rSchBack()+'<div class="card"><p class="er">लोड झाले नाही.</p><button onclick="prGo()">पुन्हा प्रयत्न</button></div>';return}PRP=j.rows;prDraw()})}
function prDraw(){var h=rSchBack()+'<div class="card"><h2>🏛️ शाळा मालमत्ता</h2><p class="m" style="margin:0;font-size:13px">शाळेच्या जागेचा ७/१२ उतारा व ८अ उतारा फोटो किंवा PDF म्हणून अपलोड करा. नवीन अपलोड केल्यास जुना बदलतो.</p></div>';
 PRK.forEach(function(x){var r=PRP.filter(function(y){return y.k===x[0]})[0];h+='<div class="card"><h2>'+x[2]+' '+x[1]+'</h2>'+(r&&r.n?'<small class="m">अपलोड: '+esc((r.upd||'').slice(0,10))+'</small>'+phBtns('/api/s/propimg',x[0],r.n,x[1])+'<div class="row" style="margin-top:6px"><button class="g" onclick="prForm('+x[0]+')">🔄 बदला</button><button class="g" onclick="prDel('+x[0]+')">🗑 काढा</button></div>':'<p class="m">अजून अपलोड केलेला नाही.</p><button onclick="prForm('+x[0]+')">⬆ अपलोड करा</button>')+'</div>'});
 X.innerHTML=h}
function prForm(k){PH=[];var t=PRK.filter(function(x){return x[0]===k})[0];X.innerHTML='<button class="g" onclick="prDraw()">← मागे</button><div class="card"><h2>'+t[2]+' '+t[1]+' अपलोड</h2>'+phForm(0,t[1]+' (फोटो किंवा PDF)',1)+'<div class="row"><button onclick="prSave('+k+')">💾 जतन करा</button></div><p id="prm" class="m"></p></div>'}
function prSave(k){var m=document.getElementById('prm');if(!PH.length){m.textContent='आधी फोटो किंवा PDF निवडा.';return}m.textContent='जतन होत आहे…';api('/api/s/propsave',{k:k,imgs:PH}).then(function(j){if(!j.ok){m.innerHTML='<span class="er">'+rEr(j.e)+'</span>';return}prGo()})}
function prDel(k){if(!confirm('हा उतारा कायमचा काढायचा?'))return;api('/api/s/propdel',{k:k}).then(function(){prGo()})}


/* ---- KP / BEO: शाळा मालमत्ता (७/१२, ८अ) पाहणे ---- */
var PRO=null,PRQ='',PRF='';
function prOffGo(){X.innerHTML=hdr()+rOffBack()+'<div class="card"><p class="m">⏳ लोड होत आहे…</p></div>';api('/api/o/prop',{}).then(function(j){if(!j.ok){if(j.$s===401){location.reload();return}X.innerHTML=hdr()+rOffBack()+'<div class="card"><p class="er">लोड झाले नाही.</p><button onclick="prOffGo()">पुन्हा प्रयत्न</button></div>';return}PRO=j.rows;prOffDraw()})}
function prOffDraw(){var R=PRO.filter(function(r){return !FL||r.c===FL}),a=0,b=0;R.forEach(function(r){if(r.a)a++;if(r.b)b++});
 var L=R.filter(function(r){return (!PRQ||(r.sc+' '+r.u).toLowerCase().indexOf(PRQ.toLowerCase())>=0)&&(PRF==='a'?!r.a:PRF==='b'?!r.b:PRF==='ok'?(r.a&&r.b):true)});
 var h=hdr()+rOffBack()+'<div class="card"><h2>🏛️ शाळा मालमत्ता</h2><p class="m" style="margin:0 0 6px;font-size:13px">शाळांनी अपलोड केलेले ७/१२ व ८अ उतारे.</p><p style="margin:0">शाळा <b>'+R.length+'</b> · ७/१२ अपलोड <b>'+a+'</b> · ८अ अपलोड <b>'+b+'</b></p><input placeholder="शाळेचे नाव / UDISE शोधा" value="'+esc(PRQ)+'" oninput="PRQ=this.value;prOffDraw();var i=document.querySelector(\'.card input\');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}"><select onchange="PRF=this.value;prOffDraw()"><option value="">सर्व शाळा</option><option value="a"'+(PRF==='a'?' selected':'')+'>७/१२ बाकी</option><option value="b"'+(PRF==='b'?' selected':'')+'>८अ बाकी</option><option value="ok"'+(PRF==='ok'?' selected':'')+'>दोन्ही झाले</option></select><div class="row"><button class="g" onclick="prCsv()">⬇ CSV</button></div></div>';
 if(!L.length)h+='<div class="card"><p class="m">शाळा नाहीत.</p></div>';
 L.forEach(function(r){h+='<div class="card"><b>'+esc(r.sc||r.u)+'</b><br><small>'+r.u+(ROLE==='KP'?'':' · '+esc(CEN[r.c]||''))+'</small><div style="margin-top:4px">'+(r.a?phBtns('/api/o/propimg',r.u*10+1,r.a.n,'७/१२'):'<small class="er">७/१२ बाकी</small>')+(r.b?phBtns('/api/o/propimg',r.u*10+2,r.b.n,'८अ'):'<small class="er">८अ बाकी</small>')+'</div></div>'});
 X.innerHTML=h}
function prCsv(){var R=PRO.filter(function(r){return !FL||r.c===FL});save('shala_malmatta.csv',[['शाळा','UDISE','केंद्र','७/१२','८अ']].concat(R.map(function(r){return [r.sc,r.u,CEN[r.c]||'',r.a?'होय':'नाही',r.b?'होय':'नाही']})))}
