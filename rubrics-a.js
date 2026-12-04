// Украшения для колонки редактора и итогов в числах. Только оформление: логика рубрик не тронута.
(() => {
  const sheet = document.querySelector(".editorial-sheet");
  if (sheet && !sheet.querySelector(".ed-clip")) {
    let needles = "";
    for (let i = 0; i < 13; i++) { const u = i / 12, x = 6 + u * 70, y = 54 - u * 44 + Math.sin(u * 3) * 6; needles += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} l-7 -9 M${x.toFixed(1)} ${y.toFixed(1)} l8 4" />`; }
    sheet.insertAdjacentHTML("beforeend", `<i class="ed-clip" aria-hidden="true"></i><i class="ed-star" aria-hidden="true"></i>
      <svg class="ed-pine" viewBox="0 0 80 60" aria-hidden="true"><g fill="none" stroke="var(--foil-dark)" stroke-width="1.6" stroke-linecap="round"><path d="M6 54 C28 42 52 28 76 8"/>${needles}</g><circle cx="30" cy="40" r="3.4" fill="var(--cranberry)"/><circle cx="36" cy="43" r="3" fill="var(--cranberry)"/><circle cx="33" cy="47" r="2.8" fill="var(--cranberry-hi)"/></svg>`);
  }
  const box = document.getElementById("stat-showcase"), page = box && box.closest("article.page");
  if (box && !box.querySelector(".st-fx")) {
    const ticks = Array.from({ length: 60 }, (_, i) => { const a = i * 6 * Math.PI / 180, big = i % 5 === 0, r1 = big ? 88 : 92; return `<line x1="${(100 + Math.sin(a) * r1).toFixed(1)}" y1="${(100 - Math.cos(a) * r1).toFixed(1)}" x2="${(100 + Math.sin(a) * 97).toFixed(1)}" y2="${(100 - Math.cos(a) * 97).toFixed(1)}" stroke-width="${big ? 1.7 : .7}"/>`; }).join("");
    const sp = Array.from({ length: 9 }, (_, i) => { const a = i / 9 * 6.283 + .4, r = 40 + (i % 3) * 5; return `<i class="st-sp" style="left:${(50 + Math.cos(a) * r).toFixed(1)}%;top:${(50 + Math.sin(a) * r).toFixed(1)}%;--s:${(5 + i % 4 * 2)}px;animation-delay:${(i * .45).toFixed(2)}s"></i>`; }).join("");
    const bulbs = Array.from({ length: 11 }, (_, i) => { const u = (i + .5) / 11, x = u * 100, y = 6 + Math.sin(u * Math.PI) * 9, c = i % 4 === 3 ? "var(--cranberry-hi)" : i % 4 === 1 ? "var(--foil-light)" : "#FFD58A"; return `<circle class="bl" cx="${x.toFixed(1)}" cy="${(y + 3).toFixed(1)}" r="3" fill="${c}" opacity=".2" style="--dl:${(i * .3).toFixed(2)}s"/><ellipse class="bl" cx="${x.toFixed(1)}" cy="${(y + 2).toFixed(1)}" rx="1.2" ry="1.9" fill="${c}" style="--dl:${(i * .3).toFixed(2)}s"/>`; }).join("");
    box.insertAdjacentHTML("afterbegin", `<div class="st-fx" aria-hidden="true"><svg class="st-dial" viewBox="0 0 200 200" stroke="var(--foil)" fill="none" stroke-linecap="round"><circle cx="100" cy="100" r="99" stroke-opacity=".4" stroke-width=".6"/><circle cx="100" cy="100" r="80" stroke-opacity=".28" stroke-width=".6" stroke-dasharray="1 5"/>${ticks}</svg>${sp}</div>
      <svg class="st-garland" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 5 Q50 24 100 5" fill="none" stroke="var(--foil-shadow)" stroke-opacity=".6" stroke-width=".5" vector-effect="non-scaling-stroke"/>${bulbs}</svg>`);
    const place = () => { const n = document.getElementById("stat-number"), fx = box.querySelector(".st-fx"); if (n && fx) fx.style.top = (n.offsetTop + n.offsetHeight / 2 - fx.offsetHeight / 2) + "px"; };
    place(); addEventListener("resize", place); addEventListener("load", place);
    page && new MutationObserver(place).observe(page, { attributes: true, attributeFilter: ["class"] });
  }
})();

