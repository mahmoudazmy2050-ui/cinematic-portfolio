/* =====================================================================
   SWIRL — شرح بالمصري
   الفكرة: مشهد واحد pinned، وtimeline واحدة بتتحرّك بالاسكرول (scrub) وفيها 3 مراحل.
   المكتبات: GSAP + ScrollTrigger + Lenis + Three.js (الريبون والكوباية والتلج مشهد 3D حقيقي في vendor/fx.js)
   ===================================================================== */
gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({ lerp: 0.09 });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);

/* ---------- دخول الصفحة (مش مربوط بالاسكرول) ---------- */
const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
intro
  .from('.t1 span', { yPercent: 120, opacity: 0, duration: 1, stagger: 0.12 })
  .from('.lead, .btn, .tag', { y: 20, opacity: 0, stagger: 0.08, duration: 0.7 }, '-=0.6')
  .from('.nav', { y: -60, opacity: 0 }, '-=1.5');

/* الكوباية والريبون دلوقتي جوه مشهد Three.js في fx.js (3D حقيقي) */

/* ---------- الـ timeline الرئيسية المربوطة بالاسكرول ----------
   pin: يثبّت المشهد. end:'+=400%' = 4 شاشات اسكرول. scrub:1 = لحاق ناعم (ثانية).
   الأرقام 0 / 1 / 2 / 3 في آخر كل خطوة = موضع الخطوة على الـ timeline (مش ثواني، نسبي)
   onUpdate hook: بنستخدمه نلوّن الخلفية حسب التقدّم */
const bgColors = ['#f6efe3', '#e6b783', '#f3e7d3'];
const main = gsap.timeline({
  defaults: { ease: 'none' },
  scrollTrigger: { trigger: '.scene', start: 'top top', end: '+=400%', pin: true, scrub: 1 }
});

window.SCENE_ST = main.scrollTrigger;     // بنشاركه مع fx.js عشان الـ 3D يتبع نفس التقدّم
main
  /* المرحلة 1 → 2: نص الأول يختفي، الريبون يتحوّل للانفينيتي، الخلفية تتحول كراميل */
  .to('.stage1', { opacity: 0, y: -80, duration: 1 }, 0)
  .to('.bg', { backgroundColor: bgColors[1], duration: 1 }, 0)
  .to('.stage2', { opacity: 1, duration: 0.6 }, 0.6)
  .from('.chip', { scale: 0, stagger: 0.15, duration: 0.4, ease: 'back.out(2)' }, 1)
  /* بقاء قصير على المرحلة 2 */
  .to({}, { duration: 0.8 })
  /* المرحلة 2 → 3: الكوباية ترجع تكبر، الريبون يلف حواليها (rotate) والخلفية تفتح */
  .to('.stage2', { opacity: 0, duration: 0.6 }, 2.6)
  .to('.bg', { backgroundColor: bgColors[2], duration: 1 }, 2.6)
  .to('.stage3', { opacity: 1, duration: 0.8 }, 3);

/* قطرات القهوة: عناصر بنعملها بالجافاسكريبت وتتحرك parallax بسرعات مختلفة */
const dropsBox = document.querySelector('.drops');
for (let i = 0; i < 14; i++) {
  const d = document.createElement('i');
  d.style.left = gsap.utils.random(5, 95) + '%';
  d.style.top = gsap.utils.random(10, 90) + '%';
  d.style.transform = `scale(${gsap.utils.random(0.5, 1.8)})`;
  dropsBox.appendChild(d);
}
gsap.to('.drops i', {
  y: () => gsap.utils.random(-300, -80), ease: 'none',
  scrollTrigger: { trigger: '.scene', start: 'top top', end: '+=400%', scrub: 1.5 }
});

/* نهاية الصفحة */
gsap.from('.end h2, .end p', { y: 60, opacity: 0, stagger: 0.15, duration: 1,
  scrollTrigger: { trigger: '.end', start: 'top 70%' } });

document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
  e.preventDefault();
  /* لأن المشهد pinned، نحسب موضع الاسكرول من نسبة التقدم */
  const pos = { '#s1': 0, '#s2': 0.35, '#s3': 0.8 }[a.getAttribute('href')];
  if (pos !== undefined) lenis.scrollTo(pos * window.innerHeight * 4, { duration: 1.6 });
}));


/* ---------- سكاشن جديدة ---------- */
/* كروت المنيو تطلع بالدور */
gsap.from('.flv', { y: 120, opacity: 0, rotateX: -20, stagger: 0.15, duration: 1.1, ease: 'power3.out',
  scrollTrigger: { trigger: '.flavors', start: 'top 60%' } });
gsap.from('.flavors .big, .flavors .eyebrow', { y: 60, opacity: 0, duration: 1, stagger: 0.1, scrollTrigger: { trigger: '.flavors', start: 'top 75%' } });
/* الشريط المتحرك مربوط بالاسكرول (scrub) */
gsap.to('.belt-in', { xPercent: -35, ease: 'none', scrollTrigger: { trigger: '.belt', start: 'top bottom', end: 'bottom top', scrub: true } });
/* قسم الـ craft: pinned وخطواته بتنوّر واحدة واحدة */
const craft = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.craft', start: 'top top', end: '+=250%', pin: true, scrub: 1 } });
craft.to('.step:nth-child(1)', { opacity: 1, duration: 0.5 }, 0).to('.step:nth-child(2)', { opacity: 1, duration: 0.5 }, 1)
  .to('.step:nth-child(3)', { opacity: 1, duration: 0.5 }, 2).to('.bar span', { scaleX: 1, duration: 3 }, 0);
gsap.from('.quote', { y: 70, opacity: 0, stagger: 0.15, duration: 1, scrollTrigger: { trigger: '.love', start: 'top 70%' } });
window.addEventListener('load', () => ScrollTrigger.refresh());
