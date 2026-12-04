// Конструктор конверта для капсулы времени: цвет, узор, печать и наклейки (фото-вырезки из stickers.webp и векторные украшения).
// Выбор сохраняется вместе с капсулой и показывается на запечатанном конверте.
(() => {
  const page = document.querySelector('article.page[data-module="wish"]'), S = window.STK || { W: 1, H: 1, items: [] };
  const COLORS = [["Сургуч", "var(--cranberry)"], ["Бордо", "var(--cranberry-dark)"], ["Ночь", "var(--night-hi)"], ["Бумага", "var(--paper-lo)"], ["Металл", "var(--foil-shadow)"], ["Иней", "var(--mist)"]];
  const PATS = ["Без узора", "Снежинки", "Звёзды", "Полоски"], SEALS = ["Металл", "Сургуч", "Звезда", "Без печати"];
  const sv = (vb, body) => `<svg viewBox="${vb}" aria-hidden="true">${body}</svg>`;
  const VEC = [
    { ar: 1, svg: sv("0 0 40 40", '<path d="M20 0C21 12 28 19 40 20 28 21 21 28 20 40 19 28 12 21 0 20 12 19 19 12 20 0Z" style="fill:var(--foil-light);stroke:var(--foil-dark)" stroke-width="1"/>') },
    { ar: 1, svg: sv("0 0 40 40", '<g style="stroke:var(--foil-light)" stroke-width="2.4" stroke-linecap="round" fill="none"><path d="M20 3v34M5 11.5l30 17M5 28.5l30-17M20 9l-4-4M20 9l4-4M20 31l-4 4M20 31l4 4"/></g>') },
    { ar: 1.3, svg: sv("0 0 52 40", '<path d="M26 20c-6-10-18-8-22-2 6 4 14 6 22 2ZM26 20c6-10 18-8 22-2-6 4-14 6-22 2Z" style="fill:var(--foil-dark)"/><circle cx="26" cy="24" r="4.4" style="fill:var(--cranberry-hi)"/><circle cx="20" cy="28" r="3.8" style="fill:var(--cranberry)"/><circle cx="32" cy="28" r="3.8" style="fill:var(--cranberry)"/>') },
    { ar: 1.5, svg: sv("0 0 60 40", '<path d="M30 20C20 4 4 4 4 14c0 8 14 10 26 6ZM30 20C40 4 56 4 56 14c0 8-14 10-26 6Z" style="fill:var(--cranberry-hi)"/><path d="M30 20l-8 18 8-6 8 6Z" style="fill:var(--cranberry)"/><rect x="25" y="15" width="10" height="10" rx="3" style="fill:var(--cranberry-dark)"/>') },
    { ar: 3.3, svg: sv("0 0 100 30", '<rect x="1" y="2" width="98" height="26" style="fill:var(--foil);opacity:.7"/><path d="M1 2l4 4-4 4 4 4-4 4 4 4-4 4M99 2l-4 4 4 4-4 4 4 4-4 4 4 4" fill="none" style="stroke:var(--paper)" stroke-width="2"/><path d="M12 2v26M30 2v26M48 2v26M66 2v26M84 2v26" style="stroke:var(--paper)" stroke-opacity=".5" stroke-width="3"/>') },
    { ar: 1, svg: sv("0 0 50 50", '<circle cx="25" cy="25" r="23" style="fill:var(--foil);stroke:var(--foil-dark)" stroke-width="2"/><circle cx="25" cy="25" r="18" fill="none" style="stroke:var(--foil-dark)" stroke-dasharray="2 3"/><text x="25" y="31" text-anchor="middle" font-family="Georgia,serif" font-size="15" font-weight="700" style="fill:var(--ink)">2027</text>') },
    { ar: 1.15, svg: sv("0 0 46 40", '<path d="M23 38C2 24 2 6 14 4c6-1 9 3 9 6 0-3 3-7 9-6 12 2 12 20-9 34Z" style="fill:var(--cranberry-hi);stroke:var(--cranberry-dark)" stroke-width="1.4"/><path d="M12 10c2-3 6-3 8 0" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>') },
    { ar: 1.9, svg: sv("0 0 76 40", '<path d="M10 2h60l5 8v28H10L1 20Z" style="fill:var(--paper-hi);stroke:var(--foil-shadow)" stroke-width="1.6"/><circle cx="12" cy="20" r="3.4" style="fill:var(--foil)"/><text x="42" y="25" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="13" style="fill:var(--ink)">Для тебя</text>') },
    { ar: 1, svg: sv("0 0 40 40", '<path d="M20 2l5.4 12.2L38.6 15l-10 8.6L31.6 37 20 30l-11.6 7 3.2-13.4-10-8.6 13.2-.8Z" style="fill:var(--foil);stroke:var(--foil-dark)" stroke-width="1.2"/>') }
  ];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), uid = () => Math.random().toString(36).slice(2, 6);
  const norm = (c) => Object.assign({ color: 0, pat: 1, seal: 0, st: [] }, c || {});
  const initial = () => String((typeof ISSUE_CONFIG !== "undefined" && ISSUE_CONFIG.heroName) || "А").charAt(0).toUpperCase();

  function skNode(s) {
    const e = document.createElement("div"); e.className = "sk"; e.style.cssText = `left:${s.x}%;top:${s.y}%;--w:${s.w};--r:${s.r}deg`;
    if (s.k[0] === "a") { const [x, y, w, h] = S.items[+s.k.slice(1)] || [0, 0, 1, 1]; e.style.aspectRatio = `${w}/${h}`; e.style.backgroundImage = "url(stickers.webp)"; e.style.backgroundSize = `${(S.W / w * 100).toFixed(2)}% auto`; e.style.backgroundPosition = `${(x / (S.W - w) * 100).toFixed(3)}% ${(y / (S.H - h) * 100).toFixed(3)}%`; }
    else { const v = VEC[+s.k.slice(1)]; e.style.aspectRatio = v.ar; e.innerHTML = v.svg; }
    return e;
  }
  function render(host, cfg) {
    const c = norm(cfg), id = uid(), col = COLORS[c.color] || COLORS[0];
    const pat = [ "", `<pattern id="p${id}" width="34" height="34" patternUnits="userSpaceOnUse"><g fill="none" style="stroke:var(--foil-light)" stroke-width="1" stroke-linecap="round" opacity=".5"><path d="M17 8v18M9.2 12.5l15.6 9M9.2 21.5l15.6-9"/></g></pattern>`,
      `<pattern id="p${id}" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M15 6c.6 5 3 7.4 8 8-5 .6-7.4 3-8 8-.6-5-3-7.4-8-8 5-.6 7.4-3 8-8Z" style="fill:var(--foil-light)" opacity=".5"/></pattern>`,
      `<pattern id="p${id}" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0v22" style="stroke:var(--foil-light)" stroke-width="5" opacity=".28"/></pattern>` ][c.pat] || "";
    host.innerHTML = `<div class="ea" style="--env:${col[1]}"><svg class="ea-svg" viewBox="0 0 300 206" aria-hidden="true"><defs>${pat}</defs><rect width="300" height="206" rx="9" style="fill:var(--env)"/>
      <path d="M0 0L150 112 0 206Z" fill="rgba(0,0,0,.11)"/><path d="M300 0L150 112 300 206Z" fill="rgba(0,0,0,.11)"/><path d="M0 206L150 102 300 206Z" fill="rgba(255,255,255,.1)"/>${c.pat ? `<rect width="300" height="206" rx="9" fill="url(#p${id})"/>` : ""}
      <path d="M0 0H300L150 120Z" style="fill:var(--env)"/><path d="M0 0H300L150 120Z" fill="rgba(255,255,255,.1)"/><path d="M0 0L150 120 300 0" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="2.2"/>
      <rect x="5" y="5" width="290" height="196" rx="6" fill="none" style="stroke:var(--foil)" stroke-opacity=".55" stroke-width="1"/></svg>
      <i class="ea-seal s${c.seal}">${c.seal === 3 ? "" : c.seal === 2 ? "" : initial()}</i><div class="ea-stk"></div></div>`;
    const stk = host.querySelector(".ea-stk"); c.st.forEach((s, i) => { const n = skNode(s); n.dataset.i = i; stk.appendChild(n); });
    return host.querySelector(".ea");
  }
  const sparks = (host) => { for (let i = 0; i < 12; i++) { const s = document.createElement("i"), a = i / 12 * 6.28, r = 30 + Math.random() * 40; s.className = "ea-sp"; s.style.cssText = `--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r}px`; host.appendChild(s); setTimeout(() => s.remove(), 1000); } };
  function sealFx(host) { const sl = host.querySelector(".ea-seal"); if (!sl) return; sl.classList.remove("stamp"); void sl.offsetWidth; sl.classList.add("stamp"); setTimeout(() => sparks(host.querySelector(".ea")), 380); window.soundFX && soundFX.sfx && soundFX.sfx("pop"); }

  const cfg = norm(); let sel = -1;
  function build() {
    const actions = page.querySelector(".capsule-actions"); if (!actions) return;
    const box = document.createElement("section"); box.className = "cenv";
    const th = (VEC.map((v, i) => `<button type="button" class="ea-th ea-thv" data-k="v${i}" aria-label="Украшение ${i + 1}">${v.svg}</button>`).join("")) +
      S.items.map(([x, y, w, h], i) => `<button type="button" class="ea-th" data-k="a${i}" aria-label="Наклейка ${i + 1}" style="aspect-ratio:${w}/${h};background-image:url(stickers.webp);background-size:${(S.W / w * 100).toFixed(2)}% auto;background-position:${(x / (S.W - w) * 100).toFixed(3)}% ${(y / (S.H - h) * 100).toFixed(3)}%"></button>`).join("");
    box.innerHTML = `<h3 class="cenv-h">Оформи конверт</h3><p class="cenv-sub">Выбери цвет, узор и печать, добавь наклейки и двигай их пальцем. В этом конверте письмо дождётся декабря 2027.</p>
      <div class="cenv-stage" id="cenv-stage"></div>
      <div class="cenv-sel" hidden><button type="button" data-a="-">Меньше</button><button type="button" data-a="+">Больше</button><button type="button" data-a="r">Повернуть</button><button type="button" data-a="x">Убрать</button></div>
      <div class="cenv-row"><span>Цвет</span><div class="cenv-sw">${COLORS.map((c, i) => `<button type="button" data-c="${i}" aria-label="${c[0]}" style="--sw:${c[1]}"></button>`).join("")}</div></div>
      <div class="cenv-row"><span>Узор</span><div class="cenv-ch">${PATS.map((p, i) => `<button type="button" data-p="${i}">${p}</button>`).join("")}</div></div>
      <div class="cenv-row"><span>Печать</span><div class="cenv-ch">${SEALS.map((p, i) => `<button type="button" data-s="${i}">${p}</button>`).join("")}</div></div>
      <div class="cenv-row"><span>Наклейки</span><button type="button" class="cap-btn" data-a="clear">Убрать все</button></div><div class="cenv-tray" role="list">${th}</div>`;
    actions.parentNode.insertBefore(box, actions);
    const stage = box.querySelector("#cenv-stage"), bar = box.querySelector(".cenv-sel");
    const draw = () => { render(stage, cfg); const stk = stage.querySelector(".ea-stk"); stk.querySelectorAll(".sk").forEach((n) => n.classList.toggle("sel", +n.dataset.i === sel)); bar.hidden = sel < 0;
      box.querySelectorAll("[data-c]").forEach((b) => b.classList.toggle("on", +b.dataset.c === cfg.color)); box.querySelectorAll("[data-p]").forEach((b) => b.classList.toggle("on", +b.dataset.p === cfg.pat)); box.querySelectorAll("[data-s]").forEach((b) => b.classList.toggle("on", +b.dataset.s === cfg.seal)); };
    draw();
    box.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.c) cfg.color = +b.dataset.c; else if (b.dataset.p) cfg.pat = +b.dataset.p; else if (b.dataset.s) { cfg.seal = +b.dataset.s; window.soundFX && soundFX.sfx && soundFX.sfx("tick"); }
      else if (b.dataset.k) { if (cfg.st.length >= 16) return; cfg.st.push({ k: b.dataset.k, x: 16 + Math.random() * 68, y: 24 + Math.random() * 52, w: b.dataset.k[0] === "a" ? 20 : 15, r: Math.round(Math.random() * 24 - 12) }); sel = cfg.st.length - 1; window.soundFX && soundFX.sfx && soundFX.sfx("tick"); }
      else if (b.dataset.a === "clear") { cfg.st = []; sel = -1; }
      else if (b.dataset.a && sel >= 0) { const s = cfg.st[sel]; if (b.dataset.a === "-") s.w = clamp(s.w - 3, 7, 46); if (b.dataset.a === "+") s.w = clamp(s.w + 3, 7, 46); if (b.dataset.a === "r") s.r = (s.r + 20) % 360; if (b.dataset.a === "x") { cfg.st.splice(sel, 1); sel = -1; } }
      else return;
      draw();
    });
    let drag = null;
    stage.addEventListener("pointerdown", (e) => { const n = e.target.closest(".sk"); if (!n) { if (sel >= 0) { sel = -1; draw(); } return; } const i = +n.dataset.i; if (sel !== i) { sel = i; draw(); } const el = stage.querySelector(`.sk[data-i="${i}"]`), r = stage.querySelector(".ea").getBoundingClientRect(), s = cfg.st[i];
      drag = { el, s, r, dx: e.clientX - (r.left + s.x / 100 * r.width), dy: e.clientY - (r.top + s.y / 100 * r.height) }; el.setPointerCapture(e.pointerId); bar.hidden = false; });
    stage.addEventListener("pointermove", (e) => { if (!drag) return; drag.s.x = clamp((e.clientX - drag.dx - drag.r.left) / drag.r.width * 100, -4, 104); drag.s.y = clamp((e.clientY - drag.dy - drag.r.top) / drag.r.height * 100, -6, 106); drag.el.style.left = drag.s.x + "%"; drag.el.style.top = drag.s.y + "%"; });
    ["pointerup", "pointercancel"].forEach((t) => stage.addEventListener(t, () => (drag = null)));
  }
  window.CapsuleEnv = { render, sealFx, get: () => JSON.parse(JSON.stringify(cfg)) };
  if (page && !page.dataset.off) build();
})();
