/* सर्व लॉगिन बटणांवर स्पिनर: लॉगिन API चालू असताना बटण बंद + "लॉगिन होत आहे…" */
(function(){
var LB=null,LT=0,RX=/\/login(\?|$)|\/api\/admin\/(stats|paymons)(\?|$)/;
try{var st=document.createElement('style');st.textContent='@keyframes lgspin{to{transform:rotate(360deg)}}.lgsp{display:inline-block;width:14px;height:14px;border:2px solid currentColor;border-top-color:transparent;border-radius:50%;animation:lgspin .7s linear infinite;vertical-align:-2px;margin-right:6px}';(document.head||document.documentElement).appendChild(st)}catch(e){}
document.addEventListener('click',function(ev){var b=ev.target&&ev.target.closest&&ev.target.closest('button');if(b){LB=b;LT=Date.now()}},true);
document.addEventListener('keydown',function(ev){if(ev.key!=='Enter')return;var t=ev.target;if(!t||t.tagName!=='INPUT')return;var c=t.closest('form,.card')||document,b=c.querySelector('button[type=submit],button:not(.g)');if(b){LB=b;LT=Date.now()}},true);
var of=window.fetch;if(!of)return;
window.fetch=function(u,o){var url=typeof u==='string'?u:(u&&u.url)||'',b=null,own=false,html='';
 if(RX.test(url)&&LB&&Date.now()-LT<4000&&LB.isConnected){b=LB;html=b.innerHTML;own=!b.disabled;if(own)b.disabled=true;b.innerHTML='<span class="lgsp"></span>लॉगिन होत आहे…'}
 var done=function(){if(!b)return;var x=b;b=null;if(x.isConnected&&x.querySelector('.lgsp')){x.innerHTML=html;if(own)x.disabled=false}};
 var p=of.apply(this,arguments);p.then(done,done);return p};
})();
