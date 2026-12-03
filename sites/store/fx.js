// fx.js : مكتبة صغيرة مشتركة بين كل المواقع. فيها: preloader, cursor, grain, split-text, marquee, hscroll, tilt, و Three.js runtime
(function(){
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const FX=window.FX={clamp,mouse:{x:0,y:0,sx:0,sy:0}};
addEventListener('pointermove',e=>{FX.mouse.x=e.clientX/innerWidth*2-1;FX.mouse.y=-(e.clientY/innerHeight*2-1)});

/* ---------- Preloader: عدّاد + ستارة بتتفتح نصين ---------- */
FX.pre=function(label){
  const d=document.createElement('div');d.className='fx-pre';
  d.innerHTML='<div class="fx-pre-top"></div><div class="fx-pre-bot"></div><div class="fx-pre-in"><small>'+label+'</small><b>0</b><i></i></div>';
  document.body.appendChild(d);const o={v:0},b=d.querySelector('b');
  gsap.timeline()
   .to(o,{v:100,duration:1.4,ease:'power2.inOut',onUpdate:()=>b.textContent=Math.round(o.v)})
   .to(d.querySelector('.fx-pre-in'),{opacity:0,y:-24,duration:.4})
   .to(d.querySelector('.fx-pre-top'),{yPercent:-101,duration:1,ease:'power4.inOut'},'>-.05')
   .to(d.querySelector('.fx-pre-bot'),{yPercent:101,duration:1,ease:'power4.inOut'},'<')
   .set(d,{display:'none'});
};
/* ---------- grain + vignette + cursor ---------- */
FX.film=function(){
  document.body.insertAdjacentHTML('beforeend','<div class="fx-grain"></div><div class="fx-vig"></div><div class="fx-cur"></div><div class="fx-cur-dot"></div>');
  const c=document.querySelector('.fx-cur'),dt=document.querySelector('.fx-cur-dot');
  const cx=gsap.quickTo(c,'x',{duration:.5,ease:'power3'}),cy=gsap.quickTo(c,'y',{duration:.5,ease:'power3'});
  addEventListener('pointermove',e=>{cx(e.clientX);cy(e.clientY);gsap.set(dt,{x:e.clientX,y:e.clientY})});
  document.addEventListener('pointerover',e=>{c.classList.toggle('big',!!e.target.closest('a,button,.c,.p,li,.card,.hs-card,.tilt,.mag,[data-hover]'))});
};
/* ---------- split text: كل كلمة تطلع من ماسك ---------- */
FX.split=function(sel,opts){opts=opts||{};
  document.querySelectorAll(sel).forEach(el=>{
    if(el.dataset.sp)return;el.dataset.sp=1;
    const walk=n=>{[...n.childNodes].forEach(c=>{
      if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.appendChild(document.createTextNode(' '));return}
        const s=document.createElement('span');s.className='fx-w';s.innerHTML='<span>'+w+'</span>';f.appendChild(s)});c.replaceWith(f)}
      else if(c.nodeType===1)walk(c)})};
    walk(el);
    gsap.from(el.querySelectorAll('.fx-w>span'),{yPercent:115,rotate:4,duration:1.1,ease:'power4.out',stagger:opts.stagger||.05,
      scrollTrigger:{trigger:el,start:opts.start||'top 86%'}});
  });
};
/* ---------- marquee: شريط كلام بيتحرك وبيسرّع/يعكس مع السكرول ---------- */
FX.marq=function(el,speed){speed=speed||70;const tr=el.querySelector('.fx-track');tr.innerHTML=tr.innerHTML+tr.innerHTML;
  let x=0,dir=1,boost=0;const w=()=>tr.scrollWidth/2;
  ScrollTrigger.create({onUpdate:s=>{dir=s.direction||dir;boost=Math.min(Math.abs(s.getVelocity())/260,14)}});
  gsap.ticker.add((t,dt)=>{boost*=.93;x-=dir*(speed*dt/1000+boost);const W=w();x=((x%W)+W)%W;gsap.set(tr,{x:-x-(dir>0?0:0)})});
};
/* ---------- horizontal scroll pinned ---------- */
FX.hscroll=function(sec){const tr=sec.querySelector('.hs-track');
  const dist=()=>tr.scrollWidth-innerWidth+innerWidth*.06;
  const tw=gsap.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:sec,start:'top top',end:()=>'+='+dist(),pin:true,scrub:.7,invalidateOnRefresh:true}});
  tr.querySelectorAll('.hs-card img').forEach(im=>gsap.fromTo(im,{xPercent:-5},{xPercent:5,ease:'none',scrollTrigger:{trigger:im.closest('.hs-card'),containerAnimation:tw,start:'left right',end:'right left',scrub:true}}));
};
/* ---------- 3D tilt + magnetic ---------- */
FX.tilt=function(sel,amt){amt=amt||12;document.querySelectorAll(sel).forEach(el=>{
  gsap.set(el,{transformPerspective:900});
  const rx=gsap.quickTo(el,'rotationX',{duration:.5,ease:'power3'}),ry=gsap.quickTo(el,'rotationY',{duration:.5,ease:'power3'});
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();ry(((e.clientX-r.left)/r.width-.5)*amt*2);rx(-((e.clientY-r.top)/r.height-.5)*amt*2)});
  el.addEventListener('pointerleave',()=>{rx(0);ry(0)});});};
