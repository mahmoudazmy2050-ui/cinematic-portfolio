(function(){
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var SPEC=window.RAILS||[];
function init(){SPEC.forEach(function(sp){var el=document.querySelector(sp.sel);if(!el)return;
 el.classList.add('rail');el.setAttribute('tabindex','0');el.setAttribute('role','region');el.setAttribute('aria-roledescription','carousel');el.setAttribute('aria-label',sp.label+' '+(document.documentElement.lang==='ar'?' (اسحب يمين وشمال أو استخدم الأسهم)':' (drag or use the arrow keys)'));
 var wrap=document.createElement('div');wrap.className='rail-w';el.parentNode.insertBefore(wrap,el);wrap.appendChild(el);
 var ctl=document.createElement('div');ctl.className='rail-c';
 ctl.innerHTML='<button type="button" class="rbt rbt-p" aria-label="'+(document.documentElement.lang==='ar'?'السابق':'Previous')+'"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button><span class="rail-d" aria-hidden="true"><i></i></span><button type="button" class="rbt rbt-n" aria-label="'+(document.documentElement.lang==='ar'?'التالي':'Next')+'"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>';
 wrap.appendChild(ctl);
 var bar=ctl.querySelector('.rail-d i'),bp=ctl.querySelector('.rbt-p'),bn=ctl.querySelector('.rbt-n');
 var rtl=getComputedStyle(el).direction==='rtl';
 function pos(){var m=el.scrollWidth-el.clientWidth;var x=Math.abs(el.scrollLeft);var f=m>0?x/m:0;var w=Math.max(.18,el.clientWidth/el.scrollWidth);bar.style.width=(w*100)+'%';bar.style.insetInlineStart=((1-w)*f*100)+'%';
  bp.disabled=x<4;bn.disabled=x>m-4;}
 function step(d){var c=el.firstElementChild;var w=(c?c.getBoundingClientRect().width:el.clientWidth*.8)+14;el.scrollBy({left:(rtl?-1:1)*d*w,behavior:rm?'auto':'smooth'})}
 bp.onclick=function(){step(-1)};bn.onclick=function(){step(1)};
 el.addEventListener('keydown',function(e){var k=e.key;if(k==='ArrowLeft'){e.preventDefault();step(rtl?1:-1)}else if(k==='ArrowRight'){e.preventDefault();step(rtl?-1:1)}else if(k==='Home'){e.preventDefault();el.scrollTo({left:0})}else if(k==='End'){e.preventDefault();el.scrollTo({left:rtl?-1e5:1e5})}});
 el.addEventListener('scroll',pos,{passive:true});addEventListener('resize',pos);setTimeout(pos,300);
 // mouse drag with inertia (touch uses native scrolling)
 var down=false,sx=0,sl=0,lx=0,lt=0,v=0,moved=false,raf=0;
 el.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button!==0)return;down=true;moved=false;sx=lx=e.clientX;sl=el.scrollLeft;lt=performance.now();v=0;cancelAnimationFrame(raf);el.classList.add('drag');});
 addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-sx;if(Math.abs(dx)>4&&!moved){moved=true;try{el.setPointerCapture(e.pointerId)}catch(_){}}
  if(!moved)return;var t=performance.now();var dt=Math.max(1,t-lt);v=(e.clientX-lx)/dt;lx=e.clientX;lt=t;el.scrollLeft=sl-dx;});
 function up(){if(!down)return;down=false;el.classList.remove('drag');if(!moved)return;
  if(rm){el.classList.add('snap-now');return}
  el.classList.add('coast');var vel=v*16;(function tick(){vel*=.94;el.scrollLeft-=vel;if(Math.abs(vel)>.4){raf=requestAnimationFrame(tick)}else{el.classList.remove('coast')}})();}
 addEventListener('pointerup',up);addEventListener('pointercancel',up);
 el.addEventListener('click',function(e){if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
 el.addEventListener('dragstart',function(e){e.preventDefault()});
});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
