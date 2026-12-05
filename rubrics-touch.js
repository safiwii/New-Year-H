// Рубрики-касания: «Сотри и угадай», «Скретч-карты», «Колесо фортуны» и заиндевевшее окно на входе
(() => {
  const c = ISSUE_CONFIG, $ = (id) => document.getElementById(id);
  const V = (n) => getComputedStyle(document.documentElement).getPropertyValue("--" + n).trim();
  const calm = () => document.body.classList.contains("reduced-motion") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const F = '"Bodoni Moda",Georgia,serif';
  const pageOf = (k) => { const p = document.querySelector(`article.page[data-module="${k}"]`); return p && !p.dataset.off ? p : null; };
  const whenOpened = (page, fn) => {
    let done = false;
    const check = () => { if (!done && page.classList.contains("active")) { done = true; fn(); } };
    new MutationObserver(check).observe(page, { attributes: true, attributeFilter: ["class"] });
    check();
  };

  // Общая «стиралка»: стирает слой пальцем и считает, сколько стёрто
  function wipe(cv, o) {
    const x = cv.getContext("2d"), w = cv.width, h = cv.height, cell = o.cell || 18, r = o.r || 26;
    const cols = Math.ceil(w / cell), rows = Math.ceil(h / cell), seen = new Uint8Array(cols * rows);
    let n = 0, down = false, last = null, done = false, lastS = 0;
    const mark = (px, py) => {
      const rr = Math.ceil(r / cell), cx = Math.floor(px / cell), cy = Math.floor(py / cell);
      for (let j = -rr; j <= rr; j++) for (let i = -rr; i <= rr; i++) {
        const a = cx + i, b = cy + j;
        if (a < 0 || b < 0 || a >= cols || b >= rows || seen[b * cols + a]) continue;
        if (Math.hypot((a + .5) * cell - px, (b + .5) * cell - py) <= r) { seen[b * cols + a] = 1; n++; }
      }
    };
    const pt = (e) => { const b = cv.getBoundingClientRect(); return [((e.clientX - b.left) * w) / b.width, ((e.clientY - b.top) * h) / b.height]; };
    const seg = (a, b) => {
      x.globalCompositeOperation = "destination-out"; x.lineWidth = r * 2; x.lineCap = "round"; if (o.soft) { x.shadowColor = "#000"; x.shadowBlur = o.soft; }
      x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); x.shadowBlur = 0; o.onMove && o.onMove(b[0], b[1]);
      const k = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / (r / 2)));
      for (let i = 0; i <= k; i++) mark(a[0] + ((b[0] - a[0]) * i) / k, a[1] + ((b[1] - a[1]) * i) / k);
      const pr = n / (cols * rows); o.onProgress && o.onProgress(pr);
      const now = performance.now(); if (now - lastS > 90) { lastS = now; window.soundFX && soundFX.sfx(o.sfx || "scratch"); }
      if (!done && pr >= (o.need || .5)) { done = true; cv.classList.add("wiped"); window.soundFX && soundFX.sfx("reveal"); o.onDone && o.onDone(); }
    };
    cv.addEventListener("pointerdown", (e) => { down = true; cv.setPointerCapture(e.pointerId); last = pt(e); seg(last, last); o.onStart && o.onStart(); });
    cv.addEventListener("pointermove", (e) => { if (!down) return; const p = pt(e); seg(last, p); last = p; });
    ["pointerup", "pointercancel"].forEach((t) => cv.addEventListener(t, () => (down = false)));
    return { finish: () => { if (!done) { done = true; cv.classList.add("wiped"); } } };
  }

  // 1. Сотри и угадай: размытое фото проявляется под пальцем
  const ep = pageOf("erase");
  if (ep) {
    const raw = c.erase && c.erase.photos && c.erase.photos.length ? c.erase.photos : (c.gallery || []).slice(0, 4);
    const src = (p) => (typeof p === "string" ? p : p.src || p.url || p.photo || p.image || ""), cap = (p) => (typeof p === "string" ? "" : p.caption || p.title || p.text || "");
    const stage = $("erase-stage"), img = $("erase-img"), dots = $("erase-dots"), next = $("erase-next");
    let i = 0;
    dots.innerHTML = raw.map(() => "<i></i>").join("");
    const show = () => {
      const p = raw[i];
      img.src = src(p); $("erase-caption").textContent = ""; next.hidden = true;
      dots.querySelectorAll("i").forEach((d, k) => d.classList.toggle("on", k <= i));
      const old = stage.querySelector("canvas"); if (old) old.remove();
      const cv = document.createElement("canvas"); cv.width = stage.offsetWidth; cv.height = stage.offsetHeight; stage.appendChild(cv);
      const x = cv.getContext("2d"), im = new Image();
      const paint = () => {
        const w0 = cv.width, h0 = cv.height;
        const g = x.createLinearGradient(0, 0, 0, h0); g.addColorStop(0, V("night-hi")); g.addColorStop(1, V("midnight")); x.fillStyle = g; x.fillRect(0, 0, w0, h0);
        if (im.naturalWidth) { x.save(); x.filter = "blur(16px)"; const s = Math.max(w0 / im.naturalWidth, h0 / im.naturalHeight) * 1.12, dw = im.naturalWidth * s, dh = im.naturalHeight * s; x.drawImage(im, (w0 - dw) / 2, (h0 - dh) / 2, dw, dh); x.restore(); }
        x.fillStyle = "rgba(226,238,252,.5)"; x.fillRect(0, 0, w0, h0);
        x.fillStyle = `rgba(${V("mid-rgb")},.14)`; x.fillRect(0, 0, w0, h0);
        for (let k = 0; k < 520; k++) { const px = Math.random() * w0, py = Math.random() * h0, a2 = Math.random() * 6.28, l = 4 + Math.random() * 16; x.strokeStyle = `rgba(255,255,255,${.06 + Math.random() * .22})`; x.lineWidth = .6 + Math.random() * .8; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a2) * l, py + Math.sin(a2) * l); x.stroke(); }
        for (let k = 0; k < 70; k++) { const px = Math.random() * w0, py = Math.random() * h0, rr = 2 + Math.random() * 6, gg = x.createRadialGradient(px - rr * .3, py - rr * .3, 0, px, py, rr); gg.addColorStop(0, "rgba(255,255,255,.75)"); gg.addColorStop(.5, "rgba(255,255,255,.18)"); gg.addColorStop(1, "rgba(255,255,255,.05)"); x.fillStyle = gg; x.beginPath(); x.arc(px, py, rr, 0, 6.28); x.fill(); x.strokeStyle = "rgba(255,255,255,.4)"; x.lineWidth = .8; x.stroke(); }
        const vg = x.createRadialGradient(w0 / 2, h0 / 2, h0 * .25, w0 / 2, h0 / 2, h0 * .75); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, `rgba(${V("mid-rgb")},.45)`); x.fillStyle = vg; x.fillRect(0, 0, w0, h0);
        x.fillStyle = V("foil-light"); x.shadowColor = "rgba(0,0,0,.6)"; x.shadowBlur = 10; x.font = `italic 28px ${F}`; x.textAlign = "center"; x.fillText("Протри окошко", w0 / 2, h0 / 2); x.shadowBlur = 0;
      };
      paint(); im.onload = paint; im.src = src(p);
      let bar = $("erase-bar"); if (!bar) { stage.insertAdjacentHTML("afterend", '<div class="erase-progress"><i id="erase-bar"></i></div>'); bar = $("erase-bar"); } bar.style.width = "0%";
      wipe(cv, { r: 30, cell: 18, need: .8, soft: 20, onMove: (px, py) => window.EraseFX && EraseFX.move(stage, px, py), sfx: "wipe", onProgress: (p) => { bar.style.width = Math.min(100, (p / .8) * 100) + "%"; }, onDone: () => {
        window.EraseFX && EraseFX.done(stage);
        $("erase-caption").textContent = cap(p);
        if (i < raw.length - 1) next.hidden = false; else window.earnStar("erase");
      } });
    };
    next.onclick = () => { i++; show(); };
    whenOpened(ep, show);
  }

  // 2. Скретч-карты: серебряный слой стирается, под ним приз
  const sp = pageOf("scratch");
  if (sp && c.scratch) whenOpened(sp, () => {
    const grid = $("scratch-grid"); let left = c.scratch.length;
    c.scratch.forEach((s) => {
      const card = document.createElement("div"); card.className = "scratch-card";
      card.innerHTML = '<div class="scratch-prize"><b></b><span></span></div>';
      card.querySelector("b").textContent = s.title; card.querySelector("span").textContent = s.note || "";
      grid.appendChild(card);
      const cv = document.createElement("canvas"); cv.className = "scratch-canvas"; cv.width = card.offsetWidth; cv.height = card.offsetHeight; card.appendChild(cv);
      const x = cv.getContext("2d"), g = x.createLinearGradient(0, 0, cv.width, cv.height);
      g.addColorStop(0, V("foil-dark")); g.addColorStop(.35, V("foil")); g.addColorStop(.5, V("foil-light")); g.addColorStop(.7, V("foil-shadow")); g.addColorStop(1, V("foil-dark"));
      x.fillStyle = g; x.fillRect(0, 0, cv.width, cv.height);
      { const hg = x.createLinearGradient(0, 0, cv.width, cv.height); [[0, "rgba(255,120,190,.16)"], [.3, "rgba(255,230,120,.12)"], [.55, "rgba(120,230,255,.18)"], [.8, "rgba(170,140,255,.16)"], [1, "rgba(255,150,150,.12)"]].forEach(([o, c2]) => hg.addColorStop(o, c2)); x.fillStyle = hg; x.fillRect(0, 0, cv.width, cv.height); }
      for (let k = 0; k < 420; k++) { x.fillStyle = `rgba(255,255,255,${Math.random() * .35})`; x.fillRect(Math.random() * cv.width, Math.random() * cv.height, 2, 2); }
      x.strokeStyle = `rgba(${V("mid-rgb")},.13)`; x.lineWidth = 1;
      for (let k = -cv.height; k < cv.width + cv.height; k += 14) { x.beginPath(); x.moveTo(k, 0); x.lineTo(k + cv.height, cv.height); x.moveTo(k, cv.height); x.lineTo(k + cv.height, 0); x.stroke(); }
      x.fillStyle = `rgba(${V("mid-rgb")},.24)`; [.13, .87].forEach((fx) => { x.save(); x.translate(cv.width * fx, cv.height / 2); for (let a = 0; a < 6; a++) { x.rotate(Math.PI / 3); x.fillRect(-1.2, -17, 2.4, 34); x.fillRect(-7, -10, 14, 2); } x.restore(); });
      x.strokeStyle = `rgba(${V("mid-rgb")},.35)`; x.strokeRect(8, 8, cv.width - 16, cv.height - 16);
      x.fillStyle = `rgba(${V("mid-rgb")},.7)`; x.font = `italic 28px ${F}`; x.textAlign = "center"; x.fillText("Сотри", cv.width / 2, cv.height / 2 + 9);
      wipe(cv, { r: 20, cell: 14, need: .7, soft: 6, sfx: "scratch", onMove: (px, py) => window.ScratchFX && ScratchFX.move(card, px, py), onDone: () => { window.ScratchFX && ScratchFX.done(card); if (!--left) window.earnStar("scratch"); } });
    });
  });

  // 4. Заиндевевшее окно на входе: протри стекло, чтобы открыть обложку
  let fired = false;
  document.addEventListener("click", (e) => {
    if (fired || c.frostIntro === false || !e.target.closest("#open-envelope-btn")) return;
    try { if (sessionStorage.getItem("midnight_frost")) return; } catch (er) {}
    fired = true;
    if (!calm()) frost();
  });
  function frost() {
    const box = document.createElement("div"); box.id = "frost";
    box.innerHTML = '<canvas></canvas><p class="frost-hint">Протри стекло пальцем</p><button type="button" class="frost-skip">Пропустить</button>';
    document.body.appendChild(box); requestAnimationFrame(() => box.classList.add("in")); window.soundFX && soundFX.sfx("whoosh");
    const cv = box.querySelector("canvas"), hint = box.querySelector(".frost-hint"), x = cv.getContext("2d");
    cv.width = innerWidth; cv.height = innerHeight;
    const g = x.createLinearGradient(0, 0, 0, cv.height); g.addColorStop(0, "rgba(196,216,240,.94)"); g.addColorStop(1, "rgba(228,241,255,.97)"); x.fillStyle = g; x.fillRect(0, 0, cv.width, cv.height);
    for (let k = 0; k < 1400; k++) {
      const px = Math.random() * cv.width, py = Math.random() * cv.height, a = Math.random() * 6.28, l = 6 + Math.random() * 26;
      x.strokeStyle = `rgba(255,255,255,${.08 + Math.random() * .3})`; x.lineWidth = .6 + Math.random();
      x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke();
    }
    const e = x.createRadialGradient(cv.width / 2, cv.height / 2, cv.height * .2, cv.width / 2, cv.height / 2, cv.height * .75); e.addColorStop(0, "rgba(255,255,255,0)"); e.addColorStop(1, "rgba(255,255,255,.55)"); x.fillStyle = e; x.fillRect(0, 0, cv.width, cv.height);
    const fern = (px, py, a, l, d) => { if (d > 4 || l < 5) return; const ex = px + Math.cos(a) * l, ey = py + Math.sin(a) * l; x.strokeStyle = `rgba(255,255,255,${.2 + d * .06})`; x.lineWidth = Math.max(.5, 2 - d * .4); x.beginPath(); x.moveTo(px, py); x.lineTo(ex, ey); x.stroke(); fern(ex, ey, a - .6, l * .62, d + 1); fern(ex, ey, a + .6, l * .62, d + 1); fern(ex, ey, a, l * .72, d + 1); };
    for (let k = 0; k < 34; k++) { const s = k % 4, W = cv.width, H = cv.height, px = s < 2 ? Math.random() * W : s === 2 ? 0 : W, py = s === 0 ? 0 : s === 1 ? H : Math.random() * H, ang = Math.atan2(H / 2 - py, W / 2 - px) + (Math.random() - .5) * .9; fern(px, py, ang, 70 + Math.random() * 70, 0); }
    const close = () => { box.classList.add("gone"); setTimeout(() => box.remove(), 900); try { sessionStorage.setItem("midnight_frost", "1"); } catch (er) {} };
    wipe(cv, { r: 40, cell: 26, need: .72, sfx: "wipe", onStart: () => hint.classList.add("hide"), onDone: close });
    box.querySelector(".frost-skip").onclick = close;
  }
})();
