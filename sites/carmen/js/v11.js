(function(){
if(matchMedia('(prefers-reduced-motion:reduce)').matches||matchMedia('(pointer:coarse)').matches)return;
document.querySelectorAll('#foot .fc').forEach(function(c){
 c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='translateY(-10px) rotateY('+(-x*10)+'deg) rotateX('+(y*8)+'deg)'});
 c.addEventListener('pointerleave',function(){c.style.transform=''});
});
})();
(function(){
if(!window.gsap||!window.ScrollTrigger||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var c=[].slice.call(document.querySelectorAll('#foot .fc'));
if(c.length)gsap.from(c,{y:90,rotate:function(i){return i%2?6:-6},opacity:0,duration:.9,ease:'back.out(1.6)',stagger:.12,clearProps:'transform,opacity',scrollTrigger:{trigger:'#foot .fg',start:'top 92%'}});
})();
