(()=>{
const S=window.SITE,M=window.MENU;let lang=localStorage.getItem('dop3-lang')||'ar';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const L=(a,e)=>lang==='ar'?a:e,cur=()=>lang==='ar'?S.currency_ar:S.currency_en;
const cn=c=>lang==='ar'?c.ar:c.en,nm=i=>lang==='ar'?(i.ar||i.en):i.en,sb=i=>lang==='ar'?(i.ar?i.en:''):(i.ar||'');
const PH={breakfast:'breakfast',soup:'interior',salad:'interior',appetizers:'grill',sandwich:'grill',main:'grill',pasta:'pasta',beefburger:'hero',chickenburger:'hero',pizza:'pizza',desserts:'dessert1',hot:'coffee',coffee:'coffee',milkshake:'dessert2',frappe:'coffee',iced:'coffee',juice:'drinks',smoothie:'drinks',mojito:'drinks',cocktail:'drinks',soft:'drinks'};
const two=n=>String(n).padStart(2,'0');
const cart={};let pagesMeta=[],marks={};
function setLang(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 $$('[data-en]').forEach(e=>e.innerHTML=e.dataset[lang]);setTimeout(()=>dispatchEvent(new Event('langset')),0);$('#lang').textContent=lang==='ar'?'EN':'عربي';
 $('#slGo').textContent=S.whatsapp?L('ابعت الأوردر على واتساب','Send on WhatsApp'):L('انسخ الأوردر','Copy my order');
 $('#fAddr').textContent=L(S.address_ar,S.address_en);$('#fHrs').textContent=L(S.hours_ar,S.hours_en);$('#fPh').textContent=S.phone||'';
 const ig=$('#fIg');if(S.instagram)ig.href=S.instagram;
 renderSlip();
}
/* ---------- book ---------- */
let layoutKey='';
function layout(){
 const mob=innerWidth<=820,ph=Math.min(innerHeight-155,680);
 const ipp=Math.max(3,Math.floor((ph-(mob?112:56))/(mob?50:58)));
 return {mob,ipp};
}
function row(ci,ii,it){return `<div class="rw"><em class="no">${two(ii+1)}</em><span class="n">${it.en}<small>${it.ar||''}</small></span><i class="dt"></i><b>${it.p}<em>${S.currency_en}</em></b><button class="ad" data-k="${ci}-${ii}" aria-label="add">+</button></div>`}
function buildPages(){
 const {mob,ipp}=layout();const P=[];pagesMeta=[];marks={};
 const total=M.reduce((n,c)=>n+c.items.length,0);
 P.push(`<div class="cover"><div class="mn">${L('منيو رقم ٠١ · الإسكندرية','Menu No. 01 · Alexandria')}</div><div class="big">◆</div><div><h3>${L('اقلب الصفحة. خد جرعتك.','Turn the page. Take your dose.')}</h3><p class="mn" style="margin-top:8px">${total} ${L('صنف','items')} · ${M.length} ${L('قسم','sections')}</p></div></div>`);pagesMeta.push(null);
 P.push(`<div class="toc"><h3>${L('الفهرس','Contents')}</h3><ol>${M.map((c,i)=>`<li><button data-jump="${c.id}"><span>${two(i+1)}</span>${cn(c)}<small>${c.items.length}</small></button></li>`).join('')}</ol></div>`);pagesMeta.push(null);
 M.forEach((c,ci)=>{
  const n=Math.ceil(c.items.length/ipp),pp=Math.ceil(c.items.length/n);marks[c.id]=P.length;
  for(let p=0;p<n;p++){
   const its=c.items.slice(p*pp,(p+1)*pp);
   const head=`<div class="pl"><img class="st" src="assets/${PH[c.id]||'hero'}.jpg" alt="" loading="lazy"><span class="pno">№ ${two(ci+1)}${n>1?' · '+(p+1)+'/'+n:''}</span><h3 class="vt">${cn(c)}</h3></div>`;
   P.push(`<div class="pg">${head}<div class="pr">${its.map((it,k)=>row(ci,p*pp+k,it)).join('')}<div class="pf"><span>Dr. Dopamina</span><span>${two(P.length+1)}</span></div></div></div>`);pagesMeta.push(c.id);
  }
 });
 if(!mob&&P.length%2===1){P.push(`<div class="pb">◆</div>`);pagesMeta.push(null)}
 P.push(`<div class="endp"><div class="sig">Dopamina</div><h3 style="font-family:Archivo,Cairo;font-weight:400;font-size:clamp(22px,3vw,40px)">${L('المنيو خلص. الطبق عندك.','That is the whole menu.')}</h3><button class="cta" data-slip>${L('افتح ورقة الأوردر','Open my order slip')}</button></div>`);pagesMeta.push(null);
 return {P,mob};
}
function buildBook(){
 const lay=layout();layoutKey=lang+lay.mob+lay.ipp;
 const prev=Flip.v?pagesMeta[Math.round(Flip.v)]:null;
 const {P,mob}=buildPages();
 const pages=mob?P.flatMap(p=>[p,'<div class="pb">◆</div>']):P;
 window._mob=mob;
 Flip.init({root:$('#bk'),pin:$('.mn-pin'),mode:'book',single:mob,rtl:lang==='ar',pages,per:mob?.5:.55,
  onPage(k){const lead=mob?k:Math.min(P.length-1,k===0?0:2*k-1);const cid=pagesMeta[lead]||pagesMeta[lead+1]||null;
   if(cid!==curCat){curCat=cid;$$('#cj button').forEach(b=>b.classList.toggle('on',b.dataset.id===cid))}
   $('#pgN').textContent=two(k+1)+' / '+two(mob?P.length:Math.ceil(P.length/2))}});
 $('#cj').innerHTML=M.map(c=>`<button data-id="${c.id}">${cn(c)}<small>${c.items.length}</small></button>`).join('');
 $('#cj').onclick=e=>{const b=e.target.closest('button');if(b)gotoCat(b.dataset.id)};
 $$('#bk [data-jump]').forEach(()=>{});
}
let curCat=null;function gotoCat(id){const i=marks[id];Flip.goto(window._mob?2*i:i)}
document.addEventListener('click',e=>{
 const j=e.target.closest('[data-jump]');if(j){gotoCat(j.dataset.jump);return}
 if(e.target.closest('[data-slip]')){openSlip(true);return}
 const a=e.target.closest('.ad');if(a){const [ci,ii]=a.dataset.k.split('-').map(Number),it=M[ci].items[ii],k=a.dataset.k;
  (cart[k]=cart[k]||{n:0,it}).n++;a.classList.remove('pop');void a.offsetWidth;a.classList.add('pop');renderSlip();toast(nm(it)+' +1');}
});
$('#prv').onclick=()=>Flip.F&&0;
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),1400)}
/* ---------- slip ---------- */
function renderSlip(){
 const ks=Object.keys(cart).filter(k=>cart[k].n>0);let tot=0,n=0;
 $('#slL').innerHTML=ks.length?ks.map(k=>{const c=cart[k];tot+=c.n*c.it.p;n+=c.n;return `<div class="sl-i"><span>${nm(c.it)}</span><span class="q"><button data-q="${k}" data-d="-1">−</button>${c.n}<button data-q="${k}" data-d="1">+</button></span><b>${c.n*c.it.p}</b></div>`}).join(''):`<p class="sl-e">${L('الورقة فاضية. دوس + جنب أي صنف.','Your slip is empty. Tap + on any item.')}</p>`;
 $('#slT').textContent=tot+' '+cur();$('#slipN').textContent=n;
}
function openSlip(o){$('#slip').classList.toggle('open',o);$('#slip').setAttribute('aria-hidden',!o)}
$('#slipBtn').onclick=()=>openSlip(!$('#slip').classList.contains('open'));$('#slX').onclick=()=>openSlip(false);$('#fOrder').onclick=()=>openSlip(true);
$('#slL').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;cart[b.dataset.q].n=Math.max(0,cart[b.dataset.q].n+ +b.dataset.d);renderSlip()});
$('#slGo').onclick=()=>{const ks=Object.keys(cart).filter(k=>cart[k].n>0);if(!ks.length){toast(L('ضيف صنف الأول','Add an item first'));return}
 let t='Dopamina\n',tot=0;ks.forEach(k=>{const c=cart[k];t+=`${c.n} x ${nm(c.it)} = ${c.n*c.it.p}\n`;tot+=c.n*c.it.p});t+=`${L('الإجمالي','Total')}: ${tot} ${cur()}`;
 if(S.whatsapp)open('https://wa.me/'+S.whatsapp+'?text='+encodeURIComponent(t),'_blank');else{navigator.clipboard&&navigator.clipboard.writeText(t);toast(L('اتنسخ. ابعته على واتساب','Copied. Paste it into WhatsApp'))}};
