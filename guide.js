// Снеговик-проводник из блёсток: появляется в нескольких местах с короткой фразой.
// Включается в config.js: decor: "cozy" (с проводником) или "elegant" (без него). Свои фразы: guide.phrases
(() => {
  const c = ISSUE_CONFIG, g = Object.assign({ name: "Снежок" }, c.guide || {});
  const decor = c.decor || "cozy";
  document.documentElement.dataset.decor = decor;
  if (decor !== "cozy" || g.enabled === false) return;

  const V = (n) => getComputedStyle(document.documentElement).getPropertyValue("--" + n).trim();
  const calm = () => document.body.classList.contains("reduced-motion") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const T = Object.assign({
    welcome: `Привет, ${c.heroName}! Я ${g.name}. Проведу тебя по номеру.`,
    toc: `Здесь ${STARS.rubrics} рубрик и ${STARS.total} звёзд. Найдёшь все?`,
    stars: ["Ещё одна звезда!", "Блестяще!", "Так держать!", "Звёздочка в копилке!"],
    all: "Все звёзды собраны! Дождись полуночи."
  }, g.phrases || {});

  const box = document.createElement("div");
  box.id = "guide"; box.setAttribute("aria-hidden", "true");
  box.innerHTML = '<div class="guide-bubble"></div><canvas></canvas>';
  document.body.appendChild(box);
  const bubble = box.querySelector(".guide-bubble"), cv = box.querySelector("canvas"), ctx = cv.getContext("2d");
  const dpr = Math.min(devicePixelRatio || 1, 2);
  cv.width = 120 * dpr; cv.height = 150 * dpr; ctx.scale(dpr, dpr);

  let P = null, t0 = 0, raf = 0, hideTimer = 0;
  function build() {
    const o = document.createElement("canvas"); o.width = 120; o.height = 150;
    const x = o.getContext("2d"), snow = V("paper"), shade = V("mist"), gold = V("foil"), red = V("cranberry"), navy = V("night-hi"), dark = V("midnight");
    const ball = (cx, cy, r) => {
      const gr = x.createRadialGradient(cx - r * .35, cy - r * .4, r * .1, cx, cy, r);
      gr.addColorStop(0, "#fff"); gr.addColorStop(.7, snow); gr.addColorStop(1, shade);
      x.fillStyle = gr; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
    };
    x.strokeStyle = gold; x.lineWidth = 3; x.lineCap = "round";
    x.beginPath(); x.moveTo(36, 68); x.lineTo(14, 52); x.moveTo(84, 68); x.lineTo(106, 56); x.moveTo(14, 52); x.lineTo(8, 46); x.moveTo(106, 56); x.lineTo(112, 50); x.stroke();
    ball(60, 112, 34); ball(60, 70, 26); ball(60, 38, 19);
    x.fillStyle = navy; x.fillRect(46, 6, 28, 16); x.fillRect(38, 21, 44, 5);
    x.fillStyle = gold; x.fillRect(46, 15, 28, 3); x.fillRect(38, 21, 44, 1.5);
    x.fillStyle = red; x.fillRect(40, 52, 40, 8); x.fillRect(70, 56, 8, 22);
    x.fillStyle = V("foil-shadow"); x.beginPath(); x.moveTo(60, 38); x.lineTo(81, 42); x.lineTo(60, 45); x.fill();
    x.fillStyle = dark; [[53, 33], [67, 33]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 2.3, 0, 7); x.fill(); });
    x.fillStyle = gold; [[60, 66], [60, 78], [60, 92]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 2.6, 0, 7); x.fill(); });
    const d = x.getImageData(0, 0, 120, 150).data; P = [];
    for (let y = 0; y < 150; y += 3) for (let xx = 0; xx < 120; xx += 3) {
      const i = (y * 120 + xx) * 4;
      if (d[i + 3] < 110) continue;
      P.push({ tx: xx, ty: y, c: `rgb(${d[i] & 0xF8},${d[i + 1] & 0xF8},${d[i + 2] & 0xF8})`, ph: Math.random() * 6.28 });
    }
    P.sort((a, b) => (a.c < b.c ? -1 : 1));
  }
  function assemble() {
    P.forEach((p) => { const a = Math.random() * 6.28, r = 50 + Math.random() * 80; p.x0 = p.tx + Math.cos(a) * r; p.y0 = p.ty + Math.sin(a) * r - 40; p.delay = Math.random() * 450; p.dur = 650 + Math.random() * 300; });
    t0 = 0;
  }
  function frame(now) {
    if (!t0) t0 = now;
    const t = now - t0, bob = Math.sin(now / 650) * 1.6;
    ctx.clearRect(0, 0, 120, 150);
    let last = "";
    for (const p of P) {
      const k = Math.min(1, (t - p.delay) / p.dur);
      if (k <= 0) continue;
      const e = 1 - Math.pow(1 - k, 3), s = Math.abs(Math.sin(now / 230 + p.ph));
      const x = p.x0 + (p.tx - p.x0) * e, y = p.y0 + (p.ty - p.y0) * e + bob * e;
      const bright = k >= 1 && s > .93;
      const c = bright ? "#fff" : p.c;
      if (c !== last) { ctx.fillStyle = c; last = c; }
      const sz = bright ? 4.4 : 2.7 + s * .6;
      ctx.fillRect(x - sz / 2, y - sz / 2, sz, sz);
    }
    raf = requestAnimationFrame(frame);
  }
  function say(text, ms = 4600) {
    if (calm()) return;
    if (!P) build();
    bubble.textContent = text;
    clearTimeout(hideTimer);
    if (!box.classList.contains("on")) { assemble(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
    box.classList.add("on");
    hideTimer = setTimeout(() => { box.classList.remove("on"); setTimeout(() => !box.classList.contains("on") && cancelAnimationFrame(raf), 650); }, ms);
  }
  window.Guide = { say };

  // Где он появляется: на содержании (приветствие) и за каждую звезду. На обложке его нет: там главный таймер
  let seenToc = false, lastN = document.querySelectorAll(".star-slot.earned").length;
  new MutationObserver(() => {
    const a = document.querySelector(".page.active");
    if (a && a.dataset.page === "1" && !seenToc) { seenToc = true; setTimeout(() => say(T.welcome, 3800), 500); setTimeout(() => say(T.toc, 4800), 4700); }
    const n = document.querySelectorAll(".star-slot.earned").length;
    if (n > lastN) say(n >= STARS.total ? T.all : `${T.stars[(n - 1) % T.stars.length]} ${n} из ${STARS.total}`, 3800);
    lastN = n;
  }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["class"] });
})();
