// Банка и адвент: вспышки искр, гирлянда над дверцами, искры у сегодняшней дверцы. Логика рубрик не тронута.
(() => {
  const burst = (host, x, y, cls, n = 12) => { for (let i = 0; i < n; i++) { const s = document.createElement("i"), a = (Math.PI * 2 * i) / n + Math.random() * .6, r = 28 + Math.random() * 40;
    s.className = cls; s.style.cssText = `left:${x}px;top:${y}px;--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r}px`; host.appendChild(s); setTimeout(() => s.remove(), 1000); } };
  const bulbs = (n) => Array.from({ length: n }, (_, i) => { const u = (i + .5) / n, x = u * 100, y = 5 + Math.sin(u * Math.PI) * 8, c = i % 4 === 3 ? "var(--cranberry-hi)" : i % 4 === 1 ? "var(--foil-light)" : "#FFD58A";
    return `<circle class="bl" cx="${x.toFixed(1)}" cy="${(y + 3).toFixed(1)}" r="3" fill="${c}" opacity=".2" style="--dl:${(i * .3).toFixed(2)}s"/><ellipse class="bl" cx="${x.toFixed(1)}" cy="${(y + 2).toFixed(1)}" rx="1.2" ry="1.9" fill="${c}" style="--dl:${(i * .3).toFixed(2)}s"/>`; }).join("");

  // Банка: вспышка над крышкой в момент открытия
  const jar = document.getElementById("crack-cookie-btn"), stage = jar && jar.closest(".jar-stage");
  if (jar && stage) jar.addEventListener("click", () => { const r = jar.getBoundingClientRect(), g = stage.getBoundingClientRect(); burst(stage, r.left - g.left + r.width / 2, r.top - g.top + r.height * .22, "jr-sp", 14); });

  // Адвент: дверцы строятся после загрузки страницы, поэтому следим за сеткой
  const grid = document.getElementById("advent-grid");
  if (grid) {
    const garland = () => { if (!grid.querySelector(".ad-garland")) grid.insertAdjacentHTML("afterbegin", `<svg class="ad-garland" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 5 Q50 22 100 5" fill="none" stroke="var(--foil-shadow)" stroke-opacity=".6" stroke-width=".5" vector-effect="non-scaling-stroke"/>${bulbs(13)}</svg>`); };
    const decorate = () => { garland(); grid.querySelectorAll(".adv.today:not([data-fx])").forEach((d) => { d.dataset.fx = 1; [[18, 12], [84, 30], [70, 6]].forEach(([x, y], i) => { const s = document.createElement("i"); s.className = "ad-sp"; s.style.cssText = `left:${x}%;top:${y}%;animation-delay:${i * .9}s`; d.appendChild(s); }); }); };
    decorate();
    new MutationObserver((ms) => { decorate(); ms.forEach((m) => { const b = m.target; if (m.type === "attributes" && b.classList && b.classList.contains("open") && !b.dataset.bs) { b.dataset.bs = 1; const r = b.getBoundingClientRect(), g = grid.getBoundingClientRect(); burst(grid, r.left - g.left + r.width / 2, r.top - g.top + r.height / 2, "mg-sp", 14); } }); })
      .observe(grid, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
  }
})();
