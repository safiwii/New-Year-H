// Дополнительные рубрики: «Мы вместе» и «Видео-послание». Включаются в config.js: modules.together / modules.video
(() => {
  const c = ISSUE_CONFIG, $ = (id) => document.getElementById(id);
  const calm = () => document.body.classList.contains("reduced-motion") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const plural = (n, f) => (n % 10 === 1 && n % 100 !== 11 ? f[0] : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? f[1] : f[2]);
  const fmt = (n) => n.toLocaleString("ru-RU");
  const pageOf = (k) => { const p = document.querySelector(`article.page[data-module="${k}"]`); return p && !p.dataset.off ? p : null; };
  const whenOpened = (page, fn) => {
    let done = false;
    const check = () => { if (!done && page.classList.contains("active")) { done = true; fn(); } };
    new MutationObserver(check).observe(page, { attributes: true, attributeFilter: ["class"] });
    check();
  };

  const tp = pageOf("together");
  if (tp && c.together) {
    const days = Math.max(0, Math.floor((Date.now() - new Date(c.together.since)) / 864e5));
    const next = Math.ceil((days + 1) / 100) * 100, weeks = Math.floor(days / 7);
    $("together-label").textContent = c.together.label || `${plural(days, ["день", "дня", "дней"])} вместе`;
    $("together-detail").textContent = c.together.detail || "";
    $("together-facts").innerHTML = [
      `${fmt(weeks)} ${plural(weeks, ["неделя", "недели", "недель"])}`,
      `${fmt(days * 24)} ${plural(days * 24, ["час", "часа", "часов"])}`,
      `До ${fmt(next)}-го дня осталось ${next - days} ${plural(next - days, ["день", "дня", "дней"])}`
    ].map((t) => `<li>${t}</li>`).join("");
    $("together-number").textContent = fmt(days);
    whenOpened(tp, () => {
      const el = $("together-number"), t0 = performance.now(), dur = calm() ? 1 : 1800;
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / dur);
        el.textContent = fmt(Math.round(days * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      tp.classList.add("together-open");
      window.earnStar("together");
    });
  }

  const vp = pageOf("video"), v = c.videoMessage;
  if (vp && v) {
    $("video-caption").textContent = v.caption || "";
    $("video-wishes").innerHTML = (v.wishes || []).map((w) => `<li>${w}</li>`).join("");
    const frame = $("video-frame");
    if (v.src) {
      frame.innerHTML = `<video controls playsinline preload="metadata"${v.poster ? ` poster="${v.poster}"` : ""} src="${v.src}"></video>`;
      frame.querySelector("video").addEventListener("play", () => window.earnStar("video"), { once: true });
    } else {
      frame.innerHTML = `<div class="video-empty">Здесь появится ваше видео</div>`;
      whenOpened(vp, () => window.earnStar("video"));
    }
  }
})();
