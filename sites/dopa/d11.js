(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const lang=()=>document.documentElement.lang==='en'?'en':'ar';
const lite=document.documentElement.classList.contains('lite');
const M=window.MENU||[];
const find=n=>{for(const c of M)for(const i of c.items)if(i.en===n)return i;return null};
const MOODS={
 tired:{img:'coffee',ar:['تعبان','وجرعة منبّه','قهوة تقيلة ومعاها حاجة حلوة. بتصحّي المخ في دقيقتين.'],en:['Tired','Wake-up dose','Strong coffee with something sweet. Wakes the brain in two minutes.'],it:['Double Espresso','Brownies'],d:['07:00','حسب الحاجة']},
 hungry:{img:'grill',ar:['جعان قوي','جرعة تقيلة','طبق رئيسي يشبّعك ويفضل في دماغك. من غير رجوع في الكلام.'],en:['Starving','Heavy dose','A main dish that fills you and stays on your mind. No take-backs.'],it:['Dopamina Chicken','Large Fries'],d:['14:00','1×']},
 happy:{img:'pizza',ar:['مبسوط','جرعة مشاركة','بيتزا وكوكتيل للمة. المزاج العالي بيحب الصحبة.'],en:['Happy','Sharing dose','Pizza and a cocktail for the group. A good mood loves company.'],it:['Mix Cheese Pizza','Dopamina Cocktail'],d:['21:00','2×']},
 sweet:{img:'dessert1',ar:['عايز حاجة حلوة','جرعة ختام','ميلك شيك وحلو تقفل بيه اليوم. من أعراضها إنك ترجع تاني.'],en:['Sweet tooth','Closing dose','A milkshake and a dessert to end the day. Side effect: you come back.'],it:['Nutella Milkshake','Moltencake'],d:['23:00','1×']}
};
function render(k,anim){
 const m=MOODS[k],L=lang(),box=$('#rx');if(!m||!box)return;
 const go=()=>{
  $('#rxImg').src='assets/'+m.img+'.jpg';
  $('#rxImg').srcset='';
  $('#rxT').textContent=m[L][1];
  $('#rxP').textContent=m[L][2];
  const its=m.it.map(find).filter(Boolean);
  $('#rxD').innerHTML=its.map(i=>'<span>'+(L==='ar'?(i.ar||i.en):i.en)+'</span>').join('')+'<b>'+its.reduce((a,i)=>a+i.p,0)+' '+(L==='ar'?'ج.م':'EGP')+'</b>';
  box.classList.remove('sw');
 };
 if(anim&&!lite){box.classList.add('sw');setTimeout(go,260)}else go();
 $$('#moods button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.m===k)));
 box.dataset.m=k;
}
function moods(){
 const wrap=$('#moods');if(!wrap)return;
 wrap.innerHTML=Object.keys(MOODS).map(k=>'<button type="button" data-m="'+k+'" aria-pressed="false">'+MOODS[k][lang()][0]+'</button>').join('');
 render(wrap.dataset.cur||'tired',false);
}
document.addEventListener('click',e=>{const b=e.target.closest('#moods button');if(!b)return;$('#moods').dataset.cur=b.dataset.m;render(b.dataset.m,true)});
function hrs(){const h=$('#lfHrs'),S=window.SITE;if(h&&S)h.textContent=lang()==='ar'?S.hours_ar:S.hours_en}
addEventListener('langset',()=>{moods();hrs()});hrs();
moods();
/* numbers from the real menu */
const cats=M.length,items=M.reduce((a,c)=>a+c.items.length,0),coffee=(M.find(c=>c.id==='coffee')||{items:[]}).items.length;
const nums=[[cats,'#n1'],[items,'#n2'],[coffee,'#n3'],[3,'#n4']];
nums.forEach(([v,s])=>{const el=$(s);if(el)el.dataset.v=v;});
function count(){$$('.nm-g b').forEach(el=>{const v=+el.dataset.v||0;if(lite||!window.gsap){el.textContent=v;return}
 const o={x:0};gsap.to(o,{x:v,duration:1.8,ease:'power3.out',onUpdate:()=>el.textContent=Math.round(o.x),scrollTrigger:{trigger:el,start:'top 88%',once:true}})})}
if(window.gsap&&window.ScrollTrigger){
 count();
 $$('.d11 .rv').forEach(el=>gsap.to(el,{opacity:1,y:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}}));
 const p=$('.pth');if(p&&!lite){const lis=$$('li',p);
  ScrollTrigger.create({trigger:p,start:'top 75%',end:'bottom 55%',scrub:true,onUpdate:s=>{p.style.setProperty('--p',(s.progress*100)+'%');lis.forEach((l,i)=>l.classList.toggle('on',s.progress>=i/(lis.length-1)-.02))}});
 } else if(p){p.style.setProperty('--p','100%');$$('li',p).forEach(l=>l.classList.add('on'))}
 $$('.el').forEach((el,i)=>{if(!lite)gsap.from(el,{y:50,opacity:0,duration:.6,delay:(i%6)*.05,scrollTrigger:{trigger:el,start:'top 94%',once:true}})});
}else{count();$$('.rv').forEach(e=>{e.style.opacity=1;e.style.transform='none'});}
setTimeout(()=>window.ScrollTrigger&&ScrollTrigger.refresh(),300);
})();
/* ---- v11 motion pack ---- */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const lite=document.documentElement.classList.contains('lite');
if(lite||!window.gsap||!window.ScrollTrigger)return;
/* 1. headline words rise out of a mask, staggered */
function words(h){
 if(h.dataset.sp===document.documentElement.lang)return;h.dataset.sp=document.documentElement.lang;
 const walk=n=>[...n.childNodes].forEach(c=>{
  if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(p=>{if(!p)return;if(/^\s+$/.test(p)){f.append(p);return}
   if(/^[.,!?؟،:]+$/.test(p)){const lw=f.lastChild&&f.lastChild.firstChild;if(lw&&lw.className==='w'){lw.textContent+=p;return}f.append(p);return}
   const m=document.createElement('span');m.className='wm';const w=document.createElement('span');w.className='w';w.textContent=p;m.append(w);f.append(m)});c.replaceWith(f)}
  else if(c.nodeType===1)walk(c)});
 walk(h);
 gsap.fromTo($$('.w',h),{yPercent:110,rotate:6},{yPercent:0,rotate:0,duration:.9,ease:'power4.out',stagger:.07,scrollTrigger:{trigger:h,start:'top 85%',once:true}});
}
const hs=()=>$$('.d11 h2').forEach(words);
hs();addEventListener('langset',()=>setTimeout(hs,60));
/* 2. canvas pill particles behind lab + numbers, pushed by the pointer */
function particles(sec,color,n){
 const c=document.createElement('canvas');c.className='pcv';c.setAttribute('aria-hidden','true');sec.prepend(c);
 const x=c.getContext('2d');let W,H,ps=[],mx=-999,my=-999,vis=false,raf;
 const sz=()=>{W=c.width=sec.clientWidth;H=c.height=sec.clientHeight;ps=[...Array(n)].map(()=>({x:Math.random()*W,y:Math.random()*H,vx:0,vy:0,a:Math.random()*6.28,s:10+Math.random()*22,r:(Math.random()-.5)*.01,d:.2+Math.random()*.6}))};
 sz();addEventListener('resize',sz);
 sec.addEventListener('pointermove',e=>{const b=sec.getBoundingClientRect();mx=e.clientX-b.left;my=e.clientY-b.top});
 sec.addEventListener('pointerleave',()=>{mx=my=-999});
 const draw=()=>{x.clearRect(0,0,W,H);x.fillStyle=color;
  for(const p of ps){const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<160){p.vx+=dx/d*1.2;p.vy+=dy/d*1.2}
   p.vx*=.93;p.vy*=.93;p.x+=p.vx;p.y+=p.vy-p.d*.35;p.a+=p.r+p.vx*.01;if(p.y<-40)p.y=H+40;if(p.x<-40)p.x=W+40;if(p.x>W+40)p.x=-40;
   x.save();x.translate(p.x,p.y);x.rotate(p.a);x.beginPath();x.roundRect(-p.s,-p.s/2.4,p.s*2,p.s/1.2,p.s/2.4);x.fill();x.restore()}
  raf=vis?requestAnimationFrame(draw):0};
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis&&!raf)draw()}).observe(sec);
}
particles($('#lab'),'rgba(208,96,30,.16)',26);
particles($('#nums'),'rgba(20,16,16,.12)',22);
/* 3. periodic tiles tilt toward the pointer */
if(matchMedia('(hover:hover)').matches){$$('.el').forEach(el=>{
 el.addEventListener('pointermove',e=>{const b=el.getBoundingClientRect(),px=(e.clientX-b.left)/b.width-.5,py=(e.clientY-b.top)/b.height-.5;gsap.to(el,{rotationY:px*22,rotationX:-py*22,duration:.4,overwrite:'auto'})});
 el.addEventListener('pointerleave',()=>gsap.to(el,{rotationY:0,rotationX:0,duration:.6,overwrite:'auto'}))});
/* magnetic buttons */
 $$('.cta,.moods button').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.25,y:(e.clientY-r.top-r.height/2)*.35,duration:.3})});b.addEventListener('pointerleave',()=>gsap.to(b,{x:0,y:0,duration:.5,ease:'elastic.out(1,.5)'}))})}