$('#lang').onclick=()=>{lang=lang==='ar'?'en':'ar';localStorage.setItem('dop3-lang',lang);setLang();const k=Math.round(Flip.v);const id=pagesMeta[k];buildBook();ScrollTrigger.refresh();if(id)requestAnimationFrame(()=>0)};
/* ---------- header ---------- */
let ly=0;addEventListener('scroll',()=>{const y=scrollY;$('#hd').classList.toggle('solid',y>40);$('#hd').classList.toggle('hide',y>ly&&y>300);ly=y},{passive:true});
/* ---------- motion ---------- */
gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});
setLang();buildBook();
const ring=()=>{const w=Math.min(innerWidth*.94,1100);return (95/800*w)/(Math.min(innerWidth,innerHeight)/100)};
// intro: draw the molecule by itself
const it=gsap.timeline({defaults:{ease:'power2.out'}});
it.to('#intro i',{scaleX:1,duration:.9,ease:'power2.inOut'}).to('#intro',{yPercent:-100,duration:.8,ease:'power4.inOut'}).call(()=>{$('#intro').remove();document.body.classList.remove('loading')})
 .to('.hv-mol .bond path',{strokeDashoffset:0,duration:1.4,stagger:.12,ease:'power1.inOut'},'-=.3')
 .to('.hv-mol .atoms text',{opacity:1,duration:.5,stagger:.12},'-=.4').to('.hv-mol .nodes circle',{opacity:1,duration:.4,stagger:.1},'<')
 .from('.hv-copy > *',{y:40,opacity:0,stagger:.1,duration:.8},'-=1').from('.hv-word',{opacity:0,scale:.92,duration:1.4},'-=1.2');
