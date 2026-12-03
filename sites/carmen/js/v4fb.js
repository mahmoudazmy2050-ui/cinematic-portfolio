/* مشترك: منيو ككتاب بيتقلّب جنب (page flip) */
window.flipBook=function(root,o){
  o=o||{};var M=(window.MENU||[]).filter(function(c){return c.items&&c.items.length});
  var mob=matchMedia('(max-width:820px)').matches,per=o.per||(mob?6:8),imgs=o.imgs||['a','b','c','d','e','f','g','h'];
  var pages=[];M.forEach(function(c,ci){var nm=c.name.replace(/\s*\(.*\)/,'');var n=Math.ceil(c.items.length/per);for(var k=0;k<n;k++)pages.push({ci:ci,nm:nm,k:k,n:n,it:c.items.slice(k*per,(k+1)*per)})});
  var N=pages.length,cur=0,busy=false;
  var ar=function(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})};
  var book=$('.fb-book',root),sel=$('.fb-sel',root),cnt=$('.fb-cnt',root),cover=o.cover||'';
  function rows(p){return p.it.map(function(x){return '<div class="fb-row"><div><b>'+x.n+'</b>'+(x.d&&!mob?'<small>'+x.d+'</small>':'')+'</div><i></i><span>'+price(x.p)+'</span></div>'}).join('')}
  function front(p,i){return '<div class="fb-pg fb-front"><header><small>'+(o.kick||'المنيو')+' · '+ar(p.ci+1)+'</small><h3>'+p.nm+(p.n>1?' <em>'+ar(p.k+1)+'/'+ar(p.n)+'</em>':'')+'</h3></header><div class="fb-rows">'+rows(p)+'</div><footer>'+ar(i+2)+'</footer></div>'}
  function back(p,i){var im=imgs[p.ci%imgs.length];var nx=pages[i+1]||p;return '<div class="fb-pg fb-back"><div class="fb-art"><img src="images/'+im+(document.documentElement.classList.contains('avif')?'.avif':'.jpg')+'" alt="" loading="lazy"></div><div class="fb-bn"><b>'+ar(p.ci+1)+'</b><span>'+p.nm+'</span></div><footer>'+ar(i+3)+'</footer></div>'}
  var h='<div class="fb-sheet" data-i="0"><div class="fb-pg fb-cover">'+cover+'</div><div class="fb-pg fb-back fb-inner"><div class="fb-toc"><h3>'+(o.tocH||'الفهرس')+'</h3>'+M.map(function(c,i){return '<a href="#" data-go="'+i+'">'+c.name.replace(/\s*\(.*\)/,'')+'</a>'}).join('')+'</div></div></div>';
  pages.forEach(function(p,i){h+='<div class="fb-sheet" data-i="'+(i+1)+'">'+front(p,i)+back(p,i)+'</div>'});
  h+='<div class="fb-sheet" data-i="'+(N+1)+'"><div class="fb-pg fb-front fb-end"><div class="fb-endc">'+(o.end||'<h3>بالهنا والشفا</h3>')+'<a class="btn fb-ord" data-wa="أهلاً، عايز أطلب من المنيو">اطلب واتساب</a></div></div><div class="fb-pg fb-back fb-bk"></div></div>';
  book.innerHTML=h;var sh=$$('.fb-sheet',book),T=sh.length;
  sel.innerHTML='<option value="-1">الغلاف</option>'+M.map(function(c,i){return '<option value="'+i+'">'+c.name.replace(/\s*\(.*\)/,'')+'</option>'}).join('');
  $$('[data-wa]',book).forEach(function(a){a.href=waLink(a.dataset.wa);a.target='_blank'});
  function render(anim){
    sh.forEach(function(s,i){var f=i<cur;var z=f?i:(T-i);s.style.zIndex=z+10;
      var to=f?180:0;if(anim)gsap.to(s,{rotationY:to,duration:.9,ease:'power2.inOut',overwrite:true,onUpdate:function(){var r=gsap.getProperty(s,'rotationY');s.style.zIndex=(r>90?i:(T-i))+10}});else gsap.set(s,{rotationY:to});
      s.setAttribute('aria-hidden',(i===cur||i===cur-1)?'false':'true');if(i===cur||i===cur-1)s.removeAttribute('inert');else s.setAttribute('inert','');s.style.pointerEvents=(i===cur||i===cur-1)?'auto':'none';
    });
    var cs=cur===0?1:0;root.classList.toggle('is-closed',cur===0);root.classList.toggle('is-last',cur>=T);
    var pi=cur>0&&cur<=N?pages[cur-1].ci:-1;sel.value=String(pi);cnt.textContent=cur===0?'الغلاف':(cur>N?'النهاية':ar(cur)+' / '+ar(N));
    if(!mob)gsap.to($('.fb-wrap',root),{xPercent:cur===0?25:(cur>=T?-25:0),duration:.9,ease:'power2.inOut',overwrite:true});
    sh.forEach(function(s,i){if(mob){gsap.to(s,{autoAlpha:(i<cur-1)?0:1,duration:.3,overwrite:'auto'})}});
  }
  function go(n,a){n=Math.max(0,Math.min(T,n));if(n===cur)return;cur=n;render(a!==false)}
  window.fbGo=go;
  $('.fb-next',root).addEventListener('click',function(){go(cur+1)});$('.fb-prev',root).addEventListener('click',function(){go(cur-1)});
  sel.addEventListener('change',function(){var v=+sel.value;if(v<0){go(0);return}for(var i=0;i<N;i++)if(pages[i].ci===v){go(i+1);break}});
  book.addEventListener('click',function(e){var t=e.target.closest('[data-go]');if(t){e.preventDefault();var v=+t.dataset.go;for(var i=0;i<N;i++)if(pages[i].ci===v){go(i+1);break};return}
    if(e.target.closest('a,button'))return;var r=book.getBoundingClientRect();var x=e.clientX-r.left;
    if(mob){go(x>r.width/2?cur-1:cur+1)}else{var s=e.target.closest('.fb-sheet');if(s){go(+s.dataset.i<cur?cur-1:cur+1)}}});
  var sx=null;book.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
  book.addEventListener('touchend',function(e){if(sx==null)return;var d=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(d)>40)go(d>0?cur+1:cur-1)});
  root.setAttribute('tabindex','0');root.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')go(cur+1);if(e.key==='ArrowRight')go(cur-1)});
  render(false);
  ScrollTrigger.create({trigger:root,start:'top 60%',once:true,onEnter:function(){if(cur===0)setTimeout(function(){go(1)},600)}});
  gsap.from($('.fb-wrap',root),{y:60,opacity:0,rotateX:12,duration:1,ease:'power3.out',scrollTrigger:{trigger:root,start:'top 80%'}});
};
