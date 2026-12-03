/* Naqsh - portfolio. GSAP + ScrollTrigger + Lenis + Three.js (hero3d.js) */
(function(){
gsap.registerPlugin(ScrollTrigger);
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var isMobile=function(){return innerWidth<=900};

/* ---------- data ---------- */
var SITES=[
 {k:'store', name:'The Storehouse', en:'Storehouse', sector:'متجر ومخزن بمنتجات 3D', desc:'منتجات بتتحرك وتتقلب في مشهد 3D، وسلايدر منتجات سلس.', tech:['Three.js','GSAP','Slider'], g:'#79b3ba'},
 {k:'dopa',  name:'دوبامينا',   en:'Dopamina',       sector:'كافيه ومنيو بيتقلب',     desc:'هوية جريئة بتتكلم بصوت الزبون، ومنيو كتاب حقيقي بتقلب صفحاته.', tech:['GSAP','Flip-book menu','RTL'], g:'#7aa0dc'},
 {k:'carmen',name:'كارمن',      en:'Carmen',         sector:'مخبز في الإسكندرية',      desc:'افتح البوكس: الكوكيز والحلويات بتطلع من علبة الهدية مع السكرول.', tech:['GSAP','ScrollTrigger','RTL'], g:'#8fa6c9'},
 {k:'swirl', name:'Swirl', en:'Swirl', sector:'قهوة مثلجة', desc:'كوباية قهوة مثلجة بتتحرك وتتفك مع السكرول، وألوان باردة بتفتح النفس.', tech:['GSAP','ScrollTrigger'], g:'#d9a066'},
 {k:'leb',   name:'لبنيرو',     en:'Lebanero',       sector:'مطعم لبناني',             desc:'سفرة بتتفتح بالسكرول وأرقام على شكل أختام ومنيو على شكل كتاب.', tech:['GSAP','Flip-book menu','RTL'], g:'#d9a441'},
 {k:'northline', name:'نورثلاين', en:'Northline', sector:'براند ملابس', desc:'متجر هوديز بيتقلّب بين المجموعات: كل لون له مشهده، ولوك بوك بحركة سينمائية.', tech:['GSAP','ScrollTrigger','Product scenes'], g:'#3f7a5b'},
 {k:'farn', name:'فرن جلال', en:'Farn Galal', sector:'مخبز حواوشي', desc:'العجينة بتتفرد والرغيف بيطلع من الفرن مع السكرول، وطلب في خطوتين.', tech:['GSAP','Choreography','RTL'], g:'#d9542c'},
 {k:'qimam', name:'قمم', en:'Qimam', sector:'تطوير عقاري', desc:'السكرول بيدخّلك من المدينة لحد باب الفيلا، وبعدين تختار وحدتك.', tech:['GSAP','Scroll story','RTL'], g:'#e0763a'}
];

var EN=window.LANG==='en';
var SEN={store:['The Storehouse','3D products store','Products that move and flip in a 3D scene, with a smooth product slider.'],dopa:['Dopamina','Cafe with a flip-book menu','A bold identity that speaks in the customer\'s voice, and a real book menu you flip through.'],carmen:['Carmen','Bakery in Alexandria','Open the box: cookies and sweets come out of the gift box as you scroll.'],swirl:['Swirl','Iced coffee','An iced coffee cup that moves and unfolds with scroll, in cool colors.'],leb:['Lebanero','Lebanese restaurant','A table that opens with scroll, stamp-style numbers and a book menu.'],northline:['Northline','Clothing brand','A hoodie store that flips between collections: every colour gets its own scene, plus a cinematic lookbook.'],farn:['Farn Galal','Hawawshi bakery','Dough stretches and bread comes out of the oven as you scroll, with a two-step order.'],qimam:['Qimam','Real estate developer','Scroll takes you from the city to the villa door, then you pick your unit.']};
if(EN)SITES.forEach(function(s){var e=SEN[s.k];s.name=e[0];s.sector=e[1];s.desc=e[2]});
var N=SITES.length,FR=4,TOTAL=N;
var TECH=[
 ['HTML','Structure & semantics'],['CSS','Layout, motion & responsive design'],['JavaScript','Interaction & logic'],['TypeScript','Typed, maintainable code'],
 ['GSAP','Timeline animation'],['ScrollTrigger','Scroll-driven motion'],['Three.js','WebGL 3D scenes']
];

var __Q=[],__ran=0;function __q(f){__Q.push(f)}window.__q=__q;
function __flush(){if(__ran)return;__ran=1;['pointerdown','keydown','touchstart','wheel','scroll'].forEach(function(t){removeEventListener(t,__flush)});var i=0;(function nx(){if(i<__Q.length){try{__Q[i++]()}catch(e){console.error(e)}setTimeout(nx,30)}else{try{window.ScrollTrigger&&ScrollTrigger.refresh()}catch(e){}}})()}
['pointerdown','keydown','touchstart','wheel','scroll'].forEach(function(t){addEventListener(t,__flush,{passive:true})});
setTimeout(function(){(window.requestIdleCallback||function(f){f()})(__flush,{timeout:1500})},window.LITE?1800:3200);
/* ---------- smooth scroll ---------- */
var RM=window.RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
var WEBM=(function(){try{return document.createElement('video').canPlayType('video/webm; codecs="vp9"')==='probably'&&!/iPhone|iPad|iPod/.test(navigator.userAgent)}catch(e){return false}})();
window.IM=function(p){return p+(document.documentElement.classList.contains('avif')?'.avif':'.jpg')};var IM=window.IM;
var lenis=(window.LITE||!window.Lenis)?(function(){var cbs=[],last=scrollY;addEventListener('scroll',function(){var y=scrollY,e={scroll:y,velocity:y-last};last=y;cbs.forEach(function(f){f(e)})},{passive:true});return{on:function(t,f){if(t==='scroll')cbs.push(f)},stop:function(){},start:function(){},raf:function(){},scrollTo:function(t){if(typeof t==='number')scrollTo({top:t,behavior:'smooth'});else{var el=typeof t==='string'?document.querySelector(t):t;if(el)el.scrollIntoView({behavior:'smooth'})}}}})():new Lenis({lerp:(RM||window.LITE)?1:.085,wheelMultiplier:1,smoothWheel:!(RM||window.LITE)});
lenis.on('scroll',ScrollTrigger.update);
gsap.ticker.add(function(t){lenis.raf(t*1000)});
gsap.ticker.lagSmoothing(0);
lenis.stop();
$$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var id=a.getAttribute('href');if(id.length>1&&$(id)){e.preventDefault();lenis.scrollTo(id,{offset:0,duration:1.6})}})});

