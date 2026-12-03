gsap.registerPlugin(ScrollTrigger);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const mob=()=>innerWidth<900;
const AR=n=>String(Math.round(n)).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]).replace(/\B(?=(\d{3})+(?!\d))/g,'٬');
const lenis=new Lenis({smoothWheel:true,lerp:.1});window.__lenis=lenis;
lenis.on('scroll',ScrollTrigger.update);
gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
ScrollTrigger.config({ignoreMobileResize:true});
lenis.stop();

/* towers layout */
const M=mob();
$$('.tw').forEach(t=>{
  const h=+t.dataset.h*(M?(t.closest('#front')?.5:.7):1),x=+t.dataset.x;
  t.style.height=h+'svh';t.style.left=x+'%';gsap.set(t,{xPercent:-50});
});
if(M){$$('#back .tw')[1].style.display='none';$$('#back .tw')[3].style.display='none';
  const f=$$('#front .tw');f[0].style.left='-2%';f[1].style.left='102%';f[2].style.display='none'}

/* loader tiles */
const cols=M?5:9,rows=M?9:6;
const tl=$('#tiles');tl.style.setProperty('--c',cols);tl.style.setProperty('--r',rows);
for(let i=0;i<cols*rows;i++)tl.appendChild(document.createElement('i'));
const tiles=$$('#tiles i');

/* intro */
const back=$$('#back .tw'),front=$$('#front .tw');
gsap.set([back,front],{yPercent:105});
gsap.set('.ground img',{yPercent:60});
gsap.set('.nav',{yPercent:-160});
gsap.set(['.eyebrow','.lead','.cta','.hint'],{autoAlpha:0,y:24});
gsap.set('h1 b',{yPercent:115});
gsap.set('.cloud',{autoAlpha:0,x:60});
const intro=gsap.timeline({delay:.3,defaults:{ease:'power3.out'},onComplete:()=>{lenis.start();$('#loader').remove()}});
intro.from('.lg',{scale:.7,autoAlpha:0,duration:.7,ease:'back.out(1.6)'})
 .to('.lg',{autoAlpha:0,scale:1.15,duration:.45,ease:'power2.in'},'+=.25')
 .to(tiles,{scale:0,duration:.6,ease:'power3.inOut',stagger:{amount:.9,from:'start',grid:[rows,cols]}},'-=.1')
 .to(back,{yPercent:0,duration:1.5,stagger:.14,ease:'expo.out'},'-=.7')
 .to(front,{yPercent:0,duration:1.5,stagger:.12,ease:'expo.out'},'-=1.2')
 .to('.ground img',{yPercent:0,duration:1.3},'-=1.2')
 .to('.cloud',{autoAlpha:1,x:0,duration:1.2},'-=1.2')
 .to('.nav',{yPercent:0,duration:.9,ease:'back.out(1.5)'},'-=.8')
 .to('h1 b',{yPercent:0,duration:1.1,stagger:.12,ease:'expo.out'},'-=1')
 .to(['.eyebrow','.lead','.cta','.hint'],{autoAlpha:1,y:0,duration:.8,stagger:.1},'-=.7');

/* hero scroll dolly */
const hs=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'#hero',start:'top top',end:'+=230%',pin:true,scrub:.35,anticipatePin:1}});
hs.to('.dusk',{opacity:1},0).to('.sun',{opacity:.9,yPercent:-30},.2)
 .to('.sky',{opacity:.2},0)
 .to('#back',{scale:1.35,transformOrigin:'50% 100%'},0)
 .to('#front',{scale:1.9,transformOrigin:'50% 100%'},0)
 .to(front.filter((_,i)=>i!=1),{xPercent:i=>[-50,0,-50][i]},0)
 .to('.headline',{scale:1.25,yPercent:-30,autoAlpha:0},.05)
 .to('.ground',{yPercent:30},0)
 .to('.cloud',{y:-80},0)
 .to('.hint',{autoAlpha:0},0);
