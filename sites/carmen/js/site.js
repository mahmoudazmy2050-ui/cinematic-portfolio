(function(){
 var S=window.SITE;($('#map')||{}).href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(S.mapq);
 function find(n){var r;(window.MENU||[]).forEach(function(c){c.items.forEach(function(i){if(i.n===n)r=i})});return r}
 $$('[data-pr]').forEach(function(e){var it=find(e.dataset.pr);e.textContent=it?price(it.p):'' });
 
 /* هيرو: الغطا بيطلع والبوكس يتفتح */
 /* دايرة بتكبر */
 $$('.sh figure').forEach(function(f,i){gsap.fromTo(f,{yPercent:i%2?8:-6},{yPercent:i%2?-8:6,ease:'none',scrollTrigger:{trigger:'.shelf',start:'top bottom',end:'bottom top',scrub:true}})});
 gsap.from('.shelf h2',{yPercent:40,opacity:0,scrollTrigger:{trigger:'.shelf',start:'top 70%',toggleActions:'play none none reverse'}});
 /* بوكس بيلدر */
 var cat=(window.MENU||[]).filter(function(c){return c.name==='نكهات'})[0],fl=cat?cat.items.map(function(i){return i.n}):['Bueno','Pistachio','Lemon','Raspberry','Cinnamon','Coffee'],cols=['#ff7aa8','#8bc34a','#ffd54f','#e53935','#a1887f','#6d4c41'];
 var size=3,sel={};function tot(){return fl.reduce(function(a,f){return a+(sel[f]||0)},0)}
 $('#sizes').innerHTML=[3,6,9,12].map(function(n){return '<button data-n="'+n+'" class="'+(n===3?'on':'')+'">'+n+' قطع</button>'}).join('');
 function draw(){var t=tot();$('#cnt').textContent=t+'/'+size;
  $('#picks').innerHTML=fl.map(function(f){var n=sel[f]||0;return '<div class="pk'+(n?' has':'')+'"><span>'+f+'</span><div><button data-a="-" data-f="'+f+'">−</button><b>'+n+'</b><button data-a="+" data-f="'+f+'">+</button></div></div>'}).join('');
  var d='';var k=0;fl.forEach(function(f,fi){for(var j=0;j<(sel[f]||0);j++){d+='<i style="background:'+cols[fi%cols.length]+'"></i>';k++}});for(;k<size;k++)d+='<i class="e"></i>';$('#dots').innerHTML=d;
  var msg='أهلاً كارمن، عايز بوكس '+size+' قطع: '+fl.filter(function(f){return sel[f]}).map(function(f){return f+' x'+sel[f]}).join('، ');$('#bwa').href=waLink(t?msg:'أهلاً كارمن، عايز أركّب بوكس')}
 $('.build').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.n){size=+b.dataset.n;$$('#sizes button').forEach(function(x){x.classList.toggle('on',x===b)});while(tot()>size){var f=fl.filter(function(x){return sel[x]}).pop();sel[f]--}}else if(b.dataset.a){var f=b.dataset.f;if(b.dataset.a==='+'&&tot()<size)sel[f]=(sel[f]||0)+1;if(b.dataset.a==='-'&&sel[f])sel[f]--}draw();if(window.gsap)gsap.fromTo('#dots i',{scale:.6},{scale:1,duration:.3,stagger:.01})});draw();
 if(window.objShow)objShow($('#bon'),{shape:'sphere',color:'#ff7aa8',rim:'#ffffff',metal:.1,rough:.18},function(){return 0});
 /* سبرنكلز */
 var cv=$('.spr'),c=cv.getContext('2d'),P=[],W,Hh;function sz(){W=cv.width=cv.offsetWidth;Hh=cv.height=cv.offsetHeight}sz();addEventListener('resize',sz);var cc=['#ff7aa8','#fff','#ffd54f','#8bc34a','#bf2c62'];for(var i=0;i<40;i++)P.push({x:Math.random(),y:Math.random(),s:.0006+Math.random()*.001,a:Math.random()*6,c:cc[i%5]});
 gsap.ticker.add(function(){c.clearRect(0,0,W,Hh);P.forEach(function(p){p.y+=p.s;p.a+=.02;if(p.y>1.05)p.y=-.05;c.save();c.translate(p.x*W,p.y*Hh);c.rotate(p.a);c.fillStyle=p.c;c.fillRect(-7,-2,14,4);c.restore()})});
 loaderOut();
})();
(function(){
 var nv=document.querySelector('[data-nav]');if(!nv)return;
 var b=document.querySelector('.nv-burger'),ov=document.querySelector('.nv-ov'),pg=document.querySelector('.nv-pg');
 var inr=[].slice.call(document.querySelectorAll('main,footer,.tabbar,header [data-wa],header .nv-lk,aside'));
 function set(o){var was=document.body.classList.contains('nv-open');document.body.classList.toggle('nv-open',o);if(b){b.setAttribute('aria-expanded',o);var sp=b.querySelector('span');if(sp)sp.textContent=o?'اقفل':'القايمة'}inr.forEach(function(e){o?e.setAttribute('inert',''):e.removeAttribute('inert')});if(window.lenis){o?lenis.stop():lenis.start()}
  if(o&&ov){var f=ov.querySelector('a');if(f)setTimeout(function(){f.focus({preventScroll:true})},60)}else if(was&&b){b.focus({preventScroll:true})}}
 if(ov)ov.addEventListener('keydown',function(e){if(e.key!=='Tab')return;var a=ov.querySelectorAll('a'),f=a[0],l=a[a.length-1];if(!e.shiftKey&&document.activeElement===l){e.preventDefault();b.focus()}else if(e.shiftKey&&document.activeElement===f){e.preventDefault();b.focus()}});
 if(b)b.addEventListener('keydown',function(e){if(e.key==='Tab'&&document.body.classList.contains('nv-open')){var a=ov.querySelectorAll('a');if(e.shiftKey){e.preventDefault();a[a.length-1].focus()}}});
 if(b)b.addEventListener('click',function(){set(!document.body.classList.contains('nv-open'))});
 document.querySelectorAll('.nv-ov a,.nv-lk a').forEach(function(a){a.addEventListener('click',function(e){var h=a.getAttribute('href');set(false);if(h&&h[0]==='#'&&window.lenis){var t=document.querySelector(h);if(t){e.preventDefault();lenis.scrollTo(t,{offset:-10})}}})});
 addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
 var last=0;
 function on(y){nv.classList.toggle('nv-s',y>60);var d=y-last;if(Math.abs(d)>8){nv.classList.toggle('nv-h',d>0&&y>400&&!document.body.classList.contains('nv-open'));last=y}
  if(pg){var H=document.documentElement.scrollHeight-innerHeight;pg.style.transform='scaleX('+Math.min(1,y/H)+')'}}
 if(window.lenis)lenis.on('scroll',function(e){on(e.scroll)});else addEventListener('scroll',function(){on(scrollY)});
 var links=[].slice.call(document.querySelectorAll('.nv-lk a,.nv-ov a'));
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){var m=a.getAttribute('href')==='#'+e.target.id;a.classList.toggle('on',m);if(m)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}})},{rootMargin:'-45% 0px -50% 0px'});
 links.forEach(function(a){var h=a.getAttribute('href');if(h&&h.length>1){var t=document.getElementById(h.slice(1));if(t)io.observe(t)}});
})();

