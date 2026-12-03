// GSAP بس (من غير ScrollTrigger): سلايدر شغال بالأزرار والعجلة
const S=[{n:'HERBS<br>PODS',img:'img/plant.jpg',c:'#16e0c4',l:'Herbs pods',p:'$32'},
         {n:'SOFA<br>CAKE',img:'img/chair.jpg',c:'#ff6a13',l:'Sofa cake',p:'$420'},
         {n:'BLOB<br>SOFA',img:'img/sofa.jpg',c:'#1a8cff',l:'Blob sofa',p:'$890'}];
const list=document.getElementById('list');
S.forEach((s,i)=>{const li=document.createElement('li');li.innerHTML=`<span>${s.l}</span><span>${s.p}</span>`;li.onclick=()=>go(i);list.appendChild(li)});
let cur=0,busy=false;
function go(i){ if(busy||i===cur)return; busy=true; const dir=i>cur?1:-1; cur=i; const s=S[i];
  [...list.children].forEach((li,k)=>li.classList.toggle('on',k===i));
  const tl=gsap.timeline({onComplete:()=>busy=false});                       // timeline: خطوات ورا بعض
  tl.to('#prod',{y:-300*dir,rotate:-20*dir,opacity:0,duration:.45,ease:'power2.in'})   // المنتج القديم يطلع
    .to('#name',{opacity:0,x:60,duration:.3},0)
    .to('#blob',{backgroundColor:s.c,borderRadius:'60% 40% 45% 55%/45% 55% 40% 60%',rotate:dir*25,duration:.8,ease:'power2.inOut'},0)   // الـ blob يتحوّل لونه وشكله
    .add(()=>{document.getElementById('prod').src=s.img;document.getElementById('name').innerHTML=s.n})
    .fromTo('#prod',{y:300*dir,rotate:20*dir,opacity:0},{y:0,rotate:0,opacity:1,duration:.7,ease:'back.out(1.4)'})   // الجديد يدخل
    .fromTo('#name',{opacity:0,x:-60},{opacity:1,x:0,duration:.5},'<');}
document.getElementById('next').onclick=()=>go((cur+1)%S.length);
document.getElementById('prev').onclick=()=>go((cur+S.length-1)%S.length);
addEventListener('wheel',e=>{if(scrollY<5&&Math.abs(e.deltaY)>20&&((e.deltaY>0&&cur<S.length-1)||(e.deltaY<0&&cur>0))){e.preventDefault();e.stopImmediatePropagation();go(e.deltaY>0?cur+1:cur-1)}},{passive:false});   // hook: عجلة الماوس
[...list.children][0].classList.add('on');
gsap.from('#prod',{y:-200,opacity:0,duration:1,ease:'bounce.out'}); gsap.from('.side,.search',{opacity:0,y:30,stagger:.2,duration:.8});