// dolly flies the side towers outward
hs.to(front[0],{xPercent:-120},0).to(front[1],{xPercent:20},0);

/* nav v2 */
const nav=$('#nav'),mm=$('#mmenu');
$('#burger').addEventListener('click',()=>{const o=!mm.classList.contains('open');mm.classList.toggle('open',o);nav.classList.toggle('open',o);o?lenis.stop():lenis.start()});
$$('#mmenu a').forEach(a=>a.addEventListener('click',()=>{mm.classList.remove('open');nav.classList.remove('open');lenis.start()}));
ScrollTrigger.create({start:0,end:'max',onUpdate:s=>gsap.set('#prog',{scaleX:s.progress})});
ScrollTrigger.create({trigger:'#journey',start:'top 40px',end:'max',onToggle:s=>nav.classList.toggle('dark',s.isActive)});
['journey','residences','calc','story','contact'].forEach(id=>ScrollTrigger.create({trigger:'#'+id,start:'top 50%',end:'bottom 50%',onToggle:s=>{const l=document.querySelector('#links a[data-s="'+id+'"]');if(l)l.classList.toggle('on',s.isActive)}}));

/* journey: city > compound > villa > door > inside */
gsap.set(['.compound','.villa','.living'],{opacity:0});
const jt=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'#journey',start:'top top',end:'bottom bottom',scrub:.4}});
const U=(t)=>t; // units 0..9
jt.fromTo('.compound',{opacity:0,scale:1.5,transformOrigin:'50% 60%'},{opacity:1,scale:1,duration:1.3},0)
  .to('.jt1',{opacity:1,y:0,duration:.4},.7).to('.jt1',{opacity:0,duration:.4},2.1)
  // dive to a villa
  .to('.compound',{scale:3.2,transformOrigin:'30% 82%',duration:2},1.8)
  .fromTo('.villa',{opacity:0,scale:1.35},{opacity:1,scale:1,duration:1.4},2.4)
  .to('.compound',{opacity:0,duration:.8},3)
  .to('.jt2',{opacity:1,duration:.4},3.2).to('.jt2',{opacity:0,duration:.4},4.2)
  // through the door
  .to('.villa',{scale:4.4,transformOrigin:'50% 50%',duration:1.8},4.1)
  .to('.jt3',{opacity:1,duration:.3},4.3).to('.jt3',{opacity:0,duration:.3},5.2)
  .fromTo('.living',{opacity:0,scale:.75},{opacity:1,scale:1,duration:1.2},5)
  .to('.villa',{opacity:0,duration:.6},5.5)
  .to('.jt4',{opacity:1,duration:.4},5.9)
  .to('.living',{scale:1.12,duration:2.2},6.2)
  .fromTo('.r1',{opacity:0,y:120,rotate:3},{opacity:1,y:0,rotate:0,duration:.6},6.6)
  .fromTo('.r2',{opacity:0,y:140,rotate:-3},{opacity:1,y:0,rotate:0,duration:.6},7.1)
  .to('.jt4',{opacity:0,duration:.4},7.7)
  .to(['.r1','.r2'],{opacity:0,y:-60,duration:.6},7.8).to('.jshade',{opacity:.78,duration:.8},7.8)
  .fromTo('.jt5',{opacity:0,y:30},{opacity:1,y:0,duration:.5},8.2)
  .to({}, {duration:.5},8.9);
const labs=[[0,'المدينة'],[1.8,'المجمع'],[3.2,'الفيلا'],[5,'المدخل'],[5.9,'جوّه البيت'],[8.1,'وحدتك']];
ScrollTrigger.create({trigger:'#journey',start:'top top',end:'bottom bottom',onUpdate:s=>{const u=s.progress*9.4;let l=labs[0][1];labs.forEach(x=>{if(u>=x[0])l=x[1]});$('#jlab').textContent=l;gsap.set('#jbar',{scaleX:s.progress})}});

