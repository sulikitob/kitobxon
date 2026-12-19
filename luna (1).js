/* Luna: Lumining qiz versiyasi, uzun dumli. Sahifa ustida uchib yuradi (Lumi bilan birga ishlaydi).
   Ulash: </body> dan oldin  <script src="luna.js"></script>  */
(function () {
  if (window.__lunaFly) return; window.__lunaFly = 1;

  function boot() {
    var W = 290, H = 336, R = 86, m = 1, Z = 1, TAU = Math.PI * 2;
    var START_DELAY = (window.LUNA_START_MS != null) ? window.LUNA_START_MS : 12500;

    var cv = document.createElement('canvas');
    cv.setAttribute('data-luna', '1');
    cv.style.cssText = 'position:fixed;left:0;top:0;width:' + W + 'px;height:' + H + 'px;z-index:1002;pointer-events:none;display:none;will-change:transform';
    var bub = document.createElement('div');
    bub.style.cssText = 'position:fixed;left:0;top:0;z-index:1003;pointer-events:none;font-size:40px;line-height:1;opacity:0;transition:opacity .25s;will-change:transform;text-shadow:0 0 10px rgba(0,0,0,.6)';
    document.body.appendChild(cv); document.body.appendChild(bub);

    var renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    function calcSize() {
      var k = 1; try { if (window.visualViewport && visualViewport.scale) k = Math.max(1, Math.min(5, 1 / visualViewport.scale)); } catch (e) {}
      Z = k; m = Math.max(1.17, 170 * k / 290);
      W = Math.round(290 * m); H = Math.round(336 * m); R = 86 * m;
      cv.style.width = W + 'px'; cv.style.height = H + 'px'; bub.style.fontSize = (40 * m) + 'px';
      var pr = Math.min(window.devicePixelRatio || 1, 2); if (k > 1.5) pr = Math.max(1, pr / (k / 1.5));
      renderer.setPixelRatio(pr); renderer.setSize(W, H, false);
    }
    calcSize();
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(38, W / H, 0.1, 100); camera.position.set(0, 0.9, 9.5); camera.lookAt(0, 0.9, 0);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x8a7ab0, 0.6));
    var key = new THREE.DirectionalLight(0xffffff, 0.7); key.position.set(3, 5, 6); scene.add(key);
    var rim = new THREE.DirectionalLight(0x9fe8ff, 0.5); rim.position.set(-4, 2, -5); scene.add(rim);

    function M(o) { return new THREE.MeshStandardMaterial(o); }
    var mint = M({ color: 0xa68bef, roughness: 0.5 }),            // mayin lavanda mo'yna
      belly = M({ color: 0xf3ecff, roughness: 0.55 }),
      amber = M({ color: 0xffb38a, emissive: 0xff9a6b, emissiveIntensity: 0.55, roughness: 0.3 }),   // atirgul-oltin
      dark = M({ color: 0x2a1a3d, roughness: 0.15, metalness: 0.2 }),
      white = new THREE.MeshBasicMaterial({ color: 0xffffff }),
      blush = M({ color: 0xff9fb8, roughness: 0.6 }),
      wingMat = M({ color: 0xeadfff, transparent: true, opacity: 0.55, side: THREE.DoubleSide, roughness: 0.2, emissive: 0xb58cff, emissiveIntensity: 0.22 });
    var mintBase = new THREE.Color(0xa68bef), angryCol = new THREE.Color(0xff7a8a);

    var g = new THREE.Group(), fl = new THREE.Group(), headG = new THREE.Group();
    scene.add(g); g.add(fl); fl.add(headG); headG.position.set(0, 0.6, 0);
    var S = new THREE.SphereGeometry(1, 32, 22);
    function ell(m, s, p, par) { var x = new THREE.Mesh(S, m); x.scale.set(s[0], s[1], s[2]); x.position.set(p[0], p[1], p[2]); (par || fl).add(x); return x; }
    function hp(y) { return y - 0.6; }

    // bosh va peshona belgisi
    ell(mint, [1.08, 0.98, 1.02], [0, hp(1.25), 0], headG);
    var cres = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.05, 12, 40, Math.PI * 1.5), amber);
    cres.position.set(0, hp(2.02), 0.62); cres.rotation.x = -0.93; cres.rotation.z = Math.PI * 0.25; headG.add(cres);

    // ko'zlar (kipriklar bilan), qoshlar, yonoqlar
    var eyes = [], brows = [], cheeks = [];
    [-1, 1].forEach(function (s) {
      var eg = new THREE.Group(); eg.position.set(s * 0.44, hp(1.25), 0.92); headG.add(eg);
      ell(dark, [0.22, 0.28, 0.12], [0, 0, 0], eg);
      ell(white, [0.065, 0.065, 0.04], [0.065, 0.1, 0.1], eg);
      ell(white, [0.032, 0.032, 0.02], [-0.055, -0.09, 0.11], eg);
      var l1 = ell(dark, [0.1, 0.018, 0.02], [s * 0.25, 0.19, 0.06], eg); l1.rotation.z = s * 0.7;
      var l2 = ell(dark, [0.09, 0.018, 0.02], [s * 0.28, 0.08, 0.06], eg); l2.rotation.z = s * 0.3;
      eyes.push(eg);
      var b = ell(dark, [0.2, 0.04, 0.04], [s * 0.44, hp(1.6), 0.94], headG);
      b.userData.s = s; b.userData.y = hp(1.6); b.scale.x = 0.001; brows.push(b);
      cheeks.push(ell(blush, [0.14, 0.085, 0.05], [s * 0.68, hp(0.97), 0.78], headG));
    });

    // og'iz
    var tg = new THREE.TorusGeometry(0.1, 0.018, 8, 20, Math.PI);
    var mSmile = new THREE.Mesh(tg, dark); mSmile.position.set(0, hp(0.92), 0.97); mSmile.rotation.z = Math.PI; headG.add(mSmile);
    var mFrown = new THREE.Mesh(tg, dark); mFrown.position.set(0, hp(0.84), 0.97); headG.add(mFrown);
    var mO = ell(dark, [0.09, 0.12, 0.05], [0, hp(0.9), 0.97], headG);
    var mFlat = ell(dark, [0.1, 0.018, 0.03], [0, hp(0.9), 0.98], headG);
    var mouths = { smile: mSmile, frown: mFrown, o: mO, flat: mFlat };

    // egilgan antennalar, uchida yarqiroq nuqta
    [-1, 1].forEach(function (s) {
      var c = new THREE.CatmullRomCurve3([new THREE.Vector3(s * 0.35, hp(2.05), 0.1), new THREE.Vector3(s * 0.6, hp(2.6), 0), new THREE.Vector3(s * 1.0, hp(2.85), -0.1)]);
      headG.add(new THREE.Mesh(new THREE.TubeGeometry(c, 20, 0.035, 8), mint));
      ell(amber, [0.1, 0.1, 0.1], [s * 1.0, hp(2.85), -0.1], headG);
    });

    // tana
    ell(belly, [0.5, 0.62, 0.42], [0, 0.15, 0.02]);
    [-1, 1].forEach(function (s) {
      var a = ell(mint, [0.1, 0.3, 0.1], [s * 0.5, 0.35, 0.15]); a.rotation.z = s * 0.6;
      ell(mint, [0.12, 0.12, 0.12], [s * 0.66, 0.1, 0.2]);
      var l = ell(mint, [0.13, 0.3, 0.13], [s * 0.2, -0.5, 0.05]); l.rotation.z = s * 0.15;
    });

    // UZUN DUM: ingichkalashib boruvchi, lavandadan shaftoligacha rang o'tadi, to'lqinsimon harakatlanadi
    var tailG = new THREE.Group(); fl.add(tailG);
    var TAIL_N = 64, TAIL_LEN = 2.5, tailSegs = [], tailMats = [];
    var cA = new THREE.Color(0xa68bef), cB = new THREE.Color(0xffb9a3);
    for (var q = 0; q < 8; q++) tailMats.push(M({ color: cA.clone().lerp(cB, q / 7), roughness: 0.5 }));
    for (var j = 0; j < TAIL_N; j++) {
      var sj = j / (TAIL_N - 1), rj = 0.17 * (1 - sj) + 0.045 * sj;
      var seg = ell(tailMats[Math.min(7, Math.floor(sj * 8))], [rj, rj, rj], [0, 0, 0], tailG); seg.userData.s = sj; tailSegs.push(seg);
    }
    var orb = ell(amber, [0.11, 0.11, 0.11], [0, 0, 0], tailG);
    function tailUpdate(T, vx, vy, st) {
      var amp = st === 'sleep' ? 0.02 : st === 'angry' ? 0.16 : 0.09, spd = st === 'sleep' ? 0.8 : 2.2;
      var dx = -clamp(vx / (450 * Z), -0.7, 0.7), dy = clamp(vy / (600 * Z), -0.5, 0.5);
      function pos(s, out) {
        var wave = Math.sin(T * spd - s * 5.5) * amp * s * 3;
        out.x = 0.5 * Math.sin(s * 4.2) * s + wave + dx * s * s * 1.1;
        out.y = -0.25 - TAIL_LEN * s + dy * s * s * 0.7;
        out.z = -0.3 - 0.25 * Math.sin(s * Math.PI);
      }
      var o = { x: 0, y: 0, z: 0 };
      for (var k = 0; k < tailSegs.length; k++) { pos(tailSegs[k].userData.s, o); tailSegs[k].position.set(o.x, o.y, o.z); }
      pos(1.02, o); orb.position.set(o.x, o.y, o.z);
    }
    tailUpdate(0, 0, 0, 'wander');

    // qanotlar
    var wings = [];
    function wing(side, up) {
      var piv = new THREE.Group(); piv.position.set(side * 0.25, up ? 0.55 : 0.3, -0.2);
      var w = ell(wingMat, [up ? 1.1 : 0.75, up ? 0.5 : 0.32, 0.025], [side * (up ? 0.95 : 0.65), up ? 0.2 : -0.15, 0], piv);
      w.rotation.z = side * (up ? 0.35 : -0.3); fl.add(piv); wings.push({ piv: piv, side: side, up: up });
    }
    wing(-1, true); wing(1, true); wing(-1, false); wing(1, false);
    g.scale.setScalar(0.56); g.position.y = 0.85;

    // ---------- his-tuyg'ular ----------
    var EM = {
      happy:     { eye: 1,    mouth: 'smile', ms: 1,   bAng: 0,   bUp: 0,    bVis: 0, blush: 1,   anger: 0 },
      curious:   { eye: 1.2,  mouth: 'smile', ms: 0.6, bAng: 0,   bUp: 0.1,  bVis: 1, blush: 1,   anger: 0 },
      surprised: { eye: 1.4,  mouth: 'o',     ms: 1,   bAng: 0,   bUp: 0.22, bVis: 1, blush: 0.8, anger: 0 },
      angry:     { eye: 0.65, mouth: 'frown', ms: 1.1, bAng: 0.5, bUp: -0.02,bVis: 1, blush: 0.4, anger: 1 },
      love:      { eye: 0.14, mouth: 'smile', ms: 1.6, bAng: 0,   bUp: 0,    bVis: 0, blush: 2.2, anger: 0 },
      sleep:     { eye: 0.05, mouth: 'flat',  ms: 0.8, bAng: 0,   bUp: 0,    bVis: 0, blush: 0.9, anger: 0 }
    };
    var cur = { eye: 1, ms: 1, bAng: 0, bUp: 0, bVis: 0, blush: 1, anger: 0 }, face = EM.happy, mouthName = 'smile';
    function setFace(n) { face = EM[n]; mouthName = face.mouth; }
    var blinkAt = -10, nextBlink = 2;

    function applyFace(t, dt) {
      var k = Math.min(1, dt * 11);
      for (var p in cur) cur[p] += (face[p] - cur[p]) * k;
      var bl = (t - blinkAt < 0.14 && cur.eye > 0.5) ? 0.1 : 1;
      if (t > nextBlink) { blinkAt = t; nextBlink = t + 2.5 + Math.random() * 3; }
      eyes.forEach(function (e) { e.scale.set(1 + Math.max(0, cur.eye - 1) * 0.3, Math.max(0.05, cur.eye * bl), 1); });
      brows.forEach(function (b) { b.scale.x = Math.max(0.001, cur.bVis); b.position.y = b.userData.y + cur.bUp; b.rotation.z = b.userData.s * cur.bAng; });
      var cs = 0.6 + 0.4 * cur.blush; cheeks.forEach(function (c) { c.scale.set(0.13 * cs, 0.08 * cs, 0.05); });
      for (var m in mouths) mouths[m].visible = (m === mouthName);
      mSmile.scale.set(cur.ms, cur.ms, 1); mFrown.scale.set(cur.ms, cur.ms, 1);
      mint.color.copy(mintBase).lerp(angryCol, cur.anger * 0.6);
    }

    // ---------- holat va harakat ----------
    function now() { return performance.now() / 1000; }
    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    var active = false, state = 'enter', stateT = 0, perchDur = 2, lastZ = 0, loveAway = 0, loveBeat = 0;
    var x = -200, y = 300, vx = 0, vy = 0, tgt = { x: 300, y: 300 };
    var mx = innerWidth / 2, my = innerHeight / 2, lastMove = -99, lastAct = now(), curiousCool = 0, hoverT = 0, pokes = [];
    var lumiEl = null, lumiChk = 0, playCool = 0, playAngle = 0, playDur = 5;
    var spin = 0, spinV = 0, hop = 0, hopV = 0, lookX = 0, lookY = 0, tilt = 0, lean = 0, pitch = 0, bubTimer = null;

    function say(txt, ms) {
      bub.textContent = txt; bub.style.opacity = 1; clearTimeout(bubTimer);
      bubTimer = setTimeout(function () { bub.style.opacity = 0; }, ms || 1200);
    }
    function pickTarget() {
      var vis = [].slice.call(document.querySelectorAll('.book,.card')).filter(function (c) {
        var r = c.getBoundingClientRect(); return r.width > 0 && r.bottom > 90 && r.top < innerHeight - 90 && r.right > 0 && r.left < innerWidth && getComputedStyle(c).opacity > 0.3;
      });
      if (vis.length && Math.random() < 0.75) {
        var c = vis[Math.floor(Math.random() * vis.length)];
        tgt = { el: c, fx: 0.2 + Math.random() * 0.6, fy: 0.15 + Math.random() * 0.5 };
      } else tgt = { x: 80 + Math.random() * (innerWidth - 160), y: 90 + Math.random() * (innerHeight - 180) };
    }
    // Lumi'ni topish: sahifadagi boshqa fixed canvas (Lumi'ning o'zi)
    function lumiPos() {
      var T = now();
      if (!lumiEl || !lumiEl.isConnected) {
        lumiEl = null; if (T < lumiChk) return null; lumiChk = T + 1.5;
        lumiEl = document.querySelector('canvas[data-lumi]');
        if (!lumiEl) [].slice.call(document.querySelectorAll('canvas')).some(function (c) {
          if (c === cv) return false;
          var cs = getComputedStyle(c);
          if (cs.position === 'fixed') { lumiEl = c; return true; } return false;
        });
      }
      if (!lumiEl || getComputedStyle(lumiEl).display === 'none') return null;
      var r = lumiEl.getBoundingClientRect(); if (!r.width) return null;
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }
    var D = window.__duo = window.__duo || { on: false, cool: 0, cx: 0, cy: 0, tx: 0, ty: 0, a: 0, until: 0, nt: 0, lt: 0 };
    function duoStep(T) {
      var d2 = Math.min(0.1, T - D.lt); D.lt = T; D.a += d2 * 2.4;
      if (T > D.nt) { D.nt = T + 1.8 + Math.random() * 1.5; D.tx = 160 * m + Math.random() * Math.max(1, innerWidth - 320 * m); D.ty = 150 * m + Math.random() * Math.max(1, innerHeight - 300 * m); }
      var kk = Math.min(1, d2 * 1.1); D.cx += (D.tx - D.cx) * kk; D.cy += (D.ty - D.cy) * kk;
    }
    function duoPos(side) { return { x: clamp(D.cx + side * Math.cos(D.a) * 105 * m, 60 * m, innerWidth - 60 * m), y: clamp(D.cy + side * Math.sin(D.a) * 70 * m, 70 * m, innerHeight - 70 * m) }; }
    function startDuo(T, o) {
      D.on = true; D.until = T + 6 + Math.random() * 4; D.cx = (x + o.x) / 2; D.cy = (y + o.y) / 2; D.tx = D.cx; D.ty = D.cy; D.nt = 0; D.lt = T;
      D.a = Math.atan2(y - D.cy, x - D.cx);
    }
    function tpos() {
      if (tgt.duo) return D.on ? duoPos(1) : { x: x, y: y };
      if (false) {
        var l = lumiPos();
        if (l) return { x: clamp(l.x + Math.cos(playAngle) * 130, 60, innerWidth - 60), y: clamp(l.y + Math.sin(playAngle) * 80, 70, innerHeight - 70) };
        return { x: x, y: y };
      }
      var p;
      if (tgt.el) { var r = tgt.el.getBoundingClientRect(); p = { x: r.left + r.width * tgt.fx, y: r.top + r.height * tgt.fy - 72 * m }; }
      else p = { x: tgt.x, y: tgt.y };
      p.x = clamp(p.x, 60 * m, innerWidth - 60 * m); p.y = clamp(p.y, 70 * m, innerHeight - 70 * m); return p;
    }
    function setState(s) {
      state = s; stateT = 0;
      switch (s) {
        case 'curious': setFace('curious'); tgt = { x: x, y: y }; say('❓', 1400); break;
        case 'startle':
          setFace('surprised');
          var dx = x - mx, dy = y - my, l = Math.hypot(dx, dy) || 1;
          if (l < 2) { dx = Math.random() - 0.5; dy = Math.random() - 0.5; l = Math.hypot(dx, dy); }
          tgt = { x: clamp(x + dx / l * 340 * m, 70 * m, innerWidth - 70 * m), y: clamp(y + dy / l * 240 * m, 80 * m, innerHeight - 80 * m) };
          hopV = 0.17; say('❗', 1000); break;
        case 'angry': setFace('angry'); tgt = { x: mx, y: my - 70 }; hopV = 0.1; say('💢', 2200); break;
        case 'love': setFace('love'); tgt = { x: x, y: y }; loveAway = 0; loveBeat = 0; say('❤️', 1600); break;
        case 'play': setFace('happy'); lastZ = 0; tgt = { duo: true }; spinV = 0.5; hopV = 0.12; say('😆', 1200); break;
        case 'gosleep': setFace('happy'); pickTarget(); break;
        case 'sleep': setFace('sleep'); lastZ = 0; say('💤', 2200); break;
        default: setFace('happy');
      }
    }
    function act() { lastAct = now(); if (state === 'sleep') setState('startle'); else if (state === 'gosleep') { pickTarget(); setState('wander'); } }

    window.addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; lastMove = now(); if (active) act(); }, { passive: true });
    ['keydown', 'scroll', 'wheel', 'touchstart'].forEach(function (ev) { window.addEventListener(ev, function () { if (active) act(); }, { passive: true }); });
    window.addEventListener('pointerdown', function (e) {
      if (!active) return;
      mx = e.clientX; my = e.clientY; act();
      if (Math.hypot(e.clientX - x, e.clientY - y) < R) {
        var T = now(); pokes.push(T); pokes = pokes.filter(function (t) { return T - t < 4; });
        if (pokes.length >= 3) { pokes = []; setState('angry'); } else setState('startle');
      }
    }, true);
    // Luna ustiga bosilsa, ostidagi kartaga o'tib ketmasin
    document.addEventListener('click', function (e) {
      if (active && Math.hypot(e.clientX - x, e.clientY - y) < R) { e.preventDefault(); e.stopPropagation(); }
    }, true);

    var lookK = { play: 0.6, curious: 1.1, love: 1, angry: 1, startle: 0.7, wander: 0.4, perch: 0.5, gosleep: 0.3, enter: 0.3, sleep: 0 };
    var last = now();
    function loop() {
      requestAnimationFrame(loop);
      if (!active || document.hidden) return;
      var T = now(), dt = Math.min(0.05, T - last); last = T; stateT += dt;
      if (D.on) duoStep(T);
      var p = tpos(), dT = Math.hypot(p.x - x, p.y - y), dP = Math.hypot(mx - x, my - y);

      hoverT = dP < R ? hoverT + dt : Math.max(0, hoverT - dt * 2);
      function triggers() {
        if (hoverT > 0.9) { setState('love'); return; }
        if (T - lastMove < 0.25 && dP < 280 && dP > R * 0.9 && T > curiousCool) { curiousCool = T + 9; setState('curious'); return; }
        if (D.on && T < D.until && lumiPos()) { setState('play'); return; }
        var o = !D.on && T > D.cool && lumiPos();
        if (o && Math.random() < dt * 0.12) { startDuo(T, o); setState('play'); return; }
        if (T - lastAct > 25) setState('gosleep');
      }
      switch (state) {
        case 'enter': case 'wander':
          if (dT < 40 * m) { setState('perch'); perchDur = 1.5 + Math.random() * 2; if (Math.random() < 0.3) { spinV = 0.4; hopV = 0.12; } }
          else if (state === 'wander') triggers(); break;
        case 'perch': if (stateT > perchDur) { pickTarget(); setState('wander'); } else triggers(); break;
        case 'curious':
          if (dP < R) { setState('love'); } else if (stateT > 3.2) { pickTarget(); setState('wander'); } break;
        case 'startle': if (stateT > 1.2) { pickTarget(); setState('wander'); } break;
        case 'angry':
          if (stateT < 1.2) tgt = { x: mx, y: my - 70 };
          if (stateT > 3.4) { pickTarget(); setState('wander'); } break;
        case 'love':
          loveAway = dP > R * 1.4 ? loveAway + dt : 0; loveBeat += dt;
          if (loveBeat > 1.8) { loveBeat = 0; say('❤️', 1400); }
          if (loveAway > 0.6 || stateT > 8) { pickTarget(); setState('wander'); } break;
        case 'play':
          if (!D.on || T > D.until || !lumiPos()) { if (D.on) { D.on = false; D.cool = T + 14 + Math.random() * 10; } pickTarget(); setState('wander'); break; }
          if (hoverT > 0.9) { setState('love'); break; }
          if (stateT - lastZ > 1.3) {
            lastZ = stateT; say(['😆', '🎵', '💜', '✨', '😄'][Math.floor(Math.random() * 5)], 1100);
            if (Math.random() < 0.5) hopV = 0.14; if (Math.random() < 0.35) spinV = 0.5;
          }
          break;
        case 'gosleep': if (dT < 40 * m) setState('sleep'); break;
        case 'sleep': if (stateT - lastZ > 3) { lastZ = stateT; say('💤', 2200); } break;
      }

      // fizika (yumshoq prujina)
      var k = 3, d = 3.2, maxS = 420;
      if (state === 'startle') { k = 8; d = 5.6; maxS = 900; }
      else if (state === 'angry') { k = 6; d = 4.8; maxS = 700; }
      else if (state === 'love' || state === 'curious') { k = 4; d = 4.4; }
      else if (state === 'play') { k = 5; d = 3.8; maxS = 560; }
      else if (state === 'sleep') { k = 6; d = 5; }
      maxS *= Z;
      p = tpos();
      vx += ((p.x - x) * k - vx * d) * dt; vy += ((p.y - y) * k - vy * d) * dt;
      var sp = Math.hypot(vx, vy); if (sp > maxS) { vx *= maxS / sp; vy *= maxS / sp; sp = maxS; }
      x += vx * dt; y += vy * dt;

      // qarash
      var lf = lookK[state] || 0.4;
      var ltx = clamp((mx - x) / 300, -1, 1) * lf, lty = clamp((my - y) / 300, -1, 1) * lf;
      if (state === 'perch') ltx += Math.sin(T * 1.3) * 0.3;
      var lk = Math.min(1, dt * 8); lookX += (ltx - lookX) * lk; lookY += (lty - lookY) * lk;
      var tiltT = state === 'curious' ? 0.2 * (lookX >= 0 ? 1 : -1) : state === 'love' ? -0.15 * (lookX >= 0 ? 1 : -1) : state === 'sleep' ? 0.1 : 0;
      tilt += (tiltT - tilt) * lk;
      headG.rotation.y = lookX * 0.7;
      headG.rotation.x = lookY * 0.4 + (state === 'sleep' ? 0.42 : 0);
      headG.rotation.z = tilt;

      // tana: egilish, aylanish, sakrash
      lean += (clamp(vx / (450 * Z), -0.5, 0.5) - lean) * Math.min(1, dt * 6);
      pitch += (clamp(vy / (600 * Z), -0.3, 0.3) - pitch) * Math.min(1, dt * 6);
      fl.rotation.z = -lean; fl.rotation.x = pitch;
      if (spinV > 0.02) { spin += spinV * dt * 60; spinV *= Math.pow(0.96, dt * 60); }
      else { spinV = 0; spin += (Math.round(spin / TAU) * TAU - spin) * Math.min(1, dt * 8); }
      g.rotation.y = spin + clamp(vx / (600 * Z), -0.5, 0.5) * 0.6 + lookX * 0.2;
      hop += hopV * dt * 60; hopV -= 0.012 * dt * 60; if (hop < 0) { hop = 0; hopV = 0; }
      var bob = state === 'sleep' ? Math.sin(T * 1.2) * 0.06 : Math.sin(T * 1.8) * 0.15;
      fl.position.y = bob + hop * 3;
      fl.position.x = state === 'angry' ? Math.sin(T * 60) * 0.05 : 0;
      tailUpdate(T, vx, vy, state);
      orb.material.emissiveIntensity = 0.6 + Math.sin(T * 3) * 0.3;

      // qanotlar
      var flapSpd = state === 'sleep' ? 1.2 : (state === 'startle' || state === 'angry') ? 20 : sp > 60 ? 12 : 6.5;
      var flapAmp = state === 'sleep' ? 0.05 : 0.25;
      wings.forEach(function (w) { w.piv.rotation.y = w.side * ((state === 'sleep' ? 0.35 : 0.9) + Math.sin(T * flapSpd + (w.up ? 0 : 1)) * flapAmp); });

      applyFace(T, dt);
      cv.style.transform = 'translate3d(' + (x - W / 2) + 'px,' + (y - H / 2) + 'px,0)';
      bub.style.transform = 'translate3d(' + (x + 34 * m) + 'px,' + (y - 154 * m) + 'px,0)';
      renderer.render(scene, camera);
    }
    requestAnimationFrame(loop);

    // sahifadagi intro tugagach uchib kiradi
    setTimeout(function () {
      calcSize(); active = true; cv.style.display = 'block'; last = now();
      x = -160; y = innerHeight * 0.35; lastAct = now();
      pickTarget(); setState('enter'); spinV = 0.5; say('👋', 1600);
    }, START_DELAY);
  }

  if (window.THREE) boot();
  else {
    var s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    s.onload = boot; document.head.appendChild(s);
  }
})();