/* 4. section-to-section wipe transition (nav links) */
const w=document.createElement('div');w.id='wipe';w.setAttribute('aria-hidden','true');w.innerHTML='<b>Dopamina</b>';document.body.append(w);
let busy=false;
document.addEventListener('click',e=>{
 const a=e.target.closest('#hd nav a,#mov a');if(!a||busy)return;const id=a.getAttribute('href');const t=id&&id.startsWith('#')?$(id):null;if(!t)return;
 e.preventDefault();e.stopImmediatePropagation();busy=true;
 const mo=$('#mov');if(mo&&!mo.hidden){$('#mbtn').click()}
 const tl=gsap.timeline({onComplete:()=>{busy=false}});
 tl.set(w,{yPercent:0,y:'101%'}).to(w,{y:'0%',duration:.55,ease:'power4.inOut'}).to(w.firstChild,{opacity:1,duration:.2},'<.25')
  .add(()=>{const y=t.getBoundingClientRect().top+scrollY;window.__lenis?window.__lenis.scrollTo(y,{immediate:true,force:true}):scrollTo(0,y)})
  .to(w.firstChild,{opacity:0,duration:.2},'+=.12').to(w,{y:'-101%',duration:.55,ease:'power4.inOut'});
},true);
setTimeout(()=>ScrollTrigger.refresh(),400);
})();
