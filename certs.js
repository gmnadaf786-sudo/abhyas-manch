// केंद्रस्तरीय कला व क्रीडा स्पर्धा – विजेत्यांची प्रमाणपत्रे (A4 आडवे)
// चित्रे व फॉन्ट cert-assets.js मध्ये आहेत; ती फक्त प्रमाणपत्र छापताना लोड होतात.
var SPCSG={'गिरगांव':{S:'श्री. दयानंद गिरगांवकर',A:'श्री. अशोक राठोड',K:'श्री. जी. एम. नदाफ'}}; // केंद्रानुसार समिती अध्यक्षांची नावे
var SPCNM=['','प्रथम','द्वितीय','तृतीय'];
function spCertLoad(fn){if(window.SPCA){fn();return}var s=document.createElement('script');s.src='cert-assets.js?v=2';s.onload=fn;s.onerror=function(){alert('प्रमाणपत्राची चित्रे लोड झाली नाहीत. इंटरनेट तपासा.')};document.head.appendChild(s)}
function spCertGat(v){return (v.gr==='P'?'इ. 3 री ते 5 वी':'इ. 6 वी ते 8 वी')+(v.g==='M'?' – मुले':v.g==='F'?' – मुली':'')}
function spCertFit(t,n){t=String(t==null?'':t);return '<span style="font-size:'+(t.length>n?Math.max(17,Math.floor(27*n/t.length)):27)+'px">'+esc(t)+'</span>'}
// एक प्रमाणपत्र. o = {nm,cl,sc,ev,gat,rk,k}; सर्व रिकामे असल्यास कोरे प्रमाणपत्र
function spCertPage(o){o=o||{};var D=spDist(),sol=D[0]==='सोलापूर',R=['<div class="b">','</div>'],
 f=function(t,n){return '<div class="bl">'+(t?spCertFit(t,n):'')+'</div>'},
 N=SPCSG[SPKN]||{};
 return '<div class="pg"><svg class="hx" viewBox="0 0 1123 794" preserveAspectRatio="none"><defs><pattern id="h" width="84" height="145" patternUnits="userSpaceOnUse" patternTransform="translate(10 0)"><path d="M42 0 L84 24 L84 72 L42 96 L0 72 L0 24Z M42 96 L42 145 M0 72 L0 120 L42 145 L84 120 L84 72" fill="none" stroke="#e6e6e9" stroke-width="3"/></pattern><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#f1f1f3"/></linearGradient></defs><rect width="1123" height="794" fill="url(#g)"/><rect width="1123" height="794" fill="url(#h)" opacity=".8"/>'
 +'<polygon points="0,0 190,0 0,150" fill="#c4181e"/><polygon points="0,0 120,0 0,95" fill="#e8281f"/><polygon points="1123,0 975,0 1123,225" fill="#b3141b"/><polygon points="1123,0 1030,0 1123,150" fill="#e8281f"/><polygon points="0,794 0,520 60,794" fill="#c4181e"/><polygon points="0,794 0,640 34,794" fill="#8f1118"/><polygon points="1123,794 1123,480 1010,794" fill="#c4181e"/><polygon points="1123,794 1123,600 1060,794" fill="#e8281f"/></svg>'
 +(sol?'':'<img class="c" src="'+SPCA.logo+'" style="left:300px;top:14px;width:92px;border-radius:50%">')
 +'<div class="c hd" style="left:'+(sol?'300':'408')+'px">जिल्हा परिषद '+D[0]+'<br>शिक्षण विभाग पंचायत समिती, '+D[1]+(D[1]==='जत'?'.':'')+'</div>'
 +'<div class="c ti">केंद्रस्तरीय कला व क्रीडा स्पर्धा</div>'
 +'<div class="c su">केंद्र - '+esc(SPKN)+' ता. '+D[1]+', जि. '+D[0]+'<br>सन - 2026-27</div>'
 +'<img class="c" src="'+SPCA.podium+'" style="left:900px;top:170px;width:190px">'
 +'<svg class="c" style="left:376px;top:290px" width="370" height="84" viewBox="0 0 370 84"><polygon points="0,22 62,22 62,70 0,70 22,46" fill="#a8160f" transform="translate(0 4)"/><polygon points="370,22 308,22 308,70 370,70 348,46" fill="#a8160f" transform="translate(0 4)"/><polygon points="40,10 330,10 330,66 40,66" fill="#e5322b" transform="translate(0 4)"/><polygon points="52,66 52,80 62,70" fill="#6e0e0a"/><polygon points="318,66 318,80 308,70" fill="#6e0e0a"/><text x="185" y="51" text-anchor="middle" font-family="Baloo,Mukta" font-weight="800" font-size="34" fill="#fff">प्रमाणपत्र</text></svg>'
 +'<div class="c bd"><div class="r" style="padding-left:70px;margin-bottom:16px">असे प्रमाणित करण्यात येते की,</div>'
 +'<div class="r"><span>कुमार / कुमारी</span>'+f(o.nm,26)+'<span style="padding-left:30px">इयत्ता</span><div class="bl" style="flex:0 0 170px">'+(o.cl?esc(o.cl):'')+'</div></div>'
 +'<div class="r"><span>जिल्हा परिषद शाळा</span>'+f(o.sc,24)+'<span>ह्याने / हिने केंद्रस्तरीय कला व क्रीडा</span></div>'
 +'<div class="r"><span>स्पर्धेत</span>'+f(o.ev,14)+'<span>या कला व क्रीडा प्रकारात</span>'+f(o.gat,22)+'<span>गटात</span></div>'
 +'<div class="r"><span>भाग घेऊन</span><div class="bl" style="flex:0 0 190px">'+(o.rk?SPCNM[o.rk]:'')+'</div><span>क्रमांक मिळविलेबद्दल</span></div></div>'
 +'<img class="c" src="'+SPCA.flower+'" style="left:395px;top:622px;width:60px"><img class="c" src="'+SPCA.abhinandan+'" style="left:468px;top:616px;width:200px"><img class="c" src="'+SPCA.sports+'" style="left:700px;top:620px;width:200px">'
 +'<div class="sl" style="left:75px"></div><div class="sl" style="left:420px"></div><div class="sl" style="left:775px"></div>'
 +'<div class="c sg" style="left:75px">क्रीडा समिती, अध्यक्ष<br><i>'+esc(N.S||'')+'</i></div><div class="c sg" style="left:420px">कला समिती, अध्यक्ष<br><i>'+esc(N.A||'')+'</i></div><div class="c sg" style="left:775px">केंद्र प्रमुख<br><i>'+esc(N.K||'')+'</i></div></div>'}
