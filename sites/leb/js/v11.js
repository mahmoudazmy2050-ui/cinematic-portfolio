(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var lite=document.documentElement.classList.contains('lite')||matchMedia('(prefers-reduced-motion:reduce)').matches;
var M=window.MENU||[];
/* table */
var want=[['حمص بالطحينة','f'],['بابا غنوج','e'],['تبولة','e'],['كبة لحم','b'],['زعتر','a'],['فتة دجاج مع الحمص','c']];
function find(n){for(var i=0;i<M.length;i++)for(var j=0;j<M[i].items.length;j++)if(M[i].items[j].n===n)return M[i].items[j]}
var tb=$('#tbT'),ch=$('#tbC'),sumEl=$('#tbS'),placed={};
if(tb&&ch){
 function sum(){var s=0,c=0;for(var k in placed){s+=parseFloat(placed[k].p);c++}sumEl.textContent=c?('على السفرة '+c+' · '+s.toFixed(2).replace(/\.00$/,'')+' ج'):'السفرة فاضية'}
 function add(n,img,x,y,btn){if(placed[n])return;var it=find(n);if(!it)return;var d=document.createElement('div');d.className='pl';d.innerHTML='<img alt="" src="images/'+img+'.jpg">';
  var N=Object.keys(placed).length,a=N*(2*Math.PI/6)-Math.PI/2;
  d.style.left=(50+34*Math.cos(a))+'%';d.style.top=(50+34*Math.sin(a))+'%';d.dataset.n=n;tb.appendChild(d);placed[n]={p:it.p,el:d};btn.classList.add('on');$('.hint',tb).style.display='none';
  if(window.gsap)gsap.from(d,{scale:0,rotate:-90,duration:.6,ease:'back.out(2)'});sum()}
 function rem(n,btn){if(!placed[n])return;placed[n].el.remove();delete placed[n];btn.classList.remove('on');
  var i=0;for(var k in placed){var a=i*(2*Math.PI/6)-Math.PI/2;placed[k].el.style.left=(50+34*Math.cos(a))+'%';placed[k].el.style.top=(50+34*Math.sin(a))+'%';i++}
  if(!i)$('.hint',tb).style.display='';sum()}
 want.forEach(function(w){var it=find(w[0]);if(!it)return;var b=document.createElement('button');b.type='button';b.className='chip';b.innerHTML='<b></b><span></span>';$('b',b).textContent=w[0];$('span',b).textContent=it.p+' ج';ch.appendChild(b);
  var sx,sy,mv=false,gh;
  b.addEventListener('pointerdown',function(e){sx=e.clientX;sy=e.clientY;mv=false;b.setPointerCapture(e.pointerId)});
  b.addEventListener('pointermove',function(e){if(!b.hasPointerCapture(e.pointerId))return;if(!mv&&Math.hypot(e.clientX-sx,e.clientY-sy)>8){mv=true;gh=b.cloneNode(true);gh.classList.add('drag');document.body.appendChild(gh)}if(gh){gh.style.left=e.clientX+'px';gh.style.top=e.clientY+'px'}});
  b.addEventListener('pointerup',function(e){if(gh){gh.remove();gh=null}
   if(!mv){placed[w[0]]?rem(w[0],b):add(w[0],w[1],0,0,b);return}
   var r=tb.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;if(Math.hypot(e.clientX-cx,e.clientY-cy)<r.width/2)add(w[0],w[1],0,0,b);else rem(w[0],b)});
 });sum()}
if(!window.gsap||!window.ScrollTrigger){$$('.vrv').forEach(function(e){e.style.opacity=1;e.style.transform='none'});return}
gsap.registerPlugin(ScrollTrigger);
var sec=$('#book'),lv=$$('.bk-p',sec),n=lv.length;
lv.forEach(function(l,i){l.style.zIndex=n-i});
if(lite){sec.style.height='auto';lv.forEach(function(l){l.style.position='relative'})}
else{var tl=gsap.timeline({scrollTrigger:{trigger:sec,start:'top top',end:'bottom bottom',scrub:.5}});
 lv.forEach(function(l,i){tl.to(l,{rotationY:-180,duration:1,ease:'power2.inOut',onUpdate:function(){var p=gsap.getProperty(l,'rotationY');l.style.zIndex=p<-90?i+1:n-i}},i*1.15)});tl.to({},{duration:.4})}
function words(h){if(h.dataset.sp)return;h.dataset.sp=1;
 (function walk(nd){[].slice.call(nd.childNodes).forEach(function(c){
  if(c.nodeType===3){var f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(p){if(!p)return;if(/^\s+$/.test(p)){f.append(p);return}
   var s=document.createElement('span');s.className='wm';var q=document.createElement('span');q.className='w';q.textContent=p;s.append(q);f.append(s)});c.replaceWith(f)}else if(c.nodeType===1)walk(c)})})(h);
 gsap.fromTo($$('.w',h),{yPercent:110,rotate:5},{yPercent:0,rotate:0,duration:.9,ease:'power4.out',stagger:.08,scrollTrigger:{trigger:h,start:'top 86%',once:true}})}
if(!lite){$$('.v11 h2').forEach(words);$$('.vrv').forEach(function(el){gsap.to(el,{opacity:1,y:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}})})}
setTimeout(function(){ScrollTrigger.refresh()},500);
})();
