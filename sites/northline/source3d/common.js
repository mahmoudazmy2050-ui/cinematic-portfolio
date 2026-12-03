import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
export { THREE };

/* مشهد Three.js جاهز: renderer + كاميرا + إضاءة بيئة + لوب بيشتغل بس لما الـ canvas ظاهر */
export function stage(canvas, { fov = 35, z = 8, alpha = true, exposure = 1.0 } = {}) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = exposure;
  r.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(r);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  const cam = new THREE.PerspectiveCamera(fov, 1, 0.1, 100);
  cam.position.z = z;
  const S = { r, scene, cam, tick: [], visible: true, mouse: { x: 0, y: 0, sx: 0, sy: 0 }, w: 1, h: 1 };
  const rs = () => {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); S.w = w; S.h = h;
  };
  new ResizeObserver(rs).observe(canvas); rs();
  new IntersectionObserver((e) => { S.visible = e[0].isIntersecting; }, { rootMargin: '100px' }).observe(canvas);
  window.addEventListener('mousemove', (e) => {
    S.mouse.x = (e.clientX / innerWidth) * 2 - 1; S.mouse.y = (e.clientY / innerHeight) * 2 - 1;
  });
  const clock = new THREE.Clock();
  (function loop() {
    requestAnimationFrame(loop);
    if (!S.visible) return;
    const t = clock.getElapsedTime(), m = S.mouse;
    m.sx += (m.x - m.sx) * 0.06; m.sy += (m.y - m.sy) * 0.06;
    for (const f of S.tick) f(t);
    r.render(scene, cam);
  })();
  return S;
}

export function tex(name, srgb = true) {
  const t = new THREE.TextureLoader().load(window.IMGDATA[name]);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/* صورة PNG شفافة كـ plane في الفراغ (ارتفاعها h، والعرض بيتحسب من النسبة) */
export function imgPlane(name, h, opts = {}) {
  const mat = new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, toneMapped: false, ...opts });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
  mat.map = tex(name);
  mesh.scale.set(h, h, 1);
  mat.map.onUpdate = null;
  const img = new Image();
  img.onload = () => { mesh.scale.x = h * img.width / img.height; };
  img.src = window.IMGDATA[name];
  mesh.userData.h = h;
  return mesh;
}

/* ظل ناعم (blob) تحت الأجسام */
export function blobShadow(w, h, opacity = 0.35, color = '0,0,0') {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'); const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, `rgba(${color},${opacity})`); gr.addColorStop(1, `rgba(${color},0)`);
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; return m;
}

/* قيمة تقدّم الاسكرول (0..1) لعنصر، ممهّدة */
export function progress(trigger, { start = 'top top', end = 'bottom bottom', smooth = 0.08 } = {}) {
  const P = { raw: 0, v: 0 };
  window.ScrollTrigger.create({ trigger, start, end, onUpdate: (s) => { P.raw = s.progress; }, onRefresh: (s) => { P.raw = s.progress; } });
  P.step = () => { P.v += (P.raw - P.v) * smooth; return P.v; };
  return P;
}

/* ريبون / أنبوب ثلاثي الأبعاد: بنحدّد دالة المسار pos(u) ونحدّث الـ geometry كل فريم
   flat=true → شريط ساتان مسطّح بيلف (twist). غير كده → أنبوب (caramel) */
export function makeRibbon({ seg = 220, radial = 14, flat = false, material }) {
  const cols = flat ? 2 : radial, rows = seg + 1;
  const pos = new Float32Array(rows * cols * 3), uv = new Float32Array(rows * cols * 2);
  const idx = [];
  for (let i = 0; i < seg; i++) for (let j = 0; j < (flat ? 1 : cols); j++) {
    const j2 = flat ? j + 1 : (j + 1) % cols;
    const a = i * cols + j, b = i * cols + j2, c = (i + 1) * cols + j, d = (i + 1) * cols + j2;
    idx.push(a, c, b, b, c, d);
  }
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { uv[(i * cols + j) * 2] = i / seg; uv[(i * cols + j) * 2 + 1] = j / cols; }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setIndex(idx);
  const mesh = new THREE.Mesh(geo, material);
  mesh.frustumCulled = false;
  const P = new THREE.Vector3(), P2 = new THREE.Vector3(), P1 = new THREE.Vector3(), T = new THREE.Vector3(),
    N = new THREE.Vector3(), B = new THREE.Vector3(), ref = new THREE.Vector3(), tmp = new THREE.Vector3();
  /* fn(u, outVec3) تكتب الموضع، radius(u) نصف قطر/عرض، twist(u) زاوية للشريط، reveal من 0 لـ 1 */
  mesh.updatePath = (fn, radius, twist = () => 0, reveal = 1) => {
    for (let i = 0; i < rows; i++) {
      const u = i / seg;
      fn(u, P); fn(Math.min(1, u + 0.004), P2); fn(Math.max(0, u - 0.004), P1);
      T.subVectors(P2, P1).normalize();
      ref.set(0, 1, 0); if (Math.abs(T.y) > 0.92) ref.set(1, 0, 0);
      N.crossVectors(ref, T).normalize(); B.crossVectors(T, N);
      let r = radius(u); if (u > reveal) r = 0;
      if (flat) {
        const tw = twist(u), c = Math.cos(tw), s = Math.sin(tw);
        for (let j = 0; j < 2; j++) {
          const sg = j ? 1 : -1;
          tmp.copy(B).multiplyScalar(c * sg * r).addScaledVector(N, s * sg * r).add(P);
          const k = (i * 2 + j) * 3; pos[k] = tmp.x; pos[k + 1] = tmp.y; pos[k + 2] = tmp.z;
        }
      } else {
        for (let j = 0; j < cols; j++) {
          const a = (j / cols) * Math.PI * 2;
          tmp.copy(N).multiplyScalar(Math.cos(a) * r).addScaledVector(B, Math.sin(a) * r).add(P);
          const k = (i * cols + j) * 3; pos[k] = tmp.x; pos[k + 1] = tmp.y; pos[k + 2] = tmp.z;
        }
      }
    }
    geo.attributes.position.needsUpdate = true; geo.computeVertexNormals();
  };
  return mesh;
}

/* كور دخان/بوكيه: جسيمات ناعمة additive */
export function softSprite(color = '255,255,255') {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, `rgba(${color},1)`); gr.addColorStop(0.4, `rgba(${color},.35)`); gr.addColorStop(1, `rgba(${color},0)`);
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export const ease = { io: (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2), clamp: (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)) };
export const seg = (p, a, b) => ease.clamp((p - a) / (b - a));
