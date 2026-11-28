// Проверка заказа: откройте сайт с «?check» в конце адреса, например index.html?check
(() => {
  if (!/[?&]check\b/.test(location.search) || typeof ISSUE_CONFIG === "undefined") return;
  const c = ISSUE_CONFIG, bad = [], ok = [];
  const need = (arr, min, max, label) => ((arr && arr.length >= min && arr.length <= max) ? ok : bad).push(`${label}: ${arr ? arr.length : 0} (нужно ${min}–${max})`);
  const on = (k) => !c.modules || c.modules[k] !== false;
  if (on("tree")) need(c.gallery, 8, 12, "Фото в ёлке"); if (on("voices")) need(c.voices, 3, 6, "Голоса и лица"); if (on("soundtrack")) need(c.soundtrack, 5, 7, "Треки");
  if (on("stats")) need(c.stats, 6, 6, "Цифры года"); if (on("quiz")) need(c.quiz, 6, 8, "Вопросы квиза"); if (on("jar")) need(c.cookies, 12, 20, "Печеньки"); if (on("advent")) need(c.advent, 12, 12, "Дверцы адвента");
  if (on("table")) need(c.table && c.table.items, 6, 6, "Новогодний стол");
  if (on("yearmap")) need(c.yearmap && c.yearmap.points, 6, 6, "Карта года");
  if (on("coupons")) need(c.coupons && c.coupons.items, 3, 8, "Купоны");
  if (on("bingo")) need(c.bingo && c.bingo.items, 12, 12, "Бинго");
  if (on("horoscope")) need(c.horoscope && c.horoscope.texts, 12, 12, "Гороскоп (по знакам)");
  if (on("friends")) need(c.friends && c.friends.letters, 1, 8, "Письма друзей");
  if (on("scratch")) need(c.scratch, 3, 6, "Скретч-карты");
  if (on("wheel")) need(c.wheel && c.wheel.prizes, 6, 10, "Призы колеса");
  if (c.order && c.order.enabled) bad.push("order.enabled: true. Выключите на сайте клиента: иначе виден ваш прайс");
  if (c.demoMode) bad.push("demoMode: true. Выключите перед отправкой");
  if (!c.heroNameDative) bad.push("Нет heroNameDative («Для Алины»)");
  if (new Date(c.unlockDate) < new Date()) bad.push("Дата открытия уже прошла");
  const urls = [];
  (function walk(v) {
    if (typeof v === "string") { if (/^(https?:|assets\/|\.\/).*\.(jpe?g|png|webp|gif|mp4|mov|webm|mp3|m4a|ogg|wav)|unsplash/i.test(v)) urls.push(v); }
    else if (v && typeof v === "object") Object.values(v).forEach(walk);
  })(c);
  const demo = urls.filter((u) => /unsplash/i.test(u));
  if (demo.length) bad.push(`Остались демо-фото Unsplash: ${demo.length} шт.`);
  Promise.all(urls.filter((u) => !/^https?:/.test(u)).map((u) =>
    fetch(u, { method: "HEAD" }).then((r) => {
      if (!r.ok) bad.push("Файл не найден: " + u);
      else if (+r.headers.get("content-length") > 25 * 1048576) bad.push("Больше 25 МиБ (Cloudflare не пропустит): " + u);
    }).catch(() => bad.push("Не открывается: " + u))
  )).then(() => {
    const p = document.createElement("div");
    p.style.cssText = "position:fixed;inset:12px;z-index:9999;overflow:auto;background:#FFF7EA;color:#1B1740;border:2px solid #D9B26F;padding:18px;font:15px/1.5 sans-serif;border-radius:4px";
    p.innerHTML = `<b style="font-size:18px">Проверка заказа: ${bad.length ? "есть что исправить" : "всё в порядке"}</b><ul style="padding-left:18px">` +
      bad.map((t) => `<li style="color:#C8324B">✕ ${t}</li>`).join("") + ok.map((t) => `<li>✓ ${t}</li>`).join("") +
      `<li>Проверено файлов: ${urls.length}</li></ul><button style="min-height:44px;padding:0 18px" onclick="this.parentNode.remove()">Закрыть</button>`;
    document.body.appendChild(p);
  });
})();
