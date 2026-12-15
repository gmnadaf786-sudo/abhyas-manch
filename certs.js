// केंद्रस्तरीय कला व क्रीडा स्पर्धा – विजेत्यांची प्रमाणपत्रे (A4 आडवे)
// चित्रे व फॉन्ट cert-assets.js मध्ये आहेत; ती फक्त प्रमाणपत्र छापताना लोड होतात.
var SPCSG={'गिरगांव':{S:'श्री. दयानंद गिरगांवकर',A:'श्री. अशोक राठोड',K:'श्री. जी. एम. नदाफ',g:1}}; // केंद्रानुसार समिती अध्यक्षांची नावे
var SPCNM=['','प्रथम','द्वितीय','तृतीय'];
function spCertLoad(fn){if(window.SPCA){fn();return}var s=document.createElement('script');s.src='cert-assets.js?v=3';s.onload=fn;s.onerror=function(){alert('प्रमाणपत्राची चित्रे लोड झाली नाहीत. इंटरनेट तपासा.')};document.head.appendChild(s)}
function spCertGat(v){return (v.gr==='P'?'इ. 3 री ते 5 वी':'इ. 6 वी ते 8 वी')+(v.g==='M'?' – मुले':v.g==='F'?' – मुली':'')}
function spCertFit(t,n){t=String(t==null?'':t);return '<span style="font-size:'+(t.length>n?Math.max(17,Math.floor(27*n/t.length)):27)+'px">'+esc(t)+'</span>'}
// एक प्रमाणपत्र. o = {nm,cl,sc,ev,gat,rk,k}; सर्व रिकामे असल्यास कोरे प्रमाणपत्र
function spCertMedal(rk){var C={1:['#fff3b0','#f2c230','#b27c06','#7a5200'],2:['#ffffff','#d5dae1','#8d96a3','#4f5865'],3:['#ffe2c4','#dc9a62','#9a5a28','#6a3a14']}[rk]||['#fff3b0','#f2c230','#b27c06','#7a5200'],t=rk?String(rk):'★';
 return '<svg class="c" style="left:900px;top:56px" width="150" height="180" viewBox="0 0 150 180"><defs><radialGradient id="mg'+(rk||0)+'" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="'+C[0]+'"/><stop offset=".55" stop-color="'+C[1]+'"/><stop offset="1" stop-color="'+C[2]+'"/></radialGradient></defs><polygon points="38,98 18,176 46,162 62,178 74,106" fill="#c4181e"/><polygon points="112,98 132,176 104,162 88,178 76,106" fill="#2a2f7a"/><circle cx="75" cy="68" r="62" fill="'+C[2]+'"/><circle cx="75" cy="68" r="57" fill="url(#mg'+(rk||0)+')"/><circle cx="75" cy="68" r="45" fill="none" stroke="'+C[3]+'" stroke-width="2.5" stroke-dasharray="2 5" stroke-linecap="round"/><circle cx="75" cy="68" r="39" fill="none" stroke="'+C[2]+'" stroke-width="2"/><text x="75" y="'+(rk?92:88)+'" text-anchor="middle" font-family="CB,CM,sans-serif" font-weight="800" font-size="'+(rk?66:50)+'" fill="'+C[3]+'">'+t+'</text></svg>'}
