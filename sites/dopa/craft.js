/* craft layer: smooth scroll, word-fill manifesto, expanding window, parallax collage, cursor */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const C=window.CRAFT||{};
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
let lenis=null,own=[];
if(window.Lenis&&!reduce){
  lenis=new Lenis({lerp:.09,wheelMultiplier:.95,smoothWheel:true,anchors:false});
  lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
  const upd=()=>document.body.classList.contains('loading')?lenis.stop():lenis.start();
  upd();new MutationObserver(upd).observe(document.body,{attributes:true,attributeFilter:['class']});
  const sl=$('#slip');if(sl)sl.setAttribute('data-lenis-prevent','');
  document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute('href');const t=id==='#top'?0:$(id);if(t===null)return;e.preventDefault();lenis.scrollTo(t,{duration:1.6,easing:x=>1-Math.pow(1-x,4)})});
  window.__lenis=lenis;
}
function split(el){
  el.querySelectorAll('.w').forEach(w=>w.replaceWith(document.createTextNode(w.textContent)));el.normalize();
  const walk=n=>{[...n.childNodes].forEach(c=>{
    if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(p=>{if(!p)return;if(/^\s+$/.test(p)){f.append(p);return}const s=document.createElement('span');s.className='w';s.textContent=p;f.append(s)});c.replaceWith(f)}
    else if(c.nodeType===1)walk(c)})};
  walk(el);return $$('.w',el);
}
function build(){
  own.forEach(t=>t.kill&&t.kill());own=[];
  const st=$(C.story);if(!st)return;
  // expanding window
  if(!reduce){
    const r=gsap.fromTo(st,{clipPath:'inset(9% 7% 9% 7% round 34px)'},{clipPath:'inset(0% 0% 0% 0% round 0px)',ease:'none',immediateRender:false,scrollTrigger:{trigger:st,start:'top 92%',end:'top 18%',scrub:.6,refreshPriority:0}});
    own.push(r.scrollTrigger,r);
  }
  // word fill
  $$('.split',st).forEach(h=>{
    const ws=split(h);
    const t=gsap.fromTo(ws,{opacity:.14},{opacity:1,ease:'none',stagger:.12,immediateRender:false,scrollTrigger:{trigger:h,start:'top 82%',end:'bottom 52%',scrub:.5}});
    own.push(t.scrollTrigger,t);
    const e=gsap.fromTo(h,{yPercent:6},{yPercent:-6,ease:'none',immediateRender:false,scrollTrigger:{trigger:h,start:'top bottom',end:'bottom top',scrub:true}});own.push(e.scrollTrigger,e);
  });
  // collage parallax
  $$('.cl',st).forEach(f=>{
    const sp=parseFloat(f.dataset.speed||0),im=$('img',f),box=$('.cl-i',f);
    const a=gsap.fromTo(f,{y:sp*120},{y:-sp*120,ease:'none',immediateRender:false,scrollTrigger:{trigger:st,start:'top bottom',end:'bottom top',scrub:.8}});
    const b=gsap.fromTo(box,{clipPath:'inset(100% 0% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',ease:'power2.out',immediateRender:false,scrollTrigger:{trigger:f,start:'top 92%',end:'top 55%',scrub:.6}});
    const c=gsap.fromTo(im,{scale:1.35},{scale:1,ease:'none',immediateRender:false,scrollTrigger:{trigger:f,start:'top 95%',end:'bottom 30%',scrub:true}});
    own.push(a.scrollTrigger,a,b.scrollTrigger,b,c.scrollTrigger,c);
  });
  // huge kicker line drifting sideways
  $$('.drift',st).forEach(d=>{const dir=d.dataset.dir==='r'?1:-1;const x=gsap.fromTo(d,{xPercent:-dir*12},{xPercent:dir*12,ease:'none',immediateRender:false,scrollTrigger:{trigger:st,start:'top bottom',end:'bottom top',scrub:true}});own.push(x.scrollTrigger,x)});
}
// cursor
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!reduce){
  const c=document.createElement('div');c.id='cur';document.body.append(c);
  const qx=gsap.quickTo(c,'x',{duration:.35,ease:'power3'}),qy=gsap.quickTo(c,'y',{duration:.35,ease:'power3'});
  addEventListener('mousemove',e=>{qx(e.clientX);qy(e.clientY);c.classList.add('on')},{passive:true});
  document.addEventListener('mouseover',e=>{c.classList.toggle('big',!!e.target.closest('a,button,.cl,.chip,.itm,[data-hov]'))});
  document.addEventListener('mouseleave',()=>c.classList.remove('on'));
}

