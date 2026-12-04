// Вход: QR-код распадается на пылинки, пылинки растят ёлку (ярусы, гирлянды, шары, подарки, звезда), складывается надпись.
// Дальше иней на стекле со звуком, стирание пальцем и конверт. После обложки: кнопка «Начать» и блестящая загрузка.
// Отключить вход: откройте сайт с «?skip» в конце адреса. При включённом «меньше движения» вход пропускается сам.
(() => {
  window.__introOK = 1;
  const html = document.documentElement, root = document.getElementById("intro");
  const V = (n) => getComputedStyle(html).getPropertyValue("--" + n).trim();
  const R = Math.random, cl = (k) => Math.max(0, Math.min(1, k)), out = (k) => 1 - Math.pow(1 - k, 3), io = (k) => (k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
  const snd = (n, a) => window.soundFX && soundFX.sfx && soundFX.sfx(n, a);
  const skip = /[?&]skip\b/.test(location.search) || matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Обложка: одна кнопка «Начать» и загрузка ---------- */
  (function cover() {
    const body = document.body, book = document.getElementById("magazine-book") || body;
    const upd = () => { const a = document.querySelector("article.page.active"); body.classList.toggle("on-cover", !!a && a.dataset.page === "0"); };
    new MutationObserver(upd).observe(book, { subtree: true, attributes: true, attributeFilter: ["class"] }); upd();
    let pass = false;
    document.addEventListener("click", (e) => {
      const b = e.target.closest("#next-page-btn");
      if (!b || pass || !body.classList.contains("on-cover")) return;
      e.preventDefault(); e.stopImmediatePropagation();
      load(() => { pass = true; b.click(); pass = false; });
    }, true);
    function load(go) {
      const L = document.createElement("div"); L.id = "loader";
      L.innerHTML = '<svg class="ld-star" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4l5.6 13.4L44 19l-11 9.6L36.4 43 24 35.6 11.6 43 15 28.6 4 19l14.4-1.6z"/></svg><p class="ld-t">Расправляем страницы</p><div class="ld-bar"><i></i></div>';
      document.body.appendChild(L); requestAnimationFrame(() => L.classList.add("on"));
      const T = ["Расправляем страницы", "Зажигаем гирлянды", "Запечатываем сюрпризы", "Почти готово"], fill = L.querySelector("i"), txt = L.querySelector(".ld-t"), bar = L.querySelector(".ld-bar"), D = 3400, t0 = performance.now();
      snd("whoosh");
      (function step(now) {
        const p = Math.min(1, (now - t0) / D), e = p < .75 ? p * 1.1 : .825 + (p - .75) * .7;
        fill.style.width = Math.min(100, e * 100) + "%"; txt.textContent = T[Math.min(3, Math.floor(p * 4))];
        if (R() < .55) { const s = document.createElement("b"); s.className = "ld-sp"; s.style.left = Math.min(100, e * 100) + "%"; s.style.setProperty("--dx", (R() * 30 - 15) + "px"); bar.appendChild(s); setTimeout(() => s.remove(), 900); }
        if (p < 1) requestAnimationFrame(step);
        else { go(); window.soundFX && soundFX.playPageFlip(); L.classList.add("off"); setTimeout(() => L.remove(), 800); }
      })(t0);
    }
  })();

  const C = ISSUE_CONFIG; C.frostIntro = false; // старый иней из rubrics-touch.js больше не нужен: его заменил вход
  if (!root || skip) { html.classList.remove("js-intro"); root && root.remove(); return; }

  /* ---------- Вход ---------- */
  const W = innerWidth, H = innerHeight, dpr = Math.min(devicePixelRatio || 1, 2);
  root.innerHTML = '<canvas id="in-cv"></canvas><p class="in-hint" id="in-hint">Коснитесь кода</p>' +
    '<button type="button" class="in-flake" id="in-flake" hidden><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M24 4v40M6.7 14l34.6 20M6.7 34l34.6-20M24 11l-5-5M24 11l5-5M24 37l-5 5M24 37l5 5"/></svg><span>Дохни на стекло</span></button>' +
    '<canvas id="in-frost" hidden></canvas><button type="button" class="in-skip" id="in-skip">Пропустить</button>';
  const cv = root.querySelector("#in-cv"), ctx = cv.getContext("2d"), hint = root.querySelector("#in-hint"), flake = root.querySelector("#in-flake");
  cv.width = W * dpr; cv.height = H * dpr;
  const close = () => { html.classList.remove("js-intro"); root.remove(); };
  root.querySelector("#in-skip").onclick = (e) => { e.stopPropagation(); close(); };

  // QR-код на 25 модулей: настоящие угловые метки и выравнивающий квадрат, остальное по имени героини
  const N = 25, M = Array.from({ length: N }, () => Array(N).fill(0)), F = Array.from({ length: N }, () => Array(N).fill(0));
  let sd = 7; for (const ch of String(C.heroName || "A")) sd = (sd * 31 + ch.charCodeAt(0)) % 2147483647 || 7;
  const sr = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const finder = (x, y) => { for (let j = -1; j <= 7; j++) for (let i = -1; i <= 7; i++) { const a = x + i, b = y + j; if (a < 0 || b < 0 || a >= N || b >= N) continue; F[b][a] = 1; M[b][a] = i >= 0 && i < 7 && j >= 0 && j < 7 && (i === 0 || i === 6 || j === 0 || j === 6 || (i >= 2 && i <= 4 && j >= 2 && j <= 4)) ? 1 : 0; } };
  finder(0, 0); finder(N - 7, 0); finder(0, N - 7);
  for (let i = 8; i < N - 8; i++) { F[6][i] = F[i][6] = 1; M[6][i] = M[i][6] = i % 2 ? 0 : 1; }
  for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { F[18 + j][18 + i] = 1; M[18 + j][18 + i] = Math.max(Math.abs(i), Math.abs(j)) === 1 ? 0 : 1; }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!F[y][x]) M[y][x] = sr() < .5 ? 1 : 0;
  const qs = Math.min(W * .66, H * .44), cell = qs / N, qx0 = (W - qs) / 2, qy0 = H * .44 - qs / 2, mods = [];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (M[y][x]) mods.push([qx0 + x * cell, qy0 + y * cell]);

  // Цели пылинок: фигуры рисуются на скрытом холсте и разбираются на точки
  const DW = 320, DH = 480, s = Math.min(W * .94 / DW, H * .8 / DH), tx0 = (W - DW * s) / 2, ty0 = H * .05, SS = 2;
  const oc = document.createElement("canvas"); oc.width = DW * SS; oc.height = DH * SS;
  const ox = oc.getContext("2d", { willReadFrequently: true });
  const sample = (draw, n) => {
    ox.setTransform(1, 0, 0, 1, 0, 0); ox.clearRect(0, 0, oc.width, oc.height); ox.setTransform(SS, 0, 0, SS, 0, 0); ox.fillStyle = ox.strokeStyle = "#fff"; draw(ox);
    const d = ox.getImageData(0, 0, oc.width, oc.height).data, p = [];
    for (let y = 0; y < oc.height; y += 2) for (let x = 0; x < oc.width; x += 2) if (d[(y * oc.width + x) * 4 + 3] > 128) p.push([x / SS, y / SS]);
    for (let i = p.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
    return p.slice(0, n);
  };
  const TIERS = [[270, 376, 148, 8], [206, 330, 128, 7], [140, 262, 104, 6], [80, 190, 78, 5], [26, 120, 52, 4]];
  const geo = ([ay, by, hw, n]) => {
    const cx = 160, xl = cx - hw, xr = cx + hw, st = (xr - xl) / n, tips = []; let d = `M${cx} ${ay} C${cx - hw * .22} ${ay + (by - ay) * .5} ${xl + hw * .18} ${by - (by - ay) * .28} ${xl} ${by}`;
    for (let i = 0; i < n; i++) { const x0 = xl + i * st, x1 = x0 + st; d += ` Q${(x0 + x1) / 2} ${by + 15} ${x1} ${by}`; tips.push([(x0 + x1) / 2, by + 7.5]); }
    d += ` C${xr - hw * .18} ${by - (by - ay) * .28} ${cx + hw * .22} ${ay + (by - ay) * .5} ${cx} ${ay} Z`; return { p: new Path2D(d), tips, ay, by, hw };
  };
  const COL = [V("foil-light"), V("foil"), V("mist"), V("paper"), V("cranberry-hi"), V("foil-dark"), V("foil-shadow")];
  const P = [], pick = (a) => a[Math.floor(R() * a.length)];
  const add = (pts, cols, delay, dur, br) => pts.forEach(([x, y]) => P.push({ tx: tx0 + x * s, ty: ty0 + y * s, ci: pick(cols), d: delay(x, y), du: dur + R() * 450, br: br || 0, sz: 1.2 + R() * 1.4, ph: R() * 6.28 }));
  const grow = (x, y) => 1700 + ((398 - y) / 372) * 2600 + R() * 250;
  const GT = TIERS.map(geo);
  GT.forEach((t, i) => { add(sample((c) => c.fill(t.p), [380, 330, 260, 190, 120][i]), [1, 2, 3, 0, 1], grow, 1100); add(sample((c) => { c.lineWidth = 5; c.stroke(t.p); }, 130), [0, 3, 0], grow, 1100, 1); });
  add(sample((c) => c.fillRect(153, 378, 14, 20), 50), [5, 6], grow, 900);
  GT.slice(0, 3).forEach((t) => { const x0 = 160 - t.hw * .86, x2 = 160 + t.hw * .86, y0 = t.by - 22; add(sample((c) => { c.lineWidth = 3.2; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(160, y0 + 52, x2, y0); c.stroke(); }, 110), [0, 3, 6], (x, y) => 4300 + ((y - 26) / 372) * 1400 + R() * 200, 900, 1); });
  const balls = []; GT.slice(0, 3).forEach((t) => t.tips.forEach((tp, j) => j % 2 && balls.push([tp[0], tp[1] + 15])));
  balls.forEach((b, i) => add(sample((c) => { c.beginPath(); c.arc(b[0], b[1], 7.4, 0, 7); c.fill(); }, 36), [[4, 1], [1, 3], [3, 4], [2, 1]][i % 4], () => 5300 + i * 110 + R() * 80, 800, 1));
  [[40, 386, 40, 30, 90, [4]], [238, 392, 34, 24, 70, [0]], [266, 400, 22, 16, 40, [2]]].forEach(([x, y, w, h, n, c], i) => {
    add(sample((cc) => cc.fillRect(x, y, w, h), n), c, () => 6500 + i * 260 + R() * 200, 800);
    add(sample((cc) => { cc.lineWidth = 3; cc.beginPath(); cc.moveTo(x + w / 2, y); cc.lineTo(x + w / 2, y + h); cc.moveTo(x, y + h * .4); cc.lineTo(x + w, y + h * .4); cc.stroke(); }, 34), [1], () => 6700 + i * 260, 800);
  });
  const starPts = sample((c) => { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, k = i % 2 ? 8.4 : 20; c.lineTo(160 + Math.cos(a) * k, 22 + Math.sin(a) * k); } c.closePath(); c.fill(); }, 170);
  add(starPts, [0, 3], () => 7300 + R() * 400, 900, 2);
  const fontsReady = (document.fonts && document.fonts.load ? Promise.race([document.fonts.load('italic 500 40px "Alegreya"'), new Promise((r) => setTimeout(r, 900))]) : Promise.resolve()).catch(() => {});
  let ready = false, tapped = false, t0 = 0, frostOn = false;
  fontsReady.then(() => {
    const F = '"Alegreya","Prata",Georgia,serif', lines = [["С Новым годом,", 24, 436], [C.heroName || "", 46, 476]];
    const tp = sample((c) => { c.textAlign = "center"; lines.forEach(([t, z, y]) => { while (z > 14) { c.font = `italic 500 ${z}px ${F}`; if (c.measureText(t).width <= 300) break; z -= 2; } c.fillText(t, 160, y); }); }, 860);
    const xs = tp.map((p) => p[0]), a = Math.min(...xs), b = Math.max(...xs);
    add(tp, [0, 1, 0, 3], (x) => 8300 + ((x - a) / Math.max(1, b - a)) * 1500 + R() * 200, 1000, 1);
    for (let i = P.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [P[i], P[j]] = [P[j], P[i]]; }
    P.forEach((p, i) => { const m = mods[i % mods.length]; p.qx = m[0] + R() * cell; p.qy = m[1] + R() * cell; p.ux = p.tx + (R() - .5) * 46; p.uy = -10 - R() * H * .12; });
    ready = true;
  });

  const EV = [[700, "whoosh"], [2000, "sparkle"], [2700, "sparkle"], [3400, "sparkle"], [4400, "bulb", 2], [4900, "bulb", 4], [5400, "bulb", 1], [5900, "bulb", 3], [6500, "jingle"], [7500, "win"], [9400, "reveal"]], fired = {};
  const rain = Array.from({ length: 46 }, () => ({ x: R() * W, y: R() * H, v: .25 + R() * .5, ph: R() * 6.28 }));
  const glow = (() => { const g = document.createElement("canvas"); g.width = g.height = 64; const x = g.getContext("2d"), r = x.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "#fff"); r.addColorStop(.2, COL[0]); r.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = r; x.fillRect(0, 0, 64, 64); return g; })();
  const sx = tx0 + 160 * s, sy = ty0 + 22 * s;
  let raf = 0;
  function frame(now) {
    if (!root.isConnected) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    if (ready) {
      const t = tapped ? now - t0 : -1, br = [];
      // пока не нажали: код дышит и мерцает; после нажатия: дрожит и распадается
      const sh = t < 0 ? 0 : cl((t - 500) / 1400) * 2.6;
      for (const p of P) {
        const u = t < 0 ? -1 : (t - p.d) / p.du; let x, y;
        if (u <= 0) { x = p.qx + (R() - .5) * sh; y = p.qy + (R() - .5) * sh; }
        else if (u < .38) { const k = io(u / .38); x = p.qx + (p.ux - p.qx) * k + Math.sin(k * 6.28 + p.ph) * 16 * (1 - k); y = p.qy + (p.uy - p.qy) * k; }
        else { const k = out(cl((u - .38) / .62)); x = p.ux + (p.tx - p.ux) * k; y = p.uy + (p.ty - p.uy) * k; }
        p.x = x; p.y = y; p.u = u;
      }
      COL.forEach((c, ci) => {
        ctx.fillStyle = c;
        for (const p of P) { if (p.ci !== ci) continue; let z = p.sz; if (p.u >= 1) z *= .85 + .5 * Math.abs(Math.sin(now / 260 + p.ph)); else if (p.u < 0) z *= .9 + .3 * Math.sin(now / 500 + p.ph); ctx.fillRect(p.x - z / 2, p.y - z / 2, z, z); if (p.br && p.u >= 1 && Math.sin(now / 340 + p.ph * 3) > .93) br.push(p); }
      });
      ctx.fillStyle = "#fff"; for (const p of br) { const l = p.br === 2 ? 7 : 4.5; ctx.fillRect(p.x - l, p.y - .5, l * 2, 1); ctx.fillRect(p.x - .5, p.y - l, 1, l * 2); }
      if (t > 7500) { const k = cl((t - 7500) / 1200), pl = .75 + .25 * Math.sin(now / 380); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = k * pl * .85; ctx.drawImage(glow, sx - 70, sy - 70, 140, 140); ctx.globalAlpha = k * .5; ctx.strokeStyle = COL[0]; ctx.lineWidth = .8; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + now / 5000, l = (i % 2 ? 40 : 70) * k; ctx.beginPath(); ctx.moveTo(sx + Math.cos(a) * 20, sy + Math.sin(a) * 20); ctx.lineTo(sx + Math.cos(a) * l, sy + Math.sin(a) * l); ctx.stroke(); } ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"; }
      if (t > 3000) { ctx.fillStyle = COL[0]; rain.forEach((r) => { r.y += r.v; if (r.y > H) { r.y = -4; r.x = tx0 + R() * DW * s; } ctx.globalAlpha = .25 + .6 * Math.abs(Math.sin(now / 300 + r.ph)); ctx.fillRect(r.x, r.y, 1.4, 1.4); }); ctx.globalAlpha = 1; }
      if (tapped) { EV.forEach((e, i) => { if (!fired[i] && t >= e[0]) { fired[i] = 1; snd(e[1], e[2]); } }); if (t > 10800 && flake.hidden && !frostOn) { flake.hidden = false; flake.classList.add("in"); } }
    }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  root.addEventListener("pointerdown", (e) => {
    if (tapped || !ready || e.target.closest("button")) return;
    tapped = true; t0 = performance.now(); hint.classList.add("gone"); root.classList.add("go");
    window.soundFX && soundFX.init && soundFX.init();
  });

  /* ---------- Иней: растёт от краёв, потрескивает, стирается пальцем ---------- */
  flake.onclick = () => {
    frostOn = true; flake.hidden = true; const fc = root.querySelector("#in-frost"), x = fc.getContext("2d"); fc.hidden = false; fc.width = W * dpr; fc.height = H * dpr;
    const veil = document.createElement("canvas"); veil.width = W * dpr; veil.height = H * dpr; const v = veil.getContext("2d"); v.scale(dpr, dpr);
    const g = v.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#EEF5FF"); g.addColorStop(1, "#DCE9F8"); v.fillStyle = g; v.fillRect(0, 0, W, H);
    v.globalAlpha = .34; v.fillStyle = COL[2]; v.fillRect(0, 0, W, H); v.globalAlpha = 1;
    for (let i = 0; i < 1300; i++) { const px = R() * W, py = R() * H, a = R() * 6.28, l = 5 + R() * 24; v.strokeStyle = `rgba(255,255,255,${.1 + R() * .35})`; v.lineWidth = .6 + R(); v.beginPath(); v.moveTo(px, py); v.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); v.stroke(); }
    const seg = [];
    const fern = (px, py, a, l, d, t) => { if (d > 4 || l < 6) return; const ex = px + Math.cos(a) * l, ey = py + Math.sin(a) * l, tt = t + l / 900; seg.push([px, py, ex, ey, tt, Math.max(.5, 2.2 - d * .45), .35 + d * .1]); [-.62, .62, 0].forEach((o, k) => fern(ex, ey, a + o, l * (k === 2 ? .74 : .6), d + 1, tt + .03)); };
    for (let k = 0; k < 40; k++) { const e = k % 4, px = e < 2 ? R() * W : e === 2 ? 0 : W, py = e === 0 ? 0 : e === 1 ? H : R() * H; fern(px, py, Math.atan2(H / 2 - py, W / 2 - px) + (R() - .5) * 1, 60 + R() * 80, 0, R() * .3); }
    seg.sort((a, b) => a[4] - b[4]);
    const fx = document.createElement("canvas"); fx.width = W * dpr; fx.height = H * dpr; const f = fx.getContext("2d"); f.scale(dpr, dpr); f.lineCap = "round";
    window.soundFX && !soundFX.muted && (() => { soundFX.init(); const c = soundFX.ctx, t = c.currentTime, b = c.createBuffer(1, c.sampleRate * 2.8, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = R() * 2 - 1;
      const sN = c.createBufferSource(), fl = c.createBiquadFilter(), ga = c.createGain(); sN.buffer = b; fl.type = "bandpass"; fl.Q.value = 1.4; fl.frequency.setValueAtTime(7500, t); fl.frequency.exponentialRampToValueAtTime(2200, t + 2.6);
      ga.gain.setValueAtTime(.0001, t); ga.gain.linearRampToValueAtTime(.09, t + .5); ga.gain.exponentialRampToValueAtTime(.0001, t + 2.7); sN.connect(fl); fl.connect(ga); ga.connect(c.destination); sN.start(t);
      for (let i = 0; i < 22; i++) { const at = t + R() * 2.4, o = c.createOscillator(), og = c.createGain(); o.frequency.value = 3200 + R() * 4200; og.gain.setValueAtTime(0, at); og.gain.linearRampToValueAtTime(.028, at + .004); og.gain.exponentialRampToValueAtTime(.0001, at + .35 + R() * .4); o.connect(og); og.connect(c.destination); o.start(at); o.stop(at + .8); } })();
    const T0 = performance.now(), GROW = 2800, maxR = Math.hypot(W, H) / 2; let si = 0;
    (function grow(now) {
      const e = cl((now - T0) / GROW), k = out(e);
      while (si < seg.length && seg[si][4] <= e * 1.15) { const q = seg[si++]; f.strokeStyle = `rgba(255,255,255,${q[6]})`; f.lineWidth = q[5]; f.beginPath(); f.moveTo(q[0], q[1]); f.lineTo(q[2], q[3]); f.stroke(); }
      x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, fc.width, fc.height); x.globalAlpha = cl(k * 1.15); x.drawImage(veil, 0, 0); x.globalAlpha = 1;
      if (e < 1) { const r = (1 - cl(e * 1.1)) * maxR, gr = x.createRadialGradient(fc.width / 2, fc.height / 2, 0, fc.width / 2, fc.height / 2, Math.max(1, r * dpr)); gr.addColorStop(0, "rgba(0,0,0,1)"); gr.addColorStop(.7, "rgba(0,0,0,1)"); gr.addColorStop(1, "rgba(0,0,0,0)"); x.globalCompositeOperation = "destination-out"; x.fillStyle = gr; x.fillRect(0, 0, fc.width, fc.height); x.globalCompositeOperation = "source-over"; }
      x.drawImage(fx, 0, 0);
      if (e > .82 && !root.classList.contains("thaw")) root.classList.add("thaw");
      if (e < 1) return requestAnimationFrame(grow);
      cancelAnimationFrame(raf); cv.remove(); hint.textContent = "Протри стекло пальцем"; hint.className = "in-hint on-frost"; wipe(fc, x);
    })(T0);
  };

  function wipe(fc, x) {
    const cs = 22, cols = Math.ceil(W / cs), rows = Math.ceil(H / cs), seen = new Uint8Array(cols * rows); let n = 0, down = false, last = null, done = false;
    const mark = (px, py) => { const r = 2; const cx = Math.floor(px / cs), cy = Math.floor(py / cs); for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const a = cx + i, b = cy + j; if (a < 0 || b < 0 || a >= cols || b >= rows || seen[b * cols + a]) continue; seen[b * cols + a] = 1; n++; } };
    const seg = (a, b) => { x.globalCompositeOperation = "destination-out"; x.lineWidth = 70 * dpr; x.lineCap = "round"; x.beginPath(); x.moveTo(a[0] * dpr, a[1] * dpr); x.lineTo(b[0] * dpr, b[1] * dpr); x.stroke(); x.globalCompositeOperation = "source-over"; const k = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 20)); for (let i = 0; i <= k; i++) mark(a[0] + (b[0] - a[0]) * i / k, a[1] + (b[1] - a[1]) * i / k); snd("wipe"); hint.classList.add("gone");
      if (!done && n / (cols * rows) > .55) { done = true; snd("reveal"); root.classList.add("out"); setTimeout(close, 950); } };
    const pt = (e) => [e.clientX, e.clientY];
    fc.addEventListener("pointerdown", (e) => { down = true; fc.setPointerCapture(e.pointerId); last = pt(e); seg(last, last); });
    fc.addEventListener("pointermove", (e) => { if (!down) return; const p = pt(e); seg(last, p); last = p; });
    ["pointerup", "pointercancel"].forEach((t) => fc.addEventListener(t, () => (down = false)));
  }
})();
