/* Sections below the hero: menu picker, pinned process story, contact marquee, footer. */
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const lenis=window.__lenis;
const AR=n=>Math.round(n).toLocaleString('ar-EG',{useGrouping:false});
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- menu picker (works without motion too) ---- */
const items=[{n:'كلاسيك',p:95,img:'img/whole.png',bg:'#c9432a'},{n:'الوش التاني',p:110,img:'img/cut.png',bg:'#1b1612'},{n:'الحشو بس',p:80,img:'img/meat.png',bg:'#3d4a2b'}];
let cur=0,qty=1;const pimg=$('#pimg'),pstage=$('#pstage');const pv={v:95};
function total(){return items[cur].p*qty}
function paint(){const t=total();$('#qn').textContent=AR(qty);$('#gq').textContent=AR(qty);$('#gt').textContent=AR(t);
 const msg=encodeURIComponent(`عايز ${qty} ${items[cur].n} من فرن جلال`);$('#go').href=`https://wa.me/20XXXXXXXXXX?text=${msg}`}
function price(){if(reduce||!window.gsap){$('#pprice').textContent=AR(items[cur].p);return}
 gsap.to(pv,{v:items[cur].p,duration:.7,ease:'power3.out',onUpdate:()=>$('#pprice').textContent=AR(pv.v)})}
function pick(i){if(i===cur&&pimg.dataset.ok)return;cur=i;pimg.dataset.ok=1;
 $$('.opt').forEach((o,k)=>o.classList.toggle('on',k===i));pstage.style.background=items[i].bg;price();paint();
 if(reduce||!window.gsap){pimg.src=items[i].img;return}
 gsap.timeline().to(pimg,{scale:.55,rotation:-35,opacity:0,duration:.28,ease:'power2.in',overwrite:true}).add(()=>{pimg.src=items[i].img}).fromTo(pimg,{scale:.55,rotation:40,opacity:0},{scale:1,rotation:0,opacity:1,duration:.6,ease:'back.out(1.6)'})}
$$('.opt').forEach(o=>o.addEventListener('click',()=>pick(+o.dataset.i)));
$('#qm').onclick=()=>{qty=Math.max(1,qty-1);paint()};$('#qp').onclick=()=>{qty=Math.min(20,qty+1);paint()};
paint();

/* ---- open now (Cairo time, 12:00 to 02:00) ---- */
(function(){const h=+new Intl.DateTimeFormat('en-GB',{hour:'numeric',hour12:false,timeZone:'Africa/Cairo'}).format(new Date());
 const on=(h>=12||h<2);const el=$('#open');el.textContent=on?'مفتوح دلوقتي':'مقفول دلوقتي';el.classList.toggle('off',!on)})();

if(reduce||!window.gsap){return}

/* nav ink follows the section under it */
const setNav=m=>gsap.to('#nav',{color:m==='dark'?'#2a1b12':'#f6ead3',duration:.25,overwrite:true});
$$('[data-nav]').forEach(s=>ScrollTrigger.create({trigger:s,start:'top 40px',end:'bottom 40px',onToggle:self=>{if(self.isActive)setNav(s.dataset.nav)}}));

ScrollTrigger.create({trigger:'#track',start:'bottom 64px',onEnter:()=>$('#nav').classList.add('bl'),onLeaveBack:()=>$('#nav').classList.remove('bl')});
/* floating ingredients: scroll parallax + mouse */
$$('.fl').forEach(f=>{const d=+f.dataset.d;gsap.fromTo(f,{y:-d},{y:d,ease:'none',scrollTrigger:{trigger:'.pick',start:'top bottom',end:'bottom top',scrub:true}})});
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
if(fine){pstage.addEventListener('mousemove',e=>{const r=pstage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  gsap.to(pimg,{x:x*-26,y:y*-18,rotation:x*8,duration:.6,ease:'power3.out',overwrite:'auto'})});
 pstage.addEventListener('mouseleave',()=>gsap.to(pimg,{x:0,y:0,rotation:0,duration:.8,ease:'power3.out'}))}

