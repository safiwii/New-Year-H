// Модули выпуска: какие рубрики включены, сколько звёзд, какая палитра. Читает ISSUE_CONFIG.modules и .palette
(() => {
  const c = ISSUE_CONFIG;
  const CORE = ["tree", "voices", "soundtrack", "editorial", "stats", "pairs", "quiz", "jar", "advent", "wish"];
  const EXTRA = ["together", "video", "erase", "scratch", "wheel", "snowglobe", "sparkler", "lights", "cracker", "fate", "table", "yearmap", "coupons", "bingo", "horoscope", "friends"]; // дополнительные: включаются только явным true
  const on = {};
  CORE.forEach((k) => (on[k] = !c.modules || c.modules[k] !== false));
  EXTRA.forEach((k) => (on[k] = !!(c.modules && c.modules[k])));
  const pad = (n) => String(n).padStart(2, "0");
  document.documentElement.dataset.palette = c.palette || "midnight";
  const tc = document.querySelector('meta[name="theme-color"]');
  if (tc) tc.content = getComputedStyle(document.documentElement).getPropertyValue("--midnight").trim() || tc.content;

  const PAGE_OF = {};
  let n = 0, rub = 0;
  document.querySelectorAll("article.page").forEach((a) => {
    const key = a.dataset.module || null, p = Number(a.dataset.page);
    if (key && !on[key]) { a.dataset.off = "1"; return; }
    a.dataset.page = n;
    if (key) PAGE_OF[key] = n; else if (p === 12) PAGE_OF.finale = n;
    const spans = a.querySelectorAll(".running-header span");
    if (spans.length > 1) {
      if (key) spans[0].textContent = `${pad(++rub)} · ${a.dataset.rubric}`;
      spans[1].textContent = pad(n);
    }
    n++;
  });

  // Звёзды: по одной за каждую включённую рубрику плюс тайные, которые остались на видимых страницах
  const keys = [...document.querySelectorAll("article.page[data-module]")].map((a) => a.dataset.module).filter((k) => on[k]);
  const secret = [10, 11].filter((i) => {
    const b = document.querySelector(`.hidden-star-btn[data-secret-star="${i}"]`);
    return b && !b.closest("[data-off]");
  });
  const total = keys.length + secret.length;

  // Тексты и сетка звёзд подстраиваются под число рубрик
  const words = ["", "одну", "две", "три", "четыре", "пять", "шесть", "семь", "восемь", "девять", "десять", "одиннадцать", "двенадцать", "тринадцать", "четырнадцать"];
  const nR = keys.length, rWord = nR === 1 ? "рубрику" : nR < 5 ? "рубрики" : "рубрик";
  const sWord = ["", "тайную звезду", "две тайные звезды"][secret.length] || "";
  const sub = document.querySelector('.page[data-page="1"] .section-subtitle');
  if (sub) sub.textContent = `Пройдите ${nR === 1 ? "" : "все "}${words[nR] || nR} ${rWord}${sWord ? " и найдите " + sWord + " на страницах" : ""}, чтобы открыть бонус в полночь.`;
  const board = document.querySelector(".stars-board");
  if (board) board.style.gridTemplateColumns = `repeat(${total > 6 ? Math.ceil(total / 2) : total}, 1fr)`;

  window.PAGE_OF = PAGE_OF;
  window.STARS = {
    total,
    rubrics: keys.length,
    // номер звезды: число (старые вызовы) или имя рубрики ("together")
    slot: (i) => (typeof i === "string" ? keys.indexOf(i) : i < 10 ? keys.indexOf(CORE[i]) : secret.includes(i) ? keys.length + secret.indexOf(i) : -1)
  };
})();
