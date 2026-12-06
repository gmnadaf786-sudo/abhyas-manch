/* पगार PDF वाचक: PDF मधून PAN + २७ आकडे वाचतो; शाळानिहाय एकूण पडताळतो. नावे PDF मधून घेत नाही (अक्षरे बिघडतात). */
(function(g){
var PR=/^[A-Z]{5}\d{4}[A-Z]$/;
// items: [{s:text,x:..,y:..}] एका पानावरचे → ओळी (y जवळ असलेले एकत्र, x नुसार)
function lines(items){var a=items.filter(function(i){return String(i.s).trim()!==''}).sort(function(p,q){return q.y-p.y||p.x-q.x}),L=[],cur=null;
 a.forEach(function(i){if(!cur||Math.abs(cur.y-i.y)>3){cur={y:i.y,t:[]};L.push(cur)}cur.t.push(i)});
 return L.map(function(l){return l.t.sort(function(p,q){return p.x-q.x}).map(function(i){return String(i.s).trim()}).join(' ').replace(/\s+/g,' ').trim()})}
function nums(t){var o=[];for(var i=0;i<t.length;i++){if(/^-?\d+(\.\d+)?$/.test(t[i]))o.push(Number(t[i]));else o=[]}return o}
function parse(pages){
 var L=[];pages.forEach(function(p){L=L.concat(lines(p))});
 var out={kn:'',mon:'',rows:[],bad:[],tot:null,sch:0},cur=null,sum=null,dup={};
 function add(a,b){for(var i=0;i<27;i++)a[i]+=b[i]}
 var PU={};
 L.forEach(function(l,IX){if(PU[IX])return;var PL=L[IX-1]||'',NL=L[IX+1]||'';
  var mo=l.match(/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*-(\d{2})\b/);if(mo&&!out.mon)out.mon=mo[1]+'_20'+mo[2];
  var m=l.match(/(?:के\s*ं?\s*द्र|केंद्र)\s*[-–]\s*(.+)$/);if(m&&!out.kn)out.kn=m[1].replace(/\s+/g,'');
  var tk=l.split(' '),pi=-1;for(var i=0;i<tk.length;i++){if(PR.test(tk[i])){pi=i;break}}
  if(pi>=0){var v=nums(tk.slice(pi+1));
   if(v.length<27){var pv=nums(PL.split(' ')),nx=nums((NL||'').split(' '));if(pv.length>=27&&!/[A-Z]{5}\d{4}[A-Z]/.test(PL)&&!PU[IX-1])v=pv.slice(-27),PU[IX-1]=1;else if(nx.length>=27&&!/[A-Z]{5}\d{4}[A-Z]/.test(NL)){v=nx.slice(-27);PU[IX+1]=1}}
   if(v.length===27){if(dup[tk[pi]]){out.bad.push('दुबार PAN '+tk[pi]);return}dup[tk[pi]]=1;out.rows.push({p:tk[pi],v:v,sc:out.sch});if(!sum)sum=new Array(27).fill(0);add(sum,v)}else out.bad.push('PAN '+tk[pi]+' : '+v.length+' आकडे (२७ हवेत)');return}
  var v=nums(tk);
  if(/[A-Z]{5}\d{4}[A-Z]/.test(NL)&&nums(NL.split(' ').slice(NL.split(' ').findIndex(function(z){return PR.test(z)})+1)).length<27)return;
  if(v.length>=27&&tk.length-v.length<=2){v=v.slice(-27);
   if(!sum){if(v.some(function(z){return z!==0}))out.grand=v;return}
   if(sum){var ok=true;for(var i=0;i<27;i++)if(Math.abs(sum[i]-v[i])>0.5){ok=false;break}if(!ok)out.bad.push('शाळा '+out.sch+': एकूण जुळत नाही');out.sch++;if(!out.tot)out.tot=new Array(27).fill(0);add(out.tot,v);sum=null}}
 });
 if(sum)out.bad.push('शेवटच्या शाळेचा एकूण सापडला नाही');
 if(out.grand&&out.tot){for(var i=0;i<27;i++)if(Math.abs(out.grand[i]-out.tot[i])>0.5){out.bad.push('एकांदर एकूण जुळत नाही');break}}else if(!out.grand)out.bad.push('एकांदर एकूण सापडला नाही');
 return out}

var KPC={'जत कन्या':'CLU3603573','अचकनहळ्ळी':'CLU3603574','निगडी खुर्द':'CLU3603587','सनमडी':'CLU3603582','बनाळी':'CLU3603590','शेगाव':'CLU3603578','वाळेखिंडी':'CLU3603599','अवंढी':'CLU3603584','बाज':'CLU3603592','कुंभारी':'CLU3603575','डफळापूर':'CLU3603580','जिरग्याळ':'CLU3603596','बिळूर':'CLU3603593','दरिबाडची':'CLU3603598','को.बोबलाद':'CLU3603595','उमदी':'CLU3603588','आसंगी':'CLU3603586','गुड्डापूर':'CLU3603597','वळसंग':'CLU3603585','सिंदुर':'CLU3603581','खोजनवाडी':'CLU3603577','मुचंडी':'CLU3603589','संख':'CLU3603579','तिकोंडी':'CLU3603583','गिरगांव':'CLU3603591','उटगी':'CLU3603600','जा.बोबलाद':'CLU3603594','बोर्गी':'CLU3603576'};
var MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],MM=['जाने','फेब्रु','मार्च','एप्रिल','मे','जून','जुलै','ऑगस्ट','सप्टें','ऑक्टो','नोव्हें','डिसें'];
function nz(t){return String(t||'').replace(/[\s.‌‍]/g,'')}
function kcOf(kn){var k=nz(kn),c='';Object.keys(KPC).forEach(function(z){if(!c&&k&&nz(z)===k)c=KPC[z]});if(!c)Object.keys(KPC).forEach(function(z){if(!c&&k&&k.indexOf(nz(z))===0)c=KPC[z]});return c}
function kcName(c){var r='';Object.keys(KPC).forEach(function(z){if(KPC[z]===c)r=z});return r}
function load(cb,er){if(window.pdfjsLib){cb();return}var s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';s.onload=function(){pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';cb()};s.onerror=function(){er('PDF लायब्ररी लोड झाली नाही. इंटरनेट तपासा.')};document.head.appendChild(s)}
function read(file,cb,er){load(function(){var rd=new FileReader();rd.onload=function(){pdfjsLib.getDocument({data:new Uint8Array(rd.result)}).promise.then(function(d){var P=[],i=1;(function nx(){if(i>d.numPages){cb(parse(P));return}d.getPage(i++).then(function(pg){return pg.getTextContent()}).then(function(c){P.push(c.items.filter(function(x){return x.str!==undefined}).map(function(x){return{s:x.str,x:x.transform[4],y:x.transform[5]}}));nx()}).catch(function(){er('PDF वाचता आली नाही.')})})()}).catch(function(){er('PDF वाचता आली नाही (पासवर्ड असलेली किंवा खराब फाईल?).')})};rd.readAsArrayBuffer(file)},er)}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
/* UI: o={post:function(body)->Promise(json), kc:'CLU..' (KP: स्वतःचे केंद्र) किंवा '' (admin: PDF वरून ओळखतो), url} */
function ui(el,o){
 var now=new Date(),opts='';for(var k=0;k<14;k++){var d=new Date(now.getFullYear(),now.getMonth()-k,1),v=MN[d.getMonth()]+'_'+d.getFullYear();opts+='<option value="'+v+'">'+MM[d.getMonth()]+' '+d.getFullYear()+'</option>'}
 el.innerHTML='<p style="font-size:13px;opacity:.75;margin:0 0 8px">Pay Bill PDF निवडा. PDF फक्त या फोनमध्ये वाचली जाते. आयातीपूर्वी तपासणी होते: प्रत्येक शाळेचा एकूण व एकांदर एकूण PDF शी जुळला पाहिजे.</p><input type="file" id="ppf" accept="application/pdf,.pdf" style="width:100%;margin-bottom:8px"><label>महिना</label> <select id="ppm">'+opts+'</select> <button id="ppb" style="margin-top:8px">वाचा</button><div id="ppx" style="margin-top:10px;white-space:pre-wrap"></div>';
 var X=el.querySelector('#ppx'),R=null,kc='';
 function msg(t,c){X.innerHTML='<span style="color:'+(c||'inherit')+'">'+t+'</span>'}
 el.querySelector('#ppb').onclick=function(){var f=el.querySelector('#ppf').files[0];if(!f){msg('PDF फाईल निवडा.','#b91c1c');return}msg('⏳ वाचत आहे…');
  read(f,function(r){R=r;if(!r.rows.length){msg('या PDF मध्ये कोणताही कर्मचारी सापडला नाही.','#b91c1c');return}
   if(r.bad.length){msg('⚠ PDF ची तपासणी जुळली नाही; आयात थांबवली:\n• '+r.bad.slice(0,6).map(esc).join('\n• ')+'\nही फाईल वेगळ्या रचनेची असू शकते; उप-admin ला कळवा.','#b91c1c');return}
   var c=kcOf(r.kn);kc=o.kc||c;
   if(o.kc&&c!==o.kc){msg('❌ ही PDF "'+esc(r.kn||'?')+'" केंद्राची आहे; तुमचे केंद्र "'+esc(kcName(o.kc))+'" आहे. स्वतःच्या केंद्राची PDF निवडा.','#b91c1c');return}
   if(!kc){msg('❌ PDF मधील केंद्राचे नाव ("'+esc(r.kn||'?')+'") ओळखता आले नाही.','#b91c1c');return}
   if(r.mon){var sel=el.querySelector('#ppm');if(sel.querySelector('option[value="'+r.mon+'"]'))sel.value=r.mon}
   send(0,{})},function(t){msg(t,'#b91c1c')})};
 function send(go,nn){var mon=el.querySelector('#ppm').value;msg('⏳ तपासत आहे…');o.post({mon:mon,kc:kc,go:go,nn:nn,rows:R.rows.map(function(x){return{p:x.p,v:x.v}})}).then(function(j){
  if(!j||!j.ok){msg(j&&j.e==='sum'?'❌ एका ओळीची बेरीज जुळत नाही (PAN …'+esc(j.p)+').':j&&j.$s===401?'सत्र संपले. पुन्हा लॉगिन करा.':'अडचण आली. पुन्हा प्रयत्न करा.','#b91c1c');return}
  if(j.done){msg('✔ '+esc(j.kc||kcName(kc))+' केंद्र, '+mon.replace('_',' ')+': '+j.n+' कर्मचाऱ्यांचे वेतन जतन झाले.'+(j.rep?' ('+j.rep+' जुन्या नोंदी बदलल्या.)':'')+(j.oth&&j.oth.length?'\n⚠ या महिन्यात दुसऱ्या केंद्राच्या PDF मध्येही आढळले (बदली?): '+j.oth.map(esc).join(', '):''),'#15803d');return}
  var h='<b>'+esc(R.kn)+'</b> · '+mon.replace('_',' ')+'<br>कर्मचारी: <b>'+j.n+'</b> · तपासणी जुळली ✔'+(j.rep?'<br>⚠ या महिन्याची '+j.rep+' नोंद आधीच आहे; ती बदलली जाईल.':'')+(j.oth&&j.oth.length?'<br>⚠ दुसऱ्या केंद्राच्या नोंदी: '+j.oth.map(esc).join(', '):'');
  if(j.need&&j.need.length){h+='<p>नवीन व्यक्ती ('+j.need.length+'): नाव व हुद्दा भरा.</p>'+j.need.map(function(p){return '<div style="margin:6px 0"><small>PAN …'+esc(p.slice(-4))+'</small><br><input data-p="'+p+'" data-f="nm" placeholder="नाव" style="width:60%"> <input data-p="'+p+'" data-f="ds" placeholder="हुद्दा (उदा. अ.मा.)" style="width:30%"></div>'}).join('')+'<button id="ppg">जतन करा</button>';X.innerHTML=h;X.querySelector('#ppg').onclick=function(){var m={},ok=true;X.querySelectorAll('input').forEach(function(i){var p=i.dataset.p;m[p]=m[p]||{};m[p][i.dataset.f]=i.value.trim()});Object.keys(m).forEach(function(p){if(!m[p].nm)ok=false});if(!ok){alert('सर्व नवीन व्यक्तींची नावे भरा.');return}send(1,m)}}
  else{h+=(j.nw?'<br>(नवीन व्यक्ती: '+j.nw+')':'')+'<br><button id="ppg" style="margin-top:8px">✔ जतन करा</button>';X.innerHTML=h;X.querySelector('#ppg').onclick=function(){send(1,{})}}
 }).catch(function(){msg('इंटरनेट अडचण.','#b91c1c')})}
}
g.PPDF={parse:parse,lines:lines,read:read,ui:ui,kcOf:kcOf};if(typeof module!=='undefined')module.exports=g.PPDF})(typeof window!=='undefined'?window:globalThis);
