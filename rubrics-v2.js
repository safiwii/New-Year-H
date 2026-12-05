// Рубрики версии 2: колесо фортуны, снежный шар, бенгальский огонь, гирлянда желаний, хлопушка. Тексты берутся из config.js
(() => {
  const c = ISSUE_CONFIG, $ = (id) => document.getElementById(id), R = Math.random, TAU = Math.PI * 2;
  const V = (n) => getComputedStyle(document.documentElement).getPropertyValue("--" + n).trim();
  const calm = () => document.body.classList.contains("reduced-motion") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const snd = (n, a) => window.soundFX && soundFX.sfx(n, a);
  const FONT = '"Bodoni Moda",Georgia,serif', cl = (k, a = 0, b = 1) => Math.max(a, Math.min(b, k));
  const pageOf = (k) => { const p = document.querySelector(`article.page[data-module="${k}"]`); return p && !p.dataset.off ? p : null; };
  const whenOpened = (p, fn) => { let d = false; const f = () => { if (!d && p.classList.contains("active")) { d = true; fn(); } }; new MutationObserver(f).observe(p, { attributes: true, attributeFilter: ["class"] }); f(); };
  const mount = (p, html) => { const sc = p.querySelector(".page-scroll"); [...sc.children].forEach((e) => { if (!e.matches(".section-title,.section-subtitle")) e.remove(); }); sc.insertAdjacentHTML("beforeend", html); };
  const on = (p) => p.classList.contains("active");
  function confetti(cv, x0, y0, n = 90, streamers = 8) {
    const x = cv.getContext("2d"), cols = [V("foil"), V("paper"), V("cranberry"), V("foil-light"), V("night-hi")]; let P = [];
    for (let i = 0; i < n + streamers; i++) { const a = -Math.PI / 2 + (R() - .5) * 2.4, sp = 5 + R() * 10, s = i >= n; P.push({ x: x0, y: y0, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, w: 5 + R() * 6, h: 3 + R() * 4, r: R() * 6, vr: (R() - .5) * .4, c: cols[i % cols.length], l: 1, s, ph: R() * 6, tr: [] }); }
    (function loop() {
      x.clearRect(0, 0, cv.width, cv.height); P = P.filter((p) => p.l > 0);
      P.forEach((p) => { p.vy += .22; p.vx *= .985; p.vy *= .985; p.x += p.vx; p.y += p.vy; p.l -= .0055; x.globalAlpha = Math.min(1, p.l * 2); x.fillStyle = p.c; x.strokeStyle = p.c;
        if (p.s) { p.tr.push([p.x, p.y]); if (p.tr.length > 20) p.tr.shift(); x.lineWidth = 3; x.beginPath(); p.tr.forEach(([a, b], i) => { const o = Math.sin(i * .6 + p.ph) * 5; i ? x.lineTo(a + o, b) : x.moveTo(a + o, b); }); x.stroke(); }
        else { p.r += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.scale(1, Math.abs(Math.cos(p.r * 1.7))); x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore(); } });
      x.globalAlpha = 1; if (P.length) requestAnimationFrame(loop);
    })();
  }

  window.Confetti = confetti;

  // ===== 1. Колесо фортуны =====
  const wp = pageOf("wheel");
  if (wp && c.wheel && c.wheel.prizes) {
    mount(wp, '<div class="wh"><canvas id="wh-cv" width="680" height="680"></canvas><div class="wh-flap" id="wh-flap"></div><canvas id="wh-conf" class="wh-conf"></canvas></div><div class="wh-prize" id="wheel-result"></div><button type="button" class="primary-cranberry-btn" id="wheel-spin">Крутить колесо</button><p class="wh-hint">или раскрути пальцем</p>');
    whenOpened(wp, () => {
      const prizes = c.wheel.prizes, n = prizes.length, seg = TAU / n, once = c.wheel.once !== false, KEY = "midnight_wheel", S = 680, cv = $("wh-cv"), x = cv.getContext("2d");
      const ICON = ["M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z", "M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.7-8 11-8 11z", "M12 2l6 8h-3l5 7H4l5-7H6zM11 17h2v5h-2z", "M3 9h18v4H3zM5 13h14v8H5zM12 9v12M12 9c-3-5-7-3-5 0M12 9c3-5 7-3 5 0", "M20 14a8 8 0 1 1-10-10 7 7 0 0 0 10 10z", "M10 10h4v11h-4zM12 3c2 2.5 2 4.5 0 6-2-1.5-2-3.5 0-6z", "M12 3a6 6 0 0 0-6 6c0 6-3 7-3 8h18c0-1-3-2-3-8a6 6 0 0 0-6-6zM10 19a2 2 0 0 0 4 0", "M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 3 3-3M9 20l3-3 3 3"].map((d) => new Path2D(d));
      const rc = document.createElement("canvas"); rc.width = rc.height = S; const r = rc.getContext("2d"); r.translate(S / 2, S / 2);
      prizes.forEach((p, i) => {
        const a0 = -Math.PI / 2 + i * seg, a1 = a0 + seg, g = r.createRadialGradient(0, 0, 40, 0, 0, 300);
        g.addColorStop(0, i % 2 ? V("midnight") : V("night-hi")); g.addColorStop(1, i % 2 ? V("midnight-deep") : V("midnight"));
        r.fillStyle = g; r.beginPath(); r.moveTo(0, 0); r.arc(0, 0, 300, a0, a1); r.closePath(); r.fill(); r.strokeStyle = V("foil-shadow"); r.lineWidth = 2; r.stroke();
        r.save(); r.rotate(a0 + seg / 2 + Math.PI / 2); r.translate(0, -236); r.scale(1.8, 1.8); r.translate(-12, -12); r.strokeStyle = V("foil"); r.lineWidth = 1.1; r.lineJoin = "round"; r.stroke(ICON[i % ICON.length]); r.restore();
        r.save(); r.rotate(a0 + seg / 2); r.textAlign = "right"; r.fillStyle = V("paper"); r.font = `italic 27px ${FONT}`;
        const w = p.split(" "); let l1 = p, l2 = ""; if (r.measureText(p).width > 150 && w.length > 1) { const h = Math.ceil(w.length / 2); l1 = w.slice(0, h).join(" "); l2 = w.slice(h).join(" "); }
        if (l2) { r.fillText(l1, 160, -3); r.fillText(l2, 160, 27); } else r.fillText(l1, 160, 9); r.restore();
        r.fillStyle = V("foil"); r.beginPath(); r.arc(Math.cos(a0) * 296, Math.sin(a0) * 296, 6.5, 0, TAU); r.fill();
      });
      let snap = null, a = 0, w = 0, spinning = false, last = performance.now(), lastTick = 0, drag = null, saved = null;
      const flap = $("wh-flap"), res = $("wheel-result"), btn = $("wheel-spin"), conf = $("wh-conf");
      try { saved = localStorage.getItem(KEY); } catch (e) {}
      const idxAt = () => Math.floor((((-a) % TAU) + TAU) % TAU / seg);
      const show = (i) => { res.innerHTML = "<small>Тебе выпало</small><b></b>"; res.querySelector("b").textContent = prizes[i]; res.classList.remove("pop"); void res.offsetWidth; res.classList.add("pop"); };
      const finish = () => { const i = idxAt(); { let d = ((-(i + .5) * seg - a) % TAU + TAU) % TAU; if (d > Math.PI) d -= TAU; snap = { f: a, t: a + d, s: performance.now() }; } show(i); snd("win"); conf.width = conf.offsetWidth; conf.height = conf.offsetHeight; confetti(conf, conf.width / 2, conf.height / 2); window.earnStar("wheel"); if (once) { try { localStorage.setItem(KEY, i); } catch (e) {} btn.hidden = true; } else { btn.disabled = false; btn.textContent = "Ещё раз"; } };
      const spin = (v) => { if (spinning) return; spinning = true; w = v; btn.disabled = true; res.innerHTML = ""; snd("whoosh"); };
      if (once && saved !== null && prizes[+saved]) { a = -(+saved + .5) * seg; show(+saved); btn.hidden = true; }
      btn.onclick = () => spin(11 + R() * 6);
      const ang = (e) => { const b = cv.getBoundingClientRect(); return Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2); };
      cv.addEventListener("pointerdown", (e) => { if (spinning || btn.hidden) return; cv.setPointerCapture(e.pointerId); drag = { a: ang(e), t: performance.now(), v: 0 }; });
      cv.addEventListener("pointermove", (e) => { if (!drag) return; const na = ang(e), t = performance.now(); let d = na - drag.a; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; a += d; drag.v = d / Math.max(.008, (t - drag.t) / 1000) * .6 + drag.v * .4; drag.a = na; drag.t = t; });
      const up = () => { if (!drag) return; const v = drag.v; drag = null; if (v > 3) spin(cl(v, 8, 20)); };
      ["pointerup", "pointercancel"].forEach((t) => cv.addEventListener(t, up));
      const lights = (now) => { for (let i = 0; i < 24; i++) { const an = (i / 24) * TAU, lit = spinning ? (i + Math.floor(now / 70)) % 2 === 0 : (i + Math.floor(now / 260)) % 4 === 0, bx = Math.cos(an) * 314, by = Math.sin(an) * 314; if (lit) { const g = x.createRadialGradient(bx, by, 0, bx, by, 18); g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(.4, V("foil")); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(bx - 18, by - 18, 36, 36); } x.fillStyle = lit ? "#fff" : V("foil-dark"); x.beginPath(); x.arc(bx, by, 6.5, 0, TAU); x.fill(); } };
      // Новогоднее колесо обозрения: деревянная рама, обод из мишуры, спицы с огоньками, подарки-кабинки (приз = подарок под звездой)
      const glow = (() => { const g = document.createElement("canvas"); g.width = g.height = 40; const q = g.getContext("2d"), r2 = q.createRadialGradient(20, 20, 0, 20, 20, 20); r2.addColorStop(0, "#fff"); r2.addColorStop(.25, "#FFE2A0"); r2.addColorStop(1, "rgba(255,200,110,0)"); q.fillStyle = r2; q.fillRect(0, 0, 40, 40); return g; })();
      const GC = () => [V("cranberry"), V("paper"), V("foil-shadow"), V("cranberry-hi"), V("night-hi")];
      const drawFerris = (now) => {
        const cx = 340, cy = 322, Rr = 248, Rg = 264, hub = 44, gc = GC();
        x.clearRect(0, 0, S, S);
        let g = x.createRadialGradient(cx, cy, 30, cx, cy, 340); g.addColorStop(0, "rgba(255,208,128,.34)"); g.addColorStop(1, "rgba(255,208,128,0)"); x.fillStyle = g; x.fillRect(0, 0, S, S);
        // рама-шалаш и перекладина
        const wd = x.createLinearGradient(100, 0, 580, 0); wd.addColorStop(0, "#A5703F"); wd.addColorStop(.5, "#E3BC86"); wd.addColorStop(1, "#9B6837");
        x.lineCap = "round"; x.strokeStyle = wd; x.lineWidth = 20; x.beginPath(); x.moveTo(cx, cy); x.lineTo(112, 628); x.moveTo(cx, cy); x.lineTo(568, 628); x.stroke();
        x.lineWidth = 10; x.beginPath(); x.moveTo(208, 500); x.lineTo(472, 500); x.stroke();
        // поднос с шишками, шарами и ёлочками
        const tr = x.createLinearGradient(0, 612, 0, 668); tr.addColorStop(0, "#C99B63"); tr.addColorStop(1, "#7E552E"); x.fillStyle = tr; x.beginPath(); x.roundRect(54, 612, 572, 52, 26); x.fill();
        x.fillStyle = "rgba(255,255,255,.88)"; x.beginPath(); x.roundRect(70, 604, 540, 20, 10); x.fill();
        [[120, 616, 0], [214, 618, 1], [468, 618, 2], [560, 616, 3]].forEach(([px, py, k]) => { if (k % 2) { x.fillStyle = gc[k % 5 === 4 ? 0 : (k % 5)]; x.beginPath(); x.arc(px, py - 4, 14, 0, TAU); x.fill(); x.fillStyle = V("foil"); x.fillRect(px - 4, py - 22, 8, 6); x.fillStyle = "rgba(255,255,255,.5)"; x.beginPath(); x.arc(px - 5, py - 9, 4, 0, TAU); x.fill(); } else { x.fillStyle = "#7A5230"; x.beginPath(); x.ellipse(px, py - 6, 12, 18, .35, 0, TAU); x.fill(); x.strokeStyle = "#4B311B"; x.lineWidth = 1.4; for (let r2 = -2; r2 <= 2; r2++) { x.beginPath(); x.moveTo(px - 10, py - 6 + r2 * 6); x.lineTo(px + 10, py - 12 + r2 * 6); x.stroke(); } } });
        [[168, 612, 30], [512, 612, 34]].forEach(([px, py, h]) => { x.fillStyle = V("foil-dark"); x.beginPath(); x.moveTo(px, py - h * 1.7); x.lineTo(px + h * .62, py); x.lineTo(px - h * .62, py); x.closePath(); x.fill(); x.fillStyle = V("foil-light"); x.fillRect(px - 3, py - h * 1.9, 6, 6); });
        x.save(); x.translate(cx, cy); x.rotate(a);
        // обод из мишуры
        const rg = x.createLinearGradient(-Rr, -Rr, Rr, Rr); rg.addColorStop(0, V("foil-dark")); rg.addColorStop(.5, V("foil-light")); rg.addColorStop(1, V("foil-shadow"));
        x.strokeStyle = rg; x.lineWidth = 20; x.beginPath(); x.arc(0, 0, Rr, 0, TAU); x.stroke();
        for (let i = 0; i < 150; i++) { const q = i / 150 * TAU, len = 8 + (i * 37 % 9); x.strokeStyle = i % 3 ? V("foil") : V("foil-light"); x.lineWidth = 2; x.beginPath(); x.moveTo(Math.cos(q) * (Rr - 6), Math.sin(q) * (Rr - 6)); x.lineTo(Math.cos(q + .09) * (Rr + len), Math.sin(q + .09) * (Rr + len)); x.stroke(); x.beginPath(); x.moveTo(Math.cos(q) * (Rr - 6), Math.sin(q) * (Rr - 6)); x.lineTo(Math.cos(q - .08) * (Rr - 6 - len * .8), Math.sin(q - .08) * (Rr - 6 - len * .8)); x.stroke(); }
        // спицы и огоньки
        const step = Math.floor(now / (spinning ? 80 : 420));
        for (let sp = 0; sp < 12; sp++) { const q = sp / 12 * TAU, c0 = Math.cos(q), s0 = Math.sin(q); x.strokeStyle = V("foil"); x.lineWidth = 2.4; x.beginPath(); x.moveTo(c0 * hub, s0 * hub); x.lineTo(c0 * (Rr - 8), s0 * (Rr - 8)); x.stroke();
          for (let k = 1; k <= 9; k++) { const rr = hub + (Rr - 8 - hub) * k / 10, lit = (k + sp + step) % 3 === 0; x.globalAlpha = lit ? 1 : .35; x.drawImage(glow, c0 * rr - (lit ? 11 : 6), s0 * rr - (lit ? 11 : 6), lit ? 22 : 12, lit ? 22 : 12); } }
        x.globalAlpha = 1; x.restore();
        // подарки-кабинки: висят вертикально, чуть покачиваются
        for (let i = 0; i < n; i++) {
          const ang = -Math.PI / 2 + (i + .5) * seg + a, gx = cx + Math.cos(ang) * Rg, gy = cy + Math.sin(ang) * Rg, dTop = Math.abs((((ang + Math.PI / 2) % TAU) + 3 * Math.PI) % TAU - Math.PI);
          const win = !spinning && !drag && dTop < .08, sw = Math.sin(now / 620 + i * 1.7) * .06 - cl(w * .012, -.2, .2), body = gc[i % 4], rib = body === V("paper") ? V("cranberry") : V("foil-light");
          x.save(); x.translate(gx, gy); x.rotate(sw); x.scale(1.3, 1.3); if (win) { x.scale(1.22, 1.22); x.globalAlpha = .9; x.drawImage(glow, -52, -10, 104, 104); x.globalAlpha = 1; }
          x.strokeStyle = V("foil-shadow"); x.lineWidth = 2; x.beginPath(); x.moveTo(0, -8); x.lineTo(0, 6); x.stroke();
          x.fillStyle = body; x.beginPath(); x.roundRect(-23, 6, 46, 40, 5); x.fill(); x.fillStyle = "rgba(0,0,0,.14)"; x.fillRect(-23, 30, 46, 16); x.fillStyle = "rgba(255,255,255,.2)"; x.fillRect(-23, 6, 46, 7);
          x.fillStyle = rib; x.fillRect(-4.5, 6, 9, 40); x.fillRect(-23, 22, 46, 7);
          x.fillStyle = body; x.beginPath(); x.roundRect(-26, 2, 52, 12, 4); x.fill(); x.fillStyle = rib; x.fillRect(-4.5, 2, 9, 12);
          x.strokeStyle = rib; x.lineWidth = 3.4; x.beginPath(); x.moveTo(0, 2); x.bezierCurveTo(-18, -16, -22, 2, -3, 2); x.moveTo(0, 2); x.bezierCurveTo(18, -16, 22, 2, 3, 2); x.stroke(); x.restore();
        }
        // ступица со звездой
        const hg = x.createRadialGradient(cx - 10, cy - 12, 3, cx, cy, 46); hg.addColorStop(0, V("foil-light")); hg.addColorStop(.6, V("foil")); hg.addColorStop(1, V("foil-dark")); x.fillStyle = hg; x.beginPath(); x.arc(cx, cy, 44, 0, TAU); x.fill(); x.strokeStyle = V("midnight"); x.lineWidth = 3; x.stroke();
        x.fillStyle = V("cranberry"); x.beginPath(); for (let i = 0; i < 10; i++) { const q = -Math.PI / 2 + i * Math.PI / 5, k = i % 2 ? 11 : 25; x.lineTo(cx + Math.cos(q) * k, cy + Math.sin(q) * k); } x.closePath(); x.fill();
      };
      (function loop(now) {
        const dt = Math.min(.05, (now - last) / 1000); last = now;
        if (spinning) { a += w * dt; w = Math.max(0, w * Math.exp(-.5 * dt) - .32 * dt); if (w < .03) { spinning = false; w = 0; finish(); } }
        if (snap) { const k = cl((now - snap.s) / 500); a = snap.f + (snap.t - snap.f) * (1 - Math.pow(1 - k, 3)); if (k >= 1) snap = null; }
        const tk = Math.floor(a / seg); if (tk !== lastTick) { if (spinning || drag) snd("tick"); lastTick = tk; }
        const m = ((a % seg) + seg) % seg, e = m < seg / 2 ? m : m - seg, fl = Math.abs(e) < .13 && (spinning || drag) ? (e / .13) * 30 : 0; flap.style.transform = `translateX(-50%) rotate(${fl}deg)`;
        if (on(wp)) drawFerris(now);
        requestAnimationFrame(loop);
      })(performance.now());
    });
  }

  // ===== 2. Снежный шар =====
  const gp = pageOf("snowglobe");
  if (gp) {
    const g = Object.assign({ caption: "Маленький зимний мир. Встряхни его, и снег закружится заново.", plaque: "С Новым 2027 годом" }, c.snowglobe);
    mount(gp, '<div class="gl"><div class="gl-globe" id="globe"><canvas id="globe-canvas" width="360" height="360"></canvas></div><div class="gl-base"><span class="gl-plaque" id="gl-plaque"></span><button type="button" class="gl-key" id="gl-key" aria-label="Завести шкатулку"></button></div></div><p class="globe-cap" id="globe-cap"></p><button type="button" class="secondary-gold-btn" id="globe-shake">Встряхнуть шар</button>');
    $("globe-cap").textContent = g.caption; $("gl-plaque").textContent = g.plaque;
    whenOpened(gp, () => {
      const S = 360, cv = $("globe-canvas"), x = cv.getContext("2d"), bg = document.createElement("canvas"); bg.width = bg.height = S; const b = bg.getContext("2d");
      const sky = b.createLinearGradient(0, 0, 0, S); sky.addColorStop(0, V("midnight-deep")); sky.addColorStop(.7, V("night-hi")); sky.addColorStop(1, V("midnight")); b.fillStyle = sky; b.fillRect(0, 0, S, S);
      [[120, 90, "rgba(120,150,255,.16)", -.3], [220, 120, "rgba(190,140,255,.12)", .25]].forEach(([cx, cy, col, rt]) => { b.save(); b.translate(cx, cy); b.rotate(rt); const gr = b.createRadialGradient(0, 0, 0, 0, 0, 120); gr.addColorStop(0, col); gr.addColorStop(1, "rgba(0,0,0,0)"); b.scale(2.2, .38); b.fillStyle = gr; b.fillRect(-130, -130, 260, 260); b.restore(); });
      const mg = b.createRadialGradient(262, 84, 4, 262, 84, 70); mg.addColorStop(0, "rgba(255,246,218,.5)"); mg.addColorStop(1, "rgba(255,246,218,0)"); b.fillStyle = mg; b.fillRect(180, 10, 160, 160);
      b.fillStyle = V("foil-light"); b.beginPath(); b.arc(262, 84, 24, 0, TAU); b.fill(); b.fillStyle = "rgba(11,16,48,.85)"; b.beginPath(); b.arc(272, 78, 21, 0, TAU); b.fill();
      const fir = (cx, by, h, col) => { b.fillStyle = col; for (let k = 0; k < 3; k++) { b.beginPath(); b.moveTo(cx, by - h + k * h * .27); b.lineTo(cx - h * (.22 + k * .1), by - h * .1 - (2 - k) * h * .25 + h * .2); b.lineTo(cx + h * (.22 + k * .1), by - h * .1 - (2 - k) * h * .25 + h * .2); b.closePath(); b.fill(); } };
      for (let i = 0; i < 12; i++) fir(i * 32 + 6, 262, 46 + (i % 3) * 8, "rgba(8,14,40,.92)");
      const hill = b.createLinearGradient(0, 270, 0, S); hill.addColorStop(0, V("paper")); hill.addColorStop(1, V("mist")); b.fillStyle = hill; b.beginPath(); b.ellipse(180, 340, 250, 80, 0, 0, TAU); b.fill();
      b.fillStyle = V("midnight-deep"); b.fillRect(122, 236, 86, 52); b.fillRect(182, 212, 11, 26); b.fillStyle = V("paper"); b.beginPath(); b.moveTo(112, 238); b.lineTo(165, 202); b.lineTo(218, 238); b.closePath(); b.fill(); b.fillStyle = V("cranberry"); b.beginPath(); b.moveTo(120, 236); b.lineTo(165, 207); b.lineTo(210, 236); b.closePath(); b.fill(); b.fillStyle = V("paper"); b.globalAlpha = .9; b.beginPath(); b.moveTo(120, 236); b.lineTo(165, 207); b.lineTo(210, 236); b.lineTo(205, 233); b.lineTo(165, 212); b.lineTo(125, 233); b.closePath(); b.fill(); b.globalAlpha = 1;
      b.fillStyle = V("cranberry-deep"); b.fillRect(158, 262, 14, 26);
      [[86, 288, 64], [262, 296, 56], [36, 296, 44]].forEach(([cx, by, h]) => fir(cx, by, h, V("night-hi")));
      const stars = Array.from({ length: 22 }, () => ({ x: R() * S, y: R() * 150, ph: R() * 6 })), flakes = Array.from({ length: 170 }, () => ({ x: R() * S, y: R() * S, z: .4 + R() * 1.1, vx: 0, vy: R(), ph: R() * 6 }));
      let smoke = [], sleigh = null, sparks = [], earned = false, nextSleigh = performance.now() + 2600, key = false;
      const sled = (px, py, s) => { x.save(); x.translate(px, py); x.scale(s, s); x.fillStyle = "#0a0e2a"; x.strokeStyle = V("foil"); x.lineWidth = 1;
        for (let i = 0; i < 3; i++) { const ox = -64 + i * 26, bob = Math.sin(performance.now() / 120 + i) * 1.5; x.beginPath(); x.ellipse(ox, bob, 9, 4.4, 0, 0, TAU); x.fill(); x.beginPath(); x.arc(ox + 9, bob - 3, 3, 0, TAU); x.fill(); x.beginPath(); x.moveTo(ox + 9, bob - 5); x.lineTo(ox + 12, bob - 11); x.moveTo(ox + 10, bob - 5); x.lineTo(ox + 7, bob - 11); x.stroke(); x.beginPath(); x.moveTo(ox - 5, bob + 3); x.lineTo(ox - 7, bob + 9 + Math.sin(performance.now() / 90 + i) * 2); x.moveTo(ox + 5, bob + 3); x.lineTo(ox + 8, bob + 9 - Math.sin(performance.now() / 90 + i) * 2); x.stroke(); }
        x.beginPath(); x.moveTo(-86, 0); x.lineTo(-64, 0); x.stroke(); x.beginPath(); x.moveTo(-16, -4); x.lineTo(20, -4); x.quadraticCurveTo(26, 8, 14, 10); x.lineTo(-20, 10); x.quadraticCurveTo(-24, 0, -16, -4); x.fill(); x.stroke(); x.fillStyle = V("cranberry"); x.beginPath(); x.arc(0, -9, 5, 0, TAU); x.fill(); x.beginPath(); x.moveTo(-5, -11); x.lineTo(0, -20); x.lineTo(5, -11); x.fill(); x.restore(); };
      const shake = (k) => { flakes.forEach((f) => { f.vx += (R() - .5) * k * 1.5; f.vy -= R() * k * .9; }); snd("jingle"); gl.classList.remove("shaking"); void gl.offsetWidth; gl.classList.add("shaking"); if (k > 6 && !sleigh) nextSleigh = performance.now() + 500; if (!earned && k > 5) { earned = true; setTimeout(() => window.earnStar("snowglobe"), 1500); } };
      const gl = $("globe"); let lastP = null;
      $("globe-shake").onclick = () => shake(11);
      gl.addEventListener("pointermove", (e) => { if (lastP) { const v = Math.hypot(e.clientX - lastP[0], e.clientY - lastP[1]); if (v > 16) shake(Math.min(9, v / 5)); } lastP = [e.clientX, e.clientY]; });
      gl.addEventListener("pointerleave", () => (lastP = null)); addEventListener("devicemotion", (e) => { const q = e.accelerationIncludingGravity; if (q && Math.abs(q.x || 0) + Math.abs(q.y || 0) > 28) shake(10); });
      $("gl-key").onclick = () => { if (key) return; key = true; $("gl-key").classList.add("turn"); window.SynthMusic && SynthMusic.start(2); setTimeout(() => { window.SynthMusic && SynthMusic.stop(); key = false; $("gl-key").classList.remove("turn"); }, 15000); };
      (function loop(now) {
        if (on(gp)) {
          x.clearRect(0, 0, S, S); x.save(); x.beginPath(); x.arc(S / 2, S / 2, S / 2, 0, TAU); x.clip(); x.drawImage(bg, 0, 0);
          stars.forEach((s) => { x.globalAlpha = .35 + .65 * Math.abs(Math.sin(now / 700 + s.ph)); x.fillStyle = "#fff"; x.fillRect(s.x, s.y, 1.6, 1.6); }); x.globalAlpha = 1;
          const fl = .75 + .25 * Math.sin(now / 230); x.globalCompositeOperation = "lighter"; [[130, 250], [180, 250]].forEach(([wx, wy]) => { const gr = x.createRadialGradient(wx + 8, wy + 8, 0, wx + 8, wy + 8, 30); gr.addColorStop(0, `rgba(255,214,140,${.6 * fl})`); gr.addColorStop(1, "rgba(255,214,140,0)"); x.fillStyle = gr; x.fillRect(wx - 24, wy - 24, 64, 64); x.fillStyle = `rgba(255,236,170,${fl})`; x.fillRect(wx, wy, 16, 16); });
          if (R() < .12) smoke.push({ x: 187, y: 210, l: 1 }); smoke = smoke.filter((s) => s.l > 0); smoke.forEach((s) => { s.y -= .5; s.x += .22 + Math.sin(now / 500 + s.y) * .15; s.l -= .012; x.fillStyle = `rgba(255,255,255,${s.l * .3})`; x.beginPath(); x.arc(s.x, s.y, 3 + (1 - s.l) * 7, 0, TAU); x.fill(); });
          x.globalCompositeOperation = "source-over";
          if (!sleigh && now > nextSleigh) { sleigh = { t: 0 }; nextSleigh = now + 22000; snd("jingle"); }
          if (sleigh) { sleigh.t += .0034; const u = sleigh.t, px = -90 + u * 520, py = 78 - Math.sin(u * 3.1) * 34; sled(px, py, .8); for (let k = 0; k < 2; k++) sparks.push({ x: px - 70, y: py + R() * 6, vx: -R(), vy: R() * .6, l: 1 }); if (u > 1) sleigh = null; }
          x.globalCompositeOperation = "lighter"; sparks = sparks.filter((s) => s.l > 0); sparks.forEach((s) => { s.x += s.vx; s.y += s.vy; s.l -= .03; x.fillStyle = `rgba(255,236,170,${s.l})`; x.fillRect(s.x, s.y, 2, 2); }); x.globalCompositeOperation = "source-over";
          x.fillStyle = "#fff"; flakes.forEach((f) => { f.vx += (Math.sin(now / 900 + f.ph) * .14 - f.vx) * .03; f.vy += (.28 * f.z + .1 - f.vy) * .03; f.x += f.vx * f.z; f.y += f.vy; if (f.y > S + 4) { f.y = -4; f.x = R() * S; } if (f.x < -4) f.x = S + 4; if (f.x > S + 4) f.x = -4; x.globalAlpha = .45 + f.z * .3; x.beginPath(); x.arc(f.x, f.y, f.z * 1.6, 0, TAU); x.fill(); });
          x.globalAlpha = 1; x.restore();
        }
        requestAnimationFrame(loop);
      })(performance.now());
    });
  }

  // ===== 3. Бенгальский огонь =====
  const sp = pageOf("sparkler");
  if (sp) {
    const s = Object.assign({ text: "С Новым годом! Пусть всё задуманное зажжётся и сбудется." }, c.sparkler);
    mount(sp, '<div class="spark-stage"><canvas id="spark-canvas"></canvas><p class="spark-hint" id="spark-hint">Загадай желание и напиши его огнём</p></div><div class="spark-burn"><i id="spark-burn"></i></div><p class="spark-msg" id="spark-msg"></p><button type="button" class="secondary-gold-btn" id="spark-again" hidden>Зажечь ещё один</button>');
    whenOpened(sp, () => {
      const st = sp.querySelector(".spark-stage"), cv = $("spark-canvas"); cv.width = st.offsetWidth; cv.height = st.offsetHeight; const x = cv.getContext("2d");
      let down = false, pos = null, len = 0, burn = 1, done = false, trace = [], P = [], fizz = null;
      const MAX = 2200, pt = (e) => { const b = cv.getBoundingClientRect(); return [((e.clientX - b.left) * cv.width) / b.width, ((e.clientY - b.top) * cv.height) / b.height]; };
      const startFizz = () => { try { const e = window.soundFX; e.init(); const c2 = e.ctx, buf = c2.createBuffer(1, c2.sampleRate * 2, c2.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const sr = c2.createBufferSource(), f = c2.createBiquadFilter(), g = c2.createGain(); sr.buffer = buf; sr.loop = true; f.type = "highpass"; f.frequency.value = 3200; g.gain.value = 0; sr.connect(f); f.connect(g); g.connect(c2.destination); sr.start(); fizz = { g, c2 }; } catch (er) {} };
      const fz = (v) => fizz && fizz.g.gain.setTargetAtTime(v, fizz.c2.currentTime, .05);
      const COL = ["#ffffff", V("foil-light"), V("foil"), V("foil-shadow")];
      const emit = (px, py, n) => { for (let i = 0; i < n; i++) { const a = R() * TAU, v = 1 + R() * 4.2; P.push({ x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1, l: 1, d: .018 + R() * .03, c: COL[(R() * 4) | 0] }); } };
      cv.addEventListener("pointerdown", (e) => { if (done) return; down = true; cv.setPointerCapture(e.pointerId); pos = pt(e); $("spark-hint").classList.add("hide"); if (!fizz) startFizz(); fz(.05); emit(pos[0], pos[1], 24); snd("sparkle"); });
      cv.addEventListener("pointermove", (e) => { if (!down || done) return; const p = pt(e), d = Math.hypot(p[0] - pos[0], p[1] - pos[1]); len += d; burn = Math.max(0, 1 - len / MAX); trace.push({ x: p[0], y: p[1], t: performance.now() }); for (let i = 0; i < 3; i++) emit(pos[0] + (p[0] - pos[0]) * i / 3, pos[1] + (p[1] - pos[1]) * i / 3, 5); snd("sparkle"); pos = p; $("spark-burn").style.width = (1 - burn) * 100 + "%";
        if (burn <= 0) { done = true; down = false; fz(0); snd("reveal"); const m = $("spark-msg"); m.textContent = s.text; m.classList.add("show"); $("spark-again").hidden = false; window.earnStar("sparkler"); } });
      ["pointerup", "pointercancel"].forEach((t) => cv.addEventListener(t, () => { down = false; fz(0); }));
      $("spark-again").onclick = () => { done = false; burn = 1; len = 0; trace = []; $("spark-burn").style.width = "0"; $("spark-msg").classList.remove("show"); $("spark-again").hidden = true; $("spark-hint").classList.remove("hide"); $("spark-hint").textContent = "Зажги новый и напиши ещё одно желание"; };
      (function loop(now) {
        if (on(sp)) {
          x.clearRect(0, 0, cv.width, cv.height);
          x.lineCap = "round"; x.lineJoin = "round"; trace = trace.filter((q) => now - q.t < 2800);
          for (let i = 1; i < trace.length; i++) { const q = trace[i], a = 1 - (now - q.t) / 2800; x.strokeStyle = `rgba(${V("foil-rgb")},${a * .9})`; x.lineWidth = 2 + a * 4; x.shadowColor = V("foil"); x.shadowBlur = 14 * a; x.beginPath(); x.moveTo(trace[i - 1].x, trace[i - 1].y); x.lineTo(q.x, q.y); x.stroke(); } x.shadowBlur = 0;
          x.globalCompositeOperation = "lighter"; P = P.filter((q) => q.l > 0);
          P.forEach((q) => { const ox = q.x, oy = q.y; q.vy += .09; q.vx *= .985; q.x += q.vx; q.y += q.vy; q.l -= q.d; x.strokeStyle = q.c; x.globalAlpha = Math.min(1, q.l * 1.4); x.lineWidth = 1.4; x.beginPath(); x.moveTo(ox, oy); x.lineTo(q.x, q.y); x.stroke(); }); x.globalAlpha = 1;
          if (down && pos && !done) { const g = x.createRadialGradient(pos[0], pos[1], 0, pos[0], pos[1], 70); g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(.18, `rgba(${V("foil-rgb")},.6)`); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(pos[0] - 70, pos[1] - 70, 140, 140); emit(pos[0], pos[1], 2); }
          x.globalCompositeOperation = "source-over";
          if (pos && !done) { const L = 150 * (.25 + .75 * burn), ex = pos[0] + L * .5, ey = pos[1] - L * .87; const gr = x.createLinearGradient(pos[0], pos[1], ex, ey); gr.addColorStop(0, "#ff9a3c"); gr.addColorStop(.18, "#d8d3c8"); gr.addColorStop(1, "#8d8a88"); x.strokeStyle = gr; x.lineWidth = 3; x.beginPath(); x.moveTo(pos[0], pos[1]); x.lineTo(ex, ey); x.stroke(); }
        }
        requestAnimationFrame(loop);
      })(performance.now());
    });
  }

  // ===== 4. Гирлянда желаний =====
  const lp = pageOf("lights");
  if (lp) {
    const W = Object.assign({ wishes: ["Тепла", "Смеха", "Лёгкости", "Новых встреч", "Здоровья", "Уюта", "Вдохновения", "Тишины", "Смелости", "Нежности", "Чудес", "Света"] }, c.lights).wishes;
    mount(lp, '<div class="lt-room" id="lt-room"><div class="lt-glow"></div><svg class="lt-svg" id="lt-svg" viewBox="0 0 320 320"></svg></div><div class="lt-tag" id="lt-tag"><span>Нажми на лампочку</span></div>');
    const room = $("lt-room"), svg = $("lt-svg"), tag = $("lt-tag"); let lit = 0, svgS = "";
    const defs = '<defs><radialGradient id="ltg" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="var(--foil-light)"/><stop offset="1" stop-color="var(--foil)"/></radialGradient><radialGradient id="lth"><stop offset="0" stop-color="#FFF6DA" stop-opacity=".85"/><stop offset="1" stop-color="#FFF6DA" stop-opacity="0"/></radialGradient></defs>';
    const COLS = ["var(--foil-light)", "var(--foil)", "var(--paper)", "var(--cranberry-hi)", "#7B8DE8", "var(--foil-light)"];
    [[34, 0], [124, 1], [214, 2]].forEach(([y0, r]) => {
      const x0 = 14, x2 = 306, qx = 160, qy = y0 + 46; let needles = "";
      svgS += `<path d="M${x0} ${y0} Q${qx} ${qy} ${x2} ${y0}" fill="none" stroke="var(--night-hi)" stroke-width="9" stroke-linecap="round"/>`;
      for (let i = 0; i < 70; i++) { const u = i / 69, px = (1 - u) ** 2 * x0 + 2 * u * (1 - u) * qx + u * u * x2, py = (1 - u) ** 2 * y0 + 2 * u * (1 - u) * qy + u * u * y0, a = (R() - .5) * 2.6 + Math.PI / 2; needles += `M${px.toFixed(1)} ${py.toFixed(1)}l${(Math.cos(a) * 7).toFixed(1)} ${(Math.sin(a) * 7).toFixed(1)}`; }
      svgS += `<path d="${needles}" stroke="var(--foil-dark)" stroke-opacity=".55" stroke-width="1" fill="none" stroke-linecap="round"/>`;
      for (let i = 0; i < 6; i++) { const u = (i + .5) / 6, px = (1 - u) ** 2 * x0 + 2 * u * (1 - u) * qx + u * u * x2, py = (1 - u) ** 2 * y0 + 2 * u * (1 - u) * qy + u * u * y0; svgS += `<circle cx="${px.toFixed(1)}" cy="${(py + 3).toFixed(1)}" r="2.6" fill="var(--cranberry)"/>`; }
      svgS += `<path d="M10 ${y0 - 8}c-8 6-8 12 0 14M10 ${y0 - 8}c10 4 10 12 0 14" fill="var(--cranberry)" stroke="var(--foil)" stroke-width=".8"/>`;
      for (let i = 0; i < 4; i++) {
        const u = (i + .5) / 4, px = (1 - u) ** 2 * x0 + 2 * u * (1 - u) * qx + u * u * x2, py = (1 - u) ** 2 * y0 + 2 * u * (1 - u) * qy + u * u * y0, k = r * 4 + i, col = COLS[k % COLS.length];
        svgS += `<g class="lb" data-k="${k}" tabindex="0" role="button" aria-label="Лампочка ${k + 1}" style="--c:${col};--d:${(k * .27).toFixed(2)}s"><line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${px.toFixed(1)}" y2="${(py + 14).toFixed(1)}" stroke="var(--foil-shadow)"/><circle class="lb-h" cx="${px.toFixed(1)}" cy="${(py + 38).toFixed(1)}" r="34" fill="url(#lth)"/><path class="lb-g" d="M${(px - 7).toFixed(1)} ${(py + 26).toFixed(1)}c0-8 14-8 14 0 0 10-4 14-7 18-3-4-7-8-7-18z" /><rect x="${(px - 3.5).toFixed(1)}" y="${(py + 14).toFixed(1)}" width="7" height="6" rx="1.5" fill="var(--foil-dark)"/><circle cx="${px.toFixed(1)}" cy="${(py + 32).toFixed(1)}" r="22" fill="transparent"/></g>`;
      }
    });
    svg.innerHTML = defs + svgS;
    const say = (t) => { tag.innerHTML = "<span></span>"; tag.firstChild.textContent = t; tag.classList.remove("pop"); void tag.offsetWidth; tag.classList.add("pop"); };
    const tap = (g) => { const k = +g.dataset.k; say(W[k % W.length]); if (!g.classList.contains("on")) { g.classList.add("on"); lit++; room.style.setProperty("--lit", lit / 12); snd("bulb", k); if (lit === 12) { room.classList.add("all"); setTimeout(() => snd("win"), 500); window.earnStar("lights"); } } else snd("bulb", k); };
    svg.querySelectorAll(".lb").forEach((g) => { g.addEventListener("click", () => tap(g)); g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tap(g); } }); });
  }

  // ===== 5. Хлопушка =====
  const cp = pageOf("cracker");
  if (cp) {
    const items = (c.cracker && c.cracker.items) || ["Предсказание: в новом году тебя ждёт то, о чём ты давно мечтала.", "Шутка: что снеговик ест на завтрак? Снежные хлопья.", "Совет: пообещай себе в январе одну маленькую радость в неделю.", "Предсказание: скоро придёт добрая новость, которую ты ждала.", "Шутка: почему ёлка не любит спорить? У неё всегда есть иголки в запасе."];
    const fan = (s) => `<path d="M${s * 0} 0" />`;
    mount(cp, `<div class="ck" id="ck"><svg class="ck-svg" viewBox="0 0 360 150" fill="none" aria-hidden="true"><defs><linearGradient id="ckb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--night-hi)"/><stop offset=".55" stop-color="var(--midnight)"/><stop offset="1" stop-color="var(--midnight-deep)"/></linearGradient><linearGradient id="ckg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="var(--foil-dark)"/><stop offset=".5" stop-color="var(--foil-light)"/><stop offset="1" stop-color="var(--foil)"/></linearGradient><pattern id="ckp" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M8 2l5 6-5 6-5-6z" stroke="var(--foil)" stroke-opacity=".5" fill="none"/></pattern></defs>
      <g class="ck-l" id="ck-l"><path d="M6 40l40 14v42L6 110q10-35 0-70z" fill="url(#ckg)" stroke="var(--foil-shadow)"/><path d="M12 48l30 9M12 60l30 5M12 84l30-5M12 96l30-9" stroke="var(--foil-dark)" stroke-opacity=".6"/><rect x="46" y="48" width="134" height="54" rx="5" fill="url(#ckb)" stroke="var(--foil-shadow)"/><rect x="46" y="48" width="134" height="54" rx="5" fill="url(#ckp)"/><rect x="62" y="48" width="9" height="54" fill="url(#ckg)"/><rect x="150" y="48" width="9" height="54" fill="url(#ckg)"/><rect x="46" y="54" width="134" height="7" rx="3" fill="#fff" fill-opacity=".14"/></g>
      <g class="ck-r" id="ck-r"><rect x="180" y="48" width="134" height="54" rx="5" fill="url(#ckb)" stroke="var(--foil-shadow)"/><rect x="180" y="48" width="134" height="54" rx="5" fill="url(#ckp)"/><rect x="201" y="48" width="9" height="54" fill="url(#ckg)"/><rect x="289" y="48" width="9" height="54" fill="url(#ckg)"/><rect x="180" y="54" width="134" height="7" rx="3" fill="#fff" fill-opacity=".14"/><path d="M314 54l40-14q-10 35 0 70l-40-14z" fill="url(#ckg)" stroke="var(--foil-shadow)"/><path d="M318 57l30-9M318 65l30-5M318 85l30 5M318 93l30 9" stroke="var(--foil-dark)" stroke-opacity=".6"/></g>
      <circle cx="180" cy="75" r="14" fill="var(--cranberry)" stroke="var(--foil)" stroke-width="1.5"/><path d="M180 66l2.6 5.6 6 .7-4.4 4 1.2 6-5.4-3-5.4 3 1.2-6-4.4-4 6-.7z" fill="var(--foil-light)"/></svg><div class="ck-flash"></div><canvas id="ck-cv" class="ck-cv"></canvas></div><p class="ck-hint" id="ck-hint">Потяни за концы в разные стороны</p><div class="cracker-slip ck-slip" id="cracker-slip" hidden></div><button type="button" class="secondary-gold-btn" id="cracker-more" hidden>Ещё одна хлопушка</button>`);
    const stage = $("ck"), L = $("ck-l"), Rr = $("ck-r"), cv = $("ck-cv"), slip = $("cracker-slip"), more = $("cracker-more"); let i = 0, popped = false, sx = null, sep = 0;
    const set = (v, ease) => { sep = v; const tr = ease ? "transform .45s var(--ease)" : "none"; L.style.transition = Rr.style.transition = tr; L.style.transform = `translate(${-v / 2}px,${-v * .05}px) rotate(${-v * .06}deg)`; Rr.style.transform = `translate(${v / 2}px,${v * .05}px) rotate(${v * .06}deg)`; stage.style.setProperty("--pull", v / 60); };
    const pop = () => {
      if (popped) return; popped = true; set(78, true); stage.classList.add("bang"); snd("pop"); setTimeout(() => snd("whistle"), 80);
      cv.width = cv.offsetWidth; cv.height = cv.offsetHeight; if (!calm()) confetti(cv, cv.width / 2, cv.height * .6, 110, 10);
      $("ck-hint").hidden = true; slip.hidden = false; slip.innerHTML = '<svg class="ck-crown" viewBox="0 0 64 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M6 34l-2-24 14 12 14-18 14 18 14-12-2 24z" fill="rgba(var(--foil-sh-rgb),.35)"/><circle cx="18" cy="22" r="2.2"/><circle cx="32" cy="14" r="2.2"/><circle cx="46" cy="22" r="2.2"/></svg><p></p>'; slip.querySelector("p").textContent = items[i % items.length];
      slip.classList.remove("show"); void slip.offsetWidth; slip.classList.add("show"); more.hidden = false; window.earnStar("cracker");
    };
    stage.addEventListener("pointerdown", (e) => { if (popped) return; sx = e.clientX; stage.setPointerCapture(e.pointerId); });
    stage.addEventListener("pointermove", (e) => { if (sx === null || popped) return; const d = Math.abs(e.clientX - sx); set(Math.min(70, d * .8)); if (d * .8 > 50) { sx = null; pop(); } });
    stage.addEventListener("pointerup", (e) => { if (sx === null || popped) { sx = null; return; } const d = Math.abs(e.clientX - sx); sx = null; if (d < 6) pop(); else set(0, true); });
    more.onclick = () => { i++; popped = false; stage.classList.remove("bang"); slip.hidden = true; more.hidden = true; $("ck-hint").hidden = false; set(0, true); stage.classList.add("again"); setTimeout(() => stage.classList.remove("again"), 700); };
  }
})();
