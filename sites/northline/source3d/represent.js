import { THREE, stage, imgPlane, tex, blobShadow, softSprite, seg, ease } from './common.js';

/* ===== (1) معرض 3D اسطواني: الكاميرا جوه الاسطوانة والهوديز حواليك بتلف مع الاسكرول ===== */
const cv = document.getElementById('cylGL');
if (cv) {
  const S = stage(cv, { fov: 42, z: 0, exposure: 1.0 });
  const { scene, cam } = S;
  const names = ['hood1.png', 'hood2.png', 'hood3.png', 'hood4.png', 'hood5.png'];
  const meta = [['Owners Club Hoodie', '$180', '#14161a', '#e4e3df'], ['Cardinal Hoodie', '$180', '#7a1620', '#efdcd3'], ['Stone Hoodie', '$170', '#8b8f95', '#e7e8ea'], ['Forest Hoodie', '$180', '#1f3a2c', '#dde8e0'], ['Midnight Hoodie', '$190', '#3a3f66', '#dfe2f3']];
  const R = 9, ring = new THREE.Group(); scene.add(ring);
  const items = Array.from({ length: 10 }, (_, i) => {
    const k = i % 2 ? ((i - 1) / 2 + 2) % 5 : i / 2;
    const g = new THREE.Group(); const m = imgPlane(names[k], 4.6); g.add(m);
    const a = (i / 10) * Math.PI * 2; g.position.set(Math.sin(a) * R, -0.3, -Math.cos(a) * R); g.rotation.y = -a + Math.PI;
    const card = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 4.6), new THREE.MeshBasicMaterial({ color: meta[k][2], transparent: true, opacity: 0.1 })); card.position.z = -0.05; g.add(card);
    g.userData = { a }; ring.add(g); return g;
  });
  /* أرضية + خطوط */
  const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 64), new THREE.MeshBasicMaterial({ color: '#dcdad5' })); floor.rotation.x = -Math.PI / 2; floor.position.y = -2.6; scene.add(floor);
  const rings = [3, 5.5, 8.5, 12].map((r) => { const m = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.03, 128), new THREE.MeshBasicMaterial({ color: '#0b0b0c', transparent: true, opacity: 0.18 })); m.rotation.x = -Math.PI / 2; m.position.y = -2.59; scene.add(m); return m; });
  scene.fog = new THREE.Fog('#ecebe8', 7, 20); scene.background = new THREE.Color('#ecebe8');
  const bg = new THREE.Color('#ecebe8'), tgt = new THREE.Color(), nameEl = document.querySelector('.cyl-name'), priceEl = document.querySelector('.cyl-price'), idxEl = document.querySelector('.cyl-idx'), dots = [...document.querySelectorAll('.cyl-dots i')];
  let last = -1; const P = { v: 0 };
  S.tick.push((t) => {
    const st = window.CYL_ST; const raw = st ? st.progress : 0; P.v += (raw - P.v) * 0.08; const p = P.v;
    ring.rotation.y = p * Math.PI * 2 * (4 / 5) + Math.sin(t * 0.3) * 0.01;
    const idx = Math.round(p * 4) % 5;
    items.forEach((g, i) => { g.children[0].position.y = Math.sin(t * 0.8 + i) * 0.08; });
    cam.rotation.y = -S.mouse.sx * 0.12; cam.rotation.x = -S.mouse.sy * 0.05; cam.position.y = 0.2;
    if (idx !== last) { last = idx; nameEl.textContent = meta[idx][0]; priceEl.textContent = meta[idx][1]; idxEl.textContent = '0' + (idx + 1) + ' / 05'; dots.forEach((d, i) => d.classList.toggle('on', i === idx)); }
    tgt.set(meta[idx][3]); bg.lerp(tgt, 0.06); scene.background.copy(bg); scene.fog.color.copy(bg); floor.material.color.copy(bg).multiplyScalar(0.94);
    document.querySelector('.cyl-big').style.transform = `translate(calc(-50% + ${(0.5 - p) * 30}vw),-50%)`;
  });
}

/* ===== (2) نفق الـ lookbook: الكاميرا بتطير جوه صور واحدة ورا التانية ===== */
const tv = document.getElementById('tunGL');
if (tv) {
  const S = stage(tv, { fov: 55, z: 4, alpha: false });
  const { scene, cam } = S;
  scene.background = new THREE.Color('#0b0b0c'); scene.fog = new THREE.Fog('#0b0b0c', 6, 26);
  const looks = ['look1.jpg', 'look2.jpg', 'look3.jpg', 'look4.jpg'], gap = 7;
  const planes = looks.map((n, i) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(3, 4), new THREE.MeshBasicMaterial({ map: tex(n), transparent: true, fog: true }));
    m.position.set(i % 2 ? 2.6 : -2.6, (i % 2 ? -0.2 : 0.3), -i * gap); m.rotation.y = i % 2 ? -0.35 : 0.35;
    const frame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(3.25, 4.25)), new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.5 })); frame.position.z = -0.02; m.add(frame);
    scene.add(m); return m;
  });
  /* جسيمات غبار */
  const n = 260, pa = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { pa.set([(Math.random() - .5) * 14, (Math.random() - .5) * 8, 4 - Math.random() * 40], i * 3); }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pa, 3));
  scene.add(new THREE.Points(pg, new THREE.PointsMaterial({ map: softSprite('255,255,255'), size: 0.12, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending })));
  const cap = [...document.querySelectorAll('.tcap')]; const P = { v: 0 };
  S.tick.push((t) => {
    const st = window.TUN_ST; const raw = st ? st.progress : 0; P.v += (raw - P.v) * 0.08; const p = P.v;
    const z = 4 - p * (gap * 3 + 5);
    cam.position.set(Math.sin(p * 9) * 0.5 + S.mouse.sx * 0.5, S.mouse.sy * -0.3, z); cam.rotation.z = Math.sin(p * 6) * 0.03; cam.rotation.y = -S.mouse.sx * 0.08;
    planes.forEach((m, i) => { const d = m.position.z - z; m.material.opacity = ease.clamp(1 - Math.abs(d + 5) / 9); m.position.y += (Math.sin(t + i) * 0.003); });
    cap.forEach((c, i) => { const k = 1 - Math.min(1, Math.abs(p - (0.1 + i * 0.27)) / 0.14); const o = ease.clamp(k * 1.5); c.style.opacity = o; c.style.transform = `translateY(${(1 - o) * 30}px)`; });
  });
}

/* ===== (3) ميل 3D لصورة المنتج بالماوس ===== */
const big = document.querySelector('.pdp-img');
if (big) {
  const img = big.querySelector('.big');
  big.style.perspective = '1000px';
  const qx = gsap.quickTo(img, 'rotationY', { duration: 0.6 }), qy = gsap.quickTo(img, 'rotationX', { duration: 0.6 });
  big.addEventListener('mousemove', (e) => { const r = big.getBoundingClientRect(); qx(((e.clientX - r.left) / r.width - 0.5) * 24); qy(-((e.clientY - r.top) / r.height - 0.5) * 18); });
  big.addEventListener('mouseleave', () => { qx(0); qy(0); });
}
