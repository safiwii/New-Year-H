// Сцены для снежного шара, бенгальского огня, гирлянды желаний и хлопушки: полки, пейзаж, окно, стол, наклейки из stickers.webp. Логика рубрик не тронута.
(() => {
  const R = Math.random, S = window.STK, pageOf = (k) => document.querySelector(`article.page[data-module="${k}"]`);
  const bulbs = (n) => Array.from({ length: n }, (_, i) => { const u = (i + .5) / n, x = u * 100, y = 5 + Math.sin(u * Math.PI) * 8, c = i % 4 === 3 ? "var(--cranberry-hi)" : i % 4 === 1 ? "var(--foil-light)" : "#FFD58A";
    return `<circle class="bl" cx="${x.toFixed(1)}" cy="${(y + 3).toFixed(1)}" r="3" fill="${c}" opacity=".2" style="--dl:${(i * .3).toFixed(2)}s"/><ellipse class="bl" cx="${x.toFixed(1)}" cy="${(y + 2).toFixed(1)}" rx="1.2" ry="1.9" fill="${c}" style="--dl:${(i * .3).toFixed(2)}s"/>`; }).join("");
  const garland = () => `<svg class="fd-gar" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 5 Q50 22 100 5" fill="none" stroke="var(--foil-shadow)" stroke-opacity=".6" stroke-width=".5" vector-effect="non-scaling-stroke"/>${bulbs(13)}</svg>`;
  // наклейка из атласа: [номер, left%, top%, ширина в % контейнера, поворот, якорь: "b" — снизу, z]
  const deco = (host, list) => { if (!S) return; host.classList.add("fd-host"); list.forEach(([i, x, y, w, r, anchor, z]) => { const it = S.items[i]; if (!it) return; const [sx, sy, sw, sh] = it, e = document.createElement("i"); e.className = "fd";
    e.style.cssText = `left:${x}%;top:${y}%;--w:${w};--r:${r || 0}deg;--ty:${anchor === "b" ? "-100%" : "-50%"};--z:${z || 3};aspect-ratio:${sw}/${sh};background-image:url(stickers.webp);background-size:${(S.W / sw * 100).toFixed(2)}% auto;background-position:${(sx / (S.W - sw) * 100).toFixed(3)}% ${(sy / (S.H - sh) * 100).toFixed(3)}%`; host.appendChild(e); }); };
  const wrap = (el, cls) => { if (!el || el.closest("." + cls)) return null; const w = document.createElement("div"); w.className = cls; el.parentNode.insertBefore(w, el); w.appendChild(el); return w; };
  const flakes = (host, cls, n) => { const w = document.createElement("div"); w.className = cls; for (let i = 0; i < n; i++) { const f = document.createElement("i"); f.style.cssText = `left:${R() * 100}%;--s:${(2 + R() * 3).toFixed(1)}px;--dx:${(R() * 40 - 20).toFixed(0)}px;animation-duration:${(5 + R() * 6).toFixed(1)}s;animation-delay:${(-R() * 8).toFixed(1)}s`; w.appendChild(f); } host.appendChild(w); return w; };

  function go() {
    // Снежный шар
    const gl = document.querySelector(".gl");
    if (gl && pageOf("snowglobe") && !pageOf("snowglobe").dataset.off) { const sc = wrap(gl, "gl-scene"); if (sc) { sc.insertAdjacentHTML("afterbegin", garland()); deco(sc, [[51, 6, 4, 13, -8, "t", 5], [51, 94, 4, 13, 8, "t", 5], [54, 12, 99, 10, 0, "b", 2], [86, 5, 99, 9, -6, "b", 2], [63, 90, 99, 17, 0, "b", 2], [15, 97, 99, 11, 8, "b", 2], [13, 80, 22, 7, 0, "t", 5]]); } }
    // Бенгальский огонь: ночной пейзаж за холстом
    const st = document.querySelector(".spark-stage");
    if (st && pageOf("sparkler") && !st.closest(".sk-wrap")) {
      const w = wrap(st, "sk-wrap"); let stars = "", pines = "";
      for (let i = 0; i < 46; i++) stars += `<circle class="sk-star" cx="${(R() * 320).toFixed(0)}" cy="${(R() * 210).toFixed(0)}" r="${(.5 + R() * 1.4).toFixed(1)}" fill="#fff" style="animation-delay:${(R() * 4).toFixed(1)}s"/>`;
      [[22, 292, 64], [58, 300, 82], [96, 288, 56], [236, 296, 86], [276, 288, 66], [304, 298, 78], [198, 284, 52]].forEach(([x, y, h], i) => { pines += `<path d="M${x} ${y - h}l${h * .3} ${h * .42}h-${h * .14}l${h * .36} ${h * .38}h-${h * .16}l${h * .4} ${h * .3}H${x - h * .4}l${h * .4}-${h * .3}h-${h * .16}l${h * .36}-${h * .38}h-${h * .14}z" fill="var(--midnight-deep)" opacity=".96"/>`; if (i % 2 === 0) for (let k = 0; k < 6; k++) pines += `<circle class="sk-star" cx="${x + (R() - .5) * h * .5}" cy="${y - h * (.2 + k * .12)}" r="1.8" fill="${k % 2 ? "var(--cranberry-hi)" : "#FFD58A"}" style="animation-delay:${(R() * 3).toFixed(1)}s"/>`; });
      st.insertAdjacentHTML("afterbegin", `<svg class="sk-scene" viewBox="0 0 320 380" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="skg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--midnight-deep)"/><stop offset=".62" stop-color="var(--night-hi)"/><stop offset="1" stop-color="var(--mist)" stop-opacity=".55"/></linearGradient><radialGradient id="skm"><stop offset="0" stop-color="var(--foil-light)" stop-opacity=".6"/><stop offset="1" stop-color="var(--foil-light)" stop-opacity="0"/></radialGradient></defs>
        <rect width="320" height="380" fill="url(#skg)"/>${stars}<circle cx="246" cy="72" r="46" fill="url(#skm)"/><circle cx="246" cy="72" r="17" style="fill:var(--foil-light)"/><circle cx="254" cy="67" r="15" style="fill:var(--night-hi)" opacity=".92"/>
        <path d="M0 262C50 226 96 244 150 232S260 210 320 240V380H0Z" style="fill:var(--mist)" opacity=".34"/><path d="M0 290C60 262 120 280 186 266S290 258 320 276V380H0Z" style="fill:var(--paper)" opacity=".8"/>${pines}<path d="M0 318C70 300 130 322 200 308S290 300 320 314V380H0Z" style="fill:var(--paper-hi)"/>
        <g><rect x="120" y="262" width="52" height="36" style="fill:var(--midnight-deep)"/><path d="M112 264L146 238 180 264Z" style="fill:var(--paper)"/><rect class="sk-star" x="128" y="272" width="12" height="12" style="fill:var(--foil-light)"/><rect class="sk-star" x="152" y="272" width="12" height="12" style="fill:var(--foil-light)" style="animation-delay:1s"/></g></svg>`);
      flakes(st, "sk-snow", 22); w.insertAdjacentHTML("afterbegin", garland()); deco(w, [[74, 2, 1, 15, -20, "m", 7], [82, 98, 1, 14, 18, "m", 7], [31, 6, 99, 12, 0, "b", 7], [54, 95, 99, 9, 0, "b", 7]]);
    }
    // Гирлянда желаний: окно, шторы, подоконник
    const room = document.getElementById("lt-room");
    if (room && !room.querySelector(".lt-sill")) {
      room.insertAdjacentHTML("afterbegin", '<i class="lt-mull" aria-hidden="true"></i>'); room.insertAdjacentHTML("beforeend", '<i class="lt-sill" aria-hidden="true"></i>'); flakes(room, "", 0);
      for (let i = 0; i < 16; i++) { const f = document.createElement("i"); f.className = "lt-fl"; f.style.cssText = `left:${R() * 100}%;--s:${(2 + R() * 3).toFixed(1)}px;--dx:${(R() * 40 - 20).toFixed(0)}px;animation-duration:${(5 + R() * 6).toFixed(1)}s;animation-delay:${(-R() * 8).toFixed(1)}s`; room.appendChild(f); }
      deco(room, [[52, 30, 93, 17, 0, "b", 5], [49, 58, 93, 14, 0, "b", 5], [27, 80, 93, 18, 0, "b", 5], [54, 46, 93, 8, 0, "b", 5]]);
    }
    // Хлопушка: праздничный стол
    const ck = document.getElementById("ck");
    if (ck && pageOf("cracker")) { const t = wrap(ck, "cr-table"); if (t) { t.insertAdjacentHTML("beforeend", '<i class="cr-candle" aria-hidden="true"></i>'); deco(t, [[31, 11, 14, 17, -14, "m", 4], [80, 90, 12, 11, 8, "m", 4], [54, 86, 89, 11, 0, "m", 4], [4, 91, 62, 12, 20, "m", 4], [83, 15, 86, 14, 10, "m", 4], [82, 50, 96, 16, 0, "m", 4], [9, 83, 36, 11, -10, "m", 4]]); } }
  }
  if (document.readyState === "complete") go(); else addEventListener("load", go);
})();
