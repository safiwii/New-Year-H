// Рубрики каталога, часть 2: новогодний стол, карта года, книжка купонов, бинго, гороскоп, письма друзей. Тексты берутся из config.js
(() => {
  const c = ISSUE_CONFIG, $ = (id) => document.getElementById(id);
  const pageOf = (k) => { const p = document.querySelector(`article.page[data-module="${k}"]`); return p && !p.dataset.off ? p : null; };
  const chime = () => window.soundFX && soundFX.playStarChime();
  const set = (el, html) => { el.innerHTML = html; return el; };
  const txt = (el, s) => { el.textContent = s; };
  const pop = (el) => { el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop"); };

  // 1. Новогодний стол
  if (pageOf("table")) {
    const A = 'viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"';
    const IC = [
      `<svg ${A}><circle cx="24" cy="28" r="14" fill="rgba(var(--foil-rgb),.2)"/><path d="M24 14c2-6 8-6 10-4-2 4-6 5-10 4Z"/></svg>`,
      `<svg ${A}><rect x="18" y="19" width="12" height="22" rx="2" fill="rgba(var(--foil-rgb),.2)"/><path d="M24 5c4 4 4 8 0 10-4-2-4-6 0-10Z" fill="var(--foil-light)"/></svg>`,
      `<svg ${A}><path d="M18 6h12l-2 15c-.5 4-3 6-4 6s-3.5-2-4-6Z" fill="rgba(var(--foil-rgb),.2)"/><path d="M24 27v13M16 41h16"/></svg>`,
      `<svg ${A}><circle cx="24" cy="28" r="13" fill="rgba(var(--foil-rgb),.2)"/><rect x="21" y="11" width="6" height="5" rx="1"/><path d="M24 11V7"/></svg>`,
      `<svg ${A}><path d="M24 5l5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1Z" fill="rgba(var(--foil-rgb),.2)"/><circle cx="24" cy="24" r="1.3" fill="currentColor"/></svg>`,
      `<svg ${A}><path d="M24 6v36M24 14l-10 8M24 14l10 8M24 22l-12 10M24 22l12 10M24 30l-14 11M24 30l14 11"/></svg>`
    ];
    const items = c.table.items, board = $("tbl"), card = $("tbl-card"); let seen = 0;
    items.forEach((it, i) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "tbl-item";
      b.innerHTML = `${IC[i % IC.length]}<span></span>`; b.querySelector("span").textContent = it.name;
      b.onclick = () => { txt(card, ""); set(card, "<b></b><span></span>"); card.firstChild.textContent = it.name; card.lastChild.textContent = it.text; pop(card); chime(); if (!b.classList.contains("on")) { b.classList.add("on"); if (++seen === items.length) window.earnStar("table"); } };
      board.appendChild(b);
    });
  }

  // 2. Карта года
  if (pageOf("yearmap")) {
    const pts = [[50, 50], [250, 95], [70, 160], [255, 225], [75, 290], [240, 340]], list = c.yearmap.points, svg = $("ymap").querySelector("svg"), card = $("ymap-card"); let seen = 0;
    svg.innerHTML = '<path d="M50 50 C150 30 200 60 250 95 S100 140 70 160 S230 200 255 225 S90 270 75 290 S200 330 240 340" fill="none" stroke="var(--foil-shadow)" stroke-width="1.6" stroke-dasharray="2 7" stroke-linecap="round"/><g transform="translate(278 30)" stroke="var(--foil-shadow)" fill="none"><circle r="15"/><path d="M0 -20V20M-20 0H20" stroke-opacity=".6"/><path d="M0 -13L4 0 0 13-4 0Z" fill="var(--cranberry)" stroke="none"/></g>';
    list.slice(0, pts.length).forEach((pt, i) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "ypin"; b.textContent = i + 1; b.setAttribute("aria-label", pt.place);
      b.style.left = (pts[i][0] / 320) * 100 + "%"; b.style.top = (pts[i][1] / 380) * 100 + "%";
      b.onclick = () => { set(card, "<b></b><span></span>"); card.firstChild.textContent = pt.place; card.lastChild.textContent = pt.text; pop(card); chime(); if (!b.classList.contains("on")) { b.classList.add("on"); if (++seen === list.length) window.earnStar("yearmap"); } };
      $("ymap").appendChild(b);
    });
  }

  // 3. Книжка купонов (использованные запоминаются)
  if (pageOf("coupons")) {
    const KEY = "midnight_coupons", items = c.coupons.items; let used = [];
    try { used = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) {}
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(used)); } catch (e) {} };
    const list = $("cpn-list");
    const draw = () => {
      list.innerHTML = "";
      items.forEach((it, i) => {
        const d = document.createElement("div"); d.className = "cpn" + (used.includes(i) ? " used" : "");
        d.innerHTML = '<div class="cpn-main"><b></b><span></span></div><button type="button" class="cpn-use">Использовать</button><i class="cpn-stamp">погашено</i>';
        d.querySelector("b").textContent = it.title; d.querySelector("span").textContent = it.note;
        d.querySelector(".cpn-use").onclick = () => { if (used.includes(i)) return; used.push(i); save(); chime(); d.classList.add("used"); window.earnStar("coupons"); };
        list.appendChild(d);
      });
    };
    draw();
    if (c.demoMode) { const r = $("cpn-reset"); r.hidden = false; r.onclick = () => { used = []; save(); draw(); }; }
  }

  // 4. Бинго года
  if (pageOf("bingo")) {
    const items = c.bingo.items, g = $("bingo"); let n = 0;
    const upd = () => txt($("bingo-count"), `Отмечено ${n} из ${items.length}`); upd();
    items.forEach((t) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "bingo-cell"; b.innerHTML = "<i></i><span></span>"; b.querySelector("span").textContent = t;
      b.onclick = () => { const on = b.classList.toggle("on"); n += on ? 1 : -1; upd(); if (on) chime(); if (n === items.length) { txt($("bingo-win"), "Бинго! Этот год получился настоящим."); window.earnStar("bingo"); } else txt($("bingo-win"), ""); };
      g.appendChild(b);
    });
  }

  // 5. Гороскоп на 2027
  if (pageOf("horoscope")) {
    const H = c.horoscope, SIGNS = ["Овен", "Телец", "Близнецы", "Рак", "Лев", "Дева", "Весы", "Скорпион", "Стрелец", "Козерог", "Водолей", "Рыбы"];
    const COL = ["золотой", "небесный", "жемчужный", "изумрудный", "янтарный", "сливовый", "серебристый", "гранатовый", "лазурный", "графитовый", "бирюзовый", "лавандовый"], NUM = [7, 3, 5, 2, 1, 6, 9, 8, 4, 10, 11, 12], FIELD = ["карьера", "дом", "путешествия", "семья", "творчество", "здоровье", "дружба", "любовь", "обучение", "финансы", "идеи", "отдых"];
    const wrap = $("hs-signs"), card = $("hs-card");
    const show = (i) => {
      wrap.querySelectorAll("button").forEach((b, k) => b.classList.toggle("sel", k === i));
      set(card, '<h3></h3><p class="hs-t"></p><ul><li></li><li></li><li></li></ul>'); card.hidden = false;
      card.querySelector("h3").textContent = SIGNS[i]; const t = H.texts[i].replace(/^[^:]+:\s*/, ""); card.querySelector(".hs-t").textContent = t.charAt(0).toUpperCase() + t.slice(1);
      const li = card.querySelectorAll("li"); li[0].textContent = "Цвет года: " + COL[i]; li[1].textContent = "Число удачи: " + NUM[i]; li[2].textContent = "Сфера везения: " + FIELD[i];
      pop(card); chime(); window.earnStar("horoscope");
    };
    SIGNS.forEach((s, i) => { const b = document.createElement("button"); b.type = "button"; b.textContent = s; b.onclick = () => show(i); wrap.appendChild(b); });
    const pre = SIGNS.indexOf(H.sign); if (pre >= 0) wrap.children[pre].classList.add("mine");
  }

  // 6. Письма друзей
  if (pageOf("friends")) {
    const L = c.friends.letters, list = $("fr-list"), card = $("fr-letter"); let read = 0;
    L.forEach((l) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "fr-env"; b.innerHTML = '<i class="fr-seal"></i><span class="fr-from"></span>'; b.querySelector(".fr-from").textContent = "от " + l.from;
      b.onclick = () => { card.hidden = false; set(card, '<p class="fr-t"></p><b class="fr-s"></b>'); card.querySelector(".fr-t").textContent = l.text; card.querySelector(".fr-s").textContent = "— " + l.from; pop(card); chime(); if (!b.classList.contains("on")) { b.classList.add("on"); if (++read === L.length) window.earnStar("friends"); } };
      list.appendChild(b);
    });
  }
})();