/* ---------- loader ---------- */
var lc=$('#lc'),lb=$('#lb'),ln=$('.loader-name'),obj={v:0};
document.body.classList.add('lock');
gsap.to(obj,{v:100,duration:(function(){try{if(sessionStorage.getItem('nq-skip')){sessionStorage.removeItem('nq-skip');return .5}}catch(e){}return window.LITE?1.1:2.1})(),ease:'power2.inOut',onUpdate:function(){var v=Math.round(obj.v);lc.textContent=v;lb.style.width=v+'%';ln.style.setProperty('--p',v+'%')},onComplete:intro});
function intro(){
  var tl=gsap.timeline({defaults:{ease:'power4.out'}});if(window.LITE)tl.timeScale(1.6);
  tl.to('#loader',{yPercent:-100,duration:1.1,ease:'power4.inOut'})
    .set('#loader',{display:'none'})
    .to('.mega .ln>span',{yPercent:0,y:0,duration:1.3,stagger:.14},'-=.45')
    .to('.hero .rv',{opacity:1,y:0,duration:1,stagger:.12},'-=.9')
    .from('.nav',{yPercent:-100,duration:.9},'-=1');
  document.body.classList.remove('lock');document.documentElement.classList.add('rdy');lenis.start();
}
gsap.set('.mega .ln>span',{yPercent:110});

