/* Carmen v10: menu stage parallax + footer finale scrub (loops in CSS so they run in every mode) */
(function(){
if(!window.gsap||!window.ScrollTrigger||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var Q=function(s){return[].slice.call(document.querySelectorAll(s))};
Q('#menu .mf').forEach(function(e,i){gsap.fromTo(e,{y:i%2?-60:60},{y:i%2?60:-60,ease:'none',scrollTrigger:{trigger:'#menu',start:'top bottom',end:'bottom top',scrub:true}})});
if(Q('#menu .fb-head h2')[0])gsap.fromTo('#menu .fb-head h2',{y:50,opacity:0},{y:0,opacity:1,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'#menu',start:'top 70%'}});
})();
(function(){
if(!window.gsap||!window.ScrollTrigger||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var Q=function(s){return[].slice.call(document.querySelectorAll(s))};
/* book rises and lays flat */
if(Q('#menu .fb-wrap')[0])gsap.fromTo('#menu .fb-wrap',{scale:.86,y:90,opacity:.2,transformOrigin:"50% 100%"},{scale:1,y:0,opacity:1,ease:"none",scrollTrigger:{trigger:'#menu .fb-stage',start:'top 92%',end:'top 40%',scrub:.6}});
/* cookies drop into the footer and bounce */
var pc=Q('#foot .pc');
if(pc.length){
 gsap.fromTo(pc,{y:-520,rotate:function(i){return -180+i*20},opacity:0},{y:0,rotate:function(i,t){return parseFloat(getComputedStyle(t).getPropertyValue('--r'))},opacity:1,duration:1.3,ease:'bounce.out',stagger:{each:.07,from:'random'},clearProps:'transform,opacity',scrollTrigger:{trigger:'#foot .fg',start:'top 85%'}});
 var pile=document.querySelector('#foot .ft-pile');
 pile.addEventListener('pointerdown',function(ev){var cols=['#bf2c62','#ffd166','#7fd6e0','#fff','#ff7aa8'];for(var i=0;i<14;i++){var c=document.createElement('i');c.className='crumb';c.style.left=ev.clientX+'px';c.style.top=ev.clientY+'px';c.style.background=cols[i%5];document.body.appendChild(c);var a=Math.random()*6.28,d=50+Math.random()*100;gsap.to(c,{x:Math.cos(a)*d,y:Math.sin(a)*d+70,opacity:0,duration:1,ease:'power2.out',onComplete:function(){this.targets()[0].remove()}})}});
}
})();
