/* Naqsh - modern web effects. Every effect has a fallback: reduced motion, no WebGL, no scroll timelines. */
(function(){
var d=document.documentElement,RM=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* 1. scroll progress: CSS scroll-driven animation, JS fallback */
(function(){var bar=document.querySelector('.sprog');if(!bar)return;
 if(window.CSS&&CSS.supports&&CSS.supports('animation-timeline:scroll()')){d.classList.add('sdt');return}
 function u(){var m=d.scrollHeight-innerHeight;bar.style.transform='scaleX('+(m>0?Math.min(1,scrollY/m):0)+')'}
 addEventListener('scroll',u,{passive:true});u()})();

/* 2. hero shader: hand-written GLSL contour lines */
(function(){
 var hero=document.getElementById('hero');if(!hero)return;
 var c=document.createElement('canvas');c.className='hero-sh';c.setAttribute('aria-hidden','true');
 var gl=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'low-power'});
 if(!gl)return;
 var vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
 var fs='precision mediump float;uniform vec2 R;uniform float T;uniform vec2 M;uniform vec3 C;uniform float A;'+
 'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}'+
 'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}'+
 'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+7.1;a*=.5;}return v;}'+
 'void main(){vec2 uv=gl_FragCoord.xy/R;vec2 p=(gl_FragCoord.xy-.5*R)/R.y;'+
 'float t=T*.03;vec2 m=(M-.5)*vec2(R.x/R.y,1.);'+
 'float f=fbm(p*2.2+vec2(t,-t*.7))+.35*exp(-6.*dot(p-m,p-m));'+
 'float k=f*14.;float l=abs(fract(k-.5)-.5)/fwidth(k);float line=1.-smoothstep(0.,1.3,l);'+
 'float mask=smoothstep(.0,.35,uv.x)*smoothstep(1.,.65,uv.x)*smoothstep(0.,.3,uv.y)*smoothstep(1.,.7,uv.y);'+
 'float a=line*mask*A;gl_FragColor=vec4(C*a,a);}';
 function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.warn('GLSL',gl.getShaderInfoLog(o));return null}return o}
 if(!gl.getExtension('OES_standard_derivatives')){console.warn('noderiv');return}
 var v=sh(gl.VERTEX_SHADER,vs),f=sh(gl.FRAGMENT_SHADER,'#extension GL_OES_standard_derivatives:enable\n'+fs.replace('precision mediump float;','precision mediump float;').replace('fwidth','fwidth'));
 if(!v||!f){console.warn('shader compile');return}
 var pr=gl.createProgram();gl.attachShader(pr,v);gl.attachShader(pr,f);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;
 gl.useProgram(pr);var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 var lp=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
 var uR=gl.getUniformLocation(pr,'R'),uT=gl.getUniformLocation(pr,'T'),uM=gl.getUniformLocation(pr,'M'),uC=gl.getUniformLocation(pr,'C'),uA=gl.getUniformLocation(pr,'A');
 hero.insertBefore(c,hero.firstChild);
 var mx=.5,my=.5,tx=.5,ty=.5,on=true,raf=0,t0=performance.now();
 function col(){var L=d.dataset.theme==='light';gl.uniform3f(uC,L?.122:.475,L?.361:.702,L?.4:.729);gl.uniform1f(uA,L?.2:.16)}
 function size(){var k=Math.min(devicePixelRatio||1,1.5),w=hero.clientWidth,h=hero.clientHeight;c.width=w*k;c.height=h*k;gl.viewport(0,0,c.width,c.height);gl.uniform2f(uR,c.width,c.height)}
 function draw(now){gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);mx+=(tx-mx)*.04;my+=(ty-my)*.04;
  gl.uniform1f(uT,(now-t0)/1000);gl.uniform2f(uM,mx,my);gl.drawArrays(gl.TRIANGLES,0,3)}
 function loop(now){if(!on||document.hidden||window.LITE){raf=0;return}draw(now);raf=requestAnimationFrame(loop)}
 function start(){if(RM||window.LITE){draw(2000);return}if(!raf)raf=requestAnimationFrame(loop)}
 size();col();start();
 addEventListener('resize',function(){size();if(RM)draw(2000)});
 window.addEventListener('nq-theme',function(){col();if(RM)draw(2000)});
 new MutationObserver(function(){col();if(RM)draw(2000)}).observe(d,{attributes:true,attributeFilter:['data-theme']});
 hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=1-(e.clientY-r.top)/r.height});
 new IntersectionObserver(function(es){on=es[0].isIntersecting;if(on)start()}).observe(hero);
 document.addEventListener('visibilitychange',function(){if(!document.hidden)start()});
})();

/* 3. interactive SVG: the logo star reacts to pointer, hover and press (idle / hover / press states) */
(function(){
 var a=document.querySelector('.logo'),s=a&&a.querySelector('svg');if(!s||RM||!window.gsap)return;
 var st='idle',rot=0;
 function set(n){st=n;gsap.to(s,{scale:n==='press'?.82:n==='hover'?1.18:1,duration:.5,ease:n==='press'?'power2.out':'elastic.out(1,.45)',overwrite:'auto'})}
 a.addEventListener('pointerenter',function(){set('hover');gsap.to(s,{rotation:'+=45',duration:.9,ease:'power3.out'})});
 a.addEventListener('pointerleave',function(){set('idle')});
 a.addEventListener('pointerdown',function(){set('press')});
 a.addEventListener('pointerup',function(){set('hover')});
 a.addEventListener('focus',function(){gsap.to(s,{rotation:'+=45',duration:.9,ease:'power3.out'})});
 addEventListener('pointermove',function(e){if(st!=='idle')return;var r=s.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),dist=Math.hypot(dx,dy);
  if(dist<180){gsap.to(s,{x:dx/dist*Math.min(4,180/dist*1.6)||0,y:dy/dist*Math.min(4,180/dist*1.6)||0,duration:.4,overwrite:'auto'})}else gsap.to(s,{x:0,y:0,duration:.6,overwrite:'auto'})},{passive:true});
})();

