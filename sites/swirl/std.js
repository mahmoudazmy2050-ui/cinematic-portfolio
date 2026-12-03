/* shared mechanics: lite mode, mobile menu (focus trap, Esc), scroll-in for [data-in] */
(function(){
var q=new URLSearchParams(location.search),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(q.has('lite')||rm)document.documentElement.classList.add('lite');
var b=document.getElementById('mbtn'),o=document.getElementById('mov'),last;
function open(v){o.hidden=!v;b.setAttribute('aria-expanded',String(v));document.documentElement.classList.toggle('mo',v);
 if(v){last=document.activeElement;o.querySelector('a,button').focus()}else if(last){last.focus()}}
if(b&&o){o.hidden=true;b.addEventListener('click',function(){open(o.hidden)});
 o.addEventListener('click',function(e){if(e.target.closest('a,.mx'))open(false)});
 document.addEventListener('keydown',function(e){if(o.hidden)return;
  if(e.key==='Escape'){open(false);return}
  if(e.key==='Tab'){var f=[].slice.call(o.querySelectorAll('a,button')),i=f.indexOf(document.activeElement);
   if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
 matchMedia('(min-width:821px)').addEventListener('change',function(m){if(m.matches&&!o.hidden)open(false)});}
/* decorative layers out of the accessibility tree */
function hid(){['#gl','canvas','#loader','#cur','.lt','#ink','.cursor','.grain'].forEach(function(s){document.querySelectorAll(s).forEach(function(e){e.setAttribute('aria-hidden','true')})})}
document.querySelectorAll('a[data-label]').forEach(function(a){if(!a.textContent.trim()&&!a.getAttribute('aria-label'))a.setAttribute('aria-label',a.getAttribute('data-label'))});
hid();addEventListener('load',function(){hid();setTimeout(hid,800)});
/* footer cards: staggered fly-in + mouse tilt (desktop, motion allowed) */
var cards=[].slice.call(document.querySelectorAll('.fcard'));
if(cards.length&&!document.documentElement.classList.contains('lite')){
 if(window.gsap&&window.ScrollTrigger)gsap.from(cards,{y:80,rotate:function(i){return i%2?5:-5},opacity:0,duration:.9,ease:'back.out(1.5)',stagger:.12,clearProps:'transform,opacity',scrollTrigger:{trigger:cards[0].parentNode,start:'top 92%'}});
 if(!matchMedia('(pointer:coarse)').matches)cards.forEach(function(c){
  c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(900px) translateY(-8px) rotateY('+(-x*9)+'deg) rotateX('+(y*7)+'deg)'});
  c.addEventListener('pointerleave',function(){c.style.transform=''})});}
})();