/* ---------- nav ---------- */
var nav=$('#nav'),lastY=0;
lenis.on('scroll',function(e){
  var y=e.scroll;nav.classList.toggle('solid',y>80);
  nav.classList.toggle('hide',y>lastY&&y>400&&!inWork);lastY=y;
});

/* ---------- cursor + magnetic ---------- */
var cur=$('#cur'),dot=$('#curdot'),cx=innerWidth/2,cy=innerHeight/2,tx=cx,ty=cy;
addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;gsap.set(dot,{x:tx,y:ty})});
gsap.ticker.add(function(){cx+=(tx-cx)*.12;cy+=(ty-cy)*.12;gsap.set(cur,{x:cx,y:cy})});
document.addEventListener('pointerover',function(e){var t=e.target.closest&&e.target.closest('a,button,.device');cur.classList.toggle('big',!!t&&!t.classList.contains('device')?true:false)});
$$('[data-mag]').forEach(function(el){
  el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();gsap.to(el,{x:(e.clientX-r.left-r.width/2)*.28,y:(e.clientY-r.top-r.height/2)*.4,duration:.4,ease:'power3.out'})});
  el.addEventListener('pointerleave',function(){gsap.to(el,{x:0,y:0,duration:.7,ease:'elastic.out(1,.4)'})});
});

