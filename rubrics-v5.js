// Партия 6: карта года, бинго, гороскоп с созвездиями, письма друзей, цели капсулы времени
(() => {
  const run = () => {
    const c = ISSUE_CONFIG, $ = (id) => document.getElementById(id), R = Math.random, TAU = Math.PI * 2;
    const snd = (n, a) => window.soundFX && soundFX.sfx(n, a);
    const pageOf = (k) => { const p = document.querySelector(`article.page[data-module="${k}"]`); return p && !p.dataset.off ? p : null; };
    const mount = (p, html) => { const sc = p.querySelector(".page-scroll"); [...sc.children].forEach((e) => { if (!e.matches(".section-title,.section-subtitle")) e.remove(); }); sc.insertAdjacentHTML("beforeend", html); };
    const pop = (el) => { el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop"); };
    const STAR = "polygon(50% 0,61% 36%,98% 38%,68% 59%,79% 95%,50% 74%,21% 95%,32% 59%,2% 38%,39% 36%)";

    // ===== Цели капсулы: счётчик выбранных =====
    const gs = $("goals-stickers");
    if (gs) { gs.insertAdjacentHTML("beforebegin", '<p class="goals-count" id="goals-count"></p>'); const upd = () => { const n = gs.querySelectorAll(".goal-chip.selected").length; $("goals-count").textContent = n >= 3 ? "Три цели выбраны" : `Выбрано ${n} из 3`; $("goals-count").classList.toggle("full", n >= 3); }; upd(); new MutationObserver(upd).observe(gs, { subtree: true, attributes: true, attributeFilter: ["class"], childList: true }); gs.addEventListener("click", (e) => e.target.closest(".goal-chip") && snd("tick")); }

    // ===== Карта года: острова, маршрут, сани ездят от точки к точке =====
    const yp = pageOf("yearmap");
    if (yp && c.yearmap) {
      const list = c.yearmap.points, P = [[52, 64], [240, 100], [78, 176], [250, 238], [84, 304], [236, 350]];
      mount(yp, `<div class="ym" id="ym"><svg viewBox="0 0 320 400" class="ym-svg" aria-hidden="true"><defs><pattern id="ymh" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><rect width="7" height="7" fill="var(--paper-hi)"/><path d="M0 0V7" stroke="var(--foil-shadow)" stroke-opacity=".28"/></pattern><pattern id="ymp" width="26" height="14" patternUnits="userSpaceOnUse"><path d="M2 9q6-6 11 0t11 0" stroke="var(--ink)" stroke-opacity=".13" fill="none" stroke-linecap="round"/></pattern></defs><rect width="320" height="400" fill="var(--paper-lo)"/><rect width="320" height="400" fill="url(#ymp)"/>
        <g fill="url(#ymh)" stroke="var(--foil-shadow)" stroke-width="1.6" stroke-linejoin="round"><path d="M22 40C62 8 142 28 152 82 162 134 92 156 62 144 30 132 2 90 22 40Z"/><path d="M190 66C240 36 302 68 298 122 294 174 230 164 200 144 178 122 170 88 190 66Z"/><path d="M26 222C78 190 142 210 152 262 162 316 92 346 50 324 8 302-2 250 26 222Z"/><path d="M178 206C230 186 302 218 298 282 294 342 230 364 200 334 168 302 148 238 178 206Z"/><path d="M82 352C124 340 164 362 152 390 84 398 58 372 82 352Z"/></g>
        <g fill="var(--night-hi)" stroke="var(--foil-shadow)" stroke-width=".7"><path d="M70 100l8-16 8 16zM82 106l7-13 7 13z"/><path d="M226 264l8-16 8 16zM240 270l7-13 7 13z"/><path d="M110 296l7-14 7 14zM100 302l6-11 6 11z"/><path d="M236 120l7-14 7 14z"/></g><g fill="var(--paper)" stroke="none"><path d="M78 84l3 5h-6zM234 248l3 5h-6z"/></g>
        <path id="ym-route" d="M52 64C120 46 192 78 240 100S96 140 78 176 224 214 250 238 102 276 84 304 188 340 236 350" fill="none" stroke="var(--cranberry)" stroke-width="2" stroke-dasharray="3 7" stroke-linecap="round" class="ym-route"/>
        <g transform="translate(284 36)" stroke="var(--foil-shadow)" fill="none"><circle r="17"/><circle r="12" stroke-opacity=".5"/><path d="M0 -24V24M-24 0H24" stroke-opacity=".6"/><path d="M0 -15L4 0 0 15-4 0Z" fill="var(--cranberry)" stroke="none"/><text y="-27" text-anchor="middle" font-size="9" fill="var(--ink)" stroke="none" font-style="italic" font-family="Bodoni Moda,Georgia,serif">С</text></g></svg><div class="ym-sled" id="ym-sled"><svg viewBox="0 0 40 30" fill="none" stroke="var(--foil-dark)" stroke-width="1.2"><path d="M4 22q16 4 32-2" stroke-width="2" stroke-linecap="round"/><path d="M8 18h22l-2-8H12z" fill="var(--cranberry)"/><circle cx="20" cy="6" r="4" fill="var(--paper)"/><path d="M17 4l3-5 3 5z" fill="var(--cranberry-deep)"/></svg></div></div><div class="ym-card" id="ym-card"><span>Выбери точку на карте</span></div>`);
      const box = $("ym"), card = $("ym-card"), sled = $("ym-sled"); let seen = 0;
      const to = (i) => { sled.style.left = (P[i][0] / 320) * 100 + "%"; sled.style.top = (P[i][1] / 400) * 100 + "%"; };
      sled.style.left = "16%"; sled.style.top = "6%";
      list.slice(0, P.length).forEach((pt, i) => { const b = document.createElement("button"); b.type = "button"; b.className = "ym-pin"; b.textContent = i + 1; b.setAttribute("aria-label", pt.place); b.style.left = (P[i][0] / 320) * 100 + "%"; b.style.top = (P[i][1] / 400) * 100 + "%";
        b.onclick = () => { to(i); card.innerHTML = "<b></b><span></span>"; card.firstChild.textContent = pt.place; card.lastChild.textContent = pt.text; pop(card); snd("bulb", i * 2); if (!b.classList.contains("on")) { b.classList.add("on"); if (++seen === list.length) { snd("win"); window.earnStar("yearmap"); } } }; box.appendChild(b); });
    }

    // ===== Бинго года: печати-штампы и подсветка собранных рядов =====
    const bp = pageOf("bingo");
    if (bp && c.bingo) {
      const items = c.bingo.items;
      mount(bp, '<p class="bg-count" id="bg-count"></p><div class="bg" id="bg"></div><p class="bg-win" id="bg-win"></p>');
      const g = $("bg"); let n = 0, rowsDone = new Set();
      const upd = () => { $("bg-count").textContent = `Отмечено ${n} из ${items.length}`; };
      upd();
      items.forEach((t, i) => { const b = document.createElement("button"); b.type = "button"; b.className = "bg-cell"; b.innerHTML = `<span></span><i class="bg-stamp" style="--r:${(R() * 30 - 15).toFixed(0)}deg"></i>`; b.querySelector("span").textContent = t;
        b.onclick = () => { const on = b.classList.toggle("on"); n += on ? 1 : -1; upd(); on ? snd("tick") : null; if (on) setTimeout(() => snd("bulb", i), 120);
          const cells = [...g.children], r = Math.floor(i / 3), row = cells.slice(r * 3, r * 3 + 3), full = row.every((x) => x.classList.contains("on")); row.forEach((x) => x.classList.toggle("row", full));
          if (full && !rowsDone.has(r)) { rowsDone.add(r); snd("win"); } if (!full) rowsDone.delete(r);
          if (n === items.length) { $("bg-win").textContent = "Бинго! Этот год получился настоящим."; pop($("bg-win")); window.Confetti && (() => { const cv = document.createElement("canvas"); cv.className = "bg-conf"; bp.querySelector(".page-scroll").appendChild(cv); cv.width = cv.offsetWidth; cv.height = cv.offsetHeight; Confetti(cv, cv.width / 2, cv.height * .4, 90, 6); setTimeout(() => cv.remove(), 5000); })(); window.earnStar("bingo"); } else $("bg-win").textContent = ""; };
        g.appendChild(b); });
    }

    // ===== Гороскоп: круг знаков и созвездие в центре =====
    const hp = pageOf("horoscope");
    if (hp && c.horoscope) {
      const H = c.horoscope, SIGNS = ["Овен", "Телец", "Близнецы", "Рак", "Лев", "Дева", "Весы", "Скорпион", "Стрелец", "Козерог", "Водолей", "Рыбы"];
      const COL = ["золотой", "небесный", "жемчужный", "изумрудный", "янтарный", "сливовый", "серебристый", "гранатовый", "лазурный", "графитовый", "бирюзовый", "лавандовый"], NUM = [7, 3, 5, 2, 1, 6, 9, 8, 4, 10, 11, 12], FIELD = ["карьера", "дом", "путешествия", "семья", "творчество", "здоровье", "дружба", "любовь", "обучение", "финансы", "идеи", "отдых"];
      mount(hp, '<div class="hz" id="hz"><svg class="hz-ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="none" stroke="var(--foil)" stroke-opacity=".5" stroke-width=".3"/><circle cx="50" cy="50" r="29" fill="none" stroke="var(--foil)" stroke-opacity=".3" stroke-width=".25" stroke-dasharray=".6 1.4"/></svg><div class="hz-mid"><svg id="hz-con" viewBox="0 0 150 120"></svg><b id="hz-name">Твой знак</b></div></div><div class="hs-card" id="hs-card" hidden></div>');
      const hz = $("hz"), card = $("hs-card"), con = $("hz-con"); let first = true;
      const mk = (i) => { let s = i * 997 + 13; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647), n = 6 + (i % 3), pts = []; for (let j = 0; j < n; j++) pts.push([14 + j * (122 / (n - 1)) + (rnd() - .5) * 12, 62 + Math.sin(j * 1.2 + i) * 30 + (rnd() - .5) * 20]);
        const d = pts.map((p, j) => (j ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join("") + `M${pts[1][0].toFixed(1)} ${pts[1][1].toFixed(1)}L${pts[n - 2][0].toFixed(1)} ${pts[n - 2][1].toFixed(1)}`;
        return `<path d="${d}" fill="none" stroke="var(--foil)" stroke-width="1" stroke-linecap="round" class="hz-line"/>` + pts.map((p, j) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${j % 3 ? 2.2 : 3.2}" fill="var(--foil-light)" class="hz-st" style="--d:${(j * .3).toFixed(1)}s"/>`).join(""); };
      const show = (i) => { hz.querySelectorAll(".hz-b").forEach((b, k) => b.classList.toggle("sel", k === i)); con.innerHTML = mk(i); $("hz-name").textContent = SIGNS[i];
        const t = H.texts[i].replace(/^[^:]+:\s*/, ""); card.hidden = false; card.innerHTML = '<h3></h3><p class="hs-t"></p><ul><li></li><li></li><li></li></ul>'; card.querySelector("h3").textContent = SIGNS[i]; card.querySelector(".hs-t").textContent = t.charAt(0).toUpperCase() + t.slice(1);
        const li = card.querySelectorAll("li"); li[0].textContent = "Цвет года: " + COL[i]; li[1].textContent = "Число удачи: " + NUM[i]; li[2].textContent = "Сфера везения: " + FIELD[i]; pop(card); snd("bulb", i); snd("whoosh"); if (first) { first = false; window.earnStar("horoscope"); } };
      SIGNS.forEach((s, i) => { const a = -Math.PI / 2 + (i / 12) * TAU, b = document.createElement("button"); b.type = "button"; b.className = "hz-b"; b.textContent = s; b.style.left = 50 + Math.cos(a) * 38 + "%"; b.style.top = 50 + Math.sin(a) * 38 + "%"; b.onclick = () => show(i); hz.appendChild(b); });
      const pre = SIGNS.indexOf(H.sign); if (pre >= 0) hz.children[2 + pre].classList.add("mine");
    }

    // ===== Письма друзей: конверты на столе, раскрываются клапаном =====
    const fp = pageOf("friends");
    if (fp && c.friends) {
      const L = c.friends.letters; mount(fp, '<div class="fr2" id="fr2"></div><div class="fr-letter2" id="fr-l2" hidden></div>');
      const list = $("fr2"), card = $("fr-l2"); let read = 0;
      L.forEach((l, i) => { const b = document.createElement("button"); b.type = "button"; b.className = "env2"; b.style.setProperty("--r", [-2.5, 1.8, 2.2, -1.6][i % 4] + "deg");
        b.innerHTML = '<span class="env2-back"></span><span class="env2-paper"></span><span class="env2-front"><i class="env2-stamp"></i><i class="env2-post"></i><b>Алине</b><small></small></span><span class="env2-flap"></span><i class="env2-seal"></i>'; b.querySelector("small").textContent = "от " + l.from; b.querySelector(".env2-b") ; b.style.setProperty("--sc", ["var(--cranberry)", "var(--foil-dark)", "var(--night-hi)", "var(--cranberry-deep)"][i % 4]);
        b.onclick = () => { list.querySelectorAll(".env2").forEach((x) => x.classList.remove("cur")); b.classList.add("open", "cur"); snd("tear"); card.hidden = false; card.innerHTML = '<p class="fr2-t"></p><b class="fr2-s"></b>'; card.querySelector(".fr2-t").textContent = l.text; card.querySelector(".fr2-s").textContent = "— " + l.from; pop(card); setTimeout(() => snd("bulb", i * 2 + 1), 300); if (!b.dataset.r) { b.dataset.r = 1; if (++read === L.length) { snd("win"); window.earnStar("friends"); } } };
        list.appendChild(b); });
    }
  };
  if (document.readyState === "complete") run(); else window.addEventListener("load", run);
})();
