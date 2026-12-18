// Abhyas Manch API (Cloudflare Worker + D1). Static files are served via ASSETS.
const BLKN={"270502":"अकोट","270501":"अकोला","270507":"तेल्हारा","270506":"पातूर","270504":"बार्शीटाकळी","270503":"बाळापूर","270505":"मूर्तिजापूर","270703":"अंजनगाव सुर्जी","270706":"चिखलदरा","270702":"अमरावती","270705":"चांदूर बाजार","270707":"चांदूर रेल्वे","270713":"तिवसा","270708":"दर्यापूर","270710":"धामणगाव रेल्वे","270709":"धारणी","270712":"नांदगाव खंडेश्वर","270704":"भातकुली","270711":"मोर्शी","270714":"वरूड","272601":"अकोले","272605":"अहिल्यानगर","272604":"कर्जत","272603":"कोपरगाव","272602":"जामखेड","272606":"नेवासा","272608":"पाथर्डी","272607":"पारनेर","272610":"राहता","272609":"राहुरी","272611":"शेवगाव","272613":"श्रीगोंदा","272614":"श्रीरामपूर","272612":"संगमनेर","273410":"आजरा","273405":"करवीर","273408":"कागल","273406":"गगनबावडा","273411":"गडहिंग्लज","273412":"चंदगड","273402":"पन्हाळा","273409":"भुदरगड","273407":"राधानगरी","273401":"शाहूवाडी","273404":"शिरोळ","273403":"हातकणंगले","271206":"अहेरी","271202":"आरमोरी","271207":"एटापल्ली","271203":"कुरखेडा","271210":"कोरची","271201":"गडचिरोली","271205":"चामोर्शी","271212":"देसाईगंज","271204":"धानोरा","271211":"भामरागड","271209":"मुलचेरा","271208":"सिरोंचा","271101":"अर्जुनी मोरगाव","271102":"आमगाव","271104":"गोंदिया","271105":"गोरेगाव","271108":"तिरोडा","271103":"देवरी","271107":"सडक अर्जुनी","271106":"सालेकसा","271307":"कोरपना","271306":"गोंडपिपरी","271301":"चंद्रपूर","271312":"चिमूर","271315":"जिवती","271310":"नागभीड","271314":"पोंभुर्णा","271304":"बल्लारपूर","271311":"ब्रह्मपुरी","271302":"भद्रावती","271308":"मूल","271303":"वरोरा","271313":"सावली","271903":"कन्नड","271904":"खुलताबाद","271902":"गंगापूर","271901":"छत्रपती संभाजीनगर","271905":"पैठण","271909":"फुलंब्री","271908":"वैजापूर","271906":"सिल्लोड","271907":"सोयगाव","270301":"अमळनेर","270308":"एरंडोल","270305":"चाळीसगाव","270306":"चोपडा","270309":"जळगाव","270310":"जामनेर","270307":"धरणगाव","270312":"पाचोरा","270313":"पारोळा","270304":"बोदवड","270302":"भडगाव","270303":"भुसावळ","270311":"मुक्ताईनगर","270315":"यावल","270314":"रावेर","271803":"अंबड","271804":"घनसावंगी","271808":"जाफराबाद","271801":"जालना","271805":"परतूर","271802":"बदनापूर","271807":"भोकरदन","271806":"मंठा","272115":"अंबरनाथ","272105":"कल्याण","272101":"भिवंडी","272109":"मुरबाड","272112":"शहापूर","272904":"उमरगा","272902":"कळंब","272907":"तुळजापूर","272905":"धाराशिव","272906":"परंडा","272901":"भूम","272903":"लोहारा","272908":"वाशी","270201":"धुळे","270203":"शिंदखेडा","270204":"शिरपूर","270202":"साक्री","270105":"अक्कलकुवा","270104":"तळोदा","270106":"धडगाव","270101":"नंदुरबार","270102":"नवापूर","270103":"शहादा","271502":"अर्धापूर","271516":"माहूर","271505":"कंधार","271515":"किनवट","271507":"देगलूर","271510":"धर्माबाद","271501":"नांदेड","271509":"नायगाव","271508":"बिलोली","271511":"भोकर","271506":"मुखेड","271503":"मुदखेड","271504":"लोहा","271513":"हदगाव","271514":"हिमायतनगर","270911":"उमरेड","270903":"कळमेश्वर","270902":"काटोल","270905":"कामठी","270912":"कुही","270901":"नरखेड","270909":"नागपूर (ग्रामीण)","270908":"पारशिवनी","270913":"भिवापूर","270907":"मौदा","270906":"रामटेक","270904":"सावनेर","270910":"हिंगणा","272005":"इगतपुरी","272006":"कळवण","272002":"चांदवड","272014":"त्र्यंबकेश्वर","272004":"दिंडोरी","272003":"देवळा","272008":"नांदगाव","272009":"नाशिक","272010":"निफाड","272011":"पेठ","272001":"बागलाण","272007":"मालेगाव","272015":"येवला","272012":"सिन्नर","272013":"सुरगाणा","271701":"गंगाखेड","271702":"जिंतूर","271705":"परभणी","271706":"पाथरी","271704":"पालम","271707":"पूर्णा","271703":"मानवत","271708":"सेलू","271709":"सोनपेठ","273604":"जव्हार","273613":"तलासरी","273611":"पालघर","273608":"मोखाडा","273617":"वसई","273619":"वाडा","273618":"विक्रमगड","272501":"आंबेगाव","272506":"इंदापूर","272508":"खेड","272507":"जुन्नर","272504":"दौंड","272511":"पुरंदर","272502":"बारामती","272503":"भोर","272509":"मावळ","272510":"मुळशी","272512":"शिरूर","272505":"हवेली","272701":"अंबाजोगाई","272702":"आष्टी","272706":"केज","272705":"गेवराई","272710":"शिरूर कासार","272708":"परळी","272709":"पाटोदा","272703":"बीड","272707":"माजलगाव","272711":"वडवणी","270403":"खामगाव","270402":"चिखली","270409":"जळगाव जामोद","270404":"देऊळगाव राजा","270410":"नांदुरा","270401":"बुलढाणा","270407":"मलकापूर","270408":"मेहकर","270405":"मोताळा","270406":"लोणार","270412":"शेगाव","270411":"संग्रामपूर","270413":"सिंदखेड राजा","271003":"तुमसर","271007":"पवनी","271001":"भंडारा","271002":"मोहाडी","271005":"लाखनी","271006":"लाखांदूर","271004":"साकोली","271401":"आर्णी","271413":"उमरखेड","271406":"कळंब","271405":"घाटंजी","271416":"झरी जामणी","271403":"दारव्हा","271404":"दिग्रस","271409":"नेर","271410":"पांढरकवडा","271411":"पुसद","271402":"बाभुळगाव","271407":"महागाव","271408":"मारेगाव","271415":"यवतमाळ","271412":"राळेगाव","271414":"वणी","273204":"खेड","273203":"गुहागर","273201":"चिपळूण","273202":"दापोली","273206":"मंडणगड","273208":"रत्नागिरी","273207":"राजापूर","273205":"लांजा","273209":"संगमेश्वर","272401":"अलिबाग","272415":"उरण","272402":"कर्जत","272403":"खालापूर","272414":"तळा","272408":"पनवेल","272409":"पेण","272410":"पोलादपूर","272405":"माणगाव","272404":"महाड","272406":"म्हसळा","272411":"रोहा","272413":"श्रीवर्धन","272412":"सुधागड","272809":"अहमदपूर","272807":"उदगीर","272803":"औसा","272810":"चाकूर","272808":"जळकोट","272806":"देवणी","272804":"निलंगा","272802":"रेणापूर","272801":"लातूर","272805":"शिरूर अनंतपाळ","270801":"आर्वी","270802":"आष्टी","270805":"कारंजा","270803":"देवळी","270808":"वर्धा","270806":"समुद्रपूर","270807":"सेलू","270804":"हिंगणघाट","270601":"कारंजा","270603":"मंगरूळपीर","270604":"मानोरा","270602":"मालेगाव","270605":"रिसोड","270606":"वाशिम","273501":"आटपाडी","273511":"कडेगाव","273503":"कवठेमहांकाळ","273504":"खानापूर","273502":"जत","273508":"तासगाव","273506":"पलूस","273505":"मिरज","273509":"वाळवा","273507":"शिराळा","273102":"कराड","273103":"कोरेगाव","273105":"खंडाळा","273104":"खटाव","273101":"जावळी","273108":"पाटण","273109":"फलटण","273106":"महाबळेश्वर","273107":"माण","273111":"वाई","273110":"सातारा","273303":"कणकवली","273304":"कुडाळ","273301":"देवगड","273302":"दोडामार्ग","273305":"मालवण","273308":"वेंगुर्ला","273307":"वैभववाडी","273306":"सावंतवाडी","273001":"अक्कलकोट","273003":"करमाळा","273008":"पंढरपूर","273002":"बार्शी","273006":"मंगळवेढा","273004":"माढा","273005":"मालशिरस","273007":"मोहोळ","273009":"सांगोला","273010":"सोलापूर उत्तर","273011":"सोलापूर दक्षिण","271605":"औंढा नागनाथ","271604":"कळमनुरी","271603":"वसमत","271602":"सेनगाव","271601":"हिंगोली","270701":"अचलपूर","271305":"राजुरा","271309":"सिंदेवाही","271512":"उमरी","272407":"मुरुड","272513":"वेल्हे","272704":"धारूर","273603":"डहाणू"},DSTN={"2705":"अकोला","2707":"अमरावती","2726":"अहिल्यानगर","2734":"कोल्हापूर","2712":"गडचिरोली","2711":"गोंदिया","2713":"चंद्रपूर","2719":"छत्रपती संभाजीनगर","2703":"जळगाव","2718":"जालना","2721":"ठाणे","2729":"धाराशिव","2702":"धुळे","2701":"नंदुरबार","2715":"नांदेड","2709":"नागपूर","2720":"नाशिक","2717":"परभणी","2736":"पालघर","2725":"पुणे","2727":"बीड","2704":"बुलढाणा","2710":"भंडारा","2714":"यवतमाळ","2732":"रत्नागिरी","2724":"रायगड","2728":"लातूर","2708":"वर्धा","2706":"वाशिम","2735":"सांगली","2731":"सातारा","2733":"सिंधुदुर्ग","2730":"सोलापूर","2716":"हिंगोली","2722":"मुंबई उपनगर","2723":"मुंबई शहर (Mumbai II)"};
const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json;charset=utf-8','cache-control':'no-store'}});
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const rnd=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
async function hashPin(pin,salt){
  const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveBits']);
  return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode(salt),iterations:60000},k,256));
}
const cl=(s,n)=>String(s==null?'':s).trim().slice(0,n);
const okMob=m=>/^[6-9]\d{9}$/.test(m);
const okPin=p=>/^\d{4,6}$/.test(p);
async function body(r){try{return await r.json()}catch(e){return {}}}
async function me(env,r){
  const t=(r.headers.get('authorization')||'').replace(/^Bearer /,'');
  if(!t)return null;
  return await env.DB.prepare('SELECT id,mobile,name,cls,med,district,taluka,kendra,school,school_udise FROM students WHERE token=?').bind(t).first();
}
// ---- Roster (PEN) students + teacher portal ----
const sha=async s=>hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));
async function adminKey(env,b){
  const a=await env.DB.prepare("SELECT * FROM settings WHERE k='admin'").first().catch(()=>null);
  if(!a)return J({e:'noadmin'},503);
  const [salt,hh,fails,last]=a.v.split('|');
  if(+fails>=10&&Date.now()-(+last)<900000)return J({e:'locked'},429);
  if(await hashPin(String(b.key||''),salt)!==hh){await env.DB.prepare("UPDATE settings SET v=? WHERE k='admin'").bind([salt,hh,(+fails)+1,Date.now()].join('|')).run();return J({e:'bad'},401);}
  if(+fails)await env.DB.prepare("UPDATE settings SET v=? WHERE k='admin'").bind([salt,hh,0,0].join('|')).run();
  return null;
}
const PAYP=new Set(['/api/admin/payimp','/api/admin/paymons','/api/admin/paypdf']);
async function payKey(env,b){
  const a=await env.DB.prepare("SELECT * FROM settings WHERE k='payadm'").first().catch(()=>null);
  if(!a)return J({e:'nopay'},503);
  const [salt,hh,fails,last]=a.v.split('|');
  if(+fails>=8&&Date.now()-(+last)<900000)return J({e:'locked'},429);
  if(await hashPin(String(b.pk||''),salt)!==hh){await env.DB.prepare("UPDATE settings SET v=? WHERE k='payadm'").bind([salt,hh,(+fails)+1,Date.now()].join('|')).run();return J({e:'bad'},401)}
  if(+fails)await env.DB.prepare("UPDATE settings SET v=? WHERE k='payadm'").bind([salt,hh,0,0].join('|')).run();
  return null;
}
async function pwOk(pw,salt,stored){return stored&&stored.startsWith('p:')?(await hashPin(pw,salt))===stored.slice(2):(await sha(salt+pw))===stored}
async function teacher(env,b,needOk){
  const t=cl(b.token,64);if(!t)return null;
  const x=await env.DB.prepare('SELECT * FROM teachers WHERE token=?').bind(t).first();
  if(!x||(needOk&&x.status!=='ok'))return null;
  if(!x.tt||Date.now()-x.tt>TTTL)return null;return x;
}
const TTTL=30*864e5;
let TCOK=false;async function tCols(env){if(TCOK)return;for(const c of ['lf INTEGER DEFAULT 0','tt INTEGER DEFAULT 0','district TEXT','taluka TEXT','kendra TEXT','kcode TEXT','lft TEXT','lfd TEXT','lfu TEXT','chg INTEGER DEFAULT 0','pan TEXT','tmpid INTEGER DEFAULT 0','nw INTEGER DEFAULT 0','nxu TEXT'])try{await env.DB.prepare('ALTER TABLE teachers ADD COLUMN '+c).run()}catch(e){}TCOK=true}
// नोंदणी फॉर्ममधील जिल्हा/तालुका/केंद्र (स्वतः निवडलेले) – शिक्षक व शाळा नोंदणीत साठवण्यासाठी
let SRCK=false;async function srCols(env){if(SRCK)return;for(const c of ['district TEXT','taluka TEXT','kendra TEXT','kcode TEXT'])try{await env.DB.prepare('ALTER TABLE sch_reg ADD COLUMN '+c).run()}catch(e){}SRCK=true}
function geoIn(b){const kc=cl(b.kcode,14).toUpperCase();return{d:cl(b.district,60),t:cl(b.taluka,60),k:cl(b.kendra,60),kc:/^CLU\d{5,10}$/.test(kc)?kc:''}}
async function tMed(env,t){
  const m={};let d='mr',tm='';
  try{const ti=await env.DB.prepare('SELECT data FROM tch_info WHERE shalarth=?').bind(t.shalarth).first();tm=JSON.parse(ti&&ti.data||'{}')['अध्यापनाचे माध्यम']||''}catch(e){}
  if(tm==='कन्नड')d='kn';
  else if(!tm){try{await schCols(env);const sc=await env.DB.prepare('SELECT med FROM schools WHERE udise=?').bind(t.udise).first();if(sc&&/kn|कन्नड|kannada/i.test(String(sc.med||'')))d='kn'}catch(e){}}
  try{const rs=(await env.DB.prepare('SELECT cls,med,COUNT(*) n FROM roster WHERE udise=? GROUP BY cls,med').bind(t.udise).all()).results||[],bst={};
    for(const x of rs){const c=String(x.cls);if(!bst[c]||x.n>bst[c].n)bst[c]={n:x.n,med:x.med}}
    for(const c in bst)m[c]=bst[c].med==='kn'?'kn':'mr'}catch(e){}
  return{d,m};
}
let SCOK=false;
async function schCols(env){if(SCOK)return;for(const c of ['med TEXT','cmin INTEGER','cmax INTEGER']){try{await env.DB.prepare('ALTER TABLE schools ADD COLUMN '+c).run()}catch(e){}}SCOK=true}
async function mailSend(env,to,sub,html){try{if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(to||'')))return 0;await slEnsure(env);
  const q=await env.DB.prepare("SELECT k,v FROM cfg WHERE k IN ('brevo_key','mail_from','mail_name')").all(),c={};q.results.forEach(x=>c[x.k]=x.v);
  const key=env.BREVO_API_KEY||c.brevo_key,fr=c.mail_from;if(!key||!fr)return 0;
  const x=await fetch('https://api.brevo.com/v3/smtp/email',{method:'POST',headers:{'content-type':'application/json','api-key':key,accept:'application/json'},body:JSON.stringify({sender:{name:c.mail_name||'अभ्यास मंच',email:fr},to:[{email:to}],subject:sub,htmlContent:html})});
  return x.ok?1:0}catch(e){return 0}}
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[m]);
async function gemKey(env){if(env.GEMINI_API_KEY)return env.GEMINI_API_KEY;await slEnsure(env);const q=await env.DB.prepare("SELECT v FROM cfg WHERE k='gemini_key'").first();return(q&&q.v)||''}
async function gemAsk(env,si,contents,gc){const GK=await gemKey(env);if(!GK)return{e:'nokey'};let last='';
  for(const mo of ['gemini-3.5-flash-lite','gemini-3.5-flash','gemini-3.1-flash-lite']){for(let a=0;a<2;a++){try{
    const x=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+mo+':generateContent',{method:'POST',headers:{'content-type':'application/json','x-goog-api-key':GK},body:JSON.stringify({systemInstruction:{parts:[{text:si}]},contents,...(gc?{generationConfig:gc}:{})})});
    if(x.ok){const j=await x.json(),tx=((((j.candidates||[])[0]||{}).content||{}).parts||[]).map(q=>q.text||'').join('').trim();if(tx)return{t:tx}}else{last=x.status+'';if(![429,500,502,503].includes(x.status))break}
  }catch(e){last='net'}}}
  return{e:'fail',c:last}}
async function lessonPdf(env,path){if(!env.BOOKS||!/^[a-z]{2}-lessons\/[^\0]+\.pdf$/i.test(path)||path.includes('..'))return null;const o=await env.BOOKS.get(path);if(!o||o.size>14e6)return null;const u=new Uint8Array(await o.arrayBuffer());let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)}
async function scn(env,t){try{const q=await env.DB.prepare('SELECT name FROM schools WHERE udise=?').bind(t.udise).first();return q?q.name:''}catch(e){return ''}}
const RQT={'मजकूर':'t','संख्या':'n','तारीख':'d','निवड':'s','होनाही':'y','मोठा':'l'};
function rqParse(txt){const out=[];for(const ln of String(txt||'').split('\n')){const a=ln.split('|').map(x=>x.trim());if(!a[0])continue;let r=0;if(a[a.length-1]==='*'){r=1;a.pop()}const ty=RQT[a[1]||'मजकूर']||'t';out.push({l:cl(a[0],120),t:ty,o:ty==='s'?String(a[2]||'').split(',').map(x=>x.trim()).filter(Boolean).slice(0,30):[],r});if(out.length>=30)break}return out}
function rqVal(fs,d){const o={};d=d&&typeof d==='object'?d:{};for(let i=0;i<fs.length;i++){const f=fs[i];let v=cl(d['f'+i],f.t==='l'?1000:300).trim();
  if(!v){if(f.r)return{e:'req',l:f.l};continue}
  if(f.t==='n'&&!/^-?\d+(\.\d+)?$/.test(v))return{e:'num',l:f.l};
  if(f.t==='d'&&!/^\d{4}-\d{2}-\d{2}$/.test(v))return{e:'date',l:f.l};
  if(f.t==='s'&&!f.o.includes(v))return{e:'opt',l:f.l};
  if(f.t==='y'&&v!=='हो'&&v!=='नाही')return{e:'opt',l:f.l};
  o['f'+i]=v}return{d:o}}
const istD=()=>new Date(Date.now()+19800000).toISOString().slice(0,10);
async function rqList(env,aud,wt,wid){const rs=((await env.DB.prepare("SELECT id,title,due,fields FROM req WHERE active=1 AND (aud=? OR aud='b') ORDER BY created DESC").bind(aud).all()).results||[]);const td=istD(),out=[];
  for(const q of rs){const m=await env.DB.prepare('SELECT data,ts FROM resp WHERE rid=? AND wt=? AND wid=?').bind(q.id,wt,wid).first();let f=[],d={};try{f=JSON.parse(q.fields)}catch(e){}try{d=m?JSON.parse(m.data):{}}catch(e){}out.push({id:q.id,title:q.title,due:q.due,closed:!!(q.due&&q.due<td),f,mine:m?{d,ts:m.ts}:null})}
  return out}
async function rqSub(env,aud,wt,wid,name,sch,b){const q=await env.DB.prepare("SELECT id,due,fields,aud FROM req WHERE id=? AND active=1").bind(cl(b.id,40)).first();if(!q||(q.aud!==aud&&q.aud!=='b'))return J({e:'nf'},404);if(q.due&&q.due<istD())return J({e:'closed'},400);
  let f=[];try{f=JSON.parse(q.fields)}catch(e){}const v=rqVal(f,b.data);if(v.e)return J({e:v.e,l:v.l},400);
  await env.DB.prepare('INSERT INTO resp(rid,wt,wid,name,sch,data,ts) VALUES(?,?,?,?,?,?,?) ON CONFLICT(rid,wt,wid) DO UPDATE SET name=excluded.name,sch=excluded.sch,data=excluded.data,ts=excluded.ts').bind(q.id,wt,wid,cl(name,100),cl(sch,120),JSON.stringify(v.d),new Date(Date.now()+19800000).toISOString().slice(0,16).replace('T',' ')).run();return J({ok:1})}
const XK=['caste','minority','bpl','aay','ews','cwsn','imp','blood','adate','medium','rte','aad4','aadst','apaar','apst','mbu','scode','rep','est','mobile2','mobm','email','guardian','pin','pedu','days','ht','wt','dist','prevres','sdms','fac','nat','oosc'];
let XOK=false;
async function ensS(env){if(XOK)return;try{await env.DB.prepare('ALTER TABLE sinfo ADD COLUMN extra TEXT').run()}catch(e){}try{await env.DB.prepare('CREATE TABLE IF NOT EXISTS uimp_pend(udise TEXT,cls INTEGER,dv TEXT,nn TEXT,name TEXT,j TEXT,upd INTEGER,PRIMARY KEY(udise,cls,dv,nn))').run()}catch(e){}XOK=true}
// ---- School login (UDISE + password) ----
const SCH_COMM=[['C001','शाळा व्यवस्थापन समिती (SMC)'],['C002','सखी सावित्री समिती'],['C003','महिला तक्रार निवारण / अंतर्गत तक्रार समिती'],['C004','विद्यार्थी सुरक्षा व भौतिक सुविधा विकसन समिती'],['C005','माजी विद्यार्थी संघ']];
const TNE=["अनुक्रमांक", "लिंग", "संबोधन", "नाव", "मधले नाव", "आडनाव", "Shalarth ID", "जन्मतारीख", "प्रथम नियुक्ती दिनांक", "जिल्ह्यात रुजू दिनांक", "सेवानिवृत्ती दिनांक", "PAN क्रमांक", "केंद्राचे नाव"];
const SCH_DIST=['uni','book','shoe','bag'];
const CEN={"CLU3603574": "ACHANKAN HALLI", "CLU3603586": "ASANGI TURK", "CLU3603584": "AWANDI", "CLU3603592": "BAJ", "CLU3603590": "BANALI", "CLU3603593": "BILUR", "CLU3603576": "BORGI", "CLU3603580": "DAFALAPUR", "CLU3603598": "DARIBADACHI", "CLU3603591": "GIRAGAON", "CLU3603597": "GUDDAPUR", "CLU3603594": "JADRABOBALAD", "CLU3603573": "JAT KANYA", "CLU3603596": "JIRGYAL", "CLU3603577": "KHOJANWADI", "CLU3603595": "KO. BOBALAD", "CLU3603575": "KUMBHARI", "CLU3603589": "MUCHANDI", "CLU3603587": "NIGADI KD", "CLU3603579": "SANKH", "CLU3603582": "SANMADI", "CLU3603578": "SHEGAON", "CLU3603581": "SINDUR", "CLU3603583": "TIKONDI", "CLU3603588": "UMADI", "CLU3603600": "UTAGI", "CLU3603599": "WALEKHINDI", "CLU3603585": "WALSANG"};
const CRCMH={"CLU3603573":"MHSN00013646","CLU3603574":"MHSN00013647","CLU3603587":"MHSN00013648","CLU3603582":"MHSN00013649","CLU3603590":"MHSN00013650","CLU3603578":"MHSN00013651","CLU3603599":"MHSN00013652","CLU3603584":"MHSN00013653","CLU3603592":"MHSN00013654","CLU3603575":"MHSN00013655","CLU3603580":"MHSN00013656","CLU3603596":"MHSN00013657","CLU3603593":"MHSN00013659","CLU3603598":"MHSN00013660","CLU3603595":"MHSN00013661","CLU3603597":"MHSN00013662","CLU3603586":"MHSN00013663","CLU3603585":"MHSN00013664","CLU3603581":"MHSN00013665","CLU3603577":"MHSN00013666","CLU3603589":"MHSN00013667","CLU3603579":"MHSN00013668","CLU3603583":"MHSN00013669","CLU3603591":"MHSN00013670","CLU3603600":"MHSN00013671","CLU3603594":"MHSN00013672","CLU3603588":"MHSN00013673","CLU3603576":"MHSN00013674"};
let SLOK=false;
async function slEnsure(env){if(SLOK)return;const SV='sv'+String(slEnsure).length;try{const q=await env.DB.prepare("SELECT v FROM cfg WHERE k='slv'").first();if(q&&q.v===SV){SLOK=true;return}}catch(e){}await env.DB.batch([env.DB.prepare("CREATE TABLE IF NOT EXISTS school_login(udise TEXT PRIMARY KEY, salt TEXT, pw TEXT, changed INTEGER DEFAULT 0, fails INTEGER DEFAULT 0, token TEXT)"),env.DB.prepare("CREATE TABLE IF NOT EXISTS sch_cmember(udise TEXT, cid TEXT, id INTEGER, name TEXT, desig TEXT, mtype TEXT, mobile TEXT, joined TEXT, active INTEGER, PRIMARY KEY(udise,cid,id))"),env.DB.prepare("CREATE TABLE IF NOT EXISTS sch_dist(udise TEXT, kind TEXT, pen TEXT, got INTEGER, date TEXT, upd TEXT, PRIMARY KEY(udise,kind,pen))"),env.DB.prepare("CREATE TABLE IF NOT EXISTS sch_books(udise TEXT, cls TEXT, names TEXT, PRIMARY KEY(udise,cls))"),env.DB.prepare("CREATE TABLE IF NOT EXISTS sch_form(udise TEXT PRIMARY KEY, data TEXT, upd TEXT, by TEXT, submitted TEXT)"),env.DB.prepare("CREATE TABLE IF NOT EXISTS sch_center(udise TEXT PRIMARY KEY, code TEXT)"),env.DB.prepare("CREATE TABLE IF NOT EXISTS sch_bank(udise TEXT, kind TEXT, holder TEXT, bank TEXT, branch TEXT, acct TEXT, ifsc TEXT, upd TEXT, by TEXT, PRIMARY KEY(udise,kind))"),env.DB.prepare("CREATE TABLE IF NOT EXISTS off_login(uname TEXT PRIMARY KEY, salt TEXT, pw TEXT, changed INTEGER DEFAULT 0, fails INTEGER DEFAULT 0, token TEXT)"),env.DB.prepare("CREATE TABLE IF NOT EXISTS tt(id INTEGER PRIMARY KEY AUTOINCREMENT, cls TEXT, period TEXT, d1 TEXT,d2 TEXT,d3 TEXT,d4 TEXT,d5 TEXT,d6 TEXT, t1 TEXT,t2 TEXT,t3 TEXT,t4 TEXT,t5 TEXT,t6 TEXT, rtype TEXT)"),env.DB.prepare("CREATE INDEX IF NOT EXISTS tt_c ON tt(cls)"),env.DB.prepare("CREATE TABLE IF NOT EXISTS tach(id INTEGER PRIMARY KEY AUTOINCREMENT, medium TEXT, cls TEXT, subject TEXT, lesson TEXT, points TEXT, exp TEXT, assess TEXT, material TEXT, locode TEXT, lodesc TEXT, activity TEXT, notes TEXT)"),env.DB.prepare("CREATE INDEX IF NOT EXISTS tach_k ON tach(medium,cls,subject,lesson)"),env.DB.prepare("CREATE TABLE IF NOT EXISTS tax_in(shalarth TEXT PRIMARY KEY, data TEXT, upd TEXT)"),env.DB.prepare("CREATE TABLE IF NOT EXISTS cfg(k TEXT PRIMARY KEY, v TEXT)"),env.DB.prepare("CREATE TABLE IF NOT EXISTS panch(d TEXT PRIMARY KEY, data TEXT)"),env.DB.prepare("CREATE TABLE IF NOT EXISTS tch_img(shalarth TEXT PRIMARY KEY, photo TEXT, sign TEXT, hami TEXT)"),env.DB.prepare("CREATE TABLE IF NOT EXISTS req(id TEXT PRIMARY KEY, title TEXT, aud TEXT, due TEXT, fields TEXT, active INTEGER DEFAULT 1, created TEXT)"),env.DB.prepare("CREATE TABLE IF NOT EXISTS resp(rid TEXT, wt TEXT, wid TEXT, name TEXT, sch TEXT, data TEXT, ts TEXT, PRIMARY KEY(rid,wt,wid))"),env.DB.prepare("CREATE TABLE IF NOT EXISTS dir(id INTEGER PRIMARY KEY AUTOINCREMENT, desig TEXT, name TEXT, area TEXT, mobile TEXT)"),env.DB.prepare("CREATE TABLE IF NOT EXISTS fb(id INTEGER PRIMARY KEY AUTOINCREMENT, shalarth TEXT, name TEXT, school TEXT, rating TEXT, typ TEXT, msg TEXT, ts TEXT)"),env.DB.prepare("CREATE TABLE IF NOT EXISTS syl(id INTEGER PRIMARY KEY AUTOINCREMENT, medium TEXT, month TEXT, week INTEGER, cls TEXT, subject TEXT, topic TEXT, tname TEXT, sank TEXT, akar TEXT)"),env.DB.prepare("CREATE INDEX IF NOT EXISTS syl_mc ON syl(medium,cls)"),env.DB.prepare("CREATE TABLE IF NOT EXISTS tch_rec(id INTEGER PRIMARY KEY AUTOINCREMENT, shalarth TEXT, kind TEXT, fd TEXT, td TEXT, udise TEXT, typ TEXT, rm TEXT, status TEXT, upd TEXT)"),env.DB.prepare("CREATE INDEX IF NOT EXISTS tch_rec_sh ON tch_rec(shalarth)"),env.DB.prepare("CREATE TABLE IF NOT EXISTS tch_edit(shalarth TEXT PRIMARY KEY, data TEXT, status TEXT, remark TEXT, upd TEXT, sub TEXT)"),env.DB.prepare("CREATE TABLE IF NOT EXISTS tch_info(shalarth TEXT PRIMARY KEY, data TEXT, upd TEXT)"),env.DB.prepare("CREATE TABLE IF NOT EXISTS pw_req(udise TEXT PRIMARY KEY, name TEXT, mobile TEXT, ts TEXT)")]);for(const c of ['sz1','sz2'])try{await env.DB.prepare('ALTER TABLE sch_dist ADD COLUMN '+c+' TEXT').run()}catch(e){}
  for(const c of ['lk INTEGER DEFAULT 0','tt INTEGER DEFAULT 0'])try{await env.DB.prepare('ALTER TABLE off_login ADD COLUMN '+c).run()}catch(e){}
  try{await env.DB.prepare("INSERT INTO cfg(k,v) VALUES('slv',?) ON CONFLICT(k) DO UPDATE SET v=excluded.v").bind(SV).run()}catch(e){}SLOK=true}
async function schoolAuth(env,b){
  const t=cl(b.token,64);if(!t)return null;await slEnsure(env);
  return await env.DB.prepare('SELECT * FROM school_login WHERE token=?').bind(t).first();
}

const PYL=['मूळ वेतन','महागाई भत्ता','घर भाडे भत्ता','वाहन भत्ता','दिव्यांग/वाहतूक भत्ता','इतर (फरक)','मानधन','NPS शासन वर्गणी 14%','फरकातून NPS शासन वर्गणी','एकूण वेतन','सण अग्रिम','वजा जाता रक्कम','भविष्य निर्वाह निधी','NPS शासन वर्गणी (कपात)','NPS कर्मचारी वर्गणी','गट विमा','व्यवसाय कर','मुद्रांक शुल्क','आयकर','फरकातून NPS','फरकातून NPS (कर्मचारी)','इतर कपात','जीवन विमा निगम','सा.जि.विकास/सह पत संस्था','प्राथ. शिक्षक बँक','एकूण वजाती','निव्वळ आदा करावयाची रक्कम'];
const PYM=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const monOrd=m=>{const a=String(m||'').split('_'),i=PYM.indexOf(a[0]);return i<0||!/^\d{4}$/.test(a[1]||'')?0:(+a[1])*100+i};
let PDOK=false;
// PDF वरून आलेले वेतन (PAN + २७ आकडे): KP आपल्या केंद्रासाठी / उप-admin कोणत्याही केंद्रासाठी. नावे मागच्या नोंदीवरून PAN ने; नवीन व्यक्तींची नावे b.nn मधून.
async function payPdf(env,b,kc){
  await pdEns(env);const mon=cl(b.mon,12);if(!monOrd(mon))return J({e:'month'},400);if(!CEN[kc])return J({e:'kendra'},400);
  const PR=/^[A-Z]{5}\d{4}[A-Z]$/,num=y=>{const n=Number(y);return isFinite(n)?Math.round(n*100)/100:0},seen=new Set(),rows=[];
  for(const x of (Array.isArray(b.rows)?b.rows:[]).slice(0,150)){const p=cl(x.p,10).toUpperCase();if(!PR.test(p)||!Array.isArray(x.v)||x.v.length!==27||seen.has(p))continue;const v=x.v.map(num);if(Math.abs(v[9]-v[25]-v[26])>1&&Math.abs(v[11]-v[25]-v[26])>1)return J({e:'sum',p:p.slice(-4)},400);seen.add(p);rows.push({p,v})}
  if(!rows.length)return J({e:'rows'},400);
  const hids=[];for(const r of rows)hids.push(await pdHid(env,'P'+r.p));
  const old={},cur={};
  for(let i=0;i<hids.length;i+=90){const c=hids.slice(i,i+90),rs=(await env.DB.prepare('SELECT hid,nm,ds,ord,mon,kc FROM payd WHERE hid IN ('+c.map(()=>'?').join(',')+') ORDER BY ord DESC').bind(...c).all()).results||[];for(const q of rs){if(!old[q.hid])old[q.hid]=q;if(q.mon===mon)cur[q.hid]=q}}
  const nn=(b.nn&&typeof b.nn==='object')?b.nn:{},need=[];let rep=0;const oth=[];
  rows.forEach((r,i)=>{const h=hids[i],o=old[h],g=nn[r.p],nm=cl(g&&g.nm,80)||(o?o.nm:''),ds=cl(g&&g.ds,40)||(o?o.ds:'');r.h=h;r.nm=nm;r.ds=ds;if(!nm)need.push(r.p);if(cur[h]){rep++;if(cur[h].kc&&cur[h].kc!==kc&&oth.length<20)oth.push(cur[h].nm)}});
  const nw=rows.filter(r=>!old[r.h]).length;
  if(!b.go||need.length)return J({ok:1,pre:1,n:rows.length,rep,oth,need,nw});
  const NOW=new Date(Date.now()+19800000).toISOString().slice(0,16).replace('T',' '),st=[];
  for(const r of rows){st.push(env.DB.prepare('DELETE FROM payd WHERE mon=? AND hid=?').bind(mon,r.h));if(cur[r.h])st.push(env.DB.prepare('DELETE FROM payd WHERE mon=? AND nm=? AND hid<>? AND hid<>?').bind(mon,cur[r.h].nm,r.h,r.h));st.push(env.DB.prepare('INSERT INTO payd(mon,ord,hid,ds,nm,v,up,kc) VALUES(?,?,?,?,?,?,?,?)').bind(mon,monOrd(mon),r.h,r.ds,r.nm,JSON.stringify(r.v),NOW,kc))}
  for(let i=0;i<st.length;i+=40)await env.DB.batch(st.slice(i,i+40));
  return J({ok:1,done:1,n:rows.length,rep,oth,nw,kc:CEN[kc]})}
async function pdEns(env){if(PDOK)return;await env.DB.prepare("CREATE TABLE IF NOT EXISTS payd(mon TEXT,ord INTEGER,hid TEXT,ds TEXT,nm TEXT,v TEXT,PRIMARY KEY(mon,hid,nm))").run();try{await env.DB.prepare("ALTER TABLE payd ADD COLUMN up TEXT").run()}catch(e){}try{await env.DB.prepare("ALTER TABLE payd ADD COLUMN kc TEXT").run()}catch(e){}PDOK=true}
async function pdSalt(env){let q=await env.DB.prepare("SELECT v FROM cfg WHERE k='pay_salt'").first();if(q)return q.v;await env.DB.prepare("INSERT OR IGNORE INTO cfg(k,v) VALUES('pay_salt',?)").bind(rnd(16)).run();q=await env.DB.prepare("SELECT v FROM cfg WHERE k='pay_salt'").first();return q.v}
async function pdHid(env,id){return (await sha((await pdSalt(env))+'|'+id)).slice(0,32)}
const nmTok=s=>String(s||'').replace(/[.,()\-_/]/g,' ').split(/\s+/).map(x=>x.trim().toLowerCase()).filter(x=>x.length>1);
function pdPick(rows,nm){if(!rows.length)return null;if(rows.length===1)return rows[0];const t=new Set(nmTok(nm));let best=null,bs=0;for(const r of rows){const sc=nmTok(r.nm).filter(x=>t.has(x)).length;if(sc>bs){bs=sc;best=r}}return best}
// मासिक वेतन: D1 मधून (PAN/केंद्र-हॅश) – फक्त स्वतःची नोंद
async function pdMons(env,hid){const H=[].concat(hid).filter(Boolean);if(!H.length)return [];return (await env.DB.prepare('SELECT DISTINCT mon,ord FROM payd WHERE hid IN ('+H.map(()=>'?').join(',')+') ORDER BY ord DESC').bind(...H).all()).results||[]}
async function pdSlip(env,hid,mon,nm){for(const h of [].concat(hid).filter(Boolean)){const rows=(await env.DB.prepare('SELECT ds,nm,v FROM payd WHERE hid=? AND mon=?').bind(h,mon).all()).results||[];const r=pdPick(rows,nm);if(!r)continue;let v=[];try{v=JSON.parse(r.v)}catch(e){}if(v&&!Array.isArray(v)&&Array.isArray(v.h))return {ds:r.ds||'',nm:r.nm||'',nw:1,p:v.h.map((l,i)=>[l,String(v.v[i]==null?0:v.v[i])])};if(v&&!Array.isArray(v)&&Array.isArray(v.v)){const a=v.v;return {ds:r.ds||'',nm:r.nm||'',nw:0,lb:v.lb||null,p:PYL.map((l,i)=>[l,String(a[i]==null?0:a[i])])}}return {ds:r.ds||'',nm:r.nm||'',nw:0,p:PYL.map((l,i)=>[l,String(v[i]==null?0:v[i])])}}return null}
let CWOK=0;async function cwEns(env){if(CWOK)return;await env.DB.prepare("CREATE TABLE IF NOT EXISTS cwsn(pen TEXT PRIMARY KEY,udise TEXT,sch TEXT,blk TEXT,clu TEXT,name TEXT,g TEXT,cls TEXT,sec TEXT,imp TEXT)").run();try{await env.DB.prepare("CREATE INDEX IF NOT EXISTS cwsn_u ON cwsn(udise)").run()}catch(e){}CWOK=1}
let MDMOK=false;
/* st: '' = जतन (उघडता येते), 'F' = पुढे पाठवले (बदल बंद), 'R' = केंद्रप्रमुखाने नाकारले */
async function mdmEns(env){if(MDMOK)return;await env.DB.batch([env.DB.prepare("CREATE TABLE IF NOT EXISTS mdm(mon TEXT, udise TEXT, d TEXT, up TEXT, PRIMARY KEY(mon,udise))"),env.DB.prepare("CREATE TABLE IF NOT EXISTS mdm_log(mon TEXT, udise TEXT, act TEXT, by TEXT, reason TEXT, d TEXT, at TEXT)")]);
  for(const c of ["st TEXT DEFAULT ''",'sat TEXT','rr TEXT'])try{await env.DB.prepare('ALTER TABLE mdm ADD COLUMN '+c).run()}catch(e){}
  MDMOK=true}
async function mdmFwd(env,mon,u,by,up){
  if(mon>=istDay().slice(0,7))return{e:'early'};
  const x=await env.DB.prepare('SELECT d,up,st FROM mdm WHERE mon=? AND udise=?').bind(mon,u).first();
  if(!x)return{e:'nf'};if(x.st==='F')return{e:'locked'};if(up&&x.up!==up)return{e:'changed'};
  let d=[];try{d=JSON.parse(x.d)}catch(e){}
  if(d[2]>d[1]||d[9]>d[8])return{e:'days'};
  const now=new Date().toISOString();
  await env.DB.batch([env.DB.prepare("UPDATE mdm SET st='F',sat=?,rr='' WHERE mon=? AND udise=?").bind(now,mon,u),
    env.DB.prepare('INSERT INTO mdm_log(mon,udise,act,by,reason,d,at) VALUES(?,?,?,?,?,?,?)').bind(mon,u,'F',by,'',x.d,now)]);
  return{ok:1,sat:now}}
function mdmUp(env,mon,u,a,now){const d=[];for(let i=0;i<18;i++){let v=parseFloat(a[i]);const sg=i===4||i===11;if(!isFinite(v)||(v<0&&!sg))v=0;if([1,2,8,9].includes(i)&&v>31)v=31;v=Math.round(Math.max(Math.min(v,1e6),sg?-1e6:0)*100)/100;d.push(v)}return env.DB.prepare('INSERT INTO mdm(mon,udise,d,up) VALUES(?,?,?,?) ON CONFLICT(mon,udise) DO UPDATE SET d=excluded.d,up=excluded.up WHERE COALESCE(mdm.st,\'\')<>\'F\'').bind(mon,u,JSON.stringify(d),now)}
async function mdmPrev(env,mon,ok){const [y,m]=mon.split('-').map(Number),pm=m===1?(y-1)+'-12':y+'-'+String(m-1).padStart(2,'0'),P={};
  for(const x of (await env.DB.prepare('SELECT udise,d FROM mdm WHERE mon=?').bind(pm).all()).results){if(ok&&!ok.has(x.udise))continue;try{const d=JSON.parse(x.d);P[x.udise]={p1:d[0],p2:d[7],ck:d[14],c1:Math.round((d[4]+d[5]-d[6])*100)/100,c2:Math.round((d[11]+d[12]-d[13])*100)/100}}catch(e){}}return P}
async function mdmAuto(env,mon,ok){const [y,m]=mon.split('-').map(Number),sy=m>=6?y:y-1,yr=sy+'-'+String((sy+1)%100).padStart(2,'0'),ix=(m-6+12)%12,A={};
  try{for(const x of (await env.DB.prepare("SELECT udise,v FROM cce_doc WHERE yr=? AND cls=0 AND kind='days' AND k=''").bind(yr).all()).results){if(!ok.has(x.udise))continue;try{const a=JSON.parse(x.v),w=parseFloat(a&&a[ix]);if(w>0)(A[x.udise]=A[x.udise]||{n:0,c1:0,c2:0,b1:0,b2:0}).wd=w}catch(e){}}}catch(e){}
  try{for(const x of (await env.DB.prepare("SELECT udise,p15,p68,cooked FROM pm_daily WHERE date LIKE ?").bind(mon+'-%').all()).results){if(!ok.has(x.udise)||x.cooked==='नाही')continue;const o=A[x.udise]=A[x.udise]||{n:0,c1:0,c2:0,b1:0,b2:0};o.n++;if(x.p15>0){o.c1++;o.b1+=x.p15}if(x.p68>0){o.c2++;o.b2+=x.p68}}}catch(e){}
  try{for(const x of (await env.DB.prepare("SELECT udise,items FROM pm_rcpt WHERE date LIKE ?").bind(mon+'-%').all()).results){if(!ok.has(x.udise))continue;let it=[];try{it=JSON.parse(x.items)}catch(e){}for(const i of it){if(String(i.name||'').trim()!=='तांदूळ')continue;const o=A[x.udise]=A[x.udise]||{n:0,c1:0,c2:0,b1:0,b2:0};o.rn=1;if(i.q15==null){o.ru=(o.ru||0)+(Number(i.qty)||0)}else{o.r1=(o.r1||0)+(Number(i.q15)||0);o.r2=(o.r2||0)+(Number(i.q68)||0)}}}}catch(e){}
  return A}
/* संच मान्यता: sanch_m (UDISE + मंजूर पदे), वर्ष cfg 'smyr'. नवीन वर्षाची फाइल अपलोड केल्यावर पूर्ण बदलते. */
/* बूट व पायमोजे अनुदान: data/bootsox_2026-27.json (PDF मधून), शाळेची आदेश माहिती cfg 'bso:'+udise */
let BSD=null;async function bsLoad(env,r){if(BSD)return BSD;const rs=await env.ASSETS.fetch(new Request(new URL('/data/bootsox_2026-27.json',r.url)));BSD=rs.ok?await rs.json():{yr:'',rate:[150,20],rows:{}};return BSD}
/* इंधन व भाजीपाला अनुदान: data/indhan_2026-27.json (SNA यादी, खाते क्रमांकाने शाळेशी जुळवणी) */
let FUD=null;async function fuLoad(env,r){if(FUD)return FUD;const rs=await env.ASSETS.fetch(new Request(new URL('/data/indhan_2026-27.json',r.url)));const d=rs.ok?await rs.json():{months:[]},ms=(d.months||[]).map(m=>{const ix={};m.rows.forEach((x,i)=>{ix[String(x[1]).replace(/\D/g,'')]=i});return {m:m.m,p:m.p,rows:m.rows,ix}});FUD={ms};return FUD}
async function fuMap(env,r,w,a){const D=await fuLoad(env,r),M={},q=async t=>((await env.DB.prepare('SELECT udise,acct FROM '+t+' WHERE udise '+w).bind(...a).all().catch(()=>({results:[]}))).results||[]);
  for(const t of ['school_sna','school_bank','sch_bank'])(await q(t)).forEach(x=>{const k=String(x.acct||'').replace(/\D/g,'');if(!k)return;D.ms.forEach((mo,mi)=>{if(k in mo.ix){const o=M[x.udise]=M[x.udise]||{};if(!(mi in o))o[mi]=mo.ix[k]}})});return {D,M}}
const fuRow=(D,M,u)=>D.ms.map((mo,mi)=>{const o=M[u],y=o&&o[mi]!==undefined?mo.rows[o[mi]]:null;return y?{m:mo.m,p:mo.p,tot:y[3],a:y[4],b:y[5],c:y[6],ac:String(y[1]).slice(-4)}:null}).filter(Boolean);
async function uvGet(env,c){const q=await env.DB.prepare('SELECT v FROM cfg WHERE k=?').bind('uvend:'+c).first().catch(()=>null);let V={};try{V=JSON.parse(q&&q.v||'{}')}catch(e){}
  if(!Array.isArray(V.vs)){const vs=[1,2].map(i=>({n:V['n'+i]||'',b:V['b'+i]||'',a:V['a'+i]||'',i:V['i'+i]||''})).filter(v=>v.n||v.a);V={vs,as:vs.length?{uni2:[0,1],unc:[0,1]}:{}}}
  V.as=V.as&&typeof V.as==='object'?V.as:{};return V}
let SNAFIX=0;async function snaFix(env){if(SNAFIX)return;try{await env.DB.prepare("CREATE TABLE IF NOT EXISTS school_sna(udise TEXT PRIMARY KEY, mhsn TEXT, bank TEXT, acct TEXT, ifsc TEXT, branch TEXT, hm TEXT, hm_mob TEXT, upd TEXT)").run();await env.DB.prepare("INSERT INTO school_sna(udise,mhsn,upd) VALUES('27350206416','MHSN00013643',?) ON CONFLICT(udise) DO UPDATE SET mhsn=excluded.mhsn WHERE COALESCE(school_sna.mhsn,'')=''").bind(new Date().toISOString()).run();await env.DB.prepare("INSERT INTO school_sna(udise,mhsn,upd) VALUES('27350208109','MHSN00013644',?) ON CONFLICT(udise) DO UPDATE SET mhsn=excluded.mhsn WHERE COALESCE(school_sna.mhsn,'') IN ('','MHSN00001951')").bind(new Date().toISOString()).run();SNAFIX=1}catch(e){}}
let NTE=0;async function ntEns(env){if(NTE)return;await env.DB.batch([env.DB.prepare("CREATE TABLE IF NOT EXISTS nt_notice(id INTEGER PRIMARY KEY AUTOINCREMENT, snd TEXT, ti TEXT, bd TEXT, to_kp INTEGER, to_sc INTEGER, cens TEXT, ts INTEGER)"),env.DB.prepare("CREATE TABLE IF NOT EXISTS nt_read(nid INTEGER, who TEXT, ts INTEGER, PRIMARY KEY(nid,who))")]);NTE=1}
const ntLab=u=>u==='BEO'?'गटशिक्षणाधिकारी (BEO)':'केंद्रप्रमुख – '+(CEN[u]||u);
const ntRows=(rs,rd,me)=>rs.map(x=>({id:x.id,l:ntLab(x.snd),ti:x.ti,bd:x.bd,ts:x.ts,m:x.snd===me?1:0,r:rd.has(x.id)?1:0,k:x.to_kp,s:x.to_sc}));
let FME=0;async function fmEns(env){if(FME)return;await env.DB.batch([env.DB.prepare("CREATE TABLE IF NOT EXISTS fm_form(id INTEGER PRIMARY KEY AUTOINCREMENT, snd TEXT, ti TEXT, ds TEXT, qs TEXT, to_t INTEGER, to_s INTEGER, cens TEXT, dl INTEGER, ts INTEGER)"),env.DB.prepare("CREATE TABLE IF NOT EXISTS fm_resp(fid INTEGER, who TEXT, ans TEXT, ts INTEGER, PRIMARY KEY(fid,who))")]);FME=1}
const FMT=['text','long','num','date','yn','sel'];
function fmQs(a){return (Array.isArray(a)?a:[]).slice(0,25).map(q=>{const t=FMT.includes(q&&q.t)?q.t:'text';return {l:cl(q&&q.l,200),t,r:q&&q.r?1:0,o:t==='sel'?(Array.isArray(q.o)?q.o:[]).map(x=>cl(x,60)).filter(Boolean).slice(0,12):[]}}).filter(q=>q.l)}
function fmAns(qs,a){a=a&&typeof a==='object'?a:{};const o={};for(let i=0;i<qs.length;i++){const q=qs[i];let v=cl(a['q'+i],q.t==='long'?1500:300);if(q.t==='num')v=v.replace(/[^\d.]/g,'');if(q.t==='yn'&&!['होय','नाही'].includes(v))v='';if(q.t==='sel'&&!q.o.includes(v))v='';if(q.t==='date'&&!/^\d{4}-\d{2}-\d{2}$/.test(v))v='';if(q.r&&!v)return {e:'req',i};o['q'+i]=v}return {o}}
const fmView=(x,r)=>({id:x.id,ti:x.ti,ds:x.ds,qs:JSON.parse(x.qs||'[]'),dl:x.dl,ts:x.ts,l:ntLab(x.snd),a:r?JSON.parse(r.ans||'{}'):null,at:r?r.ts:0});
async function fmRespond(env,p,b,who,code,pre){
  await fmEns(env);const lk='%,'+(code||'-')+',%',col=pre==='T'?'to_t':'to_s';
  if(p.endsWith('fmlist')){const rs=(await env.DB.prepare("SELECT * FROM fm_form WHERE "+col+"=1 AND (cens='' OR cens LIKE ?) ORDER BY id DESC LIMIT 40").bind(lk).all()).results||[];const rp={};((await env.DB.prepare('SELECT * FROM fm_resp WHERE who=?').bind(who).all()).results||[]).forEach(x=>rp[x.fid]=x);const now=Date.now(),rows=rs.map(x=>fmView(x,rp[x.id]));return J({ok:1,un:rows.filter(x=>!x.a&&(!x.dl||x.dl>now)).length,rows:b.c?[]:rows})}
  const id=parseInt(b.id)||0,x=await env.DB.prepare("SELECT * FROM fm_form WHERE id=? AND "+col+"=1 AND (cens='' OR cens LIKE ?)").bind(id,lk).first();if(!x)return J({e:'na'},403);
  if(x.dl&&Date.now()>x.dl)return J({e:'late'},400);
  const v=fmAns(JSON.parse(x.qs||'[]'),b.ans);if(v.e)return J({e:'req',i:v.i},400);
  await env.DB.prepare('INSERT OR REPLACE INTO fm_resp(fid,who,ans,ts) VALUES(?,?,?,?)').bind(id,who,JSON.stringify(v.o),Date.now()).run();return J({ok:1})}
let PQE=0;async function pqEns(env){if(PQE)return;await env.DB.prepare("CREATE TABLE IF NOT EXISTS pwq(role TEXT, who TEXT, name TEXT, mobile TEXT, udise TEXT, code TEXT, ts INTEGER, PRIMARY KEY(role,who))").run();PQE=1}
async function pqPut(env,role,who,name,mobile,udise,code){await pqEns(env);await env.DB.prepare('INSERT INTO pwq(role,who,name,mobile,udise,code,ts) VALUES(?,?,?,?,?,?,?) ON CONFLICT(role,who) DO UPDATE SET name=excluded.name,mobile=excluded.mobile,udise=excluded.udise,code=excluded.code,ts=excluded.ts').bind(role,who,name,mobile,udise,code,Date.now()).run()}
const pqRow=(x,nm)=>[x.role,x.who,x.name,x.mobile,x.udise||'',nm[x.udise]||'',x.code||'',x.ts];
const KPI={};async function kpImg(env,r,c){if(c in KPI)return KPI[c];let v='';try{const rs=await env.ASSETS.fetch(new Request(new URL('/data/kp/'+c+'.jpg',r.url)));if(rs.ok){const u=new Uint8Array(await rs.arrayBuffer());let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));v='data:image/jpeg;base64,'+btoa(s)}}catch(e){}return KPI[c]=v}
const BSTY=['boot','uni2','unc','usg','pad','tr','cw','sg'],bsKey=(ty,u)=>ty==='boot'?'bso:'+u:'smo:'+ty+':'+u;
async function snaCp(env){try{const q=await env.DB.prepare("SELECT v FROM cfg WHERE k='snacp'").first();return JSON.parse(q&&q.v||'{}')}catch(e){return {}}}
async function bsOne(env,r,u,ty){ty=BSTY.includes(ty)?ty:'boot';const d=await bsLoad(env,r),x=d.rows[u]||null,f=await env.DB.prepare('SELECT v FROM cfg WHERE k=?').bind(bsKey(ty,u)).first(),s=await env.DB.prepare('SELECT name,cmax FROM schools WHERE udise=?').bind(u).first().catch(()=>null);let F={};try{F=JSON.parse(f&&f.v||'{}')}catch(e){}
  {const sc=await env.DB.prepare('SELECT code FROM sch_center WHERE udise=?').bind(u).first().catch(()=>null),V=sc?await uvGet(env,sc.code):null,A=V&&V.as[ty]||[];
    A.forEach((ix,k)=>{const v=ix>=0&&V.vs[ix];if(v)for(const q of ['n','b','a','i'])if(v[q]&&!F['v'+(k+1)+q])F['v'+(k+1)+q]=v[q]})}
  return {ok:1,ty,yr:d.yr,rate:d.rate,rate2:d.rate2,u,sn:s?s.name:'',d:x?{mh:x[0],n:x[1],cl:x[2],n2:x[3]||0,sg:x[5]||0,tr:x[6]||0,p6:x[7]||0,p9:x[8]||0,ce:x[9]||0,ct:x[10]||0,cs:x[11]||0,cr:x[12]||0,uc:x[13]||0,cx:(s&&s.cmax)||0}:null,f:F,cpm:await snaCp(env)}}
/* शिष्यवृत्ती / विद्यार्थी KYC: stu_kyc. आधार AES-GCM ने कूटबद्ध (secret AADHAAR_KEY), फोटो+सही R2 'schol/udise/pen.jpg' (≤100KB) */
let KYK=false;async function kyEns(env){if(KYK)return;await env.DB.prepare('CREATE TABLE IF NOT EXISTS stu_kyc(pen TEXT PRIMARY KEY,udise TEXT,aenc TEXT,a4 TEXT,aenr TEXT,mob TEXT,email TEXT,inc TEXT,dom TEXT,land TEXT,dis TEXT,wri TEXT,cat TEXT,med TEXT,dob TEXT,photo TEXT,upd TEXT)').run();KYK=true}
async function aKey(env){if(!env.AADHAAR_KEY)return null;const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('am-aadhaar:'+env.AADHAAR_KEY));return crypto.subtle.importKey('raw',h,'AES-GCM',false,['encrypt','decrypt'])}
async function aEnc(env,s){const k=await aKey(env);if(!k)return null;const iv=crypto.getRandomValues(new Uint8Array(12)),ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(s))),o=new Uint8Array(12+ct.length);o.set(iv);o.set(ct,12);let b='';o.forEach(x=>b+=String.fromCharCode(x));return btoa(b)}
async function aDec(env,s,k){try{k=k||await aKey(env);if(!k||!s)return '';const r=atob(s),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},k,u.slice(12)))}catch(e){return ''}}
const KYF=['aenr','mob','email','inc','dom','land','dis','wri','cat','med','dob'];
async function kyImg(env,key){if(!key||!env.BOOKS)return '';const o=await env.BOOKS.get(key);if(!o)return '';const u=new Uint8Array(await o.arrayBuffer());let b='';for(let i=0;i<u.length;i+=8192)b+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return 'data:image/jpeg;base64,'+btoa(b)}
async function kySave(env,t,b){
    await kyEns(env);const pen=cl(b.pen,20),ro=await env.DB.prepare('SELECT pen FROM roster WHERE pen=? AND udise=?').bind(pen,t.udise).first();if(!ro)return J({e:'nf'},404);
    const cur=await env.DB.prepare('SELECT * FROM stu_kyc WHERE pen=?').bind(pen).first()||{},v={};KYF.forEach(f=>{v[f]=cl(b.f&&b.f[f],f==='email'?80:40);if(b.keep&&!v[f])v[f]=cur[f]||''});
    let aenc=cur.aenc||null,a4=cur.a4||'';const ad=String(b.aad||'').replace(/\D/g,'');
    if(b.aad==='-'){aenc=null;a4=''}else if(ad){if(ad.length!==12)return J({e:'aad'},400);if(!env.AADHAAR_KEY)return J({e:'nokey'},400);aenc=await aEnc(env,ad);a4=ad.slice(-4)}
    let photo=cur.photo||null;if(b.img){const m=/^data:image\/jpeg;base64,([A-Za-z0-9+\/=]+)$/.exec(String(b.img));if(!m||m[1].length>140000||!env.BOOKS)return J({e:'img'},400);const raw=atob(m[1]),u8=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)u8[i]=raw.charCodeAt(i);photo='schol/'+t.udise+'/'+pen+'.jpg';await env.BOOKS.put(photo,u8,{httpMetadata:{contentType:'image/jpeg'}})}
    await env.DB.prepare('INSERT INTO stu_kyc(pen,udise,aenc,a4,'+KYF.join(',')+',photo,upd) VALUES(?,?,?,?,'+KYF.map(()=>'?').join(',')+',?,?) ON CONFLICT(pen) DO UPDATE SET udise=excluded.udise,aenc=excluded.aenc,a4=excluded.a4,'+KYF.map(f=>f+'=excluded.'+f).join(',')+',photo=excluded.photo,upd=excluded.upd').bind(pen,t.udise,aenc,a4,...KYF.map(f=>v[f]),photo,istDay()).run();
    return J({ok:1,a4,ph:photo?1:0})}
let SMK=false;
async function smEns(env,r){if(SMK)return;await env.DB.prepare('CREATE TABLE IF NOT EXISTS sanch_m(udise TEXT PRIMARY KEY,hm INTEGER,p15 INTEGER,p68 INTEGER,tot INTEGER,pe INTEGER)').run();
  const y=await env.DB.prepare("SELECT v FROM cfg WHERE k='smyr'").first(),sr=await env.DB.prepare("SELECT v FROM cfg WHERE k='smsrc'").first(),SRC='2025-26v2'; // v2: संपूर्ण सांगली जिल्हा (BEO अपलोड झाल्यावर smsrc='upload', मग पुन्हा भरणे नाही)
  if(r&&(!y||(y.v==='2025-26'&&(!sr||sr.v!==SRC)&&!(sr&&sr.v==='upload')))){const rs=await env.ASSETS.fetch(new Request(new URL('/data/sm_2025-26.json',r.url)));if(rs.ok){const d=await rs.json();await smPut(env,d.yr,d.rows.map(x=>[x[0],x[1],x[2],x[3],x[5]]));await cfgUp(env,'smsrc',SRC).run()}}
  SMK=true}
async function smPut(env,yr,rows){const st=[env.DB.prepare('DELETE FROM sanch_m')],seen=new Set();
  for(const x of rows){const u=String(x[0]||'').replace(/\D/g,'');if(u.length!==11||seen.has(u))continue;seen.add(u);const n=v=>Math.max(0,Math.min(99,parseInt(v)||0)),h=n(x[1]),a=n(x[2]),c=n(x[3]);
    st.push(env.DB.prepare('INSERT INTO sanch_m(udise,hm,p15,p68,tot,pe) VALUES(?,?,?,?,?,?)').bind(u,h,a,c,h+a+c,n(x[4])))}
  for(let i=0;i<st.length;i+=90)await env.DB.batch(st.slice(i,i+90));
  await cfgUp(env,'smyr',String(yr||'').slice(0,9)).run();return seen.size}
function smK(ty,cl){ty=String(ty||'');if(/मुख्याध्यापक/.test(ty))return ['hm','प्रकार'];if(/पदवीधर|विषय/.test(ty))return ['p68','प्रकार'];if(/प्राथमिक|शिक्षण सेवक/.test(ty))return ['p15','प्रकार'];if(!cl||!cl.length)return ['p15','अंदाज'];return [cl.every(x=>x>=6)?'p68':'p15','वर्ग']}
async function smWork(env,u){await tcEns(env);
  const ts=(await env.DB.prepare("SELECT t.id,t.shalarth sh,t.name n,json_extract(i.data,'$.\"शिक्षक प्रकार\"') ty FROM teachers t LEFT JOIN tch_info i ON i.shalarth=t.shalarth WHERE t.udise=? AND t.status='ok' ORDER BY t.name").bind(u).all()).results||[],
    cs=(await env.DB.prepare('SELECT tid,cls FROM tclasses WHERE udise=?').bind(u).all()).results||[];
  const w={hm:0,p15:0,p68:0},L=ts.map(t=>{const ty=String(t.ty||''),x=smK(ty,cs.filter(c=>c.tid===t.id).map(c=>c.cls));w[x[0]]++;return {n:t.n,ty,k:x[0],src:x[1]}});
  return {w,L}}
let RBK=false;async function rbEns(env){if(RBK)return;await env.DB.prepare('CREATE TABLE IF NOT EXISTS sch_rbook(udise TEXT PRIMARY KEY,data TEXT,upd TEXT)').run();RBK=true}
async function lvaEns(env){await env.DB.batch([env.DB.prepare("CREATE TABLE IF NOT EXISTS tch_leave(id INTEGER PRIMARY KEY AUTOINCREMENT, shalarth TEXT, only INTEGER DEFAULT 0, typ TEXT, fd TEXT, td TEXT, days REAL, reason TEXT, data TEXT, upd TEXT)"),env.DB.prepare('CREATE INDEX IF NOT EXISTS tch_leave_s ON tch_leave(shalarth)')])}
/* रजा मंजुरी प्रवाह: tch_leave.st = D(मसुदा) F(HM कडे) R(परत) A(मंजूर) X(रद्द). मंजूर रजा sch_lv मध्ये; रद्द झालेली sch_lv_cx मध्ये हलवली जाते */
let LVOK=false;
async function lvFlow(env){if(LVOK)return;await lvaEns(env);
  for(const q of ['tch_leave ADD COLUMN udise TEXT','tch_leave ADD COLUMN tname TEXT',"tch_leave ADD COLUMN st TEXT DEFAULT 'D'",'tch_leave ADD COLUMN hrm TEXT','tch_leave ADD COLUMN hup TEXT','sch_lv ADD COLUMN app INTEGER'])try{await env.DB.prepare('ALTER TABLE '+q).run()}catch(e){}
  await env.DB.batch([env.DB.prepare("CREATE TABLE IF NOT EXISTS sch_lv_cx(id INTEGER PRIMARY KEY, udise TEXT, shalarth TEXT, tname TEXT, typ TEXT, fd TEXT, td TEXT, days REAL, rm TEXT, img TEXT, app INTEGER, why TEXT, upd TEXT)"),env.DB.prepare('CREATE INDEX IF NOT EXISTS tch_leave_u ON tch_leave(udise,st)')]);LVOK=true}
/* त्याच तारखांची मंजूर रजा आधीच आहे का? (एकाच दिवसाच्या दोन अर्ध्या रजा चालतात) */
async function lvOver(env,sh,fd,td,days){const rs=(await env.DB.prepare('SELECT fd,td,days FROM sch_lv WHERE shalarth=? AND fd<=? AND td>=?').bind(sh,td,fd).all()).results;
  if(!rs.length)return false;return !(fd===td&&days<=.5&&rs.length===1&&rs[0].fd===fd&&rs[0].td===td&&rs[0].days<=.5)}
async function lvEns(env){await env.DB.batch([env.DB.prepare("CREATE TABLE IF NOT EXISTS sch_lv(id INTEGER PRIMARY KEY AUTOINCREMENT, udise TEXT, shalarth TEXT, tname TEXT, typ TEXT, fd TEXT, td TEXT, days INTEGER, rm TEXT, img TEXT, upd TEXT)"),env.DB.prepare("CREATE TABLE IF NOT EXISTS kp_diary(id INTEGER PRIMARY KEY AUTOINCREMENT, code TEXT, dt TEXT, kind TEXT, place TEXT, udise TEXT, pn TEXT, rm TEXT, img TEXT, upd TEXT)")]);await lvFlow(env)}
let VSOK=false;
async function vsEns(env){if(VSOK)return;await env.DB.prepare("CREATE TABLE IF NOT EXISTS kp_visit(id INTEGER PRIMARY KEY AUTOINCREMENT, code TEXT, udise TEXT, dt TEXT, tin TEXT, tout TEXT, vt TEXT, data TEXT, img TEXT, score INTEGER, grade TEXT, st TEXT, upd TEXT)").run();VSOK=true}
let GEOK=false;
async function geoEns(env){if(GEOK)return;await env.DB.prepare("CREATE TABLE IF NOT EXISTS sch_geo(udise TEXT PRIMARY KEY, lat REAL, lng REAL, acc INTEGER, by TEXT, upd TEXT)").run();GEOK=true}
function geoClean(o){if(!o||typeof o!=='object')return null;const la=Number(o.lat),ln=Number(o.lng);if(!isFinite(la)||!isFinite(ln)||la<6||la>38||ln<68||ln>98)return null;const ac=Math.max(0,Math.min(99999,Math.round(Number(o.acc))||0));return{lat:Math.round(la*1e6)/1e6,lng:Math.round(ln*1e6)/1e6,acc:ac}}
function geoDist(a,b){const R=6371000,r=Math.PI/180,dl=(b.lat-a.lat)*r,dn=(b.lng-a.lng)*r,x=Math.sin(dl/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dn/2)**2;return Math.round(2*R*Math.asin(Math.sqrt(x)))}
async function geoPut(env,u,g,by){await geoEns(env);await env.DB.prepare('INSERT INTO sch_geo(udise,lat,lng,acc,by,upd) VALUES(?,?,?,?,?,?) ON CONFLICT(udise) DO UPDATE SET lat=excluded.lat,lng=excluded.lng,acc=excluded.acc,by=excluded.by,upd=excluded.upd').bind(u,g.lat,g.lng,g.acc,by,new Date().toISOString()).run()}
async function phPut(env,imgs,pre,old){const a=(Array.isArray(imgs)?imgs:[]).slice(0,3);if(!a.length)return{keys:old};if(!env.BOOKS)return{e:'noimg'};const bin=[];
  const ext=[];for(const d of a){const m=/^data:(image\/jpeg|application\/pdf);base64,([A-Za-z0-9+\/=]+)$/.exec(String(d||''));const pf=m&&m[1]==='application/pdf';if(!m||m[2].length>(pf?3000000:1000000))return{e:pf?'pdf':'img'};const raw=atob(m[2]),u8=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)u8[i]=raw.charCodeAt(i);if(pf&&String.fromCharCode(u8[0],u8[1],u8[2],u8[3])!=='%PDF')return{e:'pdf'};bin.push(u8);ext.push(pf)}
  const nk=[];for(let i=0;i<bin.length;i++){const k=pre+crypto.randomUUID().replace(/-/g,'').slice(0,16)+(ext[i]?'.pdf':'.jpg');await env.BOOKS.put(k,bin[i],{httpMetadata:{contentType:ext[i]?'application/pdf':'image/jpeg'}});nk.push(k)}
  for(const k of old){try{await env.BOOKS.delete(k)}catch(e){}}return{keys:nk}}
async function phGet(env,json,pre,n){let ks=[];try{ks=JSON.parse(json||'[]')}catch(e){}const k=ks[Math.max(0,parseInt(n)||0)];if(!k||!k.startsWith(pre)||!env.BOOKS)return J({e:'nf'},404);const o=await env.BOOKS.get(k);if(!o)return J({e:'nf'},404);return new Response(o.body,{headers:{'content-type':k.endsWith('.pdf')?'application/pdf':'image/jpeg','cache-control':'private, max-age=300'}})}
async function phDel(env,json,pre){try{for(const k of JSON.parse(json||'[]'))if(k.startsWith(pre))await env.BOOKS.delete(k)}catch(e){}}
const phN=j=>{try{return JSON.parse(j||'[]').length}catch(e){return 0}};
async function offAuth(env,b){const u=cl(b.u,12).toUpperCase(),t=cl(b.token,64);if(!u||t.length<20)return null;const x=await env.DB.prepare('SELECT * FROM off_login WHERE uname=? AND token=?').bind(u,t).first();return x&&x.tt&&Date.now()-x.tt<OTTL?x:null}
const OTTL=30*864e5,OFAIL=8,OLOCK=15*6e4,OAEO=['AEO1','AEO2','AEO3'],isOff=u=>u==='BEO'||OAEO.includes(u)||/^(\d{2}|\d{4}|\d{6})$/.test(u),offPf=u=>u==='BEO'||OAEO.includes(u)?'273502':/^(\d{2}|\d{4}|\d{6})$/.test(u)?u:'',
  offLab=u=>u==='BEO'||u==='273502'?'गटशिक्षणाधिकारी (BEO) – जत':OAEO.includes(u)?u+' – जत':u.length===6?'गटशिक्षणाधिकारी (BEO) – '+(BLKN[u]||'तालुका '+u):u.length===4?'जिल्हा अधिकारी – '+(DSTN[u]||'जिल्हा '+u):'राज्य स्तर – '+u;
async function offCen(env,pf){const rs=(await env.DB.prepare('SELECT DISTINCT code FROM sch_center WHERE udise LIKE ?').bind(pf+'%').all()).results||[],all=await cenAll(env),m={};rs.forEach(x=>{m[x.code]=all[x.code]||x.code});return m}
// ---- केंद्रप्रमुख नोंदणी: admin ने मंजूर केलेली केंद्रे (kp_reg) जतच्या CEN सोबत लॉगिनला चालतात ----
/* शिक्षण परिषद (मासिक): KP परिषद ठरवतो (तारीख, वेळ, ठिकाण GPS व अंतर); शिक्षक लॉगिन करून त्या ठिकाणाहून GPS + स्वाक्षरीने उपस्थिती नोंदवतात.
   तक्ते: kp_pr (परिषद), kp_pr_att (उपस्थिती; who = शालार्थ ID किंवा 'KP'; mode = self (स्वतः सही) / kp (KP ने नोंदवले)). */
let PROK=false;
async function prEns(env){if(PROK)return;await env.DB.batch([env.DB.prepare("CREATE TABLE IF NOT EXISTS kp_pr(id INTEGER PRIMARY KEY AUTOINCREMENT, code TEXT, dt TEXT, tf TEXT, tt TEXT, place TEXT, udise TEXT, lat REAL, lng REAL, rad INTEGER, agenda TEXT, minutes TEXT, st TEXT, did INTEGER, upd TEXT)"),env.DB.prepare("CREATE INDEX IF NOT EXISTS kp_pr_c ON kp_pr(code,dt)"),env.DB.prepare("CREATE TABLE IF NOT EXISTS kp_pr_att(pid INTEGER, who TEXT, name TEXT, udise TEXT, mode TEXT, ts TEXT, lat REAL, lng REAL, acc INTEGER, dist INTEGER, sign TEXT, PRIMARY KEY(pid,who))")]);PROK=true}
const PR_EARLY=30,PR_ACC=200;
function prIst(){const d=new Date(Date.now()+19800000).toISOString();return{dt:d.slice(0,10),tm:d.slice(11,16)}}
function prMin(s){const m=/^(\d{2}):(\d{2})$/.exec(String(s||''));return m&&+m[1]<24&&+m[2]<60?+m[1]*60+(+m[2]):-1}
function prHav(a,b,c,d){const R=6371000,r=Math.PI/180,x=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return Math.round(2*R*Math.asin(Math.sqrt(x)))}
function prSign(s){s=String(s||'');return /^data:image\/(png|jpeg);base64,[A-Za-z0-9+\/=]+$/.test(s)&&s.length<=90000?s:''}
function prLL(a,b){const la=Number(a),ln=Number(b);return isFinite(la)&&isFinite(ln)&&la>=6&&la<=38&&ln>=68&&ln<=98?[la,ln]:null}
let KPOK=false;async function kpEns(env){if(KPOK)return;await env.DB.prepare("CREATE TABLE IF NOT EXISTS kp_reg(code TEXT PRIMARY KEY, kname TEXT, rname TEXT, mobile TEXT, district TEXT, taluka TEXT, salt TEXT, pw TEXT, status TEXT, ts TEXT)").run();KPOK=true}
async function cenAll(env){try{await kpEns(env);const rs=(await env.DB.prepare("SELECT code,kname FROM kp_reg WHERE status='ok'").all()).results||[],m={...CEN};rs.forEach(x=>{if(!m[x.code])m[x.code]=x.kname});return m}catch(e){return CEN}}
// BEO/AEO: फक्त जत तालुक्याची केंद्रे (CEN + जतच्या नोंदणी केलेली केंद्रे); इतर जिल्ह्यांची/तालुक्यांची नाहीत
async function jatCen(env){try{await kpEns(env);const rs=(await env.DB.prepare("SELECT code,kname FROM kp_reg WHERE status='ok' AND taluka=? AND district=?").bind('जत','सांगली').all()).results||[],m={...CEN};rs.forEach(x=>{if(!m[x.code])m[x.code]=x.kname});return m}catch(e){return CEN}}
/* D1 मध्ये साठवलेला अहवाल-कॅश: सर्व वापरकर्ते/सर्व्हर भागांना एकच नोंद (1 row read). fr=1 → 2 मिनिटांपेक्षा जुना असल्यास नव्याने */
let DCE=false;
async function dcEns(env){if(DCE)return;try{await env.DB.prepare('CREATE TABLE IF NOT EXISTS dcache(k TEXT PRIMARY KEY,v TEXT)').run()}catch(e){}DCE=true}
async function dcGet(env,k,fr){const h=OC.get(k),now=Date.now();if(h&&h.c&&h.t>now&&!(fr&&now-h.c>120000))return h.v;
  try{await dcEns(env);const r=await env.DB.prepare('SELECT v FROM dcache WHERE k=?').bind(k).first();if(r){const o=JSON.parse(r.v);if(o.t>now&&!(fr&&now-o.c>120000)){OC.set(k,o);return o.v}}}catch(e){}return null}
async function dcPut(env,k,v,ttl){const o={t:Date.now()+ttl,c:Date.now(),v};OC.set(k,o);try{await dcEns(env);const s=JSON.stringify(o);if(s.length<1800000)await env.DB.prepare('INSERT OR REPLACE INTO dcache(k,v) VALUES(?,?)').bind(k,s).run()}catch(e){}}
async function dcClr(env){OC.clear();try{await dcEns(env);await env.DB.prepare('DELETE FROM dcache').run()}catch(e){}}
/* सेवानिवृत्ती दिनांक: भरलेला दिनांक, नसल्यास जन्मतारखेवरून – 58 पूर्ण होणाऱ्या महिन्याचा शेवटचा दिवस (1 तारखेला जन्म → मागील महिन्याचा शेवटचा दिवस) */
const RTX="(CASE WHEN json_extract(i.data,'$.\"सेवानिवृत्ती दिनांक\"') GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]' THEN json_extract(i.data,'$.\"सेवानिवृत्ती दिनांक\"') WHEN json_extract(i.data,'$.\"जन्मतारीख\"') GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]' THEN (CASE WHEN substr(json_extract(i.data,'$.\"जन्मतारीख\"'),9,2)='01' THEN date(json_extract(i.data,'$.\"जन्मतारीख\"'),'start of month','+58 years','-1 day') ELSE date(json_extract(i.data,'$.\"जन्मतारीख\"'),'start of month','+58 years','+1 month','-1 day') END) END)";
/* दिवसातून एकदा: सेवानिवृत्त शिक्षकांचे नाव शाळेतून कमी (डिलीट नाही: lfu मध्ये जुनी शाळा, udise रिकामा) */
let RTD='';
async function rtSweep(env){const td=new Date(Date.now()+19800000).toISOString().slice(0,10);if(RTD===td)return;RTD=td;
  try{const f=await env.DB.prepare("SELECT v FROM cfg WHERE k='rtsw'").first();if(f&&f.v===td)return;await tCols(env);
   const r=await env.DB.prepare("UPDATE teachers SET lft='सेवानिवृत्ती',lfd=(SELECT "+RTX+" FROM tch_info i WHERE i.shalarth=teachers.shalarth),lfu=udise,udise='',conf=0 WHERE COALESCE(udise,'')<>'' AND COALESCE(lft,'')<>'keep' AND shalarth IN (SELECT i.shalarth FROM tch_info i WHERE "+RTX+" < ?)").bind(td).run();
   await env.DB.prepare("INSERT OR REPLACE INTO cfg(k,v) VALUES('rtsw',?)").bind(td).run();if(r.meta&&r.meta.changes)await dcClr(env)}catch(e){}}
/* नवीन शिक्षक (KP/HM कडून): शालार्थ नसल्यास PAN किंवा मोबाईल हाच तात्पुरता ID; 6 अंकी PIN, पहिल्या लॉगिनला पासवर्ड बदल */
async function tNew(env,u,b){await tCols(env);const name=cl(b.name,60),mob=cl(b.mobile,10).replace(/\D/g,''),pan=cl(b.pan,10).toUpperCase().replace(/[^A-Z0-9]/g,''),sh0=cl(b.shalarth,20).toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(name.length<2)return {e:'name'};if(!okMob(mob))return {e:'mobile'};if(pan&&!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan))return {e:'pan'};if(sh0&&!/^[A-Z0-9]{6,20}$/.test(sh0))return {e:'sh'};
  const sh=sh0||pan||mob;if(await env.DB.prepare('SELECT id FROM teachers WHERE shalarth=? OR (pan<>\'\' AND pan=?)').bind(sh,pan||'#').first())return {e:'exists'};
  if(await env.DB.prepare("SELECT id FROM teachers WHERE mobile=? AND COALESCE(udise,'')<>''").bind(mob).first())return {e:'mobex'};
  const pin=String(100000+(crypto.getRandomValues(new Uint32Array(1))[0]%900000)),salt=rnd(8);
  await env.DB.prepare("INSERT INTO teachers(shalarth,name,mobile,udise,salt,pw,status,conf,chg,pan,tmpid,nw) VALUES(?,?,?,?,?,?,'ok',1,1,?,?,1)").bind(sh,name,mob,u,salt,await hashPin(pin,salt),pan,sh0?0:1).run();
  if(pan){await slEnsure(env);await env.DB.prepare('INSERT OR IGNORE INTO tch_info(shalarth,data,upd) VALUES(?,?,?)').bind(sh,JSON.stringify({'PAN क्रमांक':pan}),'').run()}
  await dcClr(env);return {ok:1,id:sh,pin,tmp:sh0?0:1}}
async function tPin(env,sh){await tCols(env);const pin=String(100000+(crypto.getRandomValues(new Uint32Array(1))[0]%900000)),salt=rnd(8);await env.DB.prepare('UPDATE teachers SET salt=?,pw=?,chg=1,fails=0,token=NULL WHERE shalarth=?').bind(salt,await hashPin(pin,salt),sh).run();return pin}
/* शालार्थ ID मिळाल्यावर तात्पुरता ID सर्व टेबलमध्ये बदलणे */
async function tSetSh(env,old,nw){nw=String(nw||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(!/^[A-Z0-9]{6,20}$/.test(nw))return {e:'sh'};if(nw===old)return {ok:1};
  if(await env.DB.prepare('SELECT id FROM teachers WHERE shalarth=?').bind(nw).first())return {e:'exists'};await slEnsure(env);await lvEns(env);await lvaEns(env);
  const st=[env.DB.prepare('UPDATE teachers SET shalarth=?,tmpid=0 WHERE shalarth=?').bind(nw,old)];
  for(const tb of ['tch_info','tch_edit','tch_img','tax_in','tch_rec','sch_lv','sch_lv_cx','tch_leave','fb'])st.push(env.DB.prepare('UPDATE '+tb+' SET shalarth=? WHERE shalarth=?').bind(nw,old));
  st.push(env.DB.prepare("UPDATE cfg SET v=? WHERE k LIKE 'hmt:%' AND v=?").bind(nw,old));
  for(const s of st){try{await s.run()}catch(e){}}await dcClr(env);return {ok:1,sh:nw}}
/* UDISE+/सरल विद्यार्थी यादी आयात (शिक्षक / मुख्याध्यापक / KP) – एका शाळेसाठी */
async function uimpCore(env,U,rowsIn,medDef,tid,mvOk){
    await ensS(env);
    const CT0=0,CT=['GEN','SC','ST','VJA','NTB','NTC','NTD','OBC','SBC'];
    const nn=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9ऀ-ॿಀ-೿ ]/g,' ').split(/\s+/).filter(Boolean).sort().join(' ');
    const rs=[],si=[],pd=[],tc=new Set();let n=0,sk=0,pn=0,skb=0,sko=0;const eg=[],os=[],ol=[];
    const FI=c=>c+"=CASE WHEN COALESCE(sinfo."+c+",'')='' THEN excluded."+c+" ELSE sinfo."+c+" END";
    const cache={};
    for(const x of (Array.isArray(rowsIn)?rowsIn:[]).slice(0,120)){const med=/kann/i.test(String(x.x&&x.x.medium||''))?'kn':/mara/i.test(String(x.x&&x.x.medium||''))?'mr':medDef;
      let pen=cl(x.pen,20).replace(/\D/g,''),cls=parseInt(x.cls)||0,dv=cl(x.div,2).toUpperCase()||'A',name=cl(x.name,60);
      if((pen&&pen.length!==11)||cls<1||cls>10||name.length<2||!/^[A-Z]{1,2}$/.test(dv)){sk++;skb++;if(eg.length<3)eg.push(name+' ('+cls+dv+')');continue}
      const g=['M','F','O'].includes(x.gender)?x.gender:'',ct=CT.includes(x.cat)?x.cat:'';
      let core={gender:g,cat:ct,father:cl(x.father,60),mother:cl(x.mother,60),addr:cl(x.addr,200),mobile:/^\d{10}$/.test(String(x.mobile||''))?x.mobile:'',dob:/^\d{4}-\d\d-\d\d$/.test(String(x.dob||''))?x.dob:'',gr:cl(x.gr,20),tongue:cl(x.tongue,40)};
      let ex={};if(x.x&&typeof x.x==='object')for(const k of XK){const v=cl(x.x[k],80);if(v)ex[k]=v}
      const key=nn(name);
      if(!pen){
        const ck=cls+'|'+dv;
        if(!cache[ck])cache[ck]=(await env.DB.prepare('SELECT pen,name FROM roster WHERE udise=? AND cls=? AND div=?').bind(U,cls,dv).all()).results;
        const f=cache[ck].find(q=>nn(q.name)===key);
        if(f)pen=f.pen;
        else{
          const o=await env.DB.prepare('SELECT j FROM uimp_pend WHERE udise=? AND cls=? AND dv=? AND nn=?').bind(U,cls,dv,key).first();
          if(o){try{const q=JSON.parse(o.j);for(const k in q.core)if(!core[k])core[k]=q.core[k];ex=Object.assign({},q.ex,ex)}catch(e){}}
          pd.push(env.DB.prepare('INSERT OR REPLACE INTO uimp_pend(udise,cls,dv,nn,name,j,upd) VALUES(?,?,?,?,?,?,?)').bind(U,cls,dv,key,name,JSON.stringify({core,ex}),Date.now()));
          tc.add(cls+'|'+dv);pn++;continue}
      }
      const old=await env.DB.prepare('SELECT udise FROM roster WHERE pen=?').bind(pen).first();
      let mv=0;if(old&&old.udise!==U&&mvOk&&mvOk.has(old.udise)){mv=1;rs.push(env.DB.prepare('UPDATE roster SET udise=?,med=? WHERE pen=?').bind(U,med,pen))}
      if(old&&old.udise!==U&&!mv){sk++;sko++;if(os.indexOf(old.udise)<0&&os.length<5)os.push(old.udise);ol.push({pen:pen,name:name,u:old.udise});continue}
      const o=await env.DB.prepare('SELECT j FROM uimp_pend WHERE udise=? AND cls=? AND dv=? AND nn=?').bind(U,cls,dv,key).first();
      if(o){try{const q=JSON.parse(o.j);for(const k in q.core)if(!core[k])core[k]=q.core[k];ex=Object.assign({},q.ex,ex)}catch(e){}
        pd.push(env.DB.prepare('DELETE FROM uimp_pend WHERE udise=? AND cls=? AND dv=? AND nn=?').bind(U,cls,dv,key))}
      const salt=rnd(6),h=await sha(salt+'123456');
      rs.push(env.DB.prepare("INSERT INTO roster(pen,udise,cls,div,name,med,salt,pw,pw0,salt0) VALUES(?,?,?,?,?,?,?,?,?,?) ON CONFLICT(pen) DO UPDATE SET cls=excluded.cls,div=excluded.div").bind(pen,U,cls,dv,name,med,salt,h,h,salt));
      si.push(env.DB.prepare("INSERT INTO sinfo(pen,gender,cat,father,mother,addr,mobile,dob,gr,tongue,extra) VALUES(?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(pen) DO UPDATE SET "+['gender','cat','father','mother','addr','mobile','dob','gr','tongue'].map(FI).join(',')+",extra=json_patch(COALESCE(sinfo.extra,'{}'),excluded.extra)").bind(pen,core.gender,core.cat,core.father,core.mother,core.addr,core.mobile,core.dob,core.gr,core.tongue,JSON.stringify(ex)));
      tc.add(cls+'|'+dv);n++;
    }
    if(rs.length)await env.DB.batch(rs);
    if(si.length)await env.DB.batch(si);
    if(pd.length)await env.DB.batch(pd);
    if(tid&&tc.size===1)await env.DB.batch([...tc].map(k=>{const [c,d]=k.split('|');return env.DB.prepare('INSERT OR IGNORE INTO tclasses(tid,udise,cls,div) VALUES(?,?,?,?)').bind(tid,U,parseInt(c),d)}));
    return {ok:1,n:n,pn:pn,sk:sk,skb:skb,sko:sko,eg:eg,os:os,ol:ol};
}
/* शाळेचे डीफॉल्ट माध्यम: फक्त कन्नड → kn, अन्यथा mr */
async function schMed(env,u){try{await schCols(env);const x=await env.DB.prepare('SELECT med FROM schools WHERE udise=?').bind(u).first();const m=String(x&&x.med||'');return /कन्नड/.test(m)&&!/मराठी/.test(m)?'kn':'mr'}catch(e){return 'mr'}}

/* पाठ्यपुस्तक प्राप्त संख्या (शाळा भरते; गरज = पटसंख्या): माध्यम mr/kn/ur */
let RSOK=false;async function rsEns(env){if(RSOK)return;try{await env.DB.prepare("CREATE TABLE IF NOT EXISTS rs_marks(udise TEXT, yr TEXT, cls INTEGER, dv TEXT, subj TEXT, pen TEXT, d TEXT, upd INTEGER, PRIMARY KEY(udise,yr,cls,dv,subj,pen))").run();RSOK=true}catch(e){}}
let BKOK=false;async function bkEns(env){if(BKOK)return;try{await env.DB.prepare("CREATE TABLE IF NOT EXISTS bk_recv(udise TEXT, med TEXT, cls TEXT, subj TEXT, got INTEGER, upd TEXT, PRIMARY KEY(udise,med,cls,subj))").run();BKOK=true}catch(e){}}
function bkSM(m){m=String(m||'');return /उर्दू/.test(m)?'ur':/कन्नड/.test(m)&&!/मराठी/.test(m)?'kn':/मराठी/.test(m)&&!/कन्नड/.test(m)?'mr':''}
function bkNeed(rows,mf){const m={};for(const x of rows){const md=mf(x.u||'')||(x.med==='kn'?'kn':'mr'),k=(x.u||'')+'|'+md+'|'+x.cls;m[k]=(m[k]||0)+x.n}return Object.keys(m).map(k=>{const q=k.split('|');return [q[0],q[2],q[1],m[k]]})}
let GEOC=null;async function geoJson(env,r){if(GEOC)return GEOC;const x=await env.ASSETS.fetch(new Request(new URL('/geo.json',r.url)));GEOC=await x.json();return GEOC}
// geo.json मध्ये केंद्र कोड शोधा → {dn,dc,name,tn}; तालुका = क्लायंटने निवडलेला (त्या केंद्राचा असेल तर) नाहीतर पहिला
async function cluAdd(env,r,code){
  // केंद्राच्या सुरू शाळा Excel यादीतून जोडा (आधीपासून असलेली शाळा बदलत नाही)
  const f=geoCluster(await geoJson(env,r),code,'');if(!f||!f.dc)return 0;
  const rs=await env.ASSETS.fetch(new Request(new URL('/data/clu/'+f.dc+'.json',r.url)));if(!rs.ok)return 0;
  const L=(await rs.json())[code]||[];
  for(let i=0;i<L.length;i+=40){const st=[];L.slice(i,i+40).forEach(s=>{st.push(env.DB.prepare('INSERT OR IGNORE INTO schools(udise,name) VALUES(?,?)').bind(s[0],s[1]),env.DB.prepare('INSERT OR IGNORE INTO sch_center(udise,code) VALUES(?,?)').bind(s[0],code))});await env.DB.batch(st)}
  return L.length}
function geoCluster(g,code,tal){for(const d of g){const ts=d.t.filter(t=>t.k.some(k=>k[2]===code));if(ts.length){const t=ts.find(x=>x.n===tal)||ts[0];return{dn:d.n,dc:d.c||'',name:t.k.find(k=>k[2]===code)[0],tn:t.n}}}return null}

const OC=new Map();
let IXOK=false;
const IXL=[['teachers','udise,status'],['teachers','token'],['teachers','shalarth'],['teachers','mobile'],['students','token'],['students','mobile'],['school_login','token'],['off_login','token'],['roster','udise'],['roster','sid'],['roster','pen'],['sinfo','pen'],['sch_center','code'],['sch_lv','udise,fd'],['sch_dist','udise,kind'],['pm_daily','udise,date'],['tclasses','udise'],['tclasses','tid'],['kp_visit','udise,dt'],['sch_geo','udise'],['sch_form','udise'],['school_sna','udise'],['school_bank','udise'],['pm_cook','udise'],['tch_edit','shalarth'],['tch_info','shalarth'],['feedback','sid'],['resp','rid,wt'],['usage','sid'],['usage','ts']];
/* index एकदाच (प्रत्येक दिवशी जास्तीत जास्त ~60,000 rows लिहिण्याइतकेच – मोफत लिहिण्याची मर्यादा सुरक्षित राहावी) */
async function ixEnsure(env){if(IXOK)return;IXOK=true;
  try{let done=[];try{const q=await env.DB.prepare("SELECT v FROM cfg WHERE k='ixdone'").first();done=q&&q.v?JSON.parse(q.v):[]}catch(e){}
   const todo=IXL.filter(x=>!done.includes(x[0]+'.'+x[1]));if(!todo.length)return;
   let budget=60000;const cnt={};
   for(const [t,c] of todo){const nm=t+'.'+c;
    try{if(!(t in cnt)){const q=await env.DB.prepare('SELECT COUNT(*) n FROM '+t).first();cnt[t]=q?q.n:0}
     if(cnt[t]>budget)continue;
     await env.DB.prepare('CREATE INDEX IF NOT EXISTS ix_'+t+'_'+c.replace(/,/g,'_')+' ON '+t+'('+c+')').run();budget-=cnt[t];done.push(nm)}catch(e){}}
   await env.DB.prepare('INSERT OR REPLACE INTO cfg(k,v) VALUES(?,?)').bind('ixdone',JSON.stringify(done)).run()}catch(e){}}
/* जत तालुक्याचे माध्यम व सेमी इंग्लिश वर्ग (PAT Excel वरून, data/pat_med.json): एकदाच भरले जाते; Excel मधील शाळांसाठी Excel प्रमाणेच (आधीचे माध्यम/सेमी बदलते) */
/* जतच्या 28 केंद्रांच्या सर्व शाळा (अनुदानित, स्वयंअर्थसहाय्यित इ.) केंद्रात जोडा – KP लॉगिन करेपर्यंत वाट न पाहता, एकदाच */
/* नावात "English Medium" असलेल्या शाळांचे माध्यम इंग्रजी (एकदाच; Excel/KP ने आधी ठरवलेले माध्यम बदलत नाही) */
let ENGD=false;
async function patEng(env,r){if(ENGD)return;
  try{const f=await env.DB.prepare("SELECT v FROM cfg WHERE k='paten'").first();if(f){ENGD=true;return}
   const rs=await env.ASSETS.fetch(new Request(new URL('/data/clu/2735.json',r.url)));if(!rs.ok)return;
   const J=await rs.json(),RX=/ENG[A-Z]*\.?\s*M[IE]DI?UM/i,L=[];Object.keys(CEN).forEach(c=>(J[c]||[]).forEach(s=>{if(RX.test(s[1]))L.push(s[0])}));L.push('27350211916','27350211918','27350211919','27350201502','27350209307');await schCols(env);
   for(let i=0;i<L.length;i+=40)await env.DB.batch(L.slice(i,i+40).map(u=>env.DB.prepare("UPDATE schools SET med='इंग्रजी' WHERE udise=? AND COALESCE(med,'')=''").bind(u)));
   await env.DB.prepare("INSERT OR REPLACE INTO cfg(k,v) VALUES('paten','1')").run();await dcClr(env);ENGD=true}catch(e){}}
let CLUD=false;
async function kpApprove(env,r,code,x){
      await env.DB.batch([env.DB.prepare("UPDATE kp_reg SET status='ok' WHERE code=?").bind(code),env.DB.prepare('INSERT OR REPLACE INTO off_login(uname,salt,pw,changed,fails) VALUES(?,?,?,1,0)').bind(code,x.salt,x.pw)]);
      // त्या केंद्राच्या सुरू शाळा UDISE यादीतून केंद्रप्रमुखाच्या यादीत जोडा (आधीपासून दुसऱ्या केंद्रात असलेली शाळा बदलत नाही)
      let n=0,warn='';
      try{const f=geoCluster(await geoJson(env,r),code,'');const rs=f&&f.dc?await env.ASSETS.fetch(new Request(new URL('/data/clu/'+f.dc+'.json',r.url))):null;const L=rs&&rs.ok?((await rs.json())[code]||[]):[];
        for(let i=0;i<L.length;i+=40){const st=[];L.slice(i,i+40).forEach(s=>{st.push(env.DB.prepare('INSERT OR IGNORE INTO schools(udise,name) VALUES(?,?)').bind(s[0],s[1]),env.DB.prepare('INSERT OR IGNORE INTO sch_center(udise,code) VALUES(?,?)').bind(s[0],code))});await env.DB.batch(st)}n=L.length}catch(e){warn='शाळा यादी जोडता आली नाही'}
  return{n,warn}}
async function kpReject(env,code){
if(!CEN[code])await env.DB.prepare('DELETE FROM off_login WHERE uname=?').bind(code).run();
  await env.DB.prepare('DELETE FROM kp_reg WHERE code=?').bind(code).run()}
async function holEff(env,d){const all=(await env.DB.prepare("SELECT id,d1,d2,name,type,dist,ref FROM hol WHERE dist IN ('ALL',?) ORDER BY d1").bind(d).all()).results||[],own=all.filter(x=>x.dist===d),refs=new Set(own.filter(x=>x.ref).map(x=>x.ref)),dates=new Set(own.filter(x=>!x.ref).map(x=>x.d1));return[...all.filter(x=>x.dist==='ALL'&&!refs.has(x.id)&&!dates.has(x.d1)),...own.filter(x=>x.type!=='off')].sort((a,b)=>a.d1<b.d1?-1:a.d1>b.d1?1:0).map(x=>({id:x.id,d1:x.d1,d2:x.d2,name:x.name,type:x.type}))}
async function calGet(env,d){try{const x=await env.DB.prepare('SELECT v FROM cfg WHERE k=?').bind('cal:'+d).first();return x?JSON.parse(x.v):{}}catch(e){return{}}}
const calRows=t=>String(t||'').split('\n').slice(0,40).map(l=>l.split('|').map(x=>x.trim().slice(0,80))).filter(a=>a[0]).map(a=>[a[0],a[1]||'',a[2]||'']);
const calNotes=t=>String(t||'').split('\n').slice(0,80).map(l=>l.trim().slice(0,700)).filter(Boolean).map(l=>{if(l[0]==='#')return{h:l.replace(/^#+\s*/,'')};const m=l.match(/^(\d+\.)\s*(.*)$/);return m?{n:m[1],t:m[2]}:{t:l}});
let OFRK=false;async function offRegEns(env){if(OFRK)return;await env.DB.prepare("CREATE TABLE IF NOT EXISTS off_reg(code TEXT PRIMARY KEY, rname TEXT, post TEXT, mobile TEXT, salt TEXT, pw TEXT, status TEXT, ts TEXT, appr TEXT)").run();OFRK=true}
let CLUJ={};async function kpBlock(env,r,code){try{const f=geoCluster(await geoJson(env,r),code,'');if(!f||!f.dc)return'';if(!CLUJ[f.dc]){const rs=await env.ASSETS.fetch(new Request(new URL('/data/clu/'+f.dc+'.json',r.url)));CLUJ[f.dc]=rs.ok?await rs.json():{}}const L=CLUJ[f.dc][code]||[];return L[0]?String(L[0][0]).slice(0,6):''}catch(e){return''}}
async function offApprove(env,x,by){await env.DB.batch([env.DB.prepare("UPDATE off_reg SET status='ok',appr=? WHERE code=?").bind(by,x.code),env.DB.prepare('INSERT OR REPLACE INTO off_login(uname,salt,pw,changed,fails) VALUES(?,?,?,1,0)').bind(x.code,x.salt,x.pw)])}
// तालुका (6 अंक) / जिल्हा (4 अंक) लॉगिनसाठी: त्या भागातील शाळा sch_center मध्ये नसतील तर GitHub च्या data/clu/<जिल्हा>.json वरून (केंद्र → शाळा) आपोआप भरतो. INSERT OR IGNORE – KP ने आधी निवडलेले बदलत नाही.
async function seedPf(env,r,u){try{if(!((u.length===6&&BLKN[u])||(u.length===4&&DSTN[u])))return;
  if(await env.DB.prepare('SELECT 1 x FROM sch_center WHERE udise LIKE ? LIMIT 1').bind(u+'%').first())return;
  const rs=await env.ASSETS.fetch(new Request(new URL('/data/clu/'+u.slice(0,4)+'.json',r.url)));if(!rs.ok)return;
  const J=await rs.json(),L=[];Object.keys(J).forEach(c=>(J[c]||[]).forEach(x=>{if(String(x[0]).startsWith(u))L.push([String(x[0]),String(x[1]||'').slice(0,120),c])}));if(!L.length)return;
  const st=[];for(let i=0;i<L.length;i+=40){const c=L.slice(i,i+40);
   st.push(env.DB.prepare('INSERT OR IGNORE INTO schools(udise,name) VALUES '+c.map(()=>'(?,?)').join(',')).bind(...c.flatMap(x=>[x[0],x[1]])),env.DB.prepare('INSERT OR IGNORE INTO sch_center(udise,code) VALUES '+c.map(()=>'(?,?)').join(',')).bind(...c.flatMap(x=>[x[0],x[2]])))}
  for(let i=0;i<st.length;i+=400)await env.DB.batch(st.slice(i,i+400));await dcClr(env)}catch(e){}}
async function patClu(env,r){if(CLUD)return;
  try{const f=await env.DB.prepare("SELECT v FROM cfg WHERE k='patclu'").first();if(f){CLUD=true;return}
   const rs=await env.ASSETS.fetch(new Request(new URL('/data/clu/2735.json',r.url)));if(!rs.ok)return;
   const J=await rs.json(),L=[];Object.keys(CEN).forEach(c=>(J[c]||[]).forEach(s=>L.push([s[0],s[1],c])));
   for(let i=0;i<L.length;i+=40){const st=[];L.slice(i,i+40).forEach(s=>{st.push(env.DB.prepare('INSERT OR IGNORE INTO schools(udise,name) VALUES(?,?)').bind(s[0],s[1]),env.DB.prepare('INSERT OR IGNORE INTO sch_center(udise,code) VALUES(?,?)').bind(s[0],s[2]))});await env.DB.batch(st)}
   await env.DB.prepare("INSERT OR REPLACE INTO cfg(k,v) VALUES('patclu','1')").run();await dcClr(env);CLUD=true}catch(e){}}
let PATD=false;
async function patImport(env,r){if(PATD)return;
  try{const f=await env.DB.prepare("SELECT v FROM cfg WHERE k='patmed'").first();if(f){PATD=true;return}
   const rs=await env.ASSETS.fetch(new Request(new URL('/data/pat_med.json',r.url)));if(!rs.ok)return;
   const E=Object.entries(await rs.json());await schCols(env);
   for(let i=0;i<E.length;i+=25){const st=[];E.slice(i,i+25).forEach(([u,x])=>{
     st.push(env.DB.prepare('INSERT OR IGNORE INTO schools(udise,name) VALUES(?,?)').bind(u,x[0]),
             env.DB.prepare('UPDATE schools SET med=? WHERE udise=?').bind(x[1].join(','),u),
             x[2].length?env.DB.prepare('INSERT OR REPLACE INTO cfg(k,v) VALUES(?,?)').bind('semi:'+u,JSON.stringify(x[2])):env.DB.prepare('DELETE FROM cfg WHERE k=?').bind('semi:'+u))});
    await env.DB.batch(st)}
   await env.DB.prepare("INSERT OR REPLACE INTO cfg(k,v) VALUES('patmed','1')").run();await dcClr(env);PATD=true}catch(e){}}
async function tcOf(env,ts){const ids=ts.map(x=>x.id),o=[];for(let i=0;i<ids.length;i+=80){const c=ids.slice(i,i+80);o.push(...((await env.DB.prepare('SELECT tid,cls,div FROM tclasses WHERE tid IN ('+c.map(()=>'?').join(',')+')').bind(...c).all()).results||[]))}return o}
async function offApi(p,r,env){
  if(!p.startsWith('/api/o/'))return null;
  await slEnsure(env);await ixEnsure(env);const b=await body(r);
  if(p==='/api/o/login'){
    let u=cl(b.u,14).toUpperCase().replace(/\s/g,''),pw=cl(b.pw,40);if(/^\d{7}$/.test(u))u='CLU'+u;if(u==='273502')u='BEO'; // जत BEO = 273502 (जुना 'BEO' आयडी तसाच चालतो)
    const cen=await cenAll(env);if(!isOff(u)&&!cen[u])return J({e:'bad'},401);
    if(/^(\d{2}|\d{4}|\d{6})$/.test(u)){await offRegEns(env);if(!(await env.DB.prepare('SELECT 1 x FROM off_login WHERE uname=?').bind(u).first())){const rg=await env.DB.prepare('SELECT status FROM off_reg WHERE code=?').bind(u).first();return J({e:rg&&rg.status==='pending'?'pend':'unreg'},403)}} // तालुका/जिल्हा/राज्य लॉगिन: नोंदणी मंजूर असल्याशिवाय नाही
    if(/^\d+$/.test(u)){await seedPf(env,r,u);if(!(await env.DB.prepare('SELECT 1 x FROM sch_center WHERE udise LIKE ? LIMIT 1').bind(u+'%').first()))return J({e:'bad'},401)}
    let x=await env.DB.prepare('SELECT * FROM off_login WHERE uname=?').bind(u).first();
    if(!x){const salt=rnd(8);await env.DB.prepare('INSERT OR IGNORE INTO off_login(uname,salt,pw,changed,fails) VALUES(?,?,?,0,0)').bind(u,salt,await hashPin('123456',salt)).run();x=await env.DB.prepare('SELECT * FROM off_login WHERE uname=?').bind(u).first()}
    const now=Date.now();
    if(x.fails>=OFAIL&&(x.lk||0)>now)return J({e:'locked',m:Math.ceil((x.lk-now)/6e4)},429);
    if(x.fails>=OFAIL){await env.DB.prepare('UPDATE off_login SET fails=0,lk=0 WHERE uname=?').bind(u).run();x.fails=0}
    if((await hashPin(pw,x.salt))!==x.pw){const f=x.fails+1;await env.DB.prepare('UPDATE off_login SET fails=?,lk=? WHERE uname=?').bind(f,f>=OFAIL?now+OLOCK:0,u).run();return f>=OFAIL?J({e:'locked',m:OLOCK/6e4},429):J({e:'bad',left:OFAIL-f},401)}
    // reuse a still-valid token so logging in on a second device does not log out the first
    const keep=x.token&&x.tt&&now-x.tt<OTTL,tok=keep?x.token:rnd(24);await env.DB.prepare('UPDATE off_login SET fails=0,lk=0,token=?,tt=? WHERE uname=?').bind(tok,keep?x.tt:now,u).run();
    return J({ok:1,token:tok,u,role:isOff(u)?'BEO':'KP',label:isOff(u)?offLab(u):'केंद्र: '+cen[u],changed:x.changed?1:0});
  }
  const t=await offAuth(env,b);if(!t)return J({e:'auth'},401);
  if(!t.changed&&p!=='/api/o/chpw')return J({e:'pwchg'},403); // सुरुवातीचा पासवर्ड (123456) बदलेपर्यंत दुसरे काही चालत नाही
  if(p==='/api/o/spchk'||p==='/api/o/splist'||p==='/api/o/spsave'||p==='/api/o/spbr'||p==='/api/o/spcm'||p==='/api/o/spph')return spCentre(p,env,t,b);
  const kp=!isOff(t.uname);
  await snaFix(env);
  if(p==='/api/o/payup'){if(!kp)return J({e:'kp'},403);return payPdf(env,b,t.uname)}
  if(p==='/api/o/pay'){
    if(!kp&&!OAEO.includes(t.uname))return J({e:'kp'},403);await pdEns(env);
    const bk='kpp:'+t.uname,pan=cl(b.pan,10).toUpperCase();let bound=(await env.DB.prepare('SELECT v FROM cfg WHERE k=?').bind(bk).first())||null;bound=bound?bound.v:'';
    if(pan&&kp){if(!/^[A-Z]{5}\d{4}[A-Z]$/.test(pan))return J({ok:1,none:1,need:1,msg:'PAN चुकीचा आहे.'});const hp=await pdHid(env,'P'+pan);if(!(await pdMons(env,hp)).length)return J({ok:1,none:1,need:1,msg:'या PAN साठी वेतन माहिती सापडली नाही.'});bound=hp;await env.DB.prepare('INSERT OR REPLACE INTO cfg(k,v) VALUES(?,?)').bind(bk,hp).run()}
    const hid=[await pdHid(env,'K'+t.uname),bound],dm=await pdMons(env,hid),m=cl(b.month,12).replace(/[^A-Za-z0-9_]/g,'');
    if(!dm.length)return kp?J({ok:1,none:1,need:1,msg:'पावती दिसण्यासाठी तुमचा PAN क्रमांक एकदा टाका.'}):J({ok:1,none:1,need:0,msg:'तुमची वेतन पावती अजून उपलब्ध नाही. पगार फाईल आयात झाल्यावर येथे दिसेल.'});
    const mon=dm.some(x=>x.mon===m)?m:dm[0].mon,s2=await pdSlip(env,hid,mon,'');
    return J({ok:1,months:dm.map(x=>x.mon),month:mon,p:s2?s2.p:null,nm:s2?s2.nm:'',ds:s2?s2.ds:(kp?'केंद्रप्रमुख':'शि.वि.अ.'),nw:s2?s2.nw:0,lb:s2?s2.lb||null:null,sc:kp?'केंद्र: '+((await cenAll(env))[t.uname]||''):'पंचायत समिती जत',sh:'',pn:'',bound:bound?1:0,nopan:kp?0:1});
  }
  if(p==='/api/o/chpw'){
    const old=cl(b.old,40),nw=cl(b.nw,40);
    if(nw.length<6||nw==='123456')return J({e:'weak'},400);
    if(old&&(await hashPin(old,t.salt))!==t.pw)return J({e:'bad'},401); // जुना पासवर्ड ऐच्छिक (लॉगिन टोकन पुरेसे)
    const salt=rnd(8),tok=rnd(24);await env.DB.prepare('UPDATE off_login SET salt=?,pw=?,changed=1,token=?,tt=? WHERE uname=?').bind(salt,await hashPin(nw,salt),tok,Date.now(),t.uname).run();
    return J({ok:1,token:tok});
  }
  if(p==='/api/o/schadd'){
    if(!kp)return J({e:'kp'},403);await slEnsure(env);
    const u=cl(b.udise,11).replace(/\D/g,'');
    if(!u){const before=(await env.DB.prepare('SELECT COUNT(*) n FROM sch_center WHERE code=?').bind(t.uname).first()).n;await cluAdd(env,r,t.uname);const after=(await env.DB.prepare('SELECT COUNT(*) n FROM sch_center WHERE code=?').bind(t.uname).first()).n;return J({ok:1,added:after-before,total:after})}
    if(!/^27\d{9}$/.test(u))return J({e:'udise'},400);
    const rs=await env.ASSETS.fetch(new Request(new URL('/data/udise/'+u.slice(0,6)+'.json',r.url))),d=rs.ok?await rs.json():{},x=d[u.slice(6)];
    const ex=await env.DB.prepare('SELECT code FROM sch_center WHERE udise=?').bind(u).first();
    if(ex&&ex.code!==t.uname)return J({ok:1,other:1,code:ex.code,name:(await cenAll(env))[ex.code]||ex.code});
    if(!x&&!ex)return J({e:'nf'},404);
    const nm=x?String(x[0]).slice(0,120):'';
    if(!b.go)return J({ok:1,name:nm,have:ex?1:0,closed:x&&x[11]?1:0,village:x?x[7]:''});
    await env.DB.batch([env.DB.prepare('INSERT OR IGNORE INTO schools(udise,name) VALUES(?,?)').bind(u,nm),env.DB.prepare('INSERT OR REPLACE INTO sch_center(udise,code) VALUES(?,?)').bind(u,t.uname)]);
    await dcClr(env);return J({ok:1,done:1,name:nm})}
  if(p==='/api/o/sum'){await patClu(env,r);await patImport(env,r);await patEng(env,r)}
  const PF=kp?'':offPf(t.uname),JC=kp?null:PF==='273502'?await jatCen(env):await offCen(env,PF),JK=kp?[t.uname]:Object.keys(JC),JQ=JK.map(()=>'?').join(','),BIG=!kp&&JK.length>90,CQ=BIG?'(SELECT DISTINCT code FROM sch_center WHERE udise LIKE ?)':'('+JQ+')',CA=BIG?[PF+'%']:JK;
  await rtSweep(env);const SK=kp?t.uname:PF==='273502'?'JAT':'P'+PF;if(/^\/api\/o\/(medset|schadd|hmset|clusync|tdecide)$/.test(p))await dcClr(env);
  let ss=await dcGet(env,'ss:'+SK,b.fr);if(!ss){ss=(await env.DB.prepare('SELECT c.udise,c.code,s.name FROM sch_center c LEFT JOIN schools s ON s.udise=c.udise WHERE c.code IN '+CQ+' ORDER BY c.code,c.udise').bind(...CA).all()).results;await dcPut(env,'ss:'+SK,ss,600000)}
  const ok=new Set(ss.map(x=>x.udise)),SW='IN (SELECT udise FROM sch_center WHERE code IN '+CQ+')',SA=CA;
  if(/^\/api\/o\/(holq|holov|holsave|holdel|calget|calsave)$/.test(p)){ // जिल्हा अधिकारी: आपल्या जिल्ह्याचे सुट्टीपत्रक, वेळापत्रक व सूचना
    const dd=/^\d{4}$/.test(t.uname)?t.uname:'';if(kp||!dd)return J({e:'na'},403);await pmEnsure(env);
    if(p==='/api/o/holq'){const mine=(await env.DB.prepare('SELECT id,d1,d2,name,type,ref FROM hol WHERE dist=? ORDER BY d1').bind(dd).all()).results||[],com=(await env.DB.prepare("SELECT id,d1,d2,name,type FROM hol WHERE dist='ALL' ORDER BY d1").all()).results||[],ov={};mine.filter(x=>x.ref).forEach(x=>ov[x.ref]=x);
      return J({ok:1,dn:DSTN[dd]||dd,rows:mine.filter(x=>!x.ref),common:com.map(c=>({...c,st:ov[c.id]?(ov[c.id].type==='off'?'off':'chg'):'keep',ov:ov[c.id]?{d1:ov[c.id].d1,d2:ov[c.id].d2,name:ov[c.id].name}:null}))})}
    if(p==='/api/o/holov'){const ref=cl(b.ref,40),c=await env.DB.prepare("SELECT * FROM hol WHERE id=? AND dist='ALL'").bind(ref).first();if(!c)return J({e:'nf'},404);const oid='o:'+dd+':'+ref;
      if(b.act==='reset'){await env.DB.prepare('DELETE FROM hol WHERE id=? AND dist=?').bind(oid,dd).run();return J({ok:1})}
      if(b.act==='off'){await env.DB.prepare("INSERT OR REPLACE INTO hol(id,d1,d2,name,type,dist,ref) VALUES(?,?,?,?,'off',?,?)").bind(oid,c.d1,c.d2||'',c.name,dd,ref).run();return J({ok:1})}
      const d1=cl(b.d1,10),d2=cl(b.d2,10),nm=cl(b.name,80);if(!dOk(d1)||(d2&&(!dOk(d2)||d2<d1))||!nm)return J({e:'bad'},400);
      await env.DB.prepare('INSERT OR REPLACE INTO hol(id,d1,d2,name,type,dist,ref) VALUES(?,?,?,?,?,?,?)').bind(oid,d1,d2||'',nm,c.type||'general',dd,ref).run();return J({ok:1})}
    if(p==='/api/o/holdel'){await env.DB.prepare('DELETE FROM hol WHERE id=? AND dist=?').bind(cl(b.id,40),dd).run();return J({ok:1})}
    if(p==='/api/o/holsave'){const d1=cl(b.d1,10),d2=cl(b.d2,10),nm=cl(b.name,80),ty=['general','local','vacation','other'].includes(b.type)?b.type:'general';
      if(!dOk(d1)||(d2&&(!dOk(d2)||d2<d1))||!nm)return J({e:'bad'},400);
      const id=b.id?cl(b.id,40):'h'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
      await env.DB.prepare('INSERT INTO hol(id,d1,d2,name,type,dist) VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET d1=excluded.d1,d2=excluded.d2,name=excluded.name,type=excluded.type WHERE hol.dist=excluded.dist').bind(id,d1,d2||'',nm,ty,dd).run();return J({ok:1,id})}
    if(p==='/api/o/calget')return J({ok:1,dn:DSTN[dd]||dd,cal:await calGet(env,dd)});
    const cur=await calGet(env,dd),o={...cur},sec=cl(b.sec,6);
    if(['monThu','fri','sat'].includes(sec)){o.tt={...(cur.tt||{})};o.tt[sec]=calRows(b.text)}
    else if(sec==='hn'||sec==='wn')o[sec]=calNotes(b.text);else return J({e:'bad'},400);
    await env.DB.prepare("INSERT OR REPLACE INTO cfg(k,v) VALUES(?,?)").bind('cal:'+dd,JSON.stringify(o)).run();return J({ok:1,cal:o});
  }
  if(p==='/api/o/regq'||p==='/api/o/regdo'){ // मंजुरी: जिल्हा अधिकारी → त्याच्या जिल्ह्यातील तालुका अधिकारी व KP; तालुका BEO → त्याच्या तालुक्यातील KP
    const me=t.uname,pf=me==='BEO'?'273502':(/^(\d{4}|\d{6})$/.test(me)?me:'');
    if(kp||!pf)return J({e:'na'},403);
    await offRegEns(env);await kpEns(env);
    const canO=x=>pf.length===4&&x.code.length===6&&x.code.startsWith(pf);
    if(p==='/api/o/regdo'){
      const ty=cl(b.t,1),code=cl(b.code,14).toUpperCase(),yes=b.act==='ok';
      if(ty==='O'){const x=await env.DB.prepare("SELECT * FROM off_reg WHERE code=? AND status='pending'").bind(code).first();if(!x||!canO(x))return J({e:'na'},403);
        if(yes)await offApprove(env,x,me);else await env.DB.prepare('DELETE FROM off_reg WHERE code=?').bind(code).run();return J({ok:1})}
      if(ty==='K'){const x=await env.DB.prepare("SELECT * FROM kp_reg WHERE code=? AND status='pending'").bind(code).first();if(!x)return J({e:'na'},403);
        const bk=await kpBlock(env,r,code);if(!bk||!bk.startsWith(pf))return J({e:'na'},403);
        if(yes){const q=await kpApprove(env,r,code,x);return J({ok:1,schools:q.n,warn:q.warn})}await kpReject(env,code);return J({ok:1})}
      return J({e:'na'},400);
    }
    const rows=[];
    for(const x of ((await env.DB.prepare("SELECT code,rname,post,mobile,ts FROM off_reg WHERE status='pending'").all()).results||[]))if(canO(x))rows.push({t:'O',code:x.code,lb:(BLKN[x.code]||x.code)+' – '+x.post,name:x.rname,mobile:x.mobile,ts:x.ts});
    for(const x of ((await env.DB.prepare("SELECT code,kname,rname,mobile,district,taluka,ts FROM kp_reg WHERE status='pending'").all()).results||[])){const bk=await kpBlock(env,r,x.code);if(bk&&bk.startsWith(pf))rows.push({t:'K',code:x.code,lb:'केंद्र '+x.kname+' ('+x.taluka+')',name:x.rname,mobile:x.mobile,ts:x.ts})}
    return J({ok:1,n:rows.length,rows:b.c?[]:rows});
  }
  if(/^\/api\/o\/pq(list|do)$/.test(p)){
    await pqEns(env);const me=t.uname,isB=me==='BEO',isA=OAEO.includes(me),isT=!kp&&!isB&&!isA&&/^\d{2,6}$/.test(me);
    if(!kp&&!isB&&!isA&&!isT)return J({ok:1,rows:[],n:0});
    const inT=x=>x.role==='T'?ok.has(x.udise):x.role==='S'?ok.has(x.who):x.role==='K'?JK.includes(x.who):false;
    const nm={};ss.forEach(y=>nm[y.udise]=y.name||y.udise);
    if(p==='/api/o/pqlist'){
      const rs0=(await (kp?env.DB.prepare("SELECT * FROM pwq WHERE role IN ('T','S') AND code=? ORDER BY ts DESC LIMIT 100").bind(me):isT?env.DB.prepare("SELECT * FROM pwq ORDER BY ts DESC LIMIT 1500"):isA?env.DB.prepare("SELECT * FROM pwq WHERE role IN ('T','S') OR (role='K' AND who NOT IN ('BEO','AEO1','AEO2','AEO3')) ORDER BY ts DESC LIMIT 200"):env.DB.prepare("SELECT * FROM pwq WHERE NOT (role='K' AND who='BEO') ORDER BY ts DESC LIMIT 200")).all()).results||[];
      const rs=(isT||isB||isA)?rs0.filter(x=>inT(x)||(isB&&x.role==='K'&&OAEO.includes(x.who))).slice(0,200):rs0; // फक्त आपल्या कक्षेतील विनंत्या (तालुका/BEO/AEO)
      return J({ok:1,n:rs.length,rows:b.c?[]:rs.map(x=>pqRow(x,nm))});
    }
    const role=cl(b.role,1),who=cl(b.who,20),x=await env.DB.prepare('SELECT * FROM pwq WHERE role=? AND who=?').bind(role,who).first();
    if(!x||(kp&&!(x.code===me&&(role==='T'||role==='S')))||(isT&&!inT(x))||(isB&&role==='K'&&who==='BEO')||(isA&&role==='K'&&isOff(who)))return J({e:'na'},403);
    if(b.rej){await env.DB.prepare('DELETE FROM pwq WHERE role=? AND who=?').bind(role,who).run();return J({ok:1})}
    let pin='';
    if(role==='T'){if(!ok.has(x.udise))return J({e:'na'},403);pin=await tPin(env,who)}
    else if(role==='S'){if(!ok.has(who))return J({e:'na'},403);await slEnsure(env);await env.DB.batch([env.DB.prepare('DELETE FROM school_login WHERE udise=?').bind(who),env.DB.prepare('DELETE FROM pw_req WHERE udise=?').bind(who)])}
    else if(role==='K'){if(!isB&&!isA&&!isT)return J({e:'na'},403);await env.DB.prepare('DELETE FROM off_login WHERE uname=?').bind(who).run()}
    await env.DB.prepare('DELETE FROM pwq WHERE role=? AND who=?').bind(role,who).run();
    return J({ok:1,pin,mobile:x.mobile,name:x.name,role});
  }
  if(/^\/api\/o\/fm(save|list|res|del)$/.test(p)){
    await fmEns(env);const me=t.uname,isB=me==='BEO',lk='%,'+me+',%';
    if(!kp&&!isB)return J({e:'na'},403);
    if(p==='/api/o/fmsave'){
      const ti=cl(b.ti,120),qs=fmQs(b.qs);if(ti.length<2||!qs.length)return J({e:'ti'},400);
      const tt=b.t?1:0,ts2=b.s?1:0;if(!tt&&!ts2)return J({e:'to'},400);
      let cs=','+me+',';if(isB){const l=(Array.isArray(b.cens)?b.cens:[]).map(x=>cl(x,20)).filter(x=>CEN[x]);cs=l.length&&l.length<Object.keys(CEN).length?','+l.join(',')+',':''}
      let dl=0;if(/^\d{4}-\d{2}-\d{2}$/.test(b.dl||'')){dl=Date.parse(b.dl+'T23:59:59+05:30')||0}
      const r2=await env.DB.prepare('INSERT INTO fm_form(snd,ti,ds,qs,to_t,to_s,cens,dl,ts) VALUES(?,?,?,?,?,?,?,?,?)').bind(me,ti,cl(b.ds,1000),JSON.stringify(qs),tt,ts2,cs,dl,Date.now()).run();
      return J({ok:1,id:r2.meta&&r2.meta.last_row_id||0});
    }
    if(p==='/api/o/fmlist'){
      const rs=(await (kp?env.DB.prepare("SELECT * FROM fm_form WHERE snd=? OR (snd='BEO' AND (cens='' OR cens LIKE ?)) ORDER BY id DESC LIMIT 60").bind(me,lk):env.DB.prepare("SELECT * FROM fm_form WHERE snd=? ORDER BY id DESC LIMIT 60").bind(me)).all()).results||[];
      return J({ok:1,rows:rs.map(x=>({id:x.id,ti:x.ti,ts:x.ts,dl:x.dl,l:ntLab(x.snd),m:x.snd===me?1:0,t:x.to_t,s:x.to_s}))});
    }
    const id=parseInt(b.id)||0,x=await env.DB.prepare('SELECT * FROM fm_form WHERE id=?').bind(id).first();
    if(!x||!(x.snd===me||(kp&&x.snd==='BEO'&&(!x.cens||x.cens.includes(','+me+',')))))return J({e:'na'},403);
    if(p==='/api/o/fmdel'){if(x.snd!==me)return J({e:'na'},403);await env.DB.batch([env.DB.prepare('DELETE FROM fm_resp WHERE fid=?').bind(id),env.DB.prepare('DELETE FROM fm_form WHERE id=?').bind(id)]);return J({ok:1})}
    const rp={};((await env.DB.prepare('SELECT * FROM fm_resp WHERE fid=?').bind(id).all()).results||[]).forEach(y=>rp[y.who]=y);
    const inC=c=>!x.cens||x.cens.includes(','+c+',');const nm={},cd={};ss.forEach(y=>{nm[y.udise]=y.name||y.udise;cd[y.udise]=y.code});
    const sl=x.to_s?ss.filter(y=>inC(y.code)).map(y=>{const q=rp['S:'+y.udise];return [y.udise,y.name||y.udise,y.code,q?q.ts:0,q?JSON.parse(q.ans||'{}'):null]}):[];
    let tl=[];if(x.to_t){const ts=(await env.DB.prepare("SELECT shalarth,name,udise FROM teachers WHERE status='ok' ORDER BY name").all()).results||[];tl=ts.filter(y=>ok.has(y.udise)&&inC(cd[y.udise])).map(y=>{const q=rp['T:'+y.shalarth];return [y.shalarth,y.name,y.udise,nm[y.udise]||y.udise,cd[y.udise]||'',q?q.ts:0,q?JSON.parse(q.ans||'{}'):null]})}
    return J({ok:1,f:{id:x.id,ti:x.ti,ds:x.ds,qs:JSON.parse(x.qs||'[]'),dl:x.dl,ts:x.ts,m:x.snd===me?1:0,t:x.to_t,s:x.to_s},T:tl,S:sl});
  }
  if(/^\/api\/o\/n(send|list|read|stat)$/.test(p)){
    await ntEns(env);const me=t.uname,isB=me==='BEO',who='K:'+me,lk='%,'+me+',%';
    if(p==='/api/o/nsend'){
      if(!kp&&!isB)return J({e:'na'},403);
      const ti=cl(b.ti,120),bd=cl(b.bd,3000);if(ti.length<2)return J({e:'ti'},400);
      let tk=0,ts=1,cs='';
      if(isB){tk=b.kp?1:0;ts=b.sc?1:0;if(!tk&&!ts)return J({e:'to'},400);const l=(Array.isArray(b.cens)?b.cens:[]).map(x=>cl(x,20)).filter(x=>CEN[x]);cs=l.length&&l.length<Object.keys(CEN).length?','+l.join(',')+',':''}
      else cs=','+me+',';
      const r2=await env.DB.prepare('INSERT INTO nt_notice(snd,ti,bd,to_kp,to_sc,cens,ts) VALUES(?,?,?,?,?,?,?)').bind(me,ti,bd,tk,ts,cs,Date.now()).run();
      return J({ok:1,id:r2.meta&&r2.meta.last_row_id||0});
    }
    if(p==='/api/o/nlist'){
      if(!kp&&!isB)return J({ok:1,rows:[],un:0});
      const rs=(await (kp?env.DB.prepare("SELECT * FROM nt_notice WHERE snd=? OR (to_kp=1 AND (cens='' OR cens LIKE ?)) ORDER BY id DESC LIMIT 60").bind(me,lk):env.DB.prepare("SELECT * FROM nt_notice WHERE snd=? ORDER BY id DESC LIMIT 60").bind(me)).all()).results||[];
      const rd=new Set(((await env.DB.prepare('SELECT nid FROM nt_read WHERE who=?').bind(who).all()).results||[]).map(x=>x.nid));
      const rows=ntRows(rs,rd,me),un=rows.filter(x=>!x.m&&!x.r).length;
      return J({ok:1,un,rows:b.c?[]:rows});
    }
    if(p==='/api/o/nread'){
      const id=parseInt(b.id)||0;if(!kp)return J({ok:1});
      const x=await env.DB.prepare("SELECT id FROM nt_notice WHERE id=? AND to_kp=1 AND (cens='' OR cens LIKE ?)").bind(id,lk).first();
      if(x)await env.DB.prepare('INSERT OR IGNORE INTO nt_read(nid,who,ts) VALUES(?,?,?)').bind(id,who,Date.now()).run();
      return J({ok:1});
    }
    if(p==='/api/o/nstat'){
      const id=parseInt(b.id)||0,x=await env.DB.prepare('SELECT * FROM nt_notice WHERE id=? AND snd=?').bind(id,me).first();if(!x)return J({e:'na'},403);
      const rd={};((await env.DB.prepare('SELECT who,ts FROM nt_read WHERE nid=?').bind(id).all()).results||[]).forEach(y=>rd[y.who]=y.ts);
      const inC=c=>!x.cens||x.cens.includes(','+c+',');
      const kl=x.to_kp?Object.keys(CEN).filter(inC).sort((a,c)=>String(CEN[a]).localeCompare(String(CEN[c]))).map(c=>[c,CEN[c],rd['K:'+c]||0]):[];
      const sl=x.to_sc?ss.filter(y=>inC(y.code)).map(y=>[y.udise,y.name||y.udise,y.code,rd['S:'+y.udise]||0]):[];
      return J({ok:1,ti:x.ti,ts:x.ts,kp:kl,sc:sl});
    }
  }
  if(p==='/api/o/omrlist'){await omEns(env);
    const rs=(await env.DB.prepare('SELECT o.udise,o.pen,o.paper,o.st,o.sc,o.tot,o.sub,r.name n,r.cls c,r.div d FROM sch_omr o JOIN roster r ON r.pen=o.pen WHERE o.udise '+SW+' ORDER BY o.udise,r.cls,r.div,r.name').bind(...SA).all()).results||[];
    return J({ok:1,rows:rs.filter(x=>ok.has(x.udise)),sch:ss.map(x=>({u:x.udise,n:x.name||'',c:x.code}))})}
  if(p==='/api/o/fuelsum'){const {D,M}=await fuMap(env,r,SW,SA),used=D.ms.map(()=>new Set());Object.values(M).forEach(o=>Object.keys(o).forEach(mi=>used[mi].add(o[mi])));
    const rows=ss.map(x=>[x.udise,x.name||'',x.code,fuRow(D,M,x.udise).map(y=>[y.m,y.tot,y.ac])]);
    const un=kp?[]:[].concat(...D.ms.map((mo,mi)=>mo.rows.map((y,i)=>used[mi].has(i)?null:[mo.m,y[0],String(y[1]).slice(-4),y[3]]).filter(Boolean)));
    return J({ok:1,ms:D.ms.map(mo=>[mo.m,mo.p]),rows,un})}
  if(p==='/api/o/medset'){
    if(!kp)return J({e:'kp'},403);await schCols(env);
    const u=cl(b.udise,11).replace(/\D/g,''),AL=['मराठी','कन्नड','उर्दू','इंग्रजी','हिंदी','इतर'],ms=(Array.isArray(b.meds)?b.meds:[b.med]).map(x=>cl(x,12)).filter((x,i,a)=>AL.includes(x)&&a.indexOf(x)===i).slice(0,4);
    if(!ok.has(u)||!ms.length)return J({e:'arg'},400);
    const sm=[...new Set((Array.isArray(b.semi)?b.semi:[]).map(x=>parseInt(x)).filter(x=>x>=1&&x<=10))].sort((a,c)=>a-c);
    await env.DB.batch([env.DB.prepare('INSERT OR IGNORE INTO schools(udise,name) VALUES(?,?)').bind(u,''),env.DB.prepare('UPDATE schools SET med=? WHERE udise=?').bind(ms.join(','),u),sm.length?cfgUp(env,'semi:'+u,JSON.stringify(sm)):env.DB.prepare('DELETE FROM cfg WHERE k=?').bind('semi:'+u)]);return J({ok:1})}
  if(p==='/api/o/hmlist'||p==='/api/o/hmt'||p==='/api/o/hmset'){
    if(!kp)return J({e:'kp'},403);
    if(p==='/api/o/hmlist'){
      const hs={},tn={},mg=new Set();
      ((await env.DB.prepare("SELECT k,v FROM cfg WHERE k LIKE 'hm:%'").all()).results||[]).forEach(x=>{hs[x.k.slice(3)]=x.v});
      ((await env.DB.prepare("SELECT k FROM cfg WHERE k LIKE 'hmm:%'").all()).results||[]).forEach(x=>mg.add(x.k.slice(4)));
      ((await env.DB.prepare("SELECT udise,COUNT(*) n FROM teachers WHERE status='ok' GROUP BY udise").all()).results||[]).forEach(x=>{tn[x.udise]=x.n});
      return J({ok:1,rows:ss.map(x=>({u:x.udise,nm:x.name||x.udise,hm:hs[x.udise]||'',n:tn[x.udise]||0,m:mg.has(x.udise)?1:0}))})}
    const u=cl(b.udise,11).replace(/\D/g,'');if(!ok.has(u))return J({e:'auth'},403);
    if(p==='/api/o/hmt'){
      const ts=((await env.DB.prepare("SELECT shalarth sh,name n,mobile m FROM teachers WHERE udise=? AND status='ok' ORDER BY name").bind(u).all()).results||[]),h=await env.DB.prepare('SELECT v FROM cfg WHERE k=?').bind('hmt:'+u).first();
      return J({ok:1,rows:ts,hmt:h?h.v:''})}
    const sh=cl(b.sh,20).toUpperCase(),t2=await env.DB.prepare("SELECT name FROM teachers WHERE shalarth=? AND udise=? AND status='ok'").bind(sh,u).first();if(!t2)return J({e:'nf'},404);
    await env.DB.batch([cfgUp(env,'hm:'+u,t2.name),cfgUp(env,'hmt:'+u,sh),cfgUp(env,'hmm:'+u,'1')]);
    return J({ok:1,name:t2.name})}
  if(p==='/api/o/mdm'||p==='/api/o/mdmsave'||p==='/api/o/mdmfwd'||p==='/api/o/mdmrej'){
    await mdmEns(env);
    const mon=cl(b.mon,7);if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(mon))return J({e:'mon'},400);
    if(p==='/api/o/mdmsave'){
      if(!kp)return J({e:'kp'},403);const st=[],now=new Date().toISOString();
      const lk=new Set((await env.DB.prepare("SELECT udise FROM mdm WHERE mon=? AND st='F'").bind(mon).all()).results.map(x=>x.udise)),skip=[];
      for(const x of (Array.isArray(b.rows)?b.rows:[]).slice(0,80)){const u=cl(x&&x.u,11);if(!ok.has(u)||!Array.isArray(x.d))continue;if(lk.has(u)){skip.push(u);continue}st.push(mdmUp(env,mon,u,x.d,now))}
      if(st.length)await env.DB.batch(st);
      return J({ok:1,n:st.length,skip,up:now});
    }
    if(p==='/api/o/mdmfwd'||p==='/api/o/mdmrej'){
      if(!kp)return J({e:'kp'},403);const u=cl(b.su,11);if(!ok.has(u))return J({e:'nf'},404); /* b.u हा लॉगिन आयडी असतो, म्हणून शाळा su */
      if(p==='/api/o/mdmfwd'){const q=await mdmFwd(env,mon,u,t.uname,cl(b.up,30));return J(q,q.ok?200:400)}
      const why=cl(b.reason,200);if(why.length<2)return J({e:'reason'},400);
      const x=await env.DB.prepare("SELECT d FROM mdm WHERE mon=? AND udise=? AND st='F'").bind(mon,u).first();if(!x)return J({e:'nf'},404);
      await env.DB.batch([env.DB.prepare("UPDATE mdm SET st='R',rr=? WHERE mon=? AND udise=?").bind(why,mon,u),
        env.DB.prepare('INSERT INTO mdm_log(mon,udise,act,by,reason,d,at) VALUES(?,?,?,?,?,?,?)').bind(mon,u,'R',t.uname,why,x.d,new Date().toISOString())]);
      return J({ok:1});
    }
    const rw=(await env.DB.prepare('SELECT udise,d,up,st,sat,rr FROM mdm WHERE mon=?').bind(mon).all()).results,rows={},up={},sts={},sat={},rr={};
    rw.forEach(x=>{if(!ok.has(x.udise))return;try{rows[x.udise]=JSON.parse(x.d);up[x.udise]=x.up;sts[x.udise]=x.st||'';sat[x.udise]=x.sat||'';rr[x.udise]=x.rr||''}catch(e){}});
    const o={ok:1,mon,sch:ss.map(x=>({u:x.udise,nm:x.name||'',c:x.code})),rows,up,st:sts,sat,rr};
    if(kp){o.prev=await mdmPrev(env,mon,ok);o.auto=await mdmAuto(env,mon,ok)}
    return J(o);
  }
  if(p==='/api/o/prop'||p==='/api/o/propimg'){
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS sch_prop(udise TEXT, kind INTEGER, img TEXT, upd TEXT, PRIMARY KEY(udise,kind))").run();
    if(p==='/api/o/propimg'){const id=Math.floor(Number(b.id))||0,kd=id%10,u=String(Math.floor(id/10));if(!ok.has(u)||(kd!==1&&kd!==2))return J({e:'nf'},404);const x=await env.DB.prepare('SELECT img FROM sch_prop WHERE udise=? AND kind=?').bind(u,kd).first();return phGet(env,x&&x.img,'prop/'+u+'/',b.n)}
    const rs=(await env.DB.prepare('SELECT udise,kind,img,upd FROM sch_prop WHERE udise '+SW).bind(...SA).all()).results||[],m={};
    rs.forEach(x=>{if(ok.has(x.udise)&&phN(x.img))(m[x.udise]=m[x.udise]||{})[x.kind]={n:phN(x.img),upd:x.upd}});
    return J({ok:1,rows:ss.map(x=>({u:x.udise,sc:x.name||'',c:x.code,a:m[x.udise]&&m[x.udise][1]||null,b:m[x.udise]&&m[x.udise][2]||null}))});
  }
  if(p==='/api/o/lv'||p==='/api/o/lvimg'){
    await lvEns(env);
    if(p==='/api/o/lvimg'){const x=await env.DB.prepare('SELECT udise,img FROM sch_lv WHERE id=?').bind(parseInt(b.id)||0).first();if(!x||!ok.has(x.udise))return J({e:'nf'},404);return phGet(env,x.img,'lv/'+x.udise+'/',b.n)}
    const mon=/^\d{4}-(0[1-9]|1[0-2])$/.test(cl(b.mon,7))?cl(b.mon,7):'';
    const rs=(await env.DB.prepare('SELECT l.id,l.udise,l.shalarth sh,l.tname tn,l.typ,l.fd,l.td,l.days,l.rm,l.img,l.upd,s.name sc FROM sch_lv l LEFT JOIN schools s ON s.udise=l.udise WHERE l.udise '+SW+(mon?' AND l.fd<=? AND l.td>=?':'')+' ORDER BY l.fd DESC,l.id DESC LIMIT 3000').bind(...SA,...(mon?[mon+'-31',mon+'-01']:[])).all()).results;
    const cm={},nm={};ss.forEach(x=>{cm[x.udise]=x.code;nm[x.udise]=x.name||''});
    /* HM मंजुरी प्रलंबित अर्ज फक्त केंद्रप्रमुखांना */
    const pend=kp?(await env.DB.prepare("SELECT udise,tname tn,typ,fd,td,days,reason rm FROM tch_leave WHERE st='F' AND udise "+SW+(mon?' AND fd<=? AND td>=?':'')+' ORDER BY fd').bind(...SA,...(mon?[mon+'-31',mon+'-01']:[])).all()).results.filter(x=>ok.has(x.udise)).map(x=>({...x,c:cm[x.udise],sc:nm[x.udise]})):[];
    return J({ok:1,pend,rows:rs.filter(x=>ok.has(x.udise)).map(x=>({id:x.id,u:x.udise,sc:x.sc||'',c:cm[x.udise],sh:x.sh,tn:x.tn,typ:x.typ,fd:x.fd,td:x.td,days:x.days,rm:x.rm,n:phN(x.img),upd:x.upd}))});
  }
  if(p==='/api/o/vpget'||p==='/api/o/vpsave'){
    // भेट नियोजन: KP आपल्या केंद्राचे गट (k='cfg') व महिन्याचे नियोजन (k='m:YYYY-MM') साठवतो
    if(!kp)return J({e:'kp'},403);
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS kp_vplan(code TEXT, k TEXT, data TEXT, upd TEXT, PRIMARY KEY(code,k))").run();
    const k=cl(b.k,12);if(!/^(cfg|m:\d{4}-(0[1-9]|1[0-2]))$/.test(k))return J({e:'arg'},400);
    if(p==='/api/o/vpget'){const x=await env.DB.prepare('SELECT data FROM kp_vplan WHERE code=? AND k=?').bind(t.uname,k).first();return J({ok:1,data:x?x.data:null})}
    const d=typeof b.data==='string'?b.data:'';if(!d||d.length>60000)return J({e:'arg'},400);
    try{JSON.parse(d)}catch(e){return J({e:'arg'},400)}
    await env.DB.prepare('INSERT INTO kp_vplan(code,k,data,upd) VALUES(?,?,?,?) ON CONFLICT(code,k) DO UPDATE SET data=excluded.data,upd=excluded.upd').bind(t.uname,k,d,new Date().toISOString()).run();
    return J({ok:1});
  }
  if(/^\/api\/o\/pr(list|get|save|del|mark|kp|sig)$/.test(p)){
    // शिक्षण परिषद: फक्त KP आपल्या केंद्राची परिषद ठरवतो / उपस्थिती पाहतो
    if(!kp)return J({e:'kp'},403);await prEns(env);
    const own=async id=>await env.DB.prepare('SELECT * FROM kp_pr WHERE id=? AND code=?').bind(parseInt(id)||0,t.uname).first();
    const roster=async()=>(await env.DB.prepare("SELECT t.shalarth sh,t.name n,t.udise u,s.name sc FROM teachers t LEFT JOIN schools s ON s.udise=t.udise WHERE t.status='ok' AND t.udise "+SW+" ORDER BY t.udise,t.name").bind(...SA).all()).results.filter(x=>ok.has(x.u));
    if(p==='/api/o/prlist'){
      const rs=(await env.DB.prepare('SELECT p.id,p.dt,p.tf,p.tt,p.place,p.st,(SELECT COUNT(*) FROM kp_pr_att a WHERE a.pid=p.id AND a.who<>\'KP\') n FROM kp_pr p WHERE p.code=? ORDER BY p.dt DESC,p.id DESC LIMIT 36').bind(t.uname).all()).results;
      return J({ok:1,rows:rs,tot:(await roster()).length,today:prIst().dt});
    }
    if(p==='/api/o/prsave'){
      const dt=cl(b.dt,10),tf=cl(b.tf,5),tt=cl(b.tt,5),place=cl(b.place,80),agenda=cl(b.agenda,1500),minutes=cl(b.minutes,3000),st=b.st==='closed'?'closed':'open',ll=prLL(b.lat,b.lng);
      let rad=parseInt(b.rad)||300;rad=Math.max(50,Math.min(2000,rad));let ud=cl(b.udise,11).replace(/\D/g,'');
      if(!/^\d{4}-\d{2}-\d{2}$/.test(dt)||prMin(tf)<0||prMin(tt)<=prMin(tf)||!place)return J({e:'arg'},400);
      if(!ll)return J({e:'loc'},400);
      if(ud&&!ok.has(ud))ud='';
      const id=parseInt(b.id)||0,x=id?await own(id):null;if(id&&!x)return J({e:'nf'},404);
      const now=new Date().toISOString();let did=x?x.did:null,nid=id;
      if(st==='closed'&&!did){
        await lvEns(env);const n=(await env.DB.prepare("SELECT COUNT(*) c FROM kp_pr_att WHERE pid=? AND who<>'KP'").bind(id||0).first()).c,tot=(await roster()).length,sc=ud?ss.find(z=>z.udise===ud):null;
        const rm='शिक्षण परिषद – उपस्थित शिक्षक '+n+'/'+tot+'. ठिकाण: '+place+(agenda?'. विषय: '+agenda.slice(0,300):'');
        const di=await env.DB.prepare('INSERT INTO kp_diary(code,dt,kind,place,udise,pn,rm,img,upd) VALUES(?,?,?,?,?,?,?,?,?)').bind(t.uname,dt,'केंद्र परिषद',ud?'शाळा':'इतर',ud,(sc&&sc.name)||'',rm,'[]',now).run();
        did=di.meta&&di.meta.last_row_id||null}
      if(id)await env.DB.prepare('UPDATE kp_pr SET dt=?,tf=?,tt=?,place=?,udise=?,lat=?,lng=?,rad=?,agenda=?,minutes=?,st=?,did=?,upd=? WHERE id=? AND code=?').bind(dt,tf,tt,place,ud,ll[0],ll[1],rad,agenda,minutes,st,did,now,id,t.uname).run();
      else{
        if((await env.DB.prepare('SELECT COUNT(*) c FROM kp_pr WHERE code=?').bind(t.uname).first()).c>=300)return J({e:'max'},400);
        const ins=await env.DB.prepare('INSERT INTO kp_pr(code,dt,tf,tt,place,udise,lat,lng,rad,agenda,minutes,st,did,upd) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)').bind(t.uname,dt,tf,tt,place,ud,ll[0],ll[1],rad,agenda,minutes,st,did,now).run();nid=ins.meta&&ins.meta.last_row_id}
      return J({ok:1,id:nid});
    }
    const x=await own(b.id);if(!x)return J({e:'nf'},404);
    if(p==='/api/o/prget'){
      const at=(await env.DB.prepare('SELECT who w,name n,mode m,ts,dist d,acc a,(sign IS NOT NULL AND sign<>\'\') s FROM kp_pr_att WHERE pid=?').bind(x.id).all()).results;
      return J({ok:1,p:{id:x.id,dt:x.dt,tf:x.tf,tt:x.tt,place:x.place,udise:x.udise,lat:x.lat,lng:x.lng,rad:x.rad,agenda:x.agenda||'',minutes:x.minutes||'',st:x.st},ros:await roster(),at,today:prIst().dt});
    }
    if(p==='/api/o/prsig'){
      const at=(await env.DB.prepare("SELECT who,sign FROM kp_pr_att WHERE pid=? AND sign IS NOT NULL AND sign<>''").bind(x.id).all()).results,o={};at.forEach(z=>o[z.who]=z.sign);
      return J({ok:1,sig:o});
    }
    if(p==='/api/o/prdel'){
      await env.DB.batch([env.DB.prepare('DELETE FROM kp_pr_att WHERE pid=?').bind(x.id),env.DB.prepare('DELETE FROM kp_pr WHERE id=? AND code=?').bind(x.id,t.uname)]);
      return J({ok:1});
    }
    if(p==='/api/o/prmark'){
      // KP स्वतः पाहून शिक्षकाची उपस्थिती नोंदवतो / काढतो (शिक्षकाने स्वतः केलेली सही मोडत नाही)
      const sh=cl(b.sh,20).toUpperCase().replace(/\s/g,''),tc=(await roster()).find(z=>String(z.sh).toUpperCase()===sh);if(!tc)return J({e:'na'},403);
      if(!b.on){await env.DB.prepare('DELETE FROM kp_pr_att WHERE pid=? AND who=?').bind(x.id,tc.sh).run();return J({ok:1})}
      const tsg=b.sign?prSign(b.sign):null;if(b.sign&&!tsg)return J({e:'sign'},400);
      if(tsg)await env.DB.prepare("INSERT INTO kp_pr_att(pid,who,name,udise,mode,ts,sign) VALUES(?,?,?,?,'kp',?,?) ON CONFLICT(pid,who) DO UPDATE SET sign=excluded.sign WHERE kp_pr_att.mode='kp'").bind(x.id,tc.sh,tc.n,tc.u,new Date().toISOString(),tsg).run();
      else await env.DB.prepare("INSERT INTO kp_pr_att(pid,who,name,udise,mode,ts) VALUES(?,?,?,?,'kp',?) ON CONFLICT(pid,who) DO NOTHING").bind(x.id,tc.sh,tc.n,tc.u,new Date().toISOString()).run();
      return J({ok:1});
    }
    if(p==='/api/o/prkp'){
      // केंद्रप्रमुखाची स्वतःची उपस्थिती (सही व GPS ऐच्छिक; अंतर फक्त नोंदीसाठी)
      if(b.off){await env.DB.prepare("DELETE FROM kp_pr_att WHERE pid=? AND who='KP'").bind(x.id).run();return J({ok:1})}
      const sg=prSign(b.sign),ll=prLL(b.lat,b.lng),acc=Math.max(0,parseInt(b.acc)||0),dist=ll?prHav(ll[0],ll[1],x.lat,x.lng):null;
      const kr=await env.DB.prepare('SELECT rname,kname FROM kp_reg WHERE code=?').bind(t.uname).first().catch(()=>null),nm=cl((kr&&(kr.rname||kr.kname))||'केंद्रप्रमुख',100);
      await env.DB.prepare("INSERT OR REPLACE INTO kp_pr_att(pid,who,name,udise,mode,ts,lat,lng,acc,dist,sign) VALUES(?,'KP',?,'','self',?,?,?,?,?,?)").bind(x.id,nm,new Date().toISOString(),ll?ll[0]:null,ll?ll[1]:null,ll?acc:null,dist,sg||null).run();
      return J({ok:1});
    }
  }
  if(p==='/api/o/dy'||p==='/api/o/dysave'||p==='/api/o/dydel'||p==='/api/o/dyimg'){
    await lvEns(env);const codes=new Set(ss.map(x=>x.code));
    const own=async id=>{const x=await env.DB.prepare('SELECT * FROM kp_diary WHERE id=?').bind(parseInt(id)||0).first();return x&&(kp?x.code===t.uname:codes.has(x.code))?x:null};
    if(p==='/api/o/dyimg'){const x=await own(b.id);return x?phGet(env,x.img,'dy/'+x.code+'/',b.n):J({e:'nf'},404)}
    if(p==='/api/o/dydel'){if(!kp)return J({e:'kp'},403);const x=await own(b.id);if(x){await phDel(env,x.img,'dy/'+x.code+'/');await env.DB.prepare('DELETE FROM kp_diary WHERE id=?').bind(x.id).run()}return J({ok:1})}
    if(p==='/api/o/dysave'){
      if(!kp)return J({e:'kp'},403);const dt=cl(b.dt,10),kind=cl(b.kind,40),place=cl(b.place,40),rm=cl(b.rm,1500);let pn=cl(b.pn,100),ud=cl(b.udise,11).replace(/\D/g,'');
      if(!/^\d{4}-\d{2}-\d{2}$/.test(dt)||!kind||!place||rm.length<2)return J({e:'arg'},400);
      if(ud){if(!ok.has(ud))return J({e:'na'},403);const sc=ss.find(x=>x.udise===ud);pn=(sc&&sc.name)||pn}
      let id=parseInt(b.id)||0,old=[];if(id){const x=await own(id);if(!x)return J({e:'nf'},404);try{old=JSON.parse(x.img||'[]')}catch(e){}}
      else if((await env.DB.prepare('SELECT COUNT(*) c FROM kp_diary WHERE code=?').bind(t.uname).first()).c>=3000)return J({e:'max'},400);
      const ph=await phPut(env,b.imgs,'dy/'+t.uname+'/'+Date.now().toString(36)+'-',old);if(ph.e)return J({e:ph.e},400);const now=new Date().toISOString();
      if(id)await env.DB.prepare('UPDATE kp_diary SET dt=?,kind=?,place=?,udise=?,pn=?,rm=?,img=?,upd=? WHERE id=? AND code=?').bind(dt,kind,place,ud,pn,rm,JSON.stringify(ph.keys),now,id,t.uname).run();
      else await env.DB.prepare('INSERT INTO kp_diary(code,dt,kind,place,udise,pn,rm,img,upd) VALUES(?,?,?,?,?,?,?,?,?)').bind(t.uname,dt,kind,place,ud,pn,rm,JSON.stringify(ph.keys),now).run();
      return J({ok:1});
    }
    const mon=/^\d{4}-(0[1-9]|1[0-2])$/.test(cl(b.mon,7))?cl(b.mon,7):'',cf=cl(b.c,20);
    let q='SELECT id,code,dt,kind,place,udise,pn,rm,img,upd FROM kp_diary WHERE 1=1',pr=[];
    if(kp){q+=' AND code=?';pr.push(t.uname)}else if(cf&&codes.has(cf)){q+=' AND code=?';pr.push(cf)}
    if(mon){q+=' AND dt>=? AND dt<=?';pr.push(mon+'-01',mon+'-31')}
    q+=' ORDER BY dt DESC,id DESC LIMIT 1500';
    const rs=(await env.DB.prepare(q).bind(...pr).all()).results;
    return J({ok:1,rows:rs.filter(x=>codes.has(x.code)).map(x=>({id:x.id,c:x.code,dt:x.dt,kind:x.kind,place:x.place,u:x.udise,pn:x.pn,rm:x.rm,n:phN(x.img),upd:x.upd}))});
  }
  if(p==='/api/o/geo'||p==='/api/o/geoset'){
    // शाळांचे स्थान (GPS): KP आपल्या केंद्रातील शाळांचे, BEO/AEO सर्वांचे. नोंद KP, BEO किंवा शाळा (मुख्याध्यापक) करू शकतात; नवी नोंद जुनीची जागा घेते.
    await geoEns(env);await vsEns(env);
    if(p==='/api/o/geoset'){const u=cl(b.udise,11).replace(/\D/g,''),g=geoClean(b);if(!ok.has(u)||!g)return J({e:'arg'},400);await geoPut(env,u,g,kp?'KP':'BEO');return J({ok:1})}
    const gs=(await env.DB.prepare('SELECT udise,lat,lng,acc,by,upd FROM sch_geo WHERE udise '+SW).bind(...SA).all()).results||[],G={};gs.forEach(x=>G[x.udise]=x);
    const n=new Date(Date.now()+19800000),y=n.getUTCMonth()>=5?n.getUTCFullYear():n.getUTCFullYear()-1,mo=n.toISOString().slice(0,7);
    const vr=(await env.DB.prepare("SELECT udise,dt FROM kp_visit WHERE st='Final' AND dt>=? AND udise "+SW).bind(y+'-06-01',...SA).all()).results||[],V={};
    vr.forEach(x=>{const o=V[x.udise]=V[x.udise]||{l:'',y:0,m:0};if(x.dt>o.l)o.l=x.dt;o.y++;if(x.dt.slice(0,7)===mo)o.m++});
    return J({ok:1,mo,rows:ss.map(x=>{const g=G[x.udise],v=V[x.udise]||{l:'',y:0,m:0};return{u:x.udise,n:x.name||x.udise,c:x.code,lat:g?g.lat:null,lng:g?g.lng:null,acc:g?g.acc:null,by:g?g.by:'',up:g?g.upd:'',lv:v.l,vy:v.y,vm:v.m}})});
  }
  if(p==='/api/o/vs'||p==='/api/o/vsget'||p==='/api/o/vsctx'||p==='/api/o/vssave'||p==='/api/o/vsdel'||p==='/api/o/vsimg'){
    // शाळा भेट फॉर्म: KP आपल्या केंद्रातील शाळा, BEO सर्व शाळा. नोंद फक्त भरणारा बदलू/काढू शकतो; अंतिम (Final) नोंदी KP/BEO दोघे पाहतात, मसुदा फक्त भरणारा.
    await vsEns(env);const SC={};ss.forEach(x=>SC[x.udise]=x);
    const own=x=>!!x&&x.code===t.uname,vis=x=>!!x&&ok.has(x.udise)&&(x.st==='Final'||own(x)),byId=id=>env.DB.prepare('SELECT * FROM kp_visit WHERE id=?').bind(parseInt(id)||0).first();
    if(p==='/api/o/vsimg'){const x=await byId(b.id);return vis(x)?phGet(env,x.img,'vs/'+x.code+'/',b.n):J({e:'nf'},404)}
    if(p==='/api/o/vsdel'){const x=await byId(b.id);if(own(x)){await phDel(env,x.img,'vs/'+x.code+'/');await env.DB.prepare('DELETE FROM kp_visit WHERE id=?').bind(x.id).run()}return J({ok:1})}
    if(p==='/api/o/vsget'){const x=await byId(b.id);if(!vis(x))return J({e:'nf'},404);let d={};try{d=JSON.parse(x.data||'{}')}catch(e){}
      return J({ok:1,v:{id:x.id,c:x.code,u:x.udise,sc:(SC[x.udise]||{}).name||'',k:(SC[x.udise]||{}).code||'',dt:x.dt,tin:x.tin,tout:x.tout,vt:x.vt,st:x.st,score:x.score,g:x.grade,n:phN(x.img),mine:own(x)?1:0,d}})}
    if(p==='/api/o/vsctx'){
      const u=cl(b.udise,11).replace(/\D/g,'');if(!ok.has(u))return J({e:'na'},403);
      const dt=/^\d{4}-\d{2}-\d{2}$/.test(cl(b.dt,10))?cl(b.dt,10):istDay();await lvEns(env);await pmEnsure(env);
      const [tc,ro,lv,pm,pv,tl]=await Promise.all([
        env.DB.prepare("SELECT shalarth sh,name n FROM teachers WHERE udise=? AND status='ok' ORDER BY name").bind(u).all(),
        env.DB.prepare('SELECT pen p,cls c,div v,name n,med FROM roster WHERE udise=? ORDER BY cls,div,name').bind(u).all(),
        env.DB.prepare('SELECT shalarth sh,tname n,typ,fd,td FROM sch_lv WHERE udise=? AND fd<=? AND td>=?').bind(u,dt,dt).all().catch(()=>({results:[]})),
        env.DB.prepare('SELECT menu,p15,p68,cooked FROM pm_daily WHERE udise=? AND date=?').bind(u,dt).first().catch(()=>null),
        env.DB.prepare("SELECT dt,data FROM kp_visit WHERE udise=? AND dt<? AND st='Final' AND COALESCE(json_extract(data,'$.fu'),'')<>'' ORDER BY dt DESC,id DESC LIMIT 1").bind(u,dt).first(),
        env.DB.prepare('SELECT t.shalarth sh,c.cls c,c.div v FROM tclasses c JOIN teachers t ON t.id=c.tid WHERE c.udise=?').bind(u).all().catch(()=>({results:[]}))]);
      let prev=null;if(pv){try{const d=JSON.parse(pv.data||'{}');prev={dt:pv.dt,fu:cl(d.fu,600),fd:cl(d.fd,10)}}catch(e){}}
      const tcl={};(tl.results||[]).forEach(x=>{(tcl[x.sh]=tcl[x.sh]||[]).push(x.c+'|'+(x.v||''))});
      let rb=null;try{await rbEns(env);const r=await env.DB.prepare('SELECT data FROM sch_rbook WHERE udise=?').bind(u).first();if(r)rb=(JSON.parse(r.data||'{}').k)||null}catch(e){}
      return J({ok:1,dt,tc:tc.results||[],ro:ro.results||[],lv:lv.results||[],pm:pm||null,prev,tcl,rb});
    }
    if(p==='/api/o/vssave'){
      const u=cl(b.udise,11).replace(/\D/g,''),dt=cl(b.dt,10),tin=cl(b.tin,5),tout=cl(b.tout,5),vt=cl(b.vt,30);
      if(!ok.has(u)||!/^\d{4}-\d{2}-\d{2}$/.test(dt)||dt>istDay())return J({e:'arg'},400);
      const dd=b.d&&typeof b.d==='object'&&!Array.isArray(b.d)?b.d:{};await geoEns(env);if(Array.isArray(dd.tc))dd.tc.forEach(t=>{if(t&&t.sig&&!(typeof t.sig==='string'&&t.sig.length<=60000&&/^data:image\/png;base64,[A-Za-z0-9+\/=]+$/.test(t.sig)))delete t.sig});{const g=geoClean(dd.geo);if(g){const sg=await env.DB.prepare('SELECT lat,lng FROM sch_geo WHERE udise=?').bind(u).first();dd.geo={lat:g.lat,lng:g.lng,acc:g.acc,ts:cl(dd.geo.ts,30)};if(sg)dd.gd=geoDist(sg,g);else delete dd.gd}else{delete dd.geo;delete dd.gd}}const dj=JSON.stringify(dd);if(dj.length>200000)return J({e:'big'},400);
      let id=parseInt(b.id)||0,old=[];
      if(id){const x=await byId(id);if(!own(x))return J({e:'nf'},404);try{old=JSON.parse(x.img||'[]')}catch(e){}}
      else if((await env.DB.prepare('SELECT COUNT(*) c FROM kp_visit WHERE code=?').bind(t.uname).first()).c>=3000)return J({e:'max'},400);
      const ph=await phPut(env,b.imgs,'vs/'+t.uname+'/'+Date.now().toString(36)+'-',old);if(ph.e)return J({e:ph.e},400);
      const sc=Math.max(0,Math.min(100,Math.round(Number(b.score))||0)),g=['A','B','C','D'].includes(b.g)?b.g:'',st=b.final?'Final':'Draft',now=new Date().toISOString();
      if(id)await env.DB.prepare('UPDATE kp_visit SET udise=?,dt=?,tin=?,tout=?,vt=?,data=?,img=?,score=?,grade=?,st=?,upd=? WHERE id=? AND code=?').bind(u,dt,tin,tout,vt,dj,JSON.stringify(ph.keys),sc,g,st,now,id,t.uname).run();
      else{const r=await env.DB.prepare('INSERT INTO kp_visit(code,udise,dt,tin,tout,vt,data,img,score,grade,st,upd) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)').bind(t.uname,u,dt,tin,tout,vt,dj,JSON.stringify(ph.keys),sc,g,st,now).run();id=r.meta.last_row_id}
      return J({ok:1,id});
    }
    const mo=cl(b.mon,7),cf=cl(b.c,20),uf=cl(b.udise,11).replace(/\D/g,'');
    let q="SELECT id,code,udise,dt,tin,tout,vt,score,grade,st,img FROM kp_visit WHERE (st='Final' OR code=?)",pr=[t.uname];
    if(mo==='Y'){const n=new Date(Date.now()+19800000),y=n.getUTCMonth()>=5?n.getUTCFullYear():n.getUTCFullYear()-1;q+=' AND dt>=?';pr.push(y+'-06-01')}
    else if(/^\d{4}-(0[1-9]|1[0-2])$/.test(mo)){q+=' AND dt>=? AND dt<=?';pr.push(mo+'-01',mo+'-31')}
    if(uf){q+=' AND udise=?';pr.push(uf)}
    q+=' ORDER BY dt DESC,id DESC LIMIT 3000';
    const rs=(await env.DB.prepare(q).bind(...pr).all()).results.filter(x=>ok.has(x.udise)&&(!cf||(SC[x.udise]||{}).code===cf));
    return J({ok:1,rows:rs.map(x=>({id:x.id,c:x.code,u:x.udise,sc:(SC[x.udise]||{}).name||'',k:(SC[x.udise]||{}).code||'',dt:x.dt,tin:x.tin,tout:x.tout,vt:x.vt,score:x.score,g:x.grade,st:x.st,n:phN(x.img),mine:own(x)?1:0}))});
  }
  if(p==='/api/o/tstat'){ // शिक्षक टॅब: लिंग, प्रकार, माध्यम, जन्मतारीख, सेवानिवृत्ती + या महिन्यातील रजा
    const mon=new Date(Date.now()+19800000).toISOString().slice(0,7),ck='tst2:'+SK+':'+mon;{const dh=await dcGet(env,ck,b.fr);if(dh)return J(dh)}
    await Promise.all([slEnsure(env),lvEns(env)]).catch(()=>{});const q=(s,a)=>env.DB.prepare(s).bind(...a).all().then(x=>x.results||[]).catch(()=>[]);
    const jx=k=>"json_extract(i.data,'$.\""+k+"\"')";
    const [rs,lv]=await Promise.all([q("SELECT t.shalarth sh,t.udise u,"+jx('लिंग')+" g,"+jx('शिक्षक प्रकार')+" ty,"+jx('अध्यापनाचे माध्यम')+" md,"+jx('जन्मतारीख')+" dob,"+jx('प्रथम नियुक्ती दिनांक')+" fa,"+RTX+" rt FROM teachers t LEFT JOIN tch_info i ON i.shalarth=t.shalarth WHERE t.udise "+SW,SA),
      q("SELECT udise u,shalarth sh,tname n,typ,fd,td,days FROM sch_lv WHERE fd<=? AND td>=? AND udise "+SW+" ORDER BY fd",[mon+'-31',mon+'-01',...SA])]);
    const out={ok:1,mon,rows:rs.filter(x=>ok.has(x.u)),lv:lv.filter(x=>ok.has(x.u))};await dcPut(env,ck,out,1800000);return J(out);
  }
  if(p==='/api/o/sprof'){ // शाळा प्रोफाइल: मुख्याध्यापक, शिक्षक, वर्गनिहाय पट, भेटी, पोषण आहार
    const u=String(b.udise||'').replace(/\D/g,'').slice(0,11);if(!ok.has(u))return J({e:'na'},403);
    await Promise.all([vsEns(env),mdmEns(env)]).catch(()=>{});const q=(s,...a)=>env.DB.prepare(s).bind(...a).all().then(x=>x.results||[]).catch(()=>[]);
    const [hm,tc,pt,vs,md]=await Promise.all([q("SELECT k,v FROM cfg WHERE k IN (?,?)",'hm:'+u,'hmt:'+u),
      q("SELECT shalarth sh,name n,mobile m,status st FROM teachers WHERE udise=? ORDER BY name",u),
      q("SELECT r.cls c,COUNT(*) n,SUM(CASE WHEN i.gender='M' THEN 1 ELSE 0 END) m,SUM(CASE WHEN i.gender='F' THEN 1 ELSE 0 END) f FROM roster r LEFT JOIN sinfo i ON i.pen=r.pen WHERE r.udise=? GROUP BY r.cls ORDER BY CAST(r.cls AS INTEGER)",u),
      q("SELECT dt,vt,grade,code FROM kp_visit WHERE udise=? AND st='Final' ORDER BY dt DESC LIMIT 5",u),
      q("SELECT mon FROM mdm WHERE udise=? ORDER BY mon DESC LIMIT 6",u)]);
    const H={};hm.forEach(x=>H[x.k.split(':')[0]]=x.v);const hs=H.hmt||'',ht=tc.find(x=>x.sh===hs);
    return J({ok:1,hm:H.hm||'',hmm:ht?ht.m:'',tc,pt,vs,md:md.map(x=>x.mon)});
  }
  if(p==='/api/o/ovw'){ // तालुका आढावा: केंद्रनिहाय या महिन्याचे काम
    const mon=/^\d{4}-\d{2}$/.test(b.mon||'')?b.mon:new Date(Date.now()+19800000).toISOString().slice(0,7),ck='ovw:'+SK+':'+mon;{const dh=await dcGet(env,ck,b.fr);if(dh)return J(dh)}
    await Promise.all([slEnsure(env),lvEns(env),vsEns(env),mdmEns(env),schCols(env)]).catch(()=>{});
    const cm={};ss.forEach(x=>cm[x.udise]=x.code);const q=(sql,a)=>env.DB.prepare(sql).bind(...a).all().then(x=>x.results||[]).catch(()=>[]);
    const [tc,vs,lv,md,dy,me]=await Promise.all([
      q("SELECT udise,COUNT(*) n,SUM(CASE WHEN status='ok' THEN 0 ELSE 1 END) pe FROM teachers WHERE udise "+SW+" GROUP BY udise",SA),
      q("SELECT code,COUNT(*) n,COUNT(DISTINCT udise) s FROM kp_visit WHERE dt LIKE ? AND code IN "+CQ+" GROUP BY code",[mon+'%',...CA]),
      q("SELECT udise,COUNT(*) n FROM sch_lv WHERE (fd LIKE ? OR td LIKE ?) AND udise "+SW+" GROUP BY udise",[mon+'%',mon+'%',...SA]),
      q("SELECT udise FROM mdm WHERE mon=? AND udise "+SW,[mon,...SA]),
      q("SELECT code,COUNT(*) n FROM kp_diary WHERE dt LIKE ? AND code IN "+CQ+" GROUP BY code",[mon+'%',...CA]),
      q("SELECT udise FROM schools WHERE COALESCE(med,'')<>'' AND udise "+SW,SA)]);
    const C={};JK.forEach(c=>C[c]={c,s:0,t:0,tp:0,v:0,vs:0,lv:0,md:0,dy:0,mm:0});
    ss.forEach(x=>{if(C[x.code]){C[x.code].s++;C[x.code].mm++}});
    tc.forEach(x=>{const o=C[cm[x.udise]];if(o){o.t+=x.n;o.tp+=x.pe||0}});
    vs.forEach(x=>{const o=C[x.code];if(o){o.v=x.n;o.vs=x.s}});dy.forEach(x=>{const o=C[x.code];if(o)o.dy=x.n});
    lv.forEach(x=>{const o=C[cm[x.udise]];if(o)o.lv+=x.n});md.forEach(x=>{const o=C[cm[x.udise]];if(o)o.md++});me.forEach(x=>{const o=C[cm[x.udise]];if(o)o.mm--});
    const out={ok:1,mon,rows:Object.values(C).filter(o=>o.s)};await dcPut(env,ck,out,1800000);return J(out);
  }
  if(p==='/api/o/sum'){
    await patImport(env,r);const ck='sum:'+SK;{const dh=await dcGet(env,ck,b.fr);if(dh)return J(dh)}
    const [f,d,ro,pm]=await Promise.all([
      env.DB.prepare('SELECT udise,upd,submitted,(SELECT COUNT(*) FROM json_each(data)) n FROM sch_form WHERE udise '+SW).bind(...SA).all(),
      env.DB.prepare('SELECT udise,kind,SUM(got) g FROM sch_dist WHERE udise '+SW+' GROUP BY udise,kind').bind(...SA).all(),
      env.DB.prepare('SELECT udise,COUNT(*) n FROM roster WHERE udise '+SW+' GROUP BY udise').bind(...SA).all(),
      env.DB.prepare('SELECT udise,MAX(date) d,COUNT(*) c FROM pm_daily WHERE udise '+SW+' GROUP BY udise').bind(...SA).all().catch(()=>({results:[]}))]);
    const F={},D={},R={},P={};f.results.forEach(x=>F[x.udise]=x);d.results.forEach(x=>{(D[x.udise]=D[x.udise]||{})[x.kind]=x.g});ro.results.forEach(x=>R[x.udise]=x.n);pm.results.forEach(x=>P[x.udise]=x);
    const SM={};((await env.DB.prepare("SELECT k,v FROM cfg WHERE k LIKE 'semi:%'").all()).results||[]).forEach(x=>{try{SM[x.k.slice(5)]=JSON.parse(x.v)}catch(e){}});
    await schCols(env);const MD={};((await env.DB.prepare("SELECT udise,med FROM schools WHERE COALESCE(med,'')<>'' AND udise "+SW).bind(...SA).all()).results||[]).forEach(x=>{MD[x.udise]=x.med});
    const out={ok:1,role:kp?'KP':'BEO',cen:kp?await cenAll(env):JC,rows:ss.map(s=>{const x=F[s.udise]||{},g=D[s.udise]||{};return{u:s.udise,nm:s.name||'',c:s.code,med:MD[s.udise]||'',semi:SM[s.udise]||[],fn:x.n||0,fs:x.submitted||'',fu:x.upd||'',n:R[s.udise]||0,uni:g.uni||0,book:g.book||0,shoe:g.shoe||0,bag:g.bag||0,pm:(P[s.udise]||{}).d||'',pmc:(P[s.udise]||{}).c||0}})};await dcPut(env,ck,out,900000);return J(out);
  }
  if(p==='/api/o/sna'){
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS school_sna(udise TEXT PRIMARY KEY, mhsn TEXT, bank TEXT, acct TEXT, ifsc TEXT, branch TEXT, hm TEXT, hm_mob TEXT, upd TEXT)").run();
    const q=(await env.DB.prepare('SELECT udise,mhsn,bank,acct,ifsc,branch FROM school_sna WHERE udise '+SW).bind(...SA).all()).results;
    return J({ok:1,rows:q.filter(x=>ok.has(x.udise))});
  }
  if(p==='/api/o/timg'){
    const sh=cl(b.sh,20).toUpperCase().replace(/\s/g,''),t=await env.DB.prepare('SELECT udise FROM teachers WHERE shalarth=?').bind(sh).first();
    if(!t||!ok.has(t.udise))return J({e:'na'},403);
    const q=await env.DB.prepare('SELECT photo,sign,hami FROM tch_img WHERE shalarth=?').bind(sh).first().catch(()=>null);
    return J({ok:1,photo:q?q.photo:'',sign:q?q.sign:'',hami:q?q.hami:''});
  }
  if(p==='/api/o/stu'){
    const u=cl(b.udise,11).replace(/\D/g,'');
    if(u){if(!ok.has(u))return J({e:'na'},403);
      const q=(await env.DB.prepare('SELECT r.pen,r.name,r.cls,r.div,r.med,i.gender,i.dob,i.roll FROM roster r LEFT JOIN sinfo i ON i.pen=r.pen WHERE r.udise=? ORDER BY r.cls,r.div,r.name').bind(u).all()).results;
      return J({ok:1,rows:q});}
    const ck='stu:'+SK;{const dh=await dcGet(env,ck,b.fr);if(dh)return J(dh)}
    const q=(await env.DB.prepare('SELECT r.udise u,r.cls,COALESCE(r.med,\'\') med,COUNT(*) n,SUM(i.gender=\'M\') m,SUM(i.gender=\'F\') f FROM roster r LEFT JOIN sinfo i ON i.pen=r.pen WHERE r.udise '+SW+' GROUP BY r.udise,r.cls,COALESCE(r.med,\'\')').bind(...SA).all()).results;
    const out={ok:1,rows:q.filter(x=>ok.has(x.u))};await dcPut(env,ck,out,1800000);return J(out);
  }
  if(p==='/api/o/vagg'){ // सर्व केंद्रांचा विद्यार्थी सांख्यिकी अहवाल: शाळा × मूल्य संख्या (नावे नाहीत)
    const CX={cls:'r.cls',div:'r.div',med:'r.med',gender:'i.gender',cat:'i.cat',tongue:'i.tongue',status:'i.status'},c=String(b.col||''),ex=CX[c];if(!ex)return J({e:'col'},400);
    const ck='vag:'+SK+':'+c;{const dh=await dcGet(env,ck,b.fr);if(dh)return J(dh)}
    const rs=(await env.DB.prepare("SELECT r.udise u,COALESCE(TRIM(CAST("+ex+" AS TEXT)),'') k,COUNT(*) n FROM roster r LEFT JOIN sinfo i ON i.pen=r.pen WHERE r.udise "+SW+" GROUP BY r.udise,k").bind(...SA).all()).results||[];
    const out={ok:1,rows:rs.filter(x=>ok.has(x.u))};await dcPut(env,ck,out,1800000);return J(out);
  }
  if(p==='/api/o/cwsn'){await cwEns(env);const rs=((await env.DB.prepare('SELECT pen p,udise u,name n,g,cls c,sec d,imp i FROM cwsn WHERE udise '+SW).bind(...SA).all()).results||[]).filter(x=>ok.has(x.u));const AM={};for(const x of ((await env.DB.prepare("SELECT v FROM cfg WHERE k LIKE 'cwal:%'").all()).results||[])){try{Object.assign(AM,JSON.parse(x.v||'{}'))}catch(e){}}rs.forEach(x=>{x.a=AM[x.p]||''});return J({ok:1,rows:rs})}
  if(p==='/api/o/sstat'){ // विद्यार्थी टॅब: प्रवर्ग, मातृभाषा, स्थिती (फक्त आकडे)
    const ck='sst:'+SK;{const dh=await dcGet(env,ck,b.fr);if(dh)return J(dh)}
    const g=c=>env.DB.prepare("SELECT r.udise u,COALESCE(NULLIF(TRIM(i."+c+"),''),'नोंद नाही') k,COUNT(*) n FROM roster r LEFT JOIN sinfo i ON i.pen=r.pen WHERE r.udise "+SW+" GROUP BY r.udise,k").bind(...SA).all().then(x=>(x.results||[]).filter(y=>ok.has(y.u))).catch(()=>[]);
    const [cat,tongue,st]=await Promise.all([g('cat'),g('tongue'),g('status')]);
    const out={ok:1,cat,tongue,st};await dcPut(env,ck,out,1800000);return J(out);
  }
  if(p==='/api/o/tadd'){const u=cl(b.udise,11).replace(/\D/g,'');if(!ok.has(u))return J({e:'na'},403);const x=await tNew(env,u,b);return J(x,x.ok?200:400)}
  if(p==='/api/o/uimport'){if(!kp)return J({e:'kp'},403);const u=cl(b.udise,11).replace(/\D/g,'');if(!ok.has(u))return J({e:'na',sk:(b.rows||[]).length},403);const x=await uimpCore(env,u,b.rows,b.med==='kn'?'kn':b.med==='mr'?'mr':await schMed(env,u),null,ok);if(b.last)await dcClr(env);return J(x)}
  if(p==='/api/o/tname'||p==='/api/o/sname'){ // KP: शिक्षक / शाळेचे नाव दुरुस्त
    if(!kp)return J({e:'kp'},403);const nm=cl(b.name,120).replace(/\s+/g,' ').trim();if(nm.length<2)return J({e:'name'},400);
    if(p==='/api/o/tname'){const sh=cl(b.sh,20).toUpperCase(),x=await env.DB.prepare('SELECT udise FROM teachers WHERE shalarth=?').bind(sh).first();if(!x||!ok.has(x.udise))return J({e:'na'},403);await env.DB.prepare('UPDATE teachers SET name=? WHERE shalarth=?').bind(nm.slice(0,60),sh).run()}
    else{const u=cl(b.udise,11).replace(/\D/g,'');if(!ok.has(u))return J({e:'na'},403);await env.DB.prepare('INSERT INTO schools(udise,name) VALUES(?,?) ON CONFLICT(udise) DO UPDATE SET name=excluded.name').bind(u,nm).run()}
    await dcClr(env);return J({ok:1,name:nm})}
  if(p==='/api/o/tnw'){if(!kp)return J({e:'kp'},403);await tCols(env);const sh=cl(b.sh,20).toUpperCase(),x=await env.DB.prepare('SELECT udise FROM teachers WHERE shalarth=?').bind(sh).first();if(!x||!ok.has(x.udise))return J({e:'na'},403);await env.DB.prepare('UPDATE teachers SET nw=? WHERE shalarth=?').bind(b.on?1:0,sh).run();await dcClr(env);return J({ok:1})}
  if(p==='/api/o/tpin'||p==='/api/o/tsetsh'){if(!kp)return J({e:'kp'},403);await tCols(env);const sh=cl(b.sh,20).toUpperCase(),x=await env.DB.prepare('SELECT udise,tmpid FROM teachers WHERE shalarth=?').bind(sh).first();if(!x||!ok.has(x.udise))return J({e:'na'},403);
    if(p==='/api/o/tpin')return J({ok:1,id:sh,pin:await tPin(env,sh)});const y=await tSetSh(env,sh,b.nsh);return J(y,y.ok?200:400)}
  if(p==='/api/o/tleft'){ // शिक्षकाचे नाव शाळेतून कमी (बदली/निवृत्ती इ.) – डिलीट नाही
    if(!kp)return J({e:'kp'},403);await tCols(env);const sh=cl(b.sh,20).toUpperCase(),WH=['बदली – इतर तालुका','बदली – इतर जिल्हा','बदली – तालुक्यात इतर केंद्र','सेवानिवृत्ती','स्वेच्छानिवृत्ती / राजीनामा','मृत्यू','इतर'],why=WH.includes(b.why)?b.why:'',dt=/^\d{4}-\d{2}-\d{2}$/.test(b.dt||'')?b.dt:new Date(Date.now()+19800000).toISOString().slice(0,10);
    if(!why)return J({e:'why'},400);const x=await env.DB.prepare('SELECT udise FROM teachers WHERE shalarth=?').bind(sh).first();if(!x||!ok.has(x.udise))return J({e:'na'},403);
    await env.DB.prepare("UPDATE teachers SET lft=?,lfd=?,lfu=udise,udise='',conf=0 WHERE shalarth=?").bind(why+(b.note?' – '+cl(b.note,60):''),dt,sh).run();await dcClr(env);return J({ok:1});
  }
  if(p==='/api/o/trestore'){
    if(!kp)return J({e:'kp'},403);await tCols(env);const sh=cl(b.sh,20).toUpperCase(),x=await env.DB.prepare("SELECT lfu FROM teachers WHERE shalarth=? AND COALESCE(udise,'')=''").bind(sh).first();
    if(!x||!ok.has(x.lfu))return J({e:'na'},403);await env.DB.prepare("UPDATE teachers SET udise=lfu,lft='keep',lfd=NULL,conf=1 WHERE shalarth=?").bind(sh).run();await dcClr(env);return J({ok:1});
  }
  /* शिक्षक शाळा बदल: मंजुरी (गंतव्य शाळेचे KP / AEO / BEO), शाळा हलवणे, शालार्थ ID ने शोधून जोडणे */
  if(p==='/api/o/tpdo'){await tCols(env);const sh=cl(b.sh,20).toUpperCase(),x=await env.DB.prepare("SELECT id,udise,lfu,status,nxu FROM teachers WHERE shalarth=? AND (status<>'ok' OR COALESCE(nxu,'')<>'')").bind(sh).first();
    if(x&&x.nxu&&x.nxu!==x.udise&&ok.has(x.nxu)){if(b.act==='no'){await env.DB.prepare("UPDATE teachers SET nxu='' WHERE id=?").bind(x.id).run();return J({ok:1,rej:1})}
      await env.DB.batch([env.DB.prepare("UPDATE teachers SET lfu=?,udise=?,nxu='',status='ok',conf=1,fails=0 WHERE id=?").bind(x.udise||'',x.nxu,x.id),env.DB.prepare('DELETE FROM tclasses WHERE tid=? AND udise<>?').bind(x.id,x.nxu)]);await dcClr(env);return J({ok:1})}
    if(!x||x.status==='ok'||!ok.has(x.udise))return J({e:'na'},403);
    if(b.act==='no'){if(!x.lfu||x.lfu===x.udise)return J({e:'new'},400);await env.DB.batch([env.DB.prepare("UPDATE teachers SET udise=?,lfu='',status='ok',conf=1,fails=0 WHERE id=?").bind(x.lfu,x.id),env.DB.prepare('DELETE FROM tclasses WHERE tid=? AND udise<>?').bind(x.id,x.lfu)]);await dcClr(env);return J({ok:1,back:1})}
    await env.DB.prepare("UPDATE teachers SET status='ok',fails=0 WHERE id=?").bind(x.id).run();await dcClr(env);return J({ok:1})}
  if(p==='/api/o/tpend'){await tCols(env);const rs=(await env.DB.prepare("SELECT t.shalarth sh,t.name n,t.mobile m,t.udise u,t.lfu fu,t.nxu nx,t.status st,s.name un,f.name fn,x.name xn FROM teachers t LEFT JOIN schools s ON s.udise=t.udise LEFT JOIN schools f ON f.udise=t.lfu LEFT JOIN schools x ON x.udise=t.nxu WHERE (t.status<>'ok' AND COALESCE(t.udise,'')<>'' AND t.udise "+SW+") OR (COALESCE(t.nxu,'')<>'' AND t.nxu "+SW+") ORDER BY t.name").bind(...SA,...SA).all()).results||[];
    const out=[];for(const x of rs){if(x.nx&&x.nx!==x.u){if(ok.has(x.nx))out.push({sh:x.sh,n:x.n,m:x.m,un:x.xn||x.nx,fn:x.un||x.u||'',tr:1})}else if(x.st!=='ok'&&ok.has(x.u))out.push({sh:x.sh,n:x.n,m:x.m,un:x.un||x.u,fn:x.fu&&x.fu!==x.u?(x.fn||x.fu):'',tr:x.fu&&x.fu!==x.u?1:0})}
    return J({ok:1,rows:out})}
  if(p==='/api/o/tmove'){await tCols(env);const sh=cl(b.sh,20).toUpperCase(),to=cl(b.to,11).replace(/\D/g,''),x=await env.DB.prepare("SELECT id,udise FROM teachers WHERE shalarth=? AND COALESCE(udise,'')<>''").bind(sh).first();
    if(!x||!ok.has(x.udise))return J({e:'na'},403);if(to.length!==11||!ok.has(to))return J({e:'dest'},403);if(to===x.udise)return J({e:'same'},400);
    await env.DB.batch([env.DB.prepare("UPDATE teachers SET lfu=udise,udise=?,conf=1 WHERE id=?").bind(to,x.id),env.DB.prepare('DELETE FROM tclasses WHERE tid=? AND udise<>?').bind(x.id,to)]);await dcClr(env);return J({ok:1})}
  if(p==='/api/o/tfind'){await tCols(env);const sh=cl(b.sh,20).toUpperCase();if(sh.length<3)return J({e:'arg'},400);
    const x=await env.DB.prepare("SELECT shalarth sh,name n,mobile m,udise cur,lfu fu,lft why,lfd dt,status st0,nxu nx FROM teachers WHERE shalarth=?").bind(sh).first();if(!x)return J({e:'nf'},404);
    const nm=async u=>{if(!u)return '';const q=await env.DB.prepare('SELECT s.name n,c.code c FROM schools s LEFT JOIN sch_center c ON c.udise=s.udise WHERE s.udise=?').bind(u).first();return q?(q.n||u)+(q.c&&CEN[q.c]?' ('+CEN[q.c]+')':''):u};
    if(x.nx&&x.nx!==x.cur&&ok.has(x.nx))return J({ok:1,st:'req',n:x.n,m:x.m,sh:x.sh,sc:await nm(x.nx),fs:await nm(x.cur),tr:1});
    if(x.cur&&x.st0!=='ok'&&ok.has(x.cur))return J({ok:1,st:'req',n:x.n,m:x.m,sh:x.sh,sc:await nm(x.cur),fs:await nm(x.fu&&x.fu!==x.cur?x.fu:''),tr:x.fu&&x.fu!==x.cur?1:0});
    if(x.cur)return J({ok:1,st:'in',n:x.n,sh:x.sh,sc:await nm(x.cur),mine:ok.has(x.cur)?1:0,pend:x.st0!=='ok'?1:0});
    const tr=/^बदली/.test(x.why||'');return J({ok:1,st:tr?'free':'no',n:x.n,m:x.m,sh:x.sh,fs:await nm(x.fu),why:x.why&&x.why!=='keep'?x.why:'',dt:x.dt||''})}
  if(p==='/api/o/tjoin'){await tCols(env);const sh=cl(b.sh,20).toUpperCase(),to=cl(b.to,11).replace(/\D/g,''),x=await env.DB.prepare("SELECT id,lft FROM teachers WHERE shalarth=? AND COALESCE(udise,'')=''").bind(sh).first();
    if(!x||!/^बदली/.test(x.lft||''))return J({e:'na'},403);if(to.length!==11||!ok.has(to))return J({e:'dest'},403);
    await env.DB.batch([env.DB.prepare("UPDATE teachers SET udise=?,lft='keep',lfd=NULL,conf=1,status='ok',fails=0 WHERE id=?").bind(to,x.id),env.DB.prepare('DELETE FROM tclasses WHERE tid=? AND udise<>?').bind(x.id,to)]);await dcClr(env);return J({ok:1})}
  if(p==='/api/o/tleftlist'){
    await tCols(env);const rs=(await env.DB.prepare("SELECT shalarth sh,name n,mobile m,lfu u,lft why,lfd dt FROM teachers WHERE COALESCE(udise,'')='' AND lfu "+SW+" ORDER BY lfd DESC").bind(...SA).all()).results||[];
    return J({ok:1,rows:rs.filter(x=>ok.has(x.u)&&x.why!=='keep')});
  }
  if(p==='/api/o/teachers'){
    const ck='tch:'+SK;{const dh=await dcGet(env,ck,b.fr);if(dh)return J(dh)}
    await slEnsure(env);await tCols(env);const rs=(await env.DB.prepare('SELECT t.id,t.shalarth,t.name,t.mobile,t.udise,t.status,t.conf,t.tmpid,t.nw,t.lfu,s.name sc,(SELECT status FROM tch_edit e WHERE e.shalarth=t.shalarth) es FROM teachers t LEFT JOIN schools s ON s.udise=t.udise WHERE t.udise '+SW+' ORDER BY t.udise,t.name').bind(...SA).all()).results;
    const cm={};ss.forEach(x=>cm[x.udise]=x.code);
    const out={ok:1,rows:rs.filter(x=>ok.has(x.udise)).map(x=>({id:x.id,sh:x.shalarth,n:x.name,m:x.mobile,u:x.udise,sc:x.sc||'',c:cm[x.udise],st:x.status,cf:x.conf?1:0,es:x.es||'',tp:x.tmpid?1:0,nw:x.nw?1:0,fu:x.status==='ok'?'':(x.lfu||'')}))};await dcPut(env,ck,out,600000);return J(out);
  }
  if(p==='/api/o/tinfo'){
    const sh=cl(b.sh,20).toUpperCase().replace(/\s/g,''),t=await env.DB.prepare('SELECT t.name,t.mobile,t.udise,s.name sc FROM teachers t LEFT JOIN schools s ON s.udise=t.udise WHERE t.shalarth=?').bind(sh).first();
    if(!t||!ok.has(t.udise))return J({e:'na'},403);
    const q=await env.DB.prepare('SELECT data,upd FROM tch_info WHERE shalarth=?').bind(sh).first(),e=await env.DB.prepare('SELECT data,status,remark,upd,sub FROM tch_edit WHERE shalarth=?').bind(sh).first();
    const rc=(await env.DB.prepare('SELECT id,kind,fd,td,udise,typ,rm,status FROM tch_rec WHERE shalarth=? ORDER BY kind,fd').bind(sh).all()).results;
    return J({ok:1,name:t.name,mobile:t.mobile,udise:t.udise,sc:t.sc||'',data:q?q.data:'',upd:q?q.upd:'',ed:e||null,recs:rc});
  }
  if(p==='/api/o/treport'){
    await slEnsure(env);const fs=(Array.isArray(b.f)?b.f:[]).map(x=>cl(x,80)).filter(Boolean).slice(0,40);
    const uq=(Array.isArray(b.us)?b.us:[]).map(u=>cl(u,11).replace(/\D/g,'')).filter(u=>ok.has(u)).slice(0,90);const rs=(await env.DB.prepare('SELECT t.shalarth,t.name,t.udise,s.name sc,i.data FROM teachers t LEFT JOIN schools s ON s.udise=t.udise LEFT JOIN tch_info i ON i.shalarth=t.shalarth WHERE t.status=\'ok\''+(uq.length?' AND t.udise IN ('+uq.map(()=>'?').join(',')+')':'')+' ORDER BY t.udise,t.name').bind(...uq).all()).results;
    const cm={};ss.forEach(x=>cm[x.udise]=x.code);
    return J({ok:1,rows:rs.filter(x=>ok.has(x.udise)).map(x=>{let d={};try{d=JSON.parse(x.data||'{}')}catch(e){}const o={};fs.forEach(f=>{if(d[f]!=null)o[f]=d[f]});return{sh:x.shalarth,n:x.name,u:x.udise,sc:x.sc||'',c:cm[x.udise],d:o,h:x.data?1:0}})});
  }
  if(p==='/api/o/sreport'){
    await slEnsure(env);const ks=(Array.isArray(b.f)?b.f:[]).map(x=>cl(x,80)).filter(Boolean).slice(0,200),uq=(Array.isArray(b.us)?b.us:[]).map(u=>cl(u,11).replace(/\D/g,'')).filter(u=>ok.has(u));
    const q=(await env.DB.prepare('SELECT udise,data FROM sch_form WHERE udise '+SW).bind(...SA).all()).results,F={};q.forEach(x=>F[x.udise]=x.data);
    const ex=ks.some(k=>k[0]==='@'),SN={},SB={},CK={};
    if(ex){
      (await env.DB.prepare('SELECT udise,mhsn,bank,acct,ifsc,branch FROM school_sna WHERE udise '+SW).bind(...SA).all().catch(()=>({results:[]}))).results.forEach(x=>SN[x.udise]=x);
      (await env.DB.prepare('SELECT udise,tan,acct FROM school_bank WHERE udise '+SW).bind(...SA).all().catch(()=>({results:[]}))).results.forEach(x=>SB[x.udise]=x);
      (await env.DB.prepare('SELECT udise,name,role,gender,bank,ifsc,acct,aadhaar,addr,pin FROM pm_cook WHERE udise '+SW+' ORDER BY udise,name').bind(...SA).all().catch(()=>({results:[]}))).results.forEach(x=>(CK[x.udise]=CK[x.udise]||[]).push(x));
    }
    const J2=(a,f)=>a.map(f).join('; '),lg=g=>g==='F'?'महिला':g==='M'?'पुरुष':'';
    return J({ok:1,rows:ss.filter(x=>!uq.length||uq.includes(x.udise)).map(x=>{let o={};try{o=JSON.parse(F[x.udise]||'{}')}catch(e){}const d={};ks.forEach(k=>{if(k[0]!=='@'&&o[k]!=null&&o[k]!=='')d[k]=o[k]});
      if(ex){const n=SN[x.udise]||{},t=SB[x.udise]||{},c=CK[x.udise]||[],set=(k,v)=>{if(v!=null&&v!==''&&ks.includes(k))d[k]=v};
        set('@mhsn',n.mhsn);set('@sbank',n.bank);set('@sbranch',n.branch);set('@sacct',n.acct);set('@sifsc',n.ifsc);set('@tan',t.tan);set('@tacct',t.acct);
        if(ks.includes('@cn'))d['@cn']=String(c.length);
        set('@cnames',J2(c,y=>y.name));set('@crole',J2(c,y=>(y.role==='madatnis'?'मदतनीस':'स्वयंपाकी')+(lg(y.gender)?' ('+lg(y.gender)+')':'')));
        set('@cbank',J2(c,y=>[y.bank,y.acct,y.ifsc].filter(Boolean).join(', ')));set('@caddr',J2(c,y=>[y.addr,y.pin].filter(Boolean).join(' ')));
        set('@cadh',J2(c,y=>y.aadhaar?'XXXX-XXXX-'+String(y.aadhaar).slice(-4):''));}
      return{u:x.udise,sc:x.name||'',c:x.code,d}})});
  }
  if(p==='/api/o/vreport'){
    const uq=(Array.isArray(b.us)?b.us:[]).map(u=>cl(u,11).replace(/\D/g,'')).filter(u=>ok.has(u)).slice(0,90);
    if(!uq.length)return J({e:'scope'},400);
    const q=(await env.DB.prepare('SELECT r.pen,r.name,r.udise u,r.cls,r.div,r.med,i.gender,i.cat,i.tongue,i.status,i.dob,i.father,i.mother,i.mobile,i.addr,i.roll,i.gr,i.saral FROM roster r LEFT JOIN sinfo i ON i.pen=r.pen WHERE r.udise IN ('+uq.map(()=>'?').join(',')+') ORDER BY r.udise,r.cls,r.div,r.name LIMIT 20000').bind(...uq).all()).results;
    return J({ok:1,rows:q});
  }
  if(p==='/api/o/bday'){
    const td=istDay(),mo=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][parseInt(td.slice(5,7))-1],dd=parseInt(td.slice(8,10));
    const rs=(await env.DB.prepare("SELECT t.shalarth sh,t.name n,t.udise u,t.mobile m,s.name sc,json_extract(i.data,'$.\"जन्मतारीख\"') dob,json_extract(i.data,'$.\"लिंग\"') g FROM teachers t JOIN tch_info i ON i.shalarth=t.shalarth LEFT JOIN schools s ON s.udise=t.udise WHERE t.status='ok' AND json_extract(i.data,'$.\"जन्मतारीख\"') LIKE ?").bind(mo+' '+dd+', %').all().catch(()=>({results:[]}))).results;
    const cm={};ss.forEach(x=>cm[x.udise]=x.code);
    let me={nm:'',post:''};if(kp){const kr=await env.DB.prepare('SELECT rname,kname FROM kp_reg WHERE code=?').bind(t.uname).first().catch(()=>null);me={nm:(kr&&kr.rname)||'',post:'केंद्रप्रमुख'+(kr&&kr.kname?', केंद्र '+kr.kname:'')}}else me={nm:'',post:/^AEO/i.test(t.uname)?'विस्तार अधिकारी (शिक्षण), पं.स. जत':'गटशिक्षणाधिकारी, पं.स. जत'};
    return J({ok:1,today:td,me,rows:rs.filter(x=>ok.has(x.u)).map(x=>({n:x.n,sh:x.sh,u:x.u,sc:x.sc||'',c:cm[x.u],m:x.m||'',g:/स्त्री|महिला|female|^f/i.test(String(x.g||''))?'F':'M',y:parseInt(String(x.dob).slice(-4))||0}))});
  }
  if(p==='/api/o/tdecide'){
    const sh=cl(b.sh,20).toUpperCase().replace(/\s/g,''),t=await env.DB.prepare('SELECT udise FROM teachers WHERE shalarth=?').bind(sh).first();
    if(!t||!ok.has(t.udise))return J({e:'na'},403);
    const e=await env.DB.prepare('SELECT data,status FROM tch_edit WHERE shalarth=?').bind(sh).first();
    if(!e||e.status!=='Forwarded')return J({e:'state'},409);
    if(b.act==='ok'){
      const q=await env.DB.prepare('SELECT data FROM tch_info WHERE shalarth=?').bind(sh).first();let base={},ch={};try{base=JSON.parse(q&&q.data||'{}');ch=JSON.parse(e.data||'{}')}catch(x){}
      Object.assign(base,ch);
      await env.DB.batch([env.DB.prepare('INSERT INTO tch_info(shalarth,data,upd) VALUES(?,?,?) ON CONFLICT(shalarth) DO UPDATE SET data=excluded.data,upd=excluded.upd').bind(sh,JSON.stringify(base),istDay()),env.DB.prepare("UPDATE tch_edit SET status='Approved',remark='',data='{}',upd=? WHERE shalarth=?").bind(istDay(),sh),env.DB.prepare('UPDATE teachers SET nw=0 WHERE shalarth=?').bind(sh),env.DB.prepare("UPDATE tch_rec SET status='Approved' WHERE shalarth=? AND status='Forwarded'").bind(sh)]);
      return J({ok:1,status:'Approved'});
    }
    if(b.act==='ret'){const rm=cl(b.remark,300);if(rm.length<3)return J({e:'remark'},400);await env.DB.batch([env.DB.prepare("UPDATE tch_edit SET status='Returned',remark=?,upd=? WHERE shalarth=?").bind(rm,istDay(),sh),env.DB.prepare("UPDATE tch_rec SET status='Returned' WHERE shalarth=? AND status='Forwarded'").bind(sh)]);
      let mail=0;try{let em='';try{em=(JSON.parse(e.data||'{}')['ई-मेल आयडी']||'').trim()}catch(x){}
        if(!em){const q=await env.DB.prepare('SELECT data FROM tch_info WHERE shalarth=?').bind(sh).first();try{em=(JSON.parse(q&&q.data||'{}')['ई-मेल आयडी']||'').trim()}catch(x){}}
        const tn=await env.DB.prepare('SELECT name FROM teachers WHERE shalarth=?').bind(sh).first();
        if(em)mail=await mailSend(env,em,'आपली माहिती परत पाठवली आहे – अभ्यास मंच','<div style="font-family:sans-serif;font-size:16px;line-height:1.6"><p>नमस्कार '+esc(tn&&tn.name)+',</p><p>आपण पाठवलेली <b>"माझी माहिती"</b> केंद्रप्रमुख / गटशिक्षणाधिकारी कार्यालयाने <b>परत पाठवली</b> आहे.</p><p><b>कारण / शेरा:</b><br>'+esc(rm)+'</p><p>कृपया अभ्यास मंच (<a href="https://abhyasmanch.in">abhyasmanch.in</a>) → शिक्षक लॉगिन → माझी माहिती मध्ये जाऊन दुरुस्ती करा व पुन्हा पाठवा.</p><p>— अभ्यास मंच</p></div>')}catch(x){}
      return J({ok:1,status:'Returned',mail});}
    return J({e:'bad'},400);
  }
  if(p==='/api/o/smimp'){if(kp)return J({e:'beo'},403);const rows=(Array.isArray(b.rows)?b.rows:[]).slice(0,5000),yr=cl(b.yr,9);if(!/^\d{4}-\d{2}$/.test(yr)||rows.length<10)return J({e:'arg'},400);await smEns(env,r);const n=await smPut(env,yr,rows);await cfgUp(env,'smsrc','upload').run();await dcClr(env);return J({ok:1,n,yr})}
  if(p==='/api/o/schexp'){ // शिष्यवृत्ती नोंदणी: इ. 4 थी व 7 वी विद्यार्थी (केंद्र/तालुका)
    await kyEns(env);const rs=(await env.DB.prepare("SELECT r.pen,r.udise u,r.cls c,r.div d,r.name n,r.med m,i.gender g,i.dob,i.cat,i.father f,i.mother mo,i.mobile mb,i.extra x,k.aenc,k.aenr,k.mob kmob,k.email kemail,k.inc,k.dom,k.land,k.dis,k.wri,k.cat kcat,k.med kmed,k.dob kdob,k.photo FROM roster r LEFT JOIN sinfo i ON i.pen=r.pen LEFT JOIN stu_kyc k ON k.pen=r.pen WHERE r.cls IN (4,7) AND r.udise "+SW+" ORDER BY r.udise,r.cls,r.name").bind(...SA).all()).results||[];
    const AK=await aKey(env);for(const x of rs)x.aad=x.aenc?await aDec(env,x.aenc,AK):'';
    const sm={};(await env.DB.prepare('SELECT udise,name,med FROM schools WHERE udise '+SW).bind(...SA).all()).results.forEach(x=>sm[x.udise]=[x.name||'',x.med||'']);
    return J({ok:1,sch:sm,rows:rs.map(x=>{let e={};try{e=JSON.parse(x.x||'{}')}catch(_){}return [x.u,x.c,x.n,x.kmed||x.m||'',x.g||'',x.kdob||x.dob||'',x.kcat||x.cat||'',x.f||'',x.mo||'',x.kmob||x.mb||'',x.kemail||e.email||'',e.apaar||'',x.dis||e.cwsn||'',e.medium||'',x.aad||'',x.aenr||'',x.dom||'',x.land||'',x.inc||'',x.wri||'',x.photo?x.pen:'']})})}
  if(p==='/api/o/schphs'){ // फोटो ZIP साठी: 25 पर्यंत PEN
    await kyEns(env);const ps=(Array.isArray(b.pens)?b.pens:[]).slice(0,25).map(x=>cl(x,20)),out={};
    for(const pn of ps){const k=await env.DB.prepare('SELECT udise,photo FROM stu_kyc WHERE pen=?').bind(pn).first();if(k&&k.photo&&ok.has(k.udise))out[pn]=await kyImg(env,k.photo)}
    return J({ok:1,img:out})}
  if(p==='/api/o/bsosum'){const d=await bsLoad(env,r),FL={};((await env.DB.prepare("SELECT k FROM cfg WHERE k LIKE 'bso:%' OR k LIKE 'smo:%'").all()).results||[]).forEach(x=>{const p=x.k.split(':'),ty=p[0]==='bso'?'boot':p[1],u=p[p.length-1];(FL[u]=FL[u]||[]).push(ty)});
    return J({ok:1,yr:d.yr,rate:d.rate,rate2:d.rate2,cpm:await snaCp(env),rows:ss.map(x=>{const v=d.rows[x.udise];return [x.udise,x.code,x.name||'',v?v[0]:'',v?v[1]:null,(FL[x.udise]||[]).includes('boot')?1:0,v?(v[3]||0):null,(FL[x.udise]||[]).join(','),v?(v[5]||0):null,v?(v[6]||0):null,v?(v[7]||0):null,v?(v[8]||0):null,v?(v[9]||0):null,v?(v[10]||0):null,v?(v[11]||0):null,v?(v[12]||0):null,v?(v[13]||0):null]})})}
  if(p==='/api/o/crcsum'){if(kp)return J({e:'beo'},403);const M={};((await env.DB.prepare("SELECT k,v FROM cfg WHERE k LIKE 'crc:%'").all()).results||[]).forEach(x=>{try{const f=JSON.parse(x.v);M[x.k.slice(4)]=(f.it||[]).reduce((s,r)=>s+(+r[2]||0),0)}catch(e){}});
    return J({ok:1,rows:Object.keys(CEN).sort((a,b)=>String(CEN[a]).localeCompare(String(CEN[b]))).map(c=>[c,CEN[c],c in M?1:0,M[c]||0])})}
  if(p==='/api/o/bkrep'){await bkEns(env);await schCols(env);
    const [nd,gt,ur]=await Promise.all([env.DB.prepare("SELECT r.udise u,r.cls,COALESCE(r.med,'') med,COUNT(*) n FROM roster r WHERE r.udise "+SW+" GROUP BY r.udise,r.cls,COALESCE(r.med,'')").bind(...SA).all(),env.DB.prepare('SELECT udise u,med,cls,subj,got FROM bk_recv WHERE udise '+SW).bind(...SA).all(),env.DB.prepare('SELECT udise u,med FROM schools WHERE udise '+SW).bind(...SA).all()]);
    const us={};for(const x of (ur.results||[]))us[x.u]=bkSM(x.med);
    return J({ok:1,schools:ss.map(x=>[x.udise,x.name||'',x.code]),need:bkNeed((nd.results||[]).filter(x=>ok.has(x.u)),u=>us[u]||''),got:(gt.results||[]).filter(x=>ok.has(x.u)).map(x=>[x.u,x.med,x.cls,x.subj,x.got])});
  }
  if(p==='/api/o/crc'){const c=kp?t.uname:cl(b.c,20);if(!CEN[c])return J({e:'na'},403);const q=await env.DB.prepare('SELECT v FROM cfg WHERE k=?').bind('crc:'+c).first();let f=null;try{f=q?JSON.parse(q.v):null}catch(e){}return J({ok:1,c,cn:CEN[c],mh:CRCMH[c]||'',f})}
  if(p==='/api/o/crcsave'){if(!kp||!CEN[t.uname])return J({e:'kp'},403);const f=b.f||{},o={nm:cl(f.nm,80),ks:cl(f.ks,120),no:cl(f.no,40),dt:/^\d{4}-\d\d-\d\d$/.test(f.dt||'')?f.dt:'',it:(Array.isArray(f.it)?f.it:[]).slice(0,20).map(r=>[cl(r&&r[0],120),r&&r[1]==='m'?'m':'s',Math.max(0,Math.min(2000,Math.round(+(r&&r[2])||0)))])},T={s:0,m:0};o.it.forEach(r=>T[r[1]]+=r[2]);if(T.s>2000||T.m>2000)return J({e:'lim'},400);
    await cfgUp(env,'crc:'+t.uname,JSON.stringify(o)).run();return J({ok:1})}
  if(p==='/api/o/snaget')return J({ok:1,cpm:await snaCp(env)});
  if(p==='/api/o/snaset'){if(kp)return J({e:'beo'},403);const o={},m=b.cpm&&typeof b.cpm==='object'?b.cpm:{};for(const t of BSTY){if(t==='sg')continue;const v=cl(m[t],160).trim();if(v)o[t]=v}await cfgUp(env,'snacp',JSON.stringify(o)).run();return J({ok:1,cpm:o})}
  if(p==='/api/o/uvget'||p==='/api/o/uvsave'){const c=kp?t.uname:cl(b.c,20);if(!CEN[c])return J({e:'na'},403);
    if(p==='/api/o/uvget')return J({ok:1,c,cn:CEN[c],f:await uvGet(env,c)});
    const f=b.f||{},vs=(Array.isArray(f.vs)?f.vs:[]).slice(0,12).map(v=>({n:cl(v&&v.n,80),b:cl(v&&v.b,60),a:cl(v&&v.a,30).replace(/[^\d]/g,''),i:cl(v&&v.i,15).toUpperCase().replace(/[^A-Z0-9]/g,'')})),as={};
    for(const ty of BSTY){const x=f.as&&f.as[ty];if(Array.isArray(x))as[ty]=x.slice(0,6).map(n=>{n=parseInt(n);return n>=0&&n<vs.length?n:-1})}
    await cfgUp(env,'uvend:'+c,JSON.stringify({vs,as})).run();return J({ok:1})}
  if(p==='/api/o/bsoall'){const us=(Array.isArray(b.us)?b.us:[]).slice(0,80).map(x=>cl(x,11).replace(/\D/g,'')).filter(u=>ok.has(u)),l=[];for(const u of us)l.push(await bsOne(env,r,u,b.ty));return J({ok:1,l})}
  if(p==='/api/o/kpphoto'){const isJ=t.uname==='BEO',c=kp?t.uname:cl(b.c,20)||(isJ?'BEO':'');if(!c||(c==='BEO'&&!isJ))return J({ok:1,c:'',img:''});if(c!=='BEO'&&!CEN[c])return J({e:'na'},403);return J({ok:1,c,img:await kpImg(env,r,c)})}
  if(p==='/api/o/kpphotos'){if(kp)return J({e:'na'},403);const l=t.uname==='BEO'?[['BEO','गट शिक्षणाधिकारी',await kpImg(env,r,'BEO')]]:[];for(const c of Object.keys(CEN).sort((a,b)=>String(CEN[a]).localeCompare(String(CEN[b])))){const i=await kpImg(env,r,c);l.push([c,CEN[c],i])}return J({ok:1,l})}
  if(p==='/api/o/bsoone'){const u=cl(b.udise,11).replace(/\D/g,'');if(!ok.has(u))return J({e:'na'},403);return J(await bsOne(env,r,u,b.ty))}
  if(p==='/api/o/smsum'){ // KP: स्वतःचे केंद्र, BEO: सर्व; 30 मिनिटे कॅश
    const ck='sm:'+SK;{const h=await dcGet(env,ck,b.fr);if(h)return J(h)}
    await smEns(env,r);await tcEns(env);
    const [sa,ta,ca,y]=await Promise.all([env.DB.prepare('SELECT udise,hm,p15,p68,tot FROM sanch_m WHERE udise '+SW).bind(...SA).all(),
      env.DB.prepare("SELECT t.id,t.udise u,json_extract(i.data,'$.\"शिक्षक प्रकार\"') ty FROM teachers t LEFT JOIN tch_info i ON i.shalarth=t.shalarth WHERE t.status='ok' AND t.udise "+SW).bind(...SA).all(),
      env.DB.prepare('SELECT tid,cls FROM tclasses WHERE udise '+SW).bind(...SA).all(),
      env.DB.prepare("SELECT v FROM cfg WHERE k='smyr'").first()]);
    const S={},W={},C={};(sa.results||[]).forEach(x=>S[x.udise]=[x.hm,x.p15,x.p68]);(ca.results||[]).forEach(x=>{(C[x.tid]=C[x.tid]||[]).push(x.cls)});
    (ta.results||[]).forEach(t=>{const k=smK(t.ty,C[t.id]),o=W[t.u]||(W[t.u]=[0,0,0,0]);o[k[0]==='hm'?0:k[0]==='p15'?1:2]++;if(k[1]!=='प्रकार')o[3]++});
    const out={ok:1,yr:y?y.v:'',rows:ss.map(x=>[x.udise,x.code,x.name||'',S[x.udise]||null,W[x.udise]||[0,0,0,0]])};
    await dcPut(env,ck,out,1800000);return J(out)}
  if(p==='/api/o/smone'){const u=cl(b.udise,11).replace(/\D/g,'');if(!ok.has(u))return J({e:'na'},403);await smEns(env,r);const s=await env.DB.prepare('SELECT hm,p15,p68,tot,pe FROM sanch_m WHERE udise=?').bind(u).first(),x=await smWork(env,u);return J({ok:1,s:s||null,w:x.w,L:x.L})}
  if(p==='/api/o/smyr'){await smEns(env,r);const y=await env.DB.prepare("SELECT v FROM cfg WHERE k='smyr'").first(),c=await env.DB.prepare('SELECT COUNT(*) c FROM sanch_m').first();return J({ok:1,yr:y?y.v:'',n:c?c.c:0})}
  if(p==='/api/o/rbsum'){await rbEns(env);const m={};((await env.DB.prepare('SELECT udise,data,upd FROM sch_rbook').all()).results||[]).forEach(x=>{if(ok.has(x.udise)){let d={};try{d=JSON.parse(x.data||'{}')}catch(e){}m[x.udise]={k:d.k||{},upd:x.upd}}});
    return J({ok:1,rows:ss.map(x=>({u:x.udise,n:x.name,k:(m[x.udise]||{}).k||{},upd:(m[x.udise]||{}).upd||''}))})}
  if(p==='/api/o/form'){
    const us=(Array.isArray(b.udise)?b.udise:[b.udise]).map(u=>cl(u,11).replace(/\D/g,'')).filter(u=>ok.has(u)).slice(0,40);
    if(!us.length)return J({ok:1,rows:[]});
    const q=await env.DB.prepare('SELECT f.udise,s.name sc,f.data,f.upd,f.by,f.submitted FROM sch_form f LEFT JOIN schools s ON s.udise=f.udise WHERE f.udise IN ('+us.map(()=>'?').join(',')+')').bind(...us).all();
    return J({ok:1,rows:q.results});
  }
  return J({e:'nf'},404);
}
/* केंद्रस्तरीय कला व क्रीडा स्पर्धा 2026-27 (SP_CEN मधील केंद्रे; प्रत्येक केंद्राची माहिती वेगळी. SP_END = सर्वसाधारण अंतिम दिनांक, SP_ENDK = केंद्रनिहाय अपवाद) */
const SP_CEN={CLU3603574:'अचकनहळ्ळी',CLU3603586:'आसंगी',CLU3603584:'अवंढी',CLU3603592:'बाज',CLU3603590:'बनाळी',CLU3603593:'बिळूर',CLU3603576:'बोर्गी',CLU3603580:'डफळापूर',CLU3603598:'दरिबाडची',CLU3603591:'गिरगांव',CLU3603597:'गुड्डापूर',CLU3603594:'जा.बोबलाद',CLU3603573:'जत कन्या',CLU3603596:'जिरग्याळ',CLU3603577:'खोजनवाडी',CLU3603595:'को.बोबलाद',CLU3603575:'कुंभारी',CLU3603589:'मुचंडी',CLU3603587:'निगडी खुर्द',CLU3603579:'संख',CLU3603582:'सनमडी',CLU3603578:'शेगाव',CLU3603581:'सिंदुर',CLU3603583:'तिकोंडी',CLU3603588:'उमदी',CLU3603600:'उटगी',CLU3603599:'वाळेखिंडी',CLU3603585:'वळसंग',CLU3604076:'कडबगाव'},SP_END='2026-12-14',SP_ENDK={CLU3603600:'2026-12-13',CLU3604076:'2026-12-18'},SP_IND=2; // SP_IND: वैयक्तिक स्पर्धेत प्रति शाळा विद्यार्थी
const SP_EV=(()=>{const L=[],add=(id,gr,n,g,max,min)=>L.push({id,gr,n,g,max,min:min||1,tm:max>SP_IND?1:0,k:/^[PU](a\d|song|dance|quiz|drama)$/.test(id)?'A':'S'});
 for(const gr of ['P','U']){['वक्तृत्व','चित्रकला','हस्ताक्षर','निबंध'].forEach((n,i)=>add(gr+'a'+i,gr,n,'',SP_IND));add(gr+'song',gr,'समूहगीत','',12,8);add(gr+'dance',gr,'समूहनृत्य','',12,8)}
 add('Uquiz','U','प्रश्नमंजुषा','',3);add('Udrama','U','नाट्य','',12);
 for(const gr of ['P','U'])for(const g of ['M','F']){const ind=['100 मी धावणे','200 मी धावणे','उंच उडी','लांब उडी','बुद्धिबळ'].concat(gr==='U'?['गोळा फेक','थाळी फेक']:[]);ind.forEach((n,i)=>add(gr+g+'s'+i,gr,n,g,SP_IND));(gr==='P'?['लंगडी']:['खो-खो','कबड्डी']).forEach((n,i)=>add(gr+g+'t'+i,gr,n,g,12));add(gr+g+'relay',gr,'4×100 रिले',g,4,4)}
 return L})();
let SPOK=false;async function spEns(env){if(SPOK)return;await env.DB.batch([env.DB.prepare('CREATE TABLE IF NOT EXISTS sp_entry(udise TEXT, ev TEXT, pen TEXT, PRIMARY KEY(udise,ev,pen))'),env.DB.prepare('CREATE TABLE IF NOT EXISTS sp_sub(udise TEXT PRIMARY KEY, n INTEGER, upd TEXT)'),env.DB.prepare('CREATE TABLE IF NOT EXISTS sp_ans(udise TEXT, ev TEXT, yes INTEGER, PRIMARY KEY(udise,ev))'),env.DB.prepare('CREATE TABLE IF NOT EXISTS sp_res(ev TEXT, k TEXT, rk INTEGER, mk TEXT, PRIMARY KEY(ev,k))'),env.DB.prepare('CREATE TABLE IF NOT EXISTS sp_br(ev TEXT PRIMARY KEY, js TEXT)'),env.DB.prepare('CREATE TABLE IF NOT EXISTS sp_cm(sh TEXT, grp TEXT, PRIMARY KEY(sh,grp))')]);SPOK=true}
const spNow=()=>new Date(Date.now()+19800000).toISOString().slice(0,16).replace('T',' ');
// शाळेच्या पटावरील इयत्ता व मुले/मुली यांनुसार लागू स्पर्धा
const spApp=st=>SP_EV.filter(v=>st.some(s=>(v.gr==='P'?s.c>=3&&s.c<=5:s.c>=6&&s.c<=8)&&(!v.g||s.g===v.g)));
const spTouch=(env,udise,upd)=>env.DB.prepare('INSERT INTO sp_sub(udise,n,upd) VALUES(?,(SELECT COUNT(*) FROM sp_entry WHERE udise=?),?) ON CONFLICT(udise) DO UPDATE SET n=excluded.n,upd=excluded.upd').bind(udise,udise,upd);
const SP_YR='2026-27';
// या वर्षाचे विद्यार्थी फोटो {pen: dataURL}
async function spPhotos(env,udise){const out={},rs=(await env.DB.prepare("SELECT k,v FROM cce_doc WHERE udise=? AND yr=? AND kind='ph' AND cls BETWEEN 3 AND 8 ORDER BY upd").bind(udise,SP_YR).all()).results||[];
  for(const x of rs){let v=x.v;try{v=JSON.parse(x.v)}catch(e){}if(typeof v==='string'&&v.startsWith('data:image/'))out[x.k]=v;else delete out[x.k]}return out}
// या केंद्रात ज्या स्पर्धांचा निकाल (क्रमांक) जाहीर झाला आहे, त्यांच्या नोंदणीत बदल होत नाही
const spLock=async(env,code)=>new Set((((await env.DB.prepare('SELECT DISTINCT r.ev ev FROM sp_res r JOIN sp_entry e ON e.ev=r.ev AND (e.pen=r.k OR e.udise=r.k) JOIN sch_center c ON c.udise=e.udise WHERE c.code=? AND r.rk>0').bind(code).all()).results)||[]).map(x=>x.ev));
async function spSchool(p,b,env,udise){
  const sc=await env.DB.prepare('SELECT c.code,s.name FROM sch_center c LEFT JOIN schools s ON s.udise=c.udise WHERE c.udise=?').bind(udise).first();
  if(!sc||!Object.hasOwn(SP_CEN,sc.code))return J({e:'na'},403);
  const end=SP_ENDK[sc.code]||SP_END,open=istD()<=end;
  if(p==='/api/s/spchk')return J({ok:1,end,open});
  await spEns(env);
  const st=(await env.DB.prepare('SELECT r.pen p,r.cls c,r.div d,r.name n,i.gender g,i.dob b,i.gr j FROM roster r LEFT JOIN sinfo i ON i.pen=r.pen WHERE r.udise=? AND r.cls BETWEEN 3 AND 8 ORDER BY r.cls,r.div,r.name').bind(udise).all()).results||[];
  const app=spApp(st);
  if(p==='/api/s/spphget')return J({ok:1,img:await spPhotos(env,udise)});
  if(p==='/api/s/spphput'){ // फोटो CCE च्याच नोंदीत (cce_doc, kind 'ph') — प्रगती पुस्तकातही तोच दिसतो. अंतिम दिनांकानंतरही चालते.
    const pen=String(b.pen||''),x=await env.DB.prepare('SELECT cls,div FROM roster WHERE pen=? AND udise=? AND cls BETWEEN 3 AND 8').bind(pen,udise).first();if(!x)return J({e:'args'},400);
    const img=String(b.img||'');if(img&&(img.length>90000||!/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(img)))return J({e:'img'},400);
    await env.DB.prepare("INSERT INTO cce_doc(udise,yr,cls,div,kind,k,v,tid,upd) VALUES(?,?,?,?,'ph',?,?,0,?) ON CONFLICT(udise,yr,cls,div,kind,k) DO UPDATE SET v=excluded.v,tid=excluded.tid,upd=excluded.upd").bind(udise,SP_YR,x.cls,x.div,pen,img?JSON.stringify(img):'null',new Date().toISOString()).run();
    return J({ok:1})}
  if(p==='/api/s/spget'){const sel=(await env.DB.prepare('SELECT ev,pen FROM sp_entry WHERE udise=?').bind(udise).all()).results||[],ans=(await env.DB.prepare('SELECT ev,yes FROM sp_ans WHERE udise=?').bind(udise).all()).results||[],sb=await env.DB.prepare('SELECT upd FROM sp_sub WHERE udise=?').bind(udise).first();return J({ok:1,open,end,udise,lock:[...await spLock(env,sc.code)],kn:SP_CEN[sc.code],school:sc.name||udise,ev:app,st,sel,ans,sub:sb?sb.upd:''})}
  if(!open)return J({e:'closed'},403);
  const upd=spNow();
  if(p==='/api/s/spall'){ // सर्व लागू स्पर्धांचे होय/नाही आल्याशिवाय काहीही Save होत नाही. b.ans=[{ev,yes,pens}]
    const lock=await spLock(env,sc.code),free=app.filter(v=>!lock.has(v.id)),keep=JSON.stringify([...lock]);
    const A=new Map((Array.isArray(b.ans)?b.ans:[]).map(x=>[x&&x.ev,x])),left=free.filter(v=>!A.has(v.id)).map(v=>v.id);
    if(left.length)return J({e:'incomplete',left},400);
    const S=new Map(st.map(x=>[x.p,x])),E=[],Y=[];
    for(const v of free){const a=A.get(v.id),yes=a.yes?1:0,pens=yes?[...new Set(Array.isArray(a.pens)?a.pens:[])]:[];
      for(const pen of pens){const x=S.get(pen);if(!x)return J({e:'args'},400);if((v.gr==='P'?x.c>5:x.c<6)||(v.g&&x.g!==v.g))return J({e:'elig',ev:v.id},400);E.push([v.id,pen])}
      if(yes&&(pens.length<v.min||pens.length>v.max))return J({e:'count',ev:v.id},400);
      Y.push([v.id,yes])}
    const ins=(t,c,rows)=>env.DB.prepare(`INSERT INTO ${t}(udise,ev,${c}) SELECT ?,json_extract(value,'$[0]'),json_extract(value,'$[1]') FROM json_each(?)`).bind(udise,JSON.stringify(rows));
    await env.DB.batch([env.DB.prepare('DELETE FROM sp_entry WHERE udise=? AND ev NOT IN (SELECT value FROM json_each(?))').bind(udise,keep),env.DB.prepare('DELETE FROM sp_ans WHERE udise=? AND ev NOT IN (SELECT value FROM json_each(?))').bind(udise,keep),ins('sp_entry','pen',E),ins('sp_ans','yes',Y),spTouch(env,udise,upd)]);
    return J({ok:1,sub:upd})}
  return J({e:'nf'},404);
}

async function omApi(env,p,b,udise){ // शिष्यवृत्ती सराव OMR निकाल (शाळा व शिक्षक लॉगिन)
    await omEns(env);
    if(p==='/api/s/omrls'){
      const st=(await env.DB.prepare('SELECT pen,cls c,div d,name n FROM roster WHERE udise=? AND cls IN (4,7) ORDER BY cls,div,name').bind(udise).all()).results||[];
      const rs=(await env.DB.prepare('SELECT pen,paper,st,ans,sc,tot,sub,upd FROM sch_omr WHERE udise=?').bind(udise).all()).results||[];
      return J({ok:1,st,rs})}
    const pen=cl(b.pen,20).replace(/\D/g,''),pp=cl(b.paper,12);
    if(!/^[pq][me]\d{2}#[a01]$/.test(pp)||!(await env.DB.prepare('SELECT 1 x FROM roster WHERE pen=? AND udise=? AND cls IN (4,7)').bind(pen,udise).first()))return J({e:'arg'},400);
    if(p==='/api/s/omrdel'){await env.DB.prepare('DELETE FROM sch_omr WHERE udise=? AND pen=? AND paper=?').bind(udise,pen,pp).run();return J({ok:1})}
    const ans=String(b.ans||''),sc=parseInt(b.sc),tot=parseInt(b.tot),sb=cl(JSON.stringify(Array.isArray(b.sub)?b.sub.slice(0,3).map(x=>[String(x&&x[0]||'').slice(0,30),parseInt(x&&x[1])||0,parseInt(x&&x[2])||0]):[]),300);
    if(!/^[0-4]{1,120}$/.test(ans)||!/^[ABCD]$/.test(b.st)||!(sc>=0&&sc<=tot&&tot>=1&&tot<=120))return J({e:'arg'},400);
    await env.DB.prepare('INSERT INTO sch_omr(udise,pen,paper,st,ans,sc,tot,sub,upd) VALUES(?,?,?,?,?,?,?,?,?) ON CONFLICT(udise,pen,paper) DO UPDATE SET st=excluded.st,ans=excluded.ans,sc=excluded.sc,tot=excluded.tot,sub=excluded.sub,upd=excluded.upd').bind(udise,pen,pp,b.st,ans,sc,tot,sb,new Date().toISOString()).run();
    return J({ok:1})}
let OMOK=false;async function omEns(env){if(OMOK)return;await env.DB.prepare('CREATE TABLE IF NOT EXISTS sch_omr(udise TEXT, pen TEXT, paper TEXT, st TEXT, ans TEXT, sc INTEGER, tot INTEGER, sub TEXT, upd TEXT, PRIMARY KEY(udise,pen,paper))').run();OMOK=true}
// केंद्राचेच सामने निवडा. जुन्या (केंद्रकोड नसलेल्या) नोंदी त्यातील संघ/खेळाडू ज्या केंद्राचे त्यालाच दिसतात.
function spBrMine(all,code,mine){const out={};
  for(const x of all){const i=x.ev.indexOf('|');if(i>=0){if(x.ev.slice(0,i)===code)out[x.ev.slice(i+1)]=x.js;continue}
    let p=[];try{p=JSON.parse(x.js).p||[]}catch(e){}if(!out[x.ev]&&mine[x.ev]&&p.some(k=>k&&mine[x.ev].has(k)))out[x.ev]=x.js}
  return Object.keys(out).map(ev=>({ev,js:out[ev]}))}
async function spCentre(p,env,t,b){
  if(!Object.hasOwn(SP_CEN,t.uname))return J({e:'na'},403);
  if(p==='/api/o/spchk')return J({ok:1});
  await spEns(env);
  const schools=(await env.DB.prepare('SELECT c.udise u,s.name n,x.upd sub FROM sch_center c LEFT JOIN schools s ON s.udise=c.udise LEFT JOIN sp_sub x ON x.udise=c.udise WHERE c.code=? ORDER BY s.name').bind(t.uname).all()).results||[];
  const rows=(await env.DB.prepare('SELECT e.ev,e.udise,e.pen,r.name n,r.cls c,i.dob b,i.gr j,i.gender g FROM sp_entry e JOIN sch_center k ON k.udise=e.udise AND k.code=? JOIN roster r ON r.pen=e.pen LEFT JOIN sinfo i ON i.pen=r.pen ORDER BY e.udise,r.cls,r.name').bind(t.uname).all()).results||[];
  const pat=(await env.DB.prepare('SELECT DISTINCT r.udise u,r.cls c,i.gender g FROM roster r JOIN sch_center k ON k.udise=r.udise AND k.code=? LEFT JOIN sinfo i ON i.pen=r.pen WHERE r.cls BETWEEN 3 AND 8').bind(t.uname).all()).results||[];
  const done=(await env.DB.prepare('SELECT udise,ev FROM sp_ans UNION SELECT udise,ev FROM sp_entry').all()).results||[];
  const lk=await spLock(env,t.uname);
  for(const x of schools){const ap=new Set(spApp(pat.filter(r=>r.u===x.u)).map(v=>v.id));x.total=ap.size;const dn=new Set(done.filter(d=>d.udise===x.u).map(d=>d.ev));x.done=[...ap].filter(id=>dn.has(id)||lk.has(id)).length}
  const xt=((await env.DB.prepare('SELECT a.ev,a.udise FROM sp_ans a JOIN sch_center k ON k.udise=a.udise AND k.code=? WHERE a.yes=1').bind(t.uname).all()).results||[]).filter(a=>{const v=SP_EV.find(y=>y.id===a.ev);return v&&v.tm&&!rows.some(r=>r.ev===a.ev&&r.udise===a.udise)}).map(a=>({ev:a.ev,udise:a.udise})); // संघ 'होय' पण खेळाडू यादी नाही
  const saveRes=async(v,items)=>{ // गुण/क्रमांक जतन
    const ok=new Set(rows.filter(r=>r.ev===v.id).map(r=>v.tm?r.udise:r.pen));if(v.tm)xt.filter(x=>x.ev===v.id).forEach(x=>ok.add(x.udise));
    const ins=[];for(const it of items){const k=String(it&&it.k||'');if(!ok.has(k))continue;const rk=+it.rk,mk=String(it.mk==null?'':it.mk).trim().slice(0,40);if(!(rk>=1&&rk<=3)&&!mk)continue;ins.push(env.DB.prepare('INSERT INTO sp_res(ev,k,rk,mk) VALUES(?,?,?,?)').bind(v.id,k,rk>=1&&rk<=3?rk:0,mk))}
    await env.DB.batch([...[...ok].map(k=>env.DB.prepare('DELETE FROM sp_res WHERE ev=? AND k=?').bind(v.id,k)),...ins]);return ins.length};
  if(p==='/api/o/spph'){ // केंद्रातील एका शाळेच्या स्पर्धकांचेच फोटो
    const u=String(b&&b.udise||''),mine=new Set(rows.filter(r=>r.udise===u).map(r=>r.pen));if(!mine.size)return J({ok:1,img:{}});
    const all=await spPhotos(env,u),img={};for(const k of mine)if(all[k])img[k]=all[k];return J({ok:1,img})}
  if(p==='/api/o/spsave'){ // b.ev, b.items=[{k,rk,mk}]
    const v=SP_EV.find(x=>x.id===(b&&b.ev));if(!v||!Array.isArray(b.items))return J({e:'args'},400);
    return J({ok:1,n:await saveRes(v,b.items)})}
  if(p==='/api/o/spcm'){ // कला/क्रीडा समिती (पंच): केंद्रातील शिक्षकांमधून निवड
    const ts=(await env.DB.prepare("SELECT t.shalarth sh,t.name n,t.udise u,t.mobile m FROM teachers t JOIN sch_center c ON c.udise=t.udise AND c.code=? WHERE t.status='ok' ORDER BY t.udise,t.name").bind(t.uname).all()).results||[];
    const ok=new Set(ts.map(x=>x.sh));
    if(Array.isArray(b&&b.sel)){const ins=[];for(const it of b.sel){const sh=String(it&&it.sh||'');if(!ok.has(sh))continue;for(const g of ['A','S','Q'])if(Array.isArray(it.g)&&it.g.includes(g))ins.push(env.DB.prepare('INSERT OR IGNORE INTO sp_cm(sh,grp) VALUES(?,?)').bind(sh,g))}
      await env.DB.batch([...[...ok].map(sh=>env.DB.prepare('DELETE FROM sp_cm WHERE sh=?').bind(sh)),...ins])}
    const sl=(await env.DB.prepare('SELECT sh,grp FROM sp_cm').all()).results||[];
    return J({ok:1,t:ts.map(x=>({...x,g:sl.filter(y=>y.sh===x.sh).map(y=>y.grp)})),schools:schools.map(x=>({u:x.u,n:x.n}))})}
  if(p==='/api/o/spbr'){ // बाद फेरी (सामने): b.ev, b.js (JSON मजकूर), b.items (निकाल क्रमांक)
    const v=SP_EV.find(x=>x.id===(b&&b.ev));if(!v||typeof b.js!=='string'||b.js.length>8000)return J({e:'args'},400);
    try{JSON.parse(b.js)}catch(e){return J({e:'args'},400)}
    await env.DB.prepare('INSERT INTO sp_br(ev,js) VALUES(?,?) ON CONFLICT(ev) DO UPDATE SET js=excluded.js').bind(t.uname+'|'+v.id,b.js).run();
    if(Array.isArray(b.items))await saveRes(v,b.items);
    return J({ok:1})}
  const mine={};for(const x of rows){const v=SP_EV.find(y=>y.id===x.ev);if(v)(mine[x.ev]=mine[x.ev]||new Set()).add(v.tm?x.udise:x.pen)}
  for(const x of xt)(mine[x.ev]=mine[x.ev]||new Set()).add(x.udise);
  const res=((await env.DB.prepare('SELECT ev,k,rk,mk FROM sp_res').all()).results||[]).filter(x=>mine[x.ev]&&mine[x.ev].has(x.k));
  const br=spBrMine((await env.DB.prepare('SELECT ev,js FROM sp_br').all()).results||[],t.uname,mine);
  return J({ok:1,kn:SP_CEN[t.uname],ev:SP_EV,schools,rows,xt,res,br});
}
async function schoolApi(p,r,env){
  if(!p.startsWith('/api/s/'))return null;
  await slEnsure(env);const b=await body(r);
  if(p==='/api/s/login'){
    const u=cl(b.udise,11).replace(/\D/g,''),pw=cl(b.pw,40);
    if(u.length!==11)return J({e:'bad'},401);
    let sc=await env.DB.prepare('SELECT name FROM schools WHERE udise=?').bind(u).first();
    if(!sc){const sb=await env.DB.prepare('SELECT 1 x FROM school_bank WHERE udise=?').bind(u).first().catch(()=>null);if(!sb)return J({e:'bad'},401);sc={name:'UDISE '+u}}
    let x=await env.DB.prepare('SELECT * FROM school_login WHERE udise=?').bind(u).first();
    if(!x){const salt=rnd(8);await env.DB.prepare('INSERT OR IGNORE INTO school_login(udise,salt,pw,changed,fails) VALUES(?,?,?,0,0)').bind(u,salt,await hashPin('123456',salt)).run();x=await env.DB.prepare('SELECT * FROM school_login WHERE udise=?').bind(u).first()}
    if(x.fails>=8)return J({e:'locked'},429);
    if((await hashPin(pw,x.salt))!==x.pw){await env.DB.prepare('UPDATE school_login SET fails=fails+1 WHERE udise=?').bind(u).run();return J({e:'bad'},401)}
    const tok=rnd(24);await env.DB.prepare('UPDATE school_login SET fails=0,token=? WHERE udise=?').bind(tok,u).run();
    return J({ok:1,token:tok,udise:u,school:sc.name,changed:x.changed?1:0});
  }
  if(p==='/api/s/pwreq'){
    const role=cl(b.role,1),nm=cl(b.name,60),mo=cl(b.mobile,10).replace(/\D/g,'');let id=cl(b.id,20).toUpperCase().replace(/\s/g,'');
    if(nm.length<2||!okMob(mo))return J({e:'bad'},400);
    if(role==='T'){const x=await env.DB.prepare('SELECT udise FROM teachers WHERE shalarth=?').bind(id).first();if(!x)return J({e:'bad'},400);const c=await env.DB.prepare('SELECT code FROM sch_center WHERE udise=?').bind(x.udise).first();await pqPut(env,'T',id,nm,mo,x.udise,c?c.code:'');return J({ok:1})}
    if(role==='S'){id=id.replace(/\D/g,'');if(id.length!==11)return J({e:'bad'},400);const ok=await env.DB.prepare('SELECT 1 x FROM schools WHERE udise=?').bind(id).first()||await env.DB.prepare('SELECT 1 x FROM school_bank WHERE udise=?').bind(id).first().catch(()=>null);if(!ok)return J({e:'bad'},400);const c=await env.DB.prepare('SELECT code FROM sch_center WHERE udise=?').bind(id).first();await pqPut(env,'S',id,nm,mo,id,c?c.code:'');return J({ok:1})}
    if(role==='K'){if(/^\d{7}$/.test(id))id='CLU'+id;if(!isOff(id)&&!(await cenAll(env))[id])return J({e:'bad'},400);await pqPut(env,'K',id,nm,mo,'',id);return J({ok:1})}
    return J({e:'bad'},400);
  }
  if(p==='/api/s/forgot'){
    const u=cl(b.udise,11).replace(/\D/g,''),nm=cl(b.name,60),mo=cl(b.mobile,10);
    if(u.length!==11||nm.length<2||!okMob(mo))return J({e:'bad'},400);
    const ok=await env.DB.prepare('SELECT 1 x FROM schools WHERE udise=?').bind(u).first()||await env.DB.prepare('SELECT 1 x FROM school_bank WHERE udise=?').bind(u).first().catch(()=>null);
    if(!ok)return J({e:'bad'},400);
    await env.DB.prepare('INSERT INTO pw_req(udise,name,mobile,ts) VALUES(?,?,?,?) ON CONFLICT(udise) DO UPDATE SET name=excluded.name,mobile=excluded.mobile,ts=excluded.ts').bind(u,nm,mo,new Date(Date.now()+19800000).toISOString().slice(0,16).replace('T',' ')).run();
    {const c=await env.DB.prepare('SELECT code FROM sch_center WHERE udise=?').bind(u).first();await pqPut(env,'S',u,nm,mo,u,c?c.code:'')}
    return J({ok:1});
  }
  const t=await schoolAuth(env,b);if(!t)return J({e:'auth'},401);
  if(!t.changed&&p!=='/api/s/chpw')return J({e:'pwchg'},403); // सुरुवातीचा पासवर्ड बदलेपर्यंत दुसरे काही चालत नाही
  if(p.startsWith('/api/s/sp')&&['/api/s/spchk','/api/s/spget','/api/s/spall','/api/s/spphget','/api/s/spphput'].includes(p))return spSchool(p,b,env,t.udise);
  if(p==='/api/s/pqlist'||p==='/api/s/pqdo'){
    await pqEns(env);
    if(p==='/api/s/pqlist'){const rs=(await env.DB.prepare("SELECT * FROM pwq WHERE role='T' AND udise=? ORDER BY ts DESC LIMIT 100").bind(t.udise).all()).results||[];return J({ok:1,n:rs.length,rows:b.c?[]:rs.map(x=>pqRow(x,{}))})}
    const who=cl(b.who,20).toUpperCase(),x=await env.DB.prepare("SELECT * FROM pwq WHERE role='T' AND who=? AND udise=?").bind(who,t.udise).first();if(!x)return J({e:'na'},403);
    if(b.rej){await env.DB.prepare("DELETE FROM pwq WHERE role='T' AND who=?").bind(who).run();return J({ok:1})}
    const pin=await tPin(env,who);await env.DB.prepare("DELETE FROM pwq WHERE role='T' AND who=?").bind(who).run();return J({ok:1,pin,mobile:x.mobile,name:x.name,role:'T'});
  }
  if(p==='/api/s/fmlist'||p==='/api/s/fmsub'){const cr=await env.DB.prepare('SELECT code FROM sch_center WHERE udise=?').bind(t.udise).first();return fmRespond(env,p,b,'S:'+t.udise,cr&&cr.code,'S')}
  if(p==='/api/s/nlist'||p==='/api/s/nread'){
    await ntEns(env);const cr=await env.DB.prepare('SELECT code FROM sch_center WHERE udise=?').bind(t.udise).first(),lk='%,'+(cr?cr.code:'-')+',%',who='S:'+t.udise;
    if(p==='/api/s/nread'){const id=parseInt(b.id)||0,x=await env.DB.prepare("SELECT id FROM nt_notice WHERE id=? AND to_sc=1 AND (cens='' OR cens LIKE ?)").bind(id,lk).first();if(x)await env.DB.prepare('INSERT OR IGNORE INTO nt_read(nid,who,ts) VALUES(?,?,?)').bind(id,who,Date.now()).run();return J({ok:1})}
    const rs=(await env.DB.prepare("SELECT * FROM nt_notice WHERE to_sc=1 AND (cens='' OR cens LIKE ?) ORDER BY id DESC LIMIT 60").bind(lk).all()).results||[];
    const rd=new Set(((await env.DB.prepare('SELECT nid FROM nt_read WHERE who=?').bind(who).all()).results||[]).map(x=>x.nid));
    const rows=ntRows(rs,rd,'-');return J({ok:1,un:rows.filter(x=>!x.r).length,rows:b.c?[]:rows});
  }
  if(p==='/api/s/fuel'){const {D,M}=await fuMap(env,r,'=?',[t.udise]);return J({ok:1,ms:fuRow(D,M,t.udise)})}
  if(p==='/api/s/chpw'){
    const old=cl(b.old,40),nw=cl(b.nw,40);
    if(nw.length<6||nw==='123456')return J({e:'weak'},400);
    if(old&&(await hashPin(old,t.salt))!==t.pw)return J({e:'bad'},401);
    const salt=rnd(8);await env.DB.prepare('UPDATE school_login SET salt=?,pw=?,changed=1 WHERE udise=?').bind(salt,await hashPin(nw,salt),t.udise).run();
    return J({ok:1});
  }
  if(p==='/api/s/geo'||p==='/api/s/geoset'){
    await geoEns(env);
    if(p==='/api/s/geoset'){const g=geoClean(b);if(!g)return J({e:'arg'},400);await geoPut(env,t.udise,g,'S');}
    const x=await env.DB.prepare('SELECT lat,lng,acc,by,upd FROM sch_geo WHERE udise=?').bind(t.udise).first();
    return J({ok:1,g:x?{lat:x.lat,lng:x.lng,acc:x.acc,by:x.by,up:x.upd}:null});
  }
  if(p==='/api/s/mdm'||p==='/api/s/mdmsave'||p==='/api/s/mdmfwd'){
    await mdmEns(env);const mon=cl(b.mon,7);if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(mon))return J({e:'mon'},400);
    if(p==='/api/s/mdmsave'){if(!Array.isArray(b.d))return J({e:'bad'},400);const now=new Date().toISOString();const q=await mdmUp(env,mon,t.udise,b.d,now).run();if(q&&q.meta&&q.meta.changes===0)return J({e:'locked'},409);return J({ok:1,up:now})}
    if(p==='/api/s/mdmfwd'){const q=await mdmFwd(env,mon,t.udise,'शाळा',cl(b.up,30));return J(q,q.ok?200:400)}
    const x=await env.DB.prepare('SELECT d,up,st,sat,rr FROM mdm WHERE mon=? AND udise=?').bind(mon,t.udise).first();let d=null;try{d=x?JSON.parse(x.d):null}catch(e){}
    return J({ok:1,mon,d,up:x?x.up:'',st:x?x.st||'':'',sat:x?x.sat||'':'',rr:x?x.rr||'':'',prev:(await mdmPrev(env,mon,new Set([t.udise])))[t.udise]||null,auto:(await mdmAuto(env,mon,new Set([t.udise])))[t.udise]||null});
  }
  if(p==='/api/s/prop'||p==='/api/s/propsave'||p==='/api/s/propdel'||p==='/api/s/propimg'){
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS sch_prop(udise TEXT, kind INTEGER, img TEXT, upd TEXT, PRIMARY KEY(udise,kind))").run();
    const kd=parseInt(b.k||b.id)||0,pre='prop/'+t.udise+'/'+kd+'-';
    if(p!=='/api/s/prop'&&kd!==1&&kd!==2)return J({e:'arg'},400);
    const row=async()=>await env.DB.prepare('SELECT img FROM sch_prop WHERE udise=? AND kind=?').bind(t.udise,kd).first();
    if(p==='/api/s/propimg'){const x=await row();return phGet(env,x&&x.img,'prop/'+t.udise+'/',b.n)}
    if(p==='/api/s/propdel'){const x=await row();if(x){await phDel(env,x.img,'prop/'+t.udise+'/');await env.DB.prepare('DELETE FROM sch_prop WHERE udise=? AND kind=?').bind(t.udise,kd).run()}return J({ok:1})}
    if(p==='/api/s/propsave'){
      if(!Array.isArray(b.imgs)||!b.imgs.length)return J({e:'arg'},400);
      const x=await row();let old=[];try{old=JSON.parse((x&&x.img)||'[]')}catch(e){}
      const ph=await phPut(env,b.imgs,pre+Date.now().toString(36)+'-',old);if(ph.e)return J({e:ph.e},400);
      await env.DB.prepare('INSERT INTO sch_prop(udise,kind,img,upd) VALUES(?,?,?,?) ON CONFLICT(udise,kind) DO UPDATE SET img=excluded.img,upd=excluded.upd').bind(t.udise,kd,JSON.stringify(ph.keys),new Date().toISOString()).run();
      return J({ok:1});
    }
    const rs=(await env.DB.prepare('SELECT kind,img,upd FROM sch_prop WHERE udise=?').bind(t.udise).all()).results||[];
    return J({ok:1,rows:rs.map(x=>({k:x.kind,n:phN(x.img),upd:x.upd}))});
  }
  if(p==='/api/s/lv'||p==='/api/s/lvsave'||p==='/api/s/lvdel'||p==='/api/s/lvact'||p==='/api/s/lvimg'){
    await lvEns(env);const pre='lv/'+t.udise+'/';
    if(p==='/api/s/lvimg'){const x=await env.DB.prepare('SELECT img FROM sch_lv WHERE id=? AND udise=?').bind(parseInt(b.id)||0,t.udise).first();return phGet(env,x&&x.img,pre,b.n)}
    if(p==='/api/s/lvdel'){ /* मंजूर रजा बदलत नाही; कारणासह रद्द होते व नोंद जपली जाते */
      const id=parseInt(b.id)||0,why=cl(b.why,200);if(why.length<3)return J({e:'why'},400);
      const x=await env.DB.prepare('SELECT * FROM sch_lv WHERE id=? AND udise=?').bind(id,t.udise).first();if(!x)return J({e:'nf'},404);const now=new Date().toISOString();
      const st=[env.DB.prepare('INSERT INTO sch_lv_cx(udise,shalarth,tname,typ,fd,td,days,rm,img,app,why,upd) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)').bind(x.udise,x.shalarth,x.tname,x.typ,x.fd,x.td,x.days,x.rm,x.img,x.app||null,why,now),env.DB.prepare('DELETE FROM sch_lv WHERE id=? AND udise=?').bind(id,t.udise)];
      if(x.app)st.push(env.DB.prepare("UPDATE tch_leave SET st='X',hrm=?,hup=? WHERE id=?").bind(why,now,x.app));
      await env.DB.batch(st);return J({ok:1})}
    if(p==='/api/s/lvact'){
      const x=await env.DB.prepare("SELECT * FROM tch_leave WHERE id=? AND udise=? AND st='F'").bind(parseInt(b.id)||0,t.udise).first();if(!x)return J({e:'nf'},404);const now=new Date().toISOString();
      if(b.act==='ret'){const rm=cl(b.rm,200);if(rm.length<3)return J({e:'why'},400);await env.DB.prepare("UPDATE tch_leave SET st='R',hrm=?,hup=? WHERE id=? AND st='F'").bind(rm,now,x.id).run();return J({ok:1})}
      if(b.act!=='ok')return J({e:'arg'},400);
      if(await lvOver(env,x.shalarth,x.fd,x.td,x.days))return J({e:'dup'},409);
      const u=await env.DB.prepare("UPDATE tch_leave SET st='A',hrm='',hup=? WHERE id=? AND st='F'").bind(now,x.id).run();if(!u.meta.changes)return J({e:'nf'},404);
      await env.DB.prepare('INSERT INTO sch_lv(udise,shalarth,tname,typ,fd,td,days,rm,img,upd,app) VALUES(?,?,?,?,?,?,?,?,?,?,?)').bind(t.udise,x.shalarth,x.tname,x.typ,x.fd,x.td,x.days,x.reason,'[]',now,x.id).run();
      return J({ok:1})}
    if(p==='/api/s/lvsave'){
      const now=new Date().toISOString(),id=parseInt(b.id)||0;
      if(id){ /* आधीच्या नोंदीत फक्त अर्जाचा फोटो जोडता/बदलता येतो */
        const x=await env.DB.prepare('SELECT img FROM sch_lv WHERE id=? AND udise=?').bind(id,t.udise).first();if(!x)return J({e:'nf'},404);let old=[];try{old=JSON.parse(x.img||'[]')}catch(e){}
        const ph=await phPut(env,b.imgs,pre+Date.now().toString(36)+'-',old);if(ph.e)return J({e:ph.e},400);
        await env.DB.prepare('UPDATE sch_lv SET img=?,upd=? WHERE id=? AND udise=?').bind(JSON.stringify(ph.keys),now,id,t.udise).run();return J({ok:1})}
      const dt=v=>/^\d{4}-\d{2}-\d{2}$/.test(cl(v,10))?cl(v,10):'',fd=dt(b.fd),td=dt(b.td),typ=cl(b.typ,40),rm=cl(b.rm,300),sh=cl(b.sh,20).toUpperCase().replace(/\s/g,'');
      if(!fd||!td||td<fd||!typ)return J({e:'arg'},400);const tc=await env.DB.prepare('SELECT name FROM teachers WHERE shalarth=? AND udise=?').bind(sh,t.udise).first();if(!tc)return J({e:'teacher'},400);
      const span=Math.min(400,Math.round((Date.parse(td)-Date.parse(fd))/864e5)+1),half=Math.round((+b.days||0)*2)/2,days=half>0&&half<=span?half:span;
      if(await lvOver(env,sh,fd,td,days))return J({e:'dup'},409);
      if((await env.DB.prepare('SELECT COUNT(*) c FROM sch_lv WHERE udise=?').bind(t.udise).first()).c>=1500)return J({e:'max'},400);
      const ph=await phPut(env,b.imgs,pre+Date.now().toString(36)+'-',[]);if(ph.e)return J({e:ph.e},400);
      await env.DB.prepare('INSERT INTO sch_lv(udise,shalarth,tname,typ,fd,td,days,rm,img,upd) VALUES(?,?,?,?,?,?,?,?,?,?)').bind(t.udise,sh,tc.name,typ,fd,td,days,rm,JSON.stringify(ph.keys),now).run();
      return J({ok:1});
    }
    const [tl,rs,pend,cx]=await Promise.all([env.DB.prepare('SELECT shalarth sh,name n FROM teachers WHERE udise=? ORDER BY name').bind(t.udise).all(),env.DB.prepare('SELECT id,shalarth sh,tname tn,typ,fd,td,days,rm,img,upd FROM sch_lv WHERE udise=? ORDER BY fd DESC,id DESC LIMIT 400').bind(t.udise).all(),env.DB.prepare("SELECT id,tname tn,typ,fd,td,days,reason rm FROM tch_leave WHERE udise=? AND st='F' ORDER BY fd").bind(t.udise).all(),env.DB.prepare('SELECT tname tn,typ,fd,td,days,why FROM sch_lv_cx WHERE udise=? ORDER BY upd DESC LIMIT 50').bind(t.udise).all()]);
    return J({ok:1,teachers:tl.results,pend:pend.results,cx:cx.results,rows:rs.results.map(x=>({id:x.id,sh:x.sh,tn:x.tn,typ:x.typ,fd:x.fd,td:x.td,days:x.days,rm:x.rm,n:phN(x.img),upd:x.upd}))});
  }
  if(p==='/api/s/dist'){
    const k=cl(b.kind,10);if(!SCH_DIST.includes(k))return J({e:'bad'},400);
    const rows=(await env.DB.prepare('SELECT r.pen,r.cls,r.div,r.name,r.med,s.gender,d.got,d.date,d.sz1,d.sz2 FROM roster r LEFT JOIN sinfo s ON s.pen=r.pen LEFT JOIN sch_dist d ON d.pen=r.pen AND d.udise=r.udise AND d.kind=? WHERE r.udise=? ORDER BY r.cls,r.div,r.name LIMIT 1000').bind(k,t.udise).all()).results;
    return J({ok:1,rows});
  }
  if(p==='/api/s/distsave'){
    const k=cl(b.kind,10);if(!SCH_DIST.includes(k))return J({e:'bad'},400);
    const now=istDay(),st=[];
    for(const x of (Array.isArray(b.rows)?b.rows:[]).slice(0,200)){
      const pen=cl(x.pen,11).replace(/\D/g,'');if(pen.length!==11)continue;
      const s1=cl(x.s1,10),s2=cl(x.s2,10);
      if(!x.got&&!s1&&!s2){st.push(env.DB.prepare('DELETE FROM sch_dist WHERE udise=? AND kind=? AND pen=?').bind(t.udise,k,pen));continue}
      const d=x.got&&/^\d{4}-\d\d-\d\d$/.test(x.date||'')?x.date:'';
      st.push(env.DB.prepare('INSERT INTO sch_dist(udise,kind,pen,got,date,upd,sz1,sz2) SELECT ?,?,?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM roster WHERE pen=? AND udise=?) ON CONFLICT(udise,kind,pen) DO UPDATE SET got=excluded.got,date=excluded.date,upd=excluded.upd,sz1=excluded.sz1,sz2=excluded.sz2').bind(t.udise,k,pen,x.got?1:0,d,now,s1,s2,pen,t.udise));
    }
    if(st.length)await env.DB.batch(st);return J({ok:1,n:st.length});
  }
  if(p==='/api/s/bso')return J(await bsOne(env,r,t.udise,b.ty));
  if(p==='/api/s/bsosave'){const f=b.f&&typeof b.f==='object'?b.f:{},o={};for(const k of Object.keys(f).slice(0,400)){if(/^[a-z0-9_]{1,12}$/.test(k))o[k]=cl(f[k],120)}await cfgUp(env,bsKey(BSTY.includes(b.ty)?b.ty:'boot',t.udise),JSON.stringify(o)).run();return J({ok:1})}
  if(p==='/api/s/sm'){await smEns(env,r);const s=await env.DB.prepare('SELECT hm,p15,p68,tot,pe FROM sanch_m WHERE udise=?').bind(t.udise).first(),y=await env.DB.prepare("SELECT v FROM cfg WHERE k='smyr'").first(),x=await smWork(env,t.udise);return J({ok:1,yr:y?y.v:'',s:s||null,w:x.w,L:x.L})}
  if(p==='/api/s/rbook'){await rbEns(env);const r=await env.DB.prepare('SELECT data,upd FROM sch_rbook WHERE udise=?').bind(t.udise).first();let d={};try{d=JSON.parse(r&&r.data||'{}')}catch(e){}return J({ok:1,d,upd:r?r.upd:''})}
  if(p==='/api/s/rbsave'){await rbEns(env);const k={},src=(b.d&&b.d.k)||{};for(const id of Object.keys(src).slice(0,150)){if(!/^c\d{1,3}$/.test(id))continue;const s=cl(src[id]&&src[id].s,1),d=cl(src[id]&&src[id].d,10);if(!/^[YPNX]$/.test(s))continue;k[id]=/^\d{4}-\d\d-\d\d$/.test(d)?{s,d}:{s}}
    const upd=istDay();await env.DB.prepare('INSERT INTO sch_rbook(udise,data,upd) VALUES(?,?,?) ON CONFLICT(udise) DO UPDATE SET data=excluded.data,upd=excluded.upd').bind(t.udise,JSON.stringify({k}),upd).run();return J({ok:1,upd})}
  if(p==='/api/s/bona'){ // बोनाफाईड: विद्यार्थी तपशील + अनुक्रमांक
    const pen=cl(b.pen,20),r=await env.DB.prepare('SELECT r.pen,r.cls,r.div,r.name,i.gender,i.cat,i.dob,i.father,i.mother,i.gr FROM roster r LEFT JOIN sinfo i ON i.pen=r.pen WHERE r.udise=? AND r.pen=?').bind(t.udise,pen).first();if(!r)return J({e:'nf'},404);
    await tcEns(env);const hm=await env.DB.prepare('SELECT t.name FROM cfg c JOIN teachers t ON t.shalarth=c.v WHERE c.k=?').bind('hmt:'+t.udise).first(),ct=await env.DB.prepare('SELECT t.name FROM tclasses c JOIN teachers t ON t.id=c.tid WHERE c.udise=? AND c.cls=? AND c.div=? AND c.ct=1 LIMIT 1').bind(t.udise,r.cls,r.div).first();
    let no=0;if(b.inc){const k='bon:'+t.udise+':'+cl(b.ay,9),o=await env.DB.prepare('SELECT v FROM cfg WHERE k=?').bind(k).first();no=(parseInt(o&&o.v)||0)+1;await cfgUp(env,k,String(no)).run()}
    /* PEN ला जोडलेला फोटो: आधी CCE/स्पर्धा नोंदीतील, नसल्यास विद्यार्थी माहिती फॉर्ममधील (फक्त याच शाळेचा) */
    let ph='';try{const q=await env.DB.prepare("SELECT v FROM cce_doc WHERE udise=? AND kind='ph' AND k=? ORDER BY upd DESC LIMIT 1").bind(t.udise,pen).first();if(q){let v=q.v;try{v=JSON.parse(v)}catch(e){}if(typeof v==='string'&&v.startsWith('data:image/'))ph=v}}catch(e){}
    if(!ph)try{await kyEns(env);const k=await env.DB.prepare('SELECT photo FROM stu_kyc WHERE pen=? AND udise=?').bind(pen,t.udise).first();if(k&&k.photo)ph=await kyImg(env,k.photo)||''}catch(e){}
    return J({ok:1,s:r,ph,hm:hm?hm.name:'',ct:ct?ct.name:'',no});
  }
  if(p==='/api/s/schl'){ // इ. 4 थी व 7 वी: शिष्यवृत्ती नोंदणी माहिती (आधार मुखवटा)
    await kyEns(env);const rs=(await env.DB.prepare("SELECT r.pen,r.cls,r.div,r.name,r.med rmed,i.gender,i.dob idob,i.cat icat,i.father,i.mother,i.mobile imob,i.extra,k.a4,k.photo,k.aenr,k.mob,k.email,k.inc,k.dom,k.land,k.dis,k.wri,k.cat,k.med,k.dob FROM roster r LEFT JOIN sinfo i ON i.pen=r.pen LEFT JOIN stu_kyc k ON k.pen=r.pen WHERE r.udise=? AND r.cls IN (4,7) ORDER BY r.cls,r.div,r.name").bind(t.udise).all()).results||[];
    return J({ok:1,key:env.AADHAAR_KEY?1:0,rows:rs.map(x=>{let e={};try{e=JSON.parse(x.extra||'{}')}catch(_){}return {pen:x.pen,c:x.cls,d:x.div,n:x.name,g:x.gender||'',f:x.father||'',mo:x.mother||'',rmed:x.rmed||'',idob:x.idob||'',icat:x.icat||'',imob:x.imob||'',iemail:e.email||'',icwsn:e.cwsn||'',a4:x.a4||'',ph:x.photo?1:0,k:Object.fromEntries(KYF.map(f=>[f,x[f]||'']))}})})}
  if(/^\/api\/s\/omr(ls|save|del)$/.test(p))return omApi(env,p,b,t.udise);
  if(p==='/api/s/schph'){await kyEns(env);const k=await env.DB.prepare('SELECT photo FROM stu_kyc WHERE pen=? AND udise=?').bind(cl(b.pen,20),t.udise).first();return J({ok:1,img:await kyImg(env,k&&k.photo)})}
  if(p==='/api/s/schlsave'){try{return await kySave(env,t,b)}catch(e){return J({e:'srv',m:String(e&&e.message||e).slice(0,120)},500)}}

  if(p==='/api/s/cwsn'){await cwEns(env);const rs=(await env.DB.prepare('SELECT pen p,udise u,name n,g,cls c,sec d,imp i FROM cwsn WHERE udise=?').bind(t.udise).all()).results||[];const fa=await env.DB.prepare('SELECT v FROM cfg WHERE k=?').bind('cwal:'+t.udise).first();let am={};try{am=JSON.parse(fa&&fa.v||'{}')}catch(e){}rs.forEach(x=>{x.a=am[x.p]||''});return J({ok:1,rows:rs})}
  if(p==='/api/s/cwalsave'){await cwEns(env);const ps=new Map(((await env.DB.prepare('SELECT pen,g FROM cwsn WHERE udise=?').bind(t.udise).all()).results||[]).map(x=>[x.pen,x.g])),a={},m=b.a&&typeof b.a==='object'?b.a:{};for(const k of Object.keys(m).slice(0,400)){if(!ps.has(k))continue;let v=[...new Set(String(m[k]||'').replace(/[^etrs]/g,''))].join('');if(ps.get(k)!=='F')v=v.replace('s','');if(v)a[k]=v}await cfgUp(env,'cwal:'+t.udise,JSON.stringify(a)).run();return J({ok:1,a})}
  if(p==='/api/s/stu'){ // शाळा: स्वतःचे विद्यार्थी (वर्गनिहाय)
    const rs=(await env.DB.prepare('SELECT r.pen p,r.cls c,r.div d,r.name n,i.gender g,i.cat k FROM roster r LEFT JOIN sinfo i ON i.pen=r.pen WHERE r.udise=? ORDER BY r.cls,r.div,r.name').bind(t.udise).all()).results||[];
    return J({ok:1,rows:rs});
  }
  if(p==='/api/s/rsget'||p==='/api/s/rssave'){await rsEns(env);const k=parseInt(b.cls)||0,dv=cl(b.div,2).toUpperCase(),yr=cl(b.yr,7);if(k<9||k>10||!/^[A-Z]{1,2}$/.test(dv)||!/^20\d\d-\d\d$/.test(yr))return J({e:'args'});
    const rs=(await env.DB.prepare('SELECT r.pen p,r.name n,i.gender g,i.cat k,i.mother mo,i.dob b,i.addr a,i.mobile mb,i.roll rl,i.gr gr FROM roster r LEFT JOIN sinfo i ON i.pen=r.pen WHERE r.udise=? AND r.cls=? AND r.div=? ORDER BY r.name').bind(t.udise,k,dv).all()).results||[];
    if(p==='/api/s/rssave'){const sj=cl(b.subj,12);if(!/^[a-z_]{2,12}$/.test(sj))return J({e:'args'});const ok=new Set(rs.map(x=>x.p));ok.add('');const rows=(Array.isArray(b.rows)?b.rows:[]).slice(0,150);const ops=[];
      for(const x of rows){const pen=cl(x&&x.pen,20);if(!ok.has(pen))continue;const d=JSON.stringify(x.d&&typeof x.d==='object'?x.d:{});if(d.length>600)continue;ops.push(env.DB.prepare('INSERT INTO rs_marks(udise,yr,cls,dv,subj,pen,d,upd) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(udise,yr,cls,dv,subj,pen) DO UPDATE SET d=excluded.d,upd=excluded.upd').bind(t.udise,yr,k,dv,sj,pen,d,Date.now()))}
      for(let i=0;i<ops.length;i+=50)await env.DB.batch(ops.slice(i,i+50));return J({ok:1,n:ops.length})}
    const ms=(await env.DB.prepare('SELECT subj s,pen p,d FROM rs_marks WHERE udise=? AND yr=? AND cls=? AND dv=?').bind(t.udise,yr,k,dv).all()).results||[];
    return J({ok:1,st:rs,m:ms})}
  if(p==='/api/s/rsdv'){const rs=(await env.DB.prepare('SELECT cls c,div d,COUNT(*) n FROM roster WHERE udise=? AND cls>=9 AND cls<=10 GROUP BY cls,div ORDER BY cls,div').bind(t.udise).all()).results||[];return J({ok:1,rows:rs})}
  if(p==='/api/s/dash'){ // शाळा मुख्य पान: आजचा आढावा (फक्त या शाळेचे, कमी वाचन)
    const u=t.udise,td=istD(),mon=td.slice(0,7),pm=(()=>{const d=new Date(td+'T00:00:00Z');d.setUTCMonth(d.getUTCMonth()-1);return d.toISOString().slice(0,7)})(),q1=(s,...a)=>env.DB.prepare(s).bind(...a).first().catch(()=>null);
    await Promise.all([tCols(env),tcEns(env),mdmEns(env)]).catch(()=>{});
    const mrj=await q1("SELECT mon FROM mdm WHERE udise=? AND st='R' ORDER BY mon LIMIT 1",u);
    const [pmT,md0,md1,fm,tc,st,rq]=await Promise.all([q1('SELECT 1 x FROM pm_daily WHERE udise=? AND date=?',u,td),q1('SELECT up,st FROM mdm WHERE mon=? AND udise=?',pm,u),q1('SELECT up FROM mdm WHERE mon=? AND udise=?',mon,u),
      q1('SELECT submitted s,(SELECT COUNT(*) FROM json_each(data)) n FROM sch_form WHERE udise=?',u),
      q1("SELECT COUNT(*) n,SUM(CASE WHEN conf=1 THEN 1 ELSE 0 END) c FROM teachers WHERE udise=? AND status='ok'",u),
      q1("SELECT COUNT(*) n,SUM(CASE WHEN i.gender='M' THEN 1 ELSE 0 END) m,SUM(CASE WHEN i.gender='F' THEN 1 ELSE 0 END) f FROM roster r LEFT JOIN sinfo i ON i.pen=r.pen WHERE r.udise=?",u),
      rqList(env,'s','s',u).catch(()=>[])]);
    return J({ok:1,td,pmT:!!pmT,pmon:pm,md0:md0?md0.up||1:0,mst0:md0?md0.st||'':'',mrj:mrj?mrj.mon:'',md1:md1?md1.up||1:0,fs:fm?fm.s||'':'',fn:fm?fm.n||0:0,tn:tc?tc.n||0:0,tcf:tc?tc.c||0:0,sn:st?st.n||0:0,sm:st?st.m||0:0,sf:st?st.f||0:0,rq:(rq||[]).filter(x=>!x.closed&&!x.mine).length});
  }
  if(p==='/api/s/reqs'||p==='/api/s/reqsub'){
    const nm=((await env.DB.prepare('SELECT name FROM schools WHERE udise=?').bind(t.udise).first())||{}).name||t.udise;
    if(p==='/api/s/reqs')return J({ok:1,rows:await rqList(env,'s','s',t.udise)});
    return rqSub(env,'s','s',t.udise,nm,t.udise,b);
  }
  if(p==='/api/s/form'){
    const x=await env.DB.prepare('SELECT data,upd,by,submitted FROM sch_form WHERE udise=?').bind(t.udise).first();
    let d={};try{d=x&&x.data?JSON.parse(x.data):{}}catch(e){}
    return J({ok:1,data:d,upd:x?x.upd:'',by:x?x.by:'',submitted:x?x.submitted:''});
  }
  if(p==='/api/s/formsave'){
    const ch=b.data&&typeof b.data==='object'?b.data:{};
    const x=await env.DB.prepare('SELECT data FROM sch_form WHERE udise=?').bind(t.udise).first();
    let d={};try{d=x&&x.data?JSON.parse(x.data):{}}catch(e){}
    for(const k of Object.keys(ch).slice(0,400)){
      if(!/^[A-Z0-9_]{2,60}(#\d{1,2})?$/.test(k))continue;
      const v=ch[k];
      if(v===null||v===''||(Array.isArray(v)&&!v.length)){delete d[k];continue}
      d[k]=Array.isArray(v)?v.slice(0,20).map(s=>cl(s,80)):cl(v,1000);
    }
    const js=JSON.stringify(d);if(js.length>150000)return J({e:'big'},400);
    const sub=b.submit?istDay():null;
    await env.DB.prepare('INSERT INTO sch_form(udise,data,upd,by,submitted) VALUES(?,?,?,?,?) ON CONFLICT(udise) DO UPDATE SET data=excluded.data,upd=excluded.upd,by=excluded.by,submitted=COALESCE(excluded.submitted,sch_form.submitted)').bind(t.udise,js,istDay(),cl(b.by,40),sub).run();
    return J({ok:1,n:Object.keys(d).length});
  }
  if(p==='/api/s/books'){
    const rs=(await env.DB.prepare('SELECT cls,names FROM sch_books WHERE udise=?').bind(t.udise).all()).results;
    return J({ok:1,rows:rs});
  }
  if(p==='/api/s/bookssave'){
    const c=cl(b.cls,3).replace(/\D/g,'');if(!c)return J({e:'bad'},400);
    const nm=(Array.isArray(b.names)?b.names:[]).map(x=>cl(x,40)).filter(Boolean).slice(0,15);
    if(!nm.length)await env.DB.prepare('DELETE FROM sch_books WHERE udise=? AND cls=?').bind(t.udise,c).run();
    else await env.DB.prepare('INSERT INTO sch_books(udise,cls,names) VALUES(?,?,?) ON CONFLICT(udise,cls) DO UPDATE SET names=excluded.names').bind(t.udise,c,JSON.stringify(nm)).run();
    return J({ok:1});
  }
  if(p==='/api/s/bkrecv'){await bkEns(env);await schCols(env);
    const [nd,gt,sm]=await Promise.all([env.DB.prepare("SELECT udise u,cls,COALESCE(med,'') med,COUNT(*) n FROM roster WHERE udise=? GROUP BY cls,COALESCE(med,'')").bind(t.udise).all(),env.DB.prepare('SELECT med,cls,subj,got FROM bk_recv WHERE udise=?').bind(t.udise).all(),env.DB.prepare('SELECT med FROM schools WHERE udise=?').bind(t.udise).first()]);
    const sk=bkSM(sm&&sm.med);
    return J({ok:1,need:bkNeed(nd.results||[],()=>sk).map(x=>({cls:x[1],med:x[2],n:x[3]})),got:gt.results||[]});
  }
  if(p==='/api/s/bkrecvsave'){await bkEns(env);
    const rs=Array.isArray(b.rows)?b.rows.slice(0,400):[],ts=new Date().toISOString(),st=[];
    for(const x of rs){const md=['mr','kn','ur'].includes(x.med)?x.med:'',c=cl(x.cls,3).replace(/\D/g,''),sj=cl(x.subj,60);if(!md||!c||!sj)continue;
      if(x.got===''||x.got==null)st.push(env.DB.prepare('DELETE FROM bk_recv WHERE udise=? AND med=? AND cls=? AND subj=?').bind(t.udise,md,c,sj));
      else st.push(env.DB.prepare('INSERT INTO bk_recv(udise,med,cls,subj,got,upd) VALUES(?,?,?,?,?,?) ON CONFLICT(udise,med,cls,subj) DO UPDATE SET got=excluded.got,upd=excluded.upd').bind(t.udise,md,c,sj,Math.max(0,Math.min(9999,parseInt(x.got)||0)),ts))}
    if(st.length)await env.DB.batch(st);
    return J({ok:1,n:st.length});
  }
  if(p==='/api/s/bank'){
    const g=async(q,...a)=>{try{return await env.DB.prepare(q).bind(...a).first()}catch(e){return null}};
    const ga=async(q,...a)=>{try{return (await env.DB.prepare(q).bind(...a).all()).results}catch(e){return []}};
    const pm=await g('SELECT tan,acct FROM school_bank WHERE udise=?',t.udise);
    await snaFix(env);
    const sna=await g('SELECT mhsn,bank,branch,acct,ifsc,hm,hm_mob FROM school_sna WHERE udise=?',t.udise);
    const cooks=await ga('SELECT name,role,bank,ifsc,acct FROM pm_cook WHERE udise=? ORDER BY name',t.udise);
    const own=await ga('SELECT kind,holder,bank,branch,acct,ifsc,upd FROM sch_bank WHERE udise=?',t.udise);
    const o={};own.forEach(x=>o[x.kind]=x);
    return J({ok:1,pm:pm||{},sna:sna||{},cooks,own:o});
  }
  if(p==='/api/s/banksave'){
    const kind=b.kind==='shalarth'||b.kind==='nbs'?b.kind:'';if(!kind)return J({e:'bad'},400);
    const f=b.f||{},acct=cl(f.acct,24).replace(/\s/g,''),ifsc=cl(f.ifsc,11).toUpperCase().replace(/\s/g,'');
    if(acct&&!/^\d{9,18}$/.test(acct))return J({e:'acct'},400);
    if(ifsc&&!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifsc))return J({e:'ifsc'},400);
    await env.DB.prepare('INSERT INTO sch_bank(udise,kind,holder,bank,branch,acct,ifsc,upd,by) VALUES(?,?,?,?,?,?,?,?,?) ON CONFLICT(udise,kind) DO UPDATE SET holder=excluded.holder,bank=excluded.bank,branch=excluded.branch,acct=excluded.acct,ifsc=excluded.ifsc,upd=excluded.upd,by=excluded.by').bind(t.udise,kind,cl(f.holder,80),cl(f.bank,80),cl(f.branch,80),acct,ifsc,istDay(),cl(b.by,40)).run();
    return J({ok:1});
  }
  if(p==='/api/s/comm'){
    const rows=(await env.DB.prepare('SELECT cid,id,name,desig,mtype,mobile,joined,active FROM sch_cmember WHERE udise=? ORDER BY cid,id').bind(t.udise).all()).results;
    return J({ok:1,committees:SCH_COMM.map(c=>({id:c[0],name:c[1],members:rows.filter(x=>x.cid===c[0]).map(x=>({name:x.name,desig:x.desig,type:x.mtype,mobile:x.mobile,joined:x.joined,active:x.active?'Yes':'No'}))}))});
  }
  if(p==='/api/s/commsave'){
    const cid=cl(b.id,8);if(!SCH_COMM.some(c=>c[0]===cid))return J({e:'bad'},400);
    const ms=(Array.isArray(b.members)?b.members:[]).slice(0,40),st=[env.DB.prepare('DELETE FROM sch_cmember WHERE udise=? AND cid=?').bind(t.udise,cid)];let i=0;
    for(const m of ms){const nm=cl(m.name,80),mo=cl(m.mobile,10).replace(/\D/g,'');if(nm.length<2)continue;
      st.push(env.DB.prepare('INSERT INTO sch_cmember(udise,cid,id,name,desig,mtype,mobile,joined,active) VALUES(?,?,?,?,?,?,?,?,?)').bind(t.udise,cid,++i,nm,cl(m.desig,30),cl(m.type,40),mo,/^\d{4}-\d\d-\d\d$/.test(m.joined||'')?m.joined:'',m.active==='No'?0:1))}
    await env.DB.batch(st);return J({ok:1,n:i});
  }
  if(p==='/api/s/sname'){const nm=cl(b.name,120).replace(/\s+/g,' ').trim();if(nm.length<2)return J({e:'name'},400);await env.DB.prepare('INSERT INTO schools(udise,name) VALUES(?,?) ON CONFLICT(udise) DO UPDATE SET name=excluded.name').bind(t.udise,nm).run();await dcClr(env);return J({ok:1,name:nm})}
  if(p==='/api/s/uimport'){const bu=String(b.udise||'').replace(/\D/g,'');if(bu&&bu!==t.udise)return J({ok:1,n:0,pn:0,sk:(Array.isArray(b.rows)?b.rows.length:0)});/* दुसऱ्या शाळेतील विद्यार्थी: फक्त त्याच केंद्रातील, आणि शाळेने "होय" म्हटल्यावरच (b.move) हलवणे */
    const kc=(await env.DB.prepare('SELECT udise FROM sch_center WHERE code=(SELECT code FROM sch_center WHERE udise=?)').bind(t.udise).all()).results||[],same=new Set(kc.map(q=>q.udise));
    const x=await uimpCore(env,t.udise,b.rows,b.med==='kn'?'kn':b.med==='mr'?'mr':await schMed(env,t.udise),null,b.move?same:null);
    const nms={};for(const q of x.ol){if(nms[q.u]===undefined){const s=await env.DB.prepare('SELECT name FROM schools WHERE udise=?').bind(q.u).first();nms[q.u]=s&&s.name||q.u}q.sn=nms[q.u];q.can=same.has(q.u)?1:0}
    await dcClr(env);return J(x)}
  if(p==='/api/s/tadd'){const x=await tNew(env,t.udise,b);return J(x,x.ok?200:400)}
  if(p==='/api/s/tpin'){await tCols(env);const sh=cl(b.sh,20).toUpperCase();if(!await env.DB.prepare('SELECT id FROM teachers WHERE shalarth=? AND udise=?').bind(sh,t.udise).first())return J({e:'na'},403);return J({ok:1,id:sh,pin:await tPin(env,sh)})}
  if(p==='/api/s/tlist'){
    await tCols(env);await rtSweep(env);await tcEns(env);
    const ts=(await env.DB.prepare("SELECT id,shalarth sh,name n,mobile m,tmpid tp FROM teachers WHERE udise=? AND status='ok' ORDER BY name").bind(t.udise).all()).results||[],cs=(await env.DB.prepare('SELECT tid,cls,div,ct FROM tclasses WHERE udise=? ORDER BY cls,div').bind(t.udise).all()).results||[],h=await env.DB.prepare('SELECT v FROM cfg WHERE k=?').bind('hmt:'+t.udise).first();
    await schCols(env);const sc=await env.DB.prepare('SELECT cmin,cmax FROM schools WHERE udise=?').bind(t.udise).first(),rd=(await env.DB.prepare('SELECT DISTINCT cls,div FROM roster WHERE udise=?').bind(t.udise).all()).results||[];
    return J({ok:1,hmt:h?h.v:'',cmin:sc&&sc.cmin||0,cmax:sc&&sc.cmax||0,rd:rd.map(x=>[x.cls,x.div]),rows:ts.map(x=>({id:x.id,sh:x.sh,n:x.n,m:x.m,tp:x.tp?1:0,c:cs.filter(c=>c.tid===x.id).map(c=>({cls:c.cls,div:c.div,ct:c.ct?1:0}))}))})}
  if(p==='/api/s/ctset'){ // वर्ग → वर्गशिक्षक (एकाच वेळी जतन)
    await tcEns(env);const ok=new Set(((await env.DB.prepare("SELECT id FROM teachers WHERE udise=? AND status='ok'").bind(t.udise).all()).results||[]).map(x=>x.id)),st=[],seen=new Set(),tids=new Set();let n=0;
    for(const r of (Array.isArray(b.rows)?b.rows:[]).slice(0,60)){const k=parseInt(r&&r.cls)||0,dv=cl(r&&r.div,2).toUpperCase(),id=parseInt(r&&r.tid)||0;if(k<1||k>10||!/^[A-Z]{1,2}$/.test(dv)||seen.has(k+'|'+dv))continue;seen.add(k+'|'+dv);
      st.push(env.DB.prepare('UPDATE tclasses SET ct=0 WHERE udise=? AND cls=? AND div=? AND tid<>?').bind(t.udise,k,dv,id));
      if(id&&ok.has(id)){st.push(env.DB.prepare('INSERT OR IGNORE INTO tclasses(tid,udise,cls,div) VALUES(?,?,?,?)').bind(id,t.udise,k,dv),env.DB.prepare('UPDATE tclasses SET ct=1,hm=1 WHERE tid=? AND udise=? AND cls=? AND div=?').bind(id,t.udise,k,dv));tids.add(id);n++}}
    tids.forEach(id=>st.push(env.DB.prepare('UPDATE teachers SET conf=1 WHERE id=?').bind(id)));st.push(cfgUp(env,'hmm:'+t.udise,'1'));
    await env.DB.batch(st);return J({ok:1,n})}
  if(p==='/api/s/tcls'){
    await tcEns(env);const id=parseInt(b.id)||0;
    if(!await env.DB.prepare("SELECT id FROM teachers WHERE id=? AND udise=? AND status='ok'").bind(id,t.udise).first())return J({e:'nf'},404);
    const seen=new Set(),want=[];for(const c of (Array.isArray(b.rows)?b.rows:[]).slice(0,16)){const k=parseInt(c&&c.cls)||0,dv=cl(c&&c.div,2).toUpperCase();if(k<1||k>10||!/^[A-Z]{1,2}$/.test(dv)||seen.has(k+'|'+dv))continue;seen.add(k+'|'+dv);want.push([k,dv])}
    const cur=(await env.DB.prepare('SELECT cls,div FROM tclasses WHERE tid=? AND udise=?').bind(id,t.udise).all()).results||[],st=[];
    cur.forEach(c=>{if(!seen.has(c.cls+'|'+c.div))st.push(env.DB.prepare('DELETE FROM tclasses WHERE tid=? AND udise=? AND cls=? AND div=?').bind(id,t.udise,c.cls,c.div))});
    want.forEach(w=>st.push(env.DB.prepare('INSERT OR IGNORE INTO tclasses(tid,udise,cls,div) VALUES(?,?,?,?)').bind(id,t.udise,w[0],w[1]),env.DB.prepare('UPDATE tclasses SET hm=1 WHERE tid=? AND udise=? AND cls=? AND div=?').bind(id,t.udise,w[0],w[1])));
    st.push(env.DB.prepare('UPDATE teachers SET conf=1 WHERE id=?').bind(id),cfgUp(env,'hmm:'+t.udise,'1'));
    await env.DB.batch(st);return J({ok:1,n:want.length})}
  if(p==='/api/s/me'){await schCols(env);const sc=await env.DB.prepare('SELECT name,med,cmin,cmax FROM schools WHERE udise=?').bind(t.udise).first();return J({ok:1,udise:t.udise,school:sc?sc.name:'',med:sc&&sc.med||'',cmin:sc&&sc.cmin||0,cmax:sc&&sc.cmax||0,changed:t.changed?1:0})}
  return J({e:'nf'},404);
}
async function hmm(env,u){try{return !!(await env.DB.prepare('SELECT 1 x FROM cfg WHERE k=?').bind('hmm:'+u).first())}catch(e){return false}}
const cfgUp=(env,k,v)=>env.DB.prepare('INSERT INTO cfg(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v').bind(k,v);
let TCK=false;
async function tcEns(env){if(TCK)return;try{await env.DB.prepare('ALTER TABLE tclasses ADD COLUMN ct INTEGER DEFAULT 0').run()}catch(e){}try{await env.DB.prepare('ALTER TABLE tclasses ADD COLUMN subs TEXT').run()}catch(e){}try{await env.DB.prepare('ALTER TABLE tclasses ADD COLUMN hm INTEGER DEFAULT 0').run()}catch(e){}try{if(!(await env.DB.prepare("SELECT 1 x FROM cfg WHERE k='tchm1'").first())){await env.DB.prepare("UPDATE tclasses SET hm=1 WHERE udise IN (SELECT substr(k,5) FROM cfg WHERE k LIKE 'hmm:%')").run();await env.DB.prepare("INSERT OR REPLACE INTO cfg(k,v) VALUES('tchm1','1')").run()}}catch(e){}TCK=true}
async function ctBlock(env,tid,ud,cls,dv){await tcEns(env);const o=await env.DB.prepare('SELECT c.tid,t.name FROM tclasses c JOIN teachers t ON t.id=c.tid WHERE c.udise=? AND c.cls=? AND c.div=? AND c.ct=1 LIMIT 1').bind(ud,cls,dv).first();return o&&o.tid!==tid?o.name:''}
const okDob=s=>/^(19|20)\d\d-\d\d-\d\d$/.test(s)&&!isNaN(Date.parse(s))?s:'';
async function imp(env,rw,tid){
    const rows=(Array.isArray(rw)?rw:[]).slice(0,150);let n=0;const st=[],okp=new Set();
    for(const x of rows){
      if(tid&&!await env.DB.prepare('SELECT 1 x FROM tclasses WHERE tid=? AND udise=? AND cls=? AND div=?').bind(tid,cl(x.udise,11),parseInt(x.cls)||0,(cl(x.div,2).toUpperCase())||'A').first())continue;
      if(tid&&await ctBlock(env,tid,cl(x.udise,11),parseInt(x.cls)||0,(cl(x.div,2).toUpperCase())||'A'))continue;
      const pen=cl(x.pen,11).replace(/\D/g,''),ud=cl(x.udise,11).replace(/\D/g,''),cls=parseInt(x.cls)||0,by=cl(x.by,4).replace(/\D/g,''),name=cl(x.name,60);
      if(pen.length!==11||ud.length!==11||cls<1||cls>10||by.length!==4||name.length<2)continue;
      if(tid){const o=await env.DB.prepare('SELECT udise FROM roster WHERE pen=?').bind(pen).first();if(o&&o.udise!==ud)continue}
      okp.add(pen);
      const salt=rnd(6),h=await sha(salt+by),med=x.med==='kn'?'kn':'mr',dv=(cl(x.div,2).toUpperCase())||'A';
      st.push(env.DB.prepare("INSERT INTO roster(pen,udise,cls,div,name,med,salt,pw,pw0,salt0) VALUES(?,?,?,?,?,?,?,?,?,?) ON CONFLICT(pen) DO UPDATE SET udise=excluded.udise,cls=excluded.cls,div=excluded.div,name=excluded.name,med=excluded.med").bind(pen,ud,cls,dv,name,med,salt,h,h,salt));n++;
    }
    const dq=[],CT=['GEN','SC','ST','VJA','NTB','NTC','NTD','OBC','SBC'];
    for(const x of rows){const pn=cl(x.pen,11).replace(/\D/g,'');if(pn.length!==11||!okp.has(pn))continue;const dd=okDob(cl(x.dob,10)),g=['M','F','O'].includes(x.gender)?x.gender:'',ct=CT.includes(x.cat)?x.cat:'',gr=cl(x.gr,15),ro=cl(x.roll,6);if(dd||g||ct||gr||ro)dq.push([pn,dd,g,ct,gr,ro])}
    if(st.length)await env.DB.batch(st);
    if(dq.length){await env.DB.batch(dq.map(a=>env.DB.prepare("INSERT INTO sinfo(pen,dob,gender,cat,gr,roll) SELECT ?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM roster WHERE pen=?) ON CONFLICT(pen) DO UPDATE SET dob=CASE WHEN excluded.dob<>'' THEN excluded.dob ELSE sinfo.dob END,gender=CASE WHEN COALESCE(sinfo.gender,'')='' THEN excluded.gender ELSE sinfo.gender END,cat=CASE WHEN COALESCE(sinfo.cat,'')='' THEN excluded.cat ELSE sinfo.cat END,gr=CASE WHEN COALESCE(sinfo.gr,'')='' THEN excluded.gr ELSE sinfo.gr END,roll=CASE WHEN COALESCE(sinfo.roll,'')='' THEN excluded.roll ELSE sinfo.roll END").bind(a[0],a[1],a[2],a[3],a[4],a[5],a[0])))}
    return J({ok:1,n,skipped:rows.length-n});
}

// ---- PM POSHAN (school-level; any confirmed teacher of the school) ----
let PMOK=false;
async function pmEnsure(env){
  if(PMOK)return;
  await env.DB.batch([
    env.DB.prepare("CREATE TABLE IF NOT EXISTS pm_daily(udise TEXT, date TEXT, menu TEXT, p15 INTEGER, p68 INTEGER, pulse15 TEXT, pulse68 TEXT, cooked TEXT, supp TEXT, taste TEXT, dist TEXT, taster TEXT, remark TEXT, sample TEXT, by TEXT, upd TEXT, PRIMARY KEY(udise,date))"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS pm_stock(udise TEXT, month TEXT, grp TEXT, data TEXT, by TEXT, upd TEXT, PRIMARY KEY(udise,month,grp))"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS pm_bmi(udise TEXT, pen TEXT, h REAL, w REAL, upd TEXT, PRIMARY KEY(udise,pen))"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS pm_bmir(udise TEXT, pen TEXT, rd TEXT, h REAL, w REAL, upd TEXT, PRIMARY KEY(udise,pen,rd))"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS pm_rcpt(udise TEXT, id TEXT, date TEXT, supplier TEXT, challan TEXT, items TEXT, remark TEXT, by TEXT, upd TEXT, PRIMARY KEY(udise,id))"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS hol(id TEXT PRIMARY KEY, d1 TEXT, d2 TEXT, name TEXT, type TEXT)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS pm_rate(d TEXT PRIMARY KEY, r15 REAL, r68 REAL)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS pm_cook(udise TEXT, id TEXT, name TEXT, role TEXT, gender TEXT, bank TEXT, ifsc TEXT, acct TEXT, aadhaar TEXT, addr TEXT, pin TEXT, upd TEXT, sname TEXT, PRIMARY KEY(udise,id))"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS pm_cfg(udise TEXT PRIMARY KEY, grp TEXT)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS school_bank(udise TEXT PRIMARY KEY, tan TEXT, acct TEXT)")]);
  try{await env.DB.prepare("ALTER TABLE hol ADD COLUMN dist TEXT DEFAULT '2735'").run()}catch(e){}
  try{await env.DB.prepare('ALTER TABLE hol ADD COLUMN ref TEXT').run()}catch(e){}
  try{await env.DB.prepare('ALTER TABLE pm_cook ADD COLUMN sname TEXT').run()}catch(e){}
  try{await env.DB.prepare('ALTER TABLE pm_rcpt ADD COLUMN img TEXT').run()}catch(e){}
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS pm_scan(udise TEXT, day TEXT, n INTEGER, PRIMARY KEY(udise,day))').run();
  const rc0=await env.DB.prepare('SELECT COUNT(*) c FROM pm_rate').first();
  if(!rc0||!rc0.c)await env.DB.prepare("INSERT OR IGNORE INTO pm_rate(d,r15,r68) VALUES('2026-04-01',2.59,3.88)").run();
  const hc=await env.DB.prepare('SELECT COUNT(*) c FROM hol').first();
  if(!hc||!hc.c){
    const H=[[1,14,0,'मकर संक्रांत','general'],[1,26,0,'प्रजासत्ताक दिन','general'],[2,19,0,'छत्रपती शिवाजी महाराज जयंती','general'],[3,3,0,'होळी (दुसरा दिवस)','general'],[3,19,0,'गुढी पाडवा','general'],[3,21,0,'रमजान ईद (ईद-उल-फितर)','general'],[3,26,0,'रामनवमी','general'],[3,31,0,'महावीर जन्म कल्याणक','general'],[4,3,0,'गुड फ्रायडे','general'],[4,14,0,'डॉ. बाबासाहेब आंबेडकर जयंती','general'],[5,1,0,'महाराष्ट्र दिन, बुद्ध पौर्णिमा','general'],[5,2,14,'उन्हाळी सुट्टी','vacation'],[6,26,0,'मोहरम','general'],[6,29,0,'वट पौर्णिमा','general'],[7,27,0,'महाराष्ट्र बेंदूर','general'],[8,15,0,'स्वातंत्र्य दिन, पारशी नूतन वर्ष दिन','general'],[8,17,0,'नाग पंचमी','general'],[8,26,0,'ईद-ए-मिलाद','general'],[9,14,0,'गणेश चतुर्थी','general'],[9,18,0,'गौरी पूजन','general'],[9,25,0,'अनंत चतुर्दशी','local'],[10,2,0,'महात्मा गांधी जयंती','general'],[10,20,0,'दसरा','general'],[11,5,18,'दिवाळी सुट्टी','vacation'],[11,24,0,'गुरुनानक जयंती','general'],[12,25,0,'ख्रिसमस','general'],[8,28,0,'रक्षाबंधन','local']];
    const P=n=>String(n).padStart(2,'0');
    await env.DB.batch(H.map(h=>{const d1='2026-'+P(h[0])+'-'+P(h[1]),d2=h[2]?'2026-'+P(h[0])+'-'+P(h[2]):'';return env.DB.prepare('INSERT OR IGNORE INTO hol(id,d1,d2,name,type) VALUES(?,?,?,?,?)').bind('g'+d1,d1,d2,h[3],h[4])}));
  }
  PMOK=true;
}
async function pmSg(env,u){const c=await env.DB.prepare('SELECT grp FROM pm_cfg WHERE udise=?').bind(u).first();if(c&&c.grp)return c.grp;const r=await env.DB.prepare('SELECT MIN(cls) a,MAX(cls) z FROM roster WHERE udise=?').bind(u).first();if(r&&r.a){if(r.z<=5)return '15';if(r.a>=6)return '68'}return 'both'}
const PM_ITEMS=['तांदूळ','हिरवा वाटाणा','मुगडाळ','चवळी','हरभरा','सोयाबडी','मसूरडाळ','मटकी','मूग','तूरडाळ','हळद','मीठ','कांदा लसूण मसाला','जिरे','मोहरी','मिरची पावडर','गरम मसाला','तेल'];
const istDay=()=>new Date(Date.now()+19800000).toISOString().slice(0,10);
const dOk=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(Date.parse(s));
async function pmApi(p,r,env){
  if(!p.startsWith('/api/pm/'))return null;
  const b=await body(r),t=await schoolAuth(env,b);
  if(!t)return J({e:'auth'},401);
  if(!t.changed)return J({e:'pwchg'},403);
  await pmEnsure(env);
  const u=t.udise,by=cl(b.by,40)||'शाळा';
  const bmiRd=s=>/^\d{4}-(03|09|12)$/.test(String(s||''))?String(s):'';
  if(p==='/api/pm/students'){
    // BMI तपासणी फेरी: सप्टेंबर, डिसेंबर, मार्च (rd = 'YYYY-09' / 'YYYY-12' / 'YYYY-03'). ph/pw = मागील फेरीची (किंवा जुनी फेरी-नसलेली) नोंद.
    const rd=bmiRd(b.rd);
    const rows=(await env.DB.prepare("SELECT r.pen,r.cls,r.div,r.name,m.h h,m.w w,(SELECT q.h FROM pm_bmir q WHERE q.udise=r.udise AND q.pen=r.pen AND q.rd<? ORDER BY q.rd DESC LIMIT 1) ph,(SELECT q.w FROM pm_bmir q WHERE q.udise=r.udise AND q.pen=r.pen AND q.rd<? ORDER BY q.rd DESC LIMIT 1) pw,l.h lh,l.w lw FROM roster r LEFT JOIN pm_bmir m ON m.pen=r.pen AND m.udise=r.udise AND m.rd=? LEFT JOIN pm_bmi l ON l.pen=r.pen AND l.udise=r.udise WHERE r.udise=? ORDER BY r.cls,r.div,r.name LIMIT 800").bind(rd||'0',rd||'0',rd||'0',u).all()).results.map(x=>({pen:x.pen,cls:x.cls,div:x.div,name:x.name,h:x.h,w:x.w,ph:x.ph!=null?x.ph:x.lh,pw:x.pw!=null?x.pw:x.lw}));
    return J({ok:1,rows,rd});
  }
  if(p==='/api/pm/bmisave'){
    const rd=bmiRd(b.rd);if(!rd)return J({e:'rd'},400);
    const rs=[],now=istDay();
    for(const x of (Array.isArray(b.rows)?b.rows:[]).slice(0,120)){
      const pen=cl(x.pen,11).replace(/\D/g,''),h=parseFloat(x.h),wt=parseFloat(x.w);
      if(pen.length!==11)continue;
      if(!(h>50&&h<220&&wt>5&&wt<150)){rs.push(env.DB.prepare('DELETE FROM pm_bmir WHERE udise=? AND pen=? AND rd=?').bind(u,pen,rd));continue}
      rs.push(env.DB.prepare('INSERT INTO pm_bmir(udise,pen,rd,h,w,upd) SELECT ?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM roster WHERE pen=? AND udise=?) ON CONFLICT(udise,pen,rd) DO UPDATE SET h=excluded.h,w=excluded.w,upd=excluded.upd').bind(u,pen,rd,h,wt,now,pen,u));
    }
    if(rs.length)await env.DB.batch(rs);
    return J({ok:1,n:rs.length});
  }
  if(p==='/api/pm/cfgsave'){const g=['15','68','both'].includes(b.grp)?b.grp:'both';await env.DB.prepare('INSERT INTO pm_cfg(udise,grp) VALUES(?,?) ON CONFLICT(udise) DO UPDATE SET grp=excluded.grp').bind(u,g).run();return J({ok:1})}
  if(p==='/api/pm/sbank'){const x=await env.DB.prepare('SELECT tan,acct FROM school_bank WHERE udise=?').bind(u).first();return J({ok:1,tan:x?x.tan:'',acct:x?x.acct:''})}
  if(p==='/api/pm/cooks'){
    const rows=(await env.DB.prepare('SELECT id,name,role,gender,bank,ifsc,acct,aadhaar,addr,pin FROM pm_cook WHERE udise=? ORDER BY name').bind(u).all()).results;
    const mk=s=>s?'XXXX'+String(s).slice(-4):'',ma=s=>s?'XXXX XXXX '+String(s).slice(-4):'';
    return J({ok:1,rows:rows.map(x=>({id:x.id,name:x.name,role:x.role,gender:x.gender,bank:x.bank,ifsc:x.ifsc,acct:mk(x.acct),aadhaar:ma(x.aadhaar),addr:x.addr,pin:x.pin}))});
  }
  if(p==='/api/pm/cookget'||p==='/api/pm/cooksave'||p==='/api/pm/cookdel')return J({e:'off'},403);
  if(false&&p==='/api/pm/cookget'){
    const x=await env.DB.prepare('SELECT id,name,role,gender,bank,ifsc,acct,aadhaar,addr,pin FROM pm_cook WHERE udise=? AND id=?').bind(u,cl(b.id,60)).first();
    return x?J({ok:1,row:x}):J({e:'nf'},404);
  }
  if(p==='/api/pm/cooksave'){
    const nm=cl(b.name,80);if(nm.length<2)return J({e:'bad'},400);
    const id=b.id?cl(b.id,60):'c'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
    const dg=(s,n)=>cl(s,n).replace(/\D/g,''),ro=b.role==='madatnis'?'madatnis':'cook',ge=['F','M'].includes(b.gender)?b.gender:'';
    await env.DB.prepare('INSERT INTO pm_cook(udise,id,name,role,gender,bank,ifsc,acct,aadhaar,addr,pin,upd) VALUES(?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(udise,id) DO UPDATE SET name=excluded.name,role=excluded.role,gender=excluded.gender,bank=excluded.bank,ifsc=excluded.ifsc,acct=excluded.acct,aadhaar=excluded.aadhaar,addr=excluded.addr,pin=excluded.pin,upd=excluded.upd')
      .bind(u,id,nm,ro,ge,cl(b.bank,60),cl(b.ifsc,15).toUpperCase(),dg(b.acct,20),dg(b.aadhaar,12),cl(b.addr,200),dg(b.pin,6),istDay()).run();
    return J({ok:1,id});
  }
  if(p==='/api/pm/cookdel'){await env.DB.prepare('DELETE FROM pm_cook WHERE udise=? AND id=?').bind(u,cl(b.id,60)).run();return J({ok:1})}
  if(p==='/api/pm/fuel'){const {D,M}=await fuMap(env,r,'=?',[u]);return J({ok:1,ms:fuRow(D,M,u)})}
  if(p==='/api/pm/year'){
    const fy=parseInt(b.fy)||0;if(fy<2020||fy>2100)return J({e:'fy'},400);
    const d=(await env.DB.prepare('SELECT * FROM pm_daily WHERE udise=? AND date>=? AND date<=? ORDER BY date').bind(u,fy+'-04-01',(fy+1)+'-03-31').all()).results;
    const st=(await env.DB.prepare('SELECT month,grp,data FROM pm_stock WHERE udise=? AND month>=? AND month<=?').bind(u,fy+'-04',(fy+1)+'-03').all()).results;
    const rc=(await env.DB.prepare('SELECT id,date,supplier,challan,items,remark,img FROM pm_rcpt WHERE udise=? AND date>=? AND date<=? ORDER BY date').bind(u,fy+'-04-01',(fy+1)+'-03-31').all()).results;
    const sc=await env.DB.prepare('SELECT name FROM schools WHERE udise=?').bind(u).first();
    const hol=await holEff(env,String(u).slice(0,4));
    const kc=await env.DB.prepare('SELECT code FROM sch_center WHERE udise=?').bind(u).first().catch(()=>null);
    const pd=(await env.DB.prepare("SELECT date,p15,p68,pulse15,pulse68,cooked FROM pm_daily WHERE udise=? AND date<? AND date>='2020-04-01' ORDER BY date").bind(u,fy+'-04-01').all()).results;
    const ps=(await env.DB.prepare("SELECT month,grp,data FROM pm_stock WHERE udise=? AND month<? AND month>='2020-04'").bind(u,fy+'-04').all()).results;
    return J({ok:1,fy,udise:u,school:sc?sc.name:'',kendra:kc?((await cenAll(env))[kc.code]||''):'',prev:{daily:pd,stock:ps},teacher:by,daily:d,stock:st,rcpt:rc,hol,rate:(await env.DB.prepare('SELECT d,r15,r68 FROM pm_rate ORDER BY d').all()).results,sg:await pmSg(env,u),bmi:await (async()=>{const d=istDay(),mo=d.slice(5,7);if(!['03','09','12'].includes(mo))return null;const rd=d.slice(0,7),n=(await env.DB.prepare('SELECT COUNT(*) c FROM pm_bmir WHERE udise=? AND rd=? AND h>0 AND w>0').bind(u,rd).first()).c||0,t=(await env.DB.prepare('SELECT COUNT(*) c FROM roster WHERE udise=?').bind(u).first()).c||0;return{rd,n,t}})(),cookn:((await env.DB.prepare('SELECT COUNT(*) c FROM pm_cook WHERE udise=?').bind(u).first())||{}).c||0});
  }
  if(p==='/api/pm/savemonth'){
    const month=cl(b.month,7);if(!/^\d{4}-\d{2}$/.test(month))return J({e:'month'},400);
    const es=Array.isArray(b.entries)?b.entries.slice(0,31):[];if(!es.length)return J({e:'empty'},400);
    const today=istDay(),tre=/^\d{2}:\d{2}$/,st=[],now=new Date().toISOString();
    for(const e of es){
      const date=cl(e.date,10);
      if(!dOk(date)||date.slice(0,7)!==month)return J({e:'date',m:date},400);
      if(date>today)return J({e:'future',m:date},400);
      const cooked=cl(e.cooked,4)==='नाही'?'नाही':'होय';
      let p15=Math.floor(Number(e.p15)||0),p68=Math.floor(Number(e.p68)||0);
      if(p15<0||p68<0||p15>2000||p68>2000)return J({e:'num',m:date},400);
      if(cooked==='होय'&&!p15&&!p68)return J({e:'pres',m:date},400);
      if(cooked==='नाही'){p15=0;p68=0}
      const menu=cl(e.menu,80);if(cooked==='होय'&&!menu)return J({e:'menu',m:date},400);
      st.push(env.DB.prepare("INSERT INTO pm_daily(udise,date,menu,p15,p68,pulse15,pulse68,cooked,supp,taste,dist,taster,remark,sample,by,upd) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(udise,date) DO UPDATE SET menu=excluded.menu,p15=excluded.p15,p68=excluded.p68,pulse15=excluded.pulse15,pulse68=excluded.pulse68,cooked=excluded.cooked,supp=excluded.supp,taste=excluded.taste,dist=excluded.dist,taster=excluded.taster,remark=excluded.remark,sample=excluded.sample,by=excluded.by,upd=excluded.upd")
        .bind(u,date,menu,p15,p68,cl(e.pulse15,40),cl(e.pulse68,40),cooked,cl(e.supplement,80),tre.test(e.tasteTime||'')?e.tasteTime:'',tre.test(e.distTime||'')?e.distTime:'',cl(e.taster,60),cl(e.remark,200),e.sample==='होय'?'होय':'',by,now));
    }
    await env.DB.batch(st);return J({ok:1,n:st.length});
  }
  if(p==='/api/pm/ddel'){
    const date=cl(b.date,10);if(!dOk(date))return J({e:'date'},400);
    await env.DB.prepare('DELETE FROM pm_daily WHERE udise=? AND date=?').bind(u,date).run();return J({ok:1});
  }
  if(p==='/api/pm/stocksave'){
    const month=cl(b.month,7),grp=cl(b.grp,2);
    if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)||(grp!=='15'&&grp!=='68'))return J({e:'arg'},400);
    const d=b.data&&typeof b.data==='object'?b.data:{},clean={};
    for(const it of PM_ITEMS){const e=d[it];if(!e||typeof e!=='object')continue;const o={};let any=false;
      for(const k of ['o','r','p']){if(e[k]===null||e[k]===undefined||e[k]==='')continue;const n=Number(e[k]);
        if(!isFinite(n)||n>1000000||n<(k==='o'?-1000000:0))return J({e:'num',m:it},400);o[k]=Math.round(n*1e6)/1e6;any=true}
      if(any)clean[it]=o}
    if(d._pat&&d._pat.o!==undefined&&d._pat.o!==''&&d._pat.o!==null){const pn=Math.floor(Number(d._pat.o));if(!isFinite(pn)||pn<0||pn>5000)return J({e:'pat'},400);clean._pat={o:pn}}
    if(!Object.keys(clean).length)await env.DB.prepare('DELETE FROM pm_stock WHERE udise=? AND month=? AND grp=?').bind(u,month,grp).run();
    else await env.DB.prepare('INSERT INTO pm_stock(udise,month,grp,data,by,upd) VALUES(?,?,?,?,?,?) ON CONFLICT(udise,month,grp) DO UPDATE SET data=excluded.data,by=excluded.by,upd=excluded.upd').bind(u,month,grp,JSON.stringify(clean),by,new Date().toISOString()).run();
    return J({ok:1});
  }
  if(p==='/api/pm/rsave'){
    const date=cl(b.date,10);if(!dOk(date)||date>istDay())return J({e:'date'},400);
    const sup=cl(b.supplier,120);if(!sup)return J({e:'supplier'},400);
    const seen={},items=[],r4=v=>Math.round((Number(v)||0)*1e4)/1e4;for(const x of (Array.isArray(b.items)?b.items:[])){const nm=cl(x&&x.name,40);
      const sp=x&&x.q15!=null,a=sp?r4(x.q15):0,c=sp?r4(x.q68):0,q=sp?r4(a+c):r4(x&&x.qty);
      if(!nm||q<=0||a<0||c<0)continue;if(!PM_ITEMS.includes(nm)||q>100000)return J({e:'item',m:nm},400);
      if(seen[nm]){seen[nm].qty=r4(seen[nm].qty+q);if(sp&&seen[nm].q15!=null){seen[nm].q15=r4(seen[nm].q15+a);seen[nm].q68=r4(seen[nm].q68+c)}}else{seen[nm]=sp?{name:nm,qty:q,q15:a,q68:c}:{name:nm,qty:q};items.push(seen[nm])}}
    if(!items.length)return J({e:'items'},400);
    let id=cl(b.id,40),keys=[];
    if(id){const ex=await env.DB.prepare('SELECT img FROM pm_rcpt WHERE udise=? AND id=?').bind(u,id).first();if(!ex)return J({e:'nf'},404);try{keys=JSON.parse(ex.img||'[]')}catch(e){keys=[]}}
    else id='R'+Date.now().toString(36).toUpperCase();
    const imgs=Array.isArray(b.imgs)?b.imgs.slice(0,2):[];
    if(imgs.length){
      if(!env.BOOKS)return J({e:'noimg'},400);
      const bin=[];for(const d of imgs){const m=/^data:image\/jpeg;base64,([A-Za-z0-9+\/=]+)$/.exec(String(d||''));if(!m||m[1].length>1000000)return J({e:'img'},400);const raw=atob(m[1]),u8=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)u8[i]=raw.charCodeAt(i);bin.push(u8)}
      const nk=[];for(const u8 of bin){const k='pm-rcpt/'+u+'/'+id+'-'+crypto.randomUUID().replace(/-/g,'').slice(0,16)+'.jpg';await env.BOOKS.put(k,u8,{httpMetadata:{contentType:'image/jpeg'}});nk.push(k)}
      for(const k of keys){try{await env.BOOKS.delete(k)}catch(e){}}
      keys=nk;
    }
    await env.DB.prepare('INSERT INTO pm_rcpt(udise,id,date,supplier,challan,items,remark,by,upd,img) VALUES(?,?,?,?,?,?,?,?,?,?) ON CONFLICT(udise,id) DO UPDATE SET date=excluded.date,supplier=excluded.supplier,challan=excluded.challan,items=excluded.items,remark=excluded.remark,by=excluded.by,upd=excluded.upd,img=excluded.img').bind(u,id,date,sup,cl(b.challan,60),JSON.stringify(items),cl(b.remark,200),by,new Date().toISOString(),JSON.stringify(keys)).run();
    return J({ok:1,id,img:keys.length});
  }
  if(p==='/api/pm/rdel'){
    const rid=cl(b.id,40),ex=await env.DB.prepare('SELECT img FROM pm_rcpt WHERE udise=? AND id=?').bind(u,rid).first();
    if(ex&&ex.img&&env.BOOKS){try{for(const k of JSON.parse(ex.img))if(k.startsWith('pm-rcpt/'+u+'/'))await env.BOOKS.delete(k)}catch(e){}}
    await env.DB.prepare('DELETE FROM pm_rcpt WHERE udise=? AND id=?').bind(u,rid).run();return J({ok:1});
  }
  if(p==='/api/pm/rimg'){
    const ex=await env.DB.prepare('SELECT img FROM pm_rcpt WHERE udise=? AND id=?').bind(u,cl(b.id,40)).first();let ks=[];try{ks=JSON.parse((ex&&ex.img)||'[]')}catch(e){}
    const k=ks[Math.max(0,parseInt(b.n)||0)];if(!k||!k.startsWith('pm-rcpt/'+u+'/')||!env.BOOKS)return J({e:'nf'},404);
    const o=await env.BOOKS.get(k);if(!o)return J({e:'nf'},404);
    return new Response(o.body,{headers:{'content-type':'image/jpeg','cache-control':'private, max-age=300'}});
  }
  if(p==='/api/pm/rscan'){
    const imgs=(Array.isArray(b.imgs)?b.imgs:[]).slice(0,2).map(d=>/^data:image\/jpeg;base64,([A-Za-z0-9+\/=]+)$/.exec(String(d||''))).filter(Boolean);
    if(!imgs.length||imgs.some(m=>m[1].length>1000000))return J({e:'img'},400);
    const day=istDay(),q=await env.DB.prepare('SELECT n FROM pm_scan WHERE udise=? AND day=?').bind(u,day).first();
    if(q&&q.n>=30)return J({e:'limit'},429);
    await env.DB.prepare('INSERT INTO pm_scan(udise,day,n) VALUES(?,?,1) ON CONFLICT(udise,day) DO UPDATE SET n=n+1').bind(u,day).run();
    const si='तू शालेय पोषण आहार योजनेतील धान्यादी माल पावतीचे (चलन / delivery challan / bill) वाचन करणारा सहाय्यक आहेस. दिलेल्या १-२ फोटोंतील पावती(त्या) वाचून फक्त JSON दे. कल्पनेने काहीही भरू नकोस; न दिसणारे / न वाचता येणारे रिकामे ठेव. मराठी अंक (०-९) असल्यास इंग्रजी अंकात बदल.';
    const names=PM_ITEMS.join(', ');
    const tx='JSON रचना: {"date":"YYYY-MM-DD किंवा रिकामे","supplier":"पुरवठादाराचे नाव","challan":"पावती/चलन क्रमांक","items":[{"name":"खालील यादीतील नेमके नाव","qty":संख्या}],"other":["यादीत न बसणारे जिन्नस नावासह"]}\nजिन्नस यादी (name यापैकीच हवे): '+names+'.\nqty किलो (किग्रॅ) किंवा तेलासाठी लिटरमध्ये हवे: क्विंटल ×100, ग्रॅम ÷1000, मिली ÷1000. एकाच जिन्नसाच्या अनेक ओळी असतील तर बेरीज कर. दोन फोटो असतील तर दोन्ही मिळून एकच यादी दे. तूर/तुरीची डाळ = तूरडाळ, मसूर = मसूरडाळ, मुग = मूग (साबुत), मुगाची डाळ = मुगडाळ, वाटाणा = हिरवा वाटाणा, हरभरा/चणे = हरभरा, मीठ = मीठ, खाद्यतेल = तेल.';
    const g=await gemAsk(env,si,[{role:'user',parts:[...imgs.map(m=>({inlineData:{mimeType:'image/jpeg',data:m[1]}})),{text:tx}]}],{temperature:0,responseMimeType:'application/json'});
    if(!g.t)return J({e:g.e==='nokey'?'nokey':'fail'},502);
    let j={};try{j=JSON.parse(g.t.replace(/^```json|```$/g,''))}catch(e){return J({e:'parse'},502)}
    const r4=v=>Math.round((Number(v)||0)*1e4)/1e4,agg={};
    for(const x of (Array.isArray(j.items)?j.items:[])){const nm=String(x&&x.name||'').trim(),q=r4(x&&x.qty);if(PM_ITEMS.includes(nm)&&q>0&&q<100000)agg[nm]=r4((agg[nm]||0)+q)}
    const dt=/^\d{4}-\d{2}-\d{2}$/.test(String(j.date||''))&&dOk(j.date)&&j.date<=istDay()?j.date:'';
    return J({ok:1,date:dt,supplier:cl(j.supplier,120),challan:cl(j.challan,60),items:Object.keys(agg).map(k=>({name:k,qty:agg[k]})),other:(Array.isArray(j.other)?j.other:[]).map(x=>cl(x,40)).filter(Boolean).slice(0,10)});
  }
  return J({e:'nf'},404);
}
let STLF=false;async function stLf(env){if(STLF)return;try{await env.DB.prepare('ALTER TABLE students ADD COLUMN lf INTEGER DEFAULT 0').run()}catch(e){}STLF=true}
async function stuCall(p,r){
  if(p==='/api/s/result')return true;
  if(p!=='/api/s/login'&&p!=='/api/s/chpw')return false;
  let b={};try{b=await r.clone().json()||{}}catch(e){}
  if(p==='/api/s/login')return !!b.pen&&!b.udise;
  return /^Bearer \S+/.test(r.headers.get('authorization')||'')&&!b.token;
}
/* पट पडताळणी (pv.html): लॉगिनशिवाय, अधिकाऱ्यांना दिलेल्या ४ अंकी कोडने. शाळा/पट data/pv_schools.json (PDF "शाळा पट पडताळणी नियोजन जत १-१२-२०२६") मधून पहिल्यांदा D1 मध्ये भरले जातात. */
let PVOK=0;
async function pvEns(env,r){if(PVOK)return;
  await env.DB.batch([env.DB.prepare("CREATE TABLE IF NOT EXISTS cfg(k TEXT PRIMARY KEY, v TEXT)"),env.DB.prepare("CREATE TABLE IF NOT EXISTS pv_school(udise TEXT PRIMARY KEY, name TEXT, med TEXT, kendra TEXT, mgmt TEXT, cls TEXT)"),env.DB.prepare("CREATE TABLE IF NOT EXISTS pv_rec(udise TEXT, dt TEXT, officer TEXT, pres TEXT, remark TEXT, upd TEXT, PRIMARY KEY(udise,dt))"),env.DB.prepare("CREATE INDEX IF NOT EXISTS pv_rec_d ON pv_rec(dt)"),env.DB.prepare("CREATE TABLE IF NOT EXISTS pv_photo(udise TEXT, dt TEXT, cls INTEGER, upd TEXT, PRIMARY KEY(udise,dt,cls))")]);
  try{await env.DB.prepare('ALTER TABLE pv_school ADD COLUMN off TEXT').run()}catch(e){}
  for(const c of['lat REAL','lng REAL','acc REAL'])try{await env.DB.prepare('ALTER TABLE pv_photo ADD COLUMN '+c).run()}catch(e){}
  for(const c of['hm TEXT','hmm TEXT','sg INTEGER','dv TEXT','gd TEXT','sg2 INTEGER','sg3 INTEGER','fl TEXT'])try{await env.DB.prepare('ALTER TABLE pv_rec ADD COLUMN '+c).run()}catch(e){}
  const n=await env.DB.prepare('SELECT COUNT(*) c, SUM(CASE WHEN off IS NULL THEN 1 ELSE 0 END) z FROM pv_school').first();
  if(!n||!n.c||n.z){const rs=await env.ASSETS.fetch(new Request(new URL('/data/pv_schools.json',r.url)));if(!rs.ok)throw new Error('pv data');const L=await rs.json();
    for(let i=0;i<L.length;i+=40)await env.DB.batch(L.slice(i,i+40).map(s=>env.DB.prepare('INSERT INTO pv_school(udise,name,med,kendra,mgmt,cls,off) VALUES(?,?,?,?,?,?,?) ON CONFLICT(udise) DO UPDATE SET off=excluded.off').bind(s[0],s[1],s[2],s[3],s[4],JSON.stringify(s[5]),JSON.stringify(s[6]||[]))))}
  PVOK=1}
const pvIst=(o=0)=>new Date(Date.now()+19800000+o*864e5).toISOString().slice(0,10);
async function pvCode(env,r,b){const ip=r.headers.get('cf-connecting-ip')||'x',fk='pvf:'+ip,f=await env.DB.prepare('SELECT v FROM cfg WHERE k=?').bind(fk).first(),[fn,ft]=String(f&&f.v||'0|0').split('|').map(Number);
  if(fn>=10&&Date.now()-ft<900000)return J({e:'locked'},429);
  const q=await env.DB.prepare("SELECT v FROM cfg WHERE k='pv_code'").first();if(!q)return J({e:'nocode'},503);
  const [salt,hh]=q.v.split('|');
  if(!/^\d{4}$/.test(String(b.code||''))||(await hashPin(String(b.code),salt))!==hh){await env.DB.prepare('INSERT INTO cfg(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v').bind(fk,(fn+1)+'|'+Date.now()).run();return J({e:'bad'},401)}
  if(fn)await env.DB.prepare('DELETE FROM cfg WHERE k=?').bind(fk).run();return null}
function pvObj(s){try{const o=JSON.parse(s);return o&&typeof o==='object'&&!Array.isArray(o)?o:{}}catch(e){return{}}}
function pvArr2(s){try{const a=JSON.parse(s);return Array.isArray(a)?a.map(String):[]}catch(e){return[]}}
function pvArr(s){try{const a=JSON.parse(s);return Array.isArray(a)?a.map(x=>Number(x)||0):[]}catch(e){return[]}}

// ---- Solapur पट पडताळणी (pvs) ----
let PVSOK=0,PVSC=null;
async function pvsEns(env){if(PVSOK)return;await env.DB.batch([env.DB.prepare("CREATE TABLE IF NOT EXISTS pvs_rec(udise TEXT, dt TEXT, hm TEXT, hmm TEXT, officer TEXT, desig TEXT, omob TEXT, med TEXT, a25 TEXT, ad25 TEXT, mo TEXT, vp TEXT, vu TEXT, fw TEXT, sgh INTEGER, sgo INTEGER, upd TEXT, PRIMARY KEY(udise,dt))"),env.DB.prepare("CREATE TABLE IF NOT EXISTS pvs_photo(udise TEXT, dt TEXT, cls INTEGER, upd TEXT, lat REAL, lng REAL, acc REAL, PRIMARY KEY(udise,dt,cls))")]);PVSOK=1}
async function pvsSch(env,r){if(PVSC)return PVSC;const rs=await env.ASSETS.fetch(new Request(new URL('/data/pvs_schools.json',r.url)));if(!rs.ok)throw new Error('pvs data');PVSC=await rs.json();return PVSC}
// 12 वर्गांची यादी: रिकामे => null, अन्यथा पूर्णांक; चुकीचे => false
function pvsA(a){if(a==null||a==='')return Array(12).fill(null);if(!Array.isArray(a)||a.length!==12)return false;const o=[];for(const x of a){if(x===''||x==null){o.push(null);continue}const v=Number(x);if(!Number.isInteger(v)||v<0||v>100000)return false;o.push(v)}return o}
function pvsJ(s){try{const a=JSON.parse(s);return a}catch(e){return null}}
async function pvsApi(p,r,env){
  if(!p.startsWith('/api/pub/pvs/'))return null;
  const b=await body(r);await pvEns(env,r);await pvsEns(env);
  const bad=await pvCode(env,r,b);if(bad)return bad;
  if(p==='/api/pub/pvs/ping')return J({ok:1,today:pvIst()});
  const SC=await pvsSch(env,r),today=pvIst();let dt=cl(b.dt,10);if(!/^\d{4}-\d{2}-\d{2}$/.test(dt))dt=today;
  if(p==='/api/pub/pvs/rep'){const rs=(await env.DB.prepare('SELECT udise,dt,hm,hmm,officer FROM pvs_rec r WHERE dt=(SELECT MAX(dt) FROM pvs_rec WHERE udise=r.udise)').all()).results||[],tot={};
    for(const k in SC){const t=SC[k][1];tot[t]=(tot[t]||0)+1}
    return J({ok:1,tot,rows:rs.map(x=>{const s=SC[x.udise]||['','','',''];return [x.udise,s[0],s[1],s[2],x.hm||'',x.hmm||'',x.officer||'',x.dt]})})}
  const u=cl(b.udise,11).replace(/\D/g,'');if(u.length!==11)return J({e:'udise'},400);
  const s=SC[u];if(!s)return J({e:'nf'},404);
  const sch={u,n:s[0],t:s[1],k:s[2],g:s[3],lc:s[4]||0,hc:s[5]||0};
  if(p==='/api/pub/pvs/info'){
    let x=await env.DB.prepare('SELECT * FROM pvs_rec WHERE udise=? AND dt=?').bind(u,dt).first(),same=!!x;
    if(!x)x=await env.DB.prepare('SELECT * FROM pvs_rec WHERE udise=? ORDER BY dt DESC LIMIT 1').bind(u).first();
    let ros=null;try{const rs=(await env.DB.prepare('SELECT cls,COUNT(*) n FROM roster WHERE udise=? GROUP BY cls').bind(u).all()).results||[];if(rs.length){ros=Array(12).fill(null);for(const y of rs){const c=parseInt(y.cls);if(c>=1&&c<=12)ros[c-1]=(ros[c-1]||0)+y.n}}}catch(e){}
    const ph=((await env.DB.prepare('SELECT cls FROM pvs_photo WHERE udise=? AND dt=?').bind(u,dt).all()).results||[]).map(y=>y.cls);
    let ts=[],hmt='';try{ts=((await env.DB.prepare("SELECT shalarth sh,name n,mobile m FROM teachers WHERE udise=? AND status='ok' ORDER BY name").bind(u).all()).results||[]).map(y=>({sh:y.sh,n:y.n,m:String(y.m||'').replace(/\D/g,'').slice(-10)}));const h=await env.DB.prepare('SELECT v FROM cfg WHERE k=?').bind('hmt:'+u).first();hmt=h?h.v:''}catch(e){}
    return J({ok:1,today,dt,s:sch,same,ros,ph,ts,hmt,rec:x?{dt:x.dt,hm:x.hm||'',hmm:x.hmm||'',o:x.officer||'',ds:x.desig||'',om:x.omob||'',med:x.med||'',a:pvsJ(x.a25),ad:pvsJ(x.ad25),mo:pvsJ(x.mo),vp:same?pvsJ(x.vp):null,vu:same?pvsJ(x.vu):null,fw:same?pvsJ(x.fw):null,sh:same&&x.sgh?1:0,so:same&&x.sgo?1:0}:null})}
  if(p==='/api/pub/pvs/pics'){const cs=(await env.DB.prepare('SELECT cls,lat,lng,acc FROM pvs_photo WHERE udise=? AND dt=? ORDER BY cls').bind(u,dt).all()).results||[],out=[];
    for(const y of cs){const o=env.BOOKS?await env.BOOKS.get('pvs/'+u+'/'+dt+'/'+y.cls+'.jpg'):null;if(!o)continue;const a=new Uint8Array(await o.arrayBuffer());let t='';for(let i=0;i<a.length;i+=8192)t+=String.fromCharCode.apply(null,a.subarray(i,i+8192));out.push({c:y.cls,lat:y.lat,lng:y.lng,acc:y.acc,d:'data:image/jpeg;base64,'+btoa(t)})}
    return J({ok:1,dt,pics:out})}
  if(dt>today||dt<pvIst(-45))return J({e:'date'},400);
  if(p==='/api/pub/pvs/photo'){
    if(!env.BOOKS)return J({e:'nostore'},503);const c=parseInt(b.cls);if(!(c>=1&&c<=12))return J({e:'fmt'},400);
    const m=/^data:image\/jpeg;base64,([A-Za-z0-9+\/=]+)$/.exec(String(b.img||''));if(!m||m[1].length>700000)return J({e:'img'},400);
    const bin=atob(m[1]),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);
    await env.BOOKS.put('pvs/'+u+'/'+dt+'/'+c+'.jpg',a,{httpMetadata:{contentType:'image/jpeg'}});
    const lat=Number(b.lat),lng=Number(b.lng),acc=Number(b.acc),gp=isFinite(lat)&&isFinite(lng)&&b.lat!=null&&Math.abs(lat)<=90&&Math.abs(lng)<=180;
    await env.DB.prepare('INSERT INTO pvs_photo(udise,dt,cls,upd,lat,lng,acc) VALUES(?,?,?,?,?,?,?) ON CONFLICT(udise,dt,cls) DO UPDATE SET upd=excluded.upd,lat=excluded.lat,lng=excluded.lng,acc=excluded.acc').bind(u,dt,c,new Date().toISOString(),gp?lat:null,gp?lng:null,gp&&isFinite(acc)?acc:null).run();return J({ok:1})}
  if(p==='/api/pub/pvs/save'){
    const hm=cl(b.hm,80),hmm=String(b.hmm||'').replace(/\D/g,'');if(!hm)return J({e:'hm'},400);if(!/^[6-9]\d{9}$/.test(hmm))return J({e:'hmm'},400);
    const off=cl(b.officer,80);if(!off)return J({e:'off'},400);const omob=String(b.omob||'').replace(/\D/g,'');if(omob&&!/^[6-9]\d{9}$/.test(omob))return J({e:'omob'},400);
    const a=pvsA(b.a),ad=pvsA(b.ad),vp=pvsA(b.vp),vu=pvsA(b.vu),fw=pvsA(b.fw);if(!a||!ad||!vp||!vu||!fw)return J({e:'num'},400);
    const mo={};for(const k of['jun','jul','aug','sep','oct','nov']){const m=pvsA(b.mo&&b.mo[k]);if(!m)return J({e:'num'},400);mo[k]=m}
    for(let i=0;i<12;i++){if(a[i]!=null&&ad[i]!=null&&ad[i]>a[i])return J({e:'ad',i:i+1},400);if(vp[i]!=null&&vu[i]!=null&&vu[i]>vp[i])return J({e:'vu',i:i+1},400)}
    const ex=await env.DB.prepare('SELECT 1 x FROM pvs_rec WHERE udise=? AND dt=?').bind(u,dt).first();
    await env.DB.prepare('INSERT INTO pvs_rec(udise,dt,hm,hmm,officer,desig,omob,med,a25,ad25,mo,vp,vu,fw,upd) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(udise,dt) DO UPDATE SET hm=excluded.hm,hmm=excluded.hmm,officer=excluded.officer,desig=excluded.desig,omob=excluded.omob,med=excluded.med,a25=excluded.a25,ad25=excluded.ad25,mo=excluded.mo,vp=excluded.vp,vu=excluded.vu,fw=excluded.fw,upd=excluded.upd')
      .bind(u,dt,hm,hmm,off,cl(b.desig,60),omob,cl(b.med,30),JSON.stringify(a),JSON.stringify(ad),JSON.stringify(mo),JSON.stringify(vp),JSON.stringify(vu),JSON.stringify(fw),new Date().toISOString()).run();
    return J({ok:1,upd:ex?1:0})}
  if(p==='/api/pub/pvs/sign'){
    const ex=await env.DB.prepare('SELECT 1 x FROM pvs_rec WHERE udise=? AND dt=?').bind(u,dt).first();if(!ex)return J({e:'nf'},404);
    const im=String(b.img||''),m=/^data:image\/png;base64,([A-Za-z0-9+\/=]+)$/.exec(im);if(!m||m[1].length>400000)return J({e:'fmt'},400);
    const o=b.w==='o',bin=Uint8Array.from(atob(m[1]),c=>c.charCodeAt(0));if(!env.BOOKS)return J({e:'nostore'},500);
    await env.BOOKS.put('pvs/'+u+'/'+dt+'/'+(o?'o':'h')+'.png',bin,{httpMetadata:{contentType:'image/png'}});
    await env.DB.prepare('UPDATE pvs_rec SET '+(o?'sgo':'sgh')+'=1 WHERE udise=? AND dt=?').bind(u,dt).run();return J({ok:1})}
  if(p==='/api/pub/pvs/sheet'){
    const x=await env.DB.prepare('SELECT * FROM pvs_rec WHERE udise=? AND dt=?').bind(u,dt).first();if(!x)return J({ok:1,dt,s:sch,rec:null});
    const g=async(f)=>{if(!env.BOOKS)return '';const o=await env.BOOKS.get('pvs/'+u+'/'+dt+'/'+f);if(!o)return '';const a=new Uint8Array(await o.arrayBuffer());let t='';for(let i=0;i<a.length;i+=8192)t+=String.fromCharCode.apply(null,a.subarray(i,i+8192));return 'data:image/png;base64,'+btoa(t)};
    return J({ok:1,dt,s:sch,rec:{hm:x.hm||'',hmm:x.hmm||'',o:x.officer||'',ds:x.desig||'',om:x.omob||'',med:x.med||'',a:pvsJ(x.a25),ad:pvsJ(x.ad25),mo:pvsJ(x.mo),vp:pvsJ(x.vp),vu:pvsJ(x.vu),fw:pvsJ(x.fw),sgh:x.sgh?await g('h.png'):'',sgo:x.sgo?await g('o.png'):''}})}
  return null}
async function pvApi(p,r,env){
  if(p!=='/api/admin/pv/code'&&!p.startsWith('/api/pub/pv/'))return null;
  const b=await body(r);await pvEns(env,r);
  if(p==='/api/admin/pv/code'){const bad=await adminKey(env,b);if(bad)return bad;const c=String(b.code||'');if(!/^\d{4}$/.test(c))return J({e:'fmt'},400);const salt=rnd(8);await env.DB.prepare('INSERT INTO cfg(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v').bind('pv_code',salt+'|'+(await hashPin(c,salt))).run();return J({ok:1})}
  const bad=await pvCode(env,r,b);if(bad)return bad;
  if(p==='/api/pub/pv/ping')return J({ok:1,today:pvIst()});
  const today=pvIst();let dt=cl(b.dt,10);if(!/^\d{4}-\d{2}-\d{2}$/.test(dt))dt=today;
  if(p==='/api/pub/pv/info'||p==='/api/pub/pv/save'){
    const u=cl(b.udise,11).replace(/\D/g,'');if(u.length!==11)return J({e:'udise'},400);
    const s=await env.DB.prepare('SELECT * FROM pv_school WHERE udise=?').bind(u).first();if(!s)return J({e:'nf'},404);
    const cls=pvArr(s.cls);while(cls.length<12)cls.push(0);
    if(p==='/api/pub/pv/info'){const x=await env.DB.prepare('SELECT officer,pres,remark,hm,hmm,sg,sg2,sg3,dv,gd,fl FROM pv_rec WHERE udise=? AND dt=?').bind(u,dt).first(),lt=x&&x.hm?null:await env.DB.prepare('SELECT hm,hmm FROM pv_rec WHERE udise=? AND hm IS NOT NULL ORDER BY dt DESC LIMIT 1').bind(u).first();
      const ph=((await env.DB.prepare('SELECT cls FROM pv_photo WHERE udise=? AND dt=?').bind(u,dt).all()).results||[]).map(y=>y.cls);
      return J({ok:1,today,dt,s:{u:s.udise,n:s.name,m:s.med,k:s.kendra,g:s.mgmt,c:cls,o:pvArr2(s.off)},ph,prev:x?{o:x.officer,p:pvArr(x.pres),r:x.remark||'',h:x.hm||'',m:x.hmm||'',sg:x.sg?1:0,s2:x.sg2?1:0,s3:x.sg3?1:0,fl:x.fl||'',d:pvObj(x.dv),g:pvObj(x.gd)}:null,last:lt?{h:lt.hm,m:lt.hmm}:null})}
    if(dt>today||dt<pvIst(-45))return J({e:'date'},400);
    const off=cl(b.officer,200);if(!off||off.split(' | ').length>2)return J({e:'off'},400);
    const hm=cl(b.hm,80),hmm=String(b.hmm||'').replace(/\D/g,'');if(!hm)return J({e:'hm'},400);if(!/^[6-9]\d{9}$/.test(hmm))return J({e:'hmm'},400);
    const pr=Array.isArray(b.pres)?b.pres:[];if(pr.length!==12)return J({e:'fmt'},400);
    const fl=String(b.fl||'').replace(/[^AP]/g,''),noA=fl.includes('A'),noP=fl.includes('P'),pres=[],dvo={},gdo={},bd=b.dv&&typeof b.dv==='object'?b.dv:{},bg=b.gd&&typeof b.gd==='object'?b.gd:{};
    for(let i=0;i<12;i++){const gl=cls[i]>0?bg[String(i+1)]:null;
      if(Array.isArray(gl)&&gl.length){if(gl.length>8)return J({e:'dvn',i:i+1},400);let sp=0,su=0;const uo=[];
        for(const d of gl){const o2={t:cl(d&&d.t,12)};if(gl.length>1&&!o2.t)return J({e:'dvt',i:i+1},400);
          for(const f of['ub','ug','ab','ag','pb','pg']){if(((f==='ab'||f==='ag')&&noA)||((f==='pb'||f==='pg')&&noP)){o2[f]=0;continue}const v=Number(d&&d[f]);if(d==null||d[f]===''||d[f]==null||!Number.isInteger(v)||v<0||v>100000)return J({e:'num',i:i+1},400);o2[f]=v}
          if(o2.pb>o2.ub||o2.pg>o2.ug)return J({e:'gmax',i:i+1,t:o2.t},400);if(o2.ab>o2.ub||o2.ag>o2.ug)return J({e:'amax',i:i+1,t:o2.t},400);
          sp+=o2.ub+o2.ug;su+=o2.pb+o2.pg;uo.push(o2)}
        if(sp!==cls[i])return J({e:'dvsum',i:i+1,sp,max:cls[i]},400);
        gdo[String(i+1)]=uo;if(uo.length>1)dvo[String(i+1)]=uo.map(o=>({t:o.t,p:o.ub+o.ug,u:o.pb+o.pg}));pres.push(su);continue}
      const dl=cls[i]>0?bd[String(i+1)]:null;
      if(Array.isArray(dl)&&dl.length){if(dl.length>8)return J({e:'dvn',i:i+1},400);let sp=0,su=0;const o=[];
        for(const d of dl){const t=cl(d&&d.t,12),p2=Number(d&&d.p),u2=Number(d&&d.u);if(!t)return J({e:'dvt',i:i+1},400);if(!Number.isInteger(p2)||p2<0||!Number.isInteger(u2)||u2<0)return J({e:'num',i:i+1},400);if(u2>p2)return J({e:'dvmax',i:i+1,t},400);sp+=p2;su+=u2;o.push({t,p:p2,u:u2})}
        if(sp!==cls[i])return J({e:'dvsum',i:i+1,sp,max:cls[i]},400);dvo[String(i+1)]=o;pres.push(su);continue}
      const x=cls[i]>0?Number(pr[i]):0;if(!Number.isInteger(x)||x<0)return J({e:'num',i:i+1},400);if(x>cls[i])return J({e:'max',i:i+1,max:cls[i]},400);pres.push(x)}
    const tp=cls.reduce((a,x)=>a+x,0),tu=noP?0:pres.reduce((a,x)=>a+x,0),ex=await env.DB.prepare('SELECT 1 x FROM pv_rec WHERE udise=? AND dt=?').bind(u,dt).first();
    await env.DB.prepare('INSERT INTO pv_rec(udise,dt,officer,pres,remark,upd,hm,hmm,dv,gd,fl) VALUES(?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(udise,dt) DO UPDATE SET officer=excluded.officer,pres=excluded.pres,remark=excluded.remark,upd=excluded.upd,hm=excluded.hm,hmm=excluded.hmm,dv=excluded.dv,gd=excluded.gd,fl=excluded.fl').bind(u,dt,off,JSON.stringify(pres),cl(b.remark,300),new Date().toISOString(),hm,hmm,JSON.stringify(dvo),JSON.stringify(gdo),(noA&&Object.keys(gdo).length?'A':'')+(noP&&Object.keys(gdo).length?'P':'')).run();
    {const ok=new Set();for(let i=0;i<12;i++){if(cls[i]<=0)continue;const dl=dvo[String(i+1)];if(dl)for(let k=1;k<=dl.length;k++)ok.add((i+1)*100+k);else ok.add(i+1)}
     const ph=(await env.DB.prepare('SELECT cls FROM pv_photo WHERE udise=? AND dt=?').bind(u,dt).all()).results||[];
     for(const y of ph)if(!ok.has(y.cls)){await env.DB.prepare('DELETE FROM pv_photo WHERE udise=? AND dt=? AND cls=?').bind(u,dt,y.cls).run();try{if(env.BOOKS)await env.BOOKS.delete('pv/'+u+'/'+dt+'/'+y.cls+'.jpg')}catch(e){}}}
    return J({ok:1,upd:ex?1:0,tp,tu:noP?null:tu,ab:noP?null:tp-tu,pct:noP?null:(tp?Math.round(tu*1000/tp)/10:0)})}
  if(p==='/api/pub/pv/sheet'){
    const u=cl(b.udise,11).replace(/\D/g,''),s=await env.DB.prepare('SELECT * FROM pv_school WHERE udise=?').bind(u).first();if(!s)return J({e:'nf'},404);
    const x=await env.DB.prepare('SELECT officer,pres,hm,hmm,sg,sg2,sg3,dv,gd,fl FROM pv_rec WHERE udise=? AND dt=?').bind(u,dt).first(),cls=pvArr(s.cls);while(cls.length<12)cls.push(0);
    const pvSg=async(f)=>{if(!env.BOOKS)return '';const o=await env.BOOKS.get('pv/'+u+'/'+dt+'/'+f);if(!o)return '';const a=new Uint8Array(await o.arrayBuffer());let t='';for(let i=0;i<a.length;i+=8192)t+=String.fromCharCode.apply(null,a.subarray(i,i+8192));return 'data:image/png;base64,'+btoa(t)};
    const sg=x&&x.sg?await pvSg('sign.png'):'',sg2=x&&x.sg2?await pvSg('sign2.png'):'',sg3=x&&x.sg3?await pvSg('sign3.png'):'';
    return J({ok:1,dt,s:{u:s.udise,n:s.name,m:s.med,k:s.kendra,g:s.mgmt,c:cls},rec:x?{o:x.officer,p:pvArr(x.pres),h:x.hm||'',m:x.hmm||'',sg,sg2,sg3,fl:x.fl||'',d:pvObj(x.dv),g:pvObj(x.gd)}:null})}
  if(p==='/api/pub/pv/sign'){
    const u=cl(b.udise,11).replace(/\D/g,'');if(u.length!==11)return J({e:'udise'},400);if(!env.BOOKS)return J({e:'nostore'},503);if(dt>today||dt<pvIst(-45))return J({e:'date'},400);
    const m=/^data:image\/png;base64,([A-Za-z0-9+\/=]+)$/.exec(String(b.img||''));if(!m||m[1].length>300000)return J({e:'img'},400);
    const bin=atob(m[1]),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);if(a.length<100||a[0]!==0x89||a[1]!==0x50)return J({e:'img'},400);
    const wk=b.w==='o2'?3:b.w==='o'?2:1,r=await env.DB.prepare('UPDATE pv_rec SET '+(wk===3?'sg3':wk===2?'sg2':'sg')+'=1 WHERE udise=? AND dt=?').bind(u,dt).run();if(!r.meta||!r.meta.changes)return J({e:'norec'},404);
    await env.BOOKS.put('pv/'+u+'/'+dt+'/'+(wk===3?'sign3.png':wk===2?'sign2.png':'sign.png'),a,{httpMetadata:{contentType:'image/png'}});return J({ok:1})}
  if(p==='/api/pub/pv/photo'||p==='/api/pub/pv/pics'){
    const u=cl(b.udise,11).replace(/\D/g,'');if(u.length!==11||!(await env.DB.prepare('SELECT 1 x FROM pv_school WHERE udise=?').bind(u).first()))return J({e:'nf'},404);
    if(p==='/api/pub/pv/pics'){const cs=(await env.DB.prepare('SELECT cls,lat,lng,acc FROM pv_photo WHERE udise=? AND dt=? ORDER BY cls').bind(u,dt).all()).results||[],out=[];
      for(const y of cs){const c=y.cls;const o=env.BOOKS?await env.BOOKS.get('pv/'+u+'/'+dt+'/'+c+'.jpg'):null;if(!o)continue;const a=new Uint8Array(await o.arrayBuffer());let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode.apply(null,a.subarray(i,i+8192));out.push({c,lat:y.lat,lng:y.lng,acc:y.acc,d:'data:image/jpeg;base64,'+btoa(s)})}
      const rv=await env.DB.prepare('SELECT dv FROM pv_rec WHERE udise=? AND dt=?').bind(u,dt).first();return J({ok:1,dt,pics:out,dv:pvObj(rv&&rv.dv)})}
    if(!env.BOOKS)return J({e:'nostore'},503);
    if(dt>today||dt<pvIst(-45))return J({e:'date'},400);
    const c=parseInt(b.cls);if(!((c>=1&&c<=12)||(c>=101&&c<=1208&&c%100>=1&&c%100<=8)))return J({e:'fmt'},400);
    const m=/^data:image\/jpeg;base64,([A-Za-z0-9+\/=]+)$/.exec(String(b.img||''));if(!m||m[1].length>700000)return J({e:'img'},400);
    const bin=atob(m[1]),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);
    if(a.length<500||a[0]!==0xFF||a[1]!==0xD8)return J({e:'img'},400);
    await env.BOOKS.put('pv/'+u+'/'+dt+'/'+c+'.jpg',a,{httpMetadata:{contentType:'image/jpeg'}});
    const la=Number(b.lat),lo=Number(b.lng),ac=Number(b.acc),gp=b.lat!=null&&b.lng!=null&&isFinite(la)&&isFinite(lo)&&Math.abs(la)<=90&&Math.abs(lo)<=180;
    await env.DB.prepare('INSERT INTO pv_photo(udise,dt,cls,upd,lat,lng,acc) VALUES(?,?,?,?,?,?,?) ON CONFLICT(udise,dt,cls) DO UPDATE SET upd=excluded.upd,lat=excluded.lat,lng=excluded.lng,acc=excluded.acc').bind(u,dt,c,new Date().toISOString(),gp?la:null,gp?lo:null,gp&&isFinite(ac)?Math.round(ac):null).run();
    return J({ok:1})}
  if(p==='/api/pub/pv/rep'){
    const all=!b.dt,rs=(await env.DB.prepare(all?'SELECT s.udise,s.name,s.med,s.kendra,s.cls,r.dt,r.officer,r.pres,r.fl,r.hm,r.hmm,(SELECT COUNT(*) FROM pv_photo f WHERE f.udise=s.udise AND f.dt=r.dt) pc FROM pv_school s LEFT JOIN pv_rec r ON r.udise=s.udise AND r.dt=(SELECT MAX(dt) FROM pv_rec WHERE udise=s.udise) ORDER BY s.kendra,s.name':'SELECT s.udise,s.name,s.med,s.kendra,s.cls,r.dt,r.officer,r.pres,r.fl,r.hm,r.hmm,(SELECT COUNT(*) FROM pv_photo f WHERE f.udise=s.udise AND f.dt=r.dt) pc FROM pv_school s LEFT JOIN pv_rec r ON r.udise=s.udise AND r.dt=? ORDER BY s.kendra,s.name').bind(...(all?[]:[dt])).all()).results||[];
    return J({ok:1,today,dt:all?'':dt,rows:rs.map(x=>{const c=pvArr(x.cls),pr=x.pres?pvArr(x.pres):null;return [x.udise,x.name,x.med,x.kendra,c.reduce((a,v)=>a+v,0),pr?((x.fl||'').includes('P')?-1:pr.reduce((a,v)=>a+v,0)):null,x.officer||'',x.dt||'',x.pc||0,x.hm||'',x.hmm||'']})})}
  return J({e:'na'},404)}
async function ext(p,r,env){
  // /api/s/login, /api/s/chpw and /api/s/result are shared by the school portal and PEN students:
  // student calls (PEN in body / Bearer token) must skip schoolApi, which would reject them.
  {const pvs=await pvsApi(p,r,env);if(pvs)return pvs}
  {const pv=await pvApi(p,r,env);if(pv)return pv}
  if(!(await stuCall(p,r))){const sr=await schoolApi(p,r,env);if(sr)return sr}
  {const orr=await offApi(p,r,env);if(orr)return orr}
  {const pr=await pmApi(p,r,env);if(pr)return pr}
  if(p==='/api/s/login'){
    const b=await body(r),pen=cl(b.pen,11).replace(/\D/g,''),pw=cl(b.pw,40);
    if(pen.length!==11||!pw)return J({e:'bad'},401);
    const x=await env.DB.prepare('SELECT * FROM roster WHERE pen=?').bind(pen).first();
    if(!x)return J({e:'bad'},401);
    if(x.fails>=8&&Date.now()-(x.lf||0)<900000)return J({e:'locked'},429);
    if(!(await pwOk(pw,x.salt,x.pw))){await env.DB.prepare('UPDATE roster SET fails=CASE WHEN fails>=8 AND ?-lf>=900000 THEN 1 ELSE fails+1 END,lf=? WHERE pen=?').bind(Date.now(),Date.now(),pen).run();return J({e:'bad'},401);}
    const tok=rnd(24),key='P'+pen;let sid=x.sid;
    if(sid){await env.DB.prepare('UPDATE students SET token=?,name=?,cls=?,med=?,school_udise=?,last_seen=CURRENT_TIMESTAMP WHERE id=?').bind(tok,x.name,x.cls,x.med,x.udise,sid).run();}
    else{
      const ins=await env.DB.prepare('INSERT INTO students(mobile,name,cls,med,salt,pin_hash,district,taluka,kendra,school,school_udise,token,last_seen) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,CURRENT_TIMESTAMP)').bind(key,x.name,x.cls,x.med,'-','-','सांगली','जत','','',x.udise,tok).run();
      sid=ins.meta.last_row_id;await env.DB.prepare('UPDATE roster SET sid=? WHERE pen=?').bind(sid,pen).run();
    }
    await env.DB.prepare('UPDATE roster SET fails=0 WHERE pen=?').bind(pen).run();
    return J({ok:1,token:tok,changed:x.changed?1:0,profile:{name:x.name,cls:x.cls,med:x.med,mobile:key,district:'सांगली',taluka:'जत',kendra:'',school:'',udise:x.udise}});
  }
  if(p==='/api/ai/lesson'){
    const s=await me(env,r);if(!s)return J({e:'auth'},401);
    const b=await body(r),kn=/kn|कन्नड|kannada/i.test(String(s.med||'')),mc=kn?'kn':'mr',path=cl(b.path,300);
    if(!path.startsWith(mc+'-lessons/'))return J({e:'bad'},400);
    const mode=['sum','quiz','ask','words','qa'].includes(b.mode)?b.mode:'quiz',les=cl(b.les,200),sub=cl(b.sub,80),cls=String(s.cls||'');
    const LG=(x=>{if(/हिंदी|हिन्दी|ಹಿಂದಿ|hindi/i.test(x))return['Hindi (Devanagari script)','["सही","गलत"]','जोड़ी मिलाइए'];if(/इंग्रजी|इंग्लिश|अंग्रेजी|अंग्रेज़ी|english|ಇಂಗ್ಲಿಷ್|ಇಂಗ್ಲೀಷ್|ಆಂಗ್ಲ/i.test(x))return['English','["True","False"]','Match the pairs'];if(/मराठी|marathi|ಮರಾಠಿ/i.test(x))return['Marathi (Devanagari script)','["बरोबर","चूक"]','जोड्या लावा'];if(/कन्नड|kannada|ಕನ್ನಡ/i.test(x))return['Kannada (ಕನ್ನಡ script)','["ಸರಿ","ತಪ್ಪು"]','ಜೋಡಿಸಿ'];return kn?['Kannada (ಕನ್ನಡ script)','["ಸರಿ","ತಪ್ಪು"]','ಜೋಡಿಸಿ']:['Marathi (Devanagari script)','["बरोबर","चूक"]','जोड्या लावा']})(sub),lang=LG[0];
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS ai_sum(path TEXT PRIMARY KEY, t TEXT, upd TEXT)").run();
    const ck=mode==='sum'?path:mode==='words'?path+'#w':mode==='qa'?path+'#qa':'';
    if(ck){const c=await env.DB.prepare('SELECT t FROM ai_sum WHERE path=?').bind(ck).first();if(c&&c.t){if(mode==='sum')return J({ok:1,t:c.t,cached:1});try{return J({ok:1,l:JSON.parse(c.t),cached:1})}catch(e){}}}
    const pdf=await lessonPdf(env,path);if(!pdf)return J({e:'nopdf'},404);
    const day=istDay(),ctx='Class: '+cls+'\nSubject: '+sub+'\nLesson: '+les,PD={inlineData:{mimeType:'application/pdf',data:pdf}};
    const parseJ=(tx,k)=>{try{const s2=tx.replace(/^```(?:json)?/i,'').replace(/```$/,'').trim(),a=s2.search(/[\[{]/),z=Math.max(s2.lastIndexOf('}'),s2.lastIndexOf(']'));const o=JSON.parse(s2.slice(a,z+1));return k?o[k]:o}catch(e){return null}};
    let g;
    if(mode==='sum'){
      const si='You are a friendly Maharashtra State Board primary-school teacher. Using ONLY the attached textbook lesson PDF, write a summary for a class '+cls+' child. Write everything in '+lang+'. Format (plain text, use ** for bold, • for bullets): 1) one line: what this lesson is about; 2) 5 to 8 key points as • bullets; 3) "important words" with simple meanings (up to 6); 4) one thinking question at the end. Maximum 250 words. Do not add facts that are not in the lesson.';
      g=await gemAsk(env,si,[{role:'user',parts:[PD,{text:ctx}]}]);
      if(!g.t)return J({e:g.e==='nokey'?'nokey':'fail'},503);
      await env.DB.prepare('INSERT INTO ai_sum(path,t,upd) VALUES(?,?,?) ON CONFLICT(path) DO UPDATE SET t=excluded.t,upd=excluded.upd').bind(path,g.t,day).run();
      return J({ok:1,t:g.t});
    }
    if(mode==='words'||mode==='qa'){
      const si=mode==='words'
        ?'You are a primary-school teacher. From the attached textbook lesson PDF (class '+cls+') pick 10 to 14 important or difficult words a child should learn. Write in '+lang+'. Output ONLY JSON: {"items":[{"w":"word as in the lesson","m":"simple meaning or short explanation in one line"}]}. Use only words from the lesson.'
        :'You are a primary-school teacher. From the attached textbook lesson PDF (class '+cls+') write 8 to 10 important exam-style questions with short model answers (1-3 sentences) that a child can learn. Write in '+lang+'. Output ONLY JSON: {"items":[{"q":"question","a":"short model answer"}]}. Use only facts from the lesson.';
      g=await gemAsk(env,si,[{role:'user',parts:[PD,{text:ctx}]}],{temperature:.4,responseMimeType:'application/json'});
      if(!g.t)return J({e:g.e==='nokey'?'nokey':'fail'},503);
      const it=parseJ(g.t,'items'),out=(Array.isArray(it)?it:[]).slice(0,14).map(x=>mode==='words'?{w:cl(x&&x.w,80),m:cl(x&&x.m,300)}:{q:cl(x&&x.q,300),a:cl(x&&x.a,600)}).filter(x=>mode==='words'?x.w&&x.m:x.q&&x.a);
      if(out.length<3)return J({e:'parse'},502);
      await env.DB.prepare('INSERT INTO ai_sum(path,t,upd) VALUES(?,?,?) ON CONFLICT(path) DO UPDATE SET t=excluded.t,upd=excluded.upd').bind(ck,JSON.stringify(out),day).run();
      return J({ok:1,l:out});
    }
    if(mode==='ask'){
      const hs=[];for(const x of (Array.isArray(b.m)?b.m:[]).slice(-8)){const role=x&&x.r==='a'?'model':'user',tx=cl(x&&x.t,600);if(!tx)continue;if(hs.length&&hs[hs.length-1].role===role)hs.pop();hs.push({role,parts:[{text:tx}]})}
      while(hs.length&&hs[0].role!=='user')hs.shift();
      if(!hs.length||hs[hs.length-1].role!=='user')return J({e:'empty'},400);
      const si='You are a kind AI teacher for a class '+cls+' child (Maharashtra State Board). The attached PDF is the textbook lesson the child is studying. Answer ONLY about this lesson and its subject, using the lesson as your main source. Always reply in '+lang+' (the language of this subject), even if the child writes in another language, in very simple short sentences (max 120 words). Explain step by step; for maths show steps. If asked to explain simply, use an everyday example. If the question is unrelated to studies or unsafe, politely refuse and bring the child back to the lesson. Never ask for personal information. If the lesson does not contain the answer, say so and suggest asking the teacher. End with one tiny practice question when it fits.';
      g=await gemAsk(env,si,[{role:'user',parts:[PD,{text:ctx}]},{role:'model',parts:[{text:'OK'}]}].concat(hs));
      if(!g.t)return J({e:g.e==='nokey'?'nokey':'fail'},503);
      return J({ok:1,t:g.t});
    }
    const N=b.n===5?5:20,ty=['fill','tf','mcq','match','mix'].includes(b.type)?b.type:'mix',lv={easy:'EASY: direct recall of facts from the lesson',med:'MEDIUM: understanding, reasons and simple inference',hard:'HARD: application, reasoning and tricky distractors'}[b.level]||'MEDIUM: understanding, reasons and simple inference';
    const tfo=LG[1],ms=N===5?2:5;
    const dist={fill:'Make exactly '+N+' questions, all type "fill".',tf:'Make exactly '+N+' questions, all type "tf".',mcq:'Make exactly '+N+' questions, all type "mcq".',match:'Make exactly '+ms+' questions, all type "match" (each with 4 pairs).',mix:N===5?'Make exactly 5 questions: 1 "fill", 1 "tf", 2 "mcq", 1 "match", in shuffled order.':'Make exactly 20 questions: 6 "fill", 5 "tf", 6 "mcq", 3 "match", in shuffled order.'}[ty];
    const avoid=(Array.isArray(b.avoid)?b.avoid:[]).slice(0,40).map(x=>cl(x,90)).filter(Boolean);
    const si='You are a Maharashtra State Board primary-school teacher making a self-practice quiz for a class '+cls+' child. Use ONLY the attached textbook lesson PDF as the source; never add facts that are not in the lesson. Write ALL text (questions, options, explanations) in '+lang+'. Keep language simple and child-friendly. Difficulty: '+lv+'. '+dist+' Cover different parts of the lesson; no two questions may test the same fact.'
     +' Output ONLY JSON: {"questions":[...]}. Schemas: fill: {"type":"fill","q":"sentence with ____ blank","options":[4 strings],"answer":index_of_correct_option,"explanation":"one short line"}; tf: {"type":"tf","q":"statement","options":'+tfo+',"answer":0_or_1_index_of_correct_option,"explanation":"..."}; mcq: {"type":"mcq","q":"question","options":[4 strings],"answer":index,"explanation":"..."}; match: {"type":"match","q":"'+LG[2]+'","pairs":[[left,right],[left,right],[left,right],[left,right]],"explanation":""}. Spread the correct answer position randomly across questions.'
     +(avoid.length?' The child already practised the questions below. Do NOT repeat or paraphrase them; ask about other facts:\n- '+avoid.join('\n- '):'')+'\nVariation token (make this set different from any other): '+Math.random().toString(36).slice(2,8);
    g=await gemAsk(env,si,[{role:'user',parts:[PD,{text:ctx}]}],{temperature:1.1,responseMimeType:'application/json'});
    if(!g.t)return J({e:g.e==='nokey'?'nokey':'fail'},503);
    const q=parseJ(g.t,'questions'),out=[];
    for(const z of (Array.isArray(q)?q:[])){
      const t0=['fill','tf','mcq','match'].includes(z.type)?z.type:'';if(!t0)continue;const e0=cl(z.explanation,300);
      if(t0==='match'){const pr=(Array.isArray(z.pairs)?z.pairs:[]).filter(a=>Array.isArray(a)&&a.length>=2).slice(0,5).map(a=>[cl(a[0],80),cl(a[1],80)]).filter(a=>a[0]&&a[1]);if(pr.length>=3)out.push({type:t0,q:cl(z.q,100),pairs:pr,e:e0});continue}
      const op=(Array.isArray(z.options)?z.options:[]).slice(0,4).map(o=>cl(o,150)),an=parseInt(z.answer);
      if(op.length<2||!(an>=0&&an<op.length)||!cl(z.q,400))continue;out.push({type:t0,q:cl(z.q,400),options:op,answer:an,e:e0});
    }
    if(out.length<Math.min(5,N))return J({e:'parse'},502);
    return J({ok:1,q:out.slice(0,20)});
  }
  if(p==='/api/ai/score'){
    const s=await me(env,r);if(!s)return J({e:'auth'},401);const b=await body(r);
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS ai_score(id INTEGER PRIMARY KEY AUTOINCREMENT, sid INTEGER, ts TEXT, sub TEXT, les TEXT, ty TEXT, lv TEXT, score INTEGER, total INTEGER, kind TEXT)").run();
    const sc=parseInt(b.score),tt=parseInt(b.total);if(!(tt>=1&&tt<=20&&sc>=0&&sc<=tt))return J({e:'bad'},400);
    await env.DB.prepare('INSERT INTO ai_score(sid,ts,sub,les,ty,lv,score,total,kind) VALUES(?,?,?,?,?,?,?,?,?)').bind(s.id,istDay(),cl(b.sub,60),cl(b.les,120),cl(b.type,10),cl(b.level,6),sc,tt,b.kind==='daily'?'daily':b.kind==='sch'?'sch':'quiz').run();
    return J({ok:1});
  }
  if(p==='/api/t/aiscores'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);
    const cls=parseInt(b.cls)||0,dv=cl(b.div,2).toUpperCase(),ud=cl(b.udise,11);
    if(!await env.DB.prepare('SELECT 1 x FROM tclasses WHERE tid=? AND udise=? AND cls=? AND div=?').bind(t.id,ud,cls,dv).first())return J({e:'nf'},404);
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS ai_score(id INTEGER PRIMARY KEY AUTOINCREMENT, sid INTEGER, ts TEXT, sub TEXT, les TEXT, ty TEXT, lv TEXT, score INTEGER, total INTEGER, kind TEXT)").run();
    const rows=(await env.DB.prepare("SELECT r.pen,r.name,COUNT(a.id) n,ROUND(AVG(100.0*a.score/a.total)) avg,MAX(a.ts) last FROM roster r LEFT JOIN students s ON s.mobile='P'||r.pen LEFT JOIN ai_score a ON a.sid=s.id WHERE r.udise=? AND r.cls=? AND r.div=? GROUP BY r.pen ORDER BY r.name").bind(ud,cls,dv).all()).results;
    let det=[];const pen=cl(b.pen,11).replace(/\D/g,'');
    if(pen.length===11)det=(await env.DB.prepare("SELECT a.ts,a.sub,a.les,a.score,a.total,a.lv,a.kind FROM ai_score a JOIN students s ON s.id=a.sid JOIN roster r ON 'P'||r.pen=s.mobile WHERE r.pen=? AND r.udise=? ORDER BY a.id DESC LIMIT 20").bind(pen,ud).all()).results;
    return J({ok:1,rows,det});
  }
  if(p==='/api/s/result'){
    const s=await me(env,r);if(!s||!/^P\d{11}$/.test(s.mobile))return J({e:'auth'},401);
    const pen=s.mobile.slice(1),x=await env.DB.prepare('SELECT udise,cls,div,name FROM roster WHERE pen=?').bind(pen).first();if(!x)return J({e:'auth'},401);
    const n=new Date(Date.now()+19800000),y=n.getUTCMonth()>=5?n.getUTCFullYear():n.getUTCFullYear()-1,yr=y+'-'+String((y+1)%100).padStart(2,'0');
    const rows=(await env.DB.prepare("SELECT k,v FROM cce_doc WHERE udise=? AND yr=? AND cls=? AND div=? AND kind='res'").bind(x.udise,yr,x.cls,x.div).all()).results;
    const out={};for(const q of rows){try{const o=JSON.parse(q.v);if(o&&o.on&&o.d&&o.d[pen])out[q.k]={at:o.at,r:o.d[pen]}}catch(e){}}
    return J({ok:1,yr,name:x.name,cls:x.cls,res:out});
  }
  if(p==='/api/s/chpw'){
    const b=await body(r),s=await me(env,r),pw=cl(b.pw,40),old=cl(b.old,40);
    if(!s||!/^P\d{11}$/.test(s.mobile))return J({e:'auth'},401);
    if(pw.length<4)return J({e:'short'},400);
    const x=await env.DB.prepare('SELECT salt,pw,salt0,pw0 FROM roster WHERE pen=?').bind(s.mobile.slice(1)).first();if(!x)return J({e:'auth'},401);
    if(old&&!(await pwOk(old,x.salt,x.pw)))return J({e:'bad'},401);
    if((old&&pw===old)||(await pwOk(pw,x.salt,x.pw))||(x.pw0&&await pwOk(pw,x.salt0,x.pw0)))return J({e:'same'},400);
    const salt=rnd(8);
    await env.DB.prepare('UPDATE roster SET salt=?,pw=?,changed=1 WHERE pen=?').bind(salt,'p:'+await hashPin(pw,salt),s.mobile.slice(1)).run();
    return J({ok:1});
  }
  if(p==='/api/exs'){ // नोंदणी करताना: हा आयडी आधी नोंदलेला आहे का (फक्त हो/नाही)
    const b=await body(r),k=cl(b.k,1);let id=cl(b.id,20).toUpperCase().replace(/\s/g,''),ex=0,pe=0;const q=(sq,...a)=>env.DB.prepare(sq).bind(...a).first().catch(()=>null);
    if(k==='T'&&id.length>=6){const x=await q('SELECT status FROM teachers WHERE shalarth=?',id);if(x){ex=1;pe=x.status==='pending'?1:0}}
    else if(k==='S'){id=id.replace(/\D/g,'');if(id.length===11){await slEnsure(env);if(await q('SELECT 1 x FROM schools WHERE udise=?',id)||await q('SELECT 1 x FROM school_bank WHERE udise=?',id)||await q('SELECT 1 x FROM school_login WHERE udise=?',id))ex=1;else if(await q("SELECT 1 x FROM sch_reg WHERE udise=? AND status='pending'",id)){ex=1;pe=1}}}
    else if(k==='K'&&/^CLU\d{5,10}$/.test(id)){if(CEN[id])ex=1;else{await kpEns(env);const x=await q('SELECT status FROM kp_reg WHERE code=?',id);if(x){ex=1;pe=x.status==='pending'?1:0}}}
    return J({ex:ex,pe:pe})}
  if(p==='/api/kpreg'){
    const b=await body(r),code=cl(b.kcode,14).toUpperCase(),rn=cl(b.name,60),mo=cl(b.mobile,10),pw=cl(b.pw,40);
    if(!/^CLU\d{5,10}$/.test(code))return J({e:'kendra'},400);
    if(rn.length<2)return J({e:'name'},400);
    if(!okMob(mo))return J({e:'mobile'},400);
    if(pw.length<6)return J({e:'pw'},400);
    if(!b.consent)return J({e:'consent'},400);
    const f=geoCluster(await geoJson(env,r),code,cl(b.taluka,60));if(!f)return J({e:'kendra'},400);
    if(CEN[code])return J({e:'exists'},409);
    await kpEns(env);
    const x=await env.DB.prepare('SELECT status FROM kp_reg WHERE code=?').bind(code).first();
    if(x&&x.status==='ok')return J({e:'exists'},409);
    if(x&&x.status==='pending')return J({e:'pending'},409);
    const salt=rnd(8);
    await env.DB.prepare("INSERT OR REPLACE INTO kp_reg(code,kname,rname,mobile,district,taluka,salt,pw,status,ts) VALUES(?,?,?,?,?,?,?,?,'pending',?)").bind(code,f.name,rn,mo,f.dn,f.tn,salt,await hashPin(pw,salt),istDay()).run();
    return J({ok:1});
  }
  if(p==='/api/admin/clusync'){await dcClr(env);
    const b=await body(r),bad=await adminKey(env,b);if(bad)return bad;await slEnsure(env);
    const cen=await cenAll(env),codes=Object.keys(cen);
    if(!b.code)return J({ok:1,codes});
    const code=cl(b.code,14).toUpperCase();if(!cen[code])return J({e:'nf'},404);
    const before=(await env.DB.prepare('SELECT COUNT(*) n FROM sch_center WHERE code=?').bind(code).first()).n;await cluAdd(env,r,code);
    const after=(await env.DB.prepare('SELECT COUNT(*) n FROM sch_center WHERE code=?').bind(code).first()).n;return J({ok:1,added:after-before,total:after})}
  if(p==='/api/admin/kpreglist'||p==='/api/admin/kpregset'){
    const b=await body(r),bad=await adminKey(env,b);if(bad)return bad;
    await slEnsure(env);await kpEns(env);
    if(p==='/api/admin/kpreglist')return J({ok:1,rows:(await env.DB.prepare("SELECT code,kname,rname,mobile,district,taluka,status,ts FROM kp_reg ORDER BY (status='pending') DESC,ts DESC LIMIT 300").all()).results});
    const code=cl(b.code,14).toUpperCase(),x=await env.DB.prepare('SELECT * FROM kp_reg WHERE code=?').bind(code).first();if(!x)return J({e:'nf'},404);
    if(b.act==='ok'){const q=await kpApprove(env,r,code,x);return J({ok:1,schools:q.n,warn:q.warn})}
    await kpReject(env,code);return J({ok:1});
  }
  if(p==='/api/offreg'){
    const b=await body(r),code=cl(b.code,6).replace(/\D/g,''),rn=cl(b.name,60),po=cl(b.post,40),mo=cl(b.mobile,10),pw=cl(b.pw,40);
    if(!((code.length===6&&BLKN[code])||(code.length===4&&DSTN[code]))||code==='273502')return J({e:'code'},400);
    if(rn.length<2)return J({e:'name'},400);
    if(!po)return J({e:'post'},400);
    if(!okMob(mo))return J({e:'mobile'},400);
    if(pw.length<6||pw==='123456')return J({e:'pw'},400);
    if(!b.consent)return J({e:'consent'},400);
    await offRegEns(env);
    if(await env.DB.prepare('SELECT 1 x FROM off_login WHERE uname=?').bind(code).first())return J({e:'exists'},409);
    const x=await env.DB.prepare('SELECT status FROM off_reg WHERE code=?').bind(code).first();
    if(x&&x.status==='pending')return J({e:'pending'},409);
    const salt=rnd(8);
    await env.DB.prepare("INSERT OR REPLACE INTO off_reg(code,rname,post,mobile,salt,pw,status,ts) VALUES(?,?,?,?,?,?,'pending',?)").bind(code,rn,po,mo,salt,await hashPin(pw,salt),istDay()).run();
    return J({ok:1,name:BLKN[code]||DSTN[code]});
  }
  if(p==='/api/admin/offreglist'||p==='/api/admin/offregset'){
    const b=await body(r),bad=await adminKey(env,b);if(bad)return bad;await offRegEns(env);
    if(p==='/api/admin/offreglist')return J({ok:1,rows:((await env.DB.prepare("SELECT code,rname,post,mobile,status,ts,appr FROM off_reg ORDER BY (status='pending') DESC,ts DESC LIMIT 300").all()).results||[]).map(x=>({...x,nm:BLKN[x.code]||DSTN[x.code]||x.code}))});
    const code=cl(b.code,6).replace(/\D/g,''),x=await env.DB.prepare('SELECT * FROM off_reg WHERE code=?').bind(code).first();if(!x)return J({e:'nf'},404);
    if(b.act==='ok'){await offApprove(env,x,'admin');return J({ok:1})}
    await env.DB.batch([env.DB.prepare('DELETE FROM off_login WHERE uname=?').bind(code),env.DB.prepare('DELETE FROM off_reg WHERE code=?').bind(code)]);return J({ok:1});
  }
  if(p==='/api/sreg'){
    const b=await body(r),u=cl(b.udise,11).replace(/\D/g,''),rn=cl(b.name,60),po=cl(b.post,30),mo=cl(b.mobile,10),pw=cl(b.pw,40),sn=cl(b.sname,120)||('UDISE '+u);
    if(!/^27\d{9}$/.test(u))return J({e:'udise'},400);
    if(rn.length<2)return J({e:'name'},400);
    if(!po)return J({e:'post'},400);
    if(!okMob(mo))return J({e:'mobile'},400);
    if(pw.length<6)return J({e:'pw'},400);
    if(!b.consent)return J({e:'consent'},400);
    const med=cl(b.med,12),c1=parseInt(b.cmin),c2=parseInt(b.cmax);
    if(!['मराठी','कन्नड','उर्दू','इंग्रजी','हिंदी','इतर'].includes(med))return J({e:'med'},400);
    if(!(c1>=1&&c2<=12&&c1<=c2))return J({e:'cls'},400);
    await slEnsure(env);
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS sch_reg(udise TEXT PRIMARY KEY, sname TEXT, rname TEXT, post TEXT, mobile TEXT, salt TEXT, pw TEXT, status TEXT, ts TEXT, med TEXT, cmin INTEGER, cmax INTEGER)").run();await srCols(env);
    if(await env.DB.prepare('SELECT 1 x FROM schools WHERE udise=?').bind(u).first()||await env.DB.prepare('SELECT 1 x FROM school_bank WHERE udise=?').bind(u).first().catch(()=>null)||await env.DB.prepare('SELECT 1 x FROM school_login WHERE udise=?').bind(u).first())return J({e:'exists'},409);
    if(await env.DB.prepare("SELECT 1 x FROM sch_reg WHERE udise=? AND status='pending'").bind(u).first())return J({e:'pending'},409);
    const salt=rnd(8);
    await env.DB.prepare("INSERT INTO sch_reg(udise,sname,rname,post,mobile,salt,pw,status,ts,med,cmin,cmax) VALUES(?,?,?,?,?,?,?,'pending',?,?,?,?) ON CONFLICT(udise) DO UPDATE SET sname=excluded.sname,rname=excluded.rname,post=excluded.post,mobile=excluded.mobile,salt=excluded.salt,pw=excluded.pw,status='pending',ts=excluded.ts,med=excluded.med,cmin=excluded.cmin,cmax=excluded.cmax").bind(u,sn,rn,po,mo,salt,await hashPin(pw,salt),istDay(),med,c1,c2).run();
    try{const g=geoIn(b);await env.DB.prepare('UPDATE sch_reg SET district=?,taluka=?,kendra=?,kcode=? WHERE udise=?').bind(g.d,g.t,g.k,g.kc,u).run()}catch(e){}
    return J({ok:1});
  }
  if(p==='/api/admin/sreglist'||p==='/api/admin/sregset'){
    const b=await body(r),bad=await adminKey(env,b);if(bad)return bad;
    await slEnsure(env);await env.DB.prepare("CREATE TABLE IF NOT EXISTS sch_reg(udise TEXT PRIMARY KEY, sname TEXT, rname TEXT, post TEXT, mobile TEXT, salt TEXT, pw TEXT, status TEXT, ts TEXT, med TEXT, cmin INTEGER, cmax INTEGER)").run();await srCols(env);
    if(p==='/api/admin/sreglist')return J({ok:1,rows:(await env.DB.prepare('SELECT udise,sname,rname,post,mobile,status,ts,med,cmin,cmax,district,taluka,kendra,kcode FROM sch_reg ORDER BY status,ts DESC LIMIT 300').all()).results});
    const u=cl(b.udise,11).replace(/\D/g,''),x=await env.DB.prepare('SELECT * FROM sch_reg WHERE udise=?').bind(u).first();if(!x)return J({e:'nf'},404);
    if(b.act==='ok'){await schCols(env);await env.DB.batch([env.DB.prepare('INSERT OR IGNORE INTO schools(udise,name) VALUES(?,?)').bind(u,x.sname),env.DB.prepare('UPDATE schools SET med=?,cmin=?,cmax=? WHERE udise=?').bind(x.med||'',x.cmin||null,x.cmax||null,u),env.DB.prepare('INSERT OR REPLACE INTO school_login(udise,salt,pw,changed,fails) VALUES(?,?,?,1,0)').bind(u,x.salt,x.pw),env.DB.prepare("UPDATE sch_reg SET status='ok' WHERE udise=?").bind(u)]);return J({ok:1})}
    await env.DB.prepare('DELETE FROM sch_reg WHERE udise=?').bind(u).run();return J({ok:1});
  }
  if(p==='/api/t/register'){
    const b=await body(r),sh=cl(b.shalarth,20).toUpperCase(),name=cl(b.name,60),mob=cl(b.mobile,10),udise=cl(b.udise,11).replace(/\D/g,''),pw=cl(b.pw,40);
    if(!/^[A-Z0-9]{6,20}$/.test(sh))return J({e:'sh'},400);
    if(name.length<2)return J({e:'name'},400);
    if(!okMob(mob))return J({e:'mobile'},400);
    if(udise.length!==11)return J({e:'udise'},400);
    if(pw.length<6)return J({e:'pw'},400);
    if(!b.consent)return J({e:'consent'},400);
    const cs=(Array.isArray(b.classes)?b.classes:[]).slice(0,12).map(c=>({cls:parseInt(c.cls)||0,div:cl(c.div,2).toUpperCase()||'A'})).filter(c=>c.cls>=1&&c.cls<=10);
    if(!cs.length)return J({e:'cls'},400);
    if(await env.DB.prepare('SELECT id FROM teachers WHERE shalarth=?').bind(sh).first())return J({e:'exists'},409);
    const salt=rnd(8),h=await hashPin(pw,salt);
    // auto-approve only a brand-new school AND a shalarth the admin has no data for (else someone could claim a real teacher's ID)
    await slEnsure(env);
    const known=await env.DB.prepare('SELECT 1 x FROM schools WHERE udise=?').bind(udise).first()||await env.DB.prepare('SELECT 1 x FROM roster WHERE udise=? LIMIT 1').bind(udise).first()||await env.DB.prepare('SELECT 1 x FROM tch_info WHERE shalarth=?').bind(sh).first();
    const ins=known?await env.DB.prepare('INSERT INTO teachers(shalarth,name,mobile,udise,salt,pw) VALUES(?,?,?,?,?,?)').bind(sh,name,mob,udise,salt,h).run():await env.DB.prepare("INSERT INTO teachers(shalarth,name,mobile,udise,salt,pw,status) VALUES(?,?,?,?,?,?,'ok')").bind(sh,name,mob,udise,salt,h).run();
    const id=ins.meta.last_row_id;
    try{await tCols(env);const g=geoIn(b);await env.DB.prepare('UPDATE teachers SET district=?,taluka=?,kendra=?,kcode=? WHERE id=?').bind(g.d,g.t,g.k,g.kc,id).run()}catch(e){}
    await env.DB.batch(cs.map(c=>env.DB.prepare('INSERT OR IGNORE INTO tclasses(tid,udise,cls,div) VALUES(?,?,?,?)').bind(id,udise,c.cls,c.div)));
    return J({ok:1});
  }
  if(p==='/api/t/login'){
    const b=await body(r),sh=cl(b.shalarth,20).toUpperCase().replace(/\s/g,''),pw=cl(b.pw,40);await tCols(env);
    let x=await env.DB.prepare('SELECT * FROM teachers WHERE shalarth=?').bind(sh).first();
    if(!x&&/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(sh))x=await env.DB.prepare('SELECT * FROM teachers WHERE pan=?').bind(sh).first();
    if(!x&&/^[6-9][0-9]{9}$/.test(sh)){const m=(await env.DB.prepare("SELECT * FROM teachers WHERE mobile=? ORDER BY (COALESCE(udise,'')<>'') DESC LIMIT 2").bind(sh).all()).results||[];if(m.length===1||(m.length===2&&(m[0].udise||'')!==''&&(m[1].udise||'')===''))x=m[0]}
    // जत तालुक्यातील (UDISE 273502…) शिक्षक, शिक्षक माहिती यादीत (tch_info) असलेला, पहिल्यांदा शालार्थ ID + 123456 ने लॉगिन करतो → खाते आपोआप तयार, लगेच स्वतःचा पासवर्ड ठरवावा लागतो
    if(!x&&pw==='123456'&&/^[A-Z0-9]{6,20}$/.test(sh)){try{await slEnsure(env);await tCols(env);const ti=await env.DB.prepare('SELECT data FROM tch_info WHERE shalarth=?').bind(sh).first();
      if(ti){const d=JSON.parse(ti.data||'{}'),u=String(d['UDISE कोड']||'').replace(/\D/g,'');
        if(/^273502\d{5}$/.test(u)){const nm=cl(String(d['मराठीत पूर्ण नाव']||[d['नाव'],d['मधले नाव'],d['आडनाव']].filter(Boolean).join(' ')).replace(/\s+/g,' ').trim(),60)||sh,m0=String(d['मोबाईल क्रमांक']||'').replace(/\D/g,'').slice(-10),mob=okMob(m0)?m0:'',pan=cl(d['PAN क्रमांक'],10).toUpperCase().replace(/[^A-Z0-9]/g,''),salt0=rnd(8),kc=await env.DB.prepare('SELECT code FROM sch_center WHERE udise=?').bind(u).first();
          await env.DB.prepare("INSERT OR IGNORE INTO teachers(shalarth,name,mobile,udise,salt,pw,status,conf,chg,pan,tmpid,nw,district,taluka,kendra,kcode) VALUES(?,?,?,?,?,?,'ok',1,1,?,0,1,'सांगली','जत',?,?)").bind(sh,nm,mob,u,salt0,await hashPin('123456',salt0),/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan)?pan:'',cl(d['केंद्राचे नाव'],60),kc?kc.code:'').run();
          x=await env.DB.prepare('SELECT * FROM teachers WHERE shalarth=?').bind(sh).first()}}}catch(e){}}
    if(!x)return J({e:'bad'},401);
    const now=Date.now();
    if(x.fails>=8&&now-(x.lf||0)<900000)return J({e:'locked'},429);
    if((await hashPin(pw,x.salt))!==x.pw){await env.DB.prepare('UPDATE teachers SET fails=CASE WHEN fails>=8 AND ?-lf>=900000 THEN 1 ELSE fails+1 END,lf=? WHERE id=?').bind(now,now,x.id).run();return J({e:'bad'},401);}
    // reuse a still-valid token so a second device does not log out the first
    const keep=x.token&&x.tt&&now-x.tt<TTTL,tok=keep?x.token:rnd(24);await env.DB.prepare('UPDATE teachers SET fails=0,token=?,tt=? WHERE id=?').bind(tok,keep?x.tt:now,x.id).run();
    let pend=0,psc='';if(x.status!=='ok'&&x.udise){try{const q=await env.DB.prepare('SELECT s.name n,(SELECT code FROM sch_center WHERE udise=s.udise) c FROM schools s WHERE s.udise=?').bind(x.udise).first();if(q){psc=q.n||'';pend=q.c?1:0}}catch(e){}}
    return J({ok:1,token:tok,status:x.status,name:x.name,udise:x.udise,chg:x.chg?1:0,tmp:x.tmpid?1:0,sh:x.shalarth,pend,psc});
  }
  if(/^\/api\/t\/omr(ls|save|del)$/.test(p)){const b=await body(r),t=await teacher(env,b,true);if(!t||!t.udise)return J({e:'auth'},401);return omApi(env,p.replace('/api/t/','/api/s/'),b,t.udise)}
  if(p==='/api/t/school'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);
    const u=cl(b.udise,11).replace(/\D/g,'');
    const sc=await env.DB.prepare('SELECT name FROM schools WHERE udise=?').bind(u).first();
    return J({ok:1,udise:u,school:sc?sc.name:''});
  }
  if(p==='/api/t/setschool'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);
    const u=cl(b.udise,11).replace(/\D/g,'');
    if(u.length!==11)return J({e:'nf'},404);
    if(!await env.DB.prepare('SELECT 1 x FROM schools WHERE udise=?').bind(u).first()){if(!b.nolist)return J({e:'nf'},404)}
    const mv=u!==t.udise;await tCols(env);
    if(mv&&t.udise&&t.status==='ok'){await env.DB.prepare('UPDATE teachers SET nxu=? WHERE id=?').bind(u,t.id).run();return J({ok:1,pending:0,req:1})}
    const ops=[mv?env.DB.prepare("UPDATE teachers SET nxu='',lfu=CASE WHEN COALESCE(udise,'')<>'' THEN udise ELSE lfu END,udise=?,conf=1,status='pending' WHERE id=?").bind(u,t.id):env.DB.prepare('UPDATE teachers SET udise=?,conf=1 WHERE id=?').bind(u,t.id)];
    if(mv)ops.push(env.DB.prepare('DELETE FROM tclasses WHERE tid=? AND udise<>?').bind(t.id,u));
    await env.DB.batch(ops);
    return J({ok:1,pending:mv?1:0});
  }
  if(p==='/api/t/avail'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);
    const u=(await env.DB.prepare('SELECT udise FROM teachers WHERE id=?').bind(t.id).first()).udise;
    const rs=(await env.DB.prepare("SELECT r.cls,r.div,COUNT(*) n FROM roster r WHERE r.udise=? AND NOT EXISTS(SELECT 1 FROM tclasses c WHERE c.tid=? AND c.udise=r.udise AND c.cls=r.cls AND c.div=r.div) GROUP BY r.cls,r.div ORDER BY r.cls,r.div").bind(u,t.id).all()).results;
    await tcEns(env);const mine=(await env.DB.prepare('SELECT cls,div,ct FROM tclasses WHERE tid=? AND udise=?').bind(t.id,u).all()).results||[];
    const cts=(await env.DB.prepare('SELECT c.cls,c.div,t.name n FROM tclasses c JOIN teachers t ON t.id=c.tid WHERE c.udise=? AND c.ct=1 AND c.tid<>?').bind(u,t.id).all()).results||[];
    return J({ok:1,udise:u,rows:rs,mine,cts});
  }
  if(p==='/api/t/delcls'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);
    const k=parseInt(b.cls)||0,dv=cl(b.div,2).toUpperCase();if(k<1||k>10||!/^[A-Z]{1,2}$/.test(dv))return J({e:'args'});
    await tcEns(env);const hr=await env.DB.prepare('SELECT hm FROM tclasses WHERE tid=? AND cls=? AND div=?').bind(t.id,k,dv).first();if(hr&&hr.hm)return J({e:'hm'},403);
    await env.DB.prepare('DELETE FROM tclasses WHERE tid=? AND cls=? AND div=?').bind(t.id,k,dv).run();return J({ok:1});
  }
  if(p==='/api/t/addcls'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);if(!t.conf)return J({e:'conf'},403);
    const u=(await env.DB.prepare('SELECT udise FROM teachers WHERE id=?').bind(t.id).first()).udise;
    const cs=(Array.isArray(b.rows)?b.rows:[]).slice(0,16);let n=0;const bl=[];
    for(const c of cs){const k=parseInt(c.cls)||0,dv=cl(c.div,2).toUpperCase();
      if(k<1||k>10)continue;
      if(!/^[A-Z]{1,2}$/.test(dv))continue;
      if(!b.fresh&&!await env.DB.prepare('SELECT 1 x FROM roster WHERE udise=? AND cls=? AND div=? LIMIT 1').bind(u,k,dv).first())continue;
      await env.DB.prepare('INSERT OR IGNORE INTO tclasses(tid,udise,cls,div) VALUES(?,?,?,?)').bind(t.id,u,k,dv).run();n++;
      if(c.ct){await tcEns(env);const nm=await ctBlock(env,t.id,u,k,dv);if(nm)bl.push(k+dv+' ('+nm+')');else await env.DB.prepare('UPDATE tclasses SET ct=1 WHERE tid=? AND udise=? AND cls=? AND div=?').bind(t.id,u,k,dv).run()}}
    return J({ok:1,n:n,bl});
  }
  if(p==='/api/t/info'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await slEnsure(env);
    const [i,e]=await Promise.all([env.DB.prepare('SELECT data FROM tch_info WHERE shalarth=?').bind(t.shalarth).first(),env.DB.prepare('SELECT data,status,remark,upd,sub FROM tch_edit WHERE shalarth=?').bind(t.shalarth).first()]);
    return J({ok:1,sc:await scn(env,t),base:i?i.data:'{}',ed:e||{data:'{}',status:'',remark:''},nw:t.nw?1:0});
  }
  if(p==='/api/t/infosave'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await slEnsure(env);
    const e=await env.DB.prepare('SELECT data,status FROM tch_edit WHERE shalarth=?').bind(t.shalarth).first();
    if(e&&e.status==='Forwarded')return J({e:'locked'},409);
    let d={};try{d=JSON.parse(e&&e.data||'{}')}catch(x){}
    const NE=new Set(t.nw?['Shalarth ID']:TNE);let n=0;
    if(b.d&&typeof b.d==='object')for(const k of Object.keys(b.d)){if(n++>150)break;const kk=cl(k,80);if(!kk||NE.has(kk))continue;const v=cl(b.d[k],600);if(v==='')delete d[kk];else d[kk]=v}
    const js=JSON.stringify(d);if(js.length>60000)return J({e:'big'},400);
    const sub=b.submit?1:0,st=sub?'Forwarded':'Draft';
    await env.DB.prepare("INSERT INTO tch_edit(shalarth,data,status,remark,upd,sub) VALUES(?,?,?,?,?,?) ON CONFLICT(shalarth) DO UPDATE SET data=excluded.data,status=excluded.status,remark=CASE WHEN excluded.status='Forwarded' THEN '' ELSE tch_edit.remark END,upd=excluded.upd,sub=CASE WHEN excluded.status='Forwarded' THEN excluded.sub ELSE tch_edit.sub END").bind(t.shalarth,js,st,'',istDay(),sub?istDay():'').run();
    if(sub)await env.DB.prepare("UPDATE tch_rec SET status='Forwarded' WHERE shalarth=? AND status IN ('Draft','Returned')").bind(t.shalarth).run();
    return J({ok:1,status:st});
  }
  if(p==='/api/t/lv'||p==='/api/t/lvsave'||p==='/api/t/lvdel'||p==='/api/t/lvsend'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await slEnsure(env);await lvEns(env);
    if(p==='/api/t/lvdel'){const q=await env.DB.prepare("DELETE FROM tch_leave WHERE id=? AND shalarth=? AND COALESCE(st,'D') IN ('D','R')").bind(parseInt(b.id)||0,t.shalarth).run();return q.meta.changes?J({ok:1}):J({e:'locked'},409)}
    if(p==='/api/t/lvsend'){
      const x=await env.DB.prepare('SELECT * FROM tch_leave WHERE id=? AND shalarth=?').bind(parseInt(b.id)||0,t.shalarth).first();if(!x||x.only)return J({e:'nf'},404);
      if(!['D','R'].includes(x.st||'D'))return J({e:'locked'},409);if(!t.udise)return J({e:'school'},400);
      if(await lvOver(env,t.shalarth,x.fd,x.td,x.days)||await env.DB.prepare("SELECT 1 x FROM tch_leave WHERE shalarth=? AND st='F' AND fd<=? AND td>=? AND id<>?").bind(t.shalarth,x.td,x.fd,x.id).first())return J({e:'dup'},409);
      await env.DB.prepare("UPDATE tch_leave SET st='F',udise=?,tname=?,hrm='',hup=? WHERE id=?").bind(t.udise,t.name,new Date().toISOString(),x.id).run();return J({ok:1})}
    if(p==='/api/t/lvsave'){
      const dt=v=>dOk(cl(v,10))?cl(v,10):'',fd=dt(b.fd),td=dt(b.td),typ=cl(b.typ,40),reason=cl(b.reason,300),days=Math.round((+b.days||0)*2)/2;
      if(!fd||!td||td<fd||!typ||!(days>0)||days>(Date.parse(td)-Date.parse(fd))/864e5+1)return J({e:'arg'},400);
      const x={},src=b.data&&typeof b.data==='object'?b.data:{};for(const k of ['sub','name','post','school','pay','join','perm','to','ad'])x[k]=cl(src[k],150);x.letter=src.letter?1:0;
      const only=b.only?1:0,now=new Date().toISOString();let id=parseInt(b.id)||0;
      if(id){const u=await env.DB.prepare("UPDATE tch_leave SET only=?,typ=?,fd=?,td=?,days=?,reason=?,data=?,upd=? WHERE id=? AND shalarth=? AND COALESCE(st,'D') IN ('D','R')").bind(only,typ,fd,td,days,reason,JSON.stringify(x),now,id,t.shalarth).run();if(!u.meta.changes)return J({e:'locked'},409)}
      else{if((await env.DB.prepare('SELECT COUNT(*) c FROM tch_leave WHERE shalarth=?').bind(t.shalarth).first()).c>=500)return J({e:'max'},400);
        id=(await env.DB.prepare('INSERT INTO tch_leave(shalarth,only,typ,fd,td,days,reason,data,upd) VALUES(?,?,?,?,?,?,?,?,?)').bind(t.shalarth,only,typ,fd,td,days,reason,JSON.stringify(x),now).run()).meta.last_row_id}
      return J({ok:1,id});
    }
    const [apps,school,recs,info,ed]=await Promise.all([
      env.DB.prepare('SELECT id,only,typ,fd,td,days,reason,data,st,hrm FROM tch_leave WHERE shalarth=? ORDER BY upd').bind(t.shalarth).all(),
      env.DB.prepare('SELECT typ,fd,td,days,rm FROM sch_lv WHERE shalarth=? ORDER BY fd').bind(t.shalarth).all(),
      env.DB.prepare("SELECT id,status,typ,fd,td,rm FROM tch_rec WHERE shalarth=? AND kind='L' ORDER BY fd").bind(t.shalarth).all(),
      env.DB.prepare('SELECT data FROM tch_info WHERE shalarth=?').bind(t.shalarth).first(),
      env.DB.prepare('SELECT data FROM tch_edit WHERE shalarth=?').bind(t.shalarth).first()]);
    let v={};for(const q of [info,ed])try{Object.assign(v,JSON.parse(q&&q.data||'{}'))}catch(e){}
    /* वर्ग सांभाळणाऱ्या शिक्षकासाठी त्याच शाळेतील इतर शिक्षक */
    const staff=t.udise?((await env.DB.prepare("SELECT tc.name n,i.data d FROM teachers tc LEFT JOIN tch_info i ON i.shalarth=tc.shalarth WHERE tc.udise=? AND tc.status='ok' AND tc.id<>? ORDER BY tc.name").bind(t.udise,t.id).all()).results||[]).map(x=>{let q={};try{q=JSON.parse(x.d||'{}')}catch(e){}return [q['मराठीत पूर्ण नाव']||x.n,q['शिक्षक प्रकार']||''].filter(Boolean).join(', ')}):[];
    return J({ok:1,staff,apps:apps.results,school:school.results,recs:recs.results,name:v['मराठीत पूर्ण नाव']||t.name,post:v['शिक्षक प्रकार']||'',join:v['प्रथम नियुक्ती दिनांक']||'',kendra:v['केंद्राचे नाव']||t.kendra||'',taluka:t.taluka||'',district:t.district||'',sc:await scn(env,t)});
  }
  if(p==='/api/t/recs'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await slEnsure(env);
    return J({ok:1,rows:(await env.DB.prepare('SELECT id,kind,fd,td,udise,typ,rm,status FROM tch_rec WHERE shalarth=? ORDER BY kind,fd').bind(t.shalarth).all()).results});
  }
  if(p==='/api/t/recsave'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await slEnsure(env);
    const k=b.kind==='S'?'S':'L',dt=v=>/^\d{4}-\d{2}-\d{2}$/.test(cl(v,10))?cl(v,10):'',fd=dt(b.fd),td=dt(b.td);
    if(!fd||!td||td<fd)return J({e:'date'},400);
    const ud=cl(b.udise,11).replace(/\D/g,''),ty=cl(b.typ,60),rm=cl(b.rm,200);
    if(!ty)return J({e:'typ'},400);
    const n=(await env.DB.prepare('SELECT COUNT(*) c FROM tch_rec WHERE shalarth=?').bind(t.shalarth).first()).c;if(n>=300)return J({e:'max'},400);
    await env.DB.prepare("INSERT INTO tch_rec(shalarth,kind,fd,td,udise,typ,rm,status,upd) VALUES(?,?,?,?,?,?,?,'Draft',?)").bind(t.shalarth,k,fd,td,ud,ty,rm,istDay()).run();
    return J({ok:1});
  }
  if(p==='/api/t/recdel'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await slEnsure(env);
    await env.DB.prepare("DELETE FROM tch_rec WHERE id=? AND shalarth=? AND status IN ('Draft','Returned')").bind(parseInt(b.id)||0,t.shalarth).run();
    return J({ok:1});
  }
  if(p==='/api/t/plopts'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await slEnsure(env);
    const have=(await env.DB.prepare('SELECT DISTINCT medium m,cls c FROM syl').all()).results,HS=new Set(have.map(x=>x.m+'|'+x.c));
    const ti=await env.DB.prepare('SELECT data FROM tch_info WHERE shalarth=?').bind(t.shalarth).first();let tm='';try{tm=JSON.parse(ti&&ti.data||'{}')['अध्यापनाचे माध्यम']||''}catch(e){}
    const fb=tm==='कन्नड'?'कन्नड':'मराठी',MP={kn:'कन्नड',mr:'मराठी'};
    const tc=(await env.DB.prepare('SELECT DISTINCT udise,cls,div FROM tclasses WHERE tid=?').bind(t.id).all()).results,out=[],seen=new Set();
    for(const x of tc){const q=await env.DB.prepare('SELECT med,COUNT(*) n FROM roster WHERE udise=? AND cls=? AND div=? GROUP BY med ORDER BY n DESC LIMIT 1').bind(x.udise,x.cls,x.div).first();const m=(q&&MP[q.med])||fb,k=m+'|'+x.cls;if(!seen.has(k)&&HS.has(k)){seen.add(k);out.push({m:m,c:String(x.cls)})}}
    if(!out.length)have.filter(x=>x.m===fb).forEach(x=>out.push({m:x.m,c:x.c}));
    out.sort((a,b)=>(parseInt(a.c)||0)-(parseInt(b.c)||0));
    return J({ok:1,rows:out,mine:tc.length>0});
  }
  if(p==='/api/t/plan'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await slEnsure(env);
    const m=cl(b.medium,40),c=cl(b.cls,6);if(!m||!c)return J({e:'bad'},400);
    const rs=(await env.DB.prepare('SELECT month mo,week w,subject s,topic t,tname tn FROM syl WHERE medium=? AND cls=? ORDER BY id').bind(m,c).all()).results;
    const sc=await env.DB.prepare('SELECT s.name FROM schools s WHERE s.udise=?').bind(t.udise).first();
    return J({ok:1,rows:rs,teacher:t.name,school:sc?sc.name:'',udise:t.udise});
  }
  if(p==='/api/t/tt'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await slEnsure(env);
    const cs=(await env.DB.prepare('SELECT DISTINCT cls c FROM tt').all()).results.map(x=>x.c).sort((a,b)=>(parseInt(a)||0)-(parseInt(b)||0));
    const mine=(await env.DB.prepare('SELECT DISTINCT cls c FROM tclasses WHERE tid=? ORDER BY cls').bind(t.id).all()).results.map(x=>String(x.c));
    const c=cl(b.cls,4);let rows=[];
    if(c)rows=(await env.DB.prepare('SELECT period p,d1,d2,d3,d4,d5,d6,t1,t2,t3,t4,t5,t6,rtype r FROM tt WHERE cls=? ORDER BY id').bind(c).all()).results;
    const sc=await env.DB.prepare('SELECT name FROM schools WHERE udise=?').bind(t.udise).first();
    return J({ok:1,classes:cs,mine:mine,rows:rows,teacher:t.name,school:sc?sc.name:'',udise:t.udise});
  }
  if(p==='/api/t/tachan'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await slEnsure(env);
    const c=cl(b.cls,4),dm=cl(b.date,10).match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!c||!dm)return J({e:'bad'},400);
    const dt=new Date(Date.UTC(+dm[1],+dm[2]-1,+dm[3])),wd=dt.getUTCDay();if(wd===0)return J({ok:1,rows:[],day:0,cls:c});
    const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'],mo=MONTHS[+dm[2]-1],wk=Math.min(4,Math.ceil(+dm[3]/7));
    const ti=await env.DB.prepare('SELECT data FROM tch_info WHERE shalarth=?').bind(t.shalarth).first();let tm='';try{tm=JSON.parse(ti&&ti.data||'{}')['अध्यापनाचे माध्यम']||''}catch(e){}
    const rq=await env.DB.prepare('SELECT med,COUNT(*) n FROM roster WHERE udise=? AND cls=? GROUP BY med ORDER BY n DESC LIMIT 1').bind(t.udise,c).first();
    const med=(rq&&({kn:'कन्नड',mr:'मराठी'})[rq.med])||(tm==='कन्नड'?'कन्नड':'मराठी'),kn=med==='कन्नड';
    const av=new Set((await env.DB.prepare('SELECT DISTINCT subject s FROM syl WHERE medium=? AND cls=?').bind(med,c).all()).results.map(x=>x.s));
    const A=kn?{'मराठी':['मराठी-सुगमभारती','ಕನ್ನಡ'],'गणित':['ಗಣಿತ'],'इंग्रजी':['इंग्रजी'],'आस जग १':['ಪರಿಸರ ಅಭ್ಯಾಸ - ೧'],'परिसर अभ्यास १':['ಪರಿಸರ ಅಭ್ಯಾಸ - ೧'],'आस जग २':['ಪರಿಸರ ಅಭ್ಯಾಸ - ೨'],'परिसर अभ्यास २':['ಪರಿಸರ ಅಭ್ಯಾಸ - ೨'],'इतिहास':['ಇತಿಹಾಸ','ಇತಿಹಾಸ - ನಾಗರಿಕಶಾಶ್ತ್ರ','ನಾಗರಿಕ ಶಾಸ್ತ್ರ'],'भूगोल':['ಭೂಗೋಲ'],'विज्ञान':['ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ'],'हिंदी':['हिंदी-सुगमभारती'],'कलाशिक्षण':['ಕಲಿಯೋಣ'],'शिकू (कलाशिक्षण)':['ಕಲಿಯೋಣ'],'कार्यशिक्षण':['ಮಾಡೋಣ'],'करू (कार्यशिक्षण)':['ಮಾಡೋಣ'],'शाशि':['ಆಡೋಣ'],'खेळू (शाशि)':['ಆಡೋಣ']}:{'मराठी':['मराठी'],'गणित':['गणित'],'इंग्रजी':['इंग्रजी'],'आस जग १':['आपल्या सभोवतालचे जग भाग १','परिसर अभ्यास भाग १'],'परिसर अभ्यास १':['परिसर अभ्यास भाग १','आपल्या सभोवतालचे जग भाग १'],'आस जग २':['आपल्या सभोवतालचे जग भाग २','परिसर अभ्यास भाग २'],'परिसर अभ्यास २':['परिसर अभ्यास भाग २','आपल्या सभोवतालचे जग भाग २'],'इतिहास':['इतिहास व नागरिकशास्त्र'],'भूगोल':['भूगोल'],'विज्ञान':['सामान्य विज्ञान'],'हिंदी':['हिंदी सुगमभारती','हिंदी सुलभभारती'],'कलाशिक्षण':['शिकू (कलाशिक्षण)'],'शिकू (कलाशिक्षण)':['शिकू (कलाशिक्षण)'],'कार्यशिक्षण':['करू (कार्यशिक्षण)'],'करू (कार्यशिक्षण)':['करू (कार्यशिक्षण)'],'शाशि':['खेळू (शाशि)'],'खेळू (शाशि)':['खेळू (शाशि)']};
    const sub=n=>{const k=String(n||'').replace(/\s+/g,' ').trim(),cs=A[k]||[];for(const x of cs)if(av.has(x))return x;return av.has(k)?k:''};
    const tmin=s=>{const m=String(s||'').match(/(\d{1,2})[:.](\d{2})/);if(!m)return 9999;let h=+m[1];if(h>=1&&h<=5)h+=12;return h*60+ +m[2]};
    const rows=(await env.DB.prepare("SELECT period p,d1,d2,d3,d4,d5,d6,t1,t2,t3,t4,t5,t6 FROM tt WHERE cls=? AND rtype LIKE '%तासिका%' ORDER BY id").bind(c).all()).results;
    const cnt=(day,s)=>rows.filter(r=>String(r['d'+day]||'').trim()===s).length;
    const out=[];const seenToday={};
    const today=rows.filter(r=>String(r['d'+wd]||'').trim()).sort((a,b)=>tmin(a['t'+wd])-tmin(b['t'+wd]));
    for(const r of today){
      const lab=String(r['d'+wd]).trim(),ss=sub(lab);let top=null,tc=null;
      if(ss){
        const ts=(await env.DB.prepare('SELECT DISTINCT topic t,tname n FROM syl WHERE medium=? AND cls=? AND subject=? AND month=? AND week=? ORDER BY id').bind(med,c,ss,mo,wk).all()).results;
        if(ts.length){let before=0,total=0;for(let d=1;d<=6;d++){const k=cnt(d,lab);total+=k;if(d<wd)before+=k}
          const i=(seenToday[lab]||0);seenToday[lab]=i+1;const occ=before+i;top=ts[Math.min(ts.length-1,Math.floor(occ*ts.length/Math.max(1,total)))];
          tc=await env.DB.prepare('SELECT points,exp,assess,material,locode,lodesc,activity,notes FROM tach WHERE medium=? AND cls=? AND subject=? AND lesson=? LIMIT 1').bind(med,c,ss,top.t).first();
        }
      }
      out.push({p:r.p,tm:r['t'+wd],s:lab,ss:ss,t:top?top.t:'',n:top?top.n:'',tc:tc||null});
    }
    const sc=await env.DB.prepare('SELECT name FROM schools WHERE udise=?').bind(t.udise).first();
    return J({ok:1,rows:out,day:wd,cls:c,medium:med,month:mo,week:wk,teacher:t.name,school:sc?sc.name:'',udise:t.udise});
  }
  if(p==='/api/t/f16'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await slEnsure(env);
    const cf={};for(const x of (await env.DB.prepare("SELECT k,v FROM cfg WHERE k IN('pay_url','pay_key')").all()).results)cf[x.k]=x.v;
    if(!cf.pay_url||!cf.pay_key)return J({ok:1,none:1,msg:'Form 16 सुविधा अजून सुरू केलेली नाही.'});
    const ti=await env.DB.prepare('SELECT data FROM tch_info WHERE shalarth=?').bind(t.shalarth).first();let pan='';try{pan=String(JSON.parse(ti&&ti.data||'{}')['PAN क्रमांक']||'').trim().toUpperCase()}catch(e){}
    if(!/^[A-Z]{5}\d{4}[A-Z]$/.test(pan))return J({ok:1,none:1,msg:'आधी "माझी माहिती" मध्ये PAN क्रमांक भरा.'});
    const y=cl(b.year,20).replace(/[^A-Za-z0-9 -]/g,'');if(!y)return J({e:'args'},400);
    let j;try{const rs=await fetch(cf.pay_url+'?key='+encodeURIComponent(cf.pay_key)+'&sh='+encodeURIComponent(t.shalarth)+'&pan='+pan+'&f16='+encodeURIComponent(y),{redirect:'follow'});j=await rs.json()}catch(e){return J({ok:1,none:1,msg:'Form 16 सध्या मिळाला नाही. नंतर प्रयत्न करा.'})}
    if(!j||!j.ok||!Array.isArray(j.parts)||!j.parts.length)return J({ok:1,none:1,msg:(j&&j.msg)||'या वर्षाचा Form 16 उपलब्ध नाही.'});
    return J({ok:1,parts:j.parts.slice(0,2).map(x=>({part:cl(x.part,2),name:cl(x.name,100),data:String(x.data||'')}))});
  }
  if(p==='/api/t/pay'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await slEnsure(env);await pdEns(env);
    const cf={};for(const x of (await env.DB.prepare("SELECT k,v FROM cfg WHERE k IN('pay_url','pay_key')").all()).results)cf[x.k]=x.v;
    const hasG=!!(cf.pay_url&&cf.pay_key);
    const ti=await env.DB.prepare('SELECT data FROM tch_info WHERE shalarth=?').bind(t.shalarth).first();let pan='';try{pan=String(JSON.parse(ti&&ti.data||'{}')['PAN क्रमांक']||'').trim().toUpperCase()}catch(e){}
    if(!/^[A-Z]{5}\d{4}[A-Z]$/.test(pan))pan='';
    const m=cl(b.month,12).replace(/[^A-Za-z0-9_]/g,'');
    const hid=[await pdHid(env,'S'+String(t.shalarth||'').trim().toUpperCase()),...(pan?[await pdHid(env,'P'+pan)]:[])],dm=await pdMons(env,hid);
    const sc=await env.DB.prepare('SELECT name FROM schools WHERE udise=?').bind(t.udise).first();
    if(!hasG&&!dm.length)return J({ok:1,none:1,msg:pan?'वेतन पावती उपलब्ध नाही. (वेतन माहिती अजून भरलेली नाही.)':'वेतन पावतीसाठी तुमची माहितीत "PAN क्रमांक" भरा.'});
    const dHas=m&&dm.some(x=>x.mon===m);let gj=null;
    if(hasG&&!dHas){try{const rs=await fetch(cf.pay_url+'?key='+encodeURIComponent(cf.pay_key)+'&sh='+encodeURIComponent(t.shalarth)+'&pan='+pan+(m?'&month='+m:''),{redirect:'follow'});gj=await rs.json()}catch(e){gj=null}if(gj&&!gj.ok)gj=null}
    const gm=gj&&gj.months||[],all=[...new Set([...dm.map(x=>x.mon),...gm])].sort((x,y)=>monOrd(y)-monOrd(x));
    if(!all.length)return J({ok:1,none:1,msg:(gj===null&&hasG&&!dm.length)?'वेतन माहिती सध्या मिळाली नाही. नंतर प्रयत्न करा.':'या PAN साठी वेतन पावती उपलब्ध नाही.'});
    let mon=m||(gj&&gj.month)||'';if(!m&&dm.length&&monOrd(dm[0].mon)>=monOrd(mon))mon=dm[0].mon;if(!m&&dm.length>1){const cn={};for(const x of (await env.DB.prepare('SELECT mon,COUNT(DISTINCT hid) n FROM payd GROUP BY mon').all()).results)cn[x.mon]=x.n;let bs=null;for(const x of dm)if(!bs||(cn[x.mon]||0)>(cn[bs]||0)||((cn[x.mon]||0)===(cn[bs]||0)&&monOrd(x.mon)>monOrd(bs)))bs=x.mon;if(bs)mon=bs}if(!mon)mon=all[0];
    if(dm.some(x=>x.mon===mon)){const s2=await pdSlip(env,hid,mon,t.name);if(s2)return J({ok:1,months:all,month:mon,p:s2.p,nm:t.name,ds:s2.ds,nw:s2.nw,lb:s2.lb||null,sc:sc?sc.name:'',sh:t.shalarth,pn:pan});return J({ok:1,months:all,month:mon,p:null,nm:t.name,ds:'',nw:0,sc:sc?sc.name:'',sh:t.shalarth,pn:pan})}
    if(gj&&mon===(gj.month||''))return J({ok:1,months:all,month:mon,p:gj.p||null,nm:gj.nm||t.name,ds:gj.ds||'',nw:gj.nw?1:0,sc:sc?sc.name:'',sh:t.shalarth,pn:pan});
    return J({ok:1,months:all,month:mon,p:null,nm:t.name,ds:'',nw:0,sc:sc?sc.name:'',sh:t.shalarth,pn:pan});
  }
  if(p==='/api/t/panchang'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await slEnsure(env);
    const d=new Date(Date.now()+19800000).toISOString().slice(0,10),q=await env.DB.prepare('SELECT data FROM panch WHERE d=?').bind(d).first();let o=null;try{o=q&&JSON.parse(q.data)}catch(e){}return J({ok:1,d,p:o});
  }
  if(p==='/api/t/news'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await slEnsure(env);
    const now=Date.now(),cc=await env.DB.prepare("SELECT v FROM cfg WHERE k='news_cache'").first();if(cc){try{const o=JSON.parse(cc.v);if(now-o.t<1800000)return J({ok:1,g:o.g})}catch(e){}}
    const fq=await env.DB.prepare("SELECT v FROM cfg WHERE k='news_feeds'").first(),g=[];
    const dec=s=>s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#0?39;|&apos;/g,"'").trim();
    for(const l of String(fq&&fq.v||'').split('\n').filter(Boolean)){const [n,u]=l.split('|').map(x=>x.trim());try{const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),6000),rs=await fetch(u,{signal:ctl.signal,headers:{'user-agent':'Mozilla/5.0 AbhyasManch'}});clearTimeout(to);const x=await rs.text(),it=[];for(const m of x.matchAll(/<item[\s>][\s\S]*?<\/item>/g)){const ti=(m[0].match(/<title[^>]*>([\s\S]*?)<\/title>/)||[])[1],li=(m[0].match(/<link[^>]*>([\s\S]*?)<\/link>/)||[])[1];const T=dec(ti||''),L=dec(li||'');if(T&&/^https?:\/\//.test(L))it.push({t:T.slice(0,200),u:L});if(it.length>=8)break}if(it.length)g.push({n,items:it})}catch(e){}}
    await env.DB.prepare("INSERT OR REPLACE INTO cfg(k,v) VALUES('news_cache',?)").bind(JSON.stringify({t:now,g})).run();return J({ok:1,g});
  }
  if(p==='/api/t/feedback'||p==='/api/t/wa'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await slEnsure(env);
    if(p==='/api/t/wa'){const q=await env.DB.prepare("SELECT v FROM cfg WHERE k='wa_link'").first();return J({ok:1,u:(q&&q.v)||'https://chat.whatsapp.com/G0r9BnDy4Dr2SRWf5K6EnD?s=sh&p=a&iam=2'})}
    const m=cl(b.msg,1000).trim();if(!m)return J({e:'empty'},400);
    await env.DB.prepare('INSERT INTO fb(shalarth,name,school,rating,typ,msg,ts) VALUES(?,?,?,?,?,?,?)').bind(cl(t.shalarth,20),cl(t.name,80),cl(t.udise,20),cl(b.rating,40),cl(b.typ,60),m,new Date(Date.now()+19800000).toISOString().slice(0,16).replace('T',' ')).run();return J({ok:1});
  }
  if(p==='/api/t/lpmeta'||p==='/api/t/lplan'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await slEnsure(env);
    const med=cl(b.medium,20),cls=cl(b.cls,4),sub=cl(b.subject,80),les=cl(b.lesson,200);
    if(p==='/api/t/lpmeta'){
      const L=async(sql,...a)=>((await env.DB.prepare(sql).bind(...a).all()).results||[]).map(x=>x.v);
      if(!med)return J({ok:1,l:await L('SELECT DISTINCT medium v FROM tach ORDER BY v')});
      if(!cls)return J({ok:1,l:await L('SELECT DISTINCT cls v FROM tach WHERE medium=? ORDER BY CAST(cls AS INTEGER)',med)});
      if(!sub)return J({ok:1,l:await L('SELECT DISTINCT subject v FROM tach WHERE medium=? AND cls=? ORDER BY subject',med,cls)});
      return J({ok:1,l:await L('SELECT lesson v FROM tach WHERE medium=? AND cls=? AND subject=? GROUP BY lesson ORDER BY MIN(rowid)',med,cls,sub)});
    }
    if(!med||!cls||!sub||!les)return J({e:'bad'},400);
    const pdf=await lessonPdf(env,cl(b.path,300));if(!pdf)return J({e:'nopdf'},404);
    const x=(await env.DB.prepare('SELECT points,exp,assess,material,locode,lodesc,activity,notes FROM tach WHERE medium=? AND cls=? AND subject=? AND lesson=? LIMIT 1').bind(med,cls,sub,les).first())||{};
    const lang=cl(b.lang,30)||'मराठी',mins=Math.max(20,Math.min(90,parseInt(b.mins)||35));
    let ctx=['माध्यम: '+med,'इयत्ता: '+cls,'विषय: '+sub,'पाठ: '+les,'अध्ययन निष्पत्ती कोड: '+(x.locode||''),'अध्ययन निष्पत्ती: '+(x.lodesc||''),'मुख्य मुद्दे: '+(x.points||''),'स्पष्टीकरण: '+(x.exp||''),'साहित्य: '+(x.material||''),'उपक्रम: '+(x.activity||''),'मूल्यमापन: '+(x.assess||''),'टीप: '+(x.notes||'')].join('\n');
    const nt=cl(b.notes,500).trim();
    const si='तू महाराष्ट्रातील प्राथमिक शाळेच्या अनुभवी शिक्षकांसाठी पाठयोजना तयार करणारा AI Teacher आहेस.\n'+
    'जोडलेल्या पाठाच्या PDF वर आधारित '+mins+' मिनिटांच्या तासिकेसाठी पाठयोजना तयार कर.\n'+
    'महत्त्वाच्या सूचना:\n1. जोडलेल्या पाठ्यपुस्तकाच्या PDF मधील याच पाठाच्या आशयाला प्राथमिक आधार दे; त्यात नसलेली तथ्यात्मक माहिती स्वतःहून जोडू नकोस.\n2. पाठयोजना दिलेल्या अध्ययन निष्पत्तीशी जोड.\n3. '+mins+' मिनिटांत वास्तववादी वेळेचे नियोजन कर (प्रत्येक टप्प्यापुढे मिनिटे लिही).\n4. विद्यार्थीकेंद्रित, प्रत्यक्ष वर्गात वापरता येईल अशी, साधी योजना दे.\n5. उत्तर फक्त '+lang+' भाषेत दे.\n6. #, *, ** अशी मार्कडाउन चिन्हे वापरू नकोस; प्रत्येक घटकाचे शीर्षक क्रमांकासह स्वतंत्र ओळीत लिही.\n'+
    'पाठयोजनेचे घटक: 1. पाठाचे शीर्षक 2. अध्ययन निष्पत्ती / उद्दिष्टे 3. पूर्वज्ञान 4. आवश्यक शैक्षणिक साहित्य 5. प्रस्तावना / पूर्वतयारी 6. शिक्षकाची कृती 7. विद्यार्थ्यांची कृती 8. मुख्य संकल्पना 9. उदाहरणे / कृती 10. सराव 11. मूल्यमापन प्रश्न 12. उपचारात्मक कृती 13. प्रगत विद्यार्थ्यांसाठी कृती 14. गृहपाठ 15. शिक्षकासाठी आवश्यक नोंद.';
    if(nt)ctx+='\nशिक्षकाच्या विशेष सूचना: '+nt;
    const g=await gemAsk(env,si,[{role:'user',parts:[{inlineData:{mimeType:'application/pdf',data:pdf}},{text:ctx}]}]);
    if(g.t)return J({ok:1,t:g.t});return J({e:g.e||'fail'},g.e==='nokey'?503:502);
  }
  if(p==='/api/t/lptest'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await slEnsure(env);
    const med=cl(b.medium,20),cls=cl(b.cls,4),sub=cl(b.subject,80),les=cl(b.lesson,200);
    if(!med||!cls||!sub||!les)return J({e:'bad'},400);
    const pdf=await lessonPdf(env,cl(b.path,300));if(!pdf)return J({e:'nopdf'},404);
    const x=(await env.DB.prepare('SELECT points,exp,assess,material,locode,lodesc,activity,notes FROM tach WHERE medium=? AND cls=? AND subject=? AND lesson=? LIMIT 1').bind(med,cls,sub,les).first())||{};
    const lang=cl(b.lang,30)||'मराठी',n=Math.max(3,Math.min(20,parseInt(b.n)||10)),mk=Math.max(1,Math.min(10,parseInt(b.marks)||1)),qt=cl(b.qtype,40)||'मिश्र प्रश्न',df=cl(b.diff,20)||'मध्यम',tot=n*mk;
    const ctx=['माध्यम: '+med,'इयत्ता: '+cls,'विषय: '+sub,'पाठ: '+les,'अध्ययन निष्पत्ती: '+(x.locode||'')+' '+(x.lodesc||''),'मुख्य मुद्दे: '+(x.points||''),'स्पष्टीकरण: '+(x.exp||''),'उपक्रम: '+(x.activity||''),'मूल्यमापन: '+(x.assess||'')].join('\n');
    const si='तू महाराष्ट्रातील प्राथमिक शाळेच्या शिक्षकांसाठी प्रश्नपत्रिका बनवणारा सहाय्यक आहेस. फक्त जोडलेल्या पाठ्यपुस्तकाच्या PDF मधील याच पाठाच्या आशयावर आधारित प्रश्न तयार कर. संपूर्ण प्रश्नपत्रिका फक्त '+lang+' भाषेत दे. नेमके '+n+' प्रश्न दे. प्रत्येक प्रश्नाला '+mk+' गुण (एकूण '+tot+'). प्रश्नप्रकार: '+qt+'. अवघडपणा: '+df+'. बहुपर्यायी प्रश्नाला नेमके 4 पर्याय दे, इतर प्रश्नांना options रिकामे ठेव. इयत्तेला साजेशी साधी भाषा वापर. उत्तर फक्त STRICT JSON मध्ये दे, कोणतेही अतिरिक्त शब्द किंवा ``` नको: {"questions":[{"question":"...","options":[],"answer":"...","explanation":""}]}';
    const g=await gemAsk(env,si,[{role:'user',parts:[{inlineData:{mimeType:'application/pdf',data:pdf}},{text:ctx}]}]);
    if(!g.t)return J({e:g.e||'fail'},g.e==='nokey'?503:502);
    let q=null;try{const s=g.t.replace(/^```(?:json)?/i,'').replace(/```$/,'').trim(),i=s.indexOf('{'),k=s.lastIndexOf('}');q=JSON.parse(s.slice(i,k+1)).questions}catch(e){}
    if(!Array.isArray(q)||!q.length)return J({e:'parse'},502);
    return J({ok:1,sc:await scn(env,t),title:les,total:tot,marks:mk,q:q.slice(0,n).map(z=>({q:cl(z.question,600),o:(Array.isArray(z.options)?z.options:[]).slice(0,4).map(o=>cl(o,200)),a:cl(z.answer,400),e:cl(z.explanation,500)}))});
  }
  if(p==='/api/t/lpmed'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);
    const mm=await tMed(env,t);return J({ok:1,d:mm.d,m:mm.m});
  }
  if(p==='/api/t/lptype'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await slEnsure(env);
    const cls=cl(b.cls,4),sub=cl(b.subject,80),ty=cl(b.type,20),tmm=await tMed(env,t),mc=(tmm.m[cls]||tmm.d)==='kn'?'kn':'mr',med=mc==='kn'?'कन्नड':'मराठी';
    if(!cls||!sub||!/^(संकलित|आकारिक) [12]$/.test(ty))return J({e:'bad'},400);
    const nz=s=>String(s||'').replace(/[\s\-–.()]/g,'').toLowerCase();
    const pr=((await env.DB.prepare('SELECT DISTINCT subject s,topic t,tname n FROM syl WHERE medium=? AND cls=? AND (sank=? OR akar=?)').bind(med,cls,ty,ty).all()).results||[]);
    if(!pr.length)return J({e:'noplan'},404);
    let bj={};try{const br=await env.ASSETS.fetch(new Request(new URL('/content/'+cls+'-'+mc+'/books.json',r.url)));if(br.ok)bj=await br.json()}catch(e){}
    const bs=(bj.s||[]).find(s=>s.n===sub);if(!bs||!Array.isArray(bs.l))return J({e:'nosub'},404);
    const ps=pr.filter(x=>nz(x.s)===nz(sub)||nz(x.s).includes(nz(sub))||nz(sub).includes(nz(x.s)));
    if(!ps.length)return J({e:'nomatch',subs:[...new Set(pr.map(x=>x.s))]},404);
    const used=new Set(),parts=[],names=[],miss=[];let size=0;
    for(const x of ps){
      const l=bs.l.find(z=>!used.has(z[2])&&((x.t&&String(+x.t)===String(+z[0]))||(x.n&&(nz(z[1]).includes(nz(x.n))||nz(x.n).includes(nz(z[1]))))));
      if(!l){miss.push(x.n||x.t);continue}
      used.add(l[2]);const pdf=await lessonPdf(env,l[2]);if(!pdf){miss.push(l[1]);continue}
      if(size+pdf.length>19e6){miss.push(l[1]+' (आकार)');continue}
      size+=pdf.length;parts.push({inlineData:{mimeType:'application/pdf',data:pdf}});names.push(l[1]);
    }
    if(!parts.length)return J({e:'nopdf',miss},404);
    const lang=mc==='kn'?'Kannada (ಕನ್ನಡ)':'मराठी',total=Math.max(10,Math.min(100,parseInt(b.total)||(ty[0]==='स'?40:20))),oral=Math.max(0,Math.min(total-5,parseInt(b.oral)||0)),wr=total-oral,on=Math.max(2,Math.min(5,parseInt(b.on)||4));
    const ob=Math.round(wr*0.3),vs=Math.round(wr*0.2),sh=Math.round(wr*0.3),lg=wr-ob-vs-sh;
    const cn=parseInt(cls)||0,vis=cn<=2?'इयत्ता 1-2 असल्यामुळे आवश्यक तिथे साधे emoji वापरू शकतो.':'चित्र/emoji वापरू नकोस.';
    const si='तू महाराष्ट्रातील प्राथमिक शाळेच्या शिक्षकांसाठी प्रश्नपत्रिका बनवणारा सहाय्यक आहेस. एकाच '+ty+' चाचणीसाठी जोडलेल्या सर्व पाठांच्या PDF चा एकत्रित अभ्यास करून एकच संपूर्ण प्रश्नपत्रिका तयार कर.\nमाध्यम: '+med+', इयत्ता: '+cls+', विषय: '+sub+', चाचणी: '+ty+', भाषा: '+lang+'\nसमाविष्ट पाठ: '+names.join(', ')+'\n'+
    'एकूण गुण: '+total+' (लेखी '+wr+', तोंडी '+oral+').\nलेखी गुणांची विभागणी: वस्तुनिष्ठ '+ob+', अतिलघुत्तरी '+vs+', लघुत्तरी '+sh+', दीर्घोत्तरी/कृती '+lg+'.\n'+
    'सूचना: 1. सर्व पाठांच्या आशयाचा वापर कर, फक्त एका पाठावर आधारित प्रश्न नकोत. 2. PDF बाहेरील आशय वापरू नकोस. 3. प्रत्येक वर्गवारीच्या गुणांची बेरीज वरील आकड्याशी अचूक जुळली पाहिजे; लेखी गुणांची एकूण बेरीज '+wr+' असावी. 4. '+(oral>0?'तोंडी गुण '+oral+' आहेत. त्यांसाठी "oral" नावाच्या वेगळ्या यादीत नेमके '+on+' प्रश्न दे: फक्त प्रश्नाचा मजकूर, शिक्षकाने विद्यार्थ्यांना तोंडी विचारता येईल असा लहान प्रश्न (पर्याय, उत्तर, गुण नकोत). हे प्रश्न "questions" यादीत घालू नकोस आणि लेखी गुणांत मोजू नकोस.':'तोंडी प्रश्न देऊ नकोस; "oral" यादी रिकामी ठेव.')+' 5. बहुपर्यायी प्रश्नाला नेमके 4 पर्याय दे. 6. सर्व प्रश्नपत्रिका फक्त '+lang+' भाषेत. 7. '+vis+' 8. उत्तर फक्त STRICT JSON, ``` नको: {"questions":[{"category":"वस्तुनिष्ठ","question":"...","options":[],"answer":"...","marks":1,"explanation":""}],"oral":["..."]}';
    const g=await gemAsk(env,si,[{role:'user',parts:parts.concat([{text:'वरील पाठांवर आधारित '+ty+' प्रश्नपत्रिका तयार कर.'}])}]);
    if(!g.t)return J({e:g.e||'fail'},g.e==='nokey'?503:502);
    let q=null,oq=[];try{const s=g.t.replace(/^```(?:json)?/i,'').replace(/```$/,'').trim(),i=s.indexOf('{'),k=s.lastIndexOf('}'),pj=JSON.parse(s.slice(i,k+1));q=pj.questions;oq=oral>0&&Array.isArray(pj.oral)?pj.oral.map(x=>cl(typeof x==='string'?x:(x&&x.question)||'',400)).filter(Boolean).slice(0,on):[]}catch(e){}
    if(!Array.isArray(q)||!q.length)return J({e:'parse'},502);
    return J({ok:1,sc:await scn(env,t),total,oral,written:wr,oq,names,miss,q:q.slice(0,60).map(z=>({c:cl(z.category,30),q:cl(z.question,700),o:(Array.isArray(z.options)?z.options:[]).slice(0,4).map(o=>cl(o,200)),a:cl(z.answer,500),m:Math.max(0,Math.min(20,Number(z.marks)||0)),e:cl(z.explanation,500)}))});
  }
  if(p==='/api/t/ai'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);
    await slEnsure(env);const gq=await env.DB.prepare("SELECT v FROM cfg WHERE k='gemini_key'").first(),GK=env.GEMINI_API_KEY||(gq&&gq.v)||'';
    if(!GK)return J({e:'nokey'},503);
    const lang=cl(b.lang,30)||'मराठी',ms=(Array.isArray(b.m)?b.m:[]).slice(-12).map(x=>({role:x&&x.r==='a'?'model':'user',parts:[{text:cl(x&&x.t,3000)}]})).filter(x=>x.parts[0].text);
    if(!ms.length||ms[ms.length-1].role!=='user')return J({e:'empty'},400);
    const si='तू महाराष्ट्रातील शाळेतील शिक्षकांसाठी AI Teacher Assistant आहेस. पाठयोजना, प्रश्नपत्रिका, worksheet, अध्ययन निष्पत्ती, उपक्रम, मूल्यमापन, सराव प्रश्न आणि पालक संदेश तयार करण्यात मदत कर. प्रश्न कोणत्याही भाषेत असला तरी संपूर्ण उत्तर फक्त '+lang+' भाषेत (त्या भाषेची योग्य लिपी वापरून) दे. स्पष्ट, अचूक आणि शिक्षकाला प्रत्यक्ष कामात वापरता येईल असे उत्तर दे. #, ** अशी मार्कडाउन चिन्हे वापरू नकोस.';
    let last='';
    for(const mo of ['gemini-3.5-flash-lite','gemini-3.5-flash','gemini-3.1-flash-lite']){
      for(let a=0;a<2;a++){
        try{
          const x=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+mo+':generateContent',{method:'POST',headers:{'content-type':'application/json','x-goog-api-key':GK},body:JSON.stringify({systemInstruction:{parts:[{text:si}]},contents:ms})});
          if(x.ok){const j=await x.json(),tx=((((j.candidates||[])[0]||{}).content||{}).parts||[]).map(q=>q.text||'').join('').trim();if(tx)return J({ok:1,t:tx})}
          else{last=x.status+'';if(![429,500,502,503].includes(x.status))break}
        }catch(e){last='net'}
      }
    }
    return J({e:'fail',c:last},502);
  }
  if(p==='/api/vid'){
    const b=await body(r),q=cl(b.q,140).trim();if(q.length<3)return J({e:'bad'},400);
    await slEnsure(env);const ck='vid8:'+(await sha(q.toLowerCase())).slice(0,24),NOW=Date.now();
    const old=await env.DB.prepare('SELECT v FROM cfg WHERE k=?').bind(ck).first();let o=null;try{o=old&&JSON.parse(old.v)}catch(e){}
    if(o&&o.t&&NOW-o.t<30*864e5&&o.i&&o.i.length)return J({ok:1,items:o.i});
    const kq=await env.DB.prepare("SELECT v FROM cfg WHERE k='yt_key'").first(),KY=env.YOUTUBE_API_KEY||(kq&&kq.v)||'';
    if(!KY)return J({ok:1,nokey:1,items:[]});
    let items=[],bad=0;const PF=/diksha|दीक्षा|ದೀಕ್ಷಾ|ncert|scert|balbharati|बालभारती|ebalbharati|ekstep|nishtha|nios|swayam|vidya\s*vahini|samagra|e-?pathshala|digital\s*saksh|डिजिटल\s*साक्षर|pratham|प्रथम\s*बुक|storyweaver/i;
    const sr=async(qq,ex)=>{try{const u='https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoDuration=medium&videoCategoryId=27&maxResults=10&safeSearch=strict&videoEmbeddable=true&videoSyndicated=true&regionCode=IN&relevanceLanguage='+(b.kn?'kn':'mr')+(ex||'')+'&q='+encodeURIComponent(qq)+'&key='+encodeURIComponent(KY),rs=await fetch(u),j=await rs.json();if(j.error)bad=1;return (j.items||[]).filter(x=>x.id&&x.id.videoId).map(x=>({id:x.id.videoId,t:cl(x.snippet&&x.snippet.title,120),ch:cl(x.snippet&&x.snippet.channelTitle,60)}))}catch(e){bad=1;return []}};
    let svc='';if(b.kn){try{const o=await env.DB.prepare("SELECT v FROM cfg WHERE k='sv_ch'").first();svc=(o&&o.v)||'';if(!svc){const pj=await (await fetch('https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=1&playlistId=PLomwVsWvoAB70wWmvcrdSQCglAxy-I6Qz&key='+encodeURIComponent(KY))).json();svc=(pj.items&&pj.items[0]&&pj.items[0].snippet&&pj.items[0].snippet.videoOwnerChannelId)||'';if(svc)await env.DB.prepare("INSERT INTO cfg(k,v) VALUES('sv_ch',?) ON CONFLICT(k) DO UPDATE SET v=excluded.v").bind(svc).run()}}catch(e){}}
    const [r0,r1,r2,r3]=await Promise.all([svc?sr(q,'&channelId='+svc):Promise.resolve([]),sr(q+' DIKSHA NCERT Pratham Digital Saksharta'),sr(q),sr(q+' Digital Sakshar')]),seen={},QT=Array.from(new Set((q.replace(/^Class \d+/,'').toLowerCase().match(/[\p{L}\p{M}\p{N}]{4,}/gu)||[]))),N=((q.match(/^Class (\d+)/)||[])[1])||'';
    const gr=t=>{const s=[];let m,re=/(?:class|grade|std|standard|इयत्ता|ತರಗತಿ)\s*[-:]?\s*(\d{1,2})|(\d{1,2})\s*(?:th|st|nd|rd|वी|वीं|ನೇ)?\s*(?:class|grade|std|standard|ತರಗತಿ)/ig;while((m=re.exec(t)))s.push(m[1]||m[2]);return s};
    for(const x of r0.map(y=>(y.sv=1,y)).concat(r3,r1,r2)){if(seen[x.id]||/#shorts|\bshorts?\b|dance|reels?/i.test(x.t))continue;seen[x.id]=1;x.p=(x.sv||PF.test(x.ch)||/samaved|ಸಾಮವೇದ/i.test(x.ch))?1:0;const g=gr(x.t),tl=x.t.toLowerCase(),ov=QT.filter(k=>tl.indexOf(k)>=0).length,rel=ov>0;x.s=ov*3+(rel?((/digital\s*saksh|डिजिटल\s*साक्षर|ಡಿಜಿಟಲ್\s*ಸಾಕ್ಷರ/i.test(x.ch)?6:0)+(x.p?2:0)):-2)+(N&&g.length?(g.indexOf(N)>=0?2:-4):0);if(!rel)x.p=0;items.push(x)}
    items=items.filter(x=>x.s>-4).map((x,i)=>(x.i=i,x)).sort((a,b)=>b.s-a.s||a.i-b.i).slice(0,6).map(x=>({id:x.id,t:x.t,ch:x.ch,p:x.p}));
    if(bad&&!items.length)return J({ok:1,err:1,items:[]});
    if(items.length)await env.DB.prepare('INSERT INTO cfg(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v').bind(ck,JSON.stringify({t:NOW,i:items})).run();
    return J({ok:1,items});
  }
  if(p==='/api/t/calget'){const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);const d=String(t.udise||'').slice(0,4);return J({ok:1,d,dn:DSTN[d]||'',cal:await calGet(env,d)})}
  if(p==='/api/t/hols'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await pmEnsure(env);
    return J({ok:1,rows:await holEff(env,String(t.udise||'').slice(0,4)),today:new Date(Date.now()+19800000).toISOString().slice(0,10)});
  }
  if(p==='/api/t/imgget'||p==='/api/t/imgsave'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await slEnsure(env);
    if(p==='/api/t/imgget'){const q=await env.DB.prepare('SELECT photo,sign,hami FROM tch_img WHERE shalarth=?').bind(t.shalarth).first();return J({ok:1,photo:(q&&q.photo)||'',sign:(q&&q.sign)||'',hami:(q&&q.hami)||''})}
    const k=cl(b.kind,6),col={photo:'photo',sign:'sign',hami:'hami'}[k];if(!col)return J({e:'bad'},400);
    let v=String(b.data||'');
    if(k==='hami')v=v==='1'?new Date(Date.now()+19800000).toISOString().slice(0,10):'';
    else if(v&&(v.length>160000||!/^data:image\/(jpeg|png);base64,[A-Za-z0-9+\/=]+$/.test(v)))return J({e:'bad'},400);
    await env.DB.prepare('INSERT INTO tch_img(shalarth,'+col+') VALUES(?,?) ON CONFLICT(shalarth) DO UPDATE SET '+col+'=excluded.'+col).bind(t.shalarth,v).run();return J({ok:1});
  }
  if(p==='/api/t/reqs'||p==='/api/t/reqsub'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await slEnsure(env);
    if(p==='/api/t/reqs')return J({ok:1,rows:await rqList(env,'t','t',t.shalarth)});
    return rqSub(env,'t','t',t.shalarth,t.name,await scn(env,t),b);
  }
  if(p==='/api/t/contacts'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await slEnsure(env);
    const q=await env.DB.prepare('SELECT desig,name,area,mobile FROM dir ORDER BY id').all();return J({ok:1,rows:q.results||[]});
  }
  if(p==='/api/t/taxsave'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await slEnsure(env);
    const o={},x=b.inp||{};for(const k of ['hra','c80','c1b','d80','hl','oth']){const n=Math.round(Number(x[k]));o[k]=isFinite(n)&&n>0?Math.min(n,100000000):0}
    await env.DB.prepare('INSERT OR REPLACE INTO tax_in(shalarth,data,upd) VALUES(?,?,?)').bind(t.shalarth,JSON.stringify(o),new Date().toISOString()).run();return J({ok:1});
  }
  if(p==='/api/t/tax'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await slEnsure(env);
    const cf={};for(const x of (await env.DB.prepare("SELECT k,v FROM cfg WHERE k IN('pay_url','pay_key')").all()).results)cf[x.k]=x.v;
    if(!cf.pay_url||!cf.pay_key)return J({ok:1,none:1,msg:'आयकर विवरण सुविधा अजून सुरू केलेली नाही.'});
    const ti=await env.DB.prepare('SELECT data FROM tch_info WHERE shalarth=?').bind(t.shalarth).first();let pan='';try{pan=String(JSON.parse(ti&&ti.data||'{}')['PAN क्रमांक']||'').trim().toUpperCase()}catch(e){}
    if(!/^[A-Z]{5}\d{4}[A-Z]$/.test(pan))pan='';
    let j;try{const rs=await fetch(cf.pay_url+'?key='+encodeURIComponent(cf.pay_key)+'&sh='+encodeURIComponent(t.shalarth)+'&pan='+pan+'&annual=1',{redirect:'follow'});j=await rs.json()}catch(e){return J({ok:1,none:1,msg:'वेतन माहिती सध्या मिळाली नाही. नंतर प्रयत्न करा.'})}
    if(!j||!j.ok||!Array.isArray(j.ms))return J({ok:1,none:1,msg:(j&&j.msg)||'वेतन माहिती मिळाली नाही. (वेतन स्क्रिप्ट अद्ययावत करा.)'});
    const nm=s=>String(s==null?'':s).trim().replace(/\s+/g,' ').toLowerCase(),nu=v=>{const n=Number(String(v==null?'':v).replace(/[₹,\s]/g,''));return isFinite(n)?n:0};
    const F={basicPay:['basic pay','मूळ वेतन'],da:['d.a','da','महागाई भत्ता','महागाई भत्ता 60%'],totalPay:['total pay','एकूण'],npsEmprAllow:['nps empr allow','nps शासन वर्गणी 14%'],gpf:['gpf','भविष्य निर्वाह निधी'],gis:['gis(zp)','gis (zp)','gis','गट विमा'],npsEmployee:['nps emp contri','nps कर्मचारी वर्गणी 10%'],ngrLic:['ngr(lic)','ngr (lic)','जीवन विमा निगम हप्ता'],pt:['pt','व्यवसाय कर'],incomeTax:['income tax','आयकर']};
    const ML=[['Apr_2026','Apr-26'],['May_2026','May-26'],['Jun_2026','Jun-26'],['Jul_2026','Jul-26'],['Aug_2026','Aug-26'],['Sep_2026','Sep-26'],['Oct_2026','Oct-26'],['Nov_2026','Nov-26'],['Dec_2026','Dec-26'],['Jan_2027','Jan-27'],['Feb_2027','Feb-27'],['Mar_2027','Mar-27']];
    const by={};for(const m of j.ms){const mp={};for(const x of (m.p||[])){const h=nm(x[0]);if(h&&!(h in mp))mp[h]=x[1]}by[m.m]=mp}
    const rows=ML.map(([k,l])=>{const mp=by[k];if(!mp)return {k,l,av:0};const v={};for(const f in F){let s=0;for(const n of F[f]){if(n in mp){s=nu(mp[n]);break}}v[f]=s}return {k,l,av:1,v}});
    let last=-1;rows.forEach((r,i)=>{if(r.av)last=i});
    if(last>=0)for(let i=last+1;i<rows.length;i++){rows[i].pr=1;rows[i].v=Object.assign({},rows[last].v);if(rows[i].k==='Mar_2027')rows[i].v.pt=rows[last].v.pt>0?300:0}
    const tot={};for(const f in F)tot[f]=rows.reduce((s,r)=>s+(r.v?r.v[f]:0),0);
    const sc=await env.DB.prepare('SELECT name FROM schools WHERE udise=?').bind(t.udise).first(),sv=await env.DB.prepare('SELECT data FROM tax_in WHERE shalarth=?').bind(t.shalarth).first();let inp={};try{inp=JSON.parse(sv&&sv.data||'{}')}catch(e){}
    return J({ok:1,fy:'2026-27',months:rows,totals:tot,inp,profile:{name:t.name,school:sc?sc.name:'',sh:t.shalarth,pan},have:rows.filter(r=>r.av).length});
  }
  if(p==='/api/t/name'){const b=await body(r),t=await teacher(env,b,false);if(!t)return J({e:'auth'},401);const nm=cl(b.name,60).replace(/\s+/g,' ').trim();if(nm.length<2)return J({e:'name'},400);await env.DB.prepare('UPDATE teachers SET name=? WHERE id=?').bind(nm,t.id).run();await dcClr(env);return J({ok:1,name:nm})}
  if(p==='/api/t/setsh'){const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await tCols(env);const x=await env.DB.prepare('SELECT tmpid FROM teachers WHERE id=?').bind(t.id).first();if(!x||!x.tmpid)return J({e:'na'},403);const y=await tSetSh(env,t.shalarth,b.nsh);return J(y,y.ok?200:400)}
  if(p==='/api/t/chpw'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);
    const o=cl(b.old,40),pw=cl(b.pw,40);if(pw.length<6)return J({e:'pw'},400);
    const x=await env.DB.prepare('SELECT salt,pw FROM teachers WHERE id=?').bind(t.id).first();
    if(!x||(o&&(await hashPin(o,x.salt))!==x.pw))return J({e:'bad'},401);
    const salt=rnd(8);await tCols(env);await env.DB.prepare('UPDATE teachers SET salt=?,pw=?,chg=0 WHERE id=?').bind(salt,await hashPin(pw,salt),t.id).run();
    return J({ok:1});
  }
  if(p==='/api/t/pr'||p==='/api/t/prsign'){
    // शिक्षण परिषद: शिक्षक आपल्या केंद्राची परिषद पाहतो व परिषदेच्या ठिकाणाहून GPS + स्वाक्षरीने उपस्थिती नोंदवतो
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await prEns(env);
    const cc=await env.DB.prepare('SELECT code FROM sch_center WHERE udise=?').bind(t.udise).first(),code=cc&&cc.code,now=prIst(),nm=prMin(now.tm);
    const win=x=>{const a=prMin(x.tf)-PR_EARLY,z=prMin(x.tt);return x.st!=='open'?'closed':x.dt<now.dt||(x.dt===now.dt&&nm>z)?'late':x.dt>now.dt||nm<a?'early':'ok'};
    if(p==='/api/t/pr'){
      if(!code)return J({ok:1,rows:[],now:now});
      const rs=(await env.DB.prepare('SELECT p.id,p.dt,p.tf,p.tt,p.place,p.agenda,p.rad,p.st,(SELECT mode FROM kp_pr_att a WHERE a.pid=p.id AND a.who=?) m,(SELECT ts FROM kp_pr_att a WHERE a.pid=p.id AND a.who=?) ts FROM kp_pr p WHERE p.code=? AND p.dt>=? ORDER BY p.dt,p.tf LIMIT 6').bind(t.shalarth,t.shalarth,code,new Date(Date.now()+19800000-14*864e5).toISOString().slice(0,10)).all()).results;
      return J({ok:1,now:now,rows:rs.map(x=>({id:x.id,dt:x.dt,tf:x.tf,tt:x.tt,place:x.place,agenda:x.agenda||'',rad:x.rad,st:x.st,m:x.m||'',ts:x.ts||'',w:win(x)}))});
    }
    const id=parseInt(b.id)||0,x=code?await env.DB.prepare('SELECT * FROM kp_pr WHERE id=? AND code=?').bind(id,code).first():null;if(!x)return J({e:'nf'},404);
    const have=await env.DB.prepare('SELECT mode FROM kp_pr_att WHERE pid=? AND who=?').bind(x.id,t.shalarth).first();if(have)return J({e:'done',m:have.mode},409);
    const w=win(x);if(w!=='ok')return J({e:w==='closed'?'closed':w,tf:x.tf,tt:x.tt,dt:x.dt},400);
    const ll=prLL(b.lat,b.lng),acc=Math.max(0,parseInt(b.acc)||0);if(!ll)return J({e:'loc'},400);
    if(acc>PR_ACC)return J({e:'acc',acc,max:PR_ACC},400);
    const dist=prHav(ll[0],ll[1],x.lat,x.lng);if(dist>x.rad)return J({e:'far',dist,rad:x.rad},400);
    if(b.chk)return J({ok:1,chk:1,dist,rad:x.rad});
    const sg=prSign(b.sign);if(!sg)return J({e:'sign'},400);
    await env.DB.prepare("INSERT OR IGNORE INTO kp_pr_att(pid,who,name,udise,mode,ts,lat,lng,acc,dist,sign) VALUES(?,?,?,?,'self',?,?,?,?,?,?)").bind(x.id,t.shalarth,t.name,t.udise,new Date().toISOString(),ll[0],ll[1],acc,dist,sg).run();
    return J({ok:1,dist});
  }
  if(p==='/api/t/fmlist'||p==='/api/t/fmsub'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);
    const cr=await env.DB.prepare('SELECT code FROM sch_center WHERE udise=?').bind(t.udise).first();return fmRespond(env,p,b,'T:'+t.shalarth,cr&&cr.code,'T');
  }
  if(p==='/api/t/classes'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);
    const rs=(await env.DB.prepare("SELECT c.udise,c.cls,c.div,c.hm,(SELECT COUNT(*) FROM roster r WHERE r.udise=c.udise AND r.cls=c.cls AND r.div=c.div) n,(SELECT COUNT(*) FROM roster r JOIN students s ON s.id=r.sid WHERE r.udise=c.udise AND r.cls=c.cls AND r.div=c.div AND s.last_seen>=datetime('now','-7 day')) a7 FROM tclasses c WHERE c.tid=? ORDER BY c.cls,c.div").bind(t.id).all()).results;
    await schCols(env);
    const sc=await env.DB.prepare('SELECT name,cmin,cmax,med FROM schools WHERE udise=?').bind(t.udise).first();
    const sd=(await env.DB.prepare("SELECT r.cls,COUNT(*) n,SUM(i.gender='M') m,SUM(i.gender='F') f FROM roster r LEFT JOIN sinfo i ON i.pen=r.pen WHERE r.udise=? GROUP BY r.cls ORDER BY r.cls").bind(t.udise).all()).results.map(x=>({cls:x.cls,n:x.n,m:x.m||0,f:x.f||0}));
    let cm={};try{await tcEns(env);const th=(await env.DB.prepare('SELECT c.cls,c.div,c.tid,c.ct,c.hm,t.name nm FROM tclasses c JOIN teachers t ON t.id=c.tid WHERE c.udise=?').bind(t.udise).all()).results,rd=(await env.DB.prepare('SELECT cls,div FROM roster WHERE udise=? GROUP BY cls,div').bind(t.udise).all()).results;
      const dvs={};rd.forEach(x=>{(dvs[x.cls]=dvs[x.cls]||new Set()).add(x.div)});th.forEach(x=>{(dvs[x.cls]=dvs[x.cls]||new Set()).add(x.div)});
      for(const k in dvs){const dv=[...dvs[k]].sort()[0],hs=th.filter(x=>x.cls==k&&x.div===dv);cm[k]={div:dv,mine:hs.some(x=>x.tid===t.id)?1:0,mh:hs.some(x=>x.tid===t.id&&x.hm)?1:0,ct:hs.some(x=>x.tid===t.id&&x.ct)?1:0,ctn:(hs.find(x=>x.ct)||{}).nm||'',oth:hs.filter(x=>x.tid!==t.id).map(x=>x.nm)}}}catch(e){}
    let hm='';try{const h=await env.DB.prepare('SELECT v FROM cfg WHERE k=?').bind('hm:'+t.udise).first();hm=h&&h.v||'';if(!hm){const h2=await env.DB.prepare('SELECT hm FROM school_sna WHERE udise=?').bind(t.udise).first();hm=h2&&h2.hm||''}}catch(e){}
    const hmg=await hmm(env,t.udise);if(hmg&&!t.conf){await env.DB.prepare('UPDATE teachers SET conf=1 WHERE id=?').bind(t.id).run();t.conf=1}
    return J({ok:1,cm,hm,hmm:hmg?1:0,name:t.name,rows:rs,udise:t.udise,school:sc?sc.name:'',med:(sc&&sc.med)||'',conf:t.conf?1:0,lim:sc?0:1,sd,cmin:(sc&&sc.cmin)||0,cmax:(sc&&sc.cmax)||0});
  }
  if(p==='/api/t/subset'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);await tcEns(env);
    const k=parseInt(b.cls)||0,dv=cl(b.div,2).toUpperCase(),ud=cl(b.udise,11);if(k<1||k>10)return J({e:'args'});
    const sb=(Array.isArray(b.subs)?b.subs:[]).map(x=>cl(x,16)).filter(x=>/^[A-Za-z0-9_]{1,16}$/.test(x)).slice(0,20);
    const r2=await env.DB.prepare('UPDATE tclasses SET subs=? WHERE tid=? AND udise=? AND cls=? AND div=?').bind(sb.join(','),t.id,ud,k,dv).run();
    return J({ok:1,subs:sb});
  }
  if(p==='/api/t/ctset'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);if(!t.conf)return J({e:'conf'},403);await tcEns(env);
    const k=parseInt(b.cls)||0,dv=cl(b.div,2).toUpperCase();if(k<1||k>10||!/^[A-Z]{1,2}$/.test(dv))return J({e:'args'});
    if(b.what==='mine'){
      if(b.on)await env.DB.prepare('INSERT OR IGNORE INTO tclasses(tid,udise,cls,div) VALUES(?,?,?,?)').bind(t.id,t.udise,k,dv).run();
      else{const hr=await env.DB.prepare('SELECT hm FROM tclasses WHERE tid=? AND udise=? AND cls=? AND div=?').bind(t.id,t.udise,k,dv).first();if(hr&&hr.hm)return J({e:'hm'},403);await env.DB.prepare('DELETE FROM tclasses WHERE tid=? AND udise=? AND cls=? AND div=?').bind(t.id,t.udise,k,dv).run()}
      return J({ok:1});
    }
    if(!await env.DB.prepare('SELECT 1 x FROM tclasses WHERE tid=? AND udise=? AND cls=? AND div=?').bind(t.id,t.udise,k,dv).first())return J({e:'auth'},403);
    if(b.on){const nm=await ctBlock(env,t.id,t.udise,k,dv);if(nm)return J({e:'ct',n:nm});await env.DB.prepare('UPDATE tclasses SET ct=1 WHERE tid=? AND udise=? AND cls=? AND div=?').bind(t.id,t.udise,k,dv).run()}
    else await env.DB.prepare('UPDATE tclasses SET ct=0 WHERE tid=? AND udise=? AND cls=? AND div=?').bind(t.id,t.udise,k,dv).run();
    return J({ok:1});
  }
  if(p==='/api/t/hmset'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);if(!t.conf)return J({e:'conf'},403);
    const nm=cl(b.hm,80).replace(/[<>]/g,'').trim();
    await env.DB.prepare("INSERT INTO cfg(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v").bind('hm:'+t.udise,nm).run();
    return J({ok:1,hm:nm});
  }
  if(p==='/api/t/bday'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);
    const md=istDay().slice(5);
    const rs=(await env.DB.prepare("SELECT r.name,r.cls,r.div,r.med md,i.dob,i.gender g,i.mobile m FROM tclasses c JOIN roster r ON r.udise=c.udise AND r.cls=c.cls AND r.div=c.div JOIN sinfo i ON i.pen=r.pen WHERE c.tid=? AND substr(i.dob,6,5)=? ORDER BY r.cls,r.div,r.name").bind(t.id,md).all()).results;
    const sc=await env.DB.prepare('SELECT name,med FROM schools WHERE udise=?').bind(t.udise||'').first().catch(()=>null),sm=String(sc&&sc.med||'');
    return J({ok:1,rows:rs,today:istDay(),me:{nm:t.name||'',sc:sc?sc.name:'',ur:/उर्दू/.test(sm)&&!/मराठी|कन्नड/.test(sm)?1:0}});
  }
  if(p==='/api/t/report'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);
    const cls=parseInt(b.cls)||0,dv=cl(b.div,2).toUpperCase();
    if(!await env.DB.prepare('SELECT 1 x FROM tclasses WHERE tid=? AND udise=? AND cls=? AND div=?').bind(t.id,cl(b.udise,11),cls,dv).first())return J({e:'auth'},403);
    const ud=cl(b.udise,11);
    const rows=(await env.DB.prepare("SELECT r.pen,r.name,r.changed,s.last_seen,(SELECT COUNT(*) FROM usage u WHERE u.sid=r.sid) n,(SELECT COUNT(DISTINCT u.subj||'|'||u.lesson) FROM usage u WHERE u.sid=r.sid) dl FROM roster r LEFT JOIN students s ON s.id=r.sid WHERE r.udise=? AND r.cls=? AND r.div=? ORDER BY r.name").bind(ud,cls,dv).all()).results;
    const subj=(await env.DB.prepare("SELECT u.subj s,COUNT(*) n,COUNT(DISTINCT u.sid) p,COUNT(DISTINCT u.lesson) l FROM usage u WHERE u.sid IN (SELECT sid FROM roster WHERE udise=? AND cls=? AND div=? AND sid IS NOT NULL) GROUP BY u.subj ORDER BY n DESC").bind(ud,cls,dv).all()).results;
    return J({ok:1,rows,subj});
  }
  if(p==='/api/t/uimport'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);if(!t.conf)return J({e:'conf'},403);
    if(b.udise&&cl(b.udise,11)!==t.udise)return J({e:'udise'},403);
    return J(await uimpCore(env,t.udise,b.rows,b.med==='kn'?'kn':'mr',t.id));
  }
  if(p==='/api/t/add'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);
    return imp(env,b.rows,t.id);
  }
  if(p==='/api/t/sget'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);
    const cls=parseInt(b.cls)||0,dv=cl(b.div,2).toUpperCase(),ud=cl(b.udise,11);
    if(!await env.DB.prepare('SELECT 1 x FROM tclasses WHERE tid=? AND udise=? AND cls=? AND div=?').bind(t.id,ud,cls,dv).first())return J({e:'auth'},403);
    await ensS(env);
    const rows=(await env.DB.prepare('SELECT r.pen,r.name,r.med,i.dob,i.gender,i.cat,i.addr,i.mother,i.mobile,i.father,i.roll,i.gr,i.saral,i.tongue,i.status FROM roster r LEFT JOIN sinfo i ON i.pen=r.pen WHERE r.udise=? AND r.cls=? AND r.div=? ORDER BY r.name').bind(ud,cls,dv).all()).results;
    let sm='';try{await schCols(env);const sc=await env.DB.prepare('SELECT med FROM schools WHERE udise=?').bind(ud).first();sm=sc&&sc.med||''}catch(e){}
    return J({ok:1,rows,sm});
  }
  if(p==='/api/t/sset'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);
    const pen=cl(b.pen,11);
    if(!b.consent)return J({e:'consent'});
    const x=await env.DB.prepare('SELECT r.pen FROM roster r JOIN tclasses c ON c.udise=r.udise AND c.cls=r.cls AND c.div=r.div WHERE r.pen=? AND c.tid=?').bind(pen,t.id).first();
    if(!x)return J({e:'auth'},403);
    {const rr=await env.DB.prepare('SELECT udise,cls,div FROM roster WHERE pen=? LIMIT 1').bind(pen).first();if(rr){const nm=await ctBlock(env,t.id,rr.udise,rr.cls,rr.div);if(nm)return J({e:'ct',n:nm},403)}}
    const g=['M','F','O'].includes(b.gender)?b.gender:'',mob=cl(b.mobile,15).replace(/\D/g,'');
    if(mob&&mob.length!==10)return J({e:'mobile'});
    await ensS(env);
    await env.DB.prepare("INSERT INTO sinfo(pen,gender,cat,addr,mother,mobile,tid,upd,dob,father,roll,gr,saral,tongue,status) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(pen) DO UPDATE SET father=excluded.father,roll=excluded.roll,gr=excluded.gr,saral=excluded.saral,tongue=excluded.tongue,status=excluded.status,dob=CASE WHEN excluded.dob<>'' THEN excluded.dob ELSE sinfo.dob END,gender=excluded.gender,cat=excluded.cat,addr=excluded.addr,mother=excluded.mother,mobile=excluded.mobile,tid=excluded.tid,upd=excluded.upd").bind(pen,g,cl(b.cat,40),cl(b.addr,200),cl(b.mother,60),mob,t.id,new Date().toISOString(),okDob(cl(b.dob,10)),cl(b.father,60),cl(b.roll,6),cl(b.gr,15),cl(b.saral,25),cl(b.tongue,20),cl(b.status,20)).run();
    return J({ok:1});
  }
  if(p==='/api/cce/school'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);
    const ud=cl(b.udise,11),yr=cl(b.yr,7);
    if(!/^\d{11}$/.test(ud)||!/^20\d\d-\d\d$/.test(yr))return J({e:'args'});
    if(!await env.DB.prepare('SELECT 1 x FROM tclasses WHERE tid=? AND udise=?').bind(t.id,ud).first())return J({e:'auth'},403);
    const rows=(await env.DB.prepare("SELECT cls,div,kind,k,v FROM cce_doc WHERE udise=? AND yr=? AND cls>0 AND kind IN ('marks','wt')").bind(ud,yr).all()).results;
    const stu=(await env.DB.prepare('SELECT pen,cls,div FROM roster WHERE udise=?').bind(ud).all()).results;
    return J({ok:1,rows,stu});
  }
  if(p==='/api/cce/get'||p==='/api/cce/put'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);
    const ud=cl(b.udise,11),cls=parseInt(b.cls)||0,dv=cls?cl(b.div,2).toUpperCase():'',yr=cl(b.yr,7);
    if(!/^\d{11}$/.test(ud)||!/^20\d\d-\d\d$/.test(yr)||cls<0||cls>10)return J({e:'args'});
    // cls=0 : शाळा-स्तर नोंद (त्या शाळेत शिक्षकाचा कोणताही वर्ग असावा)
    const own=cls?await env.DB.prepare('SELECT 1 x FROM tclasses WHERE tid=? AND udise=? AND cls=? AND div=?').bind(t.id,ud,cls,dv).first():await env.DB.prepare('SELECT 1 x FROM tclasses WHERE tid=? AND udise=?').bind(t.id,ud).first();
    if(!own)return J({e:'auth'},403);
    if(p==='/api/cce/get'){
      const kinds=(Array.isArray(b.kinds)?b.kinds:[]).map(x=>cl(x,10)).filter(x=>/^[a-z]+$/.test(x)).slice(0,12);
      let q='SELECT cls,kind,k,v,upd FROM cce_doc WHERE udise=? AND yr=? AND ((cls=? AND div=?)'+(b.school?' OR cls=0':'')+')',pr=[ud,yr,cls,dv];
      if(kinds.length){q+=' AND kind IN ('+kinds.map(()=>'?').join(',')+')';pr=pr.concat(kinds)}
      const rows=(await env.DB.prepare(q).bind(...pr).all()).results;
      for(const x of rows)if(x.kind==='ph'&&String(x.v).startsWith('data:'))x.v=JSON.stringify(x.v); // पान JSON.parse करते
      let my={ct:0,subs:[]};if(cls){try{await tcEns(env);const m=await env.DB.prepare('SELECT ct,subs FROM tclasses WHERE tid=? AND udise=? AND cls=? AND div=?').bind(t.id,ud,cls,dv).first();if(m)my={ct:m.ct?1:0,subs:String(m.subs||'').split(',').filter(Boolean)}}catch(e){}}
      let info={};if(cls){try{await schCols(env);const sc=await env.DB.prepare('SELECT name FROM schools WHERE udise=?').bind(ud).first();info.school=sc&&sc.name||'';
        let hm='';const h=await env.DB.prepare('SELECT v FROM cfg WHERE k=?').bind('hm:'+ud).first();hm=h&&h.v||'';if(!hm){try{const h2=await env.DB.prepare('SELECT hm FROM school_sna WHERE udise=?').bind(ud).first();hm=h2&&h2.hm||''}catch(e){}}info.hm=hm;
        const ct=await env.DB.prepare('SELECT t.name FROM tclasses c JOIN teachers t ON t.id=c.tid WHERE c.udise=? AND c.cls=? AND c.div=? AND c.ct=1 LIMIT 1').bind(ud,cls,dv).first();info.ctn=ct&&ct.name||''}catch(e){}}
      return J({ok:1,rows,my,info});
    }
    const kind=cl(b.kind,10),k=cl(b.k,40),v=typeof b.v==='string'?b.v:JSON.stringify(b.v==null?null:b.v);
    if(!/^[a-z]+$/.test(kind)||v.length>600000)return J({e:'args'});
    if(cls&&kind==='marks'){try{await tcEns(env);const m=await env.DB.prepare('SELECT ct,subs FROM tclasses WHERE tid=? AND udise=? AND cls=? AND div=?').bind(t.id,ud,cls,dv).first(),sb=String(m&&m.subs||'').split(',').filter(Boolean),code=k.split('|')[1]||'';if(m&&!m.ct&&sb.length&&!sb.includes(code))return J({e:'subj'},403)}catch(e){}}
    const now=new Date().toISOString();
    if(b.upd!==undefined){const cur=await env.DB.prepare('SELECT upd FROM cce_doc WHERE udise=? AND yr=? AND cls=? AND div=? AND kind=? AND k=?').bind(ud,yr,cls,dv,kind,k).first();
      if(cur&&cur.upd!==b.upd)return J({e:'conflict',upd:cur.upd})}
    await env.DB.prepare('INSERT INTO cce_doc(udise,yr,cls,div,kind,k,v,tid,upd) VALUES(?,?,?,?,?,?,?,?,?) ON CONFLICT(udise,yr,cls,div,kind,k) DO UPDATE SET v=excluded.v,tid=excluded.tid,upd=excluded.upd').bind(ud,yr,cls,dv,kind,k,v,t.id,now).run();
    return J({ok:1,upd:now});
  }
  if(p==='/api/t/resetpw'){
    const b=await body(r),t=await teacher(env,b,true);if(!t)return J({e:'auth'},401);
    const pen=cl(b.pen,11);
    const x=await env.DB.prepare('SELECT r.pen FROM roster r JOIN tclasses c ON c.udise=r.udise AND c.cls=r.cls AND c.div=r.div WHERE r.pen=? AND c.tid=?').bind(pen,t.id).first();
    if(!x)return J({e:'auth'},403);
    await env.DB.prepare('UPDATE roster SET pw=pw0,salt=salt0,fails=0,changed=0 WHERE pen=?').bind(pen).run();
    return J({ok:1});
  }
  if(p==='/api/admin/pdfsess'){const b=await body(r),bad=await adminKey(env,b);if(bad)return bad;const t=rnd(24);await env.DB.prepare("INSERT OR REPLACE INTO settings(k,v) VALUES('pdfsess',?)").bind(t+'|'+(Date.now()+3*3600e3)).run();return J({ok:1,t})}
  if(p==='/api/admin/pdfput'){const tk=r.headers.get('x-pdf-token')||'',se=await env.DB.prepare("SELECT v FROM settings WHERE k='pdfsess'").first().catch(()=>null),sp=se?String(se.v).split('|'):[];if(!tk||tk.length<20||sp[0]!==tk||Date.now()>+sp[1])return J({e:'auth'},401);if(!env.BOOKS)return J({e:'noimg'},400);
    let path='';try{path=decodeURIComponent(new URL(r.url).searchParams.get('path')||'').normalize('NFC')}catch(e){}
    if(!/^(mr-lessons\/class|kn-lessons\/Class)-(9|10)\/[^\/\0]+\/[^\/\0]+\.pdf$/.test(path)||path.includes('..'))return J({e:'path'},400);
    const buf=await r.arrayBuffer();if(buf.byteLength<1000||buf.byteLength>25e6)return J({e:'size'},400);
    const h=new Uint8Array(buf,0,4);if(h[0]!==37||h[1]!==80||h[2]!==68||h[3]!==70)return J({e:'notpdf'},400);
    await env.BOOKS.put(path,buf,{httpMetadata:{contentType:'application/pdf'}});return J({ok:1,n:buf.byteLength})}
  if(p==='/api/admin/cwsnimp'){const b=await body(r),bad=await adminKey(env,b);if(bad)return bad;await cwEns(env);
    if(b.first)await env.DB.prepare('DELETE FROM cwsn').run();
    const rs=(Array.isArray(b.rows)?b.rows:[]).slice(0,800).filter(x=>/^\d{11}$/.test(String(x.p))&&/^\d{11}$/.test(String(x.u)));
    const q='INSERT OR REPLACE INTO cwsn(pen,udise,sch,blk,clu,name,g,cls,sec,imp) VALUES(?,?,?,?,?,?,?,?,?,?)';
    for(let i=0;i<rs.length;i+=90)await env.DB.batch(rs.slice(i,i+90).map(x=>env.DB.prepare(q).bind(String(x.p),String(x.u),cl(x.s,120),cl(x.b,30),cl(x.k,14),cl(x.n,80),x.g==='F'?'F':'M',cl(x.c,6),cl(x.d,4),cl(x.i,60))));
    await dcClr(env);return J({ok:1,n:rs.length})}
  if(p==='/api/admin/payimp'||p==='/api/admin/paypdf'||p==='/api/admin/tfind'||p==='/api/admin/tmove'||p==='/api/admin/penchk'||p==='/api/admin/penreset'||p==='/api/admin/aeomap'||p==='/api/admin/schmed'||p==='/api/admin/schlist'||p==='/api/admin/parentreset'||p==='/api/admin/paypw'||p==='/api/admin/kpbind'||p==='/api/admin/paymons'||p==='/api/admin/paydel'||p==='/api/admin/reqsave'||p==='/api/admin/reqlist'||p==='/api/admin/reqresp'||p==='/api/admin/reqdel'||p==='/api/admin/reqtog'||p==='/api/admin/gkcfg'||p==='/api/admin/mailcfg'||p==='/api/admin/snaimp'||p==='/api/admin/wacfg'||p==='/api/admin/fblist'||p==='/api/admin/newscfg'||p==='/api/admin/newsget'||p==='/api/admin/panchimport'||p==='/api/admin/dirsave'||p==='/api/admin/dirlist'||p==='/api/admin/tlist'||p==='/api/admin/tset'||p==='/api/admin/import'||p==='/api/admin/timport'||p==='/api/admin/simport'||p==='/api/admin/hsave'||p==='/api/admin/hdel'||p==='/api/admin/ratesave'||p==='/api/admin/ratedel'||p==='/api/admin/cookimport'||p==='/api/admin/cookmap'||p==='/api/admin/cooknlist'||p==='/api/admin/spwreset'||p==='/api/admin/preqlist'||p==='/api/admin/formlist'||p==='/api/admin/formget'||p==='/api/admin/opwreset'||p==='/api/admin/cenlist'||p==='/api/admin/tinfoimport'||p==='/api/admin/recimport'||p==='/api/admin/sylimport'||p==='/api/admin/ttimport'||p==='/api/admin/tachimport'||p==='/api/admin/paycfg'){
    const b=await body(r);let bad;
    if(b.pk!==undefined&&!PAYP.has(p))return J({e:'bad'},403);
    if(b.pk!==undefined&&PAYP.has(p))bad=await payKey(env,b);else bad=await adminKey(env,b);
    if(bad)return bad;
    if(p==='/api/admin/kpbind'){if(b.pk!==undefined)return J({e:'bad'},403);await slEnsure(env);await pdEns(env);let n=0,m=0;const nf=[];
      for(const x of (Array.isArray(b.rows)?b.rows:[]).slice(0,60)){const c=String(x.c||'').trim().toUpperCase(),sh=String(x.sh||'').trim().toUpperCase();if(!CEN[c]||!/^[A-Z0-9]{8,20}$/.test(sh))continue;const hid=await pdHid(env,'S'+sh);const q=await env.DB.prepare('SELECT 1 x FROM payd WHERE hid=? LIMIT 1').bind(hid).first();await env.DB.prepare('INSERT OR REPLACE INTO cfg(k,v) VALUES(?,?)').bind('kpp:'+c,hid).run();n++;if(q)m++;else nf.push(CEN[c])}
      return J({ok:1,n,m,nf})}
    if(p==='/api/admin/parentreset'){if(b.pk!==undefined)return J({e:'bad'},403);const m=cl(b.mobile,10).replace(/\D/g,'');if(!/^[6-9]\d{9}$/.test(m))return J({e:'bad'},400);
      const rs=(await env.DB.prepare("SELECT id,name,cls FROM students WHERE mobile=? OR mobile LIKE ?").bind(m,m+'-%').all()).results||[];if(!rs.length)return J({e:'nf'},404);
      const pin=String(1000+Math.floor(Math.random()*9000)),salt=rnd(8),h=await hashPin(pin,salt);
      await env.DB.prepare("UPDATE students SET salt=?,pin_hash=?,fails=0,lf=0,token=NULL WHERE mobile=? OR mobile LIKE ?").bind(salt,h,m,m+'-%').run();
      return J({ok:1,pin,kids:rs.map(x=>x.name+' (इ.'+x.cls+')')})}
    if(p==='/api/admin/paypw'){if(b.pk!==undefined)return J({e:'bad'},403);const pw=cl(b.pw,60);if(pw.length<8)return J({e:'short'},400);const salt=rnd(8);await env.DB.prepare("INSERT OR REPLACE INTO settings(k,v) VALUES('payadm',?)").bind([salt,await hashPin(pw,salt),0,0].join('|')).run();return J({ok:1})}
    if(p==='/api/admin/penchk'||p==='/api/admin/penreset'){
      // विद्यार्थी लॉगिन तपासणी (PEN): नोंद आहे का, शाळा, पहिला पासवर्ड कोणत्या प्रकारचा, लॉक आहे का. पासवर्ड दाखवला जात नाही.
      const pen=cl(b.pen,20).replace(/\D/g,'');if(pen.length!==11)return J({e:'bad'},400);
      const x=await env.DB.prepare('SELECT r.*,s.name sn FROM roster r LEFT JOIN schools s ON s.udise=r.udise WHERE r.pen=?').bind(pen).first();
      if(!x)return J({ok:1,found:0});
      if(p==='/api/admin/penreset'){await env.DB.prepare('UPDATE roster SET pw=pw0,salt=salt0,fails=0,lf=0,changed=0 WHERE pen=?').bind(pen).run();return J({ok:1,reset:1})}
      const d123=(await sha(x.salt0+'123456'))===x.pw0,locked=x.fails>=8&&Date.now()-(x.lf||0)<900000;
      const inf=await env.DB.prepare('SELECT dob FROM sinfo WHERE pen=?').bind(pen).first().catch(()=>null),yr=inf&&/^\d{4}/.test(inf.dob||'')?inf.dob.slice(0,4):'';
      const dby=!d123&&yr?(await sha(x.salt0+yr))===x.pw0:false;
      return J({ok:1,found:1,name:x.name,cls:x.cls,div:x.div,udise:x.udise,school:x.sn||'',med:x.med||'',changed:x.changed?1:0,isDef:(x.pw===x.pw0&&x.salt===x.salt0)?1:0,def:d123?'123456':dby?'birthyear':'other',dobyr:yr?1:0,fails:x.fails||0,locked:locked?1:0,opened:x.sid?1:0});
    }
    if(p==='/api/admin/spwreset'){await slEnsure(env);const u=cl(b.udise,11).replace(/\D/g,'');if(u.length!==11)return J({e:'bad'},400);await env.DB.batch([env.DB.prepare('DELETE FROM school_login WHERE udise=?').bind(u),env.DB.prepare('DELETE FROM pw_req WHERE udise=?').bind(u),env.DB.prepare("DELETE FROM pwq WHERE role='S' AND who=?").bind(u)]);return J({ok:1})}
    if(p==='/api/admin/opwreset'){await slEnsure(env);let u=cl(b.u,12).toUpperCase().replace(/\s/g,'');if(/^\d{7}$/.test(u))u='CLU'+u;if(!isOff(u)&&!(await cenAll(env))[u])return J({e:'bad'},400);await pqEns(env);await env.DB.batch([env.DB.prepare('DELETE FROM off_login WHERE uname=?').bind(u),env.DB.prepare("DELETE FROM pwq WHERE role='K' AND who=?").bind(u)]);return J({ok:1})}
    if(p==='/api/admin/recimport'){await slEnsure(env);const st=[],dt=v=>/^\d{4}-\d{2}-\d{2}$/.test(cl(v,10))?cl(v,10):'';for(const x of (Array.isArray(b.rows)?b.rows:[]).slice(0,40)){const sh=cl(x.sh,20).toUpperCase().replace(/\s/g,''),k=x.kind==='S'?'S':'L',fd=dt(x.fd),td=dt(x.td),ty=cl(x.typ,60);if(!/^[A-Z0-9]{6,20}$/.test(sh)||!fd||!td||!ty)continue;const ud=cl(x.udise,11).replace(/\D/g,''),rm=cl(x.rm,200);st.push(env.DB.prepare("INSERT INTO tch_rec(shalarth,kind,fd,td,udise,typ,rm,status,upd) SELECT ?,?,?,?,?,?,?,'Approved',? WHERE NOT EXISTS(SELECT 1 FROM tch_rec WHERE shalarth=? AND kind=? AND fd=? AND td=? AND typ=?)").bind(sh,k,fd,td,ud,ty,rm,istDay(),sh,k,fd,td,ty))}if(st.length)await env.DB.batch(st);return J({ok:1,n:st.length})}
    if(p==='/api/admin/sylimport'){await slEnsure(env);const st=[];if(b.reset)st.push(env.DB.prepare('DELETE FROM syl'));for(const x of (Array.isArray(b.rows)?b.rows:[]).slice(0,60)){const m=cl(x.m,40),mo=cl(x.mo,20),cls=cl(x.c,6),sub=cl(x.s,120);if(!m||!mo||!cls||!sub)continue;st.push(env.DB.prepare('INSERT INTO syl(medium,month,week,cls,subject,topic,tname,sank,akar) VALUES(?,?,?,?,?,?,?,?,?)').bind(m,mo,Math.min(4,Math.max(1,parseInt(x.w)||1)),cls,sub,cl(x.t,20),cl(x.tn,200),cl(x.sa,40),cl(x.ak,40)))}if(st.length)await env.DB.batch(st);return J({ok:1,n:st.length})}
    if(p==='/api/admin/ttimport'){await slEnsure(env);const st=[];if(b.reset)st.push(env.DB.prepare('DELETE FROM tt'));for(const x of (Array.isArray(b.rows)?b.rows:[]).slice(0,60)){const c=cl(x.c,4),pe=cl(x.p,40);if(!c||!pe||!Array.isArray(x.d)||!Array.isArray(x.t))continue;const d=[0,1,2,3,4,5].map(i=>cl(x.d[i],120)),t=[0,1,2,3,4,5].map(i=>cl(x.t[i],30));st.push(env.DB.prepare('INSERT INTO tt(cls,period,d1,d2,d3,d4,d5,d6,t1,t2,t3,t4,t5,t6,rtype) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)').bind(c,pe,...d,...t,cl(x.r,20)))}if(st.length)await env.DB.batch(st);return J({ok:1,n:st.length})}
    if(p==='/api/admin/panchimport'){await slEnsure(env);const st=[];if(b.reset)st.push(env.DB.prepare('DELETE FROM panch'));for(const x of (Array.isArray(b.rows)?b.rows:[]).slice(0,100)){const d=cl(x.d,10);if(!/^\d{4}-\d{2}-\d{2}$/.test(d))continue;const o={};for(const k of ['वार','शक','संवत्सर','मास','पक्ष','तिथी','नक्षत्र','सूर्योदय','सूर्यास्त'])o[k]=cl(x[k],60);st.push(env.DB.prepare('INSERT OR REPLACE INTO panch(d,data) VALUES(?,?)').bind(d,JSON.stringify(o)))}if(st.length)await env.DB.batch(st);return J({ok:1,n:st.length})}
    if(p==='/api/admin/fblist'){await slEnsure(env);const q=await env.DB.prepare('SELECT name,school,rating,typ,msg,ts FROM fb ORDER BY id DESC LIMIT 100').all(),w=await env.DB.prepare("SELECT v FROM cfg WHERE k='wa_link'").first();return J({ok:1,rows:q.results||[],wa:w?w.v:''})}
    if(p==='/api/admin/snaimp'){await slEnsure(env);await env.DB.prepare("CREATE TABLE IF NOT EXISTS school_sna(udise TEXT PRIMARY KEY, mhsn TEXT, bank TEXT, acct TEXT, ifsc TEXT, branch TEXT, hm TEXT, hm_mob TEXT, upd TEXT)").run();const st=[];for(const x of (Array.isArray(b.rows)?b.rows:[]).slice(0,60)){const u=cl(x.u,11),m=cl(x.m,20).toUpperCase(),ac=cl(x.acct,25),fs=cl(x.ifsc,15).toUpperCase();if(!/^\d{11}$/.test(u)||!/^MHSN\d{3,10}$/.test(m)||!/^\d{6,20}$/.test(ac)||!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(fs))continue;st.push(env.DB.prepare('INSERT OR REPLACE INTO school_sna(udise,mhsn,bank,acct,ifsc,branch,hm,hm_mob,upd) VALUES(?,?,?,?,?,?,?,?,?)').bind(u,m,cl(x.bank,60),ac,fs,cl(x.br,60),cl(x.hm,80),cl(x.mob,10),new Date().toISOString()))}if(st.length)await env.DB.batch(st);return J({ok:1,n:st.length})}
    if(p==='/api/admin/mailcfg'){await slEnsure(env);const k=cl(b.key,300).trim(),fr=cl(b.from,120).trim().toLowerCase(),nm=cl(b.name,60).trim(),up=async(a,v)=>env.DB.prepare("INSERT INTO cfg(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v").bind(a,v).run();
      if(k){if(!/^[\w.\-]{20,300}$/.test(k))return J({e:'key'},400);await up('brevo_key',k)}
      if(fr){if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fr))return J({e:'from'},400);await up('mail_from',fr)}
      if(nm)await up('mail_name',nm);
      const cf=await env.DB.prepare("SELECT k FROM cfg WHERE k IN ('brevo_key','mail_from')").all();let sent=-1;
      if(b.test){sent=await mailSend(env,cl(b.test,120).trim(),'अभ्यास मंच – चाचणी ईमेल','<p>ही चाचणी ईमेल आहे. ईमेल सुविधा चालू आहे. ✔</p>')}
      return J({ok:1,set:cf.results.length,sent})}
    if(p==='/api/admin/gkcfg'){await slEnsure(env);const k=cl(b.v,200).trim();if(k&&!/^[\w.-]{20,200}$/.test(k))return J({e:'bad'},400);await env.DB.prepare("INSERT INTO cfg(k,v) VALUES('gemini_key',?) ON CONFLICT(k) DO UPDATE SET v=excluded.v").bind(k).run();return J({ok:1})}
    if(p==='/api/admin/ytcfg'){await slEnsure(env);const k=cl(b.v,100).trim();if(k&&!/^[\w-]{20,100}$/.test(k))return J({e:'bad'},400);await env.DB.prepare("INSERT INTO cfg(k,v) VALUES('yt_key',?) ON CONFLICT(k) DO UPDATE SET v=excluded.v").bind(k).run();return J({ok:1})}
    if(p==='/api/admin/wacfg'){await slEnsure(env);const u=cl(b.v,300).trim();if(u&&!/^https:\/\/(chat\.whatsapp\.com|whatsapp\.com\/channel|wa\.me)\/\S+$/i.test(u))return J({e:'bad'},400);await env.DB.prepare("INSERT INTO cfg(k,v) VALUES('wa_link',?) ON CONFLICT(k) DO UPDATE SET v=excluded.v").bind(u).run();return J({ok:1})}
    if(p==='/api/admin/reqsave'||p==='/api/admin/reqlist'||p==='/api/admin/reqresp'||p==='/api/admin/reqdel'||p==='/api/admin/reqtog'){
      await slEnsure(env);
      if(p==='/api/admin/reqlist'){const rs=((await env.DB.prepare('SELECT id,title,aud,due,active,created,fields FROM req ORDER BY created DESC').all()).results||[]);const tt=((await env.DB.prepare("SELECT COUNT(*) c FROM teachers WHERE status='ok'").first())||{}).c||0,ts=((await env.DB.prepare('SELECT COUNT(*) c FROM schools').first())||{}).c||0,out=[];
        for(const q of rs){const c=async k=>((await env.DB.prepare('SELECT COUNT(*) c FROM resp WHERE rid=? AND wt=?').bind(q.id,k).first())||{}).c||0;out.push({id:q.id,title:q.title,aud:q.aud,due:q.due,active:q.active,n:JSON.parse(q.fields||'[]').length,t:await c('t'),s:await c('s')})}
        return J({ok:1,rows:out,tt,ts})}
      if(p==='/api/admin/reqdel'){const id=cl(b.id,40);await env.DB.batch([env.DB.prepare('DELETE FROM req WHERE id=?').bind(id),env.DB.prepare('DELETE FROM resp WHERE rid=?').bind(id)]);return J({ok:1})}
      if(p==='/api/admin/reqtog'){await env.DB.prepare('UPDATE req SET active=? WHERE id=?').bind(b.active?1:0,cl(b.id,40)).run();return J({ok:1})}
      if(p==='/api/admin/reqresp'){const id=cl(b.id,40),q=await env.DB.prepare('SELECT title,aud,fields FROM req WHERE id=?').bind(id).first();if(!q)return J({e:'nf'},404);
        const rows=((await env.DB.prepare('SELECT wt,wid,name,sch,data,ts FROM resp WHERE rid=? ORDER BY wt,sch,name').bind(id).all()).results||[]);
        let mt=[],ms=[];
        if(q.aud!=='s')mt=((await env.DB.prepare("SELECT t.name,s.name sc FROM teachers t LEFT JOIN schools s ON s.udise=t.udise WHERE t.status='ok' AND t.shalarth NOT IN (SELECT wid FROM resp WHERE rid=? AND wt='t') ORDER BY s.name,t.name LIMIT 600").bind(id).all()).results||[]);
        if(q.aud!=='t')ms=((await env.DB.prepare("SELECT name,udise FROM schools WHERE udise NOT IN (SELECT wid FROM resp WHERE rid=? AND wt='s') ORDER BY name LIMIT 600").bind(id).all()).results||[]);
        return J({ok:1,title:q.title,aud:q.aud,f:JSON.parse(q.fields||'[]'),rows,mt,ms})}
      const title=cl(b.title,150).trim(),aud=['t','s','b'].includes(b.aud)?b.aud:'b',due=/^\d{4}-\d{2}-\d{2}$/.test(String(b.due||''))?b.due:'',f=rqParse(b.text);
      if(!title||!f.length)return J({e:'bad'},400);
      const id=b.id?cl(b.id,40):'q'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
      await env.DB.prepare('INSERT INTO req(id,title,aud,due,fields,active,created) VALUES(?,?,?,?,?,1,?) ON CONFLICT(id) DO UPDATE SET title=excluded.title,aud=excluded.aud,due=excluded.due,fields=excluded.fields').bind(id,title,aud,due,JSON.stringify(f),new Date().toISOString()).run();return J({ok:1,id,n:f.length});
    }
    if(p==='/api/admin/newsget'){await slEnsure(env);const q=await env.DB.prepare("SELECT v FROM cfg WHERE k='news_feeds'").first();return J({ok:1,v:q?q.v:''})}
    if(p==='/api/admin/newscfg'){await slEnsure(env);const L=String(b.v||'').split('\n').map(x=>x.trim()).filter(Boolean).slice(0,8),ok=[];for(const l of L){const a=l.split('|').map(x=>x.trim());if(a.length<2||!/^https:\/\/[\w.-]+\.[a-z]{2,}\/\S*$/i.test(a[1]))return J({e:'bad',l},400);ok.push(cl(a[0],60)+' | '+cl(a[1],300))}await env.DB.batch([env.DB.prepare("INSERT OR REPLACE INTO cfg(k,v) VALUES('news_feeds',?)").bind(ok.join('\n')),env.DB.prepare("DELETE FROM cfg WHERE k='news_cache'")]);return J({ok:1,n:ok.length})}
    if(p==='/api/admin/dirlist'){await slEnsure(env);const q=await env.DB.prepare('SELECT desig,name,area,mobile FROM dir ORDER BY id').all();return J({ok:1,rows:q.results||[]})}
    if(p==='/api/admin/dirsave'){await slEnsure(env);const st=[env.DB.prepare('DELETE FROM dir')];for(const x of (Array.isArray(b.rows)?b.rows:[]).slice(0,300)){const d=cl(x.desig,80);if(!d)continue;st.push(env.DB.prepare('INSERT INTO dir(desig,name,area,mobile) VALUES(?,?,?,?)').bind(d,cl(x.name,80),cl(x.area,80),cl(x.mobile,20).replace(/\D/g,'').slice(-12)))}await env.DB.batch(st);return J({ok:1,n:st.length-1})}
    if(p==='/api/admin/tachimport'){await slEnsure(env);const st=[];if(b.reset)st.push(env.DB.prepare('DELETE FROM tach'));for(const x of (Array.isArray(b.rows)?b.rows:[]).slice(0,40)){const m=cl(x.m,40),c=cl(x.c,6),sb=cl(x.s,120);if(!m||!c||!sb)continue;st.push(env.DB.prepare('INSERT INTO tach(medium,cls,subject,lesson,points,exp,assess,material,locode,lodesc,activity,notes) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)').bind(m,c,sb,cl(x.l,20),cl(x.p,300),cl(x.e,2500),cl(x.a,500),cl(x.t,500),cl(x.lc,200),cl(x.ld,800),cl(x.ac,800),cl(x.n,500)))}if(st.length)await env.DB.batch(st);return J({ok:1,n:st.length})}
    if(p==='/api/admin/paycfg'){await slEnsure(env);const u=cl(b.url,300),k=cl(b.key,100);if(!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(u)||k.length<8)return J({e:'bad'},400);await env.DB.batch([env.DB.prepare('INSERT OR REPLACE INTO cfg(k,v) VALUES(?,?)').bind('pay_url',u),env.DB.prepare('INSERT OR REPLACE INTO cfg(k,v) VALUES(?,?)').bind('pay_key',k)]);return J({ok:1})}
    if(p==='/api/admin/paypdf')return payPdf(env,b,String(b.kc||'').toUpperCase());
    if(p==='/api/admin/payimp'){
      await slEnsure(env);await pdEns(env);const mon=cl(b.mon,12);if(!monOrd(mon))return J({e:'month'},400);
      const PR=/^[A-Z]{5}\d{4}[A-Z]$/,ord=monOrd(mon),st=[],seen=new Set(),dn=[],bind=[],kbn=[];let nt=0,nk=0,dup=0,rep=0,kb=0;
      const ex=new Set(((await env.DB.prepare('SELECT DISTINCT hid FROM payd WHERE mon=?').bind(mon).all()).results||[]).map(x=>x.hid));
      const num=y=>{const n=Number(y);return isFinite(n)?Math.round(n*100)/100:0};
      const vv=a=>Array.isArray(a)&&a.length===27?a.map(num):null;
      if(b.wipe&&b.pk===undefined)st.push(env.DB.prepare('DELETE FROM payd WHERE mon=?').bind(mon));
      const NOW=new Date(Date.now()+19800000).toISOString().slice(0,16).replace('T',' '),INS='INSERT OR REPLACE INTO payd(mon,ord,hid,ds,nm,v,up) VALUES(?,?,?,?,?,?,?)';
      // एका व्यक्तीच्या सर्व हॅशची जुनी नोंद काढून नवी टाकणे; दुबार असल्यास वगळून अलर्ट
      const put=async(hs,ds,nm,js,label)=>{if(hs.some(h=>seen.has(h))){dup++;if(dn.length<30)dn.push(label||nm);return false}hs.forEach(h=>seen.add(h));if(hs.some(h=>ex.has(h)))rep++;for(const h of hs)st.push(env.DB.prepare('DELETE FROM payd WHERE mon=? AND hid=?').bind(mon,h));for(const h of hs)st.push(env.DB.prepare(INS).bind(mon,ord,h,ds,nm,js,NOW));return true};
      for(const x of (Array.isArray(b.rows)?b.rows:[]).slice(0,400)){const pan=String(x.p||'').trim().toUpperCase(),v=vv(x.v),nm=cl(x.nm,80);if(!PR.test(pan)||!v)continue;if(await put([await pdHid(env,'P'+pan)],cl(x.ds,40),nm,JSON.stringify(v),nm+' ('+pan.slice(-4)+')'))nt++}
      for(const x of (Array.isArray(b.rows2)?b.rows2:[]).slice(0,300)){const sh=String(x.sh||'').trim().toUpperCase(),nm=cl(x.nm,80),h=Array.isArray(x.h)?x.h.slice(0,80).map(y=>cl(y,60)):[],v=Array.isArray(x.v)?x.v.slice(0,80).map(num):[];if(!/^[A-Z0-9]{8,20}$/.test(sh)||!nm||h.length<10||h.length!==v.length)continue;const pn=String(x.pn||'').trim().toUpperCase(),hs=[await pdHid(env,'S'+sh)];if(PR.test(pn))hs.push(await pdHid(env,'P'+pn));if(await put(hs,cl(x.ds,40),nm,JSON.stringify({h,v}),nm+' ('+sh.slice(-4)+')')){nt++;if(/kendra|केंद्र/i.test(String(x.ds||''))&&hs.length>1){const u=String(x.u||'').replace(/\D/g,''),kc=u?await env.DB.prepare('SELECT code FROM sch_center WHERE udise=?').bind(u).first().catch(()=>null):null;if(kc&&CEN[kc.code]){bind.push(env.DB.prepare('INSERT OR REPLACE INTO cfg(k,v) VALUES(?,?)').bind('kpp:'+kc.code,hs[1]));kb++}else if(kbn.length<30)kbn.push(nm)}}}
      for(const x of (Array.isArray(b.kp)?b.kp:[]).slice(0,60)){const c=String(x.c||'').toUpperCase(),v=vv(x.v);if(!CEN[c]||!v)continue;if(await put([await pdHid(env,'K'+c)],'केंद्रप्रमुख',cl(x.nm,80),JSON.stringify(v),cl(x.nm,80)))nk++}
      // शि.वि.अ. (AEO1-3): 'Office bill' मधील ओळी नावावरून AEO खात्याशी जोडतात. पहिल्यांदा क्रमाने (AEO1, AEO2, AEO3) जोडणी होते, नंतर नावावरून; जोडणी admin पानावर दिसते व काढता येते.
      const ak=[];let ax=0;
      if(Array.isArray(b.aeo)&&b.aeo.length){
        const am={};for(const a of OAEO){const q=await env.DB.prepare('SELECT v FROM cfg WHERE k=?').bind('aeonm:'+a).first();if(q)am[a]=q.v}
        const HON=['श्री','श्रीमती','सौ','श्रीम','कु'],tk=n=>nmTok(n).filter(x=>!HON.includes(x)),same=(x,y)=>{const a=tk(x),c=tk(y);if(!a.length||!c.length)return false;const cs=new Set(c);return a.filter(t=>cs.has(t)).length>=Math.min(2,a.length,c.length)};
        const lbs=o=>{if(!o||typeof o!=='object')return null;const r={};for(const k of Object.keys(o).slice(0,12)){if(/^I([0-9]|1[0-9]|2[0-6])$/.test(k)){const t=cl(o[k],60);if(t)r[k]=t}}return Object.keys(r).length?r:null};
        const ar=b.aeo.slice(0,6).map(x=>({nm:cl(x.nm,80),ds:cl(x.ds,40),v:vv(x.v),lb:lbs(x.lb)})).filter(x=>x.nm&&x.v),used=new Set(),pend=[];
        for(const x of ar){const a=OAEO.find(a=>!used.has(a)&&am[a]&&same(am[a],x.nm));if(a){used.add(a);x.a=a}else pend.push(x)}
        for(const x of pend){const a=OAEO.find(a=>!used.has(a)&&!am[a]);if(!a){ax++;continue}used.add(a);am[a]=nmTok(x.nm).join(' ');x.a=a;bind.push(env.DB.prepare('INSERT OR REPLACE INTO cfg(k,v) VALUES(?,?)').bind('aeonm:'+a,am[a]))}
        for(const x of ar){if(!x.a)continue;if(await put([await pdHid(env,'K'+x.a)],x.ds||'शि.वि.अ.',x.nm,JSON.stringify(x.lb?{v:x.v,lb:x.lb}:x.v),x.nm))ak.push({a:x.a,nm:x.nm})}
      }
      for(let i=0;i<st.length;i+=40)await env.DB.batch(st.slice(i,i+40));for(const q of bind)await q.run();
      return J({ok:1,t:nt,k:nk,dup,rep,dn,kb,kbn,ak,ax});
    }
    // शाळा + त्यांचे केंद्र (शाळा जोडा / केंद्र ठरवा या कार्डासाठी)
    if(p==='/api/admin/schlist'){if(b.pk!==undefined)return J({e:'bad'},403);await slEnsure(env);
      return J({ok:1,cen:await cenAll(env),rows:(await env.DB.prepare('SELECT s.udise u,s.name n,c.code c FROM schools s LEFT JOIN sch_center c ON c.udise=s.udise').all()).results||[]})}
    // एका शाळेच्या सर्व विद्यार्थ्यांचे माध्यम (kn / mr) एकदम बदलणे. act:'set' शिवाय फक्त सध्याची संख्या दाखवतो.
    if(p==='/api/admin/schmed'){if(b.pk!==undefined)return J({e:'bad'},403);await slEnsure(env);
      const u=cl(b.udise,11).replace(/\D/g,''),md=b.med==='kn'?'kn':b.med==='mr'?'mr':'';if(u.length!==11)return J({e:'bad'},400);
      const sc=await env.DB.prepare('SELECT name FROM schools WHERE udise=?').bind(u).first();
      if(b.act==='set'){if(!md)return J({e:'med'},400);
        const r=await env.DB.prepare("UPDATE roster SET med=? WHERE udise=? AND COALESCE(med,'')<>?").bind(md,u,md).run();
        await env.DB.prepare('UPDATE students SET med=? WHERE id IN (SELECT sid FROM roster WHERE udise=? AND sid IS NOT NULL)').bind(md,u).run();
        return J({ok:1,name:sc?sc.name:'',changed:(r&&r.meta&&r.meta.changes)||0})}
      const rows=(await env.DB.prepare("SELECT COALESCE(med,'') m,COUNT(*) n FROM roster WHERE udise=? GROUP BY COALESCE(med,'')").bind(u).all()).results||[];
      return J({ok:1,name:sc?sc.name:'',rows})}
    if(p==='/api/admin/aeomap'){if(b.pk!==undefined)return J({e:'bad'},403);await slEnsure(env);await pdEns(env);
      if(b.clear){const a=String(b.clear).toUpperCase();if(!OAEO.includes(a))return J({e:'bad'},400);await env.DB.batch([env.DB.prepare('DELETE FROM cfg WHERE k=?').bind('aeonm:'+a),env.DB.prepare('DELETE FROM payd WHERE hid=?').bind(await pdHid(env,'K'+a))])}
      const rows=[];for(const a of OAEO){const q=await env.DB.prepare('SELECT v FROM cfg WHERE k=?').bind('aeonm:'+a).first();rows.push({a,nm:q?q.v:''})}return J({ok:1,rows})}
    if(p==='/api/admin/paymons'){await pdEns(env);const q=await env.DB.prepare("SELECT mon,ord,COUNT(DISTINCT nm) n,COUNT(DISTINCT CASE WHEN ds LIKE '%endra%' OR ds LIKE '%केंद्र%' OR ds LIKE '%के.प्र%' THEN nm END) kp,MAX(up) up,COUNT(DISTINCT kc) kcn,GROUP_CONCAT(DISTINCT kc) kcs FROM payd GROUP BY mon,ord ORDER BY ord DESC").all();return J({ok:1,rows:q.results||[]})}
    if(p==='/api/admin/paydel'){await pdEns(env);const mon=cl(b.mon,12);await env.DB.prepare('DELETE FROM payd WHERE mon=?').bind(mon).run();return J({ok:1})}
    if(p==='/api/admin/tinfoimport'){await slEnsure(env);const st=[];for(const x of (Array.isArray(b.rows)?b.rows:[]).slice(0,20)){const sh=cl(x.sh,20).toUpperCase().replace(/\s/g,'');if(!/^[A-Z0-9]{6,20}$/.test(sh)||!x.d||typeof x.d!=='object')continue;const d={};let n=0;for(const k of Object.keys(x.d)){if(n++>150)break;d[cl(k,80)]=cl(x.d[k],600)}const js=JSON.stringify(d);if(js.length>60000)continue;st.push(env.DB.prepare('INSERT INTO tch_info(shalarth,data,upd) VALUES(?,?,?) ON CONFLICT(shalarth) DO UPDATE SET data=excluded.data,upd=excluded.upd').bind(sh,js,istDay()))}if(st.length)await env.DB.batch(st);return J({ok:1,n:st.length})}
    if(p==='/api/admin/cenlist'){await slEnsure(env);return J({ok:1,rows:(await env.DB.prepare('SELECT code,COUNT(*) n FROM sch_center GROUP BY code').all()).results,cen:await cenAll(env)})}
    if(p==='/api/admin/formlist'){await slEnsure(env);return J({ok:1,rows:(await env.DB.prepare('SELECT f.udise,s.name sc,f.upd,f.by,f.submitted,LENGTH(f.data) sz FROM sch_form f LEFT JOIN schools s ON s.udise=f.udise ORDER BY f.upd DESC LIMIT 700').all()).results})}
    if(p==='/api/admin/formget'){await slEnsure(env);const us=(Array.isArray(b.udise)?b.udise:[b.udise]).map(u=>cl(u,11).replace(/\D/g,'')).filter(u=>u.length===11).slice(0,60);if(!us.length)return J({e:'bad'},400);const q=await env.DB.prepare('SELECT f.udise,s.name sc,f.data,f.upd,f.by,f.submitted FROM sch_form f LEFT JOIN schools s ON s.udise=f.udise WHERE f.udise IN ('+us.map(()=>'?').join(',')+')').bind(...us).all();return J({ok:1,rows:q.results})}
    if(p==='/api/admin/preqlist'){await slEnsure(env);await pqEns(env);const bq=(await env.DB.prepare("SELECT who,name,mobile,ts FROM pwq WHERE role='K' AND who='BEO'").all()).results.map(x=>({udise:'BEO',name:x.name,mobile:x.mobile,ts:new Date(x.ts+19800000).toISOString().slice(0,16).replace('T',' '),sc:'BEO (गटशिक्षणाधिकारी)'}));return J({ok:1,rows:bq.concat((await env.DB.prepare('SELECT r.udise,r.name,r.mobile,r.ts,s.name sc FROM pw_req r LEFT JOIN schools s ON s.udise=r.udise ORDER BY r.ts DESC LIMIT 200').all()).results)})}
    if(p==='/api/admin/cooknlist'){await pmEnsure(env);return J({ok:1,rows:(await env.DB.prepare("SELECT udise,MIN(sname) sname,COUNT(*) n FROM pm_cook WHERE udise LIKE 'N%' GROUP BY udise ORDER BY sname").all()).results})}
    if(p==='/api/admin/cookmap'){await pmEnsure(env);const f=cl(b.from,40),t2=cl(b.to,11).replace(/\D/g,'');if(!f||t2.length!==11)return J({e:'bad'},400);await env.DB.prepare('UPDATE OR REPLACE pm_cook SET udise=? WHERE udise=?').bind(t2,f).run();return J({ok:1})}
    if(p==='/api/admin/cookimport'){
      await pmEnsure(env);const st=[],dg=(s,n)=>cl(s,n).replace(/\D/g,'');
      for(const x of (Array.isArray(b.rows)?b.rows:[]).slice(0,50)){
        const sn=cl(x.sn,120);let ud=dg(x.u,11);if(ud.length!==11)ud=sn?'N'+sn.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,30):'';const nm=cl(x.name,80);if(!ud||nm.length<2)continue;
        const id='i'+nm.toUpperCase().replace(/[^A-Z0-9\u0900-\u097F]/g,'').slice(0,40);
        st.push(env.DB.prepare('INSERT INTO pm_cook(udise,id,name,role,gender,bank,ifsc,acct,aadhaar,addr,pin,upd,sname) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(udise,id) DO UPDATE SET name=excluded.name,gender=excluded.gender,bank=excluded.bank,ifsc=excluded.ifsc,acct=excluded.acct,aadhaar=excluded.aadhaar,addr=excluded.addr,pin=excluded.pin,upd=excluded.upd,sname=excluded.sname')
          .bind(ud,id,nm,'cook',['F','M'].includes(x.g)?x.g:'',cl(x.bank,60),cl(x.ifsc,15).toUpperCase(),dg(x.acct,20),dg(x.aad,12),cl(x.addr,200),dg(x.pin,6),istDay(),sn));
      }
      if(st.length)await env.DB.batch(st);
      return J({ok:1,n:st.length});
    }
    if(p==='/api/admin/ratesave'||p==='/api/admin/ratedel'){
      await pmEnsure(env);const d=cl(b.d,10);if(!dOk(d))return J({e:'bad'},400);
      if(p==='/api/admin/ratedel'){await env.DB.prepare('DELETE FROM pm_rate WHERE d=? AND (SELECT COUNT(*) FROM pm_rate)>1').bind(d).run();return J({ok:1})}
      const a=Math.round(parseFloat(b.r15)*100)/100,c=Math.round(parseFloat(b.r68)*100)/100;
      if(!(a>0&&a<1000&&c>0&&c<1000))return J({e:'bad'},400);
      await env.DB.prepare('INSERT INTO pm_rate(d,r15,r68) VALUES(?,?,?) ON CONFLICT(d) DO UPDATE SET r15=excluded.r15,r68=excluded.r68').bind(d,a,c).run();return J({ok:1});
    }
    if(p==='/api/admin/hallist'){await pmEnsure(env);return J({ok:1,rows:(await env.DB.prepare("SELECT id,d1,d2,name,type FROM hol WHERE dist='ALL' ORDER BY d1").all()).results||[]})}
    if(p==='/api/admin/hsave'||p==='/api/admin/hdel'){
      await pmEnsure(env);
      if(p==='/api/admin/hdel'){await env.DB.prepare('DELETE FROM hol WHERE id=?').bind(cl(b.id,40)).run();return J({ok:1})}
      const d1=cl(b.d1,10),d2=cl(b.d2,10),nm=cl(b.name,80),ty=['general','local','vacation','other'].includes(b.type)?b.type:'general';
      if(!dOk(d1)||(d2&&(!dOk(d2)||d2<d1))||!nm)return J({e:'bad'},400);
      const id=b.id?cl(b.id,40):'h'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
      await env.DB.prepare('INSERT INTO hol(id,d1,d2,name,type,dist) VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET d1=excluded.d1,d2=excluded.d2,name=excluded.name,type=excluded.type').bind(id,d1,d2||'',nm,ty,b.dist==='ALL'?'ALL':'2735').run();
      return J({ok:1,id});
    }
    if(p==='/api/admin/tlist'){
      await slEnsure(env);await tCols(env);const ts=(await env.DB.prepare("SELECT id,shalarth,name,mobile,udise,status,created,district,taluka,kendra,kcode FROM teachers WHERE status<>'ok' OR udise NOT IN (SELECT udise FROM schools) ORDER BY (status<>'ok') DESC,id DESC LIMIT 500").all()).results;
      const cs=await tcOf(env,ts);
      ts.forEach(x=>x.cl=cs.filter(c=>c.tid===x.id).map(c=>c.cls+c.div).join(', '));
      const n=await env.DB.prepare('SELECT COUNT(*) n FROM roster').first();
      return J({ok:1,rows:ts,roster:n.n});
    }
    if(p==='/api/admin/tfind'){
      // शिक्षक शोध (शालार्थ ID / नाव / मोबाईल) — शाळा बदलण्यासाठी
      const q=cl(b.q,60);if(q.length<3)return J({e:'short'},400);const lk='%'+q.replace(/[%_]/g,'')+'%';
      const ts=(await env.DB.prepare("SELECT t.id,t.shalarth,t.name,t.mobile,t.udise,t.status,s.name school FROM teachers t LEFT JOIN schools s ON s.udise=t.udise WHERE t.shalarth LIKE ? OR t.name LIKE ? OR t.mobile LIKE ? ORDER BY t.name LIMIT 12").bind(lk,lk,lk).all()).results;
      const cs=await tcOf(env,ts);
      ts.forEach(x=>x.cl=cs.filter(c=>c.tid===x.id).map(c=>c.cls+c.div).join(', '));
      return J({ok:1,rows:ts});
    }
    if(p==='/api/admin/tmove'){
      // प्रशासकाकडून शिक्षकाची शाळा बदल: जुन्या शाळेचे वर्ग निघतात; approve=1 असल्यास लगेच मंजूर (वापर सुरू)
      const id=parseInt(b.id)||0,u=cl(b.udise,11).replace(/\D/g,'');if(!id||u.length!==11)return J({e:'arg'},400);
      const t=await env.DB.prepare('SELECT id,udise,status FROM teachers WHERE id=?').bind(id).first();if(!t)return J({e:'nf'},404);
      const sc=await env.DB.prepare('SELECT name FROM schools WHERE udise=?').bind(u).first();
      if(!sc&&!b.force)return J({e:'noschool'},404);
      const st=b.approve?'ok':(u!==t.udise?'pending':t.status);
      await env.DB.batch([env.DB.prepare('UPDATE teachers SET udise=?,conf=1,status=?,fails=0 WHERE id=?').bind(u,st,id),env.DB.prepare('DELETE FROM tclasses WHERE tid=? AND udise<>?').bind(id,u)]);
      return J({ok:1,school:sc?sc.name:'',status:st,moved:u!==t.udise?1:0});
    }
    if(p==='/api/admin/tset'){
      const st=b.status==='ok'?'ok':b.status==='del'?'del':'pending',id=parseInt(b.id)||0;
      if(st==='del'){await env.DB.batch([env.DB.prepare('DELETE FROM tclasses WHERE tid=?').bind(id),env.DB.prepare('DELETE FROM teachers WHERE id=?').bind(id)]);}
      else await env.DB.prepare('UPDATE teachers SET status=?,fails=0 WHERE id=?').bind(st,id).run();
      return J({ok:1});
    }
    if(p==='/api/admin/simport'){
      const st=[];
      await slEnsure(env);for(const x of (Array.isArray(b.rows)?b.rows:[]).slice(0,100)){const u=cl(x.u,11).replace(/\D/g,''),n=cl(x.n,120),c=cl(x.c,12).toUpperCase();if(u.length===11&&n){st.push(env.DB.prepare('INSERT INTO schools(udise,name) VALUES(?,?) ON CONFLICT(udise) DO UPDATE SET name=excluded.name').bind(u,n));if(CEN[c])st.push(env.DB.prepare('INSERT OR REPLACE INTO sch_center(udise,code) VALUES(?,?)').bind(u,c))}}
      if(st.length)await env.DB.batch(st);
      return J({ok:1,n:st.length});
    }
    if(p==='/api/admin/timport'){try{
      await tCols(env);const salt=rnd(8),h=await hashPin('123456',salt),st=[],gs=[],gc={};let sk=0;
      for(const x of (Array.isArray(b.rows)?b.rows:[]).slice(0,25)){
        const sh=cl(x.sh,20).toUpperCase().replace(/\s/g,''),name=cl(x.name,60),mob=cl(x.mob,10).replace(/\D/g,'').slice(-10),udise=cl(x.udise,11).replace(/\D/g,'');
        if(!/^[A-Z0-9]{6,20}$/.test(sh)||name.length<2||!okMob(mob)||udise.length!==11){sk++;continue}
        st.push(env.DB.prepare("INSERT OR IGNORE INTO teachers(shalarth,name,mobile,udise,salt,pw,status) VALUES(?,?,?,?,?,?,'ok')").bind(sh,name,mob,udise,salt,h));
        const q=geoIn({district:x.d,taluka:x.t,kendra:x.k,kcode:x.kc});if(q.d&&q.t)gs.push(env.DB.prepare("UPDATE teachers SET district=?,taluka=?,kendra=?,kcode=? WHERE shalarth=? AND (district IS NULL OR district='')").bind(q.d,q.t,q.k,q.kc,sh));
      }
      let n=0;if(st.length){const rs=await env.DB.batch(st);rs.forEach(x=>{n+=x.meta.changes||0});if(gs.length)await env.DB.batch(gs)}
      return J({ok:1,n:n,sk:sk+st.length-n});
    }catch(e){return J({e:'err',m:String(e&&e.message||e).slice(0,200)},500)}}
    return imp(env,b.rows,null);
  }
  return null;
}

export default{
  async fetch(r,env){
    const u=new URL(r.url);
    if(/\.workers\.dev$/.test(u.hostname)&&u.pathname.startsWith('/api/'))return J({e:'moved',url:'https://abhyasmanch.in'},410);
    if(/^\/data\/(bootsox_|indhan_|kp\/)/.test(u.pathname))return new Response('Not found',{status:404});
    if(!u.pathname.startsWith('/api/'))return env.ASSETS.fetch(r);
    try{
      const p=u.pathname;
      if(p==='/api/ping')return J({ok:true});
      if(r.method!=='POST')return J({e:'method'},405);
      const xr=await ext(p,r,env);if(xr)return xr;
      if(p==='/api/admin/stats'||p==='/api/admin/list'){
        const b=await body(r),ip=r.headers.get('cf-connecting-ip')||'';
        const a=await env.DB.prepare("SELECT * FROM settings WHERE k='admin'").first().catch(()=>null);
        if(!a)return J({e:'noadmin'},503);
        const [salt,hh,fails,last]=a.v.split('|');
        if(+fails>=10&&Date.now()-(+last)<900000)return J({e:'locked'},429);
        if(await hashPin(String(b.key||''),salt)!==hh){await env.DB.prepare("UPDATE settings SET v=? WHERE k='admin'").bind([salt,hh,(+fails)+1,Date.now()].join('|')).run();return J({e:'bad'},401);}
        if(+fails)await env.DB.prepare("UPDATE settings SET v=? WHERE k='admin'").bind([salt,hh,0,0].join('|')).run();
        const q=async(sql,...a)=>(await env.DB.prepare(sql).bind(...a).all()).results;
        if(p==='/api/admin/list'){
          const w=[],a2=[];for(const f of ['district','taluka','kendra']){if(b[f]){w.push(f+'=?');a2.push(String(b[f]))}}
          return J({rows:await q('SELECT name,mobile,cls,med,district,taluka,kendra,school,school_udise,created,last_seen FROM students'+(w.length?' WHERE '+w.join(' AND '):'')+' ORDER BY id DESC LIMIT 1000',...a2)});
        }
        const one=async(sql)=>(await env.DB.prepare(sql).first());
        const sc=OC.get('admstats');if(sc&&sc.t>Date.now()&&!b.fresh)return J(sc.v);
        const sv=await (async()=>({
          tot:await one("SELECT COUNT(*) n,SUM(date(created)=date('now')) today,SUM(last_seen>=datetime('now','-1 day')) a1,SUM(last_seen>=datetime('now','-7 day')) a7 FROM students"),
          ev:await one("SELECT COUNT(*) n,SUM(ts>=datetime('now','-1 day')) d1 FROM usage"),
          dist:await q("SELECT district d,COUNT(*) n,SUM(last_seen>=datetime('now','-7 day')) a7 FROM students GROUP BY district ORDER BY n DESC"),
          tal:await q("SELECT district d,taluka t,COUNT(*) n FROM students GROUP BY district,taluka ORDER BY n DESC LIMIT 300"),
          ken:await q("SELECT district d,taluka t,kendra k,COUNT(*) n,SUM(last_seen>=datetime('now','-7 day')) a7 FROM students GROUP BY district,taluka,kendra ORDER BY n DESC LIMIT 500"),
          cls:await q("SELECT cls c,med m,COUNT(*) n FROM students GROUP BY cls,med ORDER BY cls,med"),
          top:await q("SELECT cls c,med m,subj s,COUNT(*) n FROM usage GROUP BY cls,med,subj ORDER BY n DESC LIMIT 25"),
          fb:await q("SELECT f.type t,f.text x,f.lesson l,f.ts ts,s.name n,s.school sc,s.taluka tk,s.cls c FROM feedback f LEFT JOIN students s ON s.id=f.sid ORDER BY f.id DESC LIMIT 50"),
          day:await q("SELECT date(ts) d,COUNT(*) n,COUNT(DISTINCT sid) u FROM usage WHERE ts>=datetime('now','-14 day') GROUP BY date(ts) ORDER BY d")
        }))();OC.set('admstats',{t:Date.now()+300000,v:sv});return J(sv);
      }
      if(p==='/api/hit'||p==='/api/visits'){
        try{await env.DB.prepare("CREATE TABLE IF NOT EXISTS vis(d TEXT,k TEXT,n INTEGER DEFAULT 0,PRIMARY KEY(d,k))").run()}catch(e){}
        const td=new Date(Date.now()+19800000).toISOString().slice(0,10);
        if(p==='/api/hit'){
          const b=await body(r).catch(()=>({}));
          const ks=['v'];if(b&&b.u)ks.push('u');
          const kind=String((b&&b.r)||'').replace(/[^a-z]/g,'').slice(0,8);if(kind)ks.push('r_'+kind);
          await env.DB.batch(ks.map(k=>env.DB.prepare("INSERT INTO vis(d,k,n) VALUES(?,?,1) ON CONFLICT(d,k) DO UPDATE SET n=n+1").bind(td,k)));
          OC.delete('vis');
        }
        const vc=OC.get('vis');if(vc&&vc.t>Date.now())return J(vc.v);
        const rows=(await env.DB.prepare("SELECT d,k,n FROM vis").all()).results;
        const v={ok:1,today:0,tu:0,week:0,month:0,total:0,tot_u:0,roles:{},day:[]};
        const w7=new Date(Date.now()+19800000-6*864e5).toISOString().slice(0,10),m30=new Date(Date.now()+19800000-29*864e5).toISOString().slice(0,10),dm={};
        for(const x of rows){
          if(x.k==='v'){v.total+=x.n;if(x.d===td)v.today=x.n;if(x.d>=w7)v.week+=x.n;if(x.d>=m30){v.month+=x.n;dm[x.d]=x.n}}
          else if(x.k==='u'){v.tot_u+=x.n;if(x.d===td)v.tu=x.n}
          else if(x.k.slice(0,2)==='r_'){v.roles[x.k.slice(2)]=(v.roles[x.k.slice(2)]||0)+x.n}
        }
        v.day=Object.keys(dm).sort().map(d=>[d,dm[d]]);
        OC.set('vis',{t:Date.now()+60000,v});return J(v);
      }
      if(p==='/api/register'){
        const b=await body(r);
        const mobile=cl(b.mobile,10),name=cl(b.name,60),pin=cl(b.pin,6);
        if(!okMob(mobile))return J({e:'mobile'},400);
        if(name.length<2)return J({e:'name'},400);
        if(!okPin(pin))return J({e:'pin'},400);
        if(!b.consent)return J({e:'consent'},400);
        const cls=parseInt(b.cls)||0,med=['kn','en'].includes(b.med)?b.med:'mr';
        if(cls<1||cls>10)return J({e:'cls'},400);
        let salt=rnd(8),h=null,key=mobile;
        const ex=await env.DB.prepare("SELECT * FROM students WHERE mobile=? OR mobile LIKE ? ORDER BY id").bind(mobile,mobile+'-%').all();
        if(ex.results.length){
          const f=ex.results[0];
          if(f.fails>=8)return J({e:'locked'},429);
          if(await hashPin(pin,f.salt)!==f.pin_hash)return J({e:'exists'},409);
          if(ex.results.some(x=>x.cls===cls&&x.med===med&&x.name.trim().toLowerCase()===name.toLowerCase()))return J({e:'dup'},409);
          if(ex.results.length>=6)return J({e:'many'},409);
          salt=f.salt;h=f.pin_hash;key=mobile+'-'+(ex.results.length+1);
        }else h=await hashPin(pin,salt);
        const tok=rnd(24),mobileFull=key;
        await env.DB.prepare('INSERT INTO students(mobile,name,cls,med,salt,pin_hash,district,taluka,kendra,school,school_udise,token,last_seen) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,CURRENT_TIMESTAMP)')
          .bind(mobileFull,name,cls,med,salt,h,cl(b.district,60),cl(b.taluka,60),cl(b.kendra,80),cl(b.school,100),cl(b.udise,11).replace(/\D/g,''),tok).run();
        return J({ok:1,token:tok,profile:{name,cls,med,mobile:mobileFull,district:cl(b.district,60),taluka:cl(b.taluka,60),kendra:cl(b.kendra,80),school:cl(b.school,100),udise:cl(b.udise,11)}});
      }
      if(p==='/api/login'){
        const b=await body(r),mobile=cl(b.mobile,10),pin=cl(b.pin,6);
        const rs=(await env.DB.prepare("SELECT * FROM students WHERE mobile=? OR mobile LIKE ? ORDER BY id").bind(mobile,mobile+'-%').all()).results;
        const s=rs[0];
        if(!s)return J({e:'bad'},401);
        await stLf(env);const now=Date.now();
        if(s.fails>=8&&now-(s.lf||0)<900000)return J({e:'locked'},429);
        if(await hashPin(pin,s.salt)!==s.pin_hash){await env.DB.prepare('UPDATE students SET fails=CASE WHEN fails>=8 AND ?-lf>=900000 THEN 1 ELSE fails+1 END,lf=? WHERE id=?').bind(now,now,s.id).run();return J({e:'bad'},401);}
        const pf=(x,t)=>({token:t,profile:{name:x.name,cls:x.cls,med:x.med,mobile:x.mobile,district:x.district,taluka:x.taluka,kendra:x.kendra,school:x.school,udise:x.school_udise}});
        const list=[];
        for(const x of rs){const t=rnd(24);await env.DB.prepare('UPDATE students SET fails=0,token=?,last_seen=CURRENT_TIMESTAMP WHERE id=?').bind(t,x.id).run();list.push(pf(x,t));}
        return J({ok:1,token:list[0].token,profile:list[0].profile,list});
      }
      if(p==='/api/event'){
        const s=await me(env,r);if(!s)return J({e:'auth'},401);
        const b=await body(r),ev=(Array.isArray(b.events)?b.events:[]).slice(0,50);
        const st=ev.map(x=>env.DB.prepare('INSERT INTO usage(sid,ev,cls,med,subj,lesson) VALUES(?,?,?,?,?,?)').bind(s.id,cl(x.ev,20),parseInt(x.cls)||null,cl(x.med,2),cl(x.subj,60),cl(x.lesson,20)));
        st.push(env.DB.prepare('UPDATE students SET last_seen=CURRENT_TIMESTAMP WHERE id=?').bind(s.id));
        await env.DB.batch(st);
        return J({ok:1});
      }
      if(p==='/api/feedback/old'){
        const b=await body(r),t=cl(b.text,800);if(t.length<3)return J({e:'text'},400);
        const n=await env.DB.prepare("SELECT COUNT(*) c FROM feedback WHERE sid=0 AND ts>=datetime('now','-1 day')").first();
        if(n&&n.c>=100)return J({e:'many'},429);
        await env.DB.prepare('INSERT INTO feedback(sid,type,text,cls,lesson) VALUES(0,?,?,?,?)').bind(cl(b.type,20),'['+cl(b.name,40)+'] '+t,cl(b.cls,3),cl(b.lesson,80)).run();
        return J({ok:1});
      }
      if(p==='/api/feedback'){
        const s=await me(env,r);if(!s)return J({e:'auth'},401);
        const b=await body(r),t=cl(b.text,800);if(t.length<3)return J({e:'text'},400);
        const n=await env.DB.prepare("SELECT COUNT(*) c FROM feedback WHERE sid=? AND ts>=datetime('now','-1 day')").bind(s.id).first();
        if(n&&n.c>=10)return J({e:'many'},429);
        await env.DB.prepare('INSERT INTO feedback(sid,type,text,cls,lesson) VALUES(?,?,?,?,?)').bind(s.id,cl(b.type,20),t,s.cls,cl(b.lesson,80)).run();
        return J({ok:1});
      }
      if(p==='/api/me'){const s=await me(env,r);return s?J({ok:1,profile:s}):J({e:'auth'},401);}
      return J({e:'nf'},404);
    }catch(e){return J({e:'server'},500);}
  }
};
