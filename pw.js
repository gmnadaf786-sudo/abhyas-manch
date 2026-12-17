/* घातांक: स्क्रीनवर x^2 ऐवजी x² (<sup>) दाखवतो. डेटा बदलत नाही. */
(function(){
var B='[0-9A-Za-z\\u00B2\\u00B3\\u00B9\\u2070-\\u209F\\u02B0-\\u02FF\\u1D2C-\\u1D6A\\u0966-\\u096F\\u0CE6-\\u0CEF)\\]]',
X='(\\([^()\\n]{1,12}\\)|\\{[^{}\\n]{1,12}\\}|[-−]?[0-9\\u0966-\\u096F\\u0CE6-\\u0CEF]+|[A-Za-z](?![A-Za-z])|\\?|□)',
RE=new RegExp('('+B+')\\^'+X,'g'),SKIP=/^(SCRIPT|STYLE|TEXTAREA|OPTION|SELECT|SUP|CODE|PRE)$/i;
function fix(n){var s=n.nodeValue,p=n.parentNode;if(!p||s.indexOf('^')<0||SKIP.test(p.nodeName)||p.isContentEditable||p.namespaceURI!=='http://www.w3.org/1999/xhtml')return;
RE.lastIndex=0;var m,last=0,box=null;
while((m=RE.exec(s))){if(!box)box=document.createElement('span');
box.appendChild(document.createTextNode(s.slice(last,m.index)+m[1]));
var e=document.createElement('sup');e.textContent=m[2].replace(/^[({]|[)}]$/g,'');e.style.lineHeight='0';box.appendChild(e);last=RE.lastIndex}
if(!box)return;box.appendChild(document.createTextNode(s.slice(last)));p.replaceChild(box,n)}
function walk(r){if(r.nodeType===3){fix(r);return}if(r.nodeType!==1||SKIP.test(r.nodeName))return;
var w=document.createTreeWalker(r,4),a=[],n;while((n=w.nextNode()))a.push(n);a.forEach(fix)}
function go(){walk(document.body);new MutationObserver(function(l){l.forEach(function(x){if(x.type==='characterData')fix(x.target);else [].forEach.call(x.addedNodes,walk)})}).observe(document.body,{childList:true,characterData:true,subtree:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
