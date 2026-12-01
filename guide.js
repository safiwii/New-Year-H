// Снеговик Снежок: силуэт из блёсток, живёт на странице. Машет рукой, моргает, радуется звёздам, говорит золотой подписью.
// config.js: decor: "cozy" (с проводником) или "elegant" (без); guide: { name, phrases: { welcome, toc, stars: [], all } }
(() => {
  const c = ISSUE_CONFIG, g = Object.assign({ name: "Снежок" }, c.guide || {});
  const decor = c.decor || "cozy";
  document.documentElement.dataset.decor = decor;
  if (decor !== "cozy" || g.enabled === false) return;
  const V = (n) => getComputedStyle(document.documentElement).getPropertyValue("--" + n).trim();
  const calm = () => document.body.classList.contains("reduced-motion") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const R = Math.random, cl = (k) => Math.max(0, Math.min(1, k)), outC = (k) => 1 - Math.pow(1 - k, 3);
  const T = Object.assign({
    welcome: `Привет, ${c.heroName}! Я ${g.name}. Проведу тебя по номеру.`,
    toc: `Здесь ${STARS.rubrics} рубрик и ${STARS.total} звёзд. Найдёшь все?`,
    stars: ["Ещё одна звезда!", "Блестяще!", "Так держать!", "Звёздочка в копилке!"],
    all: "Все звёзды собраны! Дождись полуночи."
  }, g.phrases || {});

  const box = document.createElement("div");
  box.id = "guide"; box.setAttribute("aria-hidden", "true");
  box.innerHTML = '<div class="guide-bubble"><span></span></div><canvas></canvas>';
  document.body.appendChild(box);
  const bubble = box.querySelector(".guide-bubble span"), cv = box.querySelector("canvas"), ctx = cv.getContext("2d");
  const dpr = Math.min(devicePixelRatio || 1, 2), CW = 160, CH = 200;
  cv.width = CW * dpr; cv.height = CH * dpr;
  const hex = (h) => { h = h.replace("#", ""); return [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16)); };
  const near = (a, b, d) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) < d;

  let P = null, born = 0, dying = 0, wave = 0, cheer = 0, blink = 0, raf = 0, hideTimer = 0, typeTimer = 0;
  const PIV = { armL: [54, 88], armR: [106, 88], tail: [100, 76], hat: [80, 34] };

  function build() {
    const o = document.createElement("canvas"); o.width = CW; o.height = CH; const x = o.getContext("2d");
    const snow = V("paper"), shade = V("mist"), gold = V("foil"), dgold = V("foil-dark"), red = V("cranberry"), navy = V("night-hi"), dark = V("midnight"), cheek = V("cranberry-hi");
    const ball = (cx, cy, r) => { const gr = x.createRadialGradient(cx - r * .38, cy - r * .42, r * .08, cx, cy, r); gr.addColorStop(0, "#fff"); gr.addColorStop(.55, snow); gr.addColorStop(1, shade); x.fillStyle = gr; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.strokeStyle = shade; x.lineWidth = 2.4; x.globalAlpha = .9; x.stroke(); x.globalAlpha = 1; };
    x.fillStyle = snow; x.globalAlpha = .75; x.beginPath(); x.ellipse(80, 192, 58, 8, 0, 0, 7); x.fill(); x.globalAlpha = 1;
    x.strokeStyle = dgold; x.lineWidth = 3.2; x.lineCap = "round";
    x.beginPath(); x.moveTo(54, 90); x.lineTo(24, 68); x.moveTo(34, 76); x.lineTo(26, 62); x.moveTo(40, 80); x.lineTo(30, 86); x.moveTo(106, 90); x.lineTo(138, 70); x.moveTo(126, 76); x.lineTo(134, 62); x.moveTo(120, 80); x.lineTo(130, 88); x.stroke();
    ball(80, 150, 40); ball(80, 94, 29); ball(80, 52, 22);
    x.fillStyle = navy; x.beginPath(); x.ellipse(80, 34, 30, 5.5, 0, 0, 7); x.fill(); x.fillRect(61, 8, 38, 26);
    x.fillStyle = gold; x.fillRect(61, 24, 38, 6); x.fillStyle = red; x.beginPath(); x.arc(94, 22, 4, 0, 7); x.fill();
    x.fillStyle = red; x.beginPath(); x.ellipse(80, 73, 29, 7.5, 0, 0, 7); x.fill(); x.fillStyle = snow; for (let i = 0; i < 5; i++) x.fillRect(58 + i * 11, 67, 4, 12);
    x.fillStyle = red; x.beginPath(); x.moveTo(98, 76); x.lineTo(112, 80); x.lineTo(108, 120); x.lineTo(96, 118); x.closePath(); x.fill(); x.fillStyle = snow; x.fillRect(99, 96, 11, 4); x.fillRect(98, 108, 10, 4);
    x.fillStyle = V("foil-shadow"); x.beginPath(); x.moveTo(80, 53); x.lineTo(104, 58); x.lineTo(80, 61); x.closePath(); x.fill();
    x.fillStyle = dark; [[72, 47], [88, 47]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 2.6, 0, 7); x.fill(); });
    x.fillStyle = cheek; x.globalAlpha = .55; [[64, 56], [96, 56]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 4.5, 0, 7); x.fill(); }); x.globalAlpha = 1;
    x.fillStyle = dark; [[70, 64], [74, 67], [80, 68.5], [86, 67], [90, 64]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 1.1, 0, 7); x.fill(); });
    x.fillStyle = gold; [[80, 100], [80, 118], [80, 136]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 3, 0, 7); x.fill(); });
    const d = x.getImageData(0, 0, CW, CH).data, cD = hex(dgold), cR = hex(red), cK = hex(dark); P = [];
    for (let y = 0; y < CH; y += 3) for (let xx = 0; xx < CW; xx += 3) {
      const i = (y * CW + xx) * 4; if (d[i + 3] < 110) continue;
      const rgb = [d[i], d[i + 1], d[i + 2]]; let grp = "body";
      if (y < 40) grp = "hat"; else if (near(rgb, cD, 70) && y > 55 && y < 98 && xx < 60) grp = "armL"; else if (near(rgb, cD, 70) && y > 55 && y < 98 && xx > 100) grp = "armR";
      else if (near(rgb, cR, 90) && y > 76 && xx > 94) grp = "tail"; else if (near(rgb, cK, 60) && y > 40 && y < 52 && xx > 66 && xx < 94) grp = "eye";
      P.push({ tx: xx + (R() - .5) * 2.4, ty: y + (R() - .5) * 2.4, c: `rgb(${rgb[0] & 0xF8},${rgb[1] & 0xF8},${rgb[2] & 0xF8})`, grp, ph: R() * 6.28, tw: R() < .18 });
    }
    P.sort((a, b) => (a.c < b.c ? -1 : 1));
  }
  const rot = (p, pv, a) => { const dx = p.tx - pv[0], dy = p.ty - pv[1], ca = Math.cos(a), sa = Math.sin(a); return [pv[0] + dx * ca - dy * sa, pv[1] + dx * sa + dy * ca]; };
  function assemble(now) { born = now; dying = 0; P.forEach((p) => { const a = R() * 6.28, r = 60 + R() * 90; p.x0 = p.tx + Math.cos(a) * r; p.y0 = p.ty + Math.sin(a) * r - 50; p.delay = (1 - p.ty / CH) * 220 + R() * 450; p.dur = 700 + R() * 350; }); }

  function frame(now) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, CW, CH);
    const t = now - born, bob = Math.sin(now / 650) * 1.5, jump = now < cheer ? -Math.abs(Math.sin((cheer - now) / 120)) * 9 : 0;
    const wv = now < wave ? -.95 + Math.sin(now / 95) * .4 : Math.sin(now / 1500) * .04, up = now < cheer;
    const ang = { armR: up ? -1.05 + Math.sin(now / 110) * .25 : wv, armL: up ? 1.05 - Math.sin(now / 110) * .25 : Math.sin(now / 1100) * .05, tail: Math.sin(now / 480) * .13, hat: Math.sin(now / 1700) * .03 };
    if (!blink && R() < .005) blink = now + 150; const blinking = now < blink;
    let last = "";
    for (const p of P) {
      if (p.grp === "eye" && blinking) continue;
      let k = cl((t - p.delay) / p.dur), e = outC(k), a = 1;
      if (dying) { const dk = cl((now - dying) / 750); if (dk >= 1) continue; e = 1; a = 1 - dk; }
      let x = p.tx, y = p.ty; if (PIV[p.grp]) [x, y] = rot(p, PIV[p.grp], ang[p.grp]);
      x = p.x0 + (x - p.x0) * e; y = p.y0 + (y - p.y0) * e + bob * e + jump * e; if (dying) y -= (1 - a) * 40;
      const s = Math.abs(Math.sin(now / 210 + p.ph)), bright = p.tw && k >= 1 && s > .9, sz = (bright ? 4.8 : 1.9 + (p.ph % 1) * 1.5 + (p.tw ? s * .8 : 0)) * (dying ? a : 1);
      ctx.globalAlpha = k >= 1 ? a : e; const col = bright ? "#fff" : p.c; if (col !== last) { ctx.fillStyle = col; last = col; }
      ctx.fillRect(x - sz / 2, y - sz / 2, sz, sz);
    }
    ctx.globalAlpha = 1; raf = requestAnimationFrame(frame);
  }
  function type(text) { clearInterval(typeTimer); let i = 0; bubble.textContent = ""; typeTimer = setInterval(() => { bubble.textContent = text.slice(0, ++i); if (i >= text.length) clearInterval(typeTimer); }, 26); }
  function say(text, ms = 4600) {
    if (calm()) return; if (!P) build();
    clearTimeout(hideTimer);
    if (!box.classList.contains("on")) { assemble(performance.now()); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); setTimeout(() => (wave = performance.now() + 1500), 1100); window.soundFX && soundFX.sfx("jingle"); }
    box.classList.add("on"); type(text);
    hideTimer = setTimeout(() => { dying = performance.now(); box.classList.remove("on"); setTimeout(() => !box.classList.contains("on") && cancelAnimationFrame(raf), 900); }, ms);
  }
  window.Guide = { say, cheer: () => (cheer = performance.now() + 1400) };

  let seenToc = false, lastN = document.querySelectorAll(".star-slot.earned").length;
  new MutationObserver(() => {
    const a = document.querySelector(".page.active");
    if (a && a.dataset.page === "1" && !seenToc) { seenToc = true; setTimeout(() => say(T.welcome, 3800), 500); setTimeout(() => say(T.toc, 4800), 4700); }
    const n = document.querySelectorAll(".star-slot.earned").length;
    if (n > lastN) { cheer = performance.now() + 1400; say(n >= STARS.total ? T.all : `${T.stars[(n - 1) % T.stars.length]} ${n} из ${STARS.total}`, 3800); }
    lastN = n;
  }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["class"] });
})();
