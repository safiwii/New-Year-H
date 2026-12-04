// Украшения для «Мы вместе» и видео-послания. Только оформление: логика рубрик не тронута.
(() => {
  const C = typeof ISSUE_CONFIG !== "undefined" ? ISSUE_CONFIG : {};
  const bulbs = (n) => Array.from({ length: n }, (_, i) => { const u = (i + .5) / n, x = u * 100, y = 5 + Math.sin(u * Math.PI) * 8, c = i % 4 === 3 ? "var(--cranberry-hi)" : i % 4 === 1 ? "var(--foil-light)" : "#FFD58A";
    return `<circle class="bl" cx="${x.toFixed(1)}" cy="${(y + 3).toFixed(1)}" r="3" fill="${c}" opacity=".2" style="--dl:${(i * .3).toFixed(2)}s"/><ellipse class="bl" cx="${x.toFixed(1)}" cy="${(y + 2).toFixed(1)}" rx="1.2" ry="1.9" fill="${c}" style="--dl:${(i * .3).toFixed(2)}s"/>`; }).join("");
  const garland = (cls) => `<svg class="${cls}" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 5 Q50 22 100 5" fill="none" stroke="var(--foil-shadow)" stroke-opacity=".6" stroke-width=".5" vector-effect="non-scaling-stroke"/>${bulbs(13)}</svg>`;

  // Мы вместе: кольцо из 100 огоньков, горят столько, сколько дней прошло после последней сотни
  const tp = document.querySelector('article.page[data-module="together"]'), box = tp && tp.querySelector(".stat-showcase");
  if (box && C.together && !box.querySelector(".tg-fx")) {
    const days = Math.max(0, Math.floor((Date.now() - new Date(C.together.since)) / 864e5)), lit = days % 100;
    const dots = Array.from({ length: 100 }, (_, i) => { const a = i * Math.PI / 50 - Math.PI / 2, on = i < lit; return `<circle cx="${(100 + Math.cos(a) * 92).toFixed(1)}" cy="${(100 + Math.sin(a) * 92).toFixed(1)}" r="${on ? 2.2 : 1.3}" class="tg-d${on ? " on" : ""}" style="--d:${(i * .045).toFixed(2)}s"/>`; }).join("");
    box.insertAdjacentHTML("afterbegin", `<div class="tg-fx" aria-hidden="true"><svg viewBox="0 0 200 200">${dots}<path class="tg-heart" transform="translate(0 -8)" d="M100 22c-9-7-14-12-14-17 0-5 4-8 8-8 3 0 5 2 6 4 1-2 3-4 6-4 4 0 8 3 8 8 0 5-5 10-14 17z"/></svg></div>` + garland("st-garland"));
    const place = () => { const n = document.getElementById("together-number"), fx = box.querySelector(".tg-fx"); if (n && fx) fx.style.top = (n.offsetTop + n.offsetHeight / 2 - fx.offsetHeight / 2) + "px"; };
    place(); addEventListener("resize", place); addEventListener("load", place); new MutationObserver(place).observe(tp, { attributes: true, attributeFilter: ["class"] });
  }

  // Видео-послание: гирлянда и снег на раме, мерцающие искры
  const fr = document.getElementById("video-frame");
  if (fr && !fr.querySelector(".vf-garland")) {
    fr.insertAdjacentHTML("beforeend", `<i class="vf-snow" aria-hidden="true"></i>${garland("vf-garland")}` + [[6, 12], [94, 22], [88, 84], [10, 78]].map(([x, y], i) => `<i class="vf-sp" style="left:${x}%;top:${y}%;animation-delay:${i * .8}s"></i>`).join(""));
  }
})();