/* residences: full-screen panels wipe over each other */
const RT=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'#residences',start:'top top',end:'bottom bottom',scrub:.4,onUpdate:s=>{const k=Math.min(2,Math.floor(s.progress*3+.001));$('#rn').textContent=AR(k+1);$$('.rrail i').forEach((e,j)=>e.classList.toggle('on',j===k))}}});
gsap.set('.rp0 .rbg',{scale:1.18});gsap.set('.rp0 .rtx',{y:0});
RT.fromTo('.rp0 .rbg',{scale:1.18},{scale:1,duration:1})
  .to('.rp1',{clipPath:'inset(0% 0 0 0)',duration:.8},1)
  .fromTo('.rp1 .ba',{yPercent:12,scale:1.15},{yPercent:0,scale:1,duration:1},1)
  .fromTo('.rp1 .bb',{yPercent:18},{yPercent:0,duration:1},1.1)
  .fromTo('.rp1 .rtx>*',{y:50,autoAlpha:0},{y:0,autoAlpha:1,stagger:.08,duration:.5},1.4)
  .to('.rp0 .rtx',{autoAlpha:0,y:-40,duration:.4},1.1)
  .to('.rp2',{clipPath:'inset(0% 0 0 0)',duration:.8},2.2)
  .fromTo('.rp2 .rbg:not(.rcut)',{scale:1.25},{scale:1,duration:1},2.2)
  .fromTo('.rp2 .rcut',{yPercent:30,x:-60},{yPercent:0,x:0,duration:1},2.3)
  .fromTo('.rp2 .rtx>*',{y:50,autoAlpha:0},{y:0,autoAlpha:1,stagger:.08,duration:.5},2.6)
  .to('.rp1 .rtx',{autoAlpha:0,y:-40,duration:.4},2.3)
  .to({},{duration:.3},3.2);
gsap.set('.rp1 .rtx>*,.rp2 .rtx>*',{autoAlpha:0});
gsap.from('.rp0 .rtx>*',{y:50,autoAlpha:0,stagger:.1,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'#residences',start:'top 60%'}});

/* calc */
const P=[{n:'فيلات الواحة',ppm:48000,min:200,max:600,def:300},{n:'أبراج قمم',ppm:35000,min:70,max:250,def:120},{n:'دوبلكس الحدائق',ppm:30000,min:180,max:320,def:220}];
const M2=x=>(x/1e6).toFixed(2).replace(/\d/g,c=>'٠١٢٣٤٥٦٧٨٩'[c]).replace('.','٫');function MM(x){return M2(x)+' م'}
let pi=0;const area=$('#area'),dp=$('#dp'),yr=$('#yr');const mo=$('#mo');const cur={v:0};
function calc(anim){
  const p=P[pi],a=+area.value,d=+dp.value,y=+yr.value;
  $('#areaO').textContent=AR(a);$('#dpO').textContent=AR(d);$('#yrO').textContent=AR(y);
  const tot=a*p.ppm,m=tot*(1-d/100)/(y*12);
  $('#ppm').textContent=AR(p.ppm);$('#tot').textContent=MM(tot);
  $('#dpv').textContent=MM(tot*d/100);
  gsap.to('#sd',{width:d+'%',duration:.5,ease:'power3.out'});
  gsap.to(cur,{v:m,duration:.7,ease:'power3.out',onUpdate:()=>mo.textContent=AR(cur.v)});
  $('#wa').href='https://wa.me/20XXXXXXXXXX?text='+encodeURIComponent(`عايز أعرف تفاصيل ${p.n}: ${a} م²، مقدم ${d}٪، تقسيط ${y} سنين (قسط تقريبي ${AR(m)} جنيه)`);
}
[area,dp,yr].forEach(e=>e.addEventListener('input',calc));
$$('.chip').forEach(b=>b.addEventListener('click',()=>{pi=+b.dataset.i;$$('.chip').forEach(x=>x.classList.toggle('on',x===b));const p=P[pi];area.min=p.min;area.max=p.max;area.value=p.def;calc()}));
calc();
gsap.to('.cbgp img',{yPercent:-14,ease:'none',scrollTrigger:{trigger:'#calc',start:'top bottom',end:'bottom top',scrub:.4}});
gsap.from('.cl>*,.cl .sl',{y:50,autoAlpha:0,stagger:.08,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'#calc',start:'top 65%'}});
gsap.from('.cr',{y:80,autoAlpha:0,scale:.95,duration:1,ease:'power3.out',scrollTrigger:{trigger:'#calc',start:'top 60%'}});