// एक प्रमाणपत्र. o = {nm,cl,sc,ev,gat,rk,k}; सर्व रिकामे असल्यास कोरे प्रमाणपत्र
function spCertPage(o){o=o||{};var D=spDist(),sol=D[0]==='सोलापूर',N=SPCSG[SPKN]||{},
 f=function(t,n){return '<div class="bl">'+(t?spCertFit(t,n):'')+'</div>'};
 return '<div class="pg"><svg class="hx" viewBox="0 0 1123 794"><defs><radialGradient id="bg" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#fff4dc"/></radialGradient></defs><rect width="1123" height="794" fill="url(#bg)"/>'
 +'<rect x="20" y="20" width="1083" height="754" fill="none" stroke="#2a2f7a" stroke-width="7"/><rect x="33" y="33" width="1057" height="728" fill="none" stroke="#d4a017" stroke-width="2.5"/><rect x="40" y="40" width="1043" height="714" fill="none" stroke="#c4181e" stroke-width="1.2"/>'
 +'<g fill="#c4181e"><path d="M20 20h110L20 130z"/><path d="M1103 20H993l110 110z"/><path d="M20 774h110L20 664z"/><path d="M1103 774H993l110-110z"/></g><g fill="#d4a017"><path d="M20 20h62L20 82z"/><path d="M1103 20h-62l62 62z"/><path d="M20 774h62L20 712z"/><path d="M1103 774h-62l62-62z"/></g>'
 +'<g fill="none" stroke="#d4a017" stroke-width="1.2" opacity=".35"><circle cx="561" cy="400" r="250"/><circle cx="561" cy="400" r="215"/><circle cx="561" cy="400" r="180"/></g></svg>'
 +(sol?'':'<img class="c" src="'+SPCA.logo+'" style="left:88px;top:58px;width:104px;border-radius:50%">')
 +spCertMedal(o.rk)
 +'<div class="c hd">जिल्हा परिषद '+D[0]+'<br><span>शिक्षण विभाग पंचायत समिती, '+D[1]+'</span></div>'
 +'<div class="c ti">केंद्रस्तरीय कला व क्रीडा स्पर्धा</div>'
 +'<div class="c su">केंद्र - '+esc(SPKN)+' &nbsp;·&nbsp; ता. '+D[1]+', जि. '+D[0]+' &nbsp;·&nbsp; सन 2026-27</div>'
 +'<svg class="c" style="left:376px;top:236px" width="370" height="84" viewBox="0 0 370 84"><polygon points="0,22 62,22 62,70 0,70 22,46" fill="#1d2160" transform="translate(0 4)"/><polygon points="370,22 308,22 308,70 370,70 348,46" fill="#1d2160" transform="translate(0 4)"/><polygon points="40,10 330,10 330,66 40,66" fill="#2a2f7a" transform="translate(0 4)"/><rect x="46" y="17" width="278" height="46" fill="none" stroke="#e9c35a" stroke-width="1.5"/><polygon points="52,66 52,80 62,70" fill="#0f1240"/><polygon points="318,66 318,80 308,70" fill="#0f1240"/><text x="185" y="51" text-anchor="middle" font-family="CB,CM,sans-serif" font-weight="800" font-size="34" fill="#fff">प्रमाणपत्र</text></svg>'
 +'<div class="c bd"><div class="r" style="padding-left:70px;margin-bottom:16px">असे प्रमाणित करण्यात येते की,</div>'
 +'<div class="r"><span>कुमार / कुमारी</span>'+f(o.nm,26)+'<span style="padding-left:30px">इयत्ता</span><div class="bl" style="flex:0 0 170px">'+(o.cl?esc(o.cl):'')+'</div></div>'
 +'<div class="r"><span>जिल्हा परिषद शाळा</span>'+f(o.sc,24)+'<span>ह्याने / हिने केंद्रस्तरीय कला व क्रीडा</span></div>'
 +'<div class="r"><span>स्पर्धेत</span>'+f(o.ev,14)+'<span>या कला व क्रीडा प्रकारात</span>'+f(o.gat,22)+'<span>गटात</span></div>'
 +'<div class="r"><span>भाग घेऊन</span><div class="bl" style="flex:0 0 190px">'+(o.rk?SPCNM[o.rk]:'')+'</div><span>क्रमांक मिळविलेबद्दल</span></div></div>'
 +'<div class="c ab">✦ &nbsp;हार्दिक अभिनंदन!&nbsp; ✦</div>'
 +(N.g?[['sgS',90],['sgA',447],['sgK',803]].map(function(x){return SPCA[x[0]]?'<img class="c" src="'+SPCA[x[0]]+'" style="left:'+x[1]+'px;top:624px;width:230px;height:62px;object-fit:contain">':''}).join(''):'')+'<div class="sl" style="left:90px"></div><div class="sl" style="left:447px"></div><div class="sl" style="left:803px"></div>'
 +'<div class="c sg" style="left:90px">क्रीडा समिती, अध्यक्ष<br><i>'+esc(N.S||'')+'</i></div><div class="c sg" style="left:447px">कला समिती, अध्यक्ष<br><i>'+esc(N.A||'')+'</i></div><div class="c sg" style="left:803px">केंद्र प्रमुख<br><i>'+esc(N.K||'')+'</i></div></div>'}
