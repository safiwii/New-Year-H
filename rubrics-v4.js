// Партия 5: конверт, цифры года, «Найди пару», стирание фото, карты судьбы
(() => {
  const run = () => {
    const c = ISSUE_CONFIG, $ = (id) => document.getElementById(id), R = Math.random;
    const snd = (n, a) => window.soundFX && soundFX.sfx(n, a);
    const pageOf = (k) => { const p = document.querySelector(`article.page[data-module="${k}"]`); return p && !p.dataset.off ? p : null; };
    const calm = () => document.body.classList.contains("reduced-motion") || matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ===== Конверт: клапан с золотой кромкой, печать на кончике клапана, шитьё и уголки =====
    const card = document.querySelector(".envelope-card");
    if (card && !card.querySelector(".env-flap")) card.insertAdjacentHTML("afterbegin", '<svg class="env-flap" viewBox="0 0 320 150" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="efg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--night-hi)"/><stop offset="1" stop-color="var(--midnight)"/></linearGradient></defs><path d="M0 0H320L160 146Z" fill="url(#efg)" stroke="var(--foil)" stroke-width="1.6" stroke-linejoin="round" vector-effect="non-scaling-stroke"/><path d="M16 0L160 128 304 0" fill="none" stroke="var(--foil)" stroke-opacity=".4" stroke-dasharray="2 5" vector-effect="non-scaling-stroke"/></svg><i class="env-stitch"></i><i class="env-c env-c1"></i><i class="env-c env-c2"></i><i class="env-c env-c3"></i><i class="env-c env-c4"></i>');

    // ===== Цифры года: число набирается, как счётчик =====
    const sp = pageOf("stats");
    if (sp) {
      const num = sp.querySelector(".stat-big-number");
      if (num) {
        let busy = false, doneTxt = "";
        new MutationObserver(() => {
          if (busy || num.textContent === doneTxt) return; const txt = num.textContent, m = txt.match(/\d[\d\s.,]*/); if (!m || calm()) return;
          const target = parseFloat(m[0].replace(/\s/g, "").replace(",", ".")), pre = txt.slice(0, m.index), post = txt.slice(m.index + m[0].length); if (!isFinite(target) || target < 2) return;
          busy = true; const t0 = performance.now(), dur = 900 + Math.min(900, target * 3), fmt = (v) => Math.round(v).toLocaleString("ru-RU"); let last = -1;
          (function step(now) { const k = sp.classList.contains("active") ? Math.min(1, (now - t0) / dur) : 1, e = 1 - Math.pow(1 - k, 3), v = target * e; num.textContent = pre + fmt(v) + post; const q = Math.floor(e * 14); if (q !== last) { last = q; snd("tick"); } if (k < 1) requestAnimationFrame(step); else { num.textContent = doneTxt = pre + fmt(target) + post; if (sp.classList.contains("active")) snd("bulb", 5); busy = false; } })(t0);
        }).observe(num, { childList: true, characterData: true, subtree: true });
      }
    }

    // ===== «Найди пару»: звуки переворота и совпадения =====
    const pp = pageOf("pairs");
    if (pp) new MutationObserver((ms) => ms.forEach((m) => { const e = m.target; if (!e.classList || !e.classList.contains("memory-card")) return; if (e.classList.contains("matched") && !e.dataset.m) { e.dataset.m = 1; snd("reveal"); } else if (e.classList.contains("open") && !e.dataset.o) { e.dataset.o = 1; snd("tick"); } else if (!e.classList.contains("open")) delete e.dataset.o; })).observe(pp, { subtree: true, attributes: true, attributeFilter: ["class"] });

    // ===== «Сотри и угадай»: подсказка-касание на каждом новом кадре =====
    const ep = pageOf("erase");
    if (ep) { const st = $("erase-stage"); if (st) new MutationObserver(() => { const cv = st.querySelector("canvas"); if (cv && !cv.dataset.h && !cv.classList.contains("wiped")) { cv.dataset.h = 1; const h = document.createElement("i"); h.className = "erase-hand"; st.appendChild(h); cv.addEventListener("pointerdown", () => h.remove(), { once: true }); } }).observe(st, { childList: true }); }

    // ===== Карты судьбы: таро с рисунком луны, солнца и звезды =====
    const fp = pageOf("fate");
    if (fp) {
      const cards = (c.fate && c.fate.cards) || [{ label: "Прошлое", title: "Год, который тебя закалил", text: "Всё, через что ты прошла, сделало тебя мягче и сильнее одновременно." }, { label: "Настоящее", title: "Время для себя", text: "Сейчас лучший момент выдохнуть, улыбнуться и позволить себе праздник." }, { label: "Будущее", title: "Дорога к мечте", text: "Следующий год принесёт встречи и новости, которых ты давно ждала." }];
      const A = 'viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
      const ART = [
        `<svg ${A}><circle cx="50" cy="50" r="36" stroke-opacity=".5"/><path d="M58 24a28 28 0 1 0 0 52 22 22 0 1 1 0-52z" fill="rgba(var(--foil-rgb),.2)"/><path d="M72 30l1.8 4 4 1.8-4 1.8-1.8 4-1.8-4-4-1.8 4-1.8zM76 60l1.2 2.6 2.6 1.2-2.6 1.2-1.2 2.6-1.2-2.6-2.6-1.2 2.6-1.2z" fill="currentColor"/></svg>`,
        `<svg ${A}><circle cx="50" cy="50" r="15" fill="rgba(var(--foil-rgb),.25)"/><circle cx="50" cy="50" r="26" stroke-opacity=".5"/>${Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 6.283, l = i % 2 ? 36 : 42; return `<path d="M${(50 + Math.cos(a) * 30).toFixed(1)} ${(50 + Math.sin(a) * 30).toFixed(1)}L${(50 + Math.cos(a) * l).toFixed(1)} ${(50 + Math.sin(a) * l).toFixed(1)}"/>`; }).join("")}</svg>`,
        `<svg ${A}><path d="M50 14l7 22 23 .5-18 14 6.5 22.5L50 60 31.5 73 38 50.5 20 36.5 43 36z" fill="rgba(var(--foil-rgb),.22)"/><path d="M20 84q18-4 34-20M30 90q16-2 28-14" stroke-opacity=".5"/><circle cx="82" cy="22" r="2" fill="currentColor"/><circle cx="16" cy="30" r="1.6" fill="currentColor"/></svg>`
      ];
      const list = $("fate-list"); list.innerHTML = ""; let seen = 0;
      cards.forEach((k, i) => {
        const d = document.createElement("button"); d.type = "button"; d.className = "tarot";
        d.innerHTML = `<span class="tarot-in"><span class="tr-face tr-back"><i class="tr-c a"></i><i class="tr-c b"></i><i class="tr-c c"></i><i class="tr-c d"></i><span class="tr-art">${ART[i % ART.length]}</span><b></b></span><span class="tr-face tr-front"><span class="tr-art sm">${ART[i % ART.length]}</span><span class="tr-txt"><em></em><strong></strong><span></span></span></span></span>`;
        d.querySelector(".tr-back b").textContent = k.label; d.querySelector("em").textContent = k.label; d.querySelector("strong").textContent = k.title; d.querySelector(".tr-txt > span").textContent = k.text;
        d.onclick = () => { if (d.classList.contains("flip")) return; d.classList.add("flip"); snd("reveal"); setTimeout(() => snd("bulb", 2 + i * 2), 350); if (++seen === cards.length) setTimeout(() => { snd("win"); window.earnStar("fate"); }, 900); };
        list.appendChild(d);
      });
    }
  };
  if (document.readyState === "complete") run(); else window.addEventListener("load", run);
})();
