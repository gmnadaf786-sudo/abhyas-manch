/* UDISE कोडवरून जिल्हा / तालुका / शाळा आपोआप भरणे व केंद्र ड्रॉपडाऊन.
   index.html (विद्यार्थी, शिक्षक, शाळा नोंदणी) व teacher.html (शिक्षक नोंदणी) वापरतात.
   डेटा (tools/build_udise.py ने बनतो): geo.json (जिल्हा › तालुका{b: ब्लॉक कोड} › केंद्र[नाव, anchor, CLU कोड])
   व data/udise/<UDISE चे पहिले ६ अंक>.json (शाळेचे रेकॉर्ड – रचना build_udise.py च्या सुरुवातीला).
   शाळेचा ब्लॉक कोड (रेकॉर्ड[6]) → तालुका; शाळेचा केंद्र कोड (रेकॉर्ड[5]) → केंद्र आपोआप निवडले जाते.
   सर्व नावे udg ने सुरू होतात. */
var UDG={g:null,b:null,d:null,q:null};
function udgOpts(a,f){return '<option value="">'+f+'</option>'+a.map(function(x,i){return '<option value="'+i+'">'+x+'</option>'}).join('')}
function udgGeo(cb){
  if(UDG.g){cb(UDG.g);return}
  if(UDG.q){UDG.q.push(cb);return}
  UDG.q=[cb];
  fetch('geo.json').then(function(r){return r.json()}).then(function(g){
    var b={};
    g.forEach(function(di,i){di.t.forEach(function(t,j){(t.b||[]).forEach(function(c){b[c]=[i,j]})})});
    UDG.g=g;UDG.b=b;var q=UDG.q;UDG.q=null;q.forEach(function(f){f(g)})
  }).catch(function(){var q=UDG.q;UDG.q=null;q.forEach(function(f){f(null)})})}
/* कोड शोधा → cb(null) कोड चुकीचा; नाहीतर cb({s:रेकॉर्ड|null, di, ti, ki, g}) ; di/ti/ki = geo मधील index किंवा -1 */
function udgFind(u,cb){
  if(!/^27\d{9}$/.test(u)){cb(null);return}
  udgGeo(function(g){
    fetch('data/udise/'+u.slice(0,6)+'.json').then(function(r){return r.ok?r.json():{}}).then(function(j){
      var s=j[u.slice(6)]||null,di=-1,ti=-1,ki=-1;
      if(g){
        var loc=UDG.b[s&&s[6]?s[6]:u.slice(0,6)];
        if(loc){di=loc[0];ti=loc[1];
          if(s&&s[5]){g[di].t[ti].k.forEach(function(k,x){if(k[2]===s[5])ki=x})}}
      }
      cb({s:s,di:di,ti:ti,ki:ki,g:g})
    }).catch(function(){cb({s:null,di:-1,ti:-1,ki:-1,g:g})})})}
/* S = {d,t,k: select घटक; fd(): जिल्हा बदलल्यावर तालुका यादी भरणारे फंक्शन; ft(): तालुका बदलल्यावर केंद्र यादी भरणारे फंक्शन} */
function udgApply(S,r){
  S.d.value=r.di<0?'':r.di;S.fd();
  S.t.value=r.ti<0?'':r.ti;S.ft();
  S.k.value=r.ki<0?'':r.ki}
/* संदेश (हिंट) */
var UDG_ST={C:'बंद',P:'कायमची बंद',M:'दुसऱ्या शाळेत विलीन',S:'मंजूर पण अजून सुरू नाही',D:'स्थितीची माहिती नाही'};
function udgMsg(r){
  var s=r.s,g=r.g;
  if(!s)return {ok:0,t:'या कोडची शाळा सापडली नाही. कोड तपासा.'};
  var dn=r.di>=0&&g?g[r.di].n:s[1],tn=r.di>=0&&r.ti>=0&&g?g[r.di].t[r.ti].n:'',
      kn=r.ki>=0?g[r.di].t[r.ti].k[r.ki][0]:'';
  var t='✓ '+s[0]+(s[7]?' ('+s[7]+')':'')+' — '+dn+(tn?' › '+tn:'')+(kn?' › '+kn:'');
  if(kn)t+=' — केंद्र बरोबर नसल्यास खाली बदला.';
  else if(r.ti>=0)t+=' — खाली केंद्र निवडा.';
  else t+=' — खाली जिल्हा, तालुका व केंद्र निवडा.';
  var w=UDG_ST[s[11]];if(w)t+=' ⚠ ही शाळा "'+w+'" नोंदलेली आहे; कोड बरोबर आहे का तपासा.';
  return {ok:1,warn:w?1:0,t:t}}