/* story */
const sts=$$('.st'),N=sts.length;gsap.set(sts,{autoAlpha:0,y:40});
const st=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'#story',start:'top top',end:'bottom bottom',scrub:.4,onUpdate:self=>{$('#fl').textContent=AR(1+Math.round(self.progress*27))}}});
const ph=1/N;
st.to('.real',{clipPath:'inset(0% 0 0 0)',duration:1},0).fromTo('.tower',{scale:.92},{scale:1,duration:1},0).fromTo('.sbg',{scale:1.2},{scale:1,duration:1},0);
sts.forEach((s,i)=>{st.to(s,{autoAlpha:1,y:0,duration:ph*.25},i*ph+.01);if(i<N-1)st.to(s,{autoAlpha:0,y:-40,duration:ph*.2},(i+1)*ph-.05)});

/* contact */
(()=>{const p=document.querySelector('#mf');p.innerHTML=p.textContent.trim().split(/\s+/).map(w=>'<span>'+w+'</span>').join(' ');const sp=[...p.children];
 gsap.set(sp,{opacity:.16});gsap.to(sp,{opacity:1,stagger:.12,ease:'none',scrollTrigger:{trigger:p,start:'top 80%',end:'bottom 45%',scrub:.4}})})();
gsap.to('.cbg img',{yPercent:-14,ease:'none',scrollTrigger:{trigger:'.contact',start:'top bottom',end:'bottom top',scrub:.4}});
gsap.from('.ctext>*,.cinfo li',{y:50,autoAlpha:0,stagger:.1,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.cgrid',start:'top 78%'}});
gsap.from('.cform',{x:-60,autoAlpha:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:'.cgrid',start:'top 75%'}});
$('#cf').addEventListener('submit',e=>{e.preventDefault();window.open('https://wa.me/20XXXXXXXXXX?text='+encodeURIComponent(`أنا ${$('#cn').value}، رقمي ${$('#cp').value}. مهتم بـ ${$('#cs').value}.`),'_blank')});

/* footer */
gsap.from('.fimg img',{scale:1.25,ease:'none',scrollTrigger:{trigger:'.ft',start:'top bottom',end:'bottom bottom',scrub:.4}});
gsap.from('.fbig,.fin>.solid',{y:60,autoAlpha:0,stagger:.12,duration:1,ease:'power3.out',scrollTrigger:{trigger:'.ft',start:'top 75%'}});
gsap.from('.sk img',{yPercent:100,duration:1.4,stagger:.15,ease:'expo.out',scrollTrigger:{trigger:'.fword',start:'top 88%'}});
gsap.from('#fw',{yPercent:40,autoAlpha:0,duration:1.2,ease:'power3.out',scrollTrigger:{trigger:'.fword',start:'top 90%'}});
gsap.from('.fcols>div',{y:40,autoAlpha:0,stagger:.1,duration:.8,scrollTrigger:{trigger:'.fcols',start:'top 90%'}});

/* anchors */
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const h=a.getAttribute('href');if(h.length>1&&document.querySelector(h)){e.preventDefault();lenis.scrollTo(h,{offset:0,duration:1.4})}}));
addEventListener('load',()=>ScrollTrigger.refresh());