(function(){
 var M=window.MENU||[];
 window.prOf=function(n){for(var i=0;i<M.length;i++)for(var j=0;j<M[i].items.length;j++)if(M[i].items[j].n===n)return M[i].items[j].p;return ''};
 $$('[data-pr]').forEach(function(e){var p=prOf(e.dataset.pr);if(p){e.textContent=price(p)}else e.remove()});
 $$('[data-rv]').forEach(function(e){var t=e.dataset.rv;
  if(t==='split'&&window.SplitText){var s=new SplitText(e,{type:'words'});gsap.from(s.words,{yPercent:100,opacity:0,duration:.8,stagger:.05,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 85%'}})}
  else if(t==='clip'){gsap.fromTo(e,{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:1.1,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 85%'}})}
  else if(t==='scale'){gsap.from(e,{scale:.6,opacity:0,duration:.7,ease:'back.out(1.6)',scrollTrigger:{trigger:e,start:'top 90%'}})}
  else{gsap.from(e,{y:50,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 90%'}})}});
 $$('[data-px]').forEach(function(e){var i=e.querySelector('img');gsap.to(i||e,{yPercent:+e.dataset.px*-.6,ease:'none',scrollTrigger:{trigger:e,start:'top bottom',end:'bottom top',scrub:true}})});
 $$('[data-count]').forEach(function(e){var o={v:0},n=+e.dataset.count,A='٠١٢٣٤٥٦٧٨٩';gsap.to(o,{v:n,duration:1.6,ease:'power2.out',scrollTrigger:{trigger:e,start:'top 90%'},onUpdate:function(){e.textContent=String(Math.round(o.v)).replace(/\d/g,function(d){return A[d]})}})});
 $$('.xl-strip .r').forEach(function(r){var d=+r.dataset.dir,w=r.firstChild;gsap.fromTo(w,{xPercent:d>0?0:-50},{xPercent:d>0?-50:0,duration:38,ease:'none',repeat:-1})});
 $$('.tilt').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;gsap.to(c,{rotationY:x*14,rotationX:-y*14,transformPerspective:700,duration:.4})});c.addEventListener('pointerleave',function(){gsap.to(c,{rotationY:0,rotationX:0,duration:.6})})});
 var tr=$('.xg-pin .xg-tr');if(tr){var sec=tr.parentNode;gsap.to(tr,{x:function(){return (tr.scrollWidth-innerWidth)*(document.dir==='rtl'?1:-1)},ease:'none',scrollTrigger:{trigger:sec,start:'top top',end:function(){return '+='+(tr.scrollWidth-innerWidth)},pin:true,scrub:.6,invalidateOnRefresh:true,anticipatePin:1}})}
 $$('[data-open]').forEach(function(e){var H=(window.SITE_CFG||{}).hours;if(!H){e.remove();return}var hh=new Date(new Date().toLocaleString('en-US',{timeZone:'Africa/Cairo'}));var x=hh.getHours()+hh.getMinutes()/60;var on=H.to-H.from>=24||(x>=H.from&&x<H.to)||(H.to>24&&x<H.to-24);if(H.src!=='public'){e.textContent='مواعيد تجريبية';e.classList.add('off');return}e.textContent=on?'مفتوح دلوقتي':'مقفول دلوقتي';e.classList.toggle('off',!on)});
 var C=window.SITE_CFG||{};$$('[data-cfg]').forEach(function(e){var v=C[e.dataset.cfg];if(v==null)return;if(typeof v==='object')v=v.txt;e.textContent=v});
})();

flipBook($('#menu'),{cover:"<div class=\"cc\"><i class=\"rb\"></i><small>CARMEN BAKERY</small><h3>بوكس<br>كارمن</h3><p>٢٩ صنف</p></div>"});
ScrollTrigger.sort();ScrollTrigger.refresh();

(function(){
 var A='٠١٢٣٤٥٦٧٨٩';function ar(n){return String(n).replace(/\d/g,function(d){return A[d]})}
 function st(t){return window.ScrollTrigger.create(t)}
 /* nav: sliding indicator + clock */
 function ind(nl){var a=nl.querySelector('a.on'),i=nl.querySelector('.nv-ind');if(!a||!i)return;i.style.setProperty('--ix',(nl.offsetWidth-a.offsetLeft-a.offsetWidth)+'px');i.style.setProperty('--iw',a.offsetWidth+'px')}
 $$('.nvx .nv-lk,.tabbar').forEach(function(nl){var mo=new MutationObserver(function(){ind(nl)});nl.querySelectorAll('a').forEach(function(a){mo.observe(a,{attributes:true,attributeFilter:['class']})});addEventListener('resize',function(){ind(nl)});setTimeout(function(){ind(nl)},600)});
 var ck=$('#clk2');if(ck){var f=function(){var d=new Date(new Date().toLocaleString('en-US',{timeZone:'Africa/Cairo'}));ck.textContent=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)};f();setInterval(f,20000)}
 /* footer */
 $$('.ft2 .top').forEach(function(b){b.addEventListener('click',function(){window.lenis?lenis.scrollTo(0):scrollTo({top:0,behavior:'smooth'})})});
 $$('.wf').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var n=(f.n.value||'').trim();window.open(waLink((n?'أهلاً، أنا '+n+'. ':'أهلاً، ')+decodeURIComponent(escape(f.dataset.wf||''))),'_blank')})});
 /* sections */
 $$('[data-u=type]').forEach(function(s){var L=$$('.ln',s),tot=0;L.forEach(function(l){l._t=l.dataset.t;tot+=l._t.length});var f=function(p){var n=Math.round(p*tot);L.forEach(function(l){var m=Math.max(0,Math.min(l._t.length,n));n-=l._t.length;l.textContent=l._t.slice(0,m)})};f(0);st({trigger:s,start:'top 75%',end:'center 45%',onUpdate:function(e){f(e.progress)},onRefresh:function(e){f(e.progress)}})});
 $$('[data-u=words]').forEach(function(s){var W=$$('p span',s);var f=function(p){W.forEach(function(w,i){w.style.opacity=(i/W.length<p)?1:.18})};st({trigger:s,start:'top 60%',end:'bottom 70%',onUpdate:function(e){f(e.progress)},onRefresh:function(e){f(e.progress)}})});
 $$('[data-u=check]').forEach(function(s){var L=$$('li',s);var f=function(p){L.forEach(function(l,i){l.classList.toggle('on',i/L.length<p*1.25)})};st({trigger:s,start:'top 60%',end:'bottom 60%',onUpdate:function(e){f(e.progress)},onRefresh:function(e){f(e.progress)}})});
 $$('[data-u=board]').forEach(function(s){var L=$$('li',s),I=$$('.pic img',s);function on(i){L.forEach(function(l,j){l.classList.toggle('on',j===i)});I.forEach(function(m,j){m.classList.toggle('on',j===i)})}on(0);L.forEach(function(l,i){st({trigger:l,start:'top 60%',end:'bottom 60%',onToggle:function(e){if(e.isActive)on(i)}})})});
 $$('[data-u=cols]').forEach(function(s){var C=$$('.cc>div',s);C.forEach(function(c,i){gsap.fromTo(c,{yPercent:i===1?-8:8},{yPercent:i===1?8:-8,ease:'none',scrollTrigger:{trigger:s,start:'top bottom',end:'bottom top',scrub:true}})})});
 $$('[data-u=accord]').forEach(function(s){var F=$$('figure',s),n=0,t;function go(i){n=i;F.forEach(function(f,j){f.classList.toggle('on',j===i)})}F.forEach(function(f,i){f.addEventListener('click',function(){go(i)});f.addEventListener('mouseenter',function(){if(matchMedia('(hover:hover)').matches)go(i)})});t=setInterval(function(){go((n+1)%F.length)},3200);s.addEventListener('pointerdown',function(){clearInterval(t)},{once:true})});
 $$('[data-u=snap]').forEach(function(s){var T=$('.tr',s),F=$$('figure',s),N=$('.no',s);function w(){return F[0].offsetWidth+16}T.addEventListener('scroll',function(){var i=Math.round(Math.abs(T.scrollLeft)/w());N.textContent=ar(Math.min(F.length,i+1))+' / '+ar(F.length)},{passive:true});$('.nx',s).addEventListener('click',function(){T.scrollBy({left:-w(),behavior:'smooth'})});$('.pv',s).addEventListener('click',function(){T.scrollBy({left:w(),behavior:'smooth'})})});
 $$('[data-u=stepper]').forEach(function(s){var B=$('.bar i',s),L=$$('.st div',s);var f=function(p){B.style.transform='scaleX('+p+')';L.forEach(function(l,i){l.classList.toggle('on',p>=(i)/L.length+.02)})};f(0);st({trigger:s,start:'top 65%',end:'bottom 70%',onUpdate:function(e){f(e.progress)},onRefresh:function(e){f(e.progress)}})});
 $$('[data-u=sticky]').forEach(function(s){var N=$('#skn');$$('.it',s).forEach(function(it){st({trigger:it,start:'top 55%',end:'bottom 55%',onToggle:function(e){if(e.isActive)N.textContent=it.dataset.n}})})});
 $$('[data-u=rings]').forEach(function(s){$$('.fg',s).forEach(function(c){st({trigger:c,start:'top 90%',once:true,onEnter:function(){gsap.to(c,{strokeDashoffset:283*(1-parseFloat(c.dataset.p)),duration:1.6,ease:'power3.out'})}});st({trigger:c,start:'top bottom',once:true,onEnter:function(){}})});});
 $$('[data-u=odo]').forEach(function(s){$$('.dg',s).forEach(function(d){var n=ar(d.dataset.n);for(var i=0;i<n.length;i++){var sp=document.createElement('span'),iw=document.createElement('i');iw.style.cssText='transition:transform 1.6s cubic-bezier(.2,.7,.2,1) '+(i*.15)+'s;transform:translateY(0)';iw.innerHTML=A.split('').map(function(x){return '<b style="display:block;font-weight:inherit;height:1.2em">'+x+'</b>'}).join('');iw._d=A.indexOf(n[i]);sp.appendChild(iw);d.appendChild(sp)}
  st({trigger:d,start:'top 92%',once:true,onEnter:function(){$$('i',d).forEach(function(iw){iw.style.transform='translateY(calc(-1.2em * '+iw._d+'))'})}});
  /* safety: if already past, set */
  setTimeout(function(){var r=d.getBoundingClientRect();if(r.top<innerHeight*.92)$$('i',d).forEach(function(iw){iw.style.transform='translateY(calc(-1.2em * '+iw._d+'))'})},1200)})});
 $$('[data-u=bars] u').forEach(function(u){st({trigger:u,start:'top 92%',once:true,onEnter:function(){gsap.to(u,{scaleX:u.dataset.w/100,duration:1.4,ease:'power3.out'})}})});
 $$('[data-u=tabs]').forEach(function(s){var P=$('.tp',s);$$('.tl button',s).forEach(function(b){b.addEventListener('click',function(){$$('.tl button',s).forEach(function(x){x.classList.toggle('on',x===b)});P.textContent=b.dataset.a;gsap.from(P,{y:14,opacity:0,duration:.4})})})});
 $$('[data-u=typeq]').forEach(function(s){var A2=$('.an',s),B=$$('.qq button',s),tm;function go(b){B.forEach(function(x){x.classList.toggle('on',x===b)});clearInterval(tm);var t=b.dataset.a,i=0;A2.firstChild&&(A2.firstChild.textContent='');A2.setAttribute('data-x','');tm=setInterval(function(){i++;A2.setAttribute('data-x',t.slice(0,i));A2.childNodes.length&&0;A2.textContent=t.slice(0,i);if(i>=t.length)clearInterval(tm)},28)}B.forEach(function(b){b.addEventListener('click',function(){go(b)})});go(B[0])});
 $$('[data-u=notes] .n').forEach(function(n){n.addEventListener('click',function(){n.classList.toggle('f')})});
 $$('.u-tl .t').forEach(function(n){n.addEventListener('click',function(){n.classList.toggle('f')})});
 $$('[data-u=env] .e').forEach(function(e){e.querySelector('button').addEventListener('click',function(){e.classList.toggle('o')})});
 $$('[data-u=orn]').forEach(function(s){st({trigger:s,start:'top 85%',once:true,onEnter:function(){s.classList.add('in')}})});
 $$('[data-u=pull]').forEach(function(s){var p=$('.ul path',s);st({trigger:s,start:'top 70%',once:true,onEnter:function(){gsap.to(p,{strokeDashoffset:0,duration:1.4,ease:'power2.out'})}});setTimeout(function(){if(s.getBoundingClientRect().top<innerHeight*.7)p.style.strokeDashoffset=0},1500)});
 $$('[data-u=chat]').forEach(function(s){var M=$$('.m',s);gsap.set(M,{opacity:0,y:16});var done=false;function run(){if(done)return;done=true;gsap.to(M,{opacity:1,y:0,duration:.5,stagger:.8,ease:'power2.out'})}st({trigger:s,start:'top 65%',once:true,onEnter:run});setTimeout(function(){if(s.getBoundingClientRect().top<innerHeight*.65)run()},1500)});
 $$('[data-u=clock]').forEach(function(s){gsap.from($$('.cl span',s),{y:80,opacity:0,stagger:.2,duration:.9,ease:'back.out(1.7)',scrollTrigger:{trigger:s,start:'top 80%',once:true}})});
 ScrollTrigger.sort();ScrollTrigger.refresh();
})();