/* 4. heavy pieces load late and only on capable devices: Three.js hero + its thumbnails, with an FPS probe */
(function(){
 if(window.LITE){return}
 function ld(src,cb){var s=document.createElement('script');s.src=src;s.onload=cb;document.body.appendChild(s)}
 function go(){ld('js/thumbs.js?v=20',function(){ld('vendor/hero3d.js?v=20',function(){window.dispatchEvent(new Event('hero3d-ready'));probe()})})}
 function probe(){var n=0,t0=0,sum=0;function f(t){if(t0){sum+=t-t0;n++}t0=t;if(n<45){requestAnimationFrame(f);return}
   if(sum/n>42){window.LITE=true;d.classList.add('lite')}}
  requestAnimationFrame(f)}
 var ric=window.requestIdleCallback||function(c){setTimeout(c,1200)};
 function when(){ric(go,{timeout:4000})}
 if(document.readyState==='complete')when();else addEventListener('load',when);
})();

/* 5. hero clip must always show: muted inline autoplay, retry, tap-to-play fallback (iOS Low Power Mode), poster stays visible until playing */
(function(){
 var vs=[].slice.call(document.querySelectorAll('.hero-screen video'));if(!vs.length)return;
 vs.forEach(function(v){
  v.muted=true;v.defaultMuted=true;v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');
  var box=v.parentElement,btn=document.createElement('button');btn.type='button';btn.className='hs-play';btn.setAttribute('aria-label','Play video');btn.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>';btn.hidden=true;box.appendChild(btn);
  function ok(){btn.hidden=true}
  function bad(){if(v.paused&&box.offsetParent!==null)btn.hidden=false}
  function tryPlay(){if(box.offsetParent===null)return;var p=v.play();if(p&&p.then)p.then(ok,function(){setTimeout(bad,300)})}
  v.addEventListener('playing',ok);v.addEventListener('pause',function(){if(!document.hidden&&box.offsetParent!==null)setTimeout(function(){if(v.paused)bad()},400)});
  btn.addEventListener('click',function(){tryPlay()});
  ['touchstart','pointerdown','keydown','scroll'].forEach(function(ev){addEventListener(ev,function once(){if(v.paused)tryPlay();if(!v.paused)removeEventListener(ev,once)},{passive:true})});
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){if(es[0].isIntersecting&&v.paused)tryPlay()}).observe(box);
  document.addEventListener('visibilitychange',function(){if(!document.hidden&&v.paused)tryPlay()});
  v.addEventListener('canplay',function(){if(v.paused)tryPlay()});
  v.addEventListener('error',function(){bad()});
  tryPlay();setTimeout(function(){if(v.paused)tryPlay();setTimeout(function(){if(v.paused)bad()},1200)},1500);
 });
})();

/* 6. cursor: the khatam star follows the pointer, spins with movement, grows on links, shrinks on press */
(function(){
 var cur=document.getElementById('cur');if(!cur||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
 var P='M50 0 L61.86 21.36 L85.36 14.64 L78.64 38.14 L100 50 L78.64 61.86 L85.36 85.36 L61.86 78.64 L50 100 L38.14 78.64 L14.64 85.36 L21.36 61.86 L0 50 L21.36 38.14 L14.64 14.64 L38.14 21.36Z';
 cur.innerHTML='<span class="cs"><svg viewBox="-4 -4 108 108" aria-hidden="true"><g class="r"><path class="f" d="'+P+'"/><path class="o" d="'+P+'"/><circle class="c" cx="50" cy="50" r="5"/></g></svg></span>';
 var g=cur.querySelector('.r'),ang=0,lx=null,vel=0;
 addEventListener('pointermove',function(e){if(lx!==null)vel+=(e.clientX-lx)*.35;lx=e.clientX},{passive:true});
 (function tick(){vel*=.9;ang+=vel*.12+.08;g.setAttribute('transform','rotate('+ang.toFixed(2)+' 50 50)');requestAnimationFrame(tick)})();
 addEventListener('pointerdown',function(){cur.classList.add('press')});
 addEventListener('pointerup',function(){cur.classList.remove('press')});
})();

/* 7. watchdog: if the hero clip is not advancing, reload it, then try the WebM, then show the poster with a play button */
(function(){
 var vs=[].slice.call(document.querySelectorAll('.hero-screen video'));
 vs.forEach(function(v){var box=v.parentElement,tries=0;
  function stuck(){return box.offsetParent!==null&&!document.hidden&&(v.paused||v.readyState<3)}
  function check(){if(box.offsetParent===null){setTimeout(check,2500);return}
   var t0=v.currentTime;setTimeout(function(){
    if(box.offsetParent===null||document.hidden){check();return}
    var adv=v.currentTime>t0+.2;
    if(adv){setTimeout(check,6000);return}
    tries++;
    if(tries===1){v.load();var p=v.play();if(p&&p.catch)p.catch(function(){})}
    else if(tries===2){var s=document.createElement('source');v.innerHTML='';s.src='vid/making.webm';s.type='video/webm';v.appendChild(s);v.load();var q=v.play();if(q&&q.catch)q.catch(function(){})}
    else{var b=box.querySelector('.hs-play');if(b)b.hidden=false}
    if(tries<4)check();else setTimeout(check,8000)},2500)}
  setTimeout(check,4000)});
})();
})();
