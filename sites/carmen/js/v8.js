/* Carmen v8: flipbook cue, section transitions and scroll-linked reveals */
(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* flipbook: curl + cue until first interaction */
var wrap=$('.fb-wrap');
if(wrap){
 var c=document.createElement('i');c.className='fb-curl';c.setAttribute('aria-hidden','true');wrap.appendChild(c);
 var b=document.createElement('button');b.type='button';b.className='fb-cue';b.innerHTML='←';b.setAttribute('aria-label','اقلبي الصفحة');wrap.appendChild(b);
 var t=function(){wrap.classList.add('touched')};
 b.addEventListener('click',function(){var n=$('.fb-next');if(n)n.click();t()});
 ['pointerdown','keydown','touchstart'].forEach(function(e){$('.fb-stage').addEventListener(e,t,{passive:true})});
 $$('.fb-ctl button,.fb-ctl select').forEach(function(x){x.addEventListener('click',t)});
}
if(!window.gsap||!window.ScrollTrigger||rm)return;
gsap.registerPlugin(ScrollTrigger);
var lite=document.documentElement.classList.contains('lite');
/* section to section: the new section unfolds out of a rounded card as it arrives */
['shelf','sig','build','gal','how','faq','order','where','foot'].forEach(function(id){
 var s=document.getElementById(id);if(!s)return;
 gsap.fromTo(s,{clipPath:'inset(0% 6% 0% 6% round 56px 56px 0 0)'},{clipPath:'inset(0% 0% 0% 0% round 0px 0px 0 0)',ease:'none',
  scrollTrigger:{trigger:s,start:'top 95%',end:'top 40%',scrub:true,onLeave:function(){gsap.set(s,{clearProps:'clipPath'})}}});
});
var F=function(sel,from,to,st){if(!$(sel))return;to.scrollTrigger=st;gsap.fromTo(sel,from,to)};
/* story: ingredients tick in one by one */
F('#story .cd',{xPercent:-12,rotate:-4,opacity:0},{xPercent:0,rotate:0,opacity:1,duration:1,ease:'back.out(1.4)'},{trigger:'#story',start:'top 65%'});
F('#story .cd li',{x:30,opacity:0},{x:0,opacity:1,stagger:.12,duration:.6,ease:'power3.out'},{trigger:'#story .cd',start:'top 75%'});
F('#story .cd li i',{scale:0},{scale:1,stagger:.12,delay:.2,duration:.5,ease:'back.out(3)'},{trigger:'#story .cd',start:'top 75%'});
/* shelf: outline title slides, photos drift at different speeds */
if($('#shelf')){
 gsap.fromTo('#shelf h2',{xPercent:25},{xPercent:-25,ease:'none',scrollTrigger:{trigger:'#shelf',start:'top bottom',end:'bottom top',scrub:true}});
 $$('#shelf figure').forEach(function(f,i){gsap.fromTo(f,{yPercent:i%2?14:-8},{yPercent:i%2?-10:10,ease:'none',scrollTrigger:{trigger:'#shelf',start:'top bottom',end:'bottom top',scrub:true}})});
}
/* signature cards: pop in as a wave */
F('#sig article',{y:80,scale:.85,opacity:0},{y:0,scale:1,opacity:1,stagger:.12,duration:.9,ease:'back.out(1.5)',overwrite:true},{trigger:'#sig .gr',start:'top 85%'});
/* gallery: cards fan out from a pile */
F('#gal .dk figure',{x:function(i){return -i*40},scale:.9,opacity:0},{x:0,scale:1,opacity:1,stagger:.08,duration:1,ease:'power3.out'},{trigger:'#gal .dk',start:'top 90%'});
/* numbers: bubbles pop */

/* faq: envelopes flip up */
F('#faq .e',{rotateX:-70,y:40,opacity:0,transformOrigin:'50% 0'},{rotateX:0,y:0,opacity:1,stagger:.12,duration:.8,ease:'power3.out'},{trigger:'#faq .ew',start:'top 85%'});
/* order: headline grows into place */
if($('#order h2')) gsap.fromTo('#order h2',{scale:.6,opacity:0},{scale:1,opacity:1,ease:'none',scrollTrigger:{trigger:'#order',start:'top 85%',end:'top 35%',scrub:true}});
/* where: map circle opens */
F('#where .wm',{clipPath:'circle(0% at 50% 50%)'},{clipPath:'circle(150% at 50% 50%)',duration:1.4,ease:'power3.out',onComplete:function(){gsap.set('#where .wm',{clearProps:'clipPath'})}},{trigger:'#where',start:'top 70%'});
/* footer: big name rises */
if($('#foot .big b')) gsap.fromTo('#foot .big b',{yPercent:60,opacity:0},{yPercent:0,opacity:1,ease:'none',scrollTrigger:{trigger:'#foot',start:'top 90%',end:'top 30%',scrub:true}});
})();
/* where + footer extras (kept apart so reduced-motion users still get the static map) */
(function(){
var $=function(s,r){return(r||document).querySelector(s)};
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var rt=$('#rt'),tv=$('#rtv');
if(rt&&tv){
 var L=rt.getTotalLength();
 var place=function(p){var pt=rt.getPointAtLength(L*p),q=rt.getPointAtLength(Math.min(L,L*p+2));tv.setAttribute('transform','translate('+pt.x+' '+pt.y+') rotate('+(Math.atan2(q.y-pt.y,q.x-pt.x)*180/Math.PI*0.35)+')')};
 place(rm?1:0);
 if(!rm&&window.gsap&&window.ScrollTrigger){
  rt.style.strokeDasharray=L;rt.style.strokeDashoffset=L;
  var o={p:0};
  gsap.timeline({scrollTrigger:{trigger:'#where',start:'top 60%',end:'bottom 70%',scrub:.8}})
   .fromTo('.pdrop',{y:-120,opacity:0},{y:0,opacity:1,duration:.15,ease:'bounce.out'},0)
   .to(rt,{strokeDashoffset:0,ease:'none',duration:1},0)
   .to(o,{p:1,ease:'none',duration:1,onUpdate:function(){place(o.p)}},0);
  gsap.from('#where .wi li',{x:-40,opacity:0,stagger:.14,duration:.7,ease:'power3.out',scrollTrigger:{trigger:'#where .wi',start:'top 85%'}});
 }
}
/* footer: crumbs burst on tap of the big name, the CTA or the top button */
var burst=function(x,y){if(rm)return;var cols=['#bf2c62','#ffd166','#7fd6e0','#fff','#ff7aa8'];
 for(var i=0;i<18;i++){var c=document.createElement('i');c.className='crumb';c.style.left=x+'px';c.style.top=y+'px';c.style.background=cols[i%5];document.body.appendChild(c);
  var a=Math.random()*Math.PI*2,d=60+Math.random()*120;
  if(window.gsap)gsap.to(c,{x:Math.cos(a)*d,y:Math.sin(a)*d+80,rotate:360,opacity:0,duration:1+Math.random()*.6,ease:'power2.out',onComplete:function(){this.targets()[0].remove()}});else c.remove()}};
['#foot .big','#foot .ft-cta','#foot .top'].forEach(function(s){var e=$(s);if(e)e.addEventListener('pointerdown',function(ev){burst(ev.clientX,ev.clientY)})});
if(!rm&&window.gsap&&window.ScrollTrigger&&$('#foot')){
 gsap.from('#foot .ft-cta',{scale:.8,opacity:0,duration:.9,ease:'back.out(1.6)',scrollTrigger:{trigger:'#foot .ft-cta',start:'top 90%'}});
 gsap.from('#foot .fc',{y:50,opacity:0,stagger:.1,duration:.8,ease:'power3.out',scrollTrigger:{trigger:'#foot .fg',start:'top 88%'}});
 var big=$('#foot .big b');if(big)gsap.fromTo(big,{color:'#ffd3e0'},{color:'#ff7aa8',repeat:-1,yoyo:true,duration:2.4,ease:'sine.inOut'});
}
})();
/* numbers: pinned stage, colour worlds open as circles, icons are counted in */
(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var sec=$('#num');if(!sec||!window.gsap||!window.ScrollTrigger)return;
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;if(rm)return;
var P=$$('.nm-p',sec),D=$$('.nm-dots i',sec);
var mm=gsap.matchMedia();
mm.add('(min-width:900px)',function(){
 sec.classList.add('pinned');
 var o=P.map(function(p){return{v:0,el:$('.nm-n',p),n:+$('.nm-n',p).dataset.n}});
 var tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:sec,start:'top top',end:'+=320%',pin:true,scrub:.6,anticipatePin:1,
  onUpdate:function(s){var k=Math.min(3,Math.floor(s.progress*4));D.forEach(function(d,i){d.classList.toggle('on',i===k)});sec.style.setProperty('--hc',getComputedStyle(P[k]).getPropertyValue('--fg'));D.forEach(function(d){d.style.background=getComputedStyle(P[k]).getPropertyValue('--fg')})}}});
 P.forEach(function(p,i){
  var t=i*1;
  if(i>0)tl.fromTo(p,{clipPath:'circle(0% at 50% 60%)'},{clipPath:'circle(150% at 50% 60%)',duration:.45},t-.1);
  else gsap.set(p,{clipPath:'none'});
  tl.fromTo(o[i],{v:0},{v:o[i].n,duration:.6,onUpdate:function(){o[i].el.textContent=Math.round(o[i].v)}},t);
  tl.fromTo($$('.ic',p),{scale:0,rotate:-40},{scale:1,rotate:0,duration:.5,stagger:{each:.5/Math.max(4,$$('.ic',p).length),from:'start'},ease:'back.out(2)'},t);
  tl.fromTo($('.nm-l',p),{y:30,opacity:0},{y:0,opacity:1,duration:.4},t+.1);
 });
 return function(){sec.classList.remove('pinned');P.forEach(function(p,i){gsap.set(p,{clearProps:'clipPath'});o[i].el.textContent=o[i].n})};
});
mm.add('(max-width:899px)',function(){
 P.forEach(function(p){var el=$('.nm-n',p),n=+el.dataset.n,ob={v:0};
  gsap.fromTo($$('.ic',p),{scale:0},{scale:1,stagger:.04,duration:.5,ease:'back.out(2)',scrollTrigger:{trigger:p,start:'top 70%'}});
  gsap.to(ob,{v:n,duration:1.2,ease:'power2.out',onUpdate:function(){el.textContent=Math.round(ob.v)},scrollTrigger:{trigger:p,start:'top 70%'}});
 });
});
})();
