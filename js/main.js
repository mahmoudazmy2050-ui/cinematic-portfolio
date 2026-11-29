/* م. محمود عزمي - portfolio. GSAP + ScrollTrigger + Lenis + Three.js (hero3d.js) */
(function(){
gsap.registerPlugin(ScrollTrigger);
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var isMobile=function(){return innerWidth<=900};

/* ---------- data ---------- */
var SITES=[
 {k:'cafe',  name:'مقهى ريش',   en:'Café Riche',     sector:'قهوة وتاريخ وسط البلد', desc:'خط زمني بيمشي من 1908 لحد النهاردة، بنص عربي ضخم وصور من قلب المقهى.', tech:['GSAP','ScrollTrigger','Lenis','RTL'], g:'#c0392b'},
 {k:'void',  name:'Voidline',   en:'Voidline',       sector:'استوديو ألعاب',          desc:'سكرول سينمائي بين عوالم اللعبة، عناوين عملاقة وانتقالات بين المشاهد.', tech:['GSAP','ScrollTrigger','Three.js'], g:'#00e5c3'},
 {k:'store', name:'The Storehouse', en:'Storehouse', sector:'متجر ومخزن بمنتجات 3D', desc:'منتجات بتتحرك وتتقلب في مشهد 3D، وسلايدر منتجات سلس.', tech:['Three.js','GSAP','Slider'], g:'#19d3b0'},
 {k:'maison',name:'Maison Orlane', en:'Maison Orlane', sector:'ساعات فاخرة',         desc:'ساعة بتتفكك قدام عينك مع السكرول، وألوان هادية وخطوط راقية.', tech:['Three.js','GSAP','ScrollTrigger'], g:'#d8b98a'},
 {k:'aurelle',name:'Aurelle Atoll', en:'Aurelle Atoll', sector:'منتجع في المالديف',   desc:'يوم كامل على الجزيرة: من الشروق للغروب، والسماء بتتغير مع كل شاشة.', tech:['GSAP','ScrollTrigger','Lenis'], g:'#ff9a62'},
 {k:'seraph',name:'Seraph',     en:'Seraph',         sector:'طيران خاص ويخوت',        desc:'خريطة رحلات حية، لوحة مواعيد، وصور كابينة بتتفتح بالسكرول.', tech:['GSAP','Canvas','ScrollTrigger'], g:'#3a7bff'},
 {k:'dopa',  name:'دوبامينا',   en:'Dopamina',       sector:'كافيه ومنيو بيتقلب',     desc:'هوية جريئة بتتكلم بصوت الزبون، ومنيو كتاب حقيقي بتقلب صفحاته.', tech:['GSAP','Flip-book menu','RTL'], g:'#ff7a1a'},
 {k:'kala',  name:'كلمنتينا',   en:'Kalamantina',    sector:'مخبز وحلويات',            desc:'سفرة كاروهات، عجلة اختيار، وكاروسيل أطباق ثلاثي الأبعاد.', tech:['GSAP','3D carousel','Flip-book menu'], g:'#2e7d4f'},
 {k:'carmen',name:'كارمن',      en:'Carmen',         sector:'مخبز في الإسكندرية',      desc:'افتح البوكس: الكوكيز والحلويات بتطلع من علبة الهدية مع السكرول.', tech:['GSAP','ScrollTrigger','RTL'], g:'#ff77a9'},
 {k:'ebru',  name:'إبرو',       en:'Ebru',           sector:'لاونج في الإسكندرية',     desc:'مجلة فنية بورق الإبرو، مع قائمة بتتكتب قدامك وخريطة متصممة.', tech:['GSAP','ScrollTrigger','RTL'], g:'#8c1d2f'},
 {k:'leb',   name:'لبنيرو',     en:'Lebanero',       sector:'مطعم لبناني',             desc:'سفرة بتتفتح بالسكرول وأرقام على شكل أختام ومنيو على شكل كتاب.', tech:['GSAP','Flip-book menu','RTL'], g:'#d9a441'}
];
var N=SITES.length,FR=5,TOTAL=N*FR;
var TECH=[
 ['HTML','هيكل المواقع'],['CSS','تصميم وحركة'],['JavaScript','التفاعل'],['TypeScript','كود أنضف'],
 ['GSAP','أنيميشن'],['ScrollTrigger','حركة مربوطة بالسكرول'],['Three.js','مشاهد 3D'],['Lenis','سكرول ناعم'],['Docker / DevOps','تشغيل ثابت وآمن']
];

/* ---------- smooth scroll ---------- */
var lenis=new Lenis({lerp:.085,wheelMultiplier:1});
lenis.on('scroll',ScrollTrigger.update);
gsap.ticker.add(function(t){lenis.raf(t*1000)});
gsap.ticker.lagSmoothing(0);
lenis.stop();
$$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var id=a.getAttribute('href');if(id.length>1&&$(id)){e.preventDefault();lenis.scrollTo(id,{offset:0,duration:1.6})}})});

