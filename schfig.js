/* schfig.js — शिष्यवृत्ती (इ. ४ थी) बुद्धिमत्ता: आकृती-प्रश्न जनरेटर (SVG). प्रत्येक वेळी नवीन आकृती व नवे प्रश्न; उत्तर कोडनेच काढल्याने अचूक.
   वापर: SCHFIG.make(इयत्ता, विषय, घटक, उपघटक, n) → प्रश्नांची यादी ([] असल्यास त्या उपघटकासाठी जनरेटर नाही). SCHFIG.demo(key) → शिकवण पानावरील चित्र. */
(function(){
var INK='#1e293b',FILL='#4f46e5',GR='#94a3b8';
function R(n){return Math.floor(Math.random()*n)}
function pick(a){return a[R(a.length)]}
function shuf(a){a=a.slice();for(var j=a.length-1;j>0;j--){var r=R(j+1),t=a[j];a[j]=a[r];a[r]=t}return a}
function md(n){return String(n).replace(/\d/g,function(x){return '०१२३४५६७८९'.charAt(x)})}
function C2(n){return n*(n-1)/2}
function svgQ(w,h,inner,mx){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" width="100%" style="max-width:'+(mx||w)+'px;height:auto" role="img">'+inner+'</svg>'}
function svgO(inner,s){s=s||72;return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="'+s+'" height="'+s+'"><rect x="1" y="1" width="62" height="62" rx="8" fill="#fff" stroke="#cbd5e1"/>'+inner+'</svg>'}
function T(x,y,s,txt,fill,anchor,w){return '<text x="'+x+'" y="'+y+'" font-size="'+s+'" fill="'+(fill||INK)+'" text-anchor="'+(anchor||'middle')+'" font-family="sans-serif"'+(w?' font-weight="'+w+'"':'')+'>'+txt+'</text>'}

/* ---------- आदिम घटक (primitives) ---------- */
function rp(p){
 if(p.t==='t')return '<g transform="translate('+p.x+' '+p.y+') scale('+(p.fx?-1:1)+' '+(p.fy?-1:1)+')"><text x="0" y="0" font-size="'+p.fs+'" font-weight="700" font-family="Arial,Helvetica,sans-serif" text-anchor="middle" dominant-baseline="central" fill="'+INK+'">'+p.s+'\u2060</text></g>';
 if(p.t==='r')return '<rect x="'+p.x+'" y="'+p.y+'" width="'+p.w+'" height="'+p.h+'" fill="'+(p.f||'none')+'" shape-rendering="crispEdges"'+(p.f?'':' stroke="'+INK+'" stroke-width="3"')+'/>';
 if(p.t==='l')return '<line x1="'+p.x1+'" y1="'+p.y1+'" x2="'+p.x2+'" y2="'+p.y2+'" stroke="'+INK+'" stroke-width="5" stroke-linecap="round"/>';
 if(p.t==='p')return '<polygon points="'+p.pts.map(function(q){return q[0]+','+q[1]}).join(' ')+'" fill="'+(p.f||'none')+'" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round"/>';
 return '<circle cx="'+p.x+'" cy="'+p.y+'" r="'+p.r+'" fill="'+(p.f||'none')+'"'+(p.f?'':' stroke="'+INK+'" stroke-width="3"')+'/>'}
function grp(P,x,y,s){return '<g transform="translate('+x+' '+y+') scale('+s+')">'+P.map(rp).join('')+'</g>'}
function tf(P,m,W,H){W=W||100;H=H||100;var fx=m==='h'||m==='r',fy=m==='v'||m==='r';
 var X=function(x){return fx?W-x:x},Y=function(y){return fy?H-y:y};
 return P.map(function(p){
  if(p.t==='t')return {t:'t',s:p.s,fs:p.fs,x:X(p.x),y:Y(p.y),fx:(fx?1:0)^(p.fx?1:0),fy:(fy?1:0)^(p.fy?1:0)};
  if(p.t==='r')return {t:'r',x:fx?W-p.x-p.w:p.x,y:fy?H-p.y-p.h:p.y,w:p.w,h:p.h,f:p.f};
  if(p.t==='l')return {t:'l',x1:X(p.x1),y1:Y(p.y1),x2:X(p.x2),y2:Y(p.y2)};
  if(p.t==='p')return {t:'p',pts:p.pts.map(function(q){return [X(q[0]),Y(q[1])]}),f:p.f};
  return {t:'c',x:X(p.x),y:Y(p.y),r:p.r,f:p.f}})}
function rd(v){return Math.round(v*100)/100}
function tkey(p){var rows=[];for(var y=0;y<7;y++){var r='';p.s.split('').forEach(function(ch,i){r+=GL[ch][y]+(i<p.s.length-1?'.':'')});rows.push(r)}if(p.fx)rows=rows.map(function(r){return r.split('').reverse().join('')});if(p.fy)rows.reverse();return 't'+rows.join('/')}
function canon(P){return P.map(function(p){
  if(p.t==='t')return tkey(p);
  if(p.t==='r')return 'r'+rd(p.x)+','+rd(p.y)+','+rd(p.w)+','+rd(p.h)+(p.f||'');
  if(p.t==='l'){var a=rd(p.x1)+','+rd(p.y1),b=rd(p.x2)+','+rd(p.y2);return 'l'+(a<b?a+'|'+b:b+'|'+a)}
  if(p.t==='p')return 'p'+p.pts.map(function(q){return rd(q[0])+','+rd(q[1])}).sort().join('|')+(p.f||'');
  return 'c'+rd(p.x)+','+rd(p.y)+','+rd(p.r)+(p.f||'')}).sort().join(';')}
function distinct4(P){var s={};['i','h','v','r'].forEach(function(m){s[canon(tf(P,m))]=1});return Object.keys(s).length===4}

/* ---------- 5×7 अक्षर/अंक नकाशे ---------- */
var GL={
'2':['.###.','#...#','....#','...#.','..#..','.#...','#####'],
'3':['.###.','#...#','....#','..##.','....#','#...#','.###.'],
'4':['...#.','..##.','.#.#.','#..#.','#####','...#.','...#.'],
'5':['#####','#....','####.','....#','....#','#...#','.###.'],
'6':['..##.','.#...','#....','####.','#...#','#...#','.###.'],
'7':['#####','....#','...#.','..#..','.#...','.#...','.#...'],
'9':['.###.','#...#','#...#','.####','....#','...#.','.##..'],
'F':['#####','#....','#....','####.','#....','#....','#....'],
'G':['.###.','#...#','#....','#.###','#...#','#...#','.###.'],
'J':['..###','...#.','...#.','...#.','...#.','#..#.','.##..'],
'K':['#...#','#..#.','#.#..','##...','#.#..','#..#.','#...#'],
'L':['#....','#....','#....','#....','#....','#....','#####'],
'P':['####.','#...#','#...#','####.','#....','#....','#....'],
'Q':['.###.','#...#','#...#','#...#','#.#.#','#..#.','.##.#'],
'R':['####.','#...#','#...#','####.','#.#..','#..#.','#...#'],
'S':['.####','#....','#....','.###.','....#','....#','####.'],
'0':['.###.','#...#','#..##','#.#.#','##..#','#...#','.###.'],
'1':['..#..','.##..','..#..','..#..','..#..','..#..','.###.'],
'8':['.###.','#...#','#...#','.###.','#...#','#...#','.###.'],
'A':['.###.','#...#','#...#','#####','#...#','#...#','#...#'],
'B':['####.','#...#','#...#','####.','#...#','#...#','####.'],
'C':['.###.','#...#','#....','#....','#....','#...#','.###.'],
'D':['####.','#...#','#...#','#...#','#...#','#...#','####.'],
'E':['#####','#....','#....','####.','#....','#....','#####'],
'H':['#...#','#...#','#...#','#####','#...#','#...#','#...#'],
'M':['#...#','##.##','#.#.#','#.#.#','#...#','#...#','#...#'],
'N':['#...#','##..#','#.#.#','#..##','#...#','#...#','#...#'],
'T':['#####','..#..','..#..','..#..','..#..','..#..','..#..'],
'U':['#...#','#...#','#...#','#...#','#...#','#...#','.###.'],
'V':['#...#','#...#','#...#','#...#','#...#','.#.#.','..#..'],
'W':['#...#','#...#','#...#','#.#.#','#.#.#','##.##','#...#'],
'X':['#...#','#...#','.#.#.','..#..','.#.#.','#...#','#...#'],
'Y':['#...#','#...#','.#.#.','..#..','..#..','..#..','..#..'],
'Z':['#####','....#','...#.','..#..','.#...','#....','#####']};
function bmp(rows){var P=[];rows.forEach(function(r,y){for(var x=0;x<r.length;x++)if(r[x]==='#')P.push({t:'r',x:20+x*12,y:8+y*12,w:12,h:12,f:INK})});return P}
function bmpS(str){var n=str.length,P=[{t:'t',s:str,fs:n===1?78:n===2?56:40,x:50,y:54,fx:0,fy:0}];P.s=str;return P}
var LET='ABCDEFGHJKLMNPQRSTUVWXYZ'.split(''),DIG='0123456789'.split('');
function figGlyph(kind){for(var t=0;t<600;t++){var n=pick([1,2,2,2,3,3]),pool=kind==='digit'?DIG:LET,st='',mixed=kind==='letter'&&R(4)===0;
  for(var i=0;i<n;i++){var ch=mixed&&i%2===1?pick(DIG):pick(pool);if(st&&st.charAt(st.length-1)===ch)ch=pick(pool);st+=ch}
  if(kind==='digit'&&st.charAt(0)==='0'&&n>1)continue;
  var P=bmpS(st);if(distinct4(P)){P.mixed=mixed&&/\d/.test(st);return P}}
 return bmpS(kind==='digit'?'25':'FR')}
function figCells(){for(var t=0;t<400;t++){var n=5+R(3),cs=[[R(4),R(4)]],k;
  while(cs.length<n){var c=pick(cs),d=pick([[1,0],[-1,0],[0,1],[0,-1]]),x=c[0]+d[0],y=c[1]+d[1];if(x<0||y<0||x>3||y>3)continue;if(cs.some(function(q){return q[0]===x&&q[1]===y}))continue;cs.push([x,y])}
  var P=cs.map(function(q){return {t:'r',x:6+q[0]*22,y:6+q[1]*22,w:22,h:22,f:INK}});if(distinct4(P))return P}
 return bmp(GL['F'])}
function figPoly(){var X=[14,38,62,86];for(var t=0;t<400;t++){var cx=R(4),cy=R(4),vis=[cx+','+cy],P=[],n=4+R(2),ok=true,x=cx,y=cy;
  for(var i=0;i<n;i++){var opts=[];for(var dx=-1;dx<=1;dx++)for(var dy=-1;dy<=1;dy++){if(!dx&&!dy)continue;var nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>3||ny>3)continue;if(vis.indexOf(nx+','+ny)>=0)continue;opts.push([nx,ny])}
   if(!opts.length){ok=false;break}var o=pick(opts);P.push({t:'l',x1:X[x],y1:X[y],x2:X[o[0]],y2:X[o[1]]});vis.push(o[0]+','+o[1]);x=o[0];y=o[1]}
  if(!ok)continue;P.push({t:'c',x:X[cx],y:X[cy],r:7,f:FILL});if(distinct4(P))return P}
 return bmp(GL['F'])}
function genFig(kind){return kind==='digit'||kind==='letter'?figGlyph(kind):(R(2)?figCells():figPoly())}

/* ---------- आकार काढणे ---------- */
var SN={circle:'वर्तुळ',square:'चौरस',tri:'त्रिकोण',pent:'पंचकोन',hex:'षटकोन',star:'तारा'};
function reg(n,cx,cy,r,rot){var a=[];for(var i=0;i<n;i++){var t=(-90+(rot||0)+360*i/n)*Math.PI/180;a.push([rd(cx+r*Math.cos(t)),rd(cy+r*Math.sin(t))])}return a}
function starPts(cx,cy,r){var a=[];for(var i=0;i<10;i++){var t=(-90+36*i)*Math.PI/180,q=i%2?r*.45:r;a.push([rd(cx+q*Math.cos(t)),rd(cy+q*Math.sin(t))])}return a}
function shp(k,cx,cy,r,fill,rot){var f=fill?FILL:'none',st=' fill="'+f+'" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round"';
 var pl=function(p){return '<polygon points="'+p.map(function(q){return q[0]+','+q[1]}).join(' ')+'"'+st+'/>'};
 if(k==='circle')return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'"'+st+'/>';
 if(k==='square'){var s=r*.85;return '<rect x="'+rd(cx-s)+'" y="'+rd(cy-s)+'" width="'+rd(2*s)+'" height="'+rd(2*s)+'"'+st+'/>'}
 if(k==='tri')return pl(reg(3,cx,cy+r*.12,r*1.05,rot));
 if(k==='pent')return pl(reg(5,cx,cy,r,rot));
 if(k==='hex')return pl(reg(6,cx,cy,r,rot));
 return pl(starPts(cx,cy,r))}
function tile(inner,x,s,q){s=s||60;var k=s/60;return '<g transform="translate('+x+' 3) scale('+k+')"><rect x="1" y="1" width="58" height="58" rx="6" fill="#fff" stroke="'+(q?'#4f46e5':GR)+'" stroke-width="2"'+(q?' stroke-dasharray="5 3"':'')+'/>'+(q?T(30,42,32,'?','#4f46e5','middle',700):inner)+'</g>'}
function optS(inner){return svgO(inner)}
var ARROW='<polygon points="30,7 46,27 36,27 36,51 24,51 24,27 14,27" fill="'+FILL+'" stroke="'+INK+'" stroke-width="2.5" stroke-linejoin="round"/>';
function arrowAt(deg){return '<g transform="rotate('+deg+' 30 30)">'+ARROW+'</g>'}
function dotsIn(n){var pos=[[15,15],[30,15],[45,15],[15,30],[30,30],[45,30],[15,45],[30,45],[45,45]],h='';for(var i=0;i<n;i++)h+='<circle cx="'+pos[i][0]+'" cy="'+pos[i][1]+'" r="5.5" fill="'+FILL+'"/>';return h}
function numOpts(ans,extra){var set=[ans],c=(extra||[]).concat([ans-1,ans+1,ans+2,ans-2,ans+3,ans-3,ans*2]);c=shuf(c);
 for(var i=0;i<c.length&&set.length<4;i++)if(c[i]>0&&set.indexOf(c[i])<0)set.push(c[i]);
 for(var z=ans+4;set.length<4;z++)if(set.indexOf(z)<0)set.push(z);
 set=shuf(set);return {o:set.map(md),a:set.indexOf(ans)}}
function mk(c,q,f,opts,a,e){return {i:'GEN',c:c,q:q,f:f||'',o:opts,a:a,e:e||'',g:1}}

/* ---------- १) जलप्रतिबिंब / आरशातील प्रतिमा ---------- */
function reflQ(mode,kind){var c=mode==='v'?'जलप्रतिबिंब':'आरशातील प्रतिमा',P=genFig(kind),what=kind==='digit'?'अंकांची':kind==='letter'?(P.mixed?'अक्षर-अंकांची':'अक्षरांची'):'आकृतीची',f;
 if(mode==='h'){var left=R(2);
  f=svgQ(250,130,left?'<rect x="92" y="6" width="8" height="118" fill="#cbd5e1"/><line x1="100" y1="6" x2="100" y2="124" stroke="#475569" stroke-width="3"/>'+T(96,128,10,'आरसा','#475569','end')+grp(P,125,15,1):grp(P,25,15,1)+'<rect x="150" y="6" width="8" height="118" fill="#cbd5e1"/><line x1="150" y1="6" x2="150" y2="124" stroke="#475569" stroke-width="3"/>'+T(158,128,10,'आरसा','#475569','start'),260);
  var qt='खालील '+what+' आरशातील प्रतिमा कोणती? (आरसा आकृतीच्या '+(left?'डाव्या':'उजव्या')+' बाजूला उभा आहे.)'}
 else{f=svgQ(200,175,grp(P,50,6,1)+'<rect x="0" y="112" width="200" height="58" fill="#bfdbfe"/><path d="M0 112 q10 -7 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke="#2563eb" stroke-width="2.5"/>'+T(100,150,13,'पाणी','#1d4ed8','middle',700),230);
  var qt='खालील '+what+' पाण्यातील प्रतिमा (जलप्रतिबिंब) कोणती? (आकृती पाण्याच्या वर आहे.)'}
 var ms=shuf(['i','h','v','r']),opts=ms.map(function(m){return optS(grp(tf(P,m),2,2,.6))}),a=ms.indexOf(mode);
 return mk(c,qt,f,opts,a,mode==='h'?'आरशात डावी-उजवी बाजू बदलते (अक्षर/आकृती उलटी दिसते); वर-खाली तसेच राहते.':'पाण्यातील प्रतिमेत वर-खाली बदलते (आकृती उलटी होते); डावी-उजवी बाजू तशीच राहते.')}

/* ---------- २) आकृत्यांची मालिका ---------- */
function seqQ(){var T0=R(6),inner=[],ans,optsIn,a,e,shown;
 if(T0===0){var cw=R(2)?1:-1,s0=R(4),n=3+R(2),pos=[[10,10],[30,10],[30,30],[10,30]],st=function(k){var h='';for(var i=0;i<4;i++)h+='<rect x="'+pos[i][0]+'" y="'+pos[i][1]+'" width="20" height="20" fill="'+(i===((k%4)+4)%4?FILL:'#fff')+'" stroke="'+INK+'" stroke-width="2"/>';return h};
  for(var i=0;i<n;i++)inner.push(st(s0+cw*i));ans=st(s0+cw*n);optsIn=[0,1,2,3].map(st);e='रंगवलेला भाग दर वेळी एक कोपरा '+(cw>0?'घड्याळाच्या काट्यांच्या दिशेने':'घड्याळाच्या काट्यांच्या उलट दिशेने')+' सरकतो.'}
 else if(T0===1){var d=R(2)?90:-90,s1=R(4),n1=3+R(2),st1=function(k){return arrowAt(((((d>0?1:-1)*k+s1)%4+4)%4)*90)};
  for(var j=0;j<n1;j++)inner.push(st1(j));ans=st1(n1);optsIn=[0,1,2,3].map(function(z){return arrowAt(z*90)});e='बाण दर वेळी ९०° '+(d>0?'उजवीकडे (घड्याळाच्या दिशेने)':'डावीकडे (घड्याळाच्या उलट दिशेने)')+' फिरतो.'}
 else if(T0===2){var inc=R(2),sp=1+R(2),a0=inc?1+R(3):9-R(3),sgn=inc?1:-1;
  for(var k=0;k<3;k++)inner.push(dotsIn(a0+sgn*sp*k));var an=a0+sgn*sp*3;if(an<1||an>9){return seqQ()}
  ans=dotsIn(an);var cs=[1,2,3,4,5,6,7,8,9].filter(function(v){return v!==an}).sort(function(u,v){return Math.abs(u-an)-Math.abs(v-an)||R(3)-1}).slice(0,3);cs.push(an);optsIn=cs.map(dotsIn);
  e='ठिपके दर वेळी '+md(sp)+' ने '+(inc?'वाढतात':'कमी होतात')+'.'}
 else if(T0===3){var up=R(2),sq=up?[3,4,5]:[6,5,4],nx=up?6:3,oc=up?[4,5,6,7]:[3,4,5,6],ps=function(n){return '<polygon points="'+reg(n,30,31,22).map(function(q){return q.join(',')}).join(' ')+'" fill="#e0e7ff" stroke="'+INK+'" stroke-width="2.5" stroke-linejoin="round"/>'};
  sq.forEach(function(n){inner.push(ps(n))});ans=ps(nx);optsIn=oc.map(ps);e='बाजूंची संख्या दर वेळी १ ने '+(up?'वाढते':'कमी होते')+' (त्रिकोण, चौकोन, पंचकोन … ).'}
 else if(T0===4){var L=2+R(2),ks=shuf(['circle','square','tri','pent','star']),fl=R(2),sh=ks.slice(0,L),dr=function(k){return shp(k,30,31,19,fl)};
  for(var q=0;q<5;q++)inner.push(dr(sh[q%L]));ans=dr(sh[5%L]);optsIn=shuf(ks.slice(0,4)).map(dr);if(optsIn.indexOf(ans)<0)optsIn[0]=ans;e='आकार ठराविक क्रमाने ('+sh.map(function(k){return SN[k]}).join(', ')+') पुन्हा पुन्हा येतात.'}
 else{var big=R(2),r0=big?6:22,stp=big?4:-4,ci=function(r){return '<circle cx="30" cy="31" r="'+r+'" fill="#e0e7ff" stroke="'+INK+'" stroke-width="2.5"/>'};
  for(var w=0;w<3;w++)inner.push(ci(r0+stp*w));var rn=r0+stp*3,ro=[rn-8,rn-4,rn+4,rn+8].filter(function(v){return v>=3&&v<=27}).sort(function(u,v){return Math.abs(u-rn)-Math.abs(v-rn)}).slice(0,3);ro.push(rn);ans=ci(rn);optsIn=ro.map(ci);e='वर्तुळ दर वेळी '+(big?'मोठे':'लहान')+' होत जाते.'}
 shown=inner.length;var oi=optsIn.map(function(x,ix){return ix}),ord=shuf(oi);
 var correct=optsIn.indexOf(ans);if(correct<0){optsIn[0]=ans;correct=0}
 var opts=ord.map(function(ix){return optS(optsIn[ix])}),ai=ord.indexOf(correct),ts=Math.min(60,Math.floor(300/(shown+1))),gap=ts+4,W=gap*(shown+1)+4;
 var f=svgQ(W,ts+6,inner.map(function(x,i){return tile(x,4+i*gap,ts)}).join('')+tile('',4+shown*gap,ts,1),W+20);
 return mk('आकृत्यांची मालिका','खालील आकृत्यांची मालिका पाहा. प्रश्नचिन्हाच्या जागी कोणती आकृती येईल?',f,opts,ai,e)}

/* ---------- ३) वेगळी आकृती (वर्गीकरण), गटाशी जुळणारी आकृती ---------- */
function itemSvg(it){if(it.cnt!=null)return dotsIn(it.cnt);return shp(it.s,30,31,it.big?21:11,it.fill)}
function oddQ(){var dim=pick(['shape','fill','size','count']),sh=pick(['circle','square','tri','pent','star']),ks=Object.keys(SN),it=[],oi=R(4),i,e,A,B;
 if(dim==='shape'){A=sh;B=pick(ks.filter(function(k){return k!==A}));var fl=R(2);for(i=0;i<4;i++)it.push({s:i===oi?B:A,fill:fl,big:1});e='तीन आकृत्या '+SN[A]+' आहेत, ही '+SN[B]+' आहे म्हणून वेगळी.'}
 else if(dim==='fill'){var fl2=R(2);for(i=0;i<4;i++)it.push({s:sh,fill:i===oi?1-fl2:fl2,big:1});e='तीन आकृत्या '+(fl2?'रंगवलेल्या':'रिकाम्या')+' आहेत, ही '+(fl2?'रिकामी':'रंगवलेली')+' आहे म्हणून वेगळी.'}
 else if(dim==='size'){var bg=R(2),fl3=R(2);for(i=0;i<4;i++)it.push({s:sh,fill:fl3,big:i===oi?1-bg:bg});e='तीन आकृत्या '+(bg?'मोठ्या':'लहान')+' आहेत, ही '+(bg?'लहान':'मोठी')+' आहे म्हणून वेगळी.'}
 else{var n=2+R(4),o2=n+(R(2)?1:-1);if(o2<1)o2=n+1;for(i=0;i<4;i++)it.push({cnt:i===oi?o2:n});e='तीन चौकोनांत '+md(n)+' ठिपके आहेत, ही '+md(o2)+' ठिपक्यांची आहे म्हणून वेगळी.'}
 return mk('वेगळी आकृती','खालीलपैकी वेगळी आकृती कोणती?','',it.map(function(x){return optS(itemSvg(x))}),oi,e)}
function groupQ(){var byShape=R(2),ks=Object.keys(SN),grp3=[],opts=[],a=R(4),e,i;
 if(byShape){var X=pick(ks),Y=shuf(ks.filter(function(k){return k!==X})).slice(0,3),fs=shuf([0,1,R(2)]);for(i=0;i<3;i++)grp3.push({s:X,fill:fs[i],big:R(2)});
  var yi=0;for(i=0;i<4;i++)opts.push(i===a?{s:X,fill:R(2),big:R(2)}:{s:Y[yi++],fill:R(2),big:R(2)});e='गटातील तिन्ही आकृत्या '+SN[X]+' आहेत. त्यामुळे '+SN[X]+' हीच आकृती गटात बसते.'}
 else{var sh3=shuf(ks).slice(0,3),f=R(2);for(i=0;i<3;i++)grp3.push({s:sh3[i],fill:f,big:1});var rest=shuf(ks);for(i=0;i<4;i++)opts.push({s:rest[i],fill:i===a?f:1-f,big:1});e='गटातील तिन्ही आकृत्या '+(f?'रंगवलेल्या':'रिकाम्या')+' आहेत. त्यामुळे '+(f?'रंगवलेली':'रिकामी')+' आकृती गटात बसते.'}
 var fsv=svgQ(200,66,grp3.map(function(x,i){return tile(itemSvg(x),4+i*64,60)}).join(''),260);
 return mk('गटाशी जुळणारी आकृती','वरील आकृत्यांच्या गटात बसणारी आकृती कोणती?',fsv,opts.map(function(x){return optS(itemSvg(x))}),a,e)}

/* ---------- ४) समसंबंध (आकृत्या) ---------- */
function analQ(){var rel=pick(['fill','size','rot']),ks=Object.keys(SN),e,A,Bn,Cn,Dn,opts,a,w=function(){return 1},
 W=4+60+14+60+28+60+14+60+4,mkrow=function(a1,b1,c1){return svgQ(W,66,tile(a1,4,60)+'<path d="M68 33h10m-4 -4l4 4l-4 4" fill="none" stroke="#475569" stroke-width="2.5"/>'+tile(b1,78,60)+'<line x1="148" y1="6" x2="148" y2="60" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="3 3"/>'+tile(c1,162,60)+'<path d="M226 33h10m-4 -4l4 4l-4 4" fill="none" stroke="#475569" stroke-width="2.5"/>'+tile('',240,60,1),310)};
 if(rel==='rot'){var dl=pick([90,180,270]),a0=R(4)*90,c0=((a0/90+1+R(3))%4)*90;var ord=shuf([0,90,180,270]),b0=(a0+dl)%360,ans=(c0+dl)%360;
  var nm={90:'९०° उजवीकडे (घड्याळाच्या दिशेने)',180:'१८०° (उलटी)',270:'९०° डावीकडे (घड्याळाच्या उलट दिशेने)'};
  return mk('समसंबंध (आकृत्या)','पहिल्या जोडीतील संबंध ओळखा आणि त्याच संबंधाने दुसऱ्या जोडीतील प्रश्नचिन्हाची आकृती निवडा.',mkrow(arrowAt(a0),arrowAt(b0),arrowAt(c0)),ord.map(function(d){return optS(arrowAt(d))}),ord.indexOf(ans),'पहिल्या आकृतीला '+nm[dl]+' फिरवले की दुसरी आकृती मिळते. तसेच तिसरीला फिरवल्यावर उत्तर मिळते.')}
 var X=pick(ks),Y=pick(ks.filter(function(k){return k!==X})),Z=X;
 if(rel==='fill'){var f=function(k,fl){return shp(k,30,31,21,fl)};opts=shuf([[Y,1],[Y,0],[Z,1],[Z,0]]);
  var idx=-1;opts.forEach(function(o,i){if(o[0]===Y&&o[1]===1)idx=i});
  return mk('समसंबंध (आकृत्या)','पहिल्या जोडीतील संबंध ओळखा आणि त्याच संबंधाने दुसऱ्या जोडीतील प्रश्नचिन्हाची आकृती निवडा.',mkrow(f(X,0),f(X,1),f(Y,0)),opts.map(function(o){return optS(f(o[0],o[1]))}),idx,'रिकामी आकृती रंगवलेली होते. म्हणून '+SN[Y]+' रंगवलेली येईल.')}
 var g=function(k,b){return shp(k,30,31,b?22:11,0)};opts=shuf([[Y,1],[Y,0],[Z,1],[Z,0]]);var id2=-1;opts.forEach(function(o,i){if(o[0]===Y&&o[1]===1)id2=i});
 return mk('समसंबंध (आकृत्या)','पहिल्या जोडीतील संबंध ओळखा आणि त्याच संबंधाने दुसऱ्या जोडीतील प्रश्नचिन्हाची आकृती निवडा.',mkrow(g(X,0),g(X,1),g(Y,0)),opts.map(function(o){return optS(g(o[0],o[1]))}),id2,'लहान आकृती मोठी होते. म्हणून '+SN[Y]+' मोठी येईल.')}

/* ---------- ५) समान पद (फिरवलेली आकृती) ---------- */
function cellsP(cs){return cs.map(function(q){return {t:'r',x:6+q[0]*22,y:6+q[1]*22,w:22,h:22,f:INK}})}
function cK(cs){return cs.map(function(q){return q[0]+','+q[1]}).sort().join('|')}
function rotC(cs){return cs.map(function(q){return [3-q[1],q[0]]})}
function flipC(cs){return cs.map(function(q){return [3-q[0],q[1]]})}
/* ---------- हुबेहूब (तंतोतंत जुळणारी) आकृती: खूण/जागा/बाण/अक्षर थोडे वेगळे असलेले पर्याय ---------- */
var XO={circle:'<circle cx="30" cy="30" r="24" fill="none" stroke="'+INK+'" stroke-width="3"/>',square:'<rect x="7" y="7" width="46" height="46" fill="none" stroke="'+INK+'" stroke-width="3"/>',tri:'<polygon points="30,7 54,52 6,52" fill="none" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round"/>',pent:'<polygon points="30,6 54,24 45,52 15,52 6,24" fill="none" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round"/>'};
var XP={circle:{c:[30,30],t:[30,17],b:[30,43],l:[17,30],r:[43,30]},square:{c:[30,30],t:[30,18],b:[30,42],l:[18,30],r:[42,30]},tri:{c:[30,38],t:[30,28],b:[30,45],l:[22,45],r:[38,45]},pent:{c:[30,32],t:[30,22],b:[30,44],l:[20,34],r:[40,34]}};
var XT=['dot','blk','ring','sq'],XD=['none','v','h','d'];
function xInner(t,x,y){return t==='dot'?'<circle cx="'+x+'" cy="'+y+'" r="5" fill="'+FILL+'"/>':t==='blk'?'<circle cx="'+x+'" cy="'+y+'" r="4.5" fill="'+INK+'"/>':t==='ring'?'<circle cx="'+x+'" cy="'+y+'" r="5" fill="#fff" stroke="'+INK+'" stroke-width="2.4"/>':'<rect x="'+(x-5)+'" y="'+(y-5)+'" width="10" height="10" fill="'+FILL+'"/>'}
function xDiv(d,o){if(d==='none'||o==='tri'||o==='pent')return '';var a=o==='circle'?24:23,l='stroke="'+INK+'" stroke-width="2.4"';return d==='v'?'<line x1="30" y1="'+(30-a)+'" x2="30" y2="'+(30+a)+'" '+l+'/>':d==='h'?'<line x1="'+(30-a)+'" y1="30" x2="'+(30+a)+'" y2="30" '+l+'/>':'<line x1="'+(o==='circle'?13:7)+'" y1="'+(o==='circle'?13:7)+'" x2="'+(o==='circle'?47:53)+'" y2="'+(o==='circle'?47:53)+'" '+l+'/>'}
function xDraw(sp){var q=XP[sp.o][sp.p];return XO[sp.o]+xDiv(sp.d,sp.o)+xInner(sp.t,q[0],q[1])}
function xKey(sp){return [sp.o,sp.t,sp.p,sp.d].join('|')}
function xMut(sp){var m=[],k;['t','p','d','o'].forEach(function(a){var vals=a==='t'?XT:a==='p'?['c','t','b','l','r']:a==='d'?XD:['circle','square','tri','pent'];vals.forEach(function(v){if(v===sp[a])return;var n={o:sp.o,t:sp.t,p:sp.p,d:sp.d};n[a]=v;if((n.o==='tri'||n.o==='pent')&&n.d!=='none')return;if(n.d!=='none'&&n.p==='c'&&n.t!=='ring'&&n.d!=='d')return;m.push({sp:n,a:a})})});return m}
function exMarker(){for(var t=0;t<300;t++){var o=pick(['circle','square','tri','pent']),sp={o:o,t:pick(XT),p:pick(['c','t','b','l','r']),d:(o==='circle'||o==='square')&&R(2)?pick(['v','h','d']):'none'};
  if(sp.d!=='none'&&sp.p==='c'&&sp.d!=='d')continue;
  var ms=shuf(xMut(sp)),pk=[],used={};ms.forEach(function(x){if(pk.length<3&&!used[x.a]){used[x.a]=1;pk.push(x)}});if(pk.length<3)continue;
  var ks={};ks[xKey(sp)]=1;if(pk.some(function(x){var k=xKey(x.sp);if(ks[k])return true;ks[k]=1;return false}))continue;
  var all=shuf([sp].concat(pk.map(function(x){return x.sp}))),ai=all.indexOf(sp);
  return {f:svgO(xDraw(sp),92),o:all.map(function(z){return optS(xDraw(z))}),a:ai}}
 return null}
function arDraw(sp){var l='stroke="'+INK+'" stroke-width="3" stroke-linecap="round"',tail=sp.t==='dot'?'<circle cx="30" cy="50" r="5" fill="'+INK+'"/>':sp.t==='ring'?'<circle cx="30" cy="50" r="4.5" fill="#fff" stroke="'+INK+'" stroke-width="2.4"/>':sp.t==='sq'?'<rect x="25" y="45" width="10" height="10" fill="'+FILL+'"/>':'',
 hd=sp.h==='o'?'<polyline points="21,22 30,11 39,22" fill="none" '+l+' stroke-linejoin="round"/>':'<polygon points="30,8 40,24 20,24" fill="'+INK+'"/>',ln='<line x1="30" y1="'+(sp.t==='none'?48:44)+'" x2="30" y2="'+(sp.h==='o'?12:20)+'" '+l+'/>',dg={u:0,r:90,d:180,l:270}[sp.d];
 return '<g transform="rotate('+dg+' 30 30)">'+ln+hd+tail+'</g>'}
function exArrow(){for(var t=0;t<300;t++){var sp={d:pick(['u','r','d','l']),t:pick(['dot','ring','sq','none']),h:pick(['o','f'])},pk=[],ks={};ks[sp.d+sp.t+sp.h]=1;
  var cand=[];['u','r','d','l'].forEach(function(v){if(v!==sp.d)cand.push({d:v,t:sp.t,h:sp.h})});['dot','ring','sq','none'].forEach(function(v){if(v!==sp.t)cand.push({d:sp.d,t:v,h:sp.h})});cand.push({d:sp.d,t:sp.t,h:sp.h==='o'?'f':'o'});
  shuf(cand).forEach(function(c){var k=c.d+c.t+c.h;if(pk.length<3&&!ks[k]){ks[k]=1;pk.push(c)}});if(pk.length<3)continue;
  var all=shuf([sp].concat(pk)),ai=all.indexOf(sp);return {f:svgO(arDraw(sp),92),o:all.map(function(z){return optS(arDraw(z))}),a:ai}}
 return null}
function exGlyph(){var ch=pick(['F','G','J','L','P','R','Q','2','4','5','7','9','K','N']),box=pick(['circle','square']),ou=box==='circle'?'<circle cx="30" cy="30" r="25" fill="none" stroke="'+INK+'" stroke-width="3"/>':'<rect x="6" y="6" width="48" height="48" rx="6" fill="none" stroke="'+INK+'" stroke-width="3"/>',
 g=function(m){var tx=T(30,42,30,ch,INK,'middle',700);return ou+(m==='i'?tx:m==='h'?'<g transform="translate(60 0) scale(-1 1)">'+tx+'</g>':m==='v'?'<g transform="translate(0 60) scale(1 -1)">'+tx+'</g>':'<g transform="rotate(180 30 30)">'+tx+'</g>')},
 all=shuf(['i','h','v','r']),ai=all.indexOf('i');return {f:svgO(g('i'),92),o:all.map(function(m){return optS(g(m))}),a:ai}}
function exactQ(){var r,k=R(10);r=k<5?exMarker():k<8?exArrow():exGlyph();if(!r)r=exGlyph();
 var qs=['दिलेल्या आकृतीशी तंतोतंत जुळणारी (हुबेहूब) आकृती निवडा.','दिलेल्या आकृतीसारखीच दिसणारी आकृती ओळखा.','समान आकृती शोधा.'];
 return mk('समान आकृती',pick(qs),r.f,r.o,r.a,'पर्यायांतील प्रत्येक आकृती थोडी वेगळी आहे. आकार, आतील खूण आणि तिची जागा हे सर्व तंतोतंत जुळणारी आकृती हीच बरोबर.')}
function sameQ(){if(R(10)<7)return exactQ();for(var t=0;t<500;t++){var n=5+R(2),cs=[[R(4),R(4)]];
  while(cs.length<n){var c=pick(cs),d=pick([[1,0],[-1,0],[0,1],[0,-1]]),x=c[0]+d[0],y=c[1]+d[1];if(x<0||y<0||x>3||y>3)continue;if(cs.some(function(q){return q[0]===x&&q[1]===y}))continue;cs.push([x,y])}
  var rots=[cs],m=[flipC(cs)],i;for(i=0;i<3;i++){rots.push(rotC(rots[i]));m.push(rotC(m[i]))}
  var ks=rots.map(cK),km=m.map(cK),ok=true;
  for(i=0;i<4;i++){if(ks.indexOf(ks[i])!==i||km.indexOf(km[i])!==i||ks.indexOf(km[i])>=0)ok=false}
  if(!ok)continue;
  var r=1+R(3),correct=rots[r],wrong=shuf(m).slice(0,3),all=shuf([correct].concat(wrong)),ai=all.indexOf(correct),nm=['','९०° उजवीकडे','१८०°','९०° डावीकडे'][r];
  var f=svgQ(76,76,'<g transform="translate(4 4)"><rect width="68" height="68" rx="6" fill="#fff" stroke="'+GR+'" stroke-width="2"/>'+grp(cellsP(cs),0,0,.68)+'</g>',120);
  return mk('समान आकृती','दिलेली आकृती '+nm+' फिरवली (उलटी/आरशासारखी केली नाही) तर कोणती आकृती दिसेल?',f,all.map(function(a){return optS(grp(cellsP(a),2,2,.6))}),ai,'आकृती फक्त फिरवली तर तिची रचना तीच राहते. आरशासारखी उलटी झालेली आकृती चुकीची.')}
 return oddQ()}

/* ---------- ६) आकृत्या मोजणे ---------- */
function cntOpts(ans,extra){var r=numOpts(ans,extra);return r}
function countQ(){var t=R(5),ans,f,qt,e,ex=[],L='ABCDEFG';
 if(t===0){var m=3+R(4),xs=[];for(var i=0;i<m;i++)xs.push(20+i*(220/(m-1)));f=svgQ(260,60,'<line x1="14" y1="28" x2="246" y2="28" stroke="'+INK+'" stroke-width="4"/>'+xs.map(function(x,i){return '<circle cx="'+x+'" cy="28" r="5" fill="'+FILL+'"/>'+T(x,52,14,L[i],INK,'middle',700)}).join(''),300);
  ans=C2(m);qt='आकृतीत एकूण किती रेषाखंड आहेत?';ex=[m-1,m];e='रेषेवर '+md(m)+' बिंदू आहेत. रेषाखंड = '+md(m)+' × '+md(m-1)+' ÷ २ = '+md(ans)+'.'}
 else if(t===1){var m2=3+R(3),bx=[];for(var j=0;j<m2;j++)bx.push(20+j*(200/(m2-1)));var ap=[120,10];
  f=svgQ(240,100,'<polygon points="120,10 20,90 220,90" fill="#fff" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round"/>'+bx.slice(1,-1).map(function(x){return '<line x1="120" y1="10" x2="'+x+'" y2="90" stroke="'+INK+'" stroke-width="3"/>'}).join(''),280);
  ans=C2(m2);qt='आकृतीत एकूण किती त्रिकोण आहेत?';ex=[m2-1,m2];e='पायावर '+md(m2)+' बिंदू आहेत. त्रिकोण = '+md(m2)+' × '+md(m2-1)+' ÷ २ = '+md(ans)+'.'}
 else if(t===2||t===3){var sqMode=t===2,a=sqMode?pick([[2,2],[3,3],[2,3],[3,2]]):pick([[2,2],[2,3],[3,2],[1,3],[1,4],[2,1]]),w=a[0],h=a[1],s=Math.min(40,Math.floor(200/Math.max(w,h)));
  var g='';for(var x=0;x<=w;x++)g+='<line x1="'+(10+x*s)+'" y1="10" x2="'+(10+x*s)+'" y2="'+(10+h*s)+'" stroke="'+INK+'" stroke-width="3"/>';for(var y=0;y<=h;y++)g+='<line x1="10" y1="'+(10+y*s)+'" x2="'+(10+w*s)+'" y2="'+(10+y*s)+'" stroke="'+INK+'" stroke-width="3"/>';
  f=svgQ(20+w*s,20+h*s,g,20+w*s+40);
  if(sqMode){ans=0;var mn=Math.min(w,h);for(var k=1;k<=mn;k++)ans+=(w-k+1)*(h-k+1);qt='आकृतीत एकूण किती चौरस आहेत?';ex=[w*h,ans+w,ans-1];e='लहान चौरस '+md(w*h)+(mn>1?', मोठे चौरस मिळून एकूण '+md(ans)+'.':'.')}
  else{ans=((w+1)*w/2)*((h+1)*h/2);qt='आकृतीत एकूण किती आयत (चौरस धरून) आहेत?';ex=[w*h,ans+w,ans-2];e='आयत = ('+md(w)+'×'+md(w+1)+'÷२) × ('+md(h)+'×'+md(h+1)+'÷२) = '+md(ans)+'.'}}
 else{var r=3+R(3),ln='',A=[20,92];for(var q=0;q<r;q++){var ang=(q*(150/(r-1)))*Math.PI/180,x2=rd(20+190*Math.cos(ang)),y2=rd(92-190*Math.sin(ang)*0.62);ln+='<line x1="20" y1="92" x2="'+x2+'" y2="'+y2+'" stroke="'+INK+'" stroke-width="3" stroke-linecap="round"/>'}
  f=svgQ(220,100,ln+'<circle cx="20" cy="92" r="4" fill="'+FILL+'"/>',260);ans=C2(r);qt='एका बिंदूतून निघालेल्या '+md(r)+' किरणांनी आकृतीत एकूण किती कोन तयार झाले आहेत?';ex=[r-1,r];e=md(r)+' किरण असल्यास कोन = '+md(r)+' × '+md(r-1)+' ÷ २ = '+md(ans)+'.'}
 var o=cntOpts(ans,ex);return mk('आकृत्या मोजणे',qt,f,o.o,o.a,e)}

/* ---------- ७) वेन आकृती ---------- */
var VP=[['क्रिकेट','खो-खो'],['कबड्डी','क्रिकेट'],['आंबा','केळी'],['चहा','दूध'],['चित्रकला','गायन'],['वाचन','लेखन']],VV={'क्रिकेट':'खेळणारे','खो-खो':'खेळणारे','कबड्डी':'खेळणारे','आंबा':'आवडणारे','केळी':'आवडणारे','चहा':'पिणारे','दूध':'पिणारे','चित्रकला':'आवडणारे','गायन':'आवडणारे','वाचन':'आवडणारे','लेखन':'आवडणारे'};
function vennQ(){var p=pick(VP),a=2+R(9),b=2+R(9),bo=2+R(7),out=R(2)?2+R(6):0,na=VV[p[0]],nb=VV[p[1]],tot=a+b+bo+out;
 var f=svgQ(300,out?190:170,(out?'<rect x="4" y="4" width="292" height="182" rx="10" fill="#f8fafc" stroke="'+GR+'" stroke-width="2"/>'+T(272,176,18,md(out),INK,'middle',700):'')+'<circle cx="112" cy="'+(out?92:85)+'" r="62" fill="#c7d2fe" fill-opacity=".75" stroke="'+INK+'" stroke-width="2.5"/><circle cx="188" cy="'+(out?92:85)+'" r="62" fill="#fde68a" fill-opacity=".75" stroke="'+INK+'" stroke-width="2.5"/>'+T(84,(out?97:90),20,md(a),INK,'middle',700)+T(150,(out?97:90),20,md(bo),INK,'middle',700)+T(216,(out?97:90),20,md(b),INK,'middle',700)+T(92,(out?22:18),14,p[0],'#3730a3','middle',700)+T(208,(out?22:18),14,p[1],'#92400e','middle',700),320);
 var ty=R(out?5:4),qt,ans,ex;
 if(ty===0){qt='दोन्ही ('+p[0]+' व '+p[1]+') '+nb+' किती जण?';ans=bo;ex=[a,b]}
 else if(ty===1){qt='फक्त '+p[0]+' '+na+' किती जण?';ans=a;ex=[a+bo,bo]}
 else if(ty===2){qt='एकूण '+p[1]+' '+nb+' किती जण?';ans=b+bo;ex=[b,a+b+bo]}
 else if(ty===3){qt=''+p[0]+' किंवा '+p[1]+' (किमान एक) '+nb+' किती जण?';ans=a+b+bo;ex=[a+bo,b+bo]}
 else{qt='एकूण विद्यार्थी/व्यक्ती किती? (चौकटीबाहेरचा आकडा कोणत्याही गटात नसलेल्यांचा आहे.)';ans=tot;ex=[a+b+bo,tot-out+1]}
 var o=numOpts(ans,ex);return mk('वेन आकृती',qt,f,o.o,o.a,'आकृतीतील भाग वाचा: फक्त पहिला '+md(a)+', दोन्ही '+md(bo)+', फक्त दुसरा '+md(b)+(out?', कोणत्याही गटात नाही '+md(out):'')+'. उत्तर = '+md(ans)+'.')}

/* ---------- ८) दिनदर्शिका ---------- */
var WD=['रविवार','सोमवार','मंगळवार','बुधवार','गुरुवार','शुक्रवार','शनिवार'],WS=['रवि','सोम','मंगळ','बुध','गुरु','शुक्र','शनि'];
function calQ(){var D=pick([28,30,31]),w0=R(7),rows=Math.ceil((w0+D)/7),cw=38,ch=26,g='',i;
 for(i=0;i<7;i++)g+='<rect x="'+(4+i*cw)+'" y="4" width="'+cw+'" height="'+ch+'" fill="'+(i===0?'#fecaca':'#c7d2fe')+'" stroke="'+GR+'"/>'+T(4+i*cw+cw/2,22,11,WS[i],INK,'middle',700);
 for(var d=1;d<=D;d++){var p=w0+d-1,cx=p%7,cy=1+Math.floor(p/7);g+='<rect x="'+(4+cx*cw)+'" y="'+(4+cy*ch)+'" width="'+cw+'" height="'+ch+'" fill="#fff" stroke="'+GR+'"/>'+T(4+cx*cw+cw/2,4+cy*ch+18,12,md(d),cx===0?'#dc2626':INK,'middle')}
 var f=svgQ(8+7*cw,8+(rows+1)*ch,g,300),ty=R(3),qt,o,ai,e,dw=R(7);
 if(ty===0){var cnt=0;for(var x=1;x<=D;x++)if((w0+x-1)%7===dw)cnt++;qt='या महिन्यात '+WD[dw]+' किती वेळा येतो?';var r=numOpts(cnt,[4,5]);o=r.o;ai=r.a;e='दिनदर्शिकेत '+WD[dw]+'च्या रकान्यातील तारखा मोजा: '+md(cnt)+'.'}
 else if(ty===1){var lw=(w0+D-1)%7;qt='या महिन्याची शेवटची तारीख ('+md(D)+') कोणत्या वारी आहे?';var ws=shuf([lw].concat(shuf([0,1,2,3,4,5,6].filter(function(v){return v!==lw})).slice(0,3)));o=ws.map(function(v){return WD[v]});ai=ws.indexOf(lw);e=md(D)+' तारखेचा रकाना ज्या वाराखाली आहे तो वार: '+WD[lw]+'.'}
 else{var first=1+((dw-w0+7)%7),third=first+14;qt='या महिन्यातील तिसरा '+WD[dw]+' कोणत्या तारखेला आहे?';var cs=[third,third+7,third-7,third+1,third-1].filter(function(v,ix,a){return v>=1&&v<=D&&a.indexOf(v)===ix}).slice(0,4);
  if(cs.indexOf(third)<0)cs[0]=third;cs=shuf(cs);o=cs.map(md);ai=cs.indexOf(third);e=WD[dw]+' पहिल्यांदा '+md(first)+' तारखेला येतो; दर ७ दिवसांनी: '+md(first)+', '+md(first+7)+', '+md(third)+'.'}
 return mk('दिनदर्शिका',qt,f,o,ai,e)}

/* ---------- ९) रांगेतील स्थान ---------- */
function rowQ(){var N=5+R(5),p=1+R(N),ty=R(2),f,qt,ans,e;
 if(ty===0){var s='';for(var i=0;i<N;i++){var x=18+i*30,hi=i===p-1;s+='<circle cx="'+x+'" cy="20" r="9" fill="'+(hi?'#f97316':'#e0e7ff')+'" stroke="'+INK+'" stroke-width="2"/><path d="M'+(x-10)+' 52 q0 -20 10 -20 q10 0 10 20z" fill="'+(hi?'#fdba74':'#c7d2fe')+'" stroke="'+INK+'" stroke-width="2"/>'}
  f=svgQ(8+N*30,60,s+T(8,59,9,'डावी →','#64748b','start')+T(N*30,59,9,'← उजवी','#64748b','end'),Math.min(330,8+N*30+20));
  qt='रांगेत एकूण '+md(N)+' मुले आहेत. केशरी रंगाचा मुलगा डावीकडून '+md(p)+' वा आहे. तर तो उजवीकडून कितवा आहे?';ans=N-p+1;e='उजवीकडून क्रमांक = एकूण − डावीकडील क्रमांक + १ = '+md(N)+' − '+md(p)+' + १ = '+md(ans)+'.'}
 else{var L=2+R(8),Rr=2+R(8);f='';qt='एका रांगेत सुरेश डावीकडून '+md(L)+' वा आणि उजवीकडून '+md(Rr)+' वा आहे. तर रांगेत एकूण किती मुले आहेत?';ans=L+Rr-1;e='एकूण = '+md(L)+' + '+md(Rr)+' − १ = '+md(ans)+'. (सुरेश दोन्ही वेळा मोजला जातो म्हणून १ कमी.)'}
 var o=numOpts(ans,ty?[L+Rr,L+Rr-2]:[N-p,N-p+2]);return mk('रांगेतील स्थान',qt,f,o.o,o.a,e)}

/* ---------- १०) चौकटीतील संख्यांचे जाळे (नियम ओळखा) ---------- */
function gridSvg(rows,qr,qc){var cw=50,ch=38,g='',i,j;
 for(i=0;i<rows.length;i++)for(j=0;j<rows[i].length;j++){var isq=i===qr&&j===qc;g+='<rect x="'+(6+j*cw)+'" y="'+(6+i*ch)+'" width="'+cw+'" height="'+ch+'" fill="'+(isq?'#fef3c7':'#fff')+'" stroke="'+INK+'" stroke-width="2.5"/>'+T(6+j*cw+cw/2,6+i*ch+26,20,isq?'?':md(rows[i][j]),isq?'#b45309':INK,'middle',700)}
 return svgQ(12+rows[0].length*cw,12+rows.length*ch,g,12+rows[0].length*cw+40)}
function gridQ(){var ty=R(9),rows=[],ans,qr=2,qc=2,rule,i,a,b,c,tr=0;
 function ri(l,h){return l+R(h-l+1)}
 if(ty===0){for(i=0;i<3;i++){a=ri(2,15);b=ri(2,15);rows.push([a,b,a+b])}rule='प्रत्येक ओळीत तिसरी संख्या पहिल्या दोन संख्यांच्या बेरजेइतकी आहे.'}
 else if(ty===1){for(i=0;i<3;i++){a=ri(2,9);b=ri(2,9);rows.push([a,b,a*b])}rule='प्रत्येक ओळीत तिसरी संख्या पहिल्या दोन संख्यांच्या गुणाकाराइतकी आहे.'}
 else if(ty===2){for(i=0;i<3;i++){b=ri(2,9);a=b+ri(1,12);rows.push([a,b,a-b])}rule='प्रत्येक ओळीत तिसरी संख्या पहिल्या दोन संख्यांच्या वजाबाकीइतकी (मोठी − लहान) आहे.'}
 else if(ty===3){for(i=0;i<3;i++){a=ri(2,15);c=ri(2,15);rows.push([a,a+c,c])}rule='प्रत्येक ओळीत मधली संख्या पहिल्या व तिसऱ्या संख्येच्या बेरजेइतकी आहे.';qc=1}
 else if(ty===4){var cols=[];for(j=0;j<3;j++){a=ri(2,15);b=ri(2,15);cols.push([a,b,a+b])}for(i=0;i<3;i++)rows.push([cols[0][i],cols[1][i],cols[2][i]]);rule='प्रत्येक स्तंभात (उभ्या ओळीत) खालची संख्या वरच्या दोन संख्यांच्या बेरजेइतकी आहे.'}
 else if(ty===5){var S=ri(15,45);for(i=0;i<3;i++){a=ri(2,Math.floor(S/2)-1);b=ri(2,S-a-2);rows.push([a,b,S-a-b])}rule='प्रत्येक ओळीतील तिन्ही संख्यांची बेरीज सारखीच आहे.'}
 else if(ty===6){for(i=0;i<3;i++){a=ri(2,9);rows.push([a,a*a,a*a*a])}rule='प्रत्येक ओळीत दुसरी संख्या पहिल्या संख्येचा वर्ग आहे, तिसरी संख्या पहिल्या संख्येचा घन आहे.';ty=6;rows=rows.map(function(r){return [r[0],r[1],r[2]]});
  var ks=shuf([2,3,4,5]).slice(0,3);rows=ks.map(function(k){return [k,k*k,k*k*k]});rule='प्रत्येक ओळीत दुसरी संख्या पहिल्या संख्येचा वर्ग आणि तिसरी संख्या पहिल्या संख्येचा घन आहे.'}
 else if(ty===7){for(i=0;i<3;i++){a=ri(2,12);rows.push([a,a*2,a*3])}rule='प्रत्येक ओळीत दुसरी संख्या पहिल्या संख्येची दुप्पट आणि तिसरी संख्या पहिल्या संख्येची तिप्पट आहे.'}
 else{for(i=0;i<3;i++){a=ri(2,9);b=ri(2,9);rows.push([a,b,a*2+b])}rule='प्रत्येक ओळीत तिसरी संख्या = (पहिली संख्या × २) + दुसरी संख्या.'}
 ans=rows[qr][qc];var o=numOpts(ans,[ans+10,ans-10,ans+5]);
 var shown=rows.map(function(r){return r.slice()});
 return mk('चौकटीतील संख्या','खालील चौकटीतील संख्यांमध्ये ठराविक नियम आहे. तो ओळखून प्रश्नचिन्हाच्या जागी येणारी संख्या निवडा.',gridSvg(shown,qr,qc),o.o,o.a,rule+' म्हणून उत्तर '+md(ans)+'.')}

/* ---------- ११) चिन्हांची मालिका ---------- */
var SY=['□','⊕','△','★','○','◇','▽','♥','✚','✕'];
function symRow(a,x,y,fs){return a.map(function(s,i){return T(x+i*fs*1.3,y,fs,s,INK,'middle',700)}).join('')}
function symQ(){var n=4,syms=shuf(SY).slice(0,n),k=1+R(2),dir=R(2)?1:-1,mode=0,rows=[],i;
 function rot(a,t){var m=a.length,o=[];for(var q=0;q<m;q++)o.push(a[((q-t)%m+m)%m]);return o}
 var base=syms.slice();
 if(mode===0){for(i=0;i<4;i++)rows.push(rot(base,dir*k*i))}
 else{var cur=base.slice();rows.push(cur);for(i=1;i<4;i++){cur=cur.slice();var t=cur[0];cur[0]=cur[cur.length-1];cur[cur.length-1]=t;if(i%2===0){var u=cur[1];cur[1]=cur[2];cur[2]=u}rows.push(cur)}}
 var ans=rows[3],show=rows.slice(0,3),f=svgQ(240,150,show.map(function(r,i){return symRow(r,40,34+i*38,26)}).join('')+T(120,142,24,'?','#4f46e5','middle',700),280);
 var seen={},opts=[ans];seen[ans.join('')]=1;
 var cand=[rot(ans,1),rot(ans,-1),ans.slice().reverse(),rows[2],rot(ans,2),[ans[1],ans[0],ans[2],ans[3]],[ans[0],ans[1],ans[3],ans[2]]];
 shuf(cand).forEach(function(c){if(opts.length<4&&!seen[c.join('')]){seen[c.join('')]=1;opts.push(c)}});
 opts=shuf(opts);var ai=-1;opts.forEach(function(o,ix){if(o.join('')===ans.join(''))ai=ix});
 var e=mode===0?'प्रत्येक ओळीत चिन्हे '+md(k)+' जागा '+(dir>0?'उजवीकडे':'डावीकडे')+' सरकतात (शेवटचे चिन्ह दुसऱ्या टोकाला येते).':'प्रत्येक ओळीत ठराविक चिन्हांची अदलाबदल होते; तोच नियम पुढच्या ओळीला लावा.';
 return mk('चिन्हांची मालिका','खालील चिन्हांच्या ओळींमध्ये ठराविक क्रम आहे. प्रश्नचिन्हाच्या जागी कोणती ओळ येईल?',f,opts.map(function(a){return svgQ(120,48,symRow(a,20,32,18),90)}),ai,e)}

/* ---------- १२) घड्याळ (वेळ वाचणे) ---------- */
var HN=['','एक','दोन','तीन','चार','पाच','सहा','सात','आठ','नऊ','दहा','अकरा','बारा'];
function tmTxt(h,m){var n=function(x){return HN[((x-1)%12+12)%12+1]};
 if(m===0)return n(h)+' वाजले';
 if(m===15)return 'सव्वा '+n(h);
 if(m===30)return h%12===1?'दीड':h%12===2?'अडीच':'साडे'+n(h);
 if(m===45)return 'पावणे '+n(h+1);
 return md(h)+' वाजून '+md(m)+' मिनिटे'}
function clockSvg(h,m,small,lat){var cx=60,cy=60,s='<circle cx="60" cy="60" r="56" fill="#fff" stroke="'+INK+'" stroke-width="3"/>',i;
 for(i=0;i<60;i++){var a=i*6*Math.PI/180,r1=i%5?52:48;s+='<line x1="'+rd(cx+r1*Math.sin(a))+'" y1="'+rd(cy-r1*Math.cos(a))+'" x2="'+rd(cx+54*Math.sin(a))+'" y2="'+rd(cy-54*Math.cos(a))+'" stroke="'+INK+'" stroke-width="'+(i%5?1:2)+'"/>'}
 for(i=1;i<=12;i++){var b=i*30*Math.PI/180;if(!small||i%3===0)s+=T(rd(cx+39*Math.sin(b)),rd(cy-39*Math.cos(b)+5),small?14:13,lat?String(i):md(i),INK,'middle',700)}
 var ha=((h%12)*30+m*.5)*Math.PI/180,ma=m*6*Math.PI/180;
 s+='<line x1="60" y1="60" x2="'+rd(cx+28*Math.sin(ha))+'" y2="'+rd(cy-28*Math.cos(ha))+'" stroke="'+INK+'" stroke-width="5" stroke-linecap="round"/><line x1="60" y1="60" x2="'+rd(cx+43*Math.sin(ma))+'" y2="'+rd(cy-43*Math.cos(ma))+'" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="60" r="4" fill="'+INK+'"/>';
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="'+(small?'100%':'130')+'" height="'+(small?'100%':'130')+'" style="'+(small?'max-width:84px':'')+'">'+s+'</svg>'}
function clockQ(){var h=1+R(12),m=pick([0,0,15,30,45,5,10,20,25,35,40,50,55]),ty=R(3),opts,ai,qt,f='',e,seen={},list=[],t;
 function add(hh,mm){hh=((hh-1)%12+12)%12+1;mm=((mm%60)+60)%60;var k=hh+':'+mm;if(!seen[k]){seen[k]=1;list.push([hh,mm])}}
 if(ty===0){add(h,m);add(m%12?m/5|0||12:12,h*5%60);add(h,(m+30)%60);add(h%12+1,m);add(h-1,m);add(h,m+15);add(h+2,m);
  var cs=list.slice(1),sel=shuf(cs).slice(0,3),all=shuf([list[0]].concat(sel));ai=-1;all.forEach(function(x,i){if(x[0]===h&&x[1]===m)ai=i});
  f='<div style="text-align:center">'+clockSvg(h,m)+'</div>';qt='घड्याळात किती वाजले आहेत? (लहान काटा तासांचा, लाल मोठा काटा मिनिटांचा)';opts=all.map(function(x){return tmTxt(x[0],x[1])});e='लहान काटा '+md(h)+' जवळ व मोठा काटा '+md(m/5||12)+' वर आहे, म्हणजे '+tmTxt(h,m)+'.'}
 else if(ty===1){add(h,m);add(m%12?(m/5|0):12,(h*5)%60);add(h,(m+30)%60);add(h%12+1,m);add(h-1,m);add(h,(m+15)%60);add(h+2,m);
  var cs2=list.slice(1),sel2=shuf(cs2).slice(0,3),all2=shuf([list[0]].concat(sel2));ai=-1;all2.forEach(function(x,i){if(x[0]===h&&x[1]===m)ai=i});
  qt='खालीलपैकी कोणत्या घड्याळात '+tmTxt(h,m)+' ('+md(h)+':'+(m<10?'०':'')+md(m)+') ही वेळ दाखवली आहे?';opts=all2.map(function(x){return clockSvg(x[0],x[1],1)});e=tmTxt(h,m)+' म्हणजे लहान काटा '+md(h)+' जवळ आणि मोठा काटा '+md(m/5||12)+' वर.'}
 else{var dm=pick([15,30,45,60,90,120]),tot=h*60+m+dm,rh=((Math.floor(tot/60)-1)%12+12)%12+1,rm=tot%60;add(rh,rm);add(rh,(rm+15)%60);add(rh+1,rm);add(rh-1,rm);add(h,(m+dm)%60);add(rh,(rm+30)%60);add(rh+2,rm);
  var cs3=list.slice(1),sel3=shuf(cs3).slice(0,3),all3=shuf([list[0]].concat(sel3));ai=-1;all3.forEach(function(x,i){if(x[0]===rh&&x[1]===rm)ai=i});
  f='<div style="text-align:center">'+clockSvg(h,m)+'</div>';qt='घड्याळात दाखवलेल्या वेळेनंतर '+(dm%60===0?md(dm/60)+' तासांनी':md(dm)+' मिनिटांनी')+' किती वाजतील?';opts=all3.map(function(x){return tmTxt(x[0],x[1])});e='आता '+tmTxt(h,m)+' झाले आहेत. '+(dm%60===0?md(dm/60)+' तास':md(dm)+' मिनिटे')+' मिळवल्यास '+tmTxt(rh,rm)+'.'}
 return mk('घड्याळ',qt,f,opts,ai,e)}


/* ---------- English: What's the time? (घड्याळ चित्र) ---------- */
var EN_N=['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
function enTm(h,m){h=((h-1)%12+12)%12+1;var n=h%12+1;
 if(m===0)return EN_N[h]+" o'clock";if(m===15)return 'quarter past '+EN_N[h];if(m===30)return 'half past '+EN_N[h];if(m===45)return 'quarter to '+EN_N[n];
 var w={5:'five',10:'ten',20:'twenty',25:'twenty-five',35:'twenty-five',40:'twenty',50:'ten',55:'five'}[m];return m<30?w+' past '+EN_N[h]:w+' to '+EN_N[n]}
function enDig(h,m){h=((h-1)%12+12)%12+1;return h+':'+(m<10?'0':'')+m}
function engClockQ(){var h=1+R(12),m=pick([0,15,30,45,5,10,20,25,35,40,50,55]),ty=R(3),seen={},list=[],f='',qt,opts,e,i,ai=-1,t0,t1;
 function add(hh,mm){hh=((hh-1)%12+12)%12+1;mm=((mm%60)+60)%60;var k=hh+':'+mm;if(!seen[k]){seen[k]=1;list.push([hh,mm])}}
 if(ty<2){add(h,m);add(h,(m+30)%60);add(h%12+1,m);add(h-1,m);add(h,(m+15)%60);add(h+2,m);add(m%12?(m/5|0):12,(h*5)%60);
  var all=shuf([list[0]].concat(shuf(list.slice(1)).slice(0,3)));all.forEach(function(x,j){if(x[0]===h&&x[1]===m)ai=j});
  if(ty===0){f='<div style="text-align:center">'+clockSvg(h,m,0,1)+'</div>';qt="Look at the clock. What's the time?";opts=all.map(function(x){return enTm(x[0],x[1])});e='The short hand is near '+h+' and the long hand shows '+m+' minutes: '+enTm(h,m)+'.'}
  else{qt='Which clock shows '+enTm(h,m)+' ('+enDig(h,m)+')?';opts=all.map(function(x){return clockSvg(x[0],x[1],1,1)});e=enTm(h,m)+' means '+enDig(h,m)+'.'}}
 else{var dm=pick([15,30,60]),tot=h*60+m+dm,rh=((Math.floor(tot/60)-1)%12+12)%12+1,rm=tot%60;add(rh,rm);add(rh,(rm+15)%60);add(rh+1,rm);add(rh-1,rm);add(h,m);add(rh,(rm+30)%60);add(rh+2,rm);
  var a3=shuf([list[0]].concat(shuf(list.slice(1)).slice(0,3)));a3.forEach(function(x,j){if(x[0]===rh&&x[1]===rm)ai=j});
  f='<div style="text-align:center">'+clockSvg(h,m,0,1)+'</div>';qt='The clock shows the time now. What will be the time after '+(dm===60?'one hour':dm===30?'half an hour':'a quarter of an hour')+'?';opts=a3.map(function(x){return enTm(x[0],x[1])});e='Now it is '+enTm(h,m)+'. After '+(dm===60?'1 hour':dm+' minutes')+' it will be '+enTm(rh,rm)+'.'}
 return mk('Clock',qt,f,opts,ai,e)}

/* ---------- १३) अपूर्णांक — वर्तुळाचे भाग ---------- */
function pieSvg(d,n,small){var s='',r=44,cx=50,cy=50,i,sh=shuf(Array.apply(null,{length:d}).map(function(_,j){return j})).slice(0,n);sh=Array.apply(null,{length:n}).map(function(_,j){return j});
 for(i=0;i<d;i++){var a0=(-90+i*360/d)*Math.PI/180,a1=(-90+(i+1)*360/d)*Math.PI/180,x0=rd(cx+r*Math.cos(a0)),y0=rd(cy+r*Math.sin(a0)),x1=rd(cx+r*Math.cos(a1)),y1=rd(cy+r*Math.sin(a1));
  s+='<path d="M50 50 L'+x0+' '+y0+' A'+r+' '+r+' 0 '+(d===2?1:0)+' 1 '+x1+' '+y1+' Z" fill="'+(i<n?'#818cf8':'#fff')+'" stroke="'+INK+'" stroke-width="2.5" stroke-linejoin="round"/>'}
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="'+(small?'100%':'120')+'" height="'+(small?'100%':'120')+'" style="'+(small?'max-width:84px':'')+'">'+s+'</svg>'}
function fracQ(){var d=pick([2,3,4,5,6,8,10]),n=1+R(d-1),ty=R(3),f='',qt,opts,ai,e,seen={},list=[];
 function add(a,b){var k=a+'/'+b;if(a>=1&&b>=2&&!seen[k]){seen[k]=1;list.push([a,b])}}
 function fr(x){return md(x[0])+'/'+md(x[1])}
 if(ty===0){add(n,d);add(d-n,d);add(n,n+d);add(d,n);add(n+1,d);add(n-1,d);add(1,d);
  var all=shuf([list[0]].concat(shuf(list.slice(1)).slice(0,3)));ai=-1;all.forEach(function(x,i){if(x[0]===n&&x[1]===d)ai=i});
  f='<div style="text-align:center">'+pieSvg(d,n)+'</div>';qt='आकृतीत वर्तुळाचे '+md(d)+' समान भाग केले आहेत. रंगवलेला भाग कोणत्या अपूर्णांकाने दाखवता येईल?';opts=all.map(fr);e='एकूण '+md(d)+' समान भागांपैकी '+md(n)+' भाग रंगवले आहेत, म्हणून अपूर्णांक '+md(n)+'/'+md(d)+'.'}
 else if(ty===1){add(n,d);add(d-n,d);add(n,d+1);add(n+1,d);add(n,d-1);add(d,n);
  var cand=list.filter(function(x,i){return i>0&&x[1]>=2&&x[0]<x[1]}),all2=shuf([list[0]].concat(shuf(cand).slice(0,3)));ai=-1;all2.forEach(function(x,i){if(x[0]===n&&x[1]===d)ai=i});
  qt=md(n)+'/'+md(d)+' हा अपूर्णांक दाखवणारे वर्तुळ कोणते? (रंगवलेला भाग पाहा)';opts=all2.map(function(x){return pieSvg(x[1],x[0],1)});e=md(n)+'/'+md(d)+' म्हणजे वर्तुळाचे '+md(d)+' समान भाग करून '+md(n)+' भाग रंगवलेले.'}
 else{var d2=pick([4,6,8,10]),n2=1+R(d2-1);qt='आकृतीतील रंगवलेला भाग आणि न रंगवलेला भाग मिळून एकूण किती अपूर्णांक होतो?';
  add(1,1);add(n2,d2);add(d2-n2,d2);add(d2,n2);var all3=shuf([[1,1],[n2,d2],[d2-n2,d2],[d2+1,d2]].filter(function(x,i,a){return a.findIndex(function(y){return y[0]===x[0]&&y[1]===x[1]})===i}));
  while(all3.length<4)all3.push([d2+all3.length,d2]);ai=-1;all3.forEach(function(x,i){if(x[0]===1&&x[1]===1)ai=i});
  f='<div style="text-align:center">'+pieSvg(d2,n2)+'</div>';opts=all3.map(function(x){return x[0]===1&&x[1]===1?'१ (पूर्ण वर्तुळ)':fr(x)});
  e=md(n2)+'/'+md(d2)+' + '+md(d2-n2)+'/'+md(d2)+' = '+md(d2)+'/'+md(d2)+' = १, म्हणजे संपूर्ण वर्तुळ.'}
 if(!opts||opts.length<4||ai<0)return fracQ();
 return mk('अपूर्णांक',qt,f,opts,ai,e)}

/* ---------- १४) चित्रालेख ---------- */
function pictoQ(){var cats=shuf(['आंबे','केळी','संत्री','सफरचंद','पेरू','चिकू']).slice(0,4),cnt=cats.map(function(){return 1+R(6)}),sc=pick([2,5,10,20]),rows='',i,j;
 var iw=26,W=130+6*iw+10,H=20+cats.length*34;
 for(i=0;i<cats.length;i++){rows+='<rect x="4" y="'+(8+i*34)+'" width="'+(W-8)+'" height="32" fill="'+(i%2?'#f8fafc':'#eef2ff')+'" stroke="'+GR+'"/>'+T(10,30+i*34,14,cats[i],INK,'start',700);for(j=0;j<cnt[i];j++)rows+='<circle cx="'+(142+j*iw)+'" cy="'+(24+i*34)+'" r="10" fill="#fb923c" stroke="'+INK+'" stroke-width="2"/>'}
 var f=svgQ(W,H+20,rows+T(W/2,H+14,12,'प्रमाण : १ चित्र = '+md(sc)+' नग','#475569','middle'),W+60),ty=R(4),qt,ans,ex,e,a=R(cats.length),b=(a+1+R(cats.length-1))%cats.length;
 if(ty===0){ans=cnt[a]*sc;qt=cats[a]+' किती नग आहेत?';ex=[cnt[a],cnt[a]*sc+sc];e=md(cnt[a])+' चित्रे × '+md(sc)+' = '+md(ans)+'.'}
 else if(ty===1){ans=cnt.reduce(function(x,y){return x+y},0)*sc;qt='एकूण किती नग आहेत?';ex=[ans-sc,ans+sc];e='एकूण चित्रे '+md(ans/sc)+' × '+md(sc)+' = '+md(ans)+'.'}
 else if(ty===2){var df=Math.abs(cnt[a]-cnt[b])*sc;if(!df)return pictoQ();ans=df;qt=cats[a]+' व '+cats[b]+' यांच्या संख्येतील फरक किती?';ex=[(cnt[a]+cnt[b])*sc,df+sc];e='चित्रांतील फरक '+md(df/sc)+' × '+md(sc)+' = '+md(ans)+'.'}
 else{var mx=Math.max.apply(null,cnt),mn=Math.min.apply(null,cnt);if(mx===mn)return pictoQ();ans=(mx+mn)*sc;qt='सर्वात जास्त व सर्वात कमी नग असलेल्या फळांची मिळून एकूण संख्या किती?';ex=[mx*sc,(mx-mn)*sc];e='('+md(mx)+' + '+md(mn)+') × '+md(sc)+' = '+md(ans)+'.'}
 var o=numOpts(ans,ex);return mk('चित्रालेख',qt,f,o.o,o.a,e)}


/* ---------- घनाचे जाळे: समोरासमोरचा अंक ---------- */
function diceQ(){var nums=shuf([1,2,3,4,5,6]),cs=34,ox=10,oy=10,pos=[[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]],nm={U:nums[0],L:nums[1],F:nums[2],R:nums[3],B:nums[4],D:nums[5]},key=['U','L','F','R','B','D'],opp={U:'D',D:'U',L:'R',R:'L',F:'B',B:'F'},g='';
 key.forEach(function(k,i){g+='<rect x="'+(ox+pos[i][0]*cs)+'" y="'+(oy+pos[i][1]*cs)+'" width="'+cs+'" height="'+cs+'" fill="#fff" stroke="'+INK+'" stroke-width="3"/>'+T(ox+pos[i][0]*cs+cs/2,oy+pos[i][1]*cs+cs/2+7,20,md(nm[k]),INK,'middle',700)});
 var f=svgQ(20+4*cs,20+3*cs,g,20+4*cs+60),pk=pick(key),ans=nm[opp[pk]],q=nm[pk],ty=R(2),qt,e,ex,o,ai;
 var rest=shuf([1,2,3,4,5,6].filter(function(x){return x!==ans&&x!==q}));
 if(ty===0){qt='आकृतीतील जाळे दुमडून घन तयार केला. '+md(q)+' च्या समोरच्या पृष्ठावर कोणता अंक येईल?';e='जाळ्यात एका ओळीत असलेली एकआड एक पृष्ठे समोरासमोर येतात; '+md(q)+' च्या समोर '+md(ans)+' येतो.';o=[ans].concat(rest.slice(0,3))}
 else{qt='घन तयार केल्यावर '+md(q)+' च्या शेजारी कोणता अंक येणार नाही?';e='समोरासमोरचे पृष्ठ शेजारी येत नाही; '+md(q)+' च्या समोर '+md(ans)+' येतो.';o=[ans].concat(rest.slice(0,3))}
 o=shuf(o);ai=o.indexOf(ans);return mk('आकृत्या मोजणे',qt,f,o.map(md),ai,e)}


/* ---------- इष्टिकाचिती / घन : कडा, शिरोबिंदू, पृष्ठे ---------- */
function solidQ(){var cube=R(2)===0,dx=cube?34:pick([48,56,64]),dy=cube?34:pick([30,38]),ox=24,oy=36,ex=18,ey=-14,W=ox+dx+ex+16,H=oy+dy+10;
 function P(x,y,z){return [ox+x*dx+z*ex*1.0,oy+dy-y*dy+z*ey*(-1)*-1]}
 var fx=ox,fy=oy,pts=function(a){return a.map(function(p){return p[0]+','+p[1]}).join(' ')};
 var F=[[fx,fy+0],[fx+dx,fy],[fx+dx,fy+dy],[fx,fy+dy]],K=F.map(function(p){return [p[0]+ex,p[1]+ey]});
 var g='<polygon points="'+pts([F[0],F[1],K[1],K[0]])+'" fill="#e0e7ff" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round"/>'+'<polygon points="'+pts([F[1],F[2],K[2],K[1]])+'" fill="#c7d2fe" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round"/>'+'<polygon points="'+pts(F)+'" fill="#fff" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round"/>'
 +'<polyline points="'+pts([F[3],K[3],K[2]])+'" fill="none" stroke="'+INK+'" stroke-width="2" stroke-dasharray="5 4"/><line x1="'+K[3][0]+'" y1="'+K[3][1]+'" x2="'+K[0][0]+'" y2="'+K[0][1]+'" stroke="'+INK+'" stroke-width="2" stroke-dasharray="5 4"/>';
 var f=svgQ(W+10,H+ -ey,g.replace(/points="/g,'points="'),W+60);
 var nm=cube?'घन':'इष्टिकाचिती',ty=R(5),qt,ans,e,x;
 if(ty===0){ans=6;qt='आकृतीतील '+nm+' याला एकूण किती पृष्ठे असतात?';x=[4,8,12];e=nm+(cube?'ाला ':'ला ')+'६ पृष्ठे असतात.'}
 else if(ty===1){ans=12;qt='आकृतीतील '+nm+' याला एकूण किती कडा असतात?';x=[6,8,10];e=nm+(cube?'ाला ':'ला ')+'१२ कडा असतात.'}
 else if(ty===2){ans=8;qt='आकृतीतील '+nm+' याला एकूण किती शिरोबिंदू असतात?';x=[4,6,12];e=nm+(cube?'ाला ':'ला ')+'८ शिरोबिंदू असतात.'}
 else if(ty===3){ans=cube?6:6;qt='आकृतीतील '+nm+' याची सर्व पृष्ठे कोणत्या आकाराची असतात?';var o2=cube?['चौरस','आयत','त्रिकोण','वर्तुळ']:['आयत','त्रिकोण','वर्तुळ','पंचकोन'];if(true){var oo=shuf(o2),ai2=oo.indexOf(o2[0]);return mk('भूमिती',cube?qt:'आकृतीतील इष्टिकाचितीची पृष्ठे सामान्यतः कोणत्या आकाराची असतात?',f,oo,ai2,cube?'घनाची सर्व पृष्ठे चौरस असतात.':'इष्टिकाचितीची पृष्ठे आयताकार असतात.')}}
 else{ans=cube?12:4;qt=cube?'आकृतीतील घनाच्या एकूण किती कडा समान लांबीच्या असतात?':'आकृतीतील इष्टिकाचितीचे किती कडा एकाच लांबीचे असतात (एका लांबीचा एक गट)?';x=cube?[6,8,4]:[2,6,8];e=cube?'घनाच्या १२ च्या १२ कडा समान असतात.':'इष्टिकाचितीत ४-४ कडांचे ३ गट समान लांबीचे असतात.'}
 var o=numOpts(ans,x).o?null:null;var r=numOpts(ans,x);return mk('भूमिती',qt,f,r.o.map(function(v){return v}),r.a,e)}


/* ---------- ठोकळ्यांचे थर: वरून पाहिलेली आकृती ---------- */
function cubesQ(){var r=2+R(2),c=2+R(2),H=[],cs=40,g='',tot=0,i,j,mx=0;
 for(i=0;i<r;i++){H.push([]);for(j=0;j<c;j++){var h=1+R(4);H[i].push(h);tot+=h;if(h>mx)mx=h}}
 for(i=0;i<r;i++)for(j=0;j<c;j++)g+='<rect x="'+(10+j*cs)+'" y="'+(10+i*cs)+'" width="'+cs+'" height="'+cs+'" fill="#e0e7ff" stroke="'+INK+'" stroke-width="3"/>'+T(10+j*cs+cs/2,10+i*cs+cs/2+7,20,md(H[i][j]),INK,'middle',700);
 var f=svgQ(20+c*cs,20+r*cs,g,20+c*cs+60),ty=R(4),qt,ans,e,x;
 if(ty===0){ans=tot;qt='एकूण किती ठोकळे आहेत?';x=[tot-1,tot+1,r*c];e='सर्व आकडे मिळून '+md(tot)+' ठोकळे.'}
 else if(ty===1){ans=mx;qt='सर्वांत उंच ढिगात किती ठोकळे आहेत?';x=[mx+1,mx-1,tot];e='सर्वांत मोठा आकडा '+md(mx)+'.'}
 else if(ty===2){var cnt=0;for(i=0;i<r;i++)for(j=0;j<c;j++)if(H[i][j]>=2)cnt++;if(cnt===0)return cubesQ();ans=cnt;qt='किती ठिकाणी दोन किंवा त्याहून जास्त ठोकळे एकावर एक ठेवले आहेत?';x=[cnt+1,r*c,cnt-1];e='२ किंवा जास्त आकडे असलेले चौकोन '+md(cnt)+'.'}
 else{var fr=0;for(j=0;j<c;j++){var m2=0;for(i=0;i<r;i++)if(H[i][j]>m2)m2=H[i][j];fr+=m2}ans=fr;qt='आकृतीच्या खालच्या बाजूकडून रचनेकडे पाहिल्यास एकूण किती चौरस दिसतील? (प्रत्येक स्तंभातील सर्वांत उंच ढीग मोजा)';x=[tot,fr+1,fr-1];e='प्रत्येक स्तंभातील सर्वांत मोठे आकडे मिळून '+md(fr)+'.'}
 var o=numOpts(ans,x);return mk('आकृत्या मोजणे','ठोकळे एकावर एक रचले आहेत; आकृती वरून पाहिलेली असून आकडा = त्या जागेवरील ठोकळ्यांची संख्या. '+qt,f,o.o,o.a,e)}


/* ---------- मण्यांचा गणक (अबॅकस) ---------- */
function abacusQ(){var nd=3+R(2),dg=[],i,j,n=0,labs=['एकक','दशक','शतक','सहस्र'],W=40+nd*64,H=150,g='<rect x="6" y="128" width="'+(W-12)+'" height="8" rx="3" fill="#cbd5e1"/>';
 for(i=0;i<nd;i++){var d=(i===0?1:0)+R(i===0?9:10);if(i===nd-1&&d===0)d=1+R(9);dg.push(d)}
 dg.reverse();
 for(i=0;i<nd;i++){var cx=36+i*64,rod=nd-1-i;g+='<line x1="'+cx+'" y1="8" x2="'+cx+'" y2="128" stroke="'+INK+'" stroke-width="3"/>';
  for(j=0;j<dg[i];j++)g+='<ellipse cx="'+cx+'" cy="'+(120-j*11)+'" rx="14" ry="5.5" fill="'+FILL+'" stroke="#fff" stroke-width="1"/>';
  g+=T(cx,148,11,labs[rod],'#475569','middle',700)}
 for(i=0;i<nd;i++)n=n*10+dg[i];
 var f=svgQ(W,H+8,g,W+60),ty=R(4),qt,ans,e,x,k=R(nd),rod2=nd-1-k;
 if(ty===0){ans=n;qt='मण्यांच्या गणकावर दर्शवलेली संख्या कोणती?';x=[parseInt(dg.slice().reverse().join('')),n+10,n-10,n+100];e='प्रत्येक दांडीवरील मणी = त्या स्थानाचा अंक. संख्या '+md(n)+'.'}
 else if(ty===1){ans=dg[k]*Math.pow(10,rod2);qt=md(labs[rod2]?dg[k]:dg[k])+' मणी असलेल्या दांडीची किंमत किती?';qt='"'+labs[rod2]+'" लिहिलेल्या दांडीवरील मण्यांची एकूण किंमत किती?';x=[dg[k],dg[k]*Math.pow(10,Math.min(rod2+1,4)),dg[k]*Math.pow(10,Math.max(rod2-1,0))];e=md(dg[k])+' मणी × '+md(Math.pow(10,rod2))+' = '+md(ans)+'.'}
 else if(ty===2){ans=dg.reduce(function(a,b){return a+b},0);qt='गणकावरील सर्व मण्यांची संख्या (अंकांची बेरीज) किती?';x=[ans+1,ans-1,n%100];e='सर्व दांड्यांवरील मणी मिळून '+md(ans)+'.'}
 else{ans=n+Math.pow(10,nd-1-0>3?3:0);var add=pick([1,10,100]);ans=n+add;qt='या गणकावरील संख्येत '+md(add)+' मिळवल्यास संख्या किती होईल?';x=[n-add,n+add*10,n+add+1];e=md(n)+' + '+md(add)+' = '+md(ans)+'.'}
 var o=numOpts(ans,x);return mk(ty===1?'संख्याज्ञान':'संख्याज्ञान',qt,f,o.o,o.a,e)}


/* ---------- दिशा : मार्ग, होकायंत्र, नकाशा ---------- */
var DN={'0,-1':'उत्तर','0,1':'दक्षिण','1,0':'पूर्व','-1,0':'पश्चिम','1,-1':'ईशान्य','1,1':'आग्नेय','-1,1':'नैऋत्य','-1,-1':'वायव्य'};
var DOPP={'उत्तर':'दक्षिण','दक्षिण':'उत्तर','पूर्व':'पश्चिम','पश्चिम':'पूर्व','ईशान्य':'नैऋत्य','नैऋत्य':'ईशान्य','आग्नेय':'वायव्य','वायव्य':'आग्नेय'};
var DALL=['उत्तर','ईशान्य','पूर्व','आग्नेय','दक्षिण','नैऋत्य','पश्चिम','वायव्य'];
function dirOpts(ans){var c=shuf(DALL.filter(function(x){return x!==ans})).slice(0,3),o=shuf([ans].concat(c));return {o:o,a:o.indexOf(ans)}}
function dirQ(){var ty=R(3),f,qt,e,o;
 if(ty===0){var V=[[0,-1],[0,1],[1,0],[-1,0]],v1=pick(V),v2=pick(V.filter(function(v){return v[0]*v1[0]+v[1]*v1[1]===0})),a=1+R(3),b=1+R(3),u=30,px=[0,0],p1=[v1[0]*a,v1[1]*a],p2=[p1[0]+v2[0]*b,p1[1]+v2[1]*b];
  var xs=[0,p1[0],p2[0]],ys=[0,p1[1],p2[1]],mnx=Math.min.apply(null,xs),mxx=Math.max.apply(null,xs),mny=Math.min.apply(null,ys),mxy=Math.max.apply(null,ys);
  function X(x){return 30+(x-mnx)*u}function Y(y){return 30+(y-mny)*u}
  var W=60+(mxx-mnx)*u+50,H=60+(mxy-mny)*u,nm=['सुरुवात','','शेवट'],g='<defs><marker id="ar" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="'+FILL+'"/></marker></defs>';
  g+='<line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(p1[0])+'" y2="'+Y(p1[1])+'" stroke="'+FILL+'" stroke-width="3" marker-end="url(#ar)"/><line x1="'+X(p1[0])+'" y1="'+Y(p1[1])+'" x2="'+X(p2[0])+'" y2="'+Y(p2[1])+'" stroke="'+FILL+'" stroke-width="3" marker-end="url(#ar)"/>';
  g+='<circle cx="'+X(0)+'" cy="'+Y(0)+'" r="5" fill="#16a34a"/>'+T(X(0)+12,Y(0)+4,13,'अ','#16a34a','start',800)+'<circle cx="'+X(p2[0])+'" cy="'+Y(p2[1])+'" r="5" fill="#dc2626"/>'+T(X(p2[0])+(v2[0]>0?-12:12),Y(p2[1])+(v2[1]!==0?(v2[1]>0?16:-8):-10),13,'ब','#dc2626','middle',800);
  var cx=W-26;g+='<line x1="'+cx+'" y1="'+(H-8)+'" x2="'+cx+'" y2="'+(H-38)+'" stroke="'+INK+'" stroke-width="3" marker-end="url(#ar)"/>'+T(cx,H-42,13,'उ',INK,'middle',800);
  f=svgQ(W,H+8,g,W+40);
  var dx=Math.sign(p2[0]),dy=Math.sign(p2[1]),ans=DN[dx+','+dy];
  if(!ans||(dx===0&&dy===0))return dirQ();
  qt='आकृतीत "अ" या ठिकाणाहून निघालेला मुलगा आकृतीत दाखवल्याप्रमाणे आधी '+md(a)+' एकक व नंतर '+md(b)+' एकक चालून "ब" ला पोहोचला. वर "उ" हे उत्तर दर्शवते. तर "ब" हे ठिकाण "अ" पासून कोणत्या दिशेला आहे?';
  e='"अ" पासून "ब" हे '+ans+' दिशेला आहे.';o=dirOpts(ans)}
 else if(ty===1){var k=R(8),W2=230,cxx=115,cyy=100,g2='',i;
  for(i=0;i<8;i++){var an=i*Math.PI/4,x2=cxx+Math.sin(an)*72,y2=cyy-Math.cos(an)*72;g2+='<line x1="'+cxx+'" y1="'+cyy+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(i===k?'#dc2626':GR)+'" stroke-width="'+(i===k?5:2)+'"/>'+(i%2===0?T(cxx+Math.sin(an)*90,cyy-Math.cos(an)*90+4,13,DALL[i],INK,'middle',800):'')}
  g2+='<circle cx="'+cxx+'" cy="'+cyy+'" r="5" fill="'+INK+'"/>';f=svgQ(230,206,g2,250);
  var oppQ=R(2);var ans2=oppQ?DOPP[DALL[k]]:DALL[k];qt=oppQ?'होकायंत्राच्या आकृतीत लाल रेषा दाखवत असलेल्या दिशेच्या विरुद्ध दिशा कोणती?':'होकायंत्राच्या आकृतीत लाल रेषा कोणती दिशा दर्शवते? (वर उत्तर आहे; आडव्या/उभ्या दिशा तर नावे दिली आहेत)';
  e=oppQ?DALL[k]+' या दिशेची विरुद्ध दिशा '+ans2+'.':'लाल रेषा '+ans2+' दिशा दर्शवते.';o=dirOpts(ans2)}
 else{var P=shuf(['शाळा','बाग','मंदिर','दवाखाना','वाचनालय']),cc=P[0],pl=[[P[1],0,-1],[P[2],1,0],[P[3],0,1],[P[4],-1,0]],g3='';
  pl.forEach(function(p){var x=125+p[1]*90,y=90+p[2]*60;g3+='<line x1="125" y1="90" x2="'+x+'" y2="'+y+'" stroke="'+GR+'" stroke-width="2"/><rect x="'+(x-30)+'" y="'+(y-12)+'" width="60" height="24" rx="8" fill="#fff" stroke="'+INK+'" stroke-width="2"/>'+T(x,y+5,13,p[0],INK,'middle',700)});
  g3+='<rect x="72" y="76" width="106" height="28" rx="12" fill="#e0e7ff" stroke="'+INK+'" stroke-width="2.5"/>'+T(125,95,14,cc,INK,'middle',800);
  g3+='<line x1="228" y1="165" x2="228" y2="135" stroke="'+INK+'" stroke-width="3" marker-end="url(#ar2)"/><defs><marker id="ar2" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="'+INK+'"/></marker></defs>'+T(228,130,13,'उ',INK,'middle',800);
  f=svgQ(260,176,g3,290);var t=pick(pl),dn=DN[t[1]+','+t[2]],ty3=R(2),opts;
  if(ty3===0){qt='नकाशावर "'+cc+'" च्या '+dn+' दिशेला काय आहे? (वर "उ" हे उत्तर दर्शवते)';var pp=pl.filter(function(p){return DN[p[1]+','+p[2]]===dn})[0][0];o={o:[],a:0};var oo=shuf(P.filter(function(x){return x!==cc&&x!==pp}).slice(0,3).concat([pp]));o={o:oo,a:oo.indexOf(pp)};e=cc+' च्या '+dn+' दिशेला '+pp+' आहे.'}
  else{qt='नकाशावर "'+t[0]+'" हे ठिकाण "'+cc+'" च्या कोणत्या दिशेला आहे? (वर "उ" हे उत्तर दर्शवते)';var cands=['उत्तर','दक्षिण','पूर्व','पश्चिम'],ob=shuf(cands);o={o:ob,a:ob.indexOf(dn)};e=t[0]+' हे '+cc+' च्या '+dn+' दिशेला आहे.'}}
 return mk('दिशा',qt,f,o.o,o.a,e)}


/* ---------- English: preposition चित्र, map reading ---------- */
function engPrepQ(){var ty=pick(['on','under','in','between','near','behind']),ob=pick(['ball','cat','book','bag']),g='',ans=ty,bx=pick(['box','table','chair']),qt;
 var ball=function(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="11" fill="#f97316" stroke="'+INK+'" stroke-width="2.5"/>'};
 function table(x){return '<rect x="'+x+'" y="70" width="90" height="10" fill="#a16207" stroke="'+INK+'" stroke-width="2.5"/><line x1="'+(x+10)+'" y1="80" x2="'+(x+10)+'" y2="120" stroke="'+INK+'" stroke-width="5"/><line x1="'+(x+80)+'" y1="80" x2="'+(x+80)+'" y2="120" stroke="'+INK+'" stroke-width="5"/>'}
 function box(x,y,w,h){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#fde68a" stroke="'+INK+'" stroke-width="2.5"/>'}
 var prep={on:['on'],under:['under'],in:['in'],between:['between'],near:['near'],behind:['behind']};
 if(ty==='on'){g=table(40)+ball(85,59);qt='The ball is ......... the table.';ans='on'}
 else if(ty==='under'){g=table(40)+ball(85,108);qt='The ball is ......... the table.';ans='under'}
 else if(ty==='in'){g='<path d="M50 60 L50 115 L140 115 L140 60" fill="#fde68a" stroke="'+INK+'" stroke-width="3"/>'+ball(95,102);qt='The ball is ......... the box.';ans='in'}
 else if(ty==='between'){g=box(20,70,50,50)+box(130,70,50,50)+ball(100,108);qt='The ball is ......... the two boxes.';ans='between'}
 else if(ty==='near'){g=box(30,70,60,50)+ball(125,108);qt='The ball is ......... the box.';ans='near'}
 else{g=ball(95,92)+box(60,75,70,45);qt='The ball is ......... the box.';ans='behind'}
 if(ty==='behind')g='<circle cx="100" cy="66" r="11" fill="#f97316" stroke="'+INK+'" stroke-width="2.5"/>'+box(60,75,80,45);
 var f=svgQ(200,130,g+'<line x1="6" y1="120" x2="194" y2="120" stroke="'+GR+'" stroke-width="3"/>',240),o=shuf(['on','under','in','between','near','behind'].filter(function(x){return x!==ans}).slice(0,6));o=shuf([ans].concat(o.slice(0,3)));
 return mk('Grammar','Look at the picture and fill in the blank with the correct word :  '+qt,f,o,o.indexOf(ans),'The ball is '+ans+' the '+(/table/.test(qt)?'table':/two boxes/.test(qt)?'boxes':'box')+'.')}
var ENDN={'0,-1':'north','0,1':'south','1,0':'east','-1,0':'west'},ENO={north:'south',south:'north',east:'west',west:'east'};
function engMapQ(){var P=shuf(['school','park','temple','hospital','library','market']),cc=P[0],pl=[[P[1],0,-1],[P[2],1,0],[P[3],0,1],[P[4],-1,0]],g3='';
 pl.forEach(function(p){var x=125+p[1]*90,y=90+p[2]*60;g3+='<line x1="125" y1="90" x2="'+x+'" y2="'+y+'" stroke="'+GR+'" stroke-width="2"/><rect x="'+(x-34)+'" y="'+(y-12)+'" width="68" height="24" rx="8" fill="#fff" stroke="'+INK+'" stroke-width="2"/>'+T(x,y+5,13,p[0],INK,'middle',700)});
 g3+='<rect x="85" y="76" width="80" height="28" rx="12" fill="#e0e7ff" stroke="'+INK+'" stroke-width="2.5"/>'+T(125,95,14,cc,INK,'middle',800);
 g3+='<defs><marker id="ar3" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="'+INK+'"/></marker></defs><line x1="238" y1="165" x2="238" y2="135" stroke="'+INK+'" stroke-width="3" marker-end="url(#ar3)"/>'+T(238,130,13,'N',INK,'middle',800);
 var f=svgQ(270,176,g3,300),t=pick(pl),dn=ENDN[t[1]+','+t[2]],qt,o,e,ty=R(2);
 if(ty===0){qt='Look at the map ( N = north ). The '+t[0]+' is to the ......... of the '+cc+'.';var c=shuf(['north','south','east','west']);o=c;e='The '+t[0]+' is to the '+dn+' of the '+cc+'.'}
 else{var op=ENO[dn],pp=pl.filter(function(p){return ENDN[p[1]+','+p[2]]===op})[0][0];qt='Look at the map ( N = north ). Which place is to the '+op+' of the '+cc+'?';var oo=shuf(P.filter(function(x){return x!==cc&&x!==pp}).slice(0,3).concat([pp]));o=oo;dn=null;e='The '+pp+' is to the '+op+' of the '+cc+'.';return mk('Numerical Information',qt,f,oo,oo.indexOf(pp),e)}
 return mk('Numerical Information',qt,f,o,o.indexOf(dn),e)}

/* ---------- नकाशा: घटक/उपघटक → जनरेटर ---------- */
var FIGK={'आकृत्या':'fig','अंक':'digit','अक्षरे':'letter'};
function gens(c,k,g,x){if(+c!==4)return null;
 if(/गणित/.test(k)){if(g==='मापन / महत्त्वमापन'&&/^कालमापन/.test(x))return clockQ;if(g==='अपूर्णांक'&&/^अपूर्णांकाचे अर्थ/.test(x))return fracQ;if(g==='चित्रालेख')return pictoQ;if(g==='संख्याज्ञान'&&/^पाच अंकांपर्यंतच्या/.test(x))return abacusQ;if(g==='भूमिती'&&/^इष्टिकाचिती/.test(x))return solidQ;return null}
 if(/इंग्रजी/.test(k)){if(g==='Stock Expressions'&&/^Correlation/.test(x))return engClockQ;if(g==='Grammar'&&x==='Prepositions')return engPrepQ;if(g==='Numerical Information'&&/^Showing the directions/.test(x))return engMapQ;return null}
 if(!/बुद्धिमत्ता/.test(k))return null;
 if(g==='जलप्रतिबिंब'&&FIGK[x])return function(){return reflQ('v',FIGK[x])};
 if(g==='आरशातील प्रतिमा'&&FIGK[x])return function(){return reflQ('h',FIGK[x])};
 if(g==='वर्गीकरण'&&x==='आकृत्या')return oddQ;
 if(g==='समसंबंध'&&x==='आकृत्या')return analQ;
 if(g==='क्रम ओळखणे'&&x==='आकृत्यांची मालिका')return seqQ;
 if(g==='गटाशी जुळणारे पद'&&x==='आकृत्या')return groupQ;
 if(g==='समान पद ओळखणे')return sameQ;
 if(g==='तर्कसंगती व अनुमान'&&/^अभाषिक/.test(x))return function(){var z=R(6);return z===0?diceQ():z===1?cubesQ():countQ()};
 if(g==='कूटप्रश्न'&&x==='वेन आकृती')return vennQ;
 if(g==='कूटप्रश्न'&&x==='दिशा')return dirQ; if(g==='कूटप्रश्न'&&x==='दिनदर्शिका')return calQ;
 if(g==='कूटप्रश्न'&&x==='रांगेतील स्थान')return rowQ;
 if(g==='कूटप्रश्न'&&/^चौरस, वर्तुळ/.test(x))return gridQ;
 if(g==='क्रम ओळखणे'&&x==='चिन्हांची मालिका')return symQ;
 return null}
function many(fn,n){var out=[],seen={},tr=0;while(out.length<n&&tr<n*8){tr++;var q=fn(),key=q.q+'|'+q.f+'|'+q.o.join('|');if(seen[key])continue;seen[key]=1;out.push(q)}return out}

/* ---------- शिकवण पानांसाठी: संकल्पना चित्र, सोडवलेले उदाहरण, करून पाहा ---------- */
var P0=[{t:'l',x1:14,y1:86,x2:14,y2:38},{t:'l',x1:14,y1:38,x2:62,y2:38},{t:'l',x1:62,y1:38,x2:62,y2:14},{t:'c',x:14,y:86,r:7,f:FILL}];
function conceptRefl(mode,arg){var P=arg&&GL[arg]?bmp(GL[arg]):P0,G='<g opacity=".55">';
 if(mode==='v')return svgQ(240,236,grp(P,70,4,1)+'<rect x="0" y="108" width="240" height="124" fill="#dbeafe"/><path d="M0 108 q10 -7 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke="#2563eb" stroke-width="2.5"/>'+G+grp(tf(P,'v'),70,114,1)+'</g>'+T(6,24,12,'आकृती','#475569','start',700)+T(6,224,12,'प्रतिमा','#1d4ed8','start',700)+T(228,128,12,'पाणी','#1d4ed8','end',700),260);
 return svgQ(340,130,grp(P,10,14,1)+'<rect x="136" y="6" width="8" height="118" fill="#cbd5e1"/><line x1="140" y1="6" x2="140" y2="124" stroke="#475569" stroke-width="3"/>'+G+grp(tf(P,'h'),170,14,1)+'</g>'+T(60,10,12,'आकृती','#475569','middle',700)+T(140,128,12,'आरसा','#475569','middle',700)+T(220,10,12,'प्रतिमा','#1d4ed8','middle',700),340)}
function optGrid(q,hi){var sv=q.o.every(function(o){return o.indexOf('<svg')===0});
 return '<div style="display:grid;grid-template-columns:repeat('+(sv?4:2)+',1fr);gap:6px;margin:8px 0">'+q.o.map(function(o,k){var ok=hi&&k===q.a;return '<div style="text-align:center;border-radius:10px;padding:4px;background:'+(ok?'#dcfce7':'#fff')+';border:'+(ok?'3px solid #16a34a':'1px solid #cbd5e1')+'">'+(sv?o:'<span style="font-size:17px">'+o+'</span>')+'<div style="font-weight:800;font-size:14px">'+(k+1)+'</div></div>'}).join('')+'</div>'}
var TRYQ=null;
function tryHtml(ctx){var fn=gens(4,ctx.k,ctx.g,ctx.x);if(!fn)return '';TRYQ=fn();var q=TRYQ,sv=q.o.every(function(o){return o.indexOf('<svg')===0});
 return '<div style="margin-top:10px;padding:10px;border-radius:12px;background:#fff7ed;border:1px solid #fed7aa"><b>✍️ तुम्ही करून पाहा</b><div style="margin:6px 0">'+q.q+'</div>'+(q.f?'<div style="text-align:center">'+q.f+'</div>':'')+'<style>.sft svg{width:84px;height:84px}</style><div class="sft" style="display:grid;grid-template-columns:repeat('+(sv?2:2)+',1fr);gap:8px;margin:8px 0">'+q.o.map(function(o,k){return '<button id="sft'+k+'" onclick="SCHFIG.tryAns('+k+')" style="display:flex;flex-direction:column;align-items:center;gap:2px;border:1px solid #cbd5e1;border-radius:10px;background:#fff;padding:6px;font:inherit;font-size:16px;color:inherit">'+o+'<b>'+(k+1)+'</b></button>'}).join('')+'</div><div id="sftr"></div></div>'}
function tryAns(k){var q=TRYQ;if(!q||q.done)return;q.done=1;q.o.forEach(function(o,j){var b=document.getElementById('sft'+j);if(!b)return;if(j===q.a)b.style.background='#bbf7d0';else if(j===k)b.style.background='#fecaca'});
 var r=document.getElementById('sftr');if(r)r.innerHTML='<p style="font-weight:800;color:'+(k===q.a?'#15803d':'#b91c1c')+';margin:4px 0">'+(k===q.a?'✅ शाबास! बरोबर.':'❌ चूक — योग्य उत्तर: '+(q.a+1))+'</p><p style="font-size:14px;margin:0">💡 '+q.e+'</p>'}
function demo(key,ctx){var a=key.split(':'),k=a[0];
 if(k==='water')return '<div style="text-align:center;margin-top:8px">'+conceptRefl('v',a[1])+'</div>';
 if(k==='mirror')return '<div style="text-align:center;margin-top:8px">'+conceptRefl('h',a[1])+'</div>';
 if(k==='try')return tryHtml(ctx);
 if(k==='solved'){var fn=gens(4,ctx.k,ctx.g,ctx.x);if(!fn)return '';var q=fn();return '<div style="margin-top:10px;padding:10px;border-radius:12px;background:#eef2ff;border:1px solid #c7d2fe"><b>📝 सोडवलेले उदाहरण</b><div style="margin:6px 0">'+q.q+'</div>'+(q.f?'<div style="text-align:center">'+q.f+'</div>':'')+optGrid(q,1)+'<p style="margin:4px 0;font-weight:800;color:#15803d">✅ उत्तर: '+(q.a+1)+'</p><p style="margin:0;font-size:14px">💡 '+q.e+'</p></div>'}
 return ''}
var ALL=[engPrepQ,engMapQ,dirQ,abacusQ,cubesQ,solidQ,diceQ,engClockQ,clockQ,fracQ,pictoQ,gridQ,symQ,reflQ.bind(null,'v','fig'),reflQ.bind(null,'h','letter'),reflQ.bind(null,'v','digit'),reflQ.bind(null,'h','fig'),oddQ,groupQ,analQ,seqQ,sameQ,countQ,vennQ,calQ,rowQ];
window.SCHFIG={
 has:function(c,k,g,x){return !!gens(c,k,g,x)},
 make:function(c,k,g,x,n){var fn=gens(c,k,g,x);return fn?many(fn,n):[]},
 any:function(n){return many(function(){return pick(ALL)()},n)},
 demo:demo,tryAns:tryAns,
 _all:{engprep:engPrepQ,engmap:engMapQ,dir:dirQ,abacus:abacusQ,cubes:cubesQ,solid:solidQ,dice:diceQ,engclock:engClockQ,clock:clockQ,frac:fracQ,picto:pictoQ,grid:gridQ,sym:symQ,refl:reflQ,odd:oddQ,group:groupQ,anal:analQ,seq:seqQ,same:sameQ,count:countQ,venn:vennQ,cal:calQ,row:rowQ},
 _u:{svgQ:svgQ,svgO:svgO,grp:grp,tf:tf,genFig:genFig,shp:shp,tile:tile,arrowAt:arrowAt,dotsIn:dotsIn,T:T,md:md,reg:reg}
};
})();

/* OMR तपासणीसाठी: छापताना व तपासताना आकृती-प्रश्न सारखेच येण्यासाठी Math.random एका पेपर+विषयासाठी ठराविक (seed) करणे */
window.SCHSEED={on:function(str){var h=2166136261,i;str=String(str);for(i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),16777619)>>>0}var a=h||1;if(!SCHSEED._o)SCHSEED._o=Math.random;Math.random=function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}},off:function(){if(SCHSEED._o){Math.random=SCHSEED._o;SCHSEED._o=null}}};
