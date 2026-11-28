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
    let n = 0, down = false, last = null, done = false;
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
      x.globalCompositeOperation = "destination-out"; x.lineWidth = r * 2; x.lineCap = "round";
      x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke();
      const k = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / (r / 2)));
      for (let i = 0; i <= k; i++) mark(a[0] + ((b[0] - a[0]) * i) / k, a[1] + ((b[1] - a[1]) * i) / k);
      if (!done && n / (cols * rows) >= (o.need || .5)) { done = true; cv.classList.add("wiped"); o.onDone && o.onDone(); }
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
        const g = x.createLinearGradient(0, 0, 0, cv.height); g.addColorStop(0, V("night-hi")); g.addColorStop(1, V("midnight")); x.fillStyle = g; x.fillRect(0, 0, cv.width, cv.height);
        if (im.naturalWidth) {
          const t = document.createElement("canvas"), k = 20; t.width = Math.ceil(cv.width / k); t.height = Math.ceil(cv.height / k);
          const s = Math.max(t.width / im.naturalWidth, t.height / im.naturalHeight), tw = im.naturalWidth * s, th = im.naturalHeight * s;
          t.getContext("2d").drawImage(im, (t.width - tw) / 2, (t.height - th) / 2, tw, th);
          x.imageSmoothingEnabled = true; x.drawImage(t, 0, 0, cv.width, cv.height);
        }
        x.fillStyle = `rgba(${V("mid-rgb")},.3)`; x.fillRect(0, 0, cv.width, cv.height);
        x.fillStyle = V("foil"); x.font = `italic 26px ${F}`; x.textAlign = "center"; x.fillText("Сотри пальцем", cv.width / 2, cv.height / 2);
      };
      paint(); im.onload = paint; im.src = src(p);
      wipe(cv, { r: 28, cell: 18, need: .5, onDone: () => {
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
      for (let k = 0; k < 420; k++) { x.fillStyle = `rgba(255,255,255,${Math.random() * .35})`; x.fillRect(Math.random() * cv.width, Math.random() * cv.height, 2, 2); }
      x.strokeStyle = `rgba(${V("mid-rgb")},.35)`; x.strokeRect(8, 8, cv.width - 16, cv.height - 16);
      x.fillStyle = `rgba(${V("mid-rgb")},.7)`; x.font = `italic 28px ${F}`; x.textAlign = "center"; x.fillText("Сотри", cv.width / 2, cv.height / 2 + 9);
      wipe(cv, { r: 20, cell: 14, need: .45, onDone: () => { if (!--left) window.earnStar("scratch"); } });
    });
  });

  // 3. Колесо фортуны
  const wp = pageOf("wheel");
  if (wp && c.wheel && c.wheel.prizes) {
    const prizes = c.wheel.prizes, n = prizes.length, seg = 360 / n, cv = $("wheel-canvas"), x = cv.getContext("2d"), S = 600, KEY = "midnight_wheel";
    x.translate(S / 2, S / 2);
    prizes.forEach((p, i) => {
      const a0 = ((-90 + i * seg) * Math.PI) / 180, a1 = a0 + (seg * Math.PI) / 180;
      x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, 292, a0, a1); x.closePath();
      x.fillStyle = i % 2 ? V("midnight") : V("night-hi"); x.fill(); x.strokeStyle = V("foil-shadow"); x.lineWidth = 3; x.stroke();
      x.save(); x.rotate(a0 + (a1 - a0) / 2); x.textAlign = "right"; x.fillStyle = V("foil");
      let t = p, fs = 26; x.font = `italic ${fs}px ${F}`;
      while (x.measureText(t).width > 190 && t.length > 4) t = t.slice(0, -2);
      if (t !== p) t = t.trim() + "…";
      x.fillText(t, 262, 9); x.restore();
    });
    x.beginPath(); x.arc(0, 0, 38, 0, 7); x.fillStyle = V("foil"); x.fill(); x.lineWidth = 5; x.strokeStyle = V("midnight"); x.stroke();
    x.fillStyle = V("cranberry"); x.beginPath(); x.arc(0, 0, 14, 0, 7); x.fill();
    const btn = $("wheel-spin"), res = $("wheel-result"), once = c.wheel.once !== false;
    let rot = 0;
    const land = (idx) => { rot += 360 * 5 + ((((360 - (idx + .5) * seg) - (rot % 360)) % 360) + 360) % 360; cv.style.transform = `rotate(${rot}deg)`; };
    let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
    if (once && saved !== null && prizes[+saved]) { cv.style.transition = "none"; land(+saved); res.textContent = prizes[+saved]; btn.hidden = true; }
    btn.onclick = () => {
      const idx = Math.floor(Math.random() * n);
      btn.disabled = true; res.textContent = ""; land(idx);
      if (once) { try { localStorage.setItem(KEY, idx); } catch (e) {} }
      setTimeout(() => { res.textContent = prizes[idx]; window.earnStar("wheel"); if (once) btn.hidden = true; else { btn.disabled = false; btn.textContent = "Ещё раз"; } }, calm() ? 60 : 5200);
    };
  }

  // 4. Заиндевевшее окно на входе: протри стекло, чтобы открыть обложку
  let fired = false;
  document.addEventListener("pointerdown", (e) => {
    if (fired || c.frostIntro === false || !e.target.closest("#open-envelope-btn")) return;
    try { if (sessionStorage.getItem("midnight_frost")) return; } catch (er) {}
    fired = true;
    if (!calm()) setTimeout(frost, 2300);
  });
  function frost() {
    const box = document.createElement("div"); box.id = "frost";
    box.innerHTML = '<canvas></canvas><p class="frost-hint">Протри стекло пальцем</p><button type="button" class="frost-skip">Пропустить</button>';
    document.body.appendChild(box);
    const cv = box.querySelector("canvas"), hint = box.querySelector(".frost-hint"), x = cv.getContext("2d");
    cv.width = innerWidth; cv.height = innerHeight;
    const g = x.createLinearGradient(0, 0, 0, cv.height); g.addColorStop(0, "rgba(196,216,240,.94)"); g.addColorStop(1, "rgba(228,241,255,.97)"); x.fillStyle = g; x.fillRect(0, 0, cv.width, cv.height);
    for (let k = 0; k < 1400; k++) {
      const px = Math.random() * cv.width, py = Math.random() * cv.height, a = Math.random() * 6.28, l = 6 + Math.random() * 26;
      x.strokeStyle = `rgba(255,255,255,${.08 + Math.random() * .3})`; x.lineWidth = .6 + Math.random();
      x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke();
    }
    const e = x.createRadialGradient(cv.width / 2, cv.height / 2, cv.height * .2, cv.width / 2, cv.height / 2, cv.height * .75); e.addColorStop(0, "rgba(255,255,255,0)"); e.addColorStop(1, "rgba(255,255,255,.55)"); x.fillStyle = e; x.fillRect(0, 0, cv.width, cv.height);
    const close = () => { box.classList.add("gone"); setTimeout(() => box.remove(), 900); try { sessionStorage.setItem("midnight_frost", "1"); } catch (er) {} };
    wipe(cv, { r: 36, cell: 26, need: .5, onStart: () => hint.classList.add("hide"), onDone: close });
    box.querySelector(".frost-skip").onclick = close;
  }
})();
