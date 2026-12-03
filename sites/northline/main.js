/* =====================================================================
   NORTHLINE — شرح بالمصري
   GSAP + ScrollTrigger + Lenis. التركيز هنا على: horizontal scroll، parallax، curtain intro
   ===================================================================== */
gsap.registerPlugin(ScrollTrigger);

/* Lenis + ربطه بـ ScrollTrigger (نفس الباترن في كل موقع) */
const lenis = new Lenis({ lerp: 0.08 });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);

/* ---------- 1) ستارة الدخول (page-load curtain) ----------
   الستارة السودا بتطلع لفوق بعد ما الاسم يختفي. yPercent:-100 = تتحرك بطولها لفوق */
const intro = gsap.timeline();
intro
  .from('.curtain span', { opacity: 0, letterSpacing: '1.2em', duration: 1.1, ease: 'power3.out' })
  .to('.curtain', { yPercent: -100, duration: 1, ease: 'power4.inOut', delay: 0.2 })
  .from('.hero h1 span', { yPercent: 100, duration: 1.2, stagger: 0.12, ease: 'power4.out' }, '-=0.5')
  .from('.hero-hood', { y: 200, opacity: 0, rotate: 8, duration: 1.2, ease: 'power3.out' }, '-=1')
  .from('.kicker, .nav', { opacity: 0, duration: 0.8 }, '-=0.6');

/* هوديي الهيرو: ينزل ويكبر شوية مع الاسكرول (scrub) وكلمة OWNERS CLUB تتحرك عكسه = parallax */
gsap.to('.hero-hood', { yPercent: 30, scale: 1.15,
  scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
gsap.to('.hero h1', { yPercent: -25,
  scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

/* ---------- 2) Horizontal scroll (أهم تريك في الموقع) ----------
   الفكرة: نحسب المسافة اللي الـ track محتاج يمشيها (عرضه - عرض الشاشة)
   ونخلي الـ ScrollTrigger يثبّت (pin) القسم ويحرّك x بنفس المسافة مع scrub
   الدالة في x بتتحسب من جديد عند resize بفضل invalidateOnRefresh */
const track = document.querySelector('.track');
gsap.to(track, {
  x: () => -(track.scrollWidth - window.innerWidth),
  ease: 'none',
  scrollTrigger: {
    trigger: '.hscroll',
    start: 'top top',
    end: () => '+=' + (track.scrollWidth - window.innerWidth),   // طول الاسكرول = طول المسافة الأفقية
    pin: true, scrub: 1, invalidateOnRefresh: true
  }
});

/* كل منتج يكبر وهو في نص الشاشة: containerAnimation بتخلي الـ trigger يتابع الحركة الأفقية */
gsap.utils.toArray('.item').forEach((it) => {
  gsap.fromTo(it.querySelector('img'), { scale: 0.8, opacity: 0.4 }, { scale: 1, opacity: 1, ease: 'none',
    scrollTrigger: { trigger: it, start: 'top bottom', end: 'bottom top', scrub: true } });
});

/* ---------- 3) Parallax على صور الانستجرام ----------
   كل tile ليه data-speed. بنحرّك y بمقدار مختلف لكل واحد فيبان عمق */
gsap.utils.toArray('.tile').forEach((tile) => {
  const speed = parseFloat(tile.dataset.speed);
  gsap.fromTo(tile, { y: 120 * speed }, { y: -120 * speed, ease: 'none',
    scrollTrigger: { trigger: '.social', start: 'top bottom', end: 'bottom top', scrub: true } });
});
gsap.from('.social h2', { x: -80, opacity: 0, duration: 1, ease: 'power3.out',
  scrollTrigger: { trigger: '.social', start: 'top 70%' } });

/* ---------- 4) صفحة المنتج ----------
   matchMedia: كود مختلف للموبايل والديسكتوب (hook مهم للـ responsive) */
ScrollTrigger.matchMedia({
  '(min-width: 801px)': () => {
    /* صورة المنتج تتثبّت وإنت بتقرا التفاصيل */
    ScrollTrigger.create({ trigger: '.pdp', start: 'top top', end: '+=40%', pin: '.pdp-img', pinSpacing: false });
    gsap.from('.pdp-info > *', { y: 50, opacity: 0, stagger: 0.1, duration: 0.9,
      scrollTrigger: { trigger: '.pdp', start: 'top 60%' } });
  },
  '(max-width: 800px)': () => {
    gsap.from('.pdp-info > *', { y: 30, opacity: 0, stagger: 0.08, scrollTrigger: { trigger: '.pdp-info', start: 'top 85%' } });
  }
});
gsap.from('.big', { rotate: -10, scale: 0.8, duration: 1.2, ease: 'back.out(1.6)',
  scrollTrigger: { trigger: '.pdp', start: 'top 70%' } });

/* زرار Add to cart: تفاعل بسيط بـ gsap.to عند الضغط */
document.querySelector('.add').addEventListener('click', (e) => {
  gsap.fromTo(e.target, { scale: 0.96 }, { scale: 1, duration: 0.4, ease: 'elastic.out(1,0.4)' });
  e.target.textContent = 'Added ✓';
});
document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
  e.preventDefault(); lenis.scrollTo(a.getAttribute('href'), { duration: 1.6 });
}));


/* ---------- سكاشن جديدة (3D) ---------- */
/* fx.js بيقرا التقدّم من الـ triggers دي: pinned + scrub */
window.CYL_ST = ScrollTrigger.create({ trigger: '.cyl', start: 'top top', end: '+=450%', pin: true, scrub: true });
gsap.to('.belt-in', { xPercent: -35, ease: 'none', scrollTrigger: { trigger: '.belt', start: 'top bottom', end: 'bottom top', scrub: true } });
window.TUN_ST = ScrollTrigger.create({ trigger: '.tunnel', start: 'top top', end: '+=400%', pin: true, scrub: true });
window.addEventListener('load', () => ScrollTrigger.refresh());
