/* مشترك: Lenis+ticker، واتساب، قوائم المنيو */
(function(){
  var S=window.SITE||{};
  gsap.registerPlugin(ScrollTrigger);
  window.$=function(s,r){return(r||document).querySelector(s)};window.$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
  var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(window.Lenis&&!reduce&&!window.LITE){window.lenis=new Lenis({lerp:.09});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0)}
  window.waLink=function(m){return 'https://wa.me/'+S.wa+'?text='+encodeURIComponent(m||('أهلاً '+S.name))};
  $$('[data-wa]').forEach(function(a){a.href=waLink(a.dataset.wa);a.target='_blank';a.rel='noopener'});
  $$('[data-tel]').forEach(function(a){a.href='tel:+'+S.wa});
  window.price=function(p){if(p==null||p==='')return '';p=String(p).split(' · ')[0];return /^[\d.,]+$/.test(p)?p+' ج.م':p};
  window.menuUI=function(root,o){
    o=o||{};var M=(window.MENU||[]).filter(function(c){return c.items&&c.items.length});
    var tabs=$('.m-tabs',root),list=$('.m-list',root),q=$('.m-q',root),cur=0;
    function row(it,cat){return '<div class="m-row"><div><b>'+it.n+'</b>'+(it.d?'<small>'+it.d+'</small>':'')+(cat?'<em>'+cat+'</em>':'')+'</div><span>'+price(it.p)+'</span></div>'}
    function show(i){cur=i;[].forEach.call(tabs.children,function(b,k){b.classList.toggle('on',k===i)});list.innerHTML=M[i].items.map(function(x){return row(x)}).join('');gsap.fromTo(list.children,{y:20,opacity:0},{y:0,opacity:1,duration:.45,stagger:.015,overwrite:true})}
    tabs.innerHTML=M.map(function(c,i){return '<button type="button">'+c.name.replace(/\s*\(.*\)/,'')+'</button>'}).join('');
    tabs.addEventListener('click',function(e){var b=e.target.closest('button');if(b){if(q)q.value='';show([].indexOf.call(tabs.children,b))}});
    if(q)q.addEventListener('input',function(){var v=q.value.trim().toLowerCase();if(!v){show(cur);return}var r=[];M.forEach(function(c){c.items.forEach(function(it){if((it.n+' '+(it.d||'')).toLowerCase().indexOf(v)>-1)r.push(row(it,c.name.replace(/\s*\(.*\)/,'')))})});list.innerHTML=r.join('')||'<p class="m-none">مفيش نتيجة</p>'});
    show(0);
  };
  window.loaderOut=function(cb){var l=$('.ld');if(!l){cb&&cb();return}var n=$('.ld b',l),o={v:0};gsap.to(o,{v:100,duration:reduce?.2:1.4,ease:'power2.inOut',onUpdate:function(){n.textContent=Math.round(o.v)},onComplete:function(){gsap.to(l,{yPercent:-100,duration:.8,ease:'power4.inOut',onComplete:function(){l.remove();cb&&cb()}})}})};
  addEventListener('load',function(){ScrollTrigger.refresh()});
  if(document.fonts)document.fonts.ready.then(function(){ScrollTrigger.refresh()});
})();