// hero scroll story: zoom into the ring, ring becomes a hexagonal window onto the first dish
const h=gsap.timeline({scrollTrigger:{trigger:'#hero',start:'top top',end:'+=400%',scrub:.7,pin:true,invalidateOnRefresh:true},defaults:{ease:'none'},
 onUpdate(){const l=Math.round(12+Math.min(1,h.time()/3.2)*88);$('#lvl').textContent=l+'%'}});
h.fromTo('.hv-copy',{y:0,opacity:1},{y:-60,opacity:0,duration:.7,immediateRender:false},0)
 .fromTo('.hv-word',{scale:1,yPercent:0},{scale:1.5,yPercent:-12,duration:3,immediateRender:false},0)
 .fromTo('.g1',{x:0},{x:200,duration:4,immediateRender:false},0)
 .fromTo('.hv-level .bar i',{height:'12%'},{height:'100%',duration:3.2,immediateRender:false},0)
 .fromTo('.hv-photo',{'--hr':()=>ring()},{'--hr':()=>Math.hypot(innerWidth,innerHeight)/Math.min(innerWidth,innerHeight)*100*.62,duration:2.2,ease:'power2.in',immediateRender:false},.6)
 .fromTo('.hv-photo img',{scale:1.5},{scale:1,duration:3,immediateRender:false},.6)
 .fromTo('.hv-mol svg',{scale:1},{scale:9,duration:2.2,ease:'power2.in',immediateRender:false},.6)
 .fromTo('.hv-mol',{opacity:1},{opacity:0,duration:.6,immediateRender:false},2.2)
 .fromTo('.hv-ph-t',{opacity:0,y:60},{opacity:1,y:0,duration:.8,immediateRender:false},2.5)
 .to({},{duration:.5},3.4);
// marquee
gsap.fromTo('.mq:not(.r)',{x:0},{x:()=>-innerWidth*.6,ease:'none',scrollTrigger:{trigger:'#marq',start:'top bottom',end:'bottom top',scrub:true},immediateRender:false});
gsap.fromTo('.mq.r',{x:()=>-innerWidth*.6},{x:0,ease:'none',scrollTrigger:{trigger:'#marq',start:'top bottom',end:'bottom top',scrub:true},immediateRender:false});
// doses: horizontal
gsap.fromTo('.ds-track',{x:0},{x:()=>-(innerWidth*2),ease:'none',immediateRender:false,scrollTrigger:{trigger:'#dose',start:'top top',end:'+=300%',pin:true,scrub:.6,invalidateOnRefresh:true}});
$$('.plate',$('#dose')).forEach((p,i)=>gsap.fromTo(p,{rotate:-25},{rotate:25,ease:'none',immediateRender:false,scrollTrigger:{trigger:'#dose',start:'top top',end:'+=300%',scrub:true}}));
gsap.fromTo('#refill .rf-big',{yPercent:30},{yPercent:0,ease:'none',immediateRender:false,scrollTrigger:{trigger:'#refill',start:'top bottom',end:'top 30%',scrub:true}});
// prev / next
$('#prv').onclick=()=>window.dispatchEvent(new KeyboardEvent('keydown',{key:lang==='ar'?'ArrowRight':'ArrowLeft'}));
$('#nxt').onclick=()=>window.dispatchEvent(new KeyboardEvent('keydown',{key:lang==='ar'?'ArrowLeft':'ArrowRight'}));
ScrollTrigger.sort();ScrollTrigger.refresh();
addEventListener('load',()=>ScrollTrigger.refresh());document.fonts&&document.fonts.ready.then(()=>ScrollTrigger.refresh());
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{const l=layout();if(lang+l.mob+l.ipp!==layoutKey){buildBook();ScrollTrigger.refresh()}},250)});
})();
