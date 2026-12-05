// Карта года (звёздная), книжка купонов (отрывание), бинго (шары и фишки), письма друзей (верёвка с конвертами). Звёзды и данные из config.js прежние.
(() => {
  const R = Math.random, $ = (id) => document.getElementById(id), snd = (n, a) => window.soundFX && soundFX.sfx && soundFX.sfx(n, a);
  const pageOf = (k) => { const p = document.querySelector(`article.page[data-module="${k}"]`); return p && !p.dataset.off ? p : null; };
  const pop = (el) => { el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop"); };
  function go() {
    const c = typeof ISSUE_CONFIG !== "undefined" ? ISSUE_CONFIG : {};

    // ---- 24. Звёздная карта года ----
    const yp = pageOf("yearmap");
    if (yp && c.yearmap && !yp.querySelector(".sm")) {
      ["#ym", "#ym-card", "#ymap", "#ymap-card"].forEach((s) => { const e = yp.querySelector(s); e && e.remove(); });
      const list = c.yearmap.points, P = [[64, 302], [110, 224], [96, 148], [172, 180], [226, 108], [250, 218]].slice(0, list.length), MON = "ЯФМАМИИАСОНД".split("");
      let stars = ""; for (let i = 0; i < 80; i++) stars += `<circle class="sm-tw" cx="${(R() * 320).toFixed(0)}" cy="${(R() * 400).toFixed(0)}" r="${(.4 + R() * 1.2).toFixed(1)}" fill="#fff" opacity=".8" style="animation-delay:${(R() * 4).toFixed(1)}s"/>`;
      let ticks = "", mon = ""; for (let i = 0; i < 60; i++) { const a = i * 6 * Math.PI / 180, big = i % 5 === 0; ticks += `<line x1="${(160 + Math.sin(a) * (big ? 138 : 143)).toFixed(1)}" y1="${(200 - Math.cos(a) * (big ? 138 : 143)).toFixed(1)}" x2="${(160 + Math.sin(a) * 150).toFixed(1)}" y2="${(200 - Math.cos(a) * 150).toFixed(1)}" stroke-width="${big ? 1.4 : .6}"/>`; }
      MON.forEach((m, i) => { const a = (i * 30 + 15) * Math.PI / 180; mon += `<text x="${(160 + Math.sin(a) * 128).toFixed(1)}" y="${(200 - Math.cos(a) * 128 + 3.5).toFixed(1)}" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="10" style="fill:var(--foil)" opacity=".8">${m}</text>`; });
      let rays = ""; for (let i = 0; i < 12; i++) { const a = i * 30 * Math.PI / 180; rays += `<line x1="160" y1="200" x2="${(160 + Math.sin(a) * 138).toFixed(1)}" y2="${(200 - Math.cos(a) * 138).toFixed(1)}"/>`; }
      const sc = yp.querySelector(".page-scroll");
      sc.insertAdjacentHTML("beforeend", `<div class="sm" id="sm"><svg class="sm-svg" viewBox="0 0 320 400" aria-hidden="true"><defs><radialGradient id="smg"><stop offset="0" style="stop-color:var(--night-hi)"/><stop offset="1" style="stop-color:var(--midnight-deep)" stop-opacity="0"/></radialGradient></defs>
        <circle cx="160" cy="200" r="152" fill="url(#smg)"/>${stars}<g fill="none" style="stroke:var(--foil)"><circle cx="160" cy="200" r="150" stroke-opacity=".7"/><circle cx="160" cy="200" r="119" stroke-opacity=".3" stroke-dasharray="1 4"/><circle cx="160" cy="200" r="80" stroke-opacity=".2" stroke-dasharray="1 5"/><g stroke-opacity=".7">${ticks}</g><g stroke-opacity=".12">${rays}</g></g>${mon}
        <path class="sm-line" d="M${P.map((p) => p.join(" ")).join(" L")}"/>
        <g transform="translate(282 366)"><path d="M0-15L3 -3 15 0 3 3 0 15-3 3-15 0-3-3Z" style="fill:var(--foil-light)" opacity=".9"/><text y="-19" text-anchor="middle" font-family="Georgia,serif" font-size="9" style="fill:var(--foil)">С</text></g></svg>
        ${P.map((p, i) => `<button type="button" class="sm-pin" style="left:${(p[0] / 3.2).toFixed(2)}%;top:${(p[1] / 4).toFixed(2)}%" data-i="${i}" aria-label="${(list[i].place || "").replace(/"/g, "")}"><span>${i + 1}</span><small>${String(list[i].place || "").split("·")[0].trim()}</small></button>`).join("")}</div>
        <div class="sm-card" id="sm-card"><span>Выбери звезду на карте</span></div>`);
      const card = $("sm-card"); let seen = 0;
      sc.querySelectorAll(".sm-pin").forEach((b) => b.addEventListener("click", () => { const i = +b.dataset.i, pt = list[i]; sc.querySelectorAll(".sm-pin").forEach((x) => x.classList.remove("cur")); b.classList.add("cur");
        card.innerHTML = "<b></b><span></span>"; card.firstChild.textContent = pt.place; card.lastChild.textContent = pt.text; pop(card); snd("bulb", i * 2);
        if (!b.classList.contains("on")) { b.classList.add("on"); if (++seen === list.length) { snd("win"); window.earnStar && window.earnStar("yearmap"); } } }));
    }

    // ---- 25. Книжка купонов: талон отрывается по перфорации ----
    const cb = $("cb");
    if (cb) {
      let first = true;
      const mark = () => cb.querySelectorAll(".tk.used:not([data-t])").forEach((t) => { t.dataset.t = 1; if (first) t.classList.add("torn"); else setTimeout(() => t.classList.add("torn"), 1100); });
      mark(); first = false; new MutationObserver(mark).observe(cb, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] });
    }

    // ---- 26. Бинго: шары вместо заголовка ----
    const bp = pageOf("bingo");
    if (bp && $("bg-count") && !bp.querySelector(".bg-head")) $("bg-count").insertAdjacentHTML("beforebegin", '<div class="bg-head" aria-hidden="true">' + "БИНГО".split("").map((ch) => `<i>${ch}</i>`).join("") + "</div>");

    // ---- 27. Письма друзей: верёвка с прищепками и письмо на всю страницу ----
    const fp = pageOf("friends");
    if (fp && c.friends && window.CapsuleEnv && !fp.querySelector(".fl")) {
      ["#fr2", ".fr2", "#fr-l2", "#fr-list", "#fr-letter"].forEach((s) => fp.querySelectorAll(s).forEach((e) => e.remove()));
      const L = c.friends.letters, sc = fp.querySelector(".page-scroll"), COL = [0, 2, 4, 1, 3, 5], PAT = [1, 2, 3, 0], DEC = [31, 82, 80, 54, 4, 15, 74, 9];
      sc.insertAdjacentHTML("beforeend", '<div class="fl" id="fl"></div>');
      fp.insertAdjacentHTML("beforeend", '<div class="fl-sheet" id="fl-sheet" role="dialog" aria-label="Письмо"><div class="fl-paper"><i class="fl-tape"></i><p class="fl-text"></p><span class="fl-sign"></span><button type="button" class="fl-x">Закрыть письмо</button></div></div>');
      const line = $("fl"), sheet = $("fl-sheet"); let read = 0;
      const close = () => sheet.classList.remove("on");
      sheet.addEventListener("click", (e) => { if (e.target === sheet || e.target.closest(".fl-x")) close(); });
      document.addEventListener("keydown", (e) => e.key === "Escape" && close());
      L.forEach((l, i) => {
        const b = document.createElement("button"); b.type = "button"; b.className = "fl-env"; b.style.cssText = `--r:${[-3, 2.4, 2, -2.6][i % 4]}deg;--dl:${(i * -1.3).toFixed(1)}s`; b.setAttribute("aria-label", "Письмо от " + l.from);
        const host = document.createElement("div"); CapsuleEnv.render(host, { color: COL[i % 6], pat: PAT[i % 4], seal: i % 3 === 1 ? 1 : 0, st: [{ k: "a" + DEC[i % DEC.length], x: 84, y: 80, w: 20, r: (i % 2 ? 1 : -1) * 12 }] });
        const sl = host.querySelector(".ea-seal"); if (sl && sl.textContent) sl.textContent = String(l.from).charAt(0).toUpperCase();
        b.appendChild(host.firstElementChild); b.insertAdjacentHTML("beforeend", '<span class="fl-name"></span>'); b.querySelector(".fl-name").textContent = "от " + l.from;
        b.addEventListener("click", () => { sheet.querySelector(".fl-text").textContent = l.text; sheet.querySelector(".fl-sign").textContent = "— " + l.from; sheet.classList.add("on"); b.classList.add("read", "pop"); setTimeout(() => b.classList.remove("pop"), 800); snd("tear"); setTimeout(() => snd("bulb", i * 2 + 1), 300);
          if (!b.dataset.r) { b.dataset.r = 1; if (++read === L.length) setTimeout(() => { snd("win"); window.earnStar && window.earnStar("friends"); }, 900); } });
        line.appendChild(b);
      });
    }
  }
  if (document.readyState === "complete") go(); else addEventListener("load", go);
})();