/* स्वतंत्र (नवीन) जिल्हा/तालुका/केंद्र निवड घटक – शिक्षक/शाळा नोंदणीसाठी. ids = {d,t,k} */
function udgSel(ids){
  var S={d:document.getElementById(ids.d),t:document.getElementById(ids.t),k:document.getElementById(ids.k)};
  S.fd=function(){var g=UDG.g,d=g&&g[S.d.value];S.t.innerHTML=udgOpts(d?d.t.map(function(x){return x.n}):[],'तालुका निवडा');S.k.innerHTML=udgOpts([],'केंद्र निवडा')};
  S.ft=function(){var g=UDG.g,d=g&&g[S.d.value],t=d&&d.t[S.t.value];S.k.innerHTML=udgOpts(t?t.k.map(function(x){return x[0]}):[],'केंद्र निवडा')};
  S.d.onchange=S.fd;S.t.onchange=S.ft;
  S.init=function(){udgGeo(function(g){if(!g)return;if(S.d.options.length<2)S.d.innerHTML=udgOpts(g.map(function(x){return x.n}),'जिल्हा निवडा');S.fd()})};
  /* निवडलेली मूल्ये (सबमिटसाठी) */
  S.val=function(){var g=UDG.g,d=g&&g[S.d.value],t=d&&d.t[S.t.value],k=t&&t.k[S.k.value];return {district:d?d.n:'',taluka:t?t.n:'',kendra:k?k[0]:'',kendraCode:k?k[2]:''}};
  return S}
/* इनपुट + हिंट + निवड जोडा. inp=UDISE इनपुट, hint=small घटक, S=udgSel/ student S, onFound(r) ऐच्छिक */
function udgBind(inp,hint,S,onFound){
  var u=inp.value.replace(/\D/g,'');
  if(u.length!==11){hint.textContent='';return}
  hint.style.color='#64748b';hint.textContent='शाळा शोधत आहे…';
  udgFind(u,function(r){
    if(inp.value.replace(/\D/g,'')!==u)return;
    if(!r){hint.style.color='#b91c1c';hint.textContent='UDISE कोड 27 ने सुरू होणारा ११ अंकी हवा.';return}
    var m=udgMsg(r);hint.style.color=!m.ok?'#b91c1c':m.warn?'#b45309':'#15803d';hint.textContent=m.t;
    if(r.g){if(S.init)S.init();udgApply(S,r)}
    if(onFound)onFound(r)})}

/* ---- "कोड माहीत आहे का?" प्रश्न – शिक्षक, शाळा, केंद्रप्रमुख नोंदणी ----
   स्थिती: 0 = उत्तर नाही, y = कोड टाकायचा, f = माहिती सापडली (कार्ड), m = कोडनंतर निवड-याद्या, n = कोड माहीत नाही.
   o = {box, after (या घटकानंतर प्रश्न), S (udgSel), kp, inp, hint, extra[] (निवडीनंतरचे घटक), found(r,u), cleared(), state(q)} */
