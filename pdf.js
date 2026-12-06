/* PDF/प्रिंट फाइलचे नाव: window.print() वेळी पानाचे title तात्पुरते बदलते (ब्राउझर तेच नाव PDF ला देतो).
   नाव ठरवण्याचा क्रम: window.PDFT → pdfAuto() → पानावरील छापायच्या भागाचे पहिले शीर्षक + 'अभ्यास मंच' + तारीख. */
(function(){
 function cl(s){return String(s||'').replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}]/gu,'').replace(/[\\\/:*?"<>|\n\r\t]+/g,' ').replace(/\s+/g,' ').trim()}
 window.pdfClean=cl;
 /* pdfName('अहवाल','इ. ७',...) → 'अहवाल - इ. ७ - अभ्यास मंच - 2026-12-06' (रिकामे भाग वगळले जातात) */
 window.pdfName=function(){var a=[].slice.call(arguments).filter(Boolean);a.push('अभ्यास मंच');a.push(new Date().toISOString().slice(0,10));return cl(a.join(' - ')).slice(0,110)};
 window.pdfFall=function(){var r=document.querySelector('#schprt,#psw,#prt,#pv,#d'),h=r&&r.querySelector('h1,h2,h3,h4,.pgs b,b'),t=h?h.textContent:'';return window.pdfName(t||document.title)};
 var _p=window.print.bind(window);
 window.print=function(){
  var o=document.title,n='';
  try{n=window.PDFT||(window.pdfAuto?window.pdfAuto():'')}catch(e){}
  if(!cl(n)){try{n=window.pdfFall()}catch(e){}}
  n=cl(n).slice(0,110);if(n)document.title=n;
  var ap=window.onafterprint;
  window.onafterprint=function(){document.title=o;window.onafterprint=ap||null;if(ap)try{ap.apply(this,arguments)}catch(e){}};
  _p();
 };
})();