function spCertWin(L){if(!L.length){alert('प्रमाणपत्रे छापण्यासाठी काहीच नाही.');return}
 var css='@font-face{font-family:CM;font-weight:700;src:url('+SPCA.fm7+') format("woff2")}@font-face{font-family:CB;font-weight:800;src:url('+SPCA.fb8+') format("woff2")}'
 +'*{box-sizing:border-box;margin:0;padding:0}html,body{background:#888}body{font-family:CM,"Noto Sans Devanagari","Nirmala UI",Mangal,sans-serif;font-weight:700;color:#2a2f7a}'
 +'.pb{display:block;width:100%;padding:12px;font-size:16px;background:#fff;border:0}.pg{position:relative;width:1123px;height:794px;overflow:hidden;background:#fff;margin:0 auto 10px;transform-origin:0 0}.hx{position:absolute;left:0;top:0;width:1123px;height:794px}.c{position:absolute}'
 +'.hd{top:20px;width:560px;font-size:30px;line-height:38px;color:#333}.ti{left:0;width:1123px;top:112px;text-align:center;font-family:CB,CM,sans-serif;font-weight:800;font-size:66px;line-height:84px;color:#e5322b;-webkit-text-stroke:9px #fff3a6;paint-order:stroke fill}'
 +'.su{left:0;width:1123px;top:208px;text-align:center;font-size:27px;line-height:36px}.bd{left:80px;right:80px;top:378px;font-size:27px;line-height:1}.r{display:flex;align-items:flex-end;margin-bottom:12px;white-space:nowrap}.r span{padding:0 8px}.r>span:first-child{padding-left:0}'
 +'.bl{flex:1;border-bottom:2px solid #2a2f7a;height:34px;text-align:center;line-height:38px;overflow:hidden;white-space:nowrap;color:#111}.bl span{padding:0}.sl{position:absolute;top:722px;width:230px;border-top:2px solid #2a2f7a}.sg{top:728px;width:230px;font-size:21px;line-height:27px;text-align:center}.sg i{font-style:normal;font-size:21px;color:#111}'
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
