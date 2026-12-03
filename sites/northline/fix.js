/* generic a11y repairs: link names, heading order, decorative layers */
(function(){
function run(){
 var ar=document.documentElement.lang==='ar';
 document.querySelectorAll('a[href],button').forEach(function(a){
  if(a.getAttribute('aria-label')||a.getAttribute('aria-labelledby'))return;
  var t=(a.textContent||'').trim();var im=a.querySelector('img[alt]:not([alt=""])');
  if(t||im)return;
  var l=a.getAttribute('data-label')||a.getAttribute('title')||'';
  if(!l){var h=a.getAttribute('href')||'';if(h.charAt(0)==='#'&&h.length>1){var el=document.getElementById(h.slice(1));var hh=el&&el.querySelector('h1,h2,h3');l=hh?hh.textContent.trim().slice(0,40):h.slice(1)}
   else if(/wa\.me|whatsapp/i.test(h))l='WhatsApp';else if(/instagram/i.test(h))l='Instagram';else if(/tel:/i.test(h))l=ar?'اتصال':'Call';else l=(document.title||'').split(/[—|-]/)[0].trim()||(ar?'الصفحة الرئيسية':'Home')}
  a.setAttribute('aria-label',l)});
 var prev=0;document.querySelectorAll('h1,h2,h3,h4,h5,h6,[role=heading]').forEach(function(h){
  var n=h.getAttribute('role')==='heading'?+(h.getAttribute('aria-level')||2):+h.tagName.charAt(1);
  if(prev&&n>prev+1){h.setAttribute('aria-level',String(prev+1));n=prev+1}else if(h.hasAttribute('aria-level')&&h.tagName!=='DIV'&&+h.getAttribute('aria-level')>prev+1&&prev){h.setAttribute('aria-level',String(prev+1));n=prev+1}
  prev=n});
 document.querySelectorAll('#pre,.pre,.loader,.curtain,.boot,.intro,.cur,.cursor,.grain,.progress').forEach(function(e){if(!e.querySelector('a,button,input,h1,h2'))e.setAttribute('aria-hidden','true')});
 document.querySelectorAll('input:not([type=hidden]):not([aria-label]),select:not([aria-label]),textarea:not([aria-label])').forEach(function(f){var id=f.id;if(id&&document.querySelector('label[for="'+id+'"]'))return;if(f.closest('label'))return;f.setAttribute('aria-label',f.getAttribute('placeholder')||f.getAttribute('name')||id||(ar?'حقل':'Field'))});

 document.querySelectorAll('img:not([alt])').forEach(function(i){i.setAttribute('alt','')});
 document.querySelectorAll('h1,h2,h3,h4,h5,h6').forEach(function(h){if(!h.textContent.trim()&&!h.querySelector('img[alt]:not([alt=""])')&&!h.getAttribute('aria-label'))h.setAttribute('aria-hidden','true')});
 var ft=[].filter.call(document.querySelectorAll('footer'),function(f){return !f.closest('article,section,aside,nav,header,main')&&!f.hasAttribute('data-fw')});
 ft.slice(1).forEach(function(f,i){var w=document.createElement('div');w.style.display='contents';w.setAttribute('role','region');w.setAttribute('aria-label',(ar?'معلومات إضافية ':'More info ')+(i+1));f.parentNode.insertBefore(w,f);w.appendChild(f);f.setAttribute('role','group');f.setAttribute('data-fw','1');f.setAttribute('aria-label',(ar?'تذييل ':'Footer ')+(i+2))});
 document.querySelectorAll('th:empty,td[role=columnheader]:empty').forEach(function(h){h.innerHTML='<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">'+(ar?'عمود':'Column')+'</span>'});
 if(![].some.call(document.querySelectorAll('h1'),function(x){return x.getClientRects().length&&!x.hasAttribute('data-srh1')})){document.querySelectorAll('[data-srh1]').forEach(function(x){x.remove()});var h1=document.createElement('h1');h1.textContent=document.title;h1.setAttribute('data-srh1','');h1.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)';(document.querySelector('main')||document.body).prepend(h1)}
 document.querySelectorAll('div[aria-label]:not([role]),span[aria-label]:not([role]),p[aria-label]:not([role]),i[aria-label]:not([role]),b[aria-label]:not([role])').forEach(function(e){e.setAttribute('role','group')});
 var seen={};document.querySelectorAll('nav,aside,section[aria-label],[role=region][aria-label]').forEach(function(n,i){var l=n.getAttribute('aria-label');if(!l){if(n.tagName==='NAV'&&document.querySelectorAll('nav').length>1){n.setAttribute('aria-label',(ar?'قائمة ':'Menu ')+(i+1))}return}if(seen[l]){n.setAttribute('aria-label',l+' '+(seen[l]+1));seen[l]++}else seen[l]=1});
 var L='main,header,nav,footer,aside,form,section[aria-label],section[aria-labelledby],[role=region],[role=banner],[role=main],[role=navigation],[role=contentinfo],[role=complementary],[role=dialog],[role=alert]';
 var k=0;[].slice.call(document.body.children).forEach(function(e){var t=e.tagName;if(/^(SCRIPT|STYLE|LINK|NOSCRIPT|TEMPLATE|CANVAS|SVG|BR)$/.test(t))return;if(e.matches(L)||e.querySelector(L)&&!e.textContent.trim())return;if(e.getAttribute('aria-hidden')==='true'||e.hasAttribute('hidden'))return;if(e.querySelector('main,[role=main]'))return;if(!e.textContent.trim()&&!e.querySelector('img,input,button,a'))return;if(e.classList.contains('skip'))return;if(!/^(DIV|SECTION|ARTICLE)$/.test(t)){var w=document.createElement('div');w.style.display='contents';e.parentNode.insertBefore(w,e);w.appendChild(e);e=w}e.setAttribute('role','region');if(!e.getAttribute('aria-label'))e.setAttribute('aria-label',(ar?'قسم ':'Section ')+(++k))});
 [].slice.call(document.querySelectorAll('main > *,main > * > *')).forEach(function(e){if(e.matches(L)||/^(SCRIPT|STYLE)$/.test(e.tagName))return});
 document.querySelectorAll('*').forEach(function(e){if(e.scrollWidth>e.clientWidth+4&&/(auto|scroll)/.test(getComputedStyle(e).overflowX)&&!e.hasAttribute('tabindex')&&!e.querySelector('a,button,input,[tabindex]')){e.setAttribute('tabindex','0');e.setAttribute('role','region');if(!e.getAttribute('aria-label'))e.setAttribute('aria-label',ar?'محتوى قابل للتمرير':'Scrollable content')}});
 document.querySelectorAll('canvas,svg:not([role=img])').forEach(function(e){if(!e.getAttribute('aria-label')&&!e.querySelector('title'))e.setAttribute('aria-hidden','true')});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
addEventListener('load',function(){setTimeout(run,600);setTimeout(run,2500);setTimeout(run,5000)});
})();
