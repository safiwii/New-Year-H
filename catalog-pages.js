// Страницы рубрик каталога. Загружается до modules.js, поэтому рубрики участвуют в содержании, нумерации и звёздах.
(() => {
  const fin = document.querySelector('article.page[data-page="12"]');
  if (!fin) return;
  const A = (key, n, night, title, sub, inner) => `<article class="page page-${night ? "night" : "paper"}" data-page="${n}" data-module="${key}" data-toc="${title}" data-rubric="${title}">
    <div class="running-header"><span>00 · ${title}</span><span>00</span></div>
    <div class="page-scroll"><h2 class="section-title${night ? " foil-text" : ""}">${title}</h2><p class="section-subtitle">${sub}</p>${inner}</div></article>`;
  const cr = `<svg class="cr-svg" viewBox="0 0 320 130" fill="none" aria-hidden="true"><defs><linearGradient id="crb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#27349A"/><stop offset="1" stop-color="#0C1236"/></linearGradient><linearGradient id="crg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B98A45"/><stop offset=".5" stop-color="#FFF6DA"/><stop offset="1" stop-color="#D9B26F"/></linearGradient></defs>
    <g class="cr-l"><path d="M6 36 L44 52 V78 L6 94 Q14 65 6 36Z" fill="url(#crg)" stroke="#D9B26F"/><rect x="44" y="46" width="116" height="38" rx="4" fill="url(#crb)" stroke="#D9B26F"/><path d="M62 46 L50 84 M88 46 L76 84 M114 46 L102 84 M140 46 L128 84" stroke="#F0D6A0" stroke-opacity=".5"/></g>
    <g class="cr-r"><rect x="160" y="46" width="116" height="38" rx="4" fill="url(#crb)" stroke="#D9B26F"/><path d="M178 46 L166 84 M204 46 L192 84 M230 46 L218 84 M256 46 L244 84" stroke="#F0D6A0" stroke-opacity=".5"/><path d="M276 52 L314 36 Q306 65 314 94 L276 78Z" fill="url(#crg)" stroke="#D9B26F"/></g>
    <rect x="150" y="42" width="20" height="46" rx="3" fill="#C8324B" stroke="#F0D6A0"/></svg>`;
  fin.insertAdjacentHTML("beforebegin", [
    A("snowglobe", 101, true, "Снежный шар", "Встряхни шар, и в нём закружится метель.", '<div class="globe-wrap"><div class="globe" id="globe"><canvas id="globe-canvas" width="300" height="300"></canvas></div><div class="globe-base"></div></div><p class="globe-cap" id="globe-cap"></p><button type="button" class="secondary-gold-btn" id="globe-shake">Встряхнуть шар</button>'),
    A("sparkler", 102, true, "Бенгальский огонь", "Проведи пальцем по ночному небу и зажги огонь.", '<div class="spark-stage"><canvas id="spark-canvas"></canvas><p class="spark-hint" id="spark-hint">Нарисуй пожелание огнём</p></div><p class="spark-msg" id="spark-msg"></p>'),
    A("lights", 103, true, "Гирлянда желаний", "Двенадцать лампочек, и в каждой по тёплому слову.", '<div class="lights-board" id="lights-board"><svg viewBox="0 0 320 300" class="lights-wires" aria-hidden="true"></svg></div><div class="light-card" id="light-card">Нажми на лампочку</div>'),
    A("cracker", 104, false, "Хлопушка", "Нажми на хлопушку и посмотри, что внутри.", `<button type="button" class="cracker-stage" id="cracker-stage" aria-label="Хлопнуть хлопушкой">${cr}<canvas id="cracker-confetti"></canvas></button><div class="cracker-slip" id="cracker-slip" hidden></div><button type="button" class="secondary-gold-btn" id="cracker-more" hidden>Ещё одна хлопушка</button>`),
    A("fate", 105, true, "Карты судьбы", "Три карты: что было, что есть и что будет. Переверни каждую.", '<div class="fate-list" id="fate-list"></div>'),
    A("table", 106, true, "Новогодний стол", "Нажимай на всё, что стоит на столе. У каждой вещи есть история.", '<div class="tbl" id="tbl"></div><div class="tbl-card" id="tbl-card">Нажми на то, что стоит на столе</div>'),
    A("yearmap", 107, false, "Карта года", "Места и дни, из которых сложился этот год. Нажми на точку.", '<div class="ymap" id="ymap"><svg viewBox="0 0 320 380" class="ymap-svg" aria-hidden="true"></svg></div><div class="ymap-card" id="ymap-card">Выбери точку на карте</div>'),
    A("coupons", 108, false, "Книжка купонов", "Шесть обещаний, которые можно обменять на настоящее. Каждый купон одноразовый.", '<div class="cpn-list" id="cpn-list"></div><button type="button" class="cap-btn" id="cpn-reset" hidden>Демо: вернуть купоны</button>'),
    A("bingo", 109, true, "Бинго года", "Отметь всё, что случилось в этом году. Двенадцать из двенадцати: это бинго.", '<p class="bingo-count" id="bingo-count"></p><div class="bingo" id="bingo"></div><p class="bingo-win" id="bingo-win"></p>'),
    A("horoscope", 110, true, "Гороскоп на 2027", "Выбери знак зодиака, и звёзды расскажут, каким будет год.", '<div class="hs-signs" id="hs-signs"></div><div class="hs-card" id="hs-card" hidden></div>'),
    A("friends", 111, false, "Письма друзей", "Те, кто рядом, написали тебе. Открой каждое письмо.", '<div class="fr-list" id="fr-list"></div><div class="fr-letter" id="fr-letter" hidden></div>')
  ].join("\n"));
})();
