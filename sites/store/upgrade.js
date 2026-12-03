// ===== 06-storehouse-slider upgrade: preloader + film + sections + Three.js =====
FX.pre("STOREHOUSE");FX.film();
gsap.registerPlugin(ScrollTrigger);const lenis=new Lenis();lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
const show=document.getElementById('show');FX.chapters(show,show.querySelector('.fx-prog i'));
if(document.querySelector('.fx-marq'))FX.marq(document.querySelector('.fx-marq'),70);
FX.counters();if(document.getElementById('hs'))FX.hscroll(document.getElementById('hs'));
FX.split('.fx-quote q');FX.mag('.mag');FX.tilt('.hs-card .fr',7);
gsap.from('.fx-foot h2',{yPercent:60,opacity:0,duration:1.2,ease:'power4.out',scrollTrigger:{trigger:'.fx-foot',start:'top 85%'}});
FX.three({envTop:'#ffffff',envBot:'#9aa7b0',exposure:1.05,
 boxes:[['#ffffff',[5,6,5],8,3],['#ffd0a0',[-7,1,3],6,2],['#a0d0ff',[3,-5,5],5,2]],
 build(c){const T=c.T,sc=c.scene;const cols=['#16e0c4','#ff6a13','#1a8cff','#ffd23a'].map(x=>new T.Color(x));
  const geo=new T.SphereGeometry(1.9,96,64);const base=geo.attributes.position.array.slice();
  const mat=new T.MeshPhysicalMaterial({color:'#16e0c4',roughness:.18,clearcoat:1,clearcoatRoughness:.1,metalness:0});
  const blob=new T.Mesh(geo,mat);const G=new T.Group();G.add(blob);sc.add(G);G.scale.setScalar(0);
  const sm=[];for(let i=0;i<7;i++){const m=new T.Mesh(new T.SphereGeometry(.18+Math.random()*.25,32,24),new T.MeshPhysicalMaterial({color:cols[i%4],roughness:.2,clearcoat:1}));m.userData={a:Math.random()*6.28,r:2.8+Math.random()*1.5,h:(Math.random()-.5)*3.5,s:.3+Math.random()*.4};G.add(m);sm.push(m)}
  const tor=new T.Mesh(new T.TorusGeometry(.55,.2,32,64),new T.MeshPhysicalMaterial({color:'#ffffff',roughness:.25,clearcoat:1}));tor.position.set(2.6,1.6,.5);G.add(tor);
  const show=document.getElementById('show');let s=0;const col=new T.Color();
  return (st,c)=>{const S=FX.show(show,c,4,.2),v=c.view(0),k=v.h/7.28;
   s+=(S.vis*k*.68-s)*Math.min(1,st.dt*6);G.scale.setScalar(Math.max(s,.0001));G.visible=s>.01;
   if(G.visible){const P=geo.attributes.position,t=st.t*.9,amp=.28+Math.abs(st.vel)*.01;for(let i=0;i<P.count;i++){const x=base[i*3],y=base[i*3+1],z=base[i*3+2];const n=Math.sin(x*1.7+t)*Math.cos(y*1.9+t*.8)+Math.sin(z*2.1+t*1.2)*.6;const f=1+n*amp*.55;P.setXYZ(i,x*f,y*f,z*f)}P.needsUpdate=true;geo.computeVertexNormals()}
   const f=S.q*3.0,i0=Math.min(2,Math.floor(f)),fr=FX.sm(0,1,f-i0);col.copy(cols[i0]).lerp(cols[i0+1],fr);mat.color.copy(col);
   G.position.set(S.x,0,0);G.rotation.set(st.my*.2,S.q*Math.PI*2+st.mx*.3,0);
   sm.forEach(m=>{const u=m.userData,a=u.a+st.t*u.s;m.position.set(Math.cos(a)*u.r,u.h+Math.sin(st.t*.7+u.a)*.3,Math.sin(a)*u.r*.6)});tor.rotation.x=st.t*.6;tor.rotation.y=st.t*.4}}});