function udgQ(o){
  var el=function(t,c){var e=document.createElement(t);if(c)e.className=c;return e},S=o.S,Q={st:'0'};
  if(!document.getElementById('udqcss')){var c=el('style');c.id='udqcss';c.textContent='[data-uq="0"]>:not(.uq){display:none!important}[data-uq="y"]>.um,[data-uq="f"]>.um,[data-uq="n"]>.uc{display:none!important}[data-uq]>.ucd{display:none}[data-uq="f"]>.ucd{display:block}[data-uq="y"]>.un{display:block!important}';document.head.appendChild(c)}
  var box=o.box,inp=o.inp||el('input'),hint=o.hint||el('small'),qb=el('div','uq'),card=el('div','ucd'),note=el('small','uc un'),sch=null;
  qb.style.margin='0 0 10px';
  qb.innerHTML='<b style="display:block;margin-bottom:8px">'+(o.kp?'🏢 तुम्हाला तुमचा केंद्र कोड (CLU…) माहीत आहे का?':'🏫 तुम्हाला तुमच्या शाळेचा UDISE कोड माहीत आहे का?')+'</b><div style="display:flex;gap:8px"><button type="button">✅ होय</button><button type="button">❌ नाही</button></div>';
  var bt=qb.querySelectorAll('button');
  inp.classList.add('uc');
  if(o.kp){inp.placeholder='केंद्र कोड टाका (CLU आणि ७ अंक)';inp.setAttribute('autocapitalize','characters');inp.maxLength=12}else inp.placeholder='शाळेचा ११ अंकी UDISE कोड टाका';
  inp.oninput=function(){Q.input()};
  hint.style.display='block';hint.style.margin='-4px 0 8px';
  note.style.cssText='display:none;margin:-4px 0 10px;color:#64748b';
  note.textContent=(o.kp?'कोड CLU ने सुरू होतो.':'कोड २७ ने सुरू होतो.')+' माहीत नसेल तर वर “नाही” निवडा.';
  card.style.cssText='border:2px solid #16a34a;border-radius:12px;padding:10px 12px;margin:0 0 10px;line-height:1.7';
  [S.d,S.t,S.k].forEach(function(x){x.classList.add('um')});
  var nodes=[qb,inp,note,hint,card,S.d,S.t,S.k];
  if(!o.kp){sch=el('select','um '+(S.k.className||''));sch.style.display='none';nodes.push(sch)}
  var fr=document.createDocumentFragment();nodes.concat(o.extra||[]).forEach(function(x){fr.appendChild(x)});
  box.insertBefore(fr,o.after.nextSibling);
  var found=function(r,u){if(o.found)o.found(r,u)},cleared=function(){if(o.cleared)o.cleared()};
  var clr=function(){S.d.value='';S.fd();if(sch){sch.style.display='none';sch.innerHTML=''}};
  Q.set=function(q){Q.st=q;box.setAttribute('data-uq',q);[].forEach.call(bt,function(b,i){var on=i?q==='n':(q==='y'||q==='f'||q==='m');b.style.cssText='flex:1;margin:0;padding:12px;border-radius:12px;border:2px solid #1d4ed8;font:inherit;font-weight:700;'+(on?'background:#1d4ed8;color:#fff':'background:transparent;color:#1d4ed8')});if(o.state)o.state(q)};
  /* केंद्र निवडल्यावर त्या केंद्रातील शाळांची यादी */
  var list=function(){if(!sch)return;var g=UDG.g,d=g&&g[S.d.value],t=d&&d.t[S.t.value],k=t&&t.k[S.k.value];sch.style.display='none';sch.innerHTML='';
    if(!k||!k[2]||!d.c)return;var ki=S.k.value;
    fetch('data/clu/'+d.c+'.json').then(function(r){return r.ok?r.json():{}}).catch(function(){return{}}).then(function(m){
      if(S.k.value!==ki)return;var L=(m[k[2]]||[]).slice().sort(function(a,b){return a[1]<b[1]?-1:1});
      sch.innerHTML='<option value="">शाळा निवडा ('+L.length+')</option>'+L.map(function(x){return '<option value="'+x[0]+'">'+x[1].replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</option>'}).join('')+'<option value="X">— यादीत नाही (UDISE कोड टाका) —</option>';
      sch.style.display='';var u=inp.value.replace(/\D/g,'');if(u&&L.some(function(x){return x[0]===u}))sch.value=u})};
  if(sch)sch.onchange=function(){var v=sch.value;if(v==='X'){Q.answer('y');return}inp.value=v;cleared();hint.textContent='';if(!v)return;
    hint.style.color='#15803d';hint.textContent='✓ UDISE '+v;udgFind(v,function(r){if(inp.value===v)found(r,v)})};
  [S.d,S.t,S.k].forEach(function(x){x.addEventListener('change',function(){if(!o.kp&&Q.st==='n'){inp.value='';hint.textContent='';cleared()}setTimeout(list,0)})});
  var show=function(title,r){var e=function(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')},d=r.g[r.di],t=d.t[r.ti];
    card.innerHTML='<b style="font-size:16px">✓ '+e(title)+'</b><br>'+(o.kp?'':'केंद्र: '+e(t.k[r.ki][0])+'<br>')+'तालुका: '+e(t.n)+'<br>जिल्हा: '+e(d.n)+'<br><button type="button" style="width:auto;margin:8px 0 0;padding:8px 12px;border-radius:10px;border:1px solid #94a3b8;background:transparent;color:inherit;font:inherit;font-size:13px">✏️ माहिती चुकीची आहे? बदला</button>';
    card.querySelector('button').onclick=function(){Q.set('m');list()};Q.set('f')};
  Q.answer=function(a){inp.value='';hint.textContent='';clr();cleared();Q.set(a);if(a==='y')inp.focus();else S.init()};
  bt[0].onclick=function(){if(Q.st==='0'||Q.st==='n')Q.answer('y')};
  bt[1].onclick=function(){if(Q.st!=='n')Q.answer('n')};
  var back=function(){hint.textContent='';if(Q.st==='f'||Q.st==='m'){clr();cleared();Q.set('y')}};
  Q.input=function(){
    if(o.kp){var v=inp.value.toUpperCase().replace(/\s/g,''),m=v.match(/^(?:CLU)?(\d{7})$/);
      if(!m){back();return}var code='CLU'+m[1];
      udgGeo(function(g){if(!g||inp.value.toUpperCase().replace(/\s/g,'')!==v)return;var r=null;
        g.forEach(function(d,i){d.t.forEach(function(t,j){t.k.forEach(function(k,x){if(k[2]===code)r={g:g,di:i,ti:j,ki:x}})})});
        if(!r){hint.style.color='#b91c1c';hint.textContent='या कोडचे केंद्र सापडले नाही. कोड तपासा, किंवा खाली निवडा.';S.init();Q.set('m');return}
        S.init();udgApply(S,r);show(g[r.di].t[r.ti].k[r.ki][0]+' केंद्र',r);found(r,code)});return}
    var u=inp.value.replace(/\D/g,'');if(u.length!==11){back();return}
    udgBind(inp,hint,S,function(r){found(r,u);
      if(r.s&&r.g&&r.di>=0&&r.ti>=0&&r.ki>=0){show(r.s[0],r);var w=UDG_ST[r.s[11]];hint.style.color='#b45309';hint.textContent=w?'⚠ ही शाळा "'+w+'" नोंदलेली आहे; कोड बरोबर आहे का तपासा.':''}
      else{Q.set('m');list()}})};
  Q.reset=function(){inp.value='';hint.textContent='';clr();cleared();Q.set('0')};
  Q.set('0');
  return Q}