FX.mag=function(sel){document.querySelectorAll(sel).forEach(el=>{const x=gsap.quickTo(el,'x',{duration:.4,ease:'power3'}),y=gsap.quickTo(el,'y',{duration:.4,ease:'power3'});
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();x((e.clientX-r.left-r.width/2)*.35);y((e.clientY-r.top-r.height/2)*.35)});
  el.addEventListener('pointerleave',()=>{x(0);y(0)})})};
FX.counters=function(){document.querySelectorAll('.fx-n').forEach(el=>{const o={v:0},n=+el.dataset.n;gsap.to(o,{v:n,duration:2,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%',once:true},onUpdate:()=>el.textContent=Math.round(o.v)})})};
/* ---------- showcase captions: كل chapter يدخل ويخرج حسب تقدّم السكرول ---------- */
FX.chapters=function(sec,bar){const chs=sec.querySelectorAll('.fx-ch'),n=chs.length;
  const tl=gsap.timeline({scrollTrigger:{trigger:sec,start:'top top',end:'bottom bottom',scrub:.6,onUpdate:s=>{if(bar)bar.style.width=(s.progress*100)+'%'}}});
  chs.forEach((c,i)=>{const t=i/n*10;
    tl.fromTo(c,{opacity:0,y:50,filter:'blur(10px)'},{opacity:1,y:0,filter:'blur(0px)',duration:.9},Math.max(0,t-.5)+(i?0:.0));
    if(i<n-1)tl.to(c,{opacity:0,y:-50,filter:'blur(10px)',duration:.8},t+10/n-.9);});
  tl.to({},{duration:.01},10);
};
FX.sec=function(el){const r=el.getBoundingClientRect(),vh=innerHeight;return{p:clamp((vh-r.top)/(vh+r.height)),q:clamp(-r.top/Math.max(1,r.height-vh)),on:r.top<vh&&r.bottom>0,top:r.top}};

/* ---------- Three.js runtime ---------- */
FX.tex=function(name){const T=THREE;const t=new T.TextureLoader().load((window.TEX||{})[name]||'');t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
FX.points=function(o){const T=THREE;o=Object.assign({n:500,box:[14,9,8],size:.06,color:'#ffffff',color2:null,rise:0,drift:.25,op:.8},o);
  const g=new T.BufferGeometry(),pos=new Float32Array(o.n*3),sd=new Float32Array(o.n);
  for(let i=0;i<o.n;i++){pos[i*3]=(Math.random()-.5)*o.box[0];pos[i*3+1]=(Math.random()-.5)*o.box[1];pos[i*3+2]=(Math.random()-.5)*o.box[2];sd[i]=Math.random()}
  g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('seed',new T.BufferAttribute(sd,1));
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:o.add===false?T.NormalBlending:T.AdditiveBlending,
    uniforms:{uT:{value:0},uC:{value:new T.Color(o.color)},uC2:{value:new T.Color(o.color2||o.color)},uS:{value:o.size},uR:{value:o.rise},uD:{value:o.drift},uB:{value:new T.Vector3(...o.box)},uO:{value:o.op},uPx:{value:Math.min(devicePixelRatio,1.75)*innerHeight/900}},
    vertexShader:'attribute float seed;uniform float uT,uS,uR,uD,uPx;uniform vec3 uB;varying float vS;void main(){vec3 p=position;vS=seed;p.x+=sin(uT*.4+seed*40.)*uD;p.z+=cos(uT*.3+seed*20.)*uD;p.y+=sin(uT*.5+seed*30.)*uD*.6;if(uR!=0.){p.y=mod(p.y+uT*uR*(.4+seed)+uB.y*.5,uB.y)-uB.y*.5;}vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=uS*300.*uPx*(.4+seed)/-mv.z;}',
    fragmentShader:'uniform vec3 uC,uC2;uniform float uO;varying float vS;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.0,d);a*=a;gl_FragColor=vec4(mix(uC,uC2,vS),a*uO);}'});
  const p=new T.Points(g,m);p.frustumCulled=false;p.userData.tick=t=>m.uniforms.uT.value=t;return p};
FX.lathe=function(pts,mat,seg){const T=THREE;return new T.Mesh(new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),seg||64),mat)};
FX.three=function(cfg){
  const T=window.THREE;if(!T){return}
  const cv=document.createElement('canvas');cv.className='fx-gl';if(cfg.z)cv.style.zIndex=cfg.z;document.body.appendChild(cv);
  let r;try{r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){cv.remove();return}
  r.setPixelRatio(Math.min(devicePixelRatio,1.75));r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=cfg.exposure||1;
  if(cfg.shadows){r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap}
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(cfg.fov||40,1,.1,300);cam.position.set(0,0,cfg.camZ||10);
  // environment: سما بتدرّج + softboxes عشان الانعكاسات تبقى حلوة
  const es=new T.Scene(),sky=new T.Mesh(new T.SphereGeometry(40,32,16),new T.ShaderMaterial({side:T.BackSide,uniforms:{a:{value:new T.Color(cfg.envTop||'#8899aa')},b:{value:new T.Color(cfg.envBot||'#111111')}},
    vertexShader:'varying float y;void main(){y=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 a,b;varying float y;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(-.6,.9,y)),1.);}'}));es.add(sky);
  (cfg.boxes||[['#ffffff',[6,7,5],8,3],['#ffd9a8',[-7,2,3],5,2],['#9fc4ff',[0,-6,6],4,1.5]]).forEach(b=>{const m=new T.Mesh(new T.PlaneGeometry(b[2],b[2]*.7),new T.MeshBasicMaterial({color:new T.Color(b[0]).multiplyScalar(b[3]),side:T.DoubleSide}));m.position.set(...b[1]);m.lookAt(0,0,0);es.add(m)});
  const pm=new T.PMREMGenerator(r);scene.environment=pm.fromScene(es,.03).texture;scene.environmentIntensity=cfg.envInt==null?1:cfg.envInt;
  if(cfg.fog)scene.fog=new T.Fog(cfg.fog[0],cfg.fog[1],cfg.fog[2]);
  const st={t:0,dt:0,y:0,p:0,vel:0,mx:0,my:0,w:innerWidth,h:innerHeight};
  const ctx={T,scene,cam,r,st,view:z=>{const d=cam.position.z-(z||0);const h=2*d*Math.tan(cam.fov*Math.PI/360);return{w:h*cam.aspect,h}}};
  const api=cfg.build(ctx)||{};const upd=typeof api==='function'?api:api.update;
  const resize=()=>{st.w=innerWidth;st.h=innerHeight;r.setSize(st.w,st.h,false);cam.aspect=st.w/st.h;cam.updateProjectionMatrix();if(api.resize)api.resize(ctx)};
  addEventListener('resize',resize);resize();
  let lastY=scrollY;
  gsap.ticker.add((t,dt)=>{st.t=t;st.dt=Math.min(dt/1000,.05);st.y=scrollY;const mh=Math.max(1,document.documentElement.scrollHeight-innerHeight);st.p=clamp(st.y/mh);
    st.vel+=((st.y-lastY)-st.vel)*.12;lastY=st.y;
    FX.mouse.sx+=(FX.mouse.x-FX.mouse.sx)*.06;FX.mouse.sy+=(FX.mouse.y-FX.mouse.sy)*.06;st.mx=FX.mouse.sx;st.my=FX.mouse.sy;
    scene.traverse(o=>{if(o.userData&&o.userData.tick)o.userData.tick(t)});
    if(upd)upd(st,ctx);r.render(scene,cam)});
  return ctx;
};
})();
// حالة الـ showcase: ظهور/اختفاء + الجسم يتبدّل بين اليمين والشمال مع كل chapter (عكس مكان النص)
(function(){const sm=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};FX.sm=sm;
FX.show=function(el,c,n,amp){n=n||4;amp=amp==null?.2:amp;const S=FX.sec(el),vh=innerHeight,v=c.view(0);
  const vis=S.on?sm(0,.6,1-S.top/vh)*(1-sm(.95,1,S.q)):0;const f=S.q*n,i0=Math.min(n-1,Math.floor(f)),fr=sm(.7,1,f-i0);const sw=i=>(i%2===0?1:-1);
  const x=(sw(i0)*(1-fr)+sw(Math.min(n-1,i0+1))*fr)*v.w*amp;return{on:S.on,q:S.q,vis:FX.clamp(vis),x,top:S.top,i:i0,fr}};})();