/* ---- process story: pinned, scrubbed ---- */
const mmq=gsap.matchMedia();
mmq.add('(min-width:0px)',()=>{
 const st=$$('.st'),nums=[[12,'ساعة'],[250,'جرام حشو'],[8,'دقايق في الفرن'],[30,'دقيقة توصيل']];
 const o={v:0};const num=$('#pnum'),unit=$('#punit');
 const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'#story',start:'top top',end:'+=320%',pin:true,scrub:.4,anticipatePin:1,invalidateOnRefresh:true}});
 gsap.set(st,{opacity:0,y:40});
 tl.fromTo('.pdough',{scale:1.18},{scale:1,duration:4},0);
 tl.fromTo('.pline s',{scaleX:0},{scaleX:1,duration:4},0);
 nums.forEach(([to,u],i)=>{const t=i;
  tl.set(unit,{textContent:u},t+.02);
  tl.fromTo(o,{v:0},{v:to,duration:.8,ease:'power2.out',onUpdate:()=>{num.textContent=AR(o.v)}},t+.1);
  tl.fromTo(st[i],{opacity:0,y:40},{opacity:1,y:0,duration:.35,ease:'power3.out'},t+.05);
  if(i<3)tl.to(st[i],{opacity:0,y:-30,duration:.25,ease:'power2.in'},t+.72);
 });
 tl.to('.poven',{clipPath:'inset(0 0 0 0%)',duration:1,ease:'power2.inOut'},1.8);
 tl.fromTo('.poven',{scale:1.15},{scale:1,duration:1.2},1.8);
 /* hero object returns and flies in on step 4 */
 tl.fromTo('.pwhole',{opacity:0,xPercent:-50,yPercent:-50,x:()=>innerWidth*.5,y:()=>innerHeight*.3,rotation:60,scale:.5},
   {opacity:1,x:()=>innerWidth>899?-innerWidth*.22:0,y:()=>innerWidth>899?0:-innerHeight*.02,rotation:-8,scale:1,duration:.9,ease:'power3.out'},2.9);
});

/* ---- contact: marquee rows move with scroll, whole image rotates, magnetic button ---- */
gsap.fromTo('.m1',{xPercent:10},{xPercent:-35,ease:'none',scrollTrigger:{trigger:'.contact',start:'top bottom',end:'bottom top',scrub:true}});
gsap.fromTo('.m2',{xPercent:-45},{xPercent:5,ease:'none',scrollTrigger:{trigger:'.contact',start:'top bottom',end:'bottom top',scrub:true}});
const mob=innerWidth<900;gsap.fromTo('.cimg',{rotation:-30,y:mob?10:80},{rotation:14,y:mob?-10:-40,ease:'none',scrollTrigger:{trigger:'.cta',start:'top bottom',end:'bottom top',scrub:true}});
if(fine)$$('.mag').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.3,y:(e.clientY-r.top-r.height/2)*.4,duration:.4,ease:'power3.out'})});
 b.addEventListener('mouseleave',()=>gsap.to(b,{x:0,y:0,duration:.6,ease:'elastic.out(1,.5)'}))});

/* ---- footer: big wordmark, object rises and spins ---- */
gsap.fromTo('.ft-word img',{y:()=>$('.ft-word').offsetHeight*.9,rotation:50},{y:()=>-$('.ft-word').offsetHeight*.05,rotation:-12,ease:'none',scrollTrigger:{trigger:'.ft',start:'top 85%',end:'bottom bottom',scrub:true}});
gsap.from('.ft-top h2,.ft-top .btn',{y:60,opacity:0,stagger:.12,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.ft',start:'top 80%'}});
gsap.from('.ft-cols>div',{y:30,opacity:0,stagger:.08,duration:.7,ease:'power3.out',scrollTrigger:{trigger:'.ft-cols',start:'top 92%'}});
$('#totop').addEventListener('click',e=>{e.preventDefault();lenis.scrollTo(0,{duration:2})});
})();
