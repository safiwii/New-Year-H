// Исправления после первого показа: симметричные шары на ёлке, адвент с настоящими дверцами
(() => {
  const run = () => {
  const c = ISSUE_CONFIG, $ = (id) => document.getElementById(id);
  const calm = () => document.body.classList.contains("reduced-motion") || matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Шары на ёлке: ряды по форме ёлки, строго симметрично
  const balls = [...document.querySelectorAll("#ornaments-layer .ornament-ball")], n = balls.length;
  if (n) {
    const PAT = { 1: [1], 2: [1, 1], 3: [1, 2], 4: [1, 1, 2], 5: [1, 2, 2], 6: [1, 2, 3], 7: [1, 2, 2, 2], 8: [1, 2, 2, 3], 9: [1, 2, 3, 3], 10: [1, 2, 3, 4], 11: [1, 3, 3, 4], 12: [2, 3, 3, 4] }[Math.min(n, 12)];
    const ys = PAT.length === 4 ? [98, 172, 246, 324] : PAT.length === 3 ? [112, 214, 316] : PAT.length === 2 ? [150, 290] : [200];
    let i = 0;
    PAT.forEach((k, r) => {
      const hw = 6 + (ys[r] - 26) * .4, sp = k === 1 ? 0 : Math.min(64, (hw * 1.6) / (k - 1));
      for (let j = 0; j < k && i < n; j++, i++) { const x = 160 + (j - (k - 1) / 2) * sp; balls[i].style.left = (x / 320) * 100 + "%"; balls[i].style.top = (ys[r] / 420) * 100 + "%"; }
    });
  }

  // Адвент: сегодняшняя дверца светится, будущие закрыты, прошедшие открываются
  const grid = $("advent-grid"), card = $("advent-detail-card");
  if (grid && c.advent) {
    grid.innerHTML = "";
    const real = new Date(), inDec = real.getMonth() === 11, today = inDec ? real.getDate() : c.demoMode ? ((c.adventDemoToday) || 25) : 0;
    const lock = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="6" y="11" width="12" height="9" rx="1.5"/><path d="M9 11V8a3 3 0 0 1 6 0v3"/></svg>';
    c.advent.forEach((d) => {
      const st = d.day === today ? "today" : d.day < today ? "past" : "lock";
      const b = document.createElement("button"); b.type = "button"; b.className = `adv ${st}`;
      b.innerHTML = `<span class="adv-inside"><i></i></span><span class="adv-door"><span class="adv-wreath"></span><b>${d.day}</b>${st === "lock" ? `<em class="adv-lock">${lock}</em>` : "<em></em>"}<span class="adv-knob"></span></span>`;
      b.onclick = () => {
        if (st === "lock") { b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); return; }
        grid.querySelectorAll(".adv.open").forEach((o) => o !== b && o.classList.remove("open"));
        b.classList.add("open"); window.soundFX && soundFX.sfx("door"); window.earnStar("advent");
        card.classList.remove("hidden"); card.innerHTML = `<span class="polaroid-date"></span><p class="adv-text"></p>`;
        card.querySelector(".polaroid-date").textContent = `${d.title} · ${d.kind}`; card.querySelector(".adv-text").textContent = d.content;
        card.classList.remove("pop"); void card.offsetWidth; card.classList.add("pop");
      };
      grid.appendChild(b);
    });
    if (!inDec && !c.demoMode) { const h = document.createElement("p"); h.className = "adv-hint"; h.textContent = "Дверцы откроются с 20 декабря"; grid.after(h); }
  }
  };
  if (document.readyState === "complete") run(); else window.addEventListener("load", run);
})();