function spCertWin(L){if(!L.length){alert('प्रमाणपत्रे छापण्यासाठी काहीच नाही.');return}
 var css='@font-face{font-family:CM;font-weight:700;src:url('+SPCA.fm7+') format("woff2")}@font-face{font-family:CB;font-weight:800;src:url('+SPCA.fb8+') format("woff2")}'
 +'*{box-sizing:border-box;margin:0;padding:0}html,body{background:#888}body{font-family:CM,"Noto Sans Devanagari","Nirmala UI",Mangal,sans-serif;font-weight:700;color:#2a2f7a}'
 +'.pb{display:block;width:100%;padding:12px;font-size:16px;background:#fff;border:0}.pg{position:relative;width:1123px;height:794px;overflow:hidden;background:#fff;margin:0 auto 10px;transform-origin:0 0}.hx{position:absolute;left:0;top:0;width:1123px;height:794px}.c{position:absolute}'
 +'.hd{left:0;width:1123px;top:50px;text-align:center;font-size:34px;line-height:40px;color:#1d2160;font-family:CB,CM,sans-serif;font-weight:800}.hd span{font-size:26px;font-family:CM,sans-serif;font-weight:700;color:#333}'
 +'.ti{left:0;width:1123px;top:128px;text-align:center;font-family:CB,CM,sans-serif;font-weight:800;font-size:60px;line-height:76px;color:#c4181e;-webkit-text-stroke:8px #ffe9a0;paint-order:stroke fill}'
 +'.su{left:0;width:1123px;top:206px;text-align:center;font-size:25px;line-height:32px}.bd{left:92px;right:92px;top:336px;font-size:27px;line-height:1}.r{display:flex;align-items:flex-end;margin-bottom:12px;white-space:nowrap}.r span{padding:0 8px}.r>span:first-child{padding-left:0}'
 +'.bl{flex:1;border-bottom:2px dotted #2a2f7a;height:34px;text-align:center;line-height:38px;overflow:hidden;white-space:nowrap;color:#111}.bl span{padding:0}.ab{left:0;width:1123px;top:582px;text-align:center;font-family:CB,CM,sans-serif;font-weight:800;font-size:42px;color:#c4181e;line-height:56px}'
 +'.sl{position:absolute;top:688px;width:230px;border-top:2px solid #2a2f7a}.sg{top:694px;width:230px;font-size:21px;line-height:27px;text-align:center}.sg i{font-style:normal;font-size:21px;color:#111}'
 +'@media print{@page{size:297mm 210mm;margin:0}html,body{background:#fff}.pb{display:none}.pg{margin:0;transform:none!important;break-after:page;-webkit-print-color-adjust:exact;print-color-adjust:exact}}';
 var js='function z(){var k=Math.min(1,innerWidth/1123);document.querySelectorAll(".pg").forEach(function(p){p.style.transform=k<1?"scale("+k+")":"";p.style.marginBottom=k<1?(794*(k-1)+10)+"px":"10px"})}addEventListener("resize",z);z()';
 var html='<!doctype html><html lang="mr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>प्रमाणपत्रे</title><style>'+css+'</style></head><body><button class="pb" onclick="print()">🖨 प्रिंट / PDF ('+L.length+' प्रमाणपत्रे · A4 आडवे)</button>'+L.map(spCertPage).join('')+'<script>'+js+'<\/script></body></html>';
 var u=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'})),w=window.open(u,'_blank');if(!w)alert('पॉप-अप परवानगी द्या.')}
function spCertList(only){var m=spResMap(),out=[];
 SPC.ev.forEach(function(v){if(only&&v.id!==only)return;var tmp=[];spUnits(v).forEach(function(u){var r=m[v.id+'|'+u.k];if(!r||!(r.rk>0&&r.rk<=3))return;
  if(!v.tm)tmp.push({k:v.k,ev:v.n,gat:spCertGat(v),rk:r.rk,nm:u.t,cl:u.c,sc:u.s});
  else{var P=SPC.rows.filter(function(x){return x.ev===v.id&&x.udise===u.k});if(!P.length)tmp.push({k:v.k,ev:v.n,gat:spCertGat(v),rk:r.rk,nm:'',cl:'',sc:u.s});
   P.sort(function(a,b){return a.c-b.c||String(a.n).localeCompare(String(b.n),'mr')}).forEach(function(p){tmp.push({k:v.k,ev:v.n,gat:spCertGat(v),rk:r.rk,nm:p.n,cl:p.c,sc:u.s})})}});
  tmp.sort(function(a,b){return a.rk-b.rk});out=out.concat(tmp)});return out}
function spCertUi(){if(!SPC){spCen();return}SPBK='spCertUi';
 var L=SPC.ev.filter(function(v){return spCertList(v.id).length});
 X.innerHTML='<button class="g" onclick="spCen()">← मागे</button><div class="card"><h2>🏅 विजेत्यांची प्रमाणपत्रे</h2><p class="m">प्रथम, द्वितीय, तृतीय क्रमांकाच्या विजेत्यांसाठी. नाव, इयत्ता, शाळा, खेळ, गट व क्रमांक आपोआप भरतात. सांघिक खेळात संघातील प्रत्येक खेळाडूचे प्रमाणपत्र (खेळाडू यादी असल्यास). आधी "गुण / क्रमांक भरा" मध्ये निकाल भरा. A4 आडवे.</p>'
 +'<button onclick="spCertLoad(function(){spCertWin(spCertList())})">🖨 सर्व विजेत्यांची प्रमाणपत्रे ('+spCertList().length+')</button><button class="g" onclick="spCertBlank()">🖨 कोरी प्रमाणपत्रे (हाताने भरण्यासाठी)</button></div>'
 +'<div class="card"><h2>स्पर्धानिहाय</h2>'+(L.map(function(v){return '<button class="g" onclick="spCertLoad(function(){spCertWin(spCertList(\''+v.id+'\'))})">'+esc(spLab(v))+' – '+spCertList(v.id).length+'</button>'}).join('')||'<p class="m">अजून कोणत्याही स्पर्धेचा निकाल भरलेला नाही.</p>')+'</div>'}
function spCertBlank(){var n=parseInt(prompt('किती कोरी प्रमाणपत्रे हवीत?','10'),10);if(!n||n<1)return;n=Math.min(n,100);var a=[];for(var i=0;i<n;i++)a.push({});spCertLoad(function(){spCertWin(a)})}
