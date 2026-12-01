// Логика рубрик каталога: снежный шар, бенгальский огонь, гирлянда желаний, хлопушка, карты судьбы.
// Тексты можно заменить в config.js (блоки snowglobe, sparkler, lights, cracker, fate), иначе берутся эти.
(() => {
  const c = ISSUE_CONFIG, $ = (id) => document.getElementById(id);
  const V = (n) => getComputedStyle(document.documentElement).getPropertyValue("--" + n).trim();
  const calm = () => document.body.classList.contains("reduced-motion") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pageOf = (k) => { const p = document.querySelector(`article.page[data-module="${k}"]`); return p && !p.dataset.off ? p : null; };
  const whenOpened = (page, fn) => { let d = false; const f = () => { if (!d && page.classList.contains("active")) { d = true; fn(); } }; new MutationObserver(f).observe(page, { attributes: true, attributeFilter: ["class"] }); f(); };
  const R = Math.random;

  // 5. Карты судьбы
  const fp = pageOf("fate");
  if (fp) {
    const cards = (c.fate && c.fate.cards) || [{ label: "Прошлое", title: "Год, который тебя закалил", text: "Всё, через что ты прошла, сделало тебя мягче и сильнее одновременно." }, { label: "Настоящее", title: "Время для себя", text: "Сейчас лучший момент выдохнуть, улыбнуться и позволить себе праздник." }, { label: "Будущее", title: "Дорога к мечте", text: "Следующий год принесёт встречи и новости, которых ты давно ждала." }];
    const list = $("fate-list"); let seen = 0;
    cards.forEach((k) => {
      const d = document.createElement("button"); d.type = "button"; d.className = "fate-card";
      d.innerHTML = '<span class="fate-inner"><span class="fate-face fate-back"><i></i><b></b></span><span class="fate-face fate-front"><em></em><strong></strong><span></span></span></span>';
      d.querySelector(".fate-back b").textContent = k.label; d.querySelector("em").textContent = k.label; d.querySelector("strong").textContent = k.title; d.querySelector(".fate-front > span").textContent = k.text;
      d.onclick = () => { if (d.classList.contains("flip")) return; d.classList.add("flip"); window.soundFX && soundFX.playPageFlip(); if (++seen === cards.length) setTimeout(() => window.earnStar("fate"), 900); };
      list.appendChild(d);
    });
  }
})();
