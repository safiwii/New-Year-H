// Ёлка из частиц: собирается ёлка, зажигаются огни, падают подарки, вспыхивает звезда, блёстками пишется поздравление.
// Вызов: TreeFX.play({ line1: "С Новым годом,", line2: "Алина", btn: "Открыть подарок", onDone: () => {} })
(() => {
  const STEP = 4;
  const calm = () => document.body.classList.contains("reduced-motion") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  let busy = false, cache = null;
  const V = (n) => getComputedStyle(document.documentElement).getPropertyValue("--" + n).trim();
  const V3 = (n) => { const h = V(n).replace("#", ""); return [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16)); };
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
  function recolor(r, g, b, pal) {
    if (pal === "midnight") return [r, g, b];
    const lum = (r + g + b) / 765;
    if (b > r + 20) { const c = V3("night-hi"); return c.map((x) => clamp(x * lum / 0.17)); }
    if (r > 150 && r - b > 50 && g > 120) { const c = V3("foil"); return c.map((x) => clamp(x * (r + g + b) / 614)); }
    if (r > g + 60) { const c = V3("cranberry"); return c.map((x) => clamp(x * r / 200)); }
    return [r, g, b];
  }

  async function sampleTree() {
    const pal = document.documentElement.dataset.palette || "midnight";
    if (cache && cache.pal === pal) return cache.pts;
    const svg = document.querySelector(".tree-outline");
    if (!svg) return [];
    const clone = svg.cloneNode(true);
    clone.setAttribute("width", 320); clone.setAttribute("height", 420);
    const img = new Image();
    await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(clone)); });
    const cv = document.createElement("canvas"); cv.width = 320; cv.height = 420;
    const x = cv.getContext("2d"); x.drawImage(img, 0, 0, 320, 420);
    const d = x.getImageData(0, 0, 320, 420).data, pts = [];
    for (let y = 0; y < 420; y += STEP) for (let xx = 0; xx < 320; xx += STEP) {
      const i = (y * 320 + xx) * 4;
      if (d[i + 3] < 120) continue;
      const r = d[i], g = d[i + 1], b = d[i + 2], k = recolor(r, g, b, pal);
      pts.push({ x: xx, y, c: `rgb(${k[0] & 0xF8},${k[1] & 0xF8},${k[2] & 0xF8})`, stage: y < 48 ? 3 : y > 384 ? 2 : r > b - 10 ? 1 : 0 });
    }
    cache = { pal, pts };
    return pts;
  }

  async function sampleText(l1, l2) {
    try { await document.fonts.load('italic 400 60px "Bodoni Moda"'); } catch (e) {}
    const cv = document.createElement("canvas"); cv.width = 320; cv.height = 110;
    const x = cv.getContext("2d"), F = '"Bodoni Moda",Georgia,serif';
    x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "alphabetic";
    const fit = (t, s) => { while (s > 14) { x.font = `italic 400 ${s}px ${F}`; if (x.measureText(t).width <= 300) break; s -= 2; } };
    fit(l1, 28); x.fillText(l1, 160, 34);
    if (l2) { fit(l2, 58); x.fillText(l2, 160, 96); }
    const d = x.getImageData(0, 0, 320, 110).data, pts = [];
    for (let y = 0; y < 110; y += 2) for (let xx = 0; xx < 320; xx += 2) if (d[(y * 320 + xx) * 4 + 3] > 130) pts.push({ x: xx, y });
    return pts;
  }

  async function play(o = {}) {
    const done = () => { busy = false; o.onDone && o.onDone(); };
    if (busy) return;
    if (calm()) return o.onDone && o.onDone();
    busy = true;
    let tree, text;
    try { [tree, text] = await Promise.all([sampleTree(), sampleText(o.line1 || "", o.line2 || "")]); } catch (e) { return done(); }
    if (!tree.length) return done();

    const box = document.createElement("div");
    box.id = "treefx";
    box.innerHTML = '<canvas></canvas><button type="button" class="treefx-btn"></button>';
    document.body.appendChild(box);
    requestAnimationFrame(() => box.classList.add("on"));
    const cv = box.querySelector("canvas"), btn = box.querySelector("button"), ctx = cv.getContext("2d");
    const W = innerWidth, H = innerHeight, dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + "px"; cv.style.height = H + "px"; ctx.scale(dpr, dpr);
    const s = Math.min((W * 0.92) / 320, (H * 0.88) / 530), ox = (W - 320 * s) / 2, oy = (H - 530 * s) / 2, base = STEP * s * 1.05;
    const R = Math.random, P = [];
    tree.forEach((p) => {
      const tx = ox + p.x * s, ty = oy + p.y * s, q = { tx, ty, c: p.c, st: p.stage, ph: R() * 6.28 };
      if (p.stage === 0) { q.delay = (1 - p.y / 420) * 2000 + R() * 250; q.dur = 900 + R() * 500; q.x0 = tx + (R() - .5) * 40 * s; q.y0 = -40 - R() * H * .5; }
      else if (p.stage === 1) { q.delay = 2800 + R() * 1500; q.dur = 600; q.x0 = tx; q.y0 = ty; q.pop = 1; q.tw = R() < .35; }
      else if (p.stage === 2) { q.delay = 4300 + R() * 500; q.dur = 800; q.x0 = tx; q.y0 = ty - 140 * s - R() * 60; }
      else { q.delay = 5600 + R() * 300; q.dur = 900; q.x0 = tx + (R() - .5) * 200 * s; q.y0 = ty + (R() - .5) * 200 * s; q.tw = 1; }
      P.push(q);
    });
    text.forEach((p) => {
      const tx = ox + p.x * s, ty = oy + (420 + 10 + p.y) * s;
      P.push({ tx, ty, c: R() < .25 ? "#fff" : V("foil"), st: 4, ph: R() * 6.28, tw: 1, delay: 6400 + R() * 700, dur: 1300, x0: tx + (R() - .5) * 80, y0: H + R() * H * .3, small: 1 });
    });
    P.sort((a, b) => (a.c < b.c ? -1 : 1));
    const hasText = text.length > 0, END = hasText ? 8600 : 6900;
    let t0 = 0, finished = false, raf = 0, chimed = false;

    const close = () => {
      if (!box.parentNode) return;
      cancelAnimationFrame(raf); box.classList.remove("on");
      setTimeout(() => { box.remove(); done(); }, 520);
    };
    btn.textContent = o.btn || "Продолжить";
    btn.onclick = close;
    box.addEventListener("click", () => { if (finished) close(); });

    function frame(now) {
      if (!t0) t0 = now;
      const t = now - t0;
      ctx.clearRect(0, 0, W, H);
      let last = "";
      for (const q of P) {
        const k = (t - q.delay) / q.dur;
        if (k <= 0) continue;
        const e = k >= 1 ? 1 : 1 - Math.pow(1 - k, 3);
        let x = q.pop ? q.tx : q.x0 + (q.tx - q.x0) * e, y = q.pop ? q.ty : q.y0 + (q.ty - q.y0) * e;
        let sz = (q.small ? base * .55 : base) * (q.pop ? .4 + 1.2 * Math.sin(Math.min(1, k) * 1.9) : 1);
        if (k >= 1 && q.tw) sz *= .55 + .85 * Math.abs(Math.sin(t / 240 + q.ph));
        if (q.c !== last) { ctx.fillStyle = q.c; last = q.c; }
        ctx.fillRect(x - sz / 2, y - sz / 2, sz, sz);
      }
      if (t > 5500) {
        if (!chimed) { chimed = true; window.soundFX && soundFX.playStarChime(); }
        const gx = ox + 160 * s, gy = oy + 22 * s, a = Math.min(1, (t - 5500) / 900) * (.5 + .1 * Math.sin(t / 400));
        const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 95 * s);
        g.addColorStop(0, `rgba(255,246,218,${a})`); g.addColorStop(1, "rgba(240,214,160,0)");
        ctx.globalCompositeOperation = "lighter"; ctx.fillStyle = g; ctx.fillRect(gx - 100 * s, gy - 100 * s, 200 * s, 200 * s); ctx.globalCompositeOperation = "source-over";
      }
      if (t > END && !finished) {
        finished = true; btn.classList.add("show");
        if (!o.final) setTimeout(close, 1600);
      }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    box.querySelector(".treefx-btn").addEventListener("pointerdown", (e) => e.stopPropagation());
    const skip = document.createElement("button");
    skip.type = "button"; skip.className = "treefx-skip"; skip.textContent = "Пропустить";
    skip.onclick = close; box.appendChild(skip);
  }

  window.TreeFX = { play };
})();

