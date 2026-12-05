// Эффекты для «Сотри и угадай» (ледяные искры) и скретч-карт (осыпающаяся фольга), украшения рамок. Логика рубрик не тронута.
(() => {
  const R = Math.random, V = (n) => getComputedStyle(document.documentElement).getPropertyValue("--" + n).trim();
  const calm = () => document.body.classList.contains("reduced-motion") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const bulbs = (n) => Array.from({ length: n }, (_, i) => { const u = (i + .5) / n, x = u * 100, y = 5 + Math.sin(u * Math.PI) * 8, c = i % 4 === 3 ? "var(--cranberry-hi)" : i % 4 === 1 ? "var(--foil-light)" : "#FFD58A";
    return `<circle class="bl" cx="${x.toFixed(1)}" cy="${(y + 3).toFixed(1)}" r="3" fill="${c}" opacity=".2" style="--dl:${(i * .3).toFixed(2)}s"/><ellipse class="bl" cx="${x.toFixed(1)}" cy="${(y + 2).toFixed(1)}" rx="1.2" ry="1.9" fill="${c}" style="--dl:${(i * .3).toFixed(2)}s"/>`; }).join("");
  const garland = `<svg class="vf-garland" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 5 Q50 22 100 5" fill="none" stroke="var(--foil-shadow)" stroke-opacity=".6" stroke-width=".5" vector-effect="non-scaling-stroke"/>${bulbs(13)}</svg>`;
  const put = (host, cls, css, ttl) => { const e = document.createElement("i"); e.className = cls; e.style.cssText = css; host.appendChild(e); setTimeout(() => e.remove(), ttl); return e; };
  let t1 = 0, t2 = 0;
  window.EraseFX = {
    move(host, x, y) { if (calm()) return; const n = performance.now(); if (n - t1 < 50) return; t1 = n; const a = R() * 6.28, r = 16 + R() * 26; put(host, "er-sp", `left:${x}px;top:${y}px;--s:${6 + R() * 7}px;--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r - 10}px`, 900); },
    done(host) { if (calm()) return; host.classList.remove("er-done"); void host.offsetWidth; host.classList.add("er-done"); for (let i = 0; i < 30; i++) { const a = R() * 6.28, r = 40 + R() * 70; put(host, "er-sp", `left:${R() * host.offsetWidth}px;top:${R() * host.offsetHeight}px;--s:${7 + R() * 8}px;--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r}px`, 1000); } }
  };
  window.ScratchFX = {
    move(card, x, y) { if (calm()) return; const n = performance.now(); if (n - t2 < 32) return; t2 = n; const cols = [V("foil-light"), V("foil"), V("foil-shadow"), "#fff"]; for (let k = 0; k < 2; k++) put(card, "sc-fl", `left:${x + (R() - .5) * 14}px;top:${y}px;--dx:${(R() - .5) * 46}px;--c:${cols[Math.floor(R() * 4)]}`, 1000); },
    done(card) { card.classList.add("sc-won"); if (calm()) return; for (let i = 0; i < 18; i++) { const a = R() * 6.28, r = 30 + R() * 50; put(card, "er-sp", `left:50%;top:50%;--s:${6 + R() * 8}px;--dx:${Math.cos(a) * r * 1.4}px;--dy:${Math.sin(a) * r}px`, 1000); } }
  };
  // Окно: гирлянда и снег на раме
  const st = document.getElementById("erase-stage");
  if (st && !st.closest(".er-win")) { const w = document.createElement("div"); w.className = "er-win"; st.parentNode.insertBefore(w, st); w.appendChild(st); w.insertAdjacentHTML("afterbegin", `<i class="vf-snow" aria-hidden="true"></i>${garland}`); }
  // Билеты: гирлянда над сеткой
  const sg = document.getElementById("scratch-grid");
  if (sg && !sg.closest(".sc-wrap")) { const w = document.createElement("div"); w.className = "sc-wrap"; sg.parentNode.insertBefore(w, sg); w.appendChild(sg); w.insertAdjacentHTML("afterbegin", garland.replace("vf-garland", "vf-garland sc-g")); }
})();
