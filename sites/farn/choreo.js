/* Scroll choreography module: sliding colour scenes, one hero object that flies,
   swaps to layers and re-assembles, headline swaps, badge, dust, dots, arrow.
   Needs: #stage #rail .scene #obj #arc #rot .whole .cut #layers .top .mea .bot #dust #dots #next #nav #badge */
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
if(matchMedia('(prefers-reduced-motion: reduce)').matches){return}
gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});
const lenis=new Lenis({lerp:.09,smoothWheel:true,wheelMultiplier:.9});window.__lenis=lenis;
lenis.on('scroll',ScrollTrigger.update);
gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);

const stage=$('#stage'),rail=$('#rail'),obj=$('#obj'),arc=$('#arc'),rot=$('#rot'),
 whole=$('.L.whole'),cut=$('.L.cut'),layers=$('#layers'),top=$('.L.top'),mea=$('.L.mea'),bot=$('.L.bot'),
 dots=$$('#dots i'),nav=$('#nav'),badge=$('#badge');
const inks=$$('.scene').map(s=>s.dataset.ink);
const bgs=['#f4ead8','#1b1612','#c9432a','#3d4a2b'];

dots[0].classList.add('on');
/* dust */
const dust=$('#dust');
for(let i=0;i<22;i++){const d=document.createElement('i');const s=4+Math.random()*9;
 d.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;width:${s}px;height:${s*(i%4==0?1.6:1)}px`;
 if(i%5==0)d.className='g';dust.appendChild(d)}
const dustEls=$$('#dust i');
dustEls.forEach((d,i)=>{d.style.animation=`drift ${7+i%5}s ease-in-out ${-i}s infinite`});

const mm=gsap.matchMedia();
mm.add({desk:'(min-width:900px)',mob:'(max-width:899px)'},ctx=>{
 const {desk}=ctx.conditions;
 const sw=()=>stage.clientWidth,sh=()=>stage.clientHeight;
 const ow=()=>obj.offsetWidth;
 /* object centre per scene */
 const P=desk
  ?[ [.27,.56,-8,1],[.29,.58,28,1.04],[.27,.58,-10,1.0],[.29,.58,2,1.12] ]
  :[ [.5,.52,-8,.92],[.5,.52,24,.98],[.5,.50,-8,.92],[.5,.52,0,1.0] ];
 const X=i=>sw()*P[i][0],Y=i=>sh()*P[i][1];
 gsap.set(obj,{x:()=>X(0)-ow()/2,y:()=>Y(0)-ow()*.4,force3D:true});
 gsap.set(rot,{rotation:P[0][2],scale:P[0][3]});
 gsap.set(layers,{opacity:0});gsap.set([top,mea,bot],{y:0,rotation:0});
 const step=()=>sh()*.88;
 let lastI=-1;
 const tl=gsap.timeline({defaults:{ease:'power3.inOut'},scrollTrigger:{trigger:'#track',start:'top top',end:()=>'+='+(sh()*4.4),pin:'#track',scrub:.35,anticipatePin:1,invalidateOnRefresh:true,
   onUpdate:self=>{const i=Math.max(0,Math.min(3,Math.round(gsap.getProperty(rail,'y')/-step())));if(i!==lastI){lastI=i;dots.forEach((d,k)=>d.classList.toggle('on',k<=i));stage.style.setProperty('--ink',inks[i])}}}});
 const M=[[.3,1.3],[1.9,2.9],[3.5,4.5]];
 M.forEach(([a,b],i)=>{
  const d=b-a,n=i+1;
  tl.to(rail,{y:()=>-step()*n,duration:d},a);
  tl.to(obj,{x:()=>X(n)-ow()/2,y:()=>Y(n)-ow()*.4,duration:d},a);
  tl.to(arc,{y:()=>-sh()*.14,duration:d/2,ease:'power2.out'},a).to(arc,{y:0,duration:d/2,ease:'power2.in'},a+d/2);
  tl.to(rot,{rotation:P[n][2]+(i==0?40:0),scale:P[n][3]+.1,duration:d/2,ease:'power2.out'},a).to(rot,{scale:P[n][3],duration:d/2,ease:'power2.in'},a+d/2);
  /* headline of arriving scene */
  const ws=$$('.scene')[n].querySelectorAll('.w,.sub,.btn,.kick');
  tl.fromTo(ws,{y:70,opacity:0},{y:0,opacity:1,stagger:.06,duration:d*.55,ease:'power3.out'},a+d*.35);
 });
 /* object transforms across scenes */
 // scene1 -> scene2: whole becomes layers, layers pull apart
 tl.set(whole,{opacity:1},0).to(whole,{opacity:0,duration:.05},2.25).set(layers,{opacity:1},2.25);
 tl.fromTo(top,{y:0,rotation:0},{y:()=>-ow()*.30,rotation:-6,duration:.7,ease:'power3.out'},2.3)
   .fromTo(bot,{y:0,rotation:0},{y:()=>ow()*.30,rotation:5,duration:.7,ease:'power3.out'},2.3)
   .fromTo(mea,{scale:1},{scale:1.04,duration:.7},2.3);
 // scene2 -> scene3: layers close, swap to the cut hawawshi
 tl.to(top,{y:0,rotation:0,duration:.7,ease:'power3.in'},3.5).to(bot,{y:0,rotation:0,duration:.7,ease:'power3.in'},3.5)
   .to(mea,{scale:1,duration:.7},3.5)
   .to(layers,{opacity:0,duration:.05},4.2).to(cut,{opacity:1,duration:.05},4.2);
 /* scene colours: nav + badge + dust + dots follow --ink */
 gsap.set([nav,badge,'#dust','.dots','.next'],{});
 tl.to(nav,{color:'#f6ead3',duration:.01},1.0).to(nav,{color:'#fff1e6',duration:.01},2.6).to(nav,{color:'#f3ead6',duration:.01},4.2);
 /* intro */
 gsap.from('.s0 .w,.s0 .sub,.s0 .btn,.s0 .kick',{y:80,opacity:0,stagger:.08,duration:1,ease:'power3.out',delay:.2});
 gsap.from(obj,{scale:.6,opacity:0,duration:1.2,ease:'back.out(1.5)',delay:.3});
 /* dust parallax with scroll */
 tl.to('#dust',{y:()=>-sh()*.35,duration:4.5,ease:'none'},0);
 /* arrow: jump to next scene */
 const st=tl.scrollTrigger;
 $('#next').onclick=()=>{const i=Math.round(gsap.getProperty(rail,'y')/-step());const tgt=[0,1.6,3.2,4.7];  // timeline times between holds
   const len=st.end-st.start,total=tl.duration();const k=Math.min(3,i+1);const T=[0,1.6,3.2,4.5][k];lenis.scrollTo(st.start+len*T/total,{duration:1.4})};
 return ()=>{};
});
/* reveals below */
gsap.utils.toArray('.rv').forEach(e=>gsap.from(e,{y:50,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 88%'}}));
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=document.querySelector(a.getAttribute('href'));if(t&&a.getAttribute('href')!=='#top'){e.preventDefault();lenis.scrollTo(t,{offset:-10})}}));
})();