/* ---------- loader ---------- */
var lc=$('#lc'),lb=$('#lb'),ln=$('.loader-name'),obj={v:0};
document.body.classList.add('lock');
gsap.to(obj,{v:100,duration:2.1,ease:'power2.inOut',onUpdate:function(){var v=Math.round(obj.v);lc.textContent=v;lb.style.width=v+'%';ln.style.setProperty('--p',v+'%')},onComplete:intro});
function intro(){
  var tl=gsap.timeline({defaults:{ease:'power4.out'}});
  tl.to('#loader',{yPercent:-100,duration:1.1,ease:'power4.inOut'})
    .set('#loader',{display:'none'})
    .to('.mega .ln>span',{yPercent:0,y:0,duration:1.3,stagger:.14},'-=.45')
    .to('.hero .rv',{opacity:1,y:0,duration:1,stagger:.12},'-=.9')
    .from('.nav',{yPercent:-100,duration:.9},'-=1');
  document.body.classList.remove('lock');lenis.start();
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
gsap.ticker.add(function(){cx+=(tx-cx)*.18;cy+=(ty-cy)*.18;gsap.set(cur,{x:cx,y:cy})});
document.addEventListener('pointerover',function(e){var t=e.target.closest&&e.target.closest('a,button,.device');cur.classList.toggle('big',!!t&&!t.classList.contains('device')?true:false)});
$$('[data-mag]').forEach(function(el){
  el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();gsap.to(el,{x:(e.clientX-r.left-r.width/2)*.28,y:(e.clientY-r.top-r.height/2)*.4,duration:.4,ease:'power3.out'})});
  el.addEventListener('pointerleave',function(){gsap.to(el,{x:0,y:0,duration:.7,ease:'elastic.out(1,.4)'})});
});

