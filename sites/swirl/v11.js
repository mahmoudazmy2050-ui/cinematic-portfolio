(function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return[].slice.call(document.querySelectorAll(s))};
var lite=document.documentElement.classList.contains('lite')||matchMedia('(prefers-reduced-motion:reduce)').matches;
var D=[['Original','Cold brew, oat milk, a slow caramel pour.','#c9915a','#6b3a1a'],['Vanilla Cloud','Madagascar vanilla and a cap of cold foam.','#e9d7b4','#8a5a2a'],['Caramel Crush','Salted caramel, crushed ice, double shot.','#b0561a','#3a1c0c']];
var bs=$$('.pk-b button'),dd=$('#pkD'),l1=$('#pkL1'),l2=$('#pkL2');
function pick(i){bs.forEach(function(b,k){b.classList.toggle('on',k===i)});dd.textContent=D[i][1];
 if(window.gsap){gsap.to(l1,{attr:{fill:D[i][2]},duration:.5});gsap.to(l2,{attr:{fill:D[i][3]},duration:.5});gsap.fromTo('#pkV svg',{rotation:-6},{rotation:0,duration:.5,ease:'back.out(3)',transformOrigin:'50% 80%'})}else{l1.setAttribute('fill',D[i][2]);l2.setAttribute('fill',D[i][3])}}
bs.forEach(function(b,i){b.addEventListener('click',function(){pick(i)})});if(bs.length)pick(0);
var sec=$('#layers');if(!sec)return;
if(!window.gsap||!window.ScrollTrigger||lite){['#lyA','#lyB','#lyC'].forEach(function(s){$(s).setAttribute('opacity',1)});return}
gsap.registerPlugin(ScrollTrigger);
var A=$('#lyA'),B=$('#lyB'),C=$('#lyC'),tx=$('.ly-t p'),cur=-1,T=['Steep. 18 hours, cold, coarse grind.','Pour. Oat milk poured slow so it layers.','Swirl. A ribbon of salted caramel on top.'];
ScrollTrigger.create({trigger:sec,start:'top top',end:'bottom bottom',scrub:.4,onUpdate:function(s){var p=s.progress;
 var a=Math.min(1,p/.3),b=Math.max(0,Math.min(1,(p-.3)/.3)),c=Math.max(0,Math.min(1,(p-.65)/.25));
 A.setAttribute('y',380-a*160);A.setAttribute('height',a*160);B.setAttribute('y',220-b*130);B.setAttribute('height',b*130);C.setAttribute('opacity',c);C.setAttribute('transform','translate(0,'+(1-c)*-30+')');
 var k=p<.3?0:p<.65?1:2;if(k!==cur){cur=k;tx.textContent=T[k]}}});
gsap.from('#pick h2,.pk-b button,#pkV',{y:40,stagger:.1,duration:.7,scrollTrigger:{trigger:'#pick',start:'top 75%'}});
})();
