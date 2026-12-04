// Украшения для «Памяти кадров» и квиза: гирлянда, счётчик пар, вспышки искр. Логика рубрик не тронута.
(() => {
  const burst = (host, x, y, n = 10) => { for (let i = 0; i < n; i++) { const s = document.createElement("i"), a = (Math.PI * 2 * i) / n + Math.random() * .6, r = 26 + Math.random() * 34;
    s.className = host.id === "quiz-box" ? "qz-sp" : "mg-sp"; s.style.cssText = `left:${x}px;top:${y}px;--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r}px`; host.appendChild(s); setTimeout(() => s.remove(), 950); } };
  const bulbs = (n, w) => Array.from({ length: n }, (_, i) => { const u = (i + .5) / n, x = u * 100, y = 5 + Math.sin(u * Math.PI) * 8, c = i % 4 === 3 ? "var(--cranberry-hi)" : i % 4 === 1 ? "var(--foil-light)" : "#FFD58A";
    return `<circle class="bl" cx="${x.toFixed(1)}" cy="${(y + 3).toFixed(1)}" r="3" fill="${c}" opacity=".2" style="--dl:${(i * .3).toFixed(2)}s"/><ellipse class="bl" cx="${x.toFixed(1)}" cy="${(y + 2).toFixed(1)}" rx="1.2" ry="1.9" fill="${c}" style="--dl:${(i * .3).toFixed(2)}s"/>`; }).join("");

  const grid = document.getElementById("memory-grid"), status = document.getElementById("memory-status");
  if (grid) {
    grid.insertAdjacentHTML("afterbegin", `<svg class="mg-garland" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 5 Q50 22 100 5" fill="none" stroke="var(--foil-shadow)" stroke-opacity=".6" stroke-width=".5" vector-effect="non-scaling-stroke"/>${bulbs(11)}</svg>`);
    const caps = () => grid.querySelectorAll(".memory-card").forEach((c) => { if (!c.querySelector(".mc-cap")) c.insertAdjacentHTML("beforeend", '<i class="mc-cap" aria-hidden="true"></i>'); });
    caps();
    new MutationObserver(() => {
      caps(); const total = grid.querySelectorAll(".memory-card").length / 2; let done = 0;
      grid.querySelectorAll(".memory-card.matched").forEach((c) => { done += .5; if (!c.dataset.s) { c.dataset.s = 1; const r = c.getBoundingClientRect(), g = grid.getBoundingClientRect(); burst(grid, r.left - g.left + r.width / 2, r.top - g.top + r.height / 2, 12); } });
      if (status && done < total) status.textContent = done ? `Найдено пар: ${done} из ${total}` : "";
    }).observe(grid, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
  }

  const qb = document.getElementById("quiz-box");
  if (qb) new MutationObserver(() => {
    const ok = qb.querySelector(".quiz-opt-btn.correct:not([data-sp])"); if (!ok) return; ok.dataset.sp = 1;
    const chip = ok.querySelector(".qo-l") || ok, r = chip.getBoundingClientRect(), g = qb.getBoundingClientRect(); burst(qb, r.left - g.left + r.width / 2, r.top - g.top + r.height / 2, 12);
  }).observe(qb, { subtree: true, attributes: true, attributeFilter: ["class"] });
})();