/* ---------- hero 3D link ---------- */
(function(){
  var h=window.__hero;if(!h)return;
  ScrollTrigger.create({trigger:'#hero',start:'top top',end:'bottom top',scrub:true,onUpdate:function(s){h.scroll=s.progress},onToggle:function(s){h.vis=s.isActive?1:0}});
  lenis.on('scroll',function(e){h.boost=Math.min(1.2,Math.abs(e.velocity)*.05)});
  gsap.to('.hero-in',{yPercent:-18,opacity:0,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom 30%',scrub:true}});
})();

/* ---------- marquees ---------- */
function strip(id,words,dir){
  var el=$(id),h='';for(var r=0;r<4;r++)words.forEach(function(w){h+='<span>'+w+'</span>'});
  el.innerHTML=h;
  var half=el.scrollWidth/2;
  var tw=gsap.fromTo(el,{x:dir>0?-half:0},{x:dir>0?0:-half,duration:38,ease:'none',repeat:-1});
  lenis.on('scroll',function(e){gsap.to(tw,{timeScale:1+Math.abs(e.velocity)*.25,duration:.3,overwrite:true});gsap.to(tw,{timeScale:1,duration:1.2,delay:.2,overwrite:false})});
}
var W1=['Cinematic','GSAP','Three.js','ScrollTrigger','Lenis','Motion','Alexandria','Web design'];
strip('#strip1',W1,-1);
strip('#strip2',['Let\'s build','Cinematic web','واتساب','Eng. Mahmoud Azmy','GSAP','Three.js'],1);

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

/* ---------- SHOWCASE (centerpiece) ---------- */
var inWork=false;
(function(){
  var screen=$('#screen'),rail=$('#wrail'),pin=$('#workpin'),dev=$('#device'),ph=$('#phscreen');
  var imgs=[],html='';
  SITES.forEach(function(s,i){for(var f=0;f<FR;f++){html+='<img alt="'+s.en+' - لقطة '+(f+1)+'" src="img/'+s.k+'-'+f+'.jpg" decoding="async" style="z-index:'+(i*FR+f)+'">'}});
  screen.innerHTML=html;imgs=$$('img',screen);
  rail.innerHTML=SITES.map(function(s,i){return '<button aria-label="'+s.en+'" data-i="'+i+'" style="background-image:url(img/'+s.k+'-0.jpg)"></button>'}).join('');
  var btns=$$('button',rail);
  $('#wtot').textContent=String(N).padStart(2,'0');

  var cur=-1;
  function setSite(i,instant){
    if(i===cur)return;var s=SITES[i],dirUp=i>cur;cur=i;
    btns.forEach(function(b,j){b.classList.toggle('on',j===i)});
    pin.style.setProperty('--g',s.g);
    $('#wnum').textContent=String(i+1).padStart(2,'0');$('#wghost').textContent=String(i+1).padStart(2,'0');
    $('#wurl').textContent=s.en.toLowerCase().replace(/[^a-z]/g,'')+'.preview';
    var nm=$('#wname');
    if(instant){nm.textContent=s.name;}
    else{
      gsap.killTweensOf([nm,'#wtag','#wsector','#wdesc','#wtech span']);
      gsap.to(nm,{yPercent:dirUp?-110:110,duration:.28,ease:'power2.in',onComplete:function(){nm.textContent=s.name;gsap.fromTo(nm,{yPercent:dirUp?110:-110},{yPercent:0,duration:.7,ease:'power4.out'})}});
    }
    $('#wtag').textContent='تصميم مفهومي · '+s.en;
    $('#wsector').textContent=s.sector;
    $('#wdesc').textContent=s.desc;
    $('#wtech').innerHTML=s.tech.map(function(t){return '<span>'+t+'</span>'}).join('');
    if(!instant){gsap.fromTo(['#wtag','#wsector','#wdesc'],{opacity:0,y:18},{opacity:1,y:0,duration:.7,stagger:.07,delay:.15,ease:'power3.out',overwrite:true});
      gsap.fromTo('#wtech span',{opacity:0,y:12},{opacity:1,y:0,duration:.5,stagger:.05,delay:.3,overwrite:true})}
    ph.style.backgroundImage='url(img/'+s.k+'-2.jpg)';
  }
  setSite(0,true);

  var px=0,py=0,tpx=0,tpy=0,G=0,state=[];
  addEventListener('pointermove',function(e){tpx=e.clientX/innerWidth-.5;tpy=e.clientY/innerHeight-.5});
  function paint(g){
    var base=Math.floor(g),fr=g-base;
    for(var j=0;j<imgs.length;j++){
      var im=imgs[j],v;
      if(j<=base){v='inset(0 0 0 0)';sc=1}
      else if(j===base+1){v='inset(0 0 '+((1-fr)*100).toFixed(2)+'% 0)';var sc=1.12-.12*fr}
      else{v='inset(0 0 100% 0)';sc=1.12}
      if(j<=base)sc=1;
      if(state[j]!==v){im.style.clipPath=v;state[j]=v}
      var sk='s'+j;if(state[sk]!==sc.toFixed(3)){im.style.transform='scale('+sc.toFixed(3)+')';state[sk]=sc.toFixed(3)}
    }
  }
  var smooth={g:0};
  var st=ScrollTrigger.create({
    trigger:pin,start:'top top',end:'+='+(N*115)+'%',pin:true,scrub:true,
    onToggle:function(s){inWork=s.isActive},
    onUpdate:function(s){
      G=s.progress*(TOTAL-1);
      gsap.to(smooth,{g:G,duration:.45,ease:'power2.out',overwrite:true});
      $('#wbar').style.transform='scaleX('+s.progress.toFixed(4)+')';
      setSite(Math.min(N-1,Math.floor((G+.5)/FR)));
    }
  });
  gsap.ticker.add(function(){
    if(!inWork&&smooth.g===G&&!state.init){}
    paint(smooth.g);
    px+=(tpx-px)*.06;py+=(tpy-py)*.06;
    var local=((smooth.g)%FR)/FR;
    var ry=(isMobile()?0:(px*14))+(local-.5)*-10,rx=(isMobile()?0:-py*8)+4;
    dev.style.transform='rotateY('+ry.toFixed(2)+'deg) rotateX('+rx.toFixed(2)+'deg)';
  });
  paint(0);
  btns.forEach(function(b){b.addEventListener('click',function(){
    var i=+b.dataset.i,p=(i*FR)/(TOTAL-1);
    lenis.scrollTo(st.start+(st.end-st.start)*p,{duration:1.6});
  })});
  // entrance
  gsap.from('#device',{y:120,opacity:0,scale:.9,duration:1.4,ease:'power4.out',scrollTrigger:{trigger:'#work',start:'top 70%'}});
})();

/* ---------- wall ---------- */
(function(){
  var rows=$('#wallrows'),h='';
  var list=[];SITES.forEach(function(s){for(var f=0;f<FR;f++)list.push('img/'+s.k+'-'+f+'.jpg')});
  var sets=[0,1,2].map(function(r){var a=list.filter(function(_,i){return (i+r)%3===0||r===1&&i%2===0});return a.slice(0).concat(a)});
  sets.forEach(function(a,r){h+='<div class="wrow" data-r="'+r+'">'+a.map(function(s){return '<img alt="" src="'+s+'">'}).join('')+'</div>'});
  rows.innerHTML=h;
  $$('.wrow').forEach(function(row,i){
    var w=row.scrollWidth,travel=Math.min(w-innerWidth,2600),dir=i%2?1:-1;
    gsap.fromTo(row,{x:dir>0?-travel:0},{x:dir>0?0:-travel,ease:'none',scrollTrigger:{trigger:'#wall',start:'top bottom',end:'bottom top',scrub:.8}});
  });
})();

/* ---------- tech ring ---------- */
(function(){
  var ring=$('#ring3d'),grid=$('#techgrid');
  var R=function(){return Math.max(260,Math.min(innerWidth*.34,520))};
  ring.innerHTML=TECH.map(function(t,i){return '<span class="'+(i%2?'o':'')+'">'+t[0]+'</span>'}).join('');
  var sp=$$('span',ring);
  function place(){var r=R();sp.forEach(function(s,i){var a=i/sp.length*360;s.style.transform='rotateY('+a+'deg) translateZ('+r+'px)'})}
  place();addEventListener('resize',place);
  var ang=0,vel=0,vis=false;
  ScrollTrigger.create({trigger:'.ring-wrap',start:'top bottom',end:'bottom top',onToggle:function(s){vis=s.isActive}});
  lenis.on('scroll',function(e){vel=e.velocity*.25});
  gsap.ticker.add(function(){if(!vis)return;ang+=.18+vel;vel*=.92;ring.style.transform='rotateX(-10deg) rotateY('+ang.toFixed(2)+'deg)'});
  grid.innerHTML=TECH.map(function(t){return '<div class="tcell"><b>'+t[0]+'</b><span>'+t[1]+'</span></div>'}).join('');
  gsap.from('.tcell',{opacity:0,y:30,stagger:.06,duration:.8,ease:'power3.out',scrollTrigger:{trigger:grid,start:'top 85%'}});
})();

/* ---------- process ---------- */
(function(){
  gsap.fromTo('.steps-line',{scaleX:0,transformOrigin:'100% 50%'},{scaleX:1,ease:'none',scrollTrigger:{trigger:'#steps',start:'top 75%',end:'bottom 70%',scrub:true}});
  $$('.step').forEach(function(s,i){gsap.from(s,{opacity:0,y:50,duration:.9,ease:'power3.out',scrollTrigger:{trigger:s,start:'top 88%'}})});
})();

/* ---------- github rows ---------- */
$$('.gh-row').forEach(function(r,i){gsap.from(r,{opacity:0,x:-60,duration:.9,delay:i*.08,ease:'power3.out',scrollTrigger:{trigger:r,start:'top 92%'}})});

/* ---------- offer ---------- */
(function(){
  var o={v:0},el=$('#pnum');
  ScrollTrigger.create({trigger:'#offer',start:'top 65%',once:true,onEnter:function(){gsap.to(o,{v:5000,duration:2.2,ease:'power3.out',onUpdate:function(){el.textContent=Math.round(o.v)}})}});
  $$('.incl .rv').forEach(function(e,i){gsap.to(e,{opacity:1,y:0,duration:.9,delay:i*.12,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 92%'}})});
  gsap.from('.price',{scale:.8,opacity:0,duration:1.4,ease:'power4.out',scrollTrigger:{trigger:'#offer',start:'top 75%'}});
})();

/* ---------- footer ---------- */
gsap.from('.foot-cta span',{yPercent:100,opacity:0,stagger:.12,duration:1.2,ease:'power4.out',scrollTrigger:{trigger:'.foot-cta',start:'top 90%'}});

addEventListener('load',function(){ScrollTrigger.refresh()});
addEventListener('resize',function(){ScrollTrigger.refresh()});
})();
