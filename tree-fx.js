// Ёлка из света: искра обводит ярусы, зажигаются гирлянды, повисают шары, появляются подарки, вспыхивает звезда, блёстки пишут поздравление.
// Вызов: TreeFX.play({ line1: "С Новым годом,", line2: "Алина", btn: "Открыть подарок", final: true, onDone: () => {} })
(() => {
  const calm = () => document.body.classList.contains("reduced-motion") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const V = (n) => getComputedStyle(document.documentElement).getPropertyValue("--" + n).trim();
  const R = Math.random, cl = (k) => Math.max(0, Math.min(1, k)), seg = (t, a, b) => cl((t - a) / (b - a));
  const outC = (k) => 1 - Math.pow(1 - k, 3), inOut = (k) => (k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
  const back = (k) => { const c1 = 2.2; return 1 + (c1 + 1) * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
  const TIERS = [[270, 376, 148, 8], [206, 330, 128, 7], [140, 262, 104, 6], [80, 190, 78, 5], [26, 120, 52, 4]];
  let busy = false;

  function tierGeo(ay, by, hw, n) {
    const cx = 160, xl = cx - hw, xr = cx + hw, st = (xr - xl) / n, tips = [];
    let d = `M${cx} ${ay} C${cx - hw * .22} ${ay + (by - ay) * .5} ${xl + hw * .18} ${by - (by - ay) * .28} ${xl} ${by}`;
    for (let i = 0; i < n; i++) { const x0 = xl + i * st, x1 = x0 + st; d += ` Q${(x0 + x1) / 2} ${by + 15} ${x1} ${by}`; tips.push([(x0 + x1) / 2, by + 7.5]); }
    d += ` C${xr - hw * .18} ${by - (by - ay) * .28} ${cx + hw * .22} ${ay + (by - ay) * .5} ${cx} ${ay} Z`;
    return { d, tips, ay, by, hw };
  }
  function sprite(color) { const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "#fff"); g.addColorStop(.18, color); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return c; }

  async function sampleText(l1, l2) {
    try { await document.fonts.load('italic 400 60px "Bodoni Moda"'); } catch (e) {}
    const cv = document.createElement("canvas"); cv.width = 340; cv.height = 120; const x = cv.getContext("2d"), F = '"Bodoni Moda",Georgia,serif';
    x.fillStyle = "#fff"; x.textAlign = "center";
    const fit = (t, s) => { while (s > 14) { x.font = `italic 400 ${s}px ${F}`; if (x.measureText(t).width <= 320) break; s -= 2; } };
    if (l1) { fit(l1, 30); x.fillText(l1, 170, 36); }
    if (l2) { fit(l2, 66); x.fillText(l2, 170, 104); }
    const d = x.getImageData(0, 0, 340, 120).data, pts = [];
    for (let y = 0; y < 120; y += 2) for (let xx = 0; xx < 340; xx += 2) if (d[(y * 340 + xx) * 4 + 3] > 130) pts.push([xx, y]);
    return pts;
  }

  async function play(o = {}) {
    const done = () => { busy = false; o.onDone && o.onDone(); };
    if (busy) return; if (calm()) return o.onDone && o.onDone();
    busy = true;
    let text = []; try { text = await sampleText(o.line1 || "", o.line2 || ""); } catch (e) {}
    const box = document.createElement("div"); box.id = "treefx";
    box.innerHTML = '<canvas></canvas><button type="button" class="treefx-btn"></button><button type="button" class="treefx-skip">Пропустить</button>';
    document.body.appendChild(box); requestAnimationFrame(() => box.classList.add("on"));
    const cv = box.querySelector("canvas"), btn = box.querySelector(".treefx-btn"), ctx = cv.getContext("2d");
    const W = innerWidth, H = innerHeight, dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + "px"; cv.style.height = H + "px";
    const s = Math.min((W * .92) / 320, (H * .86) / 540), ox = (W - 320 * s) / 2, oy = (H - 540 * s) / 2 + 6 * s;

    const GOLD = V("foil"), LIGHT = V("foil-light"), SH = V("foil-shadow"), NIGHT = V("night-hi"), DEEP = V("midnight"), CRAN = V("cranberry"), PAPER = V("paper");
    const gs = sprite(GOLD), ws = sprite("#ffffff");
    const svgNS = "http://www.w3.org/2000/svg", msvg = document.createElementNS(svgNS, "svg"); msvg.style.cssText = "position:absolute;width:0;height:0;visibility:hidden"; document.body.appendChild(msvg);
    const tiers = TIERS.map(([ay, by, hw, n], k) => {
      const g = tierGeo(ay, by, hw, n), el = document.createElementNS(svgNS, "path"); el.setAttribute("d", g.d); msvg.appendChild(el);
      const needles = []; for (let i = 0; i < 70; i++) { const y = ay + 14 + R() * (by - ay - 18), w = hw * (y - ay) / (by - ay) * .9, x = 160 + (R() * 2 - 1) * w, sg = x > 160 ? 1 : -1; needles.push([x, y, sg * (3 + R() * 4), 3 + R() * 3]); }
      return Object.assign(g, { p2: new Path2D(g.d), el, len: el.getTotalLength(), needles, t0: 450 + k * 560 });
    });
    const swags = tiers.slice(0, 3).map((t, k) => { const x0 = 160 - t.hw * .86, x2 = 160 + t.hw * .86, y0 = t.by - 22, m = Math.floor(t.hw / 11), b = []; for (let i = 1; i < m; i++) { const u = i / m; b.push([(1 - u) ** 2 * x0 + 2 * u * (1 - u) * 160 + u * u * x2, (1 - u) ** 2 * y0 + 2 * u * (1 - u) * (y0 + 52) + u * u * y0, u]); } return { x0, x2, y0, b, t0: 3500 + k * 330 }; });
    const cols = [[sprite, "#FFF6DA", "#E0B968"], [0, "#fff", "#D9CDB4"], [0, "#4A58C2", "#0B1030"], [0, "#F26B82", "#8F1E31"]];
    const balls = []; tiers.slice(0, 3).forEach((t, k) => t.tips.forEach((tp, j) => { if (j % 2) balls.push({ x: tp[0], y: tp[1], c: cols[(j + k) % 4], t0: 4500 + balls.length * 105 + R() * 60 }); }));
    const gifts = [[40, 386, 40, 30, NIGHT, GOLD], [238, 392, 34, 24, PAPER, SH], [266, 400, 22, 16, CRAN, GOLD]].map((g, i) => ({ g, t0: 5500 + i * 170 }));
    const snow = Array.from({ length: 70 }, () => ({ x: R() * W, y: R() * H, r: .6 + R() * 1.6, v: .15 + R() * .35, ph: R() * 6.28 }));
    const sparks = [], TXT = [];
    const sx = ox + 160 * s, sy = oy + 22 * s, tbx = ox + 10 * s, tby = oy + 432 * s, tsc = s * .98;
    const xs = text.map((p) => p[0]), minx = Math.min(...xs, 1e9), maxx = Math.max(...xs, -1e9);
    text.forEach(([px, py]) => { const tx = tbx + px * tsc, ty = tby + py * tsc; TXT.push({ tx, ty, cx: sx + (R() - .5) * 220, cy: (sy + ty) / 2 - 60 - R() * 90, d: 7600 + ((px - minx) / Math.max(1, maxx - minx)) * 1200 + R() * 260, du: 900 + R() * 300, ph: R() * 6.28, w: R() < .3 }); });
    const END = text.length ? 9300 : 7900;
    let t0 = 0, finished = false, raf = 0, ev = {};
    const once = (k, fn) => { if (!ev[k]) { ev[k] = 1; fn(); } };
    const snd = (n, a) => window.soundFX && soundFX.sfx(n, a);

    const close = () => { if (!box.parentNode) return; cancelAnimationFrame(raf); box.classList.remove("on"); setTimeout(() => { box.remove(); msvg.remove(); done(); }, 520); };
    btn.textContent = o.btn || "Продолжить"; btn.onclick = close; box.querySelector(".treefx-skip").onclick = close;

    function star(x, y, r, a) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const an = -Math.PI / 2 + i * Math.PI / 5, k = i % 2 ? r * .42 : r; ctx.lineTo(x + Math.cos(an) * k, y + Math.sin(an) * k); } ctx.closePath(); ctx.globalAlpha = a; ctx.fill(); }
    function glow(sp, x, y, r, a) { ctx.globalAlpha = a; ctx.drawImage(sp, x - r, y - r, r * 2, r * 2); }

    function frame(now) {
      if (!t0) t0 = now; const t = now - t0;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H); ctx.globalCompositeOperation = "lighter";
      snow.forEach((f) => { f.y += f.v; f.x += Math.sin(now / 1400 + f.ph) * .25; if (f.y > H + 4) { f.y = -4; f.x = R() * W; } ctx.globalAlpha = .5; ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill(); });
      ctx.globalCompositeOperation = "source-over";
      const fade = seg(t, 0, 600);
      // сугроб под ёлкой
      ctx.globalAlpha = .28 * fade * seg(t, 300, 1200); const gr = ctx.createRadialGradient(sx, oy + 392 * s, 0, sx, oy + 392 * s, 190 * s); gr.addColorStop(0, PAPER); gr.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = gr; ctx.save(); ctx.translate(0, oy + 392 * s); ctx.scale(1, .16); ctx.translate(0, -(oy + 392 * s)); ctx.fillRect(sx - 190 * s, oy + 392 * s - 190 * s, 380 * s, 380 * s); ctx.restore();
      ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * ox, dpr * oy);
      // ствол и горшок
      const potA = seg(t, 500, 1100); if (potA > 0) { ctx.globalAlpha = potA; ctx.fillStyle = "#8A6128"; ctx.fillRect(153, 378, 14, 20); ctx.fillStyle = CRAN; ctx.strokeStyle = GOLD; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(132, 398); ctx.lineTo(188, 398); ctx.lineTo(183, 418); ctx.lineTo(137, 418); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      // ярусы: свет обводит контур, потом проявляется хвоя
      tiers.forEach((T) => {
        const po = inOut(seg(t, T.t0, T.t0 + 950)), pf = seg(t, T.t0 + 550, T.t0 + 1250);
        if (pf > 0) { const g = ctx.createLinearGradient(0, T.ay, 0, T.by); g.addColorStop(0, NIGHT); g.addColorStop(1, DEEP); ctx.globalAlpha = pf; ctx.fillStyle = g; ctx.fill(T.p2);
          ctx.strokeStyle = GOLD; ctx.lineWidth = .8; ctx.globalAlpha = pf * .2; ctx.beginPath(); T.needles.forEach(([x, y, dx, dy]) => { ctx.moveTo(x, y); ctx.lineTo(x + dx, y + dy); }); ctx.stroke(); }
        if (po > 0) { ctx.save(); ctx.globalAlpha = 1; ctx.strokeStyle = LIGHT; ctx.lineWidth = 1.5; ctx.shadowColor = GOLD; ctx.shadowBlur = 12 * s; ctx.setLineDash([T.len * po, T.len]); ctx.stroke(T.p2); ctx.restore();
          if (po < 1) { const h = T.el.getPointAtLength(T.len * po); ctx.globalCompositeOperation = "lighter"; glow(gs, h.x, h.y, 18, 1); glow(ws, h.x, h.y, 7, 1); ctx.globalCompositeOperation = "source-over"; if (R() < .6) sparks.push({ x: ox + h.x * s, y: oy + h.y * s, vx: (R() - .5) * 1.4, vy: R() * 1.2, l: 1 }); once("s" + T.t0, () => snd("sparkle")); } }
        if (pf > .98) once("n" + T.t0, () => snd("bulb", 2 + tiers.indexOf(T) * 1.3 | 0));
      });
      // гирлянды
      swags.forEach((G) => {
        const ps = seg(t, G.t0, G.t0 + 900); if (ps <= 0) return;
        ctx.globalAlpha = .65; ctx.strokeStyle = SH; ctx.lineWidth = 1; ctx.beginPath(); for (let u = 0; u <= ps; u += .04) { const x = (1 - u) ** 2 * G.x0 + 2 * u * (1 - u) * 160 + u * u * G.x2, y = (1 - u) ** 2 * G.y0 + 2 * u * (1 - u) * (G.y0 + 52) + u * u * G.y0; u ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
        ctx.globalCompositeOperation = "lighter";
        G.b.forEach(([x, y, u], i) => { if (ps < u) return; const tw = .7 + .3 * Math.sin(now / 300 + i * 1.7 + G.t0); glow(i % 5 === 4 ? sprite_cran : gs, x, y, 11, tw * .9); glow(ws, x, y, 3.2, tw); });
        ctx.globalCompositeOperation = "source-over";
      });
      // шары
      balls.forEach((B) => {
        const k = seg(t, B.t0, B.t0 + 700); if (k <= 0) return; const sc = back(k), r = 7.4 * sc;
        ctx.globalAlpha = Math.min(1, k * 3); ctx.strokeStyle = SH; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(B.x, B.y - 7); ctx.lineTo(B.x, B.y + 6); ctx.stroke();
        const g = ctx.createRadialGradient(B.x - r * .35, B.y + 15 - r * .4, r * .1, B.x, B.y + 15, r); g.addColorStop(0, B.c[1]); g.addColorStop(1, B.c[2]); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(B.x, B.y + 15, r, 0, 7); ctx.fill();
        ctx.fillStyle = SH; ctx.fillRect(B.x - 2.5, B.y + 15 - r - 3, 5, 4);
        if (k < .6) { ctx.globalCompositeOperation = "lighter"; glow(ws, B.x, B.y + 15, 14 * (1 - k), .9 * (1 - k)); ctx.globalCompositeOperation = "source-over"; }
        once("b" + (B.t0 | 0), () => snd("bulb", 1 + ((B.t0 / 105) | 0) % 7));
      });
      // подарки
      gifts.forEach(({ g: [x, y, w, h, c, r], t0: g0 }) => {
        const k = seg(t, g0, g0 + 650); if (k <= 0) return; const sc = back(k);
        ctx.save(); ctx.translate(x + w / 2, y + h); ctx.scale(sc, sc); ctx.translate(-(x + w / 2), -(y + h)); ctx.globalAlpha = Math.min(1, k * 3);
        ctx.fillStyle = c; ctx.strokeStyle = GOLD; ctx.lineWidth = .9; ctx.fillRect(x, y, w, h); ctx.strokeRect(x, y, w, h);
        ctx.strokeStyle = r; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.moveTo(x, y + h * .38); ctx.lineTo(x + w, y + h * .38); ctx.stroke();
        ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.bezierCurveTo(x + w / 2 - 12, y - 10, x + w / 2 - 14, y, x + w / 2 - 2, y + 1); ctx.moveTo(x + w / 2, y); ctx.bezierCurveTo(x + w / 2 + 12, y - 10, x + w / 2 + 14, y, x + w / 2 + 2, y + 1); ctx.stroke(); ctx.restore();
        once("g" + g0, () => snd("jingle"));
      });
      // звезда: зажигается и вспыхивает
      const sw = seg(t, 6300, 7000), sf = seg(t, 7000, 8300);
      if (sw > 0) {
        const sc = sw < 1 ? .6 + .4 * outC(sw) : 1 + .38 * Math.sin(Math.min(1, sf) * Math.PI) + .04 * Math.sin(now / 350);
        ctx.fillStyle = sf > 0 ? LIGHT : SH; ctx.strokeStyle = GOLD;
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        if (sf > 0) { const r = 120 * outC(sf), a = Math.min(1, sf * 2) * (.55 + .1 * Math.sin(now / 400)); glow(gs, 160, 22, r, a); glow(ws, 160, 22, 38 * sc, a * .8);
          ctx.strokeStyle = LIGHT; ctx.lineWidth = .9; ctx.globalAlpha = a * .7; for (let i = 0; i < 12; i++) { const an = i * Math.PI / 6 + now / 4200, l1 = 24 * sc, l2 = (i % 2 ? 70 : 110) * outC(sf); ctx.beginPath(); ctx.moveTo(160 + Math.cos(an) * l1, 22 + Math.sin(an) * l1); ctx.lineTo(160 + Math.cos(an) * l2, 22 + Math.sin(an) * l2); ctx.stroke(); }
          ctx.globalAlpha = a * .5; ctx.beginPath(); ctx.moveTo(160 - 150 * outC(sf), 22); ctx.lineTo(160 + 150 * outC(sf), 22); ctx.stroke(); }
        ctx.restore(); star(160, 22, 20 * sc, sw < 1 ? sw : 1);
        once("star", () => { snd("win"); for (let i = 0; i < 46; i++) { const an = R() * 6.28, sp = 1.5 + R() * 4; sparks.push({ x: sx, y: sy, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp - 1, l: 1.2, g: 1 }); } });
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalCompositeOperation = "lighter";
      for (let i = sparks.length - 1; i >= 0; i--) { const p = sparks[i]; p.x += p.vx; p.y += p.vy; if (p.g) p.vy += .05; p.l -= .022; if (p.l <= 0) { sparks.splice(i, 1); continue; } glow(p.g ? gs : ws, p.x, p.y, 5 + 5 * p.l, Math.min(1, p.l)); }
      // блёстки пишут поздравление
      TXT.forEach((p) => {
        const k = (t - p.d) / p.du; if (k <= 0) return; const e = outC(Math.min(1, k)), u = 1 - e;
        const x = u * u * sx + 2 * u * e * p.cx + e * e * p.tx, y = u * u * sy + 2 * u * e * p.cy + e * e * p.ty;
        const tw = k >= 1 ? .5 + .5 * Math.abs(Math.sin(now / 230 + p.ph)) : 1; glow(p.w ? ws : gs, x, y, k >= 1 ? 1.9 + 2 * tw : 4, .5 + .5 * tw);
      });
      ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
      if (t > END && !finished) { finished = true; btn.classList.add("show"); if (!o.final) setTimeout(close, 1500); }
      raf = requestAnimationFrame(frame);
    }
    const sprite_cran = sprite(CRAN);
    box.addEventListener("click", (e) => { if (finished && !e.target.closest("button")) close(); });
    window.soundFX && soundFX.sfx("whoosh");
    raf = requestAnimationFrame(frame);
  }
  window.TreeFX = { play };
})();