// ---- WebGL atmosphere: warped fbm light field, pointer spotlight, scroll-velocity ripple
(function(){
 if(reduce)return;
 const cv=document.createElement('canvas');cv.id='gl';(document.querySelector('main')||document.body).prepend(cv);cv.setAttribute('aria-hidden','true');
 const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl){cv.remove();return}
 const vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
 const fs=`precision mediump float;uniform vec2 R,M;uniform float T,V;uniform vec3 C1,C2;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p*=2.03;a*=.5;}return s;}
 void main(){vec2 uv=gl_FragCoord.xy/R;vec2 q=uv*vec2(R.x/R.y,1.)*1.6;
  float t=T*.05;vec2 w=vec2(fbm(q+t),fbm(q-t+4.));float f=fbm(q+w*(1.4+V*3.)+t);
  float d=distance(uv,M);float spot=smoothstep(.55,0.,d);
  float rip=sin(d*40.-T*4.)*V*.5*smoothstep(.6,0.,d);
  float l=smoothstep(.35,.85,f)*.6+spot*.55+rip;
  vec3 col=mix(C1,C2,f);float g=h(gl_FragCoord.xy+T)*.05;
  float a=clamp(l,0.,1.)*.55+g*.5;gl_FragColor=vec4(col*a,a);}`;
 const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
 const pr=gl.createProgram();gl.attachShader(pr,mk(gl.VERTEX_SHADER,vs));gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);
 if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){cv.remove();return}
 gl.useProgram(pr);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const lp=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
 const U=n=>gl.getUniformLocation(pr,n);const uR=U('R'),uM=U('M'),uT=U('T'),uV=U('V');
 const g=C.glow||[[.82,.38,.12],[.8,.6,.38]];gl.uniform3fv(U('C1'),g[0]);gl.uniform3fv(U('C2'),g[1]);
 let W=0,H=0,mx=.5,my=.5,sx=.5,sy=.5,vel=0,sv=0,last=scrollY;
 const rs=()=>{const k=Math.min(devicePixelRatio,1)*.5;W=cv.width=Math.max(2,innerWidth*k|0);H=cv.height=Math.max(2,innerHeight*k|0);gl.viewport(0,0,W,H);gl.uniform2f(uR,W,H)};rs();addEventListener('resize',rs);
 addEventListener('pointermove',e=>{mx=e.clientX/innerWidth;my=1-e.clientY/innerHeight},{passive:true});
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 gsap.ticker.add(t=>{const dy=scrollY-last;last=scrollY;vel=Math.min(1,Math.abs(dy)/60);sv+=(vel-sv)*.08;sx+=(mx-sx)*.06;sy+=(my-sy)*.06;
  gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(uT,t);gl.uniform1f(uV,sv);gl.uniform2f(uM,sx,sy);gl.drawArrays(gl.TRIANGLES,0,3);
  document.documentElement.style.setProperty('--vel',sv.toFixed(3));
  const sk=Math.max(-4,Math.min(4,dy*.06));$$('.cl').forEach(f=>f.style.setProperty('--sk',sk.toFixed(2)+'deg'));});
 // pointer tilt on collage cards
 if(matchMedia('(hover:hover) and (pointer:fine)').matches)document.addEventListener('pointermove',e=>{$$('.cl').forEach(f=>{const r=f.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const x=(e.clientX-(r.left+r.width/2))/innerWidth,y=(e.clientY-(r.top+r.height/2))/innerHeight;f.style.setProperty('--rx',(-y*14).toFixed(2)+'deg');f.style.setProperty('--ry',(x*18).toFixed(2)+'deg')})},{passive:true});
})();
// ---- 3D plate ring + liquid hover distortion
(function(){
 const R=C.ring;if(!R)return;
 const host=$(R.before);if(!host)return;
 const sec=document.createElement('section');sec.id='ring';
 sec.innerHTML=`<div class="rg-st"><div class="rg-h"><p class="rg-k ${R.kc}" data-en="${R.k[1]}" data-ar="${R.k[0]}"></p><h2 data-en="${R.h[1]}" data-ar="${R.h[0]}"></h2></div><div class="rg-sc"><div class="rg-r">${R.items.map((it,i)=>`<figure class="rg-c" data-i="${i}"><div class="rg-g"><img src="assets/${it[0]}.jpg" alt="" loading="lazy"></div><figcaption><b class="${R.kc}" data-en="${it[2]}" data-ar="${it[1]}"></b><i>0${i+1}</i></figcaption></figure>`).join('')}</div></div><div class="rg-hud ${R.kc}"><span data-en="scroll to rotate" data-ar="كمّل نزول عشان اللفّة"></span><b id="rgN">01</b></div></div>`;
 const an=host.parentNode.classList.contains('pin-spacer')?host.parentNode:host;an.parentNode.insertBefore(sec,an);setTimeout(()=>ScrollTrigger.refresh(),50);
 const fill=()=>{const l=document.documentElement.lang==='en'?'en':'ar';$$('[data-en]',sec).forEach(e=>e.innerHTML=e.dataset[l])};fill();addEventListener('langset',fill);
 const ns='http://www.w3.org/2000/svg';const sv=document.createElementNS(ns,'svg');sv.setAttribute('width',0);sv.setAttribute('height',0);sv.style.position='absolute';
 sv.innerHTML='<filter id="liq" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".012 .02" numOctaves="2" seed="3" result="n"><animate attributeName="baseFrequency" dur="6s" values=".012 .02;.02 .012;.012 .02" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="0" id="liqD" xChannelSelector="R" yChannelSelector="G"/></filter>';
 document.body.append(sv);const dm=$('#liqD');
 let cur=null;const tw={s:0};
 const hov=el=>{cur=el;if(el)el.style.filter='url(#liq)';gsap.to(tw,{s:el?46:0,duration:el?.7:.9,ease:'power3.out',onUpdate:()=>dm.setAttribute('scale',tw.s),onComplete:()=>{if(!cur)$$('.cl img,.rg-g img').forEach(i=>i.style.filter='')}})};
 if(matchMedia('(hover:hover)').matches)document.addEventListener('pointerover',e=>{const im=e.target.closest('.cl-i,.rg-g');const i=im&&$('img',im);if(i!==cur){if(cur&&i)cur.style.filter='';hov(i||null)}});
 const cards=$$('.rg-c',sec),ring=$('.rg-r',sec),n=cards.length,N=$('#rgN');
 const geo=()=>{const m=innerWidth<720;const w=m?Math.min(innerWidth*.62,290):Math.min(innerWidth*.3,430);const rad=(w/2)/Math.tan(Math.PI/n)*1.12;cards.forEach((c,i)=>{c.style.width=w+'px';c.style.marginLeft=-w/2+'px';c.style.transform='rotateY('+(i*360/n)+'deg) translateZ('+rad+'px)'});sec.style.setProperty('--rad',rad+'px')};
 geo();addEventListener('resize',geo);
 const st={a:0};
 const paint=()=>{ring.style.transform='translateZ(calc(var(--rad)*-1)) rotateX(-6deg) rotateY('+st.a+'deg)';let best=0,bv=-2;cards.forEach((c,i)=>{const f=Math.cos((i*360/n+st.a)*Math.PI/180);c.style.setProperty('--f',(.25+.75*Math.max(0,f)).toFixed(3));if(f>bv){bv=f;best=i}});N.textContent='0'+(best+1)};
 gsap.fromTo(st,{a:0},{a:-(360-360/n),ease:'none',onUpdate:paint,immediateRender:false,scrollTrigger:{trigger:sec,start:'top top',end:'bottom bottom',scrub:.7}});
 paint();
})();
function go(){build();ScrollTrigger.refresh()}
addEventListener('langset',go);
document.fonts?document.fonts.ready.then(go):go();
addEventListener('load',()=>setTimeout(go,300));
})();
