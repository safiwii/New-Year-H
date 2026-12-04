// Уголок воспоминаний: фото в рамках-полароидах расклеены сердцем по двум стенам угла комнаты.
// Фото берутся из config.js → gallery (или corner.items, если нужно больше). Для видео добавьте поле video: { src, video, caption, date }
(() => {
  const c = ISSUE_CONFIG, host = document.getElementById("corner"), page = document.querySelector('article.page[data-module="tree"]');
  if (!host || !page || page.dataset.off) return;
  const items = ((c.corner && c.corner.items) || c.gallery || []).filter((x) => x && x.src), n = items.length;
  if (!n) return;
  const MASK = ["01100110", "11111111", "11111111", "01111110", "00111100", "00011000"]; // сердце: 4 столбца на каждую стену
  const step = [5, 7, 3, 1].find((s) => n % s) || 1; // соседние фото не повторяются
  const seen = new Set(), snd = (a) => window.soundFX && soundFX.sfx && soundFX.sfx(a);
  const el = (tag, cls, css) => { const e = document.createElement(tag); if (cls) e.className = cls; if (css) e.style.cssText = css; return e; };

  host.innerHTML = '<div class="c-floor"></div><div class="c-walls"></div><div class="c-glow"></div>';
  const walls = host.querySelector(".c-walls"); let k = 0;
  ["l", "r"].forEach((side, w) => {
    const wall = el("div", "c-wall c-" + side);
    // гирлянда с тёплыми лампочками
    const bulbs = Array.from({ length: 9 }, (_, i) => { const u = (i + .5) / 9, x = u * 100, y = 5 + Math.sin(u * Math.PI * 2.2 + w) * 3 + 6, col = i % 4 === 3 ? "var(--cranberry-hi)" : i % 4 === 1 ? "var(--foil-light)" : "#FFD58A";
      return `<circle class="bl" cx="${x}" cy="${y + 3}" r="3.4" fill="${col}" opacity=".18" style="--dl:${(i * .37).toFixed(2)}s"/><ellipse class="bl" cx="${x}" cy="${y + 2}" rx="1.3" ry="2.1" fill="${col}" style="--dl:${(i * .37).toFixed(2)}s"/>`; }).join("");
    wall.innerHTML = `<svg class="c-garland" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 4 Q25 18 50 8 T100 9" fill="none" stroke="var(--foil-shadow)" stroke-opacity=".6" stroke-width=".5" vector-effect="non-scaling-stroke"/>${bulbs}</svg>`;
    [[18, 20, 15], [52, 34, 20], [82, 14, 13]].forEach(([x, len, z], i) => { const s = el("span", "hs", `left:${w ? x : 100 - x}%;--len:${len}px;--z:${z}px;animation-delay:${i * -1.3}s`); s.innerHTML = "<i></i>"; wall.appendChild(s); });
    const grid = el("div", "c-grid");
    MASK.forEach((row, r) => { for (let col = 0; col < 4; col++) {
      if (row[w * 4 + col] !== "1") continue;
      const idx = (k * step + (w ? 3 : 0)) % n, it = items[idx], b = el("button", "pol");
      b.type = "button"; b.dataset.i = idx; b.setAttribute("aria-label", it.caption || "Фото");
      b.style.cssText = `grid-column:${col + 1};grid-row:${r + 1};--r:${(((k * 37) % 7) - 3) * .9}deg;--d:${r * 110 + col * 40 + w * 60};--tr:${(k % 2 ? 1 : -1) * 5}deg`;
      b.innerHTML = '<img alt="" loading="lazy"><i class="tape"></i>' + (it.video ? '<b class="pl-play"></b>' : "");
      b.querySelector("img").src = it.src; grid.appendChild(b); k++; } });
    wall.appendChild(grid); walls.appendChild(wall);
  });
  for (let i = 0; i < 14; i++) host.appendChild(el("i", "cs", `left:${6 + R() * 88}%;top:${4 + R() * 70}%;--s:${(2 + R() * 3).toFixed(1)}px;animation-delay:${(R() * 4).toFixed(1)}s`));
  function R() { return Math.random(); }

  // Просмотр: то же окно-полароид, что и раньше; для видео вместо фото плеер
  const modal = document.getElementById("photo-modal"), img = document.getElementById("polaroid-img"), wrap = img.parentNode;
  const stop = () => { const v = wrap.querySelector("video"); if (v) { v.pause(); v.remove(); } img.hidden = false; };
  document.getElementById("close-photo-modal").addEventListener("click", stop);
  modal.addEventListener("click", (e) => { if (e.target === modal) { stop(); modal.classList.add("hidden"); } });
  host.addEventListener("click", (e) => {
    const b = e.target.closest(".pol"); if (!b) return; const i = +b.dataset.i, it = items[i];
    stop(); img.src = it.src; img.hidden = !!it.video;
    if (it.video) { const v = el("video"); v.src = it.video; v.poster = it.src; v.controls = true; v.playsInline = true; v.autoplay = true; wrap.appendChild(v); }
    document.getElementById("polaroid-date").textContent = it.date || ""; document.getElementById("polaroid-text").textContent = it.caption || "";
    modal.classList.remove("hidden"); snd("tick"); seen.add(i);
    if (seen.size >= Math.min(3, n)) window.earnStar && window.earnStar("tree");
  });
})();
