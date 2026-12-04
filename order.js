// Экран заказа для демо: пакеты, конструктор номера, контакты и отправка заказа вам.
// Включается в config.js: order: { enabled: true, contact: { whatsapp: "79990000000", telegram: "username", email: "mail@example.com" } }
// Или откройте демо со ссылкой вида .../?order
(() => {
  const c = ISSUE_CONFIG, o = Object.assign({ enabled: false, promoOn: true, promoLabel: "Первые 5 заказов", contact: {} }, c.order || {});
  if (!o.enabled && !new URLSearchParams(location.search).has("order")) return;
  const $ = (s, r = document) => r.querySelector(s);
  const money = (n) => n.toLocaleString("ru-RU").replace(/\s/g, " ") + " ₽";
  const PK = [
    { id: "classic", name: "Классика", price: 3490, promo: 1990, lines: ["10 рубрик: ёлка, голоса, винил, письмо, цифры, игры, квиз, банка, адвент, капсула 2027", "Финал в 00:00, подарок и открытка для сторис", "2 замены рубрик бесплатно и 2 круга правок"] },
    { id: "extended", name: "Расширенный", price: 5490, promo: 3490, lines: ["Всё из «Классики»", "Видео-послание, капсула с календарём, QR-открытка", "Одна рубрика из каталога в подарок", "Срок до 48 часов"] },
    { id: "author", name: "Авторский", price: 9900, promo: 6900, from: true, lines: ["Всё из «Расширенного»", "Рубрика по вашей идее", "Индивидуальное оформление", "Смета после обсуждения"] }
  ];
  const BASE = [["tree", "Уголок воспоминаний"], ["voices", "Голоса и лица"], ["soundtrack", "Саундтрек года"], ["editorial", "Письмо на машинке"], ["stats", "Год в цифрах"], ["pairs", "Найди пару"], ["quiz", "Квиз номера"], ["jar", "Банка с печеньями"], ["advent", "Адвент-календарь"], ["wish", "Капсула времени 2027"]];
  const CAT = [["together", "Мы вместе X дней"], ["erase", "Сотри и угадай"], ["scratch", "Скретч-карты"], ["wheel", "Колесо фортуны"], ["snowglobe", "Снежный шар"], ["sparkler", "Бенгальский огонь"], ["lights", "Гирлянда желаний"], ["cracker", "Хлопушка"], ["fate", "Карты судьбы"], ["table", "Новогодний стол"], ["yearmap", "Карта года"], ["coupons", "Книжка купонов"], ["bingo", "Бинго года"], ["horoscope", "Гороскоп на 2027"], ["friends", "Письма друзей"]];
  const EXT = [["rush", "Срочно за сутки", 1500], ["print", "Печатная открытка с QR", 590], ["year2", "Ссылка ещё на год", 990]];
  const PAL = [["midnight", "Полночь", "#0B1030", "#F0D6A0"], ["silver", "Снег и серебро", "#0D1B2E", "#DDE5EF"], ["wine", "Бордо и золото", "#2A0D1B", "#F0D6A0"]];
  const S = { step: 0, pk: "classic", off: new Set(), add: new Set(), ex: new Set(), pal: c.palette || "midnight", idea: "", who: "", occ: "Новый год", from: "", contact: "", note: "" };
  const esc = (s) => String(s).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  const pkg = () => PK.find((p) => p.id === S.pk);
  const base = (p) => (o.promoOn !== false && p.promo ? p.promo : p.price);

  function calc() {
    const p = pkg(); let total = base(p), paid = 0, free = 0;
    if (S.pk !== "author") {
      const removed = S.off.size, added = S.add.size;
      free = S.pk === "classic" ? Math.min(2, removed, added) : Math.min(added, 1 + Math.min(2, removed));
      paid = Math.max(0, added - free); total += paid * 490;
    }
    EXT.forEach(([k, , pr]) => S.ex.has(k) && (total += pr));
    return { total, paid, free };
  }
  function message() {
    const p = pkg(), r = calc(), pal = PAL.find((x) => x[0] === S.pal)[1], names = (set, list) => list.filter((x) => set.has(x[0])).map((x) => x[1]).join(", ");
    return [`Заказ «Полночный выпуск»`, `Пакет: ${p.name}${p.from ? " (от)" : ""}`, S.pk === "author" ? `Идея: ${S.idea || "обсудим"}` : `Убрать: ${names(S.off, BASE) || "ничего"}\nДобавить: ${names(S.add, CAT) || "ничего"}`,
      `Палитра: ${pal}`, `Допы: ${EXT.filter((e) => S.ex.has(e[0])).map((e) => e[1]).join(", ") || "нет"}`, `Итого: ${S.pk === "author" ? "от " : ""}${money(r.total)}`, "",
      `Кому: ${S.who || "—"}`, `Повод: ${S.occ || "—"}`, `От кого: ${S.from || "—"}`, `Контакт: ${S.contact || "—"}`, S.note ? `Комментарий: ${S.note}` : ""].filter((x) => x !== "").join("\n");
  }

  const box = document.createElement("div"); box.id = "order"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Заказ");
  document.body.appendChild(box);
  const fab = document.createElement("button"); fab.id = "order-fab"; fab.type = "button"; fab.textContent = "Заказать"; document.body.appendChild(fab);
  const openO = () => { box.classList.add("open"); render(); }, closeO = () => box.classList.remove("open");
  fab.onclick = openO;
  document.addEventListener("click", (e) => { if (e.target.closest("[data-order]")) openO(); });
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeO());
  const fin = document.querySelector("#bonus-stars-card");
  if (fin) { const cta = document.createElement("div"); cta.className = "order-cta"; cta.innerHTML = '<h3>Хотите такой же подарок?</h3><p>Соберём персональный номер для вашего человека.</p><button type="button" class="primary-cranberry-btn" data-order>Заказать</button>'; fin.closest(".page-scroll").appendChild(cta); }

  function render() {
    const r = calc(), p = pkg(), dots = [0, 1, 2].map((i) => `<i class="${i <= S.step ? "on" : ""}"></i>`).join("");
    let body = "";
    if (S.step === 0) {
      body = `<h3 class="od-h">Выберите пакет</h3>${o.promoOn !== false ? `<p class="od-promo">${esc(o.promoLabel)}: цена ниже обычной</p>` : ""}` + PK.map((k) => `<button type="button" class="od-pk ${k.id === S.pk ? "sel" : ""}" data-pk="${k.id}"><span class="od-pn">${k.name}</span><span class="od-pp">${o.promoOn !== false && k.promo ? `<s>${money(k.price)}</s> ` : ""}${k.from ? "от " : ""}${money(base(k))}</span><ul>${k.lines.map((l) => `<li>${l}</li>`).join("")}</ul></button>`).join("");
    } else if (S.step === 1) {
      if (S.pk === "author") body = `<h3 class="od-h">Ваша идея</h3><p class="od-note">Опишите рубрику, которую хотите: что в ней происходит, какие фото, музыка, тексты. Я отвечу со сметой.</p><textarea id="od-idea" rows="6" placeholder="Например: игра «Угадай, кто это сказал» с цитатами друзей">${esc(S.idea)}</textarea>`;
      else body = `<h3 class="od-h">Соберите номер</h3><p class="od-note">В пакете 10 рубрик. Уберите до двух и замените любыми из каталога бесплатно. Остальные: +490 ₽ каждая${S.pk === "extended" ? " (одна в подарок)" : ""}.</p><h4>В пакете</h4>` +
        BASE.map(([k, t]) => `<label class="od-ck"><input type="checkbox" data-off="${k}" ${S.off.has(k) ? "" : "checked"}><span>${t}</span></label>`).join("") + `<h4>Каталог</h4>` + CAT.map(([k, t]) => `<label class="od-ck"><input type="checkbox" data-add="${k}" ${S.add.has(k) ? "checked" : ""}><span>${t}</span></label>`).join("");
      body += `<h4>Палитра</h4><div class="od-pal">${PAL.map(([k, t, a, b]) => `<button type="button" class="${k === S.pal ? "sel" : ""}" data-pal="${k}"><i style="background:linear-gradient(135deg,${a} 55%,${b} 55%)"></i>${t}</button>`).join("")}</div><h4>Дополнительно</h4>` +
        EXT.map(([k, t, pr]) => `<label class="od-ck"><input type="checkbox" data-ex="${k}" ${S.ex.has(k) ? "checked" : ""}><span>${t}</span><b>+${money(pr)}</b></label>`).join("");
    } else {
      const ct = o.contact, has = ct.whatsapp || ct.telegram || ct.email;
      body = `<h3 class="od-h">Кому подарок</h3>` + [["who", "Имя получательницы", ""], ["occ", "Повод", ""], ["from", "Ваше имя", ""], ["contact", "Как с вами связаться (телефон или @ник)", ""]].map(([k, t]) => `<label class="od-f"><span>${t}</span><input data-f="${k}" value="${esc(S[k])}"></label>`).join("") +
        `<label class="od-f"><span>Комментарий</span><textarea data-f="note" rows="3">${esc(S.note)}</textarea></label><pre class="od-sum">${esc(message())}</pre><div class="od-send">` +
        (ct.whatsapp ? '<a class="primary-cranberry-btn" data-send="wa">Отправить в WhatsApp</a>' : "") + (ct.telegram ? '<button type="button" class="secondary-gold-btn" data-send="tg">Telegram (скопирует заказ)</button>' : "") + (ct.email ? '<a class="secondary-gold-btn" data-send="mail">Написать на почту</a>' : "") +
        `<button type="button" class="secondary-gold-btn" data-send="copy">${has ? "Скопировать заказ" : "Скопировать заказ и отправить мне"}</button></div><p class="od-ok" id="od-ok"></p>`;
    }
    box.innerHTML = `<div class="od-wrap"><div class="od-top"><span class="od-dots">${dots}</span><button type="button" class="od-x" aria-label="Закрыть">×</button></div><div class="od-body">${body}</div>
      <div class="od-foot"><div class="od-total"><span>Итого</span><b>${S.pk === "author" ? "от " : ""}${money(r.total)}</b></div><div class="od-nav">${S.step ? '<button type="button" class="secondary-gold-btn" data-go="-1">Назад</button>' : ""}${S.step < 2 ? '<button type="button" class="primary-cranberry-btn" data-go="1">Дальше</button>' : ""}</div></div></div>`;
    wire();
  }
  function wire() {
    const on = (s, ev, fn) => box.querySelectorAll(s).forEach((n) => n.addEventListener(ev, () => fn(n)));
    on(".od-x", "click", closeO);
    on("[data-go]", "click", (n) => { S.step += +n.dataset.go; render(); box.querySelector(".od-body").scrollTop = 0; });
    on("[data-pk]", "click", (n) => { S.pk = n.dataset.pk; render(); });
    on("[data-off]", "change", (n) => { const k = n.dataset.off; if (n.checked) S.off.delete(k); else if (S.off.size < 2) S.off.add(k); else { n.checked = true; } render(); });
    on("[data-add]", "change", (n) => { n.checked ? S.add.add(n.dataset.add) : S.add.delete(n.dataset.add); render(); });
    on("[data-ex]", "change", (n) => { n.checked ? S.ex.add(n.dataset.ex) : S.ex.delete(n.dataset.ex); render(); });
    on("[data-pal]", "click", (n) => { S.pal = n.dataset.pal; document.documentElement.dataset.palette = S.pal; render(); });
    on("#od-idea", "input", (n) => (S.idea = n.value));
    box.querySelectorAll("[data-f]").forEach((n) => n.addEventListener("input", () => { S[n.dataset.f] = n.value; const sum = box.querySelector(".od-sum"); if (sum) sum.textContent = message(); }));
    const ct = o.contact, msg = () => message(), ok = (t) => { const e = $("#od-ok"); if (e) e.textContent = t; };
    const copy = async () => { try { await navigator.clipboard.writeText(msg()); ok("Заказ скопирован, вставьте его в чат."); } catch (e) { ok("Выделите текст выше и скопируйте вручную."); } };
    on("[data-send]", "click", async (n) => {
      const k = n.dataset.send;
      if (k === "wa") window.open(`https://wa.me/${ct.whatsapp}?text=${encodeURIComponent(msg())}`, "_blank");
      else if (k === "mail") location.href = `mailto:${ct.email}?subject=${encodeURIComponent("Заказ «Полночный выпуск»")}&body=${encodeURIComponent(msg())}`;
      else if (k === "tg") { await copy(); window.open(`https://t.me/${ct.telegram}`, "_blank"); }
      else copy();
    });
  }
})();
