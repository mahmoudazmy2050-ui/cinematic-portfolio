(function(){
if(!window.gsap||!window.ScrollTrigger)return;
gsap.registerPlugin(ScrollTrigger);
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* hero: the lid lifts, the inside lights up */
var hero=$('.hero');
if(hero){
 gsap.from('.hero .ht p,.hero .ht h1',{yPercent:40,opacity:0,duration:1,stagger:.12,ease:'power4.out'});
 var box=$('.box',hero);
 if(!rm){
  hero.classList.add('closed');
  gsap.set('.tray',{opacity:0,scale:.82,yPercent:6});gsap.set('.glow',{opacity:0,scale:.6});
  var tl=gsap.timeline({scrollTrigger:{trigger:hero,start:'top top',end:'+=110%',scrub:.6,pin:true,anticipatePin:1,onLeaveBack:function(){hero.classList.add('closed')}}});
  tl.to('.lid',{yPercent:-260,rotate:-11,xPercent:-8,duration:.8,ease:'power2.in'},0)
    .to('.bow',{rotate:-18,yPercent:-30,duration:.8},0)
    .to('.glow',{opacity:1,scale:1.25,duration:.7},.45)
    .to('.rays',{opacity:1,duration:.6},.55)
    .to('.tray',{opacity:1,scale:1,yPercent:0,duration:.7,ease:'power2.out'},.45)
    .to('.bx',{yPercent:105,opacity:0,duration:.7,ease:'power2.in'},.5)
    .to('.tray img',{scale:1,duration:.7},.45)
    .to('.hero .dn',{opacity:0,duration:.25},0);
  var openIt=function(){var st=tl.scrollTrigger;window.scrollTo({top:st.end,behavior:'smooth'})};
  box.addEventListener('click',openIt);
  box.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openIt()}});
 }else{hero.classList.add('opened')}
}
/* product stage: pinned horizontal story on desktop, stacked reveal elsewhere */
var ps=$('.ps');
if(ps){
 var P=$$('.ps-p',ps),T=$('.ps-t',ps),bar=$('.ps-bar i',ps),n=P.length;
 var mm=gsap.matchMedia();
 mm.add('(min-width:900px) and (prefers-reduced-motion:no-preference)',function(){
  ps.classList.add('pinned');
  var dist=function(){return(n-1)*innerWidth};
  var tw=gsap.fromTo(T,{x:0},{x:dist,ease:'none',scrollTrigger:{trigger:ps,start:'top top',end:function(){return'+='+dist()},pin:true,scrub:.7,anticipatePin:1,invalidateOnRefresh:true,
   snap:{snapTo:1/(n-1),duration:{min:.2,max:.6},ease:'power1.inOut'},
   onUpdate:function(s){var pr=s.progress*(n-1);bar.style.transform='scaleX('+s.progress+')';P.forEach(function(p,i){var d=pr-i;p.style.setProperty('--d',d.toFixed(3));p.style.setProperty('--o',Math.max(0,1-Math.abs(d)*1.15).toFixed(3))})}}});
  var fi=function(e){var pn=e.target.closest&&e.target.closest('.ps-p');if(!pn||!tw.scrollTrigger)return;var i=P.indexOf(pn),t=tw.scrollTrigger;window.scrollTo(0,t.start+(i/(n-1))*(t.end-t.start))};
  ps.addEventListener('focusin',fi);
  return function(){ps.removeEventListener('focusin',fi);ps.classList.remove('pinned');P.forEach(function(p){p.style.removeProperty('--d');p.style.removeProperty('--o')})};
 });
 mm.add('(max-width:899px) and (prefers-reduced-motion:no-preference)',function(){
  P.forEach(function(p){gsap.from($$('.ps-f,.ps-x',p),{y:40,opacity:0,duration:.8,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:p,start:'top 80%'}})});
 });
}
/* box path: a box travels along the line, steps light up as it passes */
var pw=$('.pw');
if(pw){
 var path=$('#pp',pw),L=path.getTotalLength(),tv=$('.tv',pw),sp=$$('.sp',pw),cards=$$('.pt',pw),th=[.02,.5,.94];
 var q=path.cloneNode();q.removeAttribute('id');q.setAttribute('pathLength','1');q.style.cssText='stroke-dasharray:1;stroke-dashoffset:1;stroke-width:6;stroke:var(--ac)';path.parentNode.appendChild(q);
 var at=function(p){p=Math.max(0,Math.min(1,p));var a=path.getPointAtLength(L*p),b=path.getPointAtLength(Math.min(L,L*p+2));return{x:a.x,y:a.y,r:Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI}};
 var put=function(el,c){el.style.left=(c.x/4)+'%';el.style.top=(c.y/5.2)+'%'};
 var render=function(p){
  q.style.strokeDashoffset=1-p;var c=at(p);put(tv,c);tv.style.setProperty('--r',(c.r*.3).toFixed(1)+'deg');
  sp.forEach(function(s,k){var c2=at(p-(k+1)*.03);put(s,c2);s.style.opacity=p>.03?(1-(k+1)/(sp.length+1)).toFixed(2):0});
  cards.forEach(function(el,i){el.classList.toggle('on',p>=th[i])});
  pw.classList.toggle('done',p>=.97)};
 if(rm){cards.forEach(function(el){el.classList.add('on')});q.style.strokeDashoffset=0}
 else{pw.classList.add('live');var o={p:0};render(0);
  gsap.to(o,{p:1,ease:'none',scrollTrigger:{trigger:pw,start:'top 70%',end:'bottom 55%',scrub:.5},onUpdate:function(){render(o.p)}});}
}
})();
