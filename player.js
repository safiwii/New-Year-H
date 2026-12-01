// Плеер «Саундтрек года» в духе Spotify: список, полноэкранный плеер с винилом, перемотка, свайп между треками, мини-плеер.
// Данные берутся из config.js: soundtrack: [{ title, artist, cover, audioSrc, why, embed? }]
(() => {
  const c = ISSUE_CONFIG, list = c.soundtrack || [];
  const page = document.querySelector('article.page[data-module="soundtrack"]');
  if (!page || page.dataset.off || !list.length) return;
  const $ = (id) => document.getElementById(id);
  const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const I = {
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2v14H6zM20 5v14L9 12z"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 5h2v14h-2zM4 5v14l11-7z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>'
  };
  const FAKE = 195;
  let cur = -1, audio = null, playing = false, fakeT = 0, fakeTimer = 0, earned = false, started = false;

  const sheet = document.createElement("div");
  sheet.id = "player"; sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-label", "Плеер");
  sheet.innerHTML = `<div class="pl-bg"></div><div class="pl-wrap">
    <div class="pl-top"><button type="button" class="pl-close" aria-label="Свернуть">${I.down}</button><span>Саундтрек года</span><span class="pl-count"></span></div>
    <div class="pl-art"><div class="pl-disc"><img alt="" /></div></div>
    <div class="pl-info"><h3 class="pl-title"></h3><p class="pl-artist"></p></div>
    <p class="pl-why"></p>
    <div class="pl-bar"><input type="range" min="0" max="1000" value="0" aria-label="Перемотка" /><div class="pl-times"><span>0:00</span><span>0:00</span></div></div>
    <div class="pl-ctrl"><button type="button" class="pl-prev" aria-label="Предыдущий">${I.prev}</button><button type="button" class="pl-play" aria-label="Играть">${I.play}</button><button type="button" class="pl-next" aria-label="Следующий">${I.next}</button></div>
    <div class="pl-embed"></div></div>`;
  document.body.appendChild(sheet);
  const mini = document.createElement("button");
  mini.id = "mini-player"; mini.type = "button"; mini.hidden = true;
  mini.innerHTML = `<img alt="" /><span class="mp-t"><b></b><i></i></span><span class="mp-play">${I.play}</span>`;
  document.body.appendChild(mini);

  const q = (s) => sheet.querySelector(s), range = q("input"), times = q(".pl-times").children, art = q(".pl-art"), playBtn = q(".pl-play");
  const dur = () => (audio && isFinite(audio.duration) && audio.duration > 0 ? audio.duration : FAKE);
  const pos = () => (audio ? audio.currentTime : fakeT);
  const duck = (on) => { try { if (window.soundFX && soundFX.ambientGain && soundFX.ctx) soundFX.ambientGain.gain.setTargetAtTime(on || soundFX.muted ? 0 : soundFX.ambientLevel, soundFX.ctx.currentTime, 0.4); } catch (e) {} };

  function tick() {
    const p = Math.min(1, pos() / dur());
    range.value = p * 1000; range.style.setProperty("--p", p * 100 + "%");
    times[0].textContent = fmt(pos()); times[1].textContent = fmt(dur());
  }
  function ui() {
    sheet.classList.toggle("playing", playing);
    playBtn.innerHTML = playing ? I.pause : I.play; mini.querySelector(".mp-play").innerHTML = playing ? I.pause : I.play;
    const d = $("vinyl-disc"); if (d) d.classList.toggle("spinning", playing);
    document.querySelectorAll("#tracklist .track-row").forEach((r, k) => { r.classList.toggle("active", k === cur); r.classList.toggle("playing", playing && k === cur); });
  }
  function meta() {
    const t = list[cur];
    q(".pl-title").textContent = t.title; q(".pl-artist").textContent = t.artist; q(".pl-why").textContent = t.why ? `«${t.why}»` : "";
    q(".pl-count").textContent = `${cur + 1} / ${list.length}`; q(".pl-disc img").src = t.cover; q(".pl-bg").style.backgroundImage = `url("${t.cover}")`;
    mini.querySelector("img").src = t.cover; mini.querySelector("b").textContent = t.title; mini.querySelector("i").textContent = t.artist;
    $("vinyl-cover-img").src = t.cover; $("vinyl-track-title").textContent = t.title; $("vinyl-track-artist").textContent = t.artist; $("vinyl-track-why").textContent = t.why ? `«${t.why}»` : "";
    const emb = q(".pl-embed"); emb.innerHTML = ""; sheet.classList.toggle("has-embed", !!(t.embed && !t.audioSrc));
    if (t.embed && !t.audioSrc) emb.innerHTML = `<iframe src="${t.embed}" height="152" allow="autoplay; encrypted-media" loading="lazy"></iframe>`;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.artist, album: "Саундтрек года", artwork: [{ src: t.cover }] });
    } catch (e) {}
  }
  function load(i) {
    if (audio) { audio.pause(); audio = null; }
    window.SynthMusic && SynthMusic.stop();
    clearInterval(fakeTimer); fakeT = 0; cur = i; meta();
    const t = list[i];
    if (t.audioSrc) {
      audio = new Audio(t.audioSrc); audio.preload = "metadata";
      audio.addEventListener("timeupdate", tick); audio.addEventListener("loadedmetadata", tick);
      audio.addEventListener("ended", () => go(1));
      audio.addEventListener("error", () => { audio = null; if (playing) startFake(); tick(); });
    }
    tick();
  }
  function startFake() { window.SynthMusic && SynthMusic.start(cur); clearInterval(fakeTimer); fakeTimer = setInterval(() => { fakeT += 0.25; if (fakeT >= FAKE) go(1); tick(); }, 250); }
  function play() {
    playing = true; started = true;
    if (audio) audio.play().catch(() => {}); else startFake();
    if (!earned) { earned = true; window.earnStar && window.earnStar("soundtrack"); }
    duck(true); ui();
  }
  function pause() { window.SynthMusic && SynthMusic.stop(); playing = false; if (audio) audio.pause(); clearInterval(fakeTimer); duck(false); ui(); }
  function go(d, animate) {
    const was = playing, n = (cur + d + list.length) % list.length;
    load(n);
    if (animate !== false) art.animate([{ transform: `translateX(${d * 70}px)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 420, easing: "cubic-bezier(.22,1,.36,1)" });
    if (was) play(); else ui();
  }
  function openSheet() { sheet.classList.add("open"); syncMini(); }
  function closeSheet() { sheet.classList.remove("open"); syncMini(); }
  function openTrack(i) { if (i !== cur) { load(i); } openSheet(); if (!playing || i !== cur) play(); else ui(); }
  function syncMini() { mini.hidden = !(started && page.classList.contains("active") && !sheet.classList.contains("open")); document.body.classList.toggle("mini-on", !mini.hidden); }

  // Список треков
  const ul = $("tracklist"); ul.innerHTML = "";
  list.forEach((t, i) => {
    const li = document.createElement("li");
    li.className = "track-row"; li.tabIndex = 0; li.setAttribute("role", "button");
    li.innerHTML = '<img class="tr-cover" alt="" /><div class="track-meta"><strong></strong><span></span></div><span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>';
    li.querySelector("img").src = t.cover; li.querySelector("strong").textContent = t.title; li.querySelector("span").textContent = t.artist;
    li.onclick = () => openTrack(i);
    li.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openTrack(i); } };
    ul.appendChild(li);
  });

  // Управление
  q(".pl-close").onclick = closeSheet;
  mini.onclick = openSheet;
  playBtn.onclick = () => (playing ? pause() : play());
  q(".pl-prev").onclick = () => go(-1); q(".pl-next").onclick = () => go(1);
  $("vinyl-disc").addEventListener("click", () => (cur < 0 ? openTrack(0) : openSheet()));
  range.oninput = () => { const v = (range.value / 1000) * dur(); if (audio) audio.currentTime = v; else fakeT = v; tick(); };
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && sheet.classList.contains("open")) closeSheet(); });
  let sx = null;
  art.addEventListener("pointerdown", (e) => (sx = e.clientX));
  art.addEventListener("pointerup", (e) => { if (sx === null) return; const dx = e.clientX - sx; sx = null; if (dx < -50) go(1); else if (dx > 50) go(-1); });
  try {
    const ms = navigator.mediaSession;
    ms.setActionHandler("play", play); ms.setActionHandler("pause", pause);
    ms.setActionHandler("previoustrack", () => go(-1)); ms.setActionHandler("nexttrack", () => go(1));
  } catch (e) {}
  new MutationObserver(syncMini).observe(page, { attributes: true, attributeFilter: ["class"] });
  load(0); ui();
})();