/* ---------- hero 3D link ---------- */
(function(){
  function link(){var h=window.__hero;if(!h)return;
  ScrollTrigger.create({trigger:'#hero',start:'top top',end:'bottom top',scrub:true,onUpdate:function(s){h.scroll=s.progress},onToggle:function(s){h.vis=s.isActive?1:0}});
  lenis.on('scroll',function(e){h.boost=Math.min(1.2,Math.abs(e.velocity)*.05)});
  }
  gsap.to('.hero-in',{yPercent:-18,opacity:0,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom 30%',scrub:true}});
  link();window.addEventListener('hero3d-ready',link);
})();

/* ---------- marquees ---------- */
function strip(id,words,dir){
  var el=$(id),one='';words.forEach(function(w){one+='<span>'+w+'</span>'});
  var h=one;el.innerHTML=one;
  while(el.scrollWidth<window.innerWidth*2&&h.length<20000){h+=one;el.innerHTML=h}
  el.innerHTML=h+h;
}
var W1=EN?['Cinematic','Web','Alexandria','GSAP','Three.js','Motion','Brand identity','ScrollTrigger','Showcase videos','Web design','Networks','Security','QR menus','AR / EN','Egypt','Naqsh','1 year hosting','1 year support']:['Cinematic','Web','Alexandria','GSAP','Three.js','Motion','Brand identity','ScrollTrigger','Showcase videos','Web design','Networks','Security','QR menus','AR / EN','Egypt','Naqsh','1 year hosting','1 year support'];
strip('#strip1',W1,-1);
strip('#strip2',['Let\'s build','Cinematic web',(EN?'WhatsApp':'واتساب'),'Naqsh','GSAP','Three.js','Alexandria','Web','Motion','Brand identity','Networks','Security','QR menus','Egypt'],1);

/* ---------- manifesto words ---------- */
(function(){
  var el=$('#words'),words=el.textContent.trim().split(/\s+/);
  el.innerHTML=words.map(function(w){return '<span>'+w+'</span>'}).join(' ');
  gsap.to('#words span',{opacity:1,stagger:.12,ease:'none',scrollTrigger:{trigger:el,start:'top 80%',end:'bottom 45%',scrub:.6}});
  $$('.manifesto .rv').forEach(function(e,i){gsap.to(e,{opacity:1,y:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 88%'}})});
})();

/* ---------- headings reveal ---------- */
$$('.h2').forEach(function(h){gsap.from(h,{yPercent:40,opacity:0,duration:1.2,ease:'power4.out',scrollTrigger:{trigger:h,start:'top 85%'}})});

/* ---------- service cards ---------- */
(function(){
  var cards=$$('.scard');
  cards.forEach(function(c,i){
    if(i<cards.length-1){
      gsap.to(c,{scale:.92,opacity:.45,ease:'none',scrollTrigger:{trigger:cards[i+1],start:'top 85%',end:'top 14%',scrub:true}});
    }
    gsap.from(c.querySelector('.art'),{rotate:-60,scale:.6,opacity:0,ease:'power3.out',scrollTrigger:{trigger:c,start:'top 80%',end:'top 30%',scrub:true}});
  });
})();

/* ---------- SHOWCASE (centerpiece): the REAL sites, scrolling live inside the frame ---------- */
var inWork=false;
__q(function(){
  var vscreen=$('#vscreen'),rail=$('#wrail'),pin=$('#workpin'),vstack=$('#vstack'),peekl=$('#peekl'),peekr=$('#peekr'),vtime=$('#vtime'),tryb=$('#snd'),openA=$('#vopen');
  var imgs=[],html='';
  SITES.forEach(function(s,i){html+='<img class="vp" alt="" decoding="async" src="'+IM('img/'+s.k+'-poster')+'" style="z-index:0">'});
  html+='<iframe class="lf" id="lf" tabindex="-1" title="" allow="autoplay" referrerpolicy="no-referrer"></iframe>';
  vscreen.innerHTML=html;imgs=$$('img.vp',vscreen);
  var vf=$('#lf');
  rail.innerHTML=SITES.map(function(s,i){return '<button aria-label="'+s.en+'" data-i="'+i+'" style="background-image:url('+IM('img/'+s.k+'-w1')+')"></button>'}).join('');
  var btns=$$('button',rail);
  $('#wtot').textContent=String(N).padStart(2,'0');
  var LBL_TRY=EN?'Try it yourself':'جرّب بإيدك',LBL_AUTO=EN?'Back to auto-scroll':'رجّع العرض التلقائي';
  var interactive=false;
  function tryUI(){vscreen.classList.toggle('try',interactive);tryb.setAttribute('aria-pressed',interactive);$('#sndt').textContent=interactive?LBL_AUTO:LBL_TRY;vf.tabIndex=interactive?0:-1}
  function setTry(v){interactive=v;tryUI();if(v){vf.contentWindow&&vf.contentWindow.focus&&0}}
  tryUI();
  tryb.addEventListener('click',function(){setTry(!interactive)});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&interactive)setTry(false)});
  // fit: render the site at a real laptop (or phone) viewport, scaled into the frame
  var VW=1440;
  function fit(){
    var mob=isMobile();VW=mob?390:1440;
    var w=vscreen.clientWidth,h=vscreen.clientHeight;if(!w||!h)return;
    var sc=w/VW;
    vf.style.width=VW+'px';vf.style.height=(h/sc)+'px';vf.style.transform='scale('+sc.toFixed(4)+')';
  }
  fit();addEventListener('resize',fit);
  if(window.ResizeObserver)new ResizeObserver(fit).observe(vscreen);

  var LITE=document.documentElement.classList.contains('lite');var cur=-1,zc=1,ready=false,loadTok=0,swapT=0,t0=0,pSent=-1,prog=0;
  var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function loadSite(i){
    clearTimeout(swapT);ready=false;vf.classList.remove('on');loadTok++;var tok=loadTok;
    swapT=setTimeout(function(){
      if(tok!==loadTok)return;
      fit();vf.title=SITES[i].en;
      vf.onload=function(){if(tok!==loadTok)return;try{if(vf.contentWindow.location.href==='about:blank')return}catch(e){}setTimeout(function(){if(tok!==loadTok)return;ready=true;t0=performance.now();pSent=-1;vf.classList.add('on')},350)};
      vf.src='sites/'+SITES[i].k+'/index.html';
    },900);
  }
  function unload(){loadTok++;clearTimeout(swapT);ready=false;vf.classList.remove('on');vf.onload=null;if(vf.getAttribute('src'))vf.src='about:blank'}
  // autoplay scroll curve: hold, glide down, hold, quick rewind
  var T_HOLD=1.4,T_DOWN=24,T_END=1.6,T_BACK=1.2,T_ALL=T_HOLD+T_DOWN+T_END+T_BACK;
  function easeDown(u){return u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2}
  function curve2(t){
    t=t%T_ALL;
    if(t<T_HOLD)return 0;t-=T_HOLD;
    if(t<T_DOWN){var u=t/T_DOWN;return .92*u+.08*easeDown(u)}
    t-=T_DOWN;if(t<T_END)return 1;
    t-=T_END;var b=t/T_BACK;return 1-(b*b*(3-2*b));
  }
  function post(p){try{vf.contentWindow.postMessage({naqsh:'scroll',p:p},'*')}catch(e){}}
  function setSite(i,instant){
    if(i===cur)return;var s=SITES[i],dirUp=i>cur,old=cur;cur=i;
    btns.forEach(function(b,j){b.classList.toggle('on',j===i)});
    pin.style.setProperty('--g',s.g);
    $('#wnum').textContent=String(i+1).padStart(2,'0');$('#wghost').textContent=String(i+1).padStart(2,'0');
    $('#wurl').textContent=s.en.toLowerCase().replace(/[^a-z]/g,'')+'.preview';
    openA.href='sites/'+s.k+'/index.html';
    if(interactive)setTry(false);
    var nm=$('#wname');
    var ni=imgs[i];
    ni.style.zIndex=++zc;
    if(instant||old<0){gsap.set(ni,{clipPath:'inset(0% 0 0 0)',scale:1,opacity:1})}
    else{
      gsap.killTweensOf(ni);
      gsap.fromTo(ni,{clipPath:dirUp?'inset(100% 0 0 0)':'inset(0 0 100% 0)',scale:1.18,opacity:1},{clipPath:'inset(0% 0 0 0)',scale:1,duration:.95,ease:'power4.inOut'});
    }
    if(inWork&&!LITE)loadSite(i);else{ready=false;vf.classList.remove('on')}
    if(instant){nm.textContent=s.name;}
    else{
      gsap.killTweensOf([nm,'#wtag','#wsector','#wdesc','#wtech span']);
      gsap.to(nm,{yPercent:dirUp?-110:110,duration:.28,ease:'power2.in',onComplete:function(){nm.textContent=s.name;gsap.fromTo(nm,{yPercent:dirUp?110:-110},{yPercent:0,duration:.7,ease:'power4.out'})}});
    }
    $('#wtag').textContent=(EN?'Concept design · ':'تصميم مفهومي · ')+s.en;
    $('#wsector').textContent=s.sector;
    $('#wdesc').textContent=s.desc;
    $('#wtech').innerHTML=s.tech.map(function(t){return '<span>'+t+'</span>'}).join('');
    if(!instant){gsap.fromTo(['#wtag','#wsector','#wdesc'],{opacity:0,y:18},{opacity:1,y:0,duration:.7,stagger:.07,delay:.15,ease:'power3.out',overwrite:true});
      gsap.fromTo('#wtech span',{opacity:0,y:12},{opacity:1,y:0,duration:.5,stagger:.05,delay:.3,overwrite:true})}
    var pl=SITES[(i+N-1)%N],pr=SITES[(i+1)%N];
    peekl.style.backgroundImage='url('+IM('img/'+pl.k+'-poster')+')';peekr.style.backgroundImage='url('+IM('img/'+pr.k+'-poster')+')';
  }
  // the frame only loads a site while the section is on screen, never in the background
  var started=false;
  setSite(0,true);
  gsap.ticker.add(function(){
    if(!ready||interactive||!inWork){return}
    var t=(performance.now()-t0)/1000;
    var p=reduce?0:curve2(t);
    prog=p;
    if(Math.abs(p-pSent)>.0004){pSent=p;post(p)}
    vtime.style.transform='scaleX('+p.toFixed(4)+')';
  });

  var px=0,py=0,tpx=0,tpy=0,loc=0,gp=0;
  addEventListener('pointermove',function(e){tpx=e.clientX/innerWidth-.5;tpy=e.clientY/innerHeight-.5});
  var st=ScrollTrigger.create({
    trigger:pin,start:'top top',end:'+='+(N*85)+'%',pin:true,scrub:true,
    onToggle:function(s){inWork=s.isActive;if(!s.isActive){unload()}else if(cur>=0&&!LITE){loadSite(cur)}},
    onUpdate:function(s){
      gp=s.progress;
      $('#wbar').style.transform='scaleX('+s.progress.toFixed(4)+')';
      var f=Math.min(N-1,Math.floor(s.progress*N));setSite(f);
      loc=s.progress*N-f;
    }
  });
  gsap.ticker.add(function(){
    px+=(tpx-px)*.06;py+=(tpy-py)*.06;
    var mob=isMobile();
    var k=interactive?0:1;
    var ry=((mob?0:px*16)+(loc-.5)*-14)*k,rx=((mob?0:-py*8)+3)*k;
    vstack.style.transform='rotateY('+ry.toFixed(2)+'deg) rotateX('+rx.toFixed(2)+'deg)';
    peekl.style.transform='translateX('+(-loc*30).toFixed(1)+'px) translateZ(-260px) rotateY(32deg) scale(.86)';
    peekr.style.transform='translateX('+(loc*30).toFixed(1)+'px) translateZ(-260px) rotateY(-32deg) scale(.86)';
  });
  btns.forEach(function(b){b.addEventListener('click',function(){
    var i=+b.dataset.i,p=(i+.02)/N;
    lenis.scrollTo(st.start+(st.end-st.start)*p,{duration:1.6});
  })});
  gsap.from('#vstack',{y:120,opacity:0,scale:.9,duration:1.4,ease:'power4.out',scrollTrigger:{trigger:'#work',start:'top 70%'}});
});

/* ---------- wall ---------- */
__q(function(){
  var rows=$('#wallrows'),h='';
  var list=[];SITES.forEach(function(s){for(var f=0;f<4;f++)list.push(IM('img/'+s.k+'-w'+f))});
  var sets=[0,1,2].map(function(r){var a=list.filter(function(_,i){return (i+r)%3===0});return a.slice(0).concat(a).concat(a)});
  sets.forEach(function(a,r){h+='<div class="wrow" data-r="'+r+'">'+a.map(function(s){return '<img alt="" src="'+s+'">'}).join('')+'</div>'});
  rows.innerHTML=h;
  $$('.wrow').forEach(function(row,i){
    var w=row.scrollWidth,travel=Math.min(w-innerWidth,2600),dir=i%2?1:-1;
    gsap.fromTo(row,{x:dir>0?-travel:0},{x:dir>0?0:-travel,ease:'none',scrollTrigger:{trigger:'#wall',start:'top bottom',end:'bottom top',scrub:.8}});
  });
});

/* ---------- tech ring ---------- */
(function(){
  var ring=$('#ring3d'),grid=$('#techgrid');
  var R=function(){return Math.max(260,Math.min(innerWidth*.34,520))};
  var TECH2;
  var sp=[];
  function place(){var r=R();sp.forEach(function(s,i){var a=i/sp.length*360;s.style.transform='rotateY('+a+'deg) translateZ('+r+'px)'})}
  var ang=0,vel=0,vis=false;
  ScrollTrigger.create({trigger:'.ring-wrap',start:'top bottom',end:'bottom top',onToggle:function(s){vis=s.isActive}});
  lenis.on('scroll',function(e){vel=e.velocity*.25});
  gsap.ticker.add(function(){if(!vis)return;ang+=.18+vel;vel*=.92;ring.style.transform='rotateX(-10deg) rotateY('+ang.toFixed(2)+'deg)'});
  TECH2=[['Lenis','Smooth, inertial scrolling'],['Scroll-driven CSS','Native scroll timelines, no JS'],['View Transitions','Animated theme switch'],['WebGL shader','Hand-written GLSL hero lines'],['Interactive SVG','Reactive animated brand mark'],['Variable fonts','Weight shifts on hover and scroll'],['AVIF + WebM','Smaller images and video'],['WCAG AA','Contrast, focus, reduced motion']];
  var RW=TECH.map(function(t){return t[0]}).concat(['Lenis','WebGL shader','Interactive SVG','Astro','Lottie'].filter(function(n){return TECH2.some(function(t){return t[0]===n})}).map(function(n){return n==='WebGL shader'?'WebGL':n==='Interactive SVG'?'SVG':n}));
  ring.innerHTML=RW.map(function(t,i){return '<span class="'+(i%2?'o':'')+'">'+t+'</span>'}).join('');
  var rc=document.querySelector('.ring-center b');if(rc)rc.textContent=RW.length;
  var sp=$$('span',ring);place();addEventListener('resize',place);
  grid.innerHTML=TECH.concat(TECH2).map(function(t,i){return '<div class="tcell'+(i>=TECH.length?' tnew':'')+'"><b>'+t[0]+'</b><span>'+t[1]+'</span></div>'}).join('');
  gsap.from('.tcell',{opacity:0,y:30,stagger:.06,duration:.8,ease:'power3.out',scrollTrigger:{trigger:grid,start:'top 85%'}});
})();

/* ---------- process ---------- */
(function(){
  if(document.querySelector('.steps-line'))gsap.fromTo('.steps-line',{scaleX:0,transformOrigin:'100% 50%'},{scaleX:1,ease:'none',scrollTrigger:{trigger:'#steps',start:'top 75%',end:'bottom 70%',scrub:true}});
  
})();

/* ---------- github rows ---------- */
$$('.gh-row').forEach(function(r,i){gsap.from(r,{opacity:0,x:-60,duration:.9,delay:i*.08,ease:'power3.out',scrollTrigger:{trigger:r,start:'top 92%'}})});

/* ---------- offer ---------- */
(function(){
  var o={v:0},el=$('#pnum');
  ScrollTrigger.create({trigger:'#offer',start:'top 65%',once:true,onEnter:function(){gsap.to(o,{v:2962,duration:2.2,ease:'power3.out',onUpdate:function(){el.textContent=Math.round(o.v)}})}});
  $$('.incl .rv').forEach(function(e,i){gsap.to(e,{opacity:1,y:0,duration:.9,delay:i*.12,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 92%'}})});
  gsap.from('.price',{scale:.8,opacity:0,duration:1.4,ease:'power4.out',scrollTrigger:{trigger:'#offer',start:'top 75%'}});
})();

/* ---------- footer ---------- */
gsap.from('.foot-cta span',{yPercent:100,opacity:0,stagger:.12,duration:1.2,ease:'power4.out',scrollTrigger:{trigger:'.foot-cta',start:'top 90%'}});

addEventListener('load',function(){ScrollTrigger.refresh()});
addEventListener('resize',function(){ScrollTrigger.refresh()});
})();

(function(){var el=document.getElementById('tc');if(!el)return;var t0=performance.now();setInterval(function(){var s=(performance.now()-t0)/1000,f=Math.floor(s*24)%24,ss=Math.floor(s)%60,mm=Math.floor(s/60)%60;var p=function(n){return String(n).padStart(2,'0')};el.textContent='00:'+p(mm)+':'+p(ss)+':'+p(f)},41)})();

(function(){var hw=document.getElementById('hw');if(!hw)return;var W=window.LANG==='en'?['moves','sticks in the mind','sells','stays online','stays secure']:['يتحرك','يتنقش في الدماغ','يبيع','يفضل','يتأمّن'],i=0;
setInterval(function(){gsap.to(hw,{yPercent:-110,opacity:0,duration:.4,ease:'power2.in',onComplete:function(){i=(i+1)%W.length;hw.textContent=W[i];gsap.fromTo(hw,{yPercent:110,opacity:0},{yPercent:0,opacity:1,duration:.5,ease:'power3.out'})}})},2300)})();

/* ---------- carving ---------- */
__q(function(){
  var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  $$('.carve').forEach(function(s){var p=s.querySelectorAll('path,circle');
    gsap.fromTo(p,{strokeDashoffset:1},{strokeDashoffset:0,stagger:.1,ease:'none',scrollTrigger:{trigger:s.parentNode,start:'top 85%',end:'bottom 35%',scrub:.8}});
    gsap.to(s,{rotate:40,ease:'none',scrollTrigger:{trigger:s.parentNode,start:'top bottom',end:'bottom top',scrub:true}})});
  $$('.chisel').forEach(function(c){gsap.from(c.querySelectorAll('i'),{scaleX:0,duration:1.4,ease:'power3.out',scrollTrigger:{trigger:c,start:'top 92%'}});gsap.from(c.querySelector('svg'),{rotate:-180,scale:0,duration:1.2,ease:'back.out(1.6)',scrollTrigger:{trigger:c,start:'top 92%'}})});
  $$('.h2,.foot-cta,.price').forEach(function(h){h.classList.add('carve-text');ScrollTrigger.create({trigger:h,start:'top 88%',once:true,onEnter:function(){h.classList.add('in')}})});
});

/* ---------- toggles ---------- */
(function(){
  var EN=window.LANG==='en';var $=function(s){return document.querySelector(s)};
  var d=document.documentElement;
  function fx(){var x=window.__hx;if(!x)return;var L=d.dataset.theme==='light';x.fog.color.set(L?0xf3f1ec:0x0a1012);x.pts.color.set(L?0x2b6f7a:0x9ccbd0);x.wire.color.set(L?0x4a7860:0x79b3ba);x.wire.opacity=L?.5:.3}
  fx();setTimeout(fx,300);
  $('#tgtheme').addEventListener('click',function(ev){var t=d.dataset.theme==='light'?'dark':'light';
    function swap(){d.dataset.theme=t;try{localStorage.setItem('nq-theme',t)}catch(e){}fx();window.dispatchEvent(new Event('nq-theme'))}
    if(document.startViewTransition&&!RM){var r=this.getBoundingClientRect();d.style.setProperty('--vx',(r.left+r.width/2)+'px');d.style.setProperty('--vy',(r.top+r.height/2)+'px');document.startViewTransition(swap)}else swap()});
  $('#tglang').addEventListener('click',function(){try{localStorage.setItem('nq-lang',EN?'ar':'en');sessionStorage.setItem('nq-skip','1')}catch(e){}location.reload()});
})();

/* v23: process motion graphic: icons draw, rails connect on scroll */
(function(){
 var steps=[].slice.call(document.querySelectorAll('.step'));if(!steps.length)return;
 var still=window.RM||window.LITE||!window.gsap||!window.ScrollTrigger;
 if(still)return;
 steps.forEach(function(s,i){
  var paths=s.querySelectorAll('.dr path,.dr rect'),rail=s.querySelector('.rail');
  gsap.set(paths,{strokeDashoffset:1});if(rail)gsap.set(rail,{scaleX:0});
  var tl=gsap.timeline({scrollTrigger:{trigger:s,start:'top 82%'}});
  tl.from(s.querySelector('.sico'),{scale:.6,opacity:0,duration:.6,ease:'back.out(1.6)'})
    .to(paths,{strokeDashoffset:0,duration:1.1,ease:'power2.inOut',stagger:.12},'<.1')
    .from(s.querySelectorAll('span,h4,p'),{y:16,opacity:0,duration:.6,stagger:.1,ease:'power3.out'},'<.3');
  if(rail)tl.to(rail,{scaleX:1,duration:.9,ease:'power2.inOut'},'<.2');
 });
})();
