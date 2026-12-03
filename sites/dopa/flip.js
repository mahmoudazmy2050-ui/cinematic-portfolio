/* Scroll + drag driven 3D flip-book engine. mode 'pad' = top-bound pad (flip up), 'book' = two-page spread (flip sideways) */
(function(){
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2, cl=(x,a,b)=>Math.min(b,Math.max(a,x));
let cur=null;
window.Flip={
 destroy(){if(!cur)return;cur.kill();cur=null},
 get v(){return cur?cur.v:0},
 goto(page){if(cur)cur.goto(page)},
 init(o){
  this.destroy();
  const root=o.root,mode=o.mode,rtl=!!o.rtl,sg=rtl?1:-1;
  const P=o.pages.slice();
  let leaves=[],F;
  if(mode==='pad'){F=P.length-1;P.forEach((h,i)=>leaves.push({f:h,b:o.back||''}))}
  else{if(P.length%2)P.push('');const L=P.length/2;F=L-1;for(let k=0;k<L;k++)leaves.push({f:P[2*k],b:P[2*k+1]})}
  root.innerHTML='';
  const book=document.createElement('div');book.className='bk-book '+mode;root.appendChild(book);
  const els=leaves.map((l,i)=>{const e=document.createElement('div');e.className='leaf';
   e.innerHTML='<div class="face fr">'+l.f+'<i class="sh"></i></div><div class="face bk">'+l.b+'<i class="sh"></i></div>';book.appendChild(e);return{e,fr:e.children[0].lastChild,bk:e.children[1].lastChild}});
  let v=0,target=0,raf=0,st=null,dead=false;
  const N=leaves.length;
  function render(){
   els.forEach((o,i)=>{
    const pp=i<F?cl(v-i,0,1):0,e=ease(pp);
    o.e.style.transform=mode==='pad'?`rotateX(${-104*e}deg)`:`rotateY(${(rtl?180:-180)*e}deg)`;
    if(mode==='pad')o.e.style.opacity=pp<.45?1:Math.max(0,1-(pp-.45)/.45);
    o.e.style.zIndex=pp>=1?i:(pp<=0?N-i:N+2);
    const s=Math.sin(pp*Math.PI);o.fr.style.opacity=mode==='pad'?pp*.5:(pp<.5?s*.55:0);o.bk.style.opacity=pp>=.5?s*.55:0;
    o.e.style.visibility=((mode==='pad'||o.single)&&pp>=1)||(pp>=1&&i<Math.floor(v)-1)||(pp<=0&&i>Math.ceil(v)+3)?'hidden':'visible';
   });
   if(mode==='book'&&!o.single){const open=ease(cl(v/.9,0,1));const endc=ease(cl((v-(F-.9))/.9,0,1));book.style.transform=`translateX(${(rtl?1:-1)*(1-open)*25 }%)`}
   if(o.onPage)o.onPage(Math.round(v),v);
  }
  function loop(){if(dead)return;const d=target-v;if(Math.abs(d)>.0004){v+=d*.14;render()}else if(v!==target){v=target;render()}raf=requestAnimationFrame(loop)}
  const pin=o.pin,per=o.per||.75;
  st=ScrollTrigger.create({trigger:pin,start:'top top',end:()=>'+='+Math.round(F*per*innerHeight),pin:pin,pinSpacing:true,invalidateOnRefresh:true,refreshPriority:-5,
   snap:{snapTo:1/F,duration:{min:.15,max:.45},delay:.08,ease:'power1.inOut'},
   onUpdate(s){target=s.progress*F}});
  render();loop();
  const px=()=>(st.end-st.start)/F;
  const api={kill(){dead=true;cancelAnimationFrame(raf);st&&st.kill(true);removeEventListener('keydown',kd);root.removeEventListener('pointerdown',pd);root.innerHTML=''},
   get v(){return v},F,
   goto(page){let k=mode==='pad'?page:Math.ceil(page/2);k=cl(k,0,F);scrollTo({top:st.start+k*px(),behavior:'smooth'})},
   step(d){const k=cl(Math.round(target)+d,0,F);scrollTo({top:st.start+k*px(),behavior:'smooth'})}};
  const inView=()=>scrollY>=st.start-innerHeight*.3&&scrollY<=st.end+innerHeight*.3;
  function kd(e){if(!inView()||/INPUT|TEXTAREA/.test((e.target||{}).tagName))return;const k=e.key;
   if(k==='ArrowRight'||k==='ArrowDown'||k==='PageDown'){if(scrollY<st.end-5){e.preventDefault();api.step(rtl&&k==='ArrowRight'?-1:1)}}
   else if(k==='ArrowLeft'||k==='ArrowUp'||k==='PageUp'){if(scrollY>st.start+5){e.preventDefault();api.step(rtl&&k==='ArrowLeft'?1:-1)}}}
  addEventListener('keydown',kd);
  let drag=null;
  function pd(e){if(e.target.closest('button,a,input,.noflip'))return;drag={x:e.clientX,y:e.clientY,s:scrollY,t:e.pointerType};if(e.pointerType==='mouse')root.setPointerCapture(e.pointerId)}
  root.addEventListener('pointerdown',pd);
  addEventListener('pointermove',e=>{if(!drag)return;
   if(mode==='book'){const dx=e.clientX-drag.x;if(drag.t==='mouse'||Math.abs(dx)>Math.abs(e.clientY-drag.y)){scrollTo(0,drag.s+(rtl?dx:-dx)*px()/(book.offsetWidth*.45))}}
   else if(drag.t==='mouse'){const dy=e.clientY-drag.y;scrollTo(0,drag.s-dy*px()/(book.offsetHeight*.6))}});
  addEventListener('pointerup',()=>{drag=null});
  cur=api;return api}
};
})();
