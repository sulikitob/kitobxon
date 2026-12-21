/* Ajdar: kartochkalarni o'rab uchadigan qanotsiz ajdar. three.js r128 kerak. */
(function () {
  if (window.__ajdar) return;
  if (!window.THREE) { console.error('Ajdar: three.js yuklanmadi'); return; }
  window.__ajdar = 1;

  var T3 = THREE, V = function (x, y, z) { return new T3.Vector3(x, y, z); };
  var U = 17, N = 60, GAP = 0.52 * U;   // U: kattaligi, N: uzunligi

  // ---------- ikki qatlam: orqa (kartochka ortida) va old ----------
  function layer(z, planeDir) {
    var c = document.createElement('canvas');
    c.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:' + z;
    document.body.appendChild(c);
    var r = new T3.WebGLRenderer({ canvas: c, alpha: true, antialias: true });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    r.clippingPlanes = [new T3.Plane(V(0, 0, planeDir), 0)];
    return { c: c, r: r };
  }
  var layers = [layer(-1, -1), layer(5, 1)];
  var scene = new T3.Scene(), cam = new T3.OrthographicCamera(0, 1, 0, -1, 1, 3000);
  cam.position.z = 1500;
  var W, H;
  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    cam.right = W; cam.bottom = -H; cam.updateProjectionMatrix();
    layers.forEach(function (l) { l.r.setSize(W, H, false); });
  }
  window.addEventListener('resize', resize); resize();

  scene.add(new T3.HemisphereLight(0xdde8ff, 0x3a1030, 1.6));
  [[0xffffff, 2.0, 3, 5, 6], [0xff3344, 2.4, -6, 2, 2], [0xa050ff, 1.8, 6, -3, 3]].forEach(function (a) {
    var l = new T3.DirectionalLight(a[0], a[1]); l.position.set(a[2], a[3], a[4]); scene.add(l);
  });

  // ---------- materiallar ----------
  function mat(c, e, ei) {
    return new T3.MeshStandardMaterial({
      color: c, emissive: e || 0, emissiveIntensity: ei || 0.15,
      metalness: 0.4, roughness: 0.4, side: T3.DoubleSide
    });
  }
  var black = mat(0x3c3c50, 0x101018),
      dark  = mat(0x2e2038, 0x100818),
      red   = mat(0x8a1a28, 0x300408),
      horn  = mat(0xc42838, 0x400408),
      eyeM  = mat(0xffc02e, 0xff9d00, 0.9),
      gold  = mat(0xffc02e, 0x805000, 0.5),
      whisk = mat(0x4a2a38, 0x200408);

  function add(p, g, m, pos, s) {
    var o = new T3.Mesh(g, m);
    if (pos) o.position.copy(pos);
    if (s) o.scale.set(s[0], s[1], s[2]);
    p.add(o); return o;
  }
  function cone(p, at, dir, r, h, m) {
    dir.normalize();
    add(p, new T3.ConeGeometry(r, h, 5), m, at.clone().addScaledVector(dir, h / 2))
      .quaternion.setFromUnitVectors(V(0, 1, 0), dir);
  }
  function tube(p, pts, r, m) {
    add(p, new T3.TubeGeometry(new T3.CatmullRomCurve3(pts), 16, r, 6), m);
  }
  function geo(v) {
    var g = new T3.BufferGeometry();
    g.setAttribute('position', new T3.Float32BufferAttribute(v, 3));
    g.computeVertexNormals(); return g;
  }

  // ---------- qobiq (tangalar) ----------
  var sv = [], bv = [];
  for (var row = 0; row < 3; row++) for (var j = 0; j < 14; j++) {
    var a = (j + (row % 2) * 0.5) / 14 * Math.PI * 2, z = 0.36 - row * 0.24;
    var pt = (function (aa, zz) {
      return function (da, r, dz) { return [Math.cos(aa + da) * r, Math.sin(aa + da) * r, zz + dz]; };
    })(a, z);
    var F = pt(0, 0.96, 0.12), L = pt(0.25, 1.02, -0.06), R = pt(-0.25, 1.02, -0.06),
        E = pt(0, 1.2, -0.32), M = pt(0, 1.14, -0.07);
    var target = Math.sin(a) < -0.7 ? bv : sv;
    target.push.apply(target, [].concat(F, L, M, F, M, R, L, E, M, M, E, R));
  }
  var scaleG = geo(sv), bellyG = geo(bv),
      coreG = new T3.CylinderGeometry(1, 1, 0.85, 14, 1, true).rotateX(Math.PI / 2);

  // ---------- tana segmentlari ----------
  var segs = [];
  for (var i = 0; i < N; i++) {
    var g = new T3.Group();
    var r = (0.8 * Math.pow(1 - i / N, 0.6) + 0.07) * (i < 8 ? 0.75 + i * 0.031 : 1);
    g.scale.setScalar(U); scene.add(g); segs.push(g);
    add(g, coreG, black, null, [r, r, 1]);
    add(g, scaleG, i % 2 ? black : dark, null, [r, r, 1]);
    add(g, bellyG, red, null, [r, r, 1]);
    if (i && i % 2 === 0) cone(g, V(0, r, 0), V(0, 1, -0.8), r * 0.22, r, i % 4 ? horn : gold);
    if (i === 10 || i === 34) [-1, 1].forEach(function (s) {   // panjalar
      var w = V(s * (r + 0.9), -r - 0.8, 0.3);
      tube(g, [V(s * r * 0.8, -r * 0.4, 0), V(s * (r + 0.8), -r, -0.4), w], 0.14, black);
      [-0.3, 0, 0.3].forEach(function (d) { cone(g, w, V(d, -0.5, 1), 0.08, 0.55, horn); });
    });
    if (i === N - 1) cone(g, V(0, 0, 0), V(0, 0, -1), 0.15, 1.6, gold);
  }

  // ---------- bosh ----------
  var head = new T3.Group(); head.position.z = 0.6; head.scale.setScalar(1.15); segs[0].add(head);
  var S = new T3.SphereGeometry(1, 18, 12), eyes = [], whiskers = [];
  add(head, S, black, V(0, 0.05, 0), [0.72, 0.62, 0.8]);
  add(head, S, dark, V(0, 0, 0.85), [0.46, 0.31, 0.8]);
  var jaw = new T3.Group(); jaw.position.set(0, -0.3, 0.2); head.add(jaw);
  add(jaw, S, red, V(0, -0.15, 0.6), [0.34, 0.13, 0.7]);
  [-1, 1].forEach(function (s) {
    var h = function (x, y, z) { return V(s * x, y, z); };
    eyes.push(add(head, S, eyeM, h(0.45, 0.3, 0.5), [0.15, 0.15, 0.15]));
    tube(head, [h(0.15, 0.45, 0.75), h(0.45, 0.6, 0.45), h(0.75, 0.55, 0.1)], 0.11, black);
    tube(head, [h(0.35, 0.45, -0.2), h(0.8, 1.1, -0.8), h(1, 1.3, -1.6)], 0.12, horn);
    cone(head, h(1, 1.3, -1.6), h(-0.1, 0.7, -1), 0.12, 0.9, horn);
    for (var k = 0; k < 4; k++) {
      cone(head, h(0.34 - k * 0.04, -0.2, 0.7 + k * 0.22), V(0, -1, 0), 0.05, 0.26, gold);
      cone(jaw, h(0.27 - k * 0.03, -0.1, 0.5 + k * 0.2), V(0, 1, 0), 0.04, 0.2, gold);
    }
    var w = new T3.Group(); head.add(w); whiskers.push(w);
    tube(w, [h(0.2, 0.05, 1.6), h(1.1, 0.35, 1.9), h(2.1, -0.1, 1), h(2.5, 0.2, -0.6), h(3.2, -0.3, -2.6)], 0.05, whisk);
  });

  // ---------- emotsiyalar: emoji, tezlik, ko'z, og'iz, ko'z rangi ----------
  var EM = {
    xursand: ['😄', 1.5, 1, 0.15, 0xff9d00], sevgi: ['😍', 0.8, 0.35, 0.05, 0xff3d7a],
    qiziq:   ['🤔', 0.9, 1.3, 0, 0xff9d00],  jahl: ['😡', 2.4, 0.6, 0.65, 0xff0000],
    hayron:  ['😲', 1.2, 1.6, 0.5, 0xffd000], uyqu: ['😴', 0.35, 0.08, 0, 0x553300],
    mag:     ['😎', 1.1, 0.7, 0.1, 0xff9d00]
  };
  var names = Object.keys(EM), mood = 'xursand', moodEnd = 0;
  var bub = document.createElement('div');
  bub.style.cssText = 'position:fixed;left:0;top:0;z-index:6;pointer-events:none;font-size:30px;will-change:transform';
  document.body.appendChild(bub);

  var clock = 0, ang = Math.PI, card = null, cardEnd = 0, on = true, started = false, mx = -999, my = -999;

  function setMood(n, sec) {
    mood = n; moodEnd = clock + sec;
    bub.textContent = EM[n][0];
    eyeM.emissive.setHex(EM[n][4]);
  }

  // ---------- harakat ----------
  var pos = V(-150, -(window.scrollY + H * 0.5), 0), trail = [];
  for (var t = 0; t < N * 4; t++) trail.push(V(pos.x - t * GAP / 3, pos.y, 0));

  // Kartochkalar: momo sahifasida .card, bosh sahifada .book va .gift-section
  function pickCard() {
    var list = [].filter.call(document.querySelectorAll('.card,.book,.gift-section'), function (el) {
      var b = el.getBoundingClientRect();
      return b.width > 0 && b.bottom > 80 && b.top < H - 80;
    });
    card = list[Math.floor(Math.random() * list.length)] || null;
    cardEnd = clock + 7 + Math.random() * 6;
  }

  window.addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });
  window.addEventListener('pointerdown', function (e) {
    if (Math.hypot(e.clientX - pos.x, e.clientY + pos.y + window.scrollY) < 70) setMood('jahl', 3);
  }, { passive: true });

  // Ixtiyoriy: id="ajdar-link" havolasi bilan yoqish/o'chirish
  function show(v) {
    on = v;
    layers.forEach(function (l) { l.c.style.display = v ? '' : 'none'; });
    bub.style.display = v ? '' : 'none';
  }
  var link = document.getElementById('ajdar-link');
  if (link) link.addEventListener('click', function (e) { e.preventDefault(); show(!on); });

  var m4 = new T3.Matrix4(), O = V(0, 0, 0), UP = V(0, 0.6, 0.8), dir = V(0, 0, 0);

  function sample(d) {   // bosh bosib o'tgan yo'ldan d masofadagi nuqta
    for (var k = 1; k < trail.length; k++) {
      var l = trail[k - 1].distanceTo(trail[k]);
      if (d <= l) return trail[k - 1].clone().lerp(trail[k], l ? d / l : 0);
      d -= l;
    }
    return trail[trail.length - 1].clone();
  }

  var last = performance.now();
  function loop(now) {
    requestAnimationFrame(loop);
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!on || !started) return;
    clock += dt;

    if (clock > moodEnd) setMood(names[Math.floor(Math.random() * names.length)], 4 + Math.random() * 4);

    var sy = window.scrollY;
    var b = card && card.getBoundingClientRect();
    if (!b || clock > cardEnd || b.bottom < 0 || b.top > H) { pickCard(); b = card && card.getBoundingClientRect(); }

    var e = EM[mood];
    ang += dt * e[1] * 1.3;

    var cx = b ? b.left + b.width / 2 : W / 2;
    var cy = b ? b.top + b.height / 2 : H / 2;
    var rx = b ? b.width / 2 + 35 : 250;
    var ry = b ? b.height * 0.33 : 150;

    var goal = V(cx + Math.cos(ang) * rx, -(cy + sy + Math.sin(ang * 0.5) * ry), Math.sin(ang) * 110);
    if (mood === 'qiziq' && mx > 0) goal.set(mx + Math.cos(ang) * 90, -(my + sy + Math.sin(ang) * 60), 60);

    var step = goal.sub(pos).multiplyScalar(Math.min(1, dt * 3));
    step.clampLength(0, dt * 650); pos.add(step);
    if (pos.distanceTo(trail[0]) > 4) { trail.unshift(pos.clone()); if (trail.length > 400) trail.pop(); }

    var pts = [];
    for (var i2 = 0; i2 < N; i2++) {
      var p = i2 ? sample(i2 * GAP) : pos.clone();
      p.y += sy + Math.sin(clock * 5 - i2 * 0.3) * U * 0.5 * (i2 / N);
      pts.push(p);
    }
    for (var i3 = 0; i3 < N; i3++) {
      segs[i3].position.copy(pts[i3]);
      dir.subVectors(pts[Math.max(0, i3 - 1)], pts[i3 ? i3 : 1]).normalize();
      m4.lookAt(dir, O, UP);
      segs[i3].quaternion.setFromRotationMatrix(m4);
    }

    var blink = clock % 3.5 < 0.12 ? 0.15 : 1;
    eyes.forEach(function (x) { x.scale.y = 0.15 * Math.max(0.1, e[2] * blink); });
    jaw.rotation.x = e[3] * (0.8 + Math.sin(clock * 6) * 0.2);
    whiskers.forEach(function (w, k) { w.rotation.y = Math.sin(clock * 3 + k * 3) * 0.12; });

    bub.style.transform = 'translate(' + (pts[0].x + 20) + 'px,' + (-pts[0].y - 70) + 'px)';
    layers.forEach(function (l) { l.r.render(scene, cam); });
  }
  requestAnimationFrame(loop);

  // sahifa yuklangach ajdar kirib keladi (bosh sahifada intro uchun 11500 qo'ying)
  setTimeout(function () {
    pos.y = -(window.scrollY + H * 0.5);
    trail.forEach(function (q) { q.y = pos.y; });
    started = true;
  }, window.AJDAR_START_MS != null ? window.AJDAR_START_MS : 1500);
})();
