// Логика рубрик каталога: снежный шар, бенгальский огонь, гирлянда желаний, хлопушка, карты судьбы.
// Тексты можно заменить в config.js (блоки snowglobe, sparkler, lights, cracker, fate), иначе берутся эти.
(() => {
  const c = ISSUE_CONFIG, $ = (id) => document.getElementById(id);
  const V = (n) => getComputedStyle(document.documentElement).getPropertyValue("--" + n).trim();
  const calm = () => document.body.classList.contains("reduced-motion") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pageOf = (k) => { const p = document.querySelector(`article.page[data-module="${k}"]`); return p && !p.dataset.off ? p : null; };
  const whenOpened = (page, fn) => { let d = false; const f = () => { if (!d && page.classList.contains("active")) { d = true; fn(); } }; new MutationObserver(f).observe(page, { attributes: true, attributeFilter: ["class"] }); f(); };
  const R = Math.random;

  // 1. Снежный шар
  const gp = pageOf("snowglobe");
  if (gp) whenOpened(gp, () => {
    const g = Object.assign({ caption: "Маленький зимний мир. Встряхни его, и снег закружится заново." }, c.snowglobe);
    $("globe-cap").textContent = g.caption;
    const cv = $("globe-canvas"), x = cv.getContext("2d"), fl = Array.from({ length: 150 }, () => ({ x: R() * 300, y: R() * 300, r: .8 + R() * 2.1, vx: 0, vy: R(), ph: R() * 6.28 }));
    let earned = false, last = null;
    const shake = (k) => { fl.forEach((f) => { f.vx += (R() - .5) * k; f.vy -= R() * k * .6; }); if (!earned && k > 5) { earned = true; setTimeout(() => window.earnStar("snowglobe"), 1400); } };
    $("globe-shake").onclick = () => shake(11);
    const gl = $("globe");
    gl.addEventListener("pointermove", (e) => { if (last) { const v = Math.hypot(e.clientX - last[0], e.clientY - last[1]); if (v > 14) shake(Math.min(9, v / 5)); } last = [e.clientX, e.clientY]; });
    gl.addEventListener("pointerleave", () => (last = null));
    window.addEventListener("devicemotion", (e) => { const a = e.accelerationIncludingGravity; if (a && Math.abs(a.x || 0) + Math.abs(a.y || 0) > 28) shake(10); });
    const scene = () => {
      const sky = x.createRadialGradient(150, 100, 20, 150, 150, 190); sky.addColorStop(0, V("night-hi")); sky.addColorStop(1, V("midnight-deep")); x.fillStyle = sky; x.fillRect(0, 0, 300, 300);
      x.fillStyle = V("foil-light"); x.beginPath(); x.arc(226, 68, 15, 0, 7); x.fill();
      x.fillStyle = `rgba(${V("foil-rgb")},.6)`; [[40, 50], [90, 30], [150, 60], [260, 120], [70, 110]].forEach(([a, b]) => x.fillRect(a, b, 2, 2));
      x.fillStyle = V("paper"); x.beginPath(); x.ellipse(150, 330, 230, 112, 0, 0, 7); x.fill();
      [[88, 236, 22], [214, 240, 26], [248, 250, 16]].forEach(([tx, ty, s]) => { x.fillStyle = V("night-hi"); x.strokeStyle = V("foil"); x.lineWidth = 1; for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(tx, ty - s * 1.6 + k * s * .6); x.lineTo(tx - s * (.55 + k * .25), ty - s * .4 + k * s * .6); x.lineTo(tx + s * (.55 + k * .25), ty - s * .4 + k * s * .6); x.closePath(); x.fill(); x.stroke(); } });
      x.fillStyle = V("paper"); x.strokeStyle = V("foil"); x.fillRect(130, 214, 44, 30); x.fillStyle = V("cranberry"); x.beginPath(); x.moveTo(124, 214); x.lineTo(152, 192); x.lineTo(180, 214); x.closePath(); x.fill(); x.fillStyle = V("foil-light"); x.fillRect(146, 224, 12, 12);
    };
    const loop = () => {
      scene(); x.fillStyle = "#fff";
      fl.forEach((f) => {
        f.vx += (Math.sin(performance.now() / 900 + f.ph) * .12 - f.vx) * .03; f.vy += (.3 + f.r * .12 - f.vy) * .03; f.x += f.vx; f.y += f.vy;
        if (f.y > 304) { f.y = -4; f.x = R() * 300; } if (f.x < -4) f.x = 304; if (f.x > 304) f.x = -4;
        x.globalAlpha = .55 + f.r * .15; x.beginPath(); x.arc(f.x, f.y, f.r, 0, 7); x.fill();
      }); x.globalAlpha = 1; requestAnimationFrame(loop);
    };
    loop();
  });

  // 2. Бенгальский огонь
  const sp = pageOf("sparkler");
  if (sp) whenOpened(sp, () => {
    const s = Object.assign({ text: "С Новым годом! Пусть всё задуманное зажжётся и сбудется." }, c.sparkler), st = sp.querySelector(".spark-stage"), cv = $("spark-canvas");
    cv.width = st.offsetWidth; cv.height = st.offsetHeight; const x = cv.getContext("2d"), P = [];
    let down = false, pos = null, len = 0, done = false;
    const pt = (e) => { const b = cv.getBoundingClientRect(); return [((e.clientX - b.left) * cv.width) / b.width, ((e.clientY - b.top) * cv.height) / b.height]; };
    const emit = (a, b, n) => { for (let i = 0; i < n; i++) { const t = R(); P.push({ x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t, vx: (R() - .5) * 3.4, vy: (R() - .5) * 3.4 - 1, l: 1, w: R() < .3 }); } };
    cv.addEventListener("pointerdown", (e) => { down = true; cv.setPointerCapture(e.pointerId); pos = pt(e); $("spark-hint").classList.add("hide"); emit(pos, pos, 10); });
    cv.addEventListener("pointermove", (e) => { if (!down) return; const p = pt(e); len += Math.hypot(p[0] - pos[0], p[1] - pos[1]); emit(pos, p, 7); pos = p;
      if (!done && len > 1500) { done = true; const m = $("spark-msg"); m.textContent = s.text; m.classList.add("show"); window.earnStar("sparkler"); } });
    ["pointerup", "pointercancel"].forEach((t) => cv.addEventListener(t, () => (down = false)));
    (function loop() {
      x.globalCompositeOperation = "destination-out"; x.fillStyle = "rgba(0,0,0,.16)"; x.fillRect(0, 0, cv.width, cv.height); x.globalCompositeOperation = "lighter";
      for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.vy += .07; p.x += p.vx; p.y += p.vy; p.l -= .022; if (p.l <= 0) { P.splice(i, 1); continue; } x.fillStyle = p.w ? `rgba(255,255,255,${p.l})` : `rgba(${V("foil-rgb")},${p.l})`; x.fillRect(p.x, p.y, 2.4 * p.l + .6, 2.4 * p.l + .6); }
      if (down && pos) { const g = x.createRadialGradient(pos[0], pos[1], 0, pos[0], pos[1], 22); g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(.35, `rgba(${V("foil-rgb")},.55)`); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(pos[0] - 22, pos[1] - 22, 44, 44); }
      requestAnimationFrame(loop);
    })();
  });

  // 3. Гирлянда желаний
  const lp = pageOf("lights");
  if (lp) {
    const W = Object.assign({ wishes: ["Тепла", "Смеха", "Лёгкости", "Новых встреч", "Здоровья", "Уюта", "Вдохновения", "Тишины", "Смелости", "Нежности", "Чудес", "Света"] }, c.lights).wishes;
    const board = $("lights-board"), svg = board.querySelector("svg"), card = $("light-card"); let lit = 0;
    [30, 120, 210].forEach((y0, r) => {
      svg.insertAdjacentHTML("beforeend", `<path d="M4 ${y0} Q160 ${y0 + 46} 316 ${y0}" fill="none" stroke="${V("foil-shadow")}" stroke-opacity=".7"/>`);
      for (let i = 0; i < 4; i++) {
        const t = (i + .5) / 4, bx = (1 - t) ** 2 * 4 + 2 * t * (1 - t) * 160 + t * t * 316, by = (1 - t) ** 2 * y0 + 2 * t * (1 - t) * (y0 + 46) + t * t * y0, k = r * 4 + i;
        const b = document.createElement("button"); b.type = "button"; b.className = "lightbulb"; b.setAttribute("aria-label", "Лампочка " + (k + 1));
        b.style.left = (bx / 320) * 100 + "%"; b.style.top = (by / 300) * 100 + "%"; b.style.setProperty("--d", (k * .31).toFixed(2) + "s");
        b.onclick = () => { card.textContent = W[k % W.length]; card.classList.remove("pop"); void card.offsetWidth; card.classList.add("pop"); if (!b.classList.contains("on")) { b.classList.add("on"); window.soundFX && soundFX.playStarChime(); if (++lit === 12) window.earnStar("lights"); } };
        board.appendChild(b);
      }
    });
  }

  // 4. Хлопушка
  const cp = pageOf("cracker");
  if (cp) {
    const items = (c.cracker && c.cracker.items) || ["Предсказание: в новом году тебя ждёт то, о чём ты давно мечтала.", "Шутка: что снеговик ест на завтрак? Снежные хлопья.", "Совет: пообещай себе в январе одну маленькую радость в неделю.", "Предсказание: скоро придёт добрая новость, которую ты ждала.", "Шутка: почему ёлка не любит спорить? У неё всегда есть иголки в запасе."];
    const stage = $("cracker-stage"), cv = $("cracker-confetti"), slip = $("cracker-slip"), more = $("cracker-more"), x = cv.getContext("2d"); let i = 0, popped = false, P = [];
    const size = () => { cv.width = stage.offsetWidth; cv.height = stage.offsetHeight; }; size();
    const pop = () => {
      if (popped) return; popped = true; stage.classList.add("popped"); window.soundFX && soundFX.playCookieCrack(); size();
      if (!calm()) { const cols = [V("foil"), V("paper"), V("cranberry"), V("foil-light")]; for (let k = 0; k < 90; k++) P.push({ x: cv.width / 2, y: cv.height / 2, vx: (R() - .5) * 14, vy: -R() * 11 - 2, c: cols[k % 4], w: 4 + R() * 5, l: 1 }); loop(); }
      slip.hidden = false; slip.textContent = items[i % items.length]; slip.classList.remove("show"); void slip.offsetWidth; slip.classList.add("show"); more.hidden = false; window.earnStar("cracker");
    };
    const loop = () => { x.clearRect(0, 0, cv.width, cv.height); P = P.filter((p) => p.l > 0); P.forEach((p) => { p.vy += .35; p.x += p.vx; p.y += p.vy; p.vx *= .985; p.l -= .012; x.globalAlpha = Math.max(0, p.l); x.fillStyle = p.c; x.fillRect(p.x, p.y, p.w, p.w * .55); }); x.globalAlpha = 1; if (P.length) requestAnimationFrame(loop); };
    stage.onclick = pop;
    more.onclick = () => { i++; popped = false; stage.classList.remove("popped"); slip.hidden = true; more.hidden = true; setTimeout(pop, 350); };
  }

  // 5. Карты судьбы
  const fp = pageOf("fate");
  if (fp) {
    const cards = (c.fate && c.fate.cards) || [{ label: "Прошлое", title: "Год, который тебя закалил", text: "Всё, через что ты прошла, сделало тебя мягче и сильнее одновременно." }, { label: "Настоящее", title: "Время для себя", text: "Сейчас лучший момент выдохнуть, улыбнуться и позволить себе праздник." }, { label: "Будущее", title: "Дорога к мечте", text: "Следующий год принесёт встречи и новости, которых ты давно ждала." }];
    const list = $("fate-list"); let seen = 0;
    cards.forEach((k) => {
      const d = document.createElement("button"); d.type = "button"; d.className = "fate-card";
      d.innerHTML = '<span class="fate-inner"><span class="fate-face fate-back"><i></i><b></b></span><span class="fate-face fate-front"><em></em><strong></strong><span></span></span></span>';
      d.querySelector(".fate-back b").textContent = k.label; d.querySelector("em").textContent = k.label; d.querySelector("strong").textContent = k.title; d.querySelector(".fate-front > span").textContent = k.text;
      d.onclick = () => { if (d.classList.contains("flip")) return; d.classList.add("flip"); window.soundFX && soundFX.playPageFlip(); if (++seen === cards.length) setTimeout(() => window.earnStar("fate"), 900); };
      list.appendChild(d);
    });
  }
})();

