// Рубрики версии 3: банка с печеньем, квиз, новогодний стол, книжка купонов, письмо на машинке, голоса. Тексты берутся из config.js
(() => {
  const run = () => {
    const c = ISSUE_CONFIG, $ = (id) => document.getElementById(id), R = Math.random, TAU = Math.PI * 2;
    const snd = (n, a) => window.soundFX && soundFX.sfx(n, a);
    const pageOf = (k) => { const p = document.querySelector(`article.page[data-module="${k}"]`); return p && !p.dataset.off ? p : null; };
    const mount = (p, html) => { const sc = p.querySelector(".page-scroll"); [...sc.children].forEach((e) => { if (!e.matches(".section-title,.section-subtitle")) e.remove(); }); sc.insertAdjacentHTML("beforeend", html); };
    const ICONS = ["M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z", "M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.7-8 11-8 11z", "M12 2l6 8h-3l5 7H4l5-7H6zM11 17h2v5h-2z", "M3 9h18v4H3zM5 13h14v8H5zM12 9v12M12 9c-3-5-7-3-5 0M12 9c3-5 7-3 5 0", "M20 14a8 8 0 1 1-10-10 7 7 0 0 0 10 10z", "M10 10h4v11h-4zM12 3c2 2.5 2 4.5 0 6-2-1.5-2-3.5 0-6z", "M12 3a6 6 0 0 0-6 6c0 6-3 7-3 8h18c0-1-3-2-3-8a6 6 0 0 0-6-6zM10 19a2 2 0 0 0 4 0", "M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 3 3-3M9 20l3-3 3 3"];

    // ===== Квиз: буквы, звёзды-прогресс, звуки, золотой сертификат =====
    const qb = $("quiz-box");
    if (qb) {
      const LET = ["А", "Б", "В", "Г", "Д"];
      const enhance = () => {
        const opts = qb.querySelector(".quiz-options");
        if (opts && !opts.dataset.fx) {
          opts.dataset.fx = "1";
          [...opts.children].forEach((b, i) => { const t = b.textContent; b.innerHTML = `<i class="qo-l" aria-hidden="true"></i><span class="qo-t"></span>`; b.querySelector(".qo-t").textContent = t; });
          const p = qb.querySelector("p"), m = p && p.textContent.match(/(\d+)\D+(\d+)/);
          if (m) { const n = +m[2], k = +m[1]; p.className = "quiz-prog"; p.removeAttribute("style"); p.innerHTML = Array.from({ length: n }, (_, i) => `<i class="${i < k ? "on" : ""}"></i>`).join(""); }
        }
        const pl = qb.querySelector(".quiz-result-plaque");
        if (pl && !pl.dataset.fx) { pl.dataset.fx = "1"; pl.insertAdjacentHTML("afterbegin", '<div class="qr-seal"></div><canvas class="qr-conf"></canvas>'); const cv = pl.querySelector("canvas"); cv.width = pl.offsetWidth; cv.height = pl.offsetHeight; snd("win"); window.Confetti && Confetti(cv, cv.width / 2, cv.height * .35, 70, 6); }
      };
      new MutationObserver((muts) => {
        enhance();
        muts.forEach((m) => { if (m.type === "attributes" && m.target.classList && m.target.classList.contains("quiz-opt-btn") && !m.target.dataset.s) { const t = m.target; if (t.classList.contains("wrong")) { t.dataset.s = 1; snd("miss"); } else if (t.classList.contains("correct") && !t.parentNode.querySelector(".wrong")) { t.dataset.s = 1; snd("bulb", 4); } } });
      }).observe(qb, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
      enhance();
    }

    // ===== Банка с печеньем: полная банка, открывающаяся крышка, вылетающее печенье =====
    const jb = $("crack-cookie-btn");
    if (jb) {
      const shapes = '<g id="jc-f"><path d="M-22 4C-22-16 22-16 22 4 22 18 7 20 3 10-1 20-22 18-22 4Z"/><path d="M-8-7C-3-2-3 6 3 10" fill="none" stroke="#7A4A1C" stroke-opacity=".5"/></g><g id="jc-s"><path d="M0-23l6 14 15 1-11 10 4 15-14-8-14 8 4-15-11-10 15-1z"/><circle r="3.2" fill="var(--paper)"/><circle cy="-13" r="1.6" fill="var(--paper)"/><circle cx="12" cy="-3" r="1.6" fill="var(--paper)"/><circle cx="-12" cy="-3" r="1.6" fill="var(--paper)"/></g><g id="jc-t"><path d="M0-23l13 19h-6l11 17H-18l11-17h-6z"/><rect x="-3" y="13" width="6" height="8"/><circle cx="-4" cy="-4" r="1.6" fill="var(--paper)"/><circle cx="5" cy="4" r="1.6" fill="var(--paper)"/><circle cx="-7" cy="9" r="1.6" fill="var(--cranberry)"/></g><g id="jc-r"><circle r="18"/><path d="M0-12V12M-10-6L10 6M-10 6L10-6" stroke="var(--paper)" stroke-width="1.6" stroke-linecap="round"/><circle r="2.4" fill="var(--paper)"/></g><g id="jc-h"><path d="M0 19C-22 5-20-13-8-13-3-13 0-9 0-7 0-9 3-13 8-13 20-13 22 5 0 19z"/><path d="M-9-6q3-4 7-2" stroke="var(--paper)" fill="none" stroke-width="1.8" stroke-linecap="round"/></g><g id="jc-m"><circle cy="-17" r="6.5"/><path d="M-4-11h8l14-4 3 6-12 7 3 15h-7l-3-8-3 8h-7l3-15-12-7 3-6z"/><circle cy="-2" r="1.5" fill="var(--paper)"/><circle cy="6" r="1.5" fill="var(--paper)"/></g>';
      const T = ["f", "s", "t", "r", "h", "m", "f", "s", "r", "t"], body = "M74 60H186Q204 62 208 84L214 102V262Q214 284 192 284H68Q46 284 46 262V102L52 84Q56 62 74 60Z";
      let cookies = [];
      for (let ri = 0, y = 270; y > 92; ri++, y -= 20) for (let x = 62 + (ri % 2) * 14; x < 206; x += 28) cookies.push({ x: x + (R() - .5) * 9, y: y + (R() - .5) * 6, t: T[(R() * T.length) | 0], r: (R() - .5) * 70, s: .92 + R() * .24, g: 1 + ((R() * 3) | 0) });
      cookies.sort((a, b) => a.y - b.y);
      const cs = cookies.map((k) => `<use href="#jc-${k.t}" transform="translate(${k.x.toFixed(1)} ${k.y.toFixed(1)}) rotate(${k.r.toFixed(0)}) scale(${k.s.toFixed(2)})" fill="url(#cg${k.g})" stroke="#7A4A1C" stroke-width=".9"/>`).join("");
      const crumbs = Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * TAU; return `<circle r="2.4" cx="130" cy="70" fill="#C98A44" style="--dx:${(Math.cos(a) * (50 + R() * 40)).toFixed(0)}px;--dy:${(Math.sin(a) * 40 - 30 - R() * 30).toFixed(0)}px"/>`; }).join("");
      jb.innerHTML = `<svg class="jar-svg" viewBox="0 0 260 300" fill="none" aria-hidden="true"><defs>
        <linearGradient id="cg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F2C98A"/><stop offset=".55" stop-color="#D9A050"/><stop offset="1" stop-color="#B97A36"/></linearGradient><linearGradient id="cg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E8B777"/><stop offset=".55" stop-color="#C98D43"/><stop offset="1" stop-color="#9A6228"/></linearGradient><linearGradient id="cg3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6D9A2"/><stop offset=".55" stop-color="#E0AE62"/><stop offset="1" stop-color="#C28A40"/></linearGradient>
        <linearGradient id="jl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="var(--foil-dark)"/><stop offset=".4" stop-color="var(--foil-light)"/><stop offset="1" stop-color="var(--foil-dark)"/></linearGradient><linearGradient id="jw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset=".5" stop-color="#fff" stop-opacity=".03"/><stop offset="1" stop-color="#fff" stop-opacity=".18"/></linearGradient><radialGradient id="jf"><stop offset="0" stop-color="var(--foil)" stop-opacity=".55"/><stop offset="1" stop-color="var(--foil)" stop-opacity="0"/></radialGradient>
        <clipPath id="jc-in"><path d="${body}"/></clipPath>${shapes}</defs>
        <ellipse cx="130" cy="290" rx="104" ry="9" fill="url(#jf)"/>
        <g clip-path="url(#jc-in)"><rect x="46" y="60" width="168" height="224" fill="#2a1608" fill-opacity=".55"/>${cs}</g>
        <g class="jar-fly"><use href="#jc-f" transform="translate(130 72) scale(1.15)" fill="url(#cg3)" stroke="#7A4A1C" stroke-width=".9"/></g><g class="jar-crumbs">${crumbs}</g>
        <path d="${body}" fill="url(#jw)" stroke="var(--foil)" stroke-width="1.8"/><path d="M52 102Q130 118 208 102" stroke="#fff" stroke-opacity=".2"/><path d="M60 110V250M200 120V170" stroke="#fff" stroke-opacity=".28" stroke-width="4" stroke-linecap="round"/><path d="M52 262Q130 290 208 262" stroke="var(--foil)" stroke-opacity=".35"/>
        <g class="jar-lid"><rect x="66" y="32" width="128" height="28" rx="7" fill="url(#jl)" stroke="#7A5120" stroke-width=".8"/><path d="M80 36V56M92 36V56M104 36V56M116 36V56M128 36V56M140 36V56M152 36V56M164 36V56M176 36V56" stroke="#7A5120" stroke-opacity=".35"/><rect x="60" y="60" width="140" height="10" rx="3" fill="var(--cranberry)" stroke="var(--cranberry-dark)" stroke-width=".6"/><path d="M130 64C108 42 90 58 104 70 114 76 126 70 130 64Z M130 64C152 42 170 58 156 70 146 76 134 70 130 64Z" fill="var(--cranberry)" stroke="var(--cranberry-dark)"/><path d="M128 66L116 96 126 90 130 102Z M132 66L144 96 134 90 130 102Z" fill="var(--cranberry-lo)"/><circle cx="130" cy="65" r="6" fill="var(--cranberry-hi)" stroke="var(--cranberry-dark)"/></g>
        <path class="jk-spark" d="M232 90l2.4 7 7 2.4-7 2.4-2.4 7-2.4-7-7-2.4 7-2.4z M16 150l1.8 5 5 1.8-5 1.8-1.8 5-1.8-5-5-1.8 5-1.8z" fill="var(--foil)"/></svg>`;
      const st = jb.closest(".jar-stage");
      if (st && !st.querySelector(".jar-bokeh")) { const b = document.createElement("div"); b.className = "jar-bokeh"; b.innerHTML = Array.from({ length: 16 }, () => `<span style="left:${(R() * 100) | 0}%;top:${(R() * 78) | 0}%;--s:${(18 + R() * 44) | 0}px;--d:${(4 + R() * 5).toFixed(1)}s;--c:${R() < .2 ? "var(--cranberry-hi)" : R() < .5 ? "var(--foil-light)" : "var(--foil)"}"></span>`).join(""); st.prepend(b); st.insertAdjacentHTML("beforeend", '<div class="jar-shelf"></div>'); }
    }

    // ===== Новогодний стол =====
    const tp = pageOf("table");
    if (tp && c.table) {
      const items = c.table.items, G = (id, a, b, cc) => `<radialGradient id="${id}" cx=".35" cy=".3"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${cc}"/></radialGradient>`;
      const ART = [
        `<svg viewBox="0 0 64 64"><defs>${G("tm", "#FFD58A", "#EE9B3B", "#B8601E")}</defs><circle cx="22" cy="42" r="14" fill="url(#tm)"/><circle cx="42" cy="42" r="14" fill="url(#tm)"/><circle cx="32" cy="25" r="14" fill="url(#tm)"/><path d="M32 11c2-4 9-4 11-2-2 4-8 5-11 2z" fill="#3a4fb0"/><circle cx="26" cy="20" r="3" fill="#fff" opacity=".4"/><circle cx="17" cy="37" r="2.5" fill="#fff" opacity=".35"/></svg>`,
        `<svg viewBox="0 0 64 64"><defs><linearGradient id="tc" x1="0" x2="1"><stop offset="0" stop-color="#E9DCC0"/><stop offset=".5" stop-color="#FFF7EA"/><stop offset="1" stop-color="#D8C8A6"/></linearGradient><radialGradient id="th"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".9"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient><linearGradient id="tf" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FF9A3C"/><stop offset=".6" stop-color="#FFE08A"/><stop offset="1" stop-color="#fff"/></linearGradient></defs><circle class="halo" cx="32" cy="17" r="19" fill="url(#th)"/><ellipse cx="32" cy="57" rx="17" ry="4" fill="var(--foil-dark)"/><rect x="24" y="28" width="16" height="29" rx="2" fill="url(#tc)"/><path d="M24 32q4 5 8 0t8 0v-4H24z" fill="#fff" opacity=".5"/><path class="flame" d="M32 6c6 7 6 13 0 18-6-5-6-11 0-18z" fill="url(#tf)"/><path d="M32 26v-3" stroke="#3a2412" stroke-width="1.6"/></svg>`,
        `<svg viewBox="0 0 64 64"><defs><linearGradient id="tl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#F0D690"/><stop offset="1" stop-color="#FFF6DA"/></linearGradient></defs><g transform="rotate(-9 24 36)"><path d="M14 6h20l-3 22q-1 8-7 8t-7-8z" fill="rgba(255,255,255,.12)" stroke="var(--foil)" stroke-width="1.4"/><path d="M16 14h16l-2 14q-1 7-6 7t-6-7z" fill="url(#tl)" opacity=".85"/><path d="M24 36v18M16 56h16" stroke="var(--foil)" stroke-width="1.6" stroke-linecap="round"/><circle class="bb" cx="22" cy="28" r="1.4" fill="#fff"/><circle class="bb b2" cx="27" cy="24" r="1.2" fill="#fff"/></g><g transform="rotate(9 42 36)"><path d="M32 6h20l-3 22q-1 8-7 8t-7-8z" fill="rgba(255,255,255,.12)" stroke="var(--foil)" stroke-width="1.4"/><path d="M34 14h16l-2 14q-1 7-6 7t-6-7z" fill="url(#tl)" opacity=".85"/><path d="M42 36v18M34 56h16" stroke="var(--foil)" stroke-width="1.6" stroke-linecap="round"/><circle class="bb b3" cx="40" cy="26" r="1.4" fill="#fff"/></g></svg>`,
        `<svg viewBox="0 0 64 64"><defs>${G("to", "#8E9BFF", "#27349A", "#0B1030")}</defs><path d="M32 4v8" stroke="var(--foil)" stroke-width="1.4"/><rect x="27" y="10" width="10" height="7" rx="1.5" fill="var(--foil)"/><circle cx="32" cy="38" r="21" fill="url(#to)"/><path d="M12 34q20 12 40 0M13 44q19 10 38 0" fill="none" stroke="var(--foil)" stroke-width="2"/><path d="M26 22l3-5M44 26l5 1" stroke="#fff" stroke-opacity=".5" stroke-width="2.4" stroke-linecap="round"/></svg>`,
        `<svg viewBox="0 0 64 64"><defs><linearGradient id="tg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E9B572"/><stop offset="1" stop-color="#A9692E"/></linearGradient></defs><circle cx="32" cy="14" r="8" fill="url(#tg)"/><path d="M26 22h12l16-5 4 8-14 9 4 19h-9l-5-10-5 10h-9l4-19-14-9 4-8z" fill="url(#tg)" stroke="#7A4A1C" stroke-width=".8"/><circle cx="29" cy="13" r="1.3" fill="#3a2412"/><circle cx="35" cy="13" r="1.3" fill="#3a2412"/><path d="M28 17q4 3 8 0" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/><circle cx="32" cy="29" r="1.8" fill="#fff"/><circle cx="32" cy="37" r="1.8" fill="var(--cranberry)"/><path d="M8 30l8 2M56 30l-8 2" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>`,
        `<svg viewBox="0 0 64 64"><path d="M32 60V8" stroke="#3a4fb0" stroke-width="2.4" stroke-linecap="round"/><path d="M32 16l-18 8M32 16l18 8M32 28l-22 12M32 28l22 12M32 42l-24 14M32 42l24 14" stroke="#4a63d6" stroke-width="3" stroke-linecap="round"/><path d="M32 16l-14 6M32 16l14 6M32 28l-18 10M32 28l18 10" stroke="#8fa3ff" stroke-width="1.2" stroke-linecap="round"/><circle cx="20" cy="44" r="3.2" fill="var(--cranberry-hi)"/><circle cx="46" cy="40" r="3.2" fill="var(--cranberry-hi)"/><ellipse cx="32" cy="52" rx="5" ry="7" fill="#C98D43" stroke="#7A4A1C" stroke-width=".8"/></svg>`
      ];
      let emb = ""; for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU; emb += `<circle class="tb-b" cx="${(160 + Math.cos(a) * 146).toFixed(1)}" cy="${(160 + Math.sin(a) * 146).toFixed(1)}" r="3" style="--d:${(i * .17).toFixed(2)}s"/>`; }
      mount(tp, `<div class="tb"><svg class="tb-svg" viewBox="0 0 320 320" aria-hidden="true"><defs><radialGradient id="tbw" cx=".5" cy=".5" r=".5"><stop offset=".9" stop-color="#6b4423"/><stop offset=".97" stop-color="#3a2412"/><stop offset="1" stop-color="#1c110a"/></radialGradient><radialGradient id="tbc" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="var(--night-hi)"/><stop offset="1" stop-color="var(--midnight)"/></radialGradient></defs><circle cx="160" cy="160" r="158" fill="url(#tbw)"/><circle cx="160" cy="160" r="152" fill="none" stroke="var(--foil-dark)" stroke-width="1.5"/><circle cx="160" cy="160" r="134" fill="url(#tbc)"/><circle cx="160" cy="160" r="126" fill="none" stroke="var(--foil)" stroke-width="1.2" stroke-dasharray="2 5" stroke-linecap="round"/><circle cx="160" cy="160" r="118" fill="none" stroke="var(--foil-shadow)" stroke-opacity=".6"/><g stroke="var(--foil)" stroke-opacity=".35" fill="none">${Array.from({ length: 8 }, (_, i) => `<path d="M160 160L${(160 + Math.cos(i * TAU / 8) * 116).toFixed(0)} ${(160 + Math.sin(i * TAU / 8) * 116).toFixed(0)}"/>`).join("")}<circle cx="160" cy="160" r="44"/></g><g fill="var(--foil-light)">${emb}</g></svg><div class="tb-items" id="tb-items"></div></div><div class="tb-note" id="tb-note"><span>Нажми на то, что стоит на столе</span></div>`);
      const box = $("tb-items"), note = $("tb-note"); let seen = 0;
      items.forEach((it, i) => { const a = -Math.PI / 2 + (i / 6) * TAU, b = document.createElement("button"); b.type = "button"; b.className = "tb-item"; b.style.left = 50 + Math.cos(a) * 31 + "%"; b.style.top = 50 + Math.sin(a) * 31 + "%"; b.innerHTML = `${ART[i % ART.length]}<em></em>`; b.querySelector("em").textContent = it.name; b.style.setProperty("--d", (i * .4) + "s");
        b.onclick = () => { note.innerHTML = "<b></b><span></span>"; note.firstChild.textContent = it.name; note.lastChild.textContent = it.text; note.classList.remove("pop"); void note.offsetWidth; note.classList.add("pop"); snd("bulb", i * 2); box.querySelectorAll(".tb-item").forEach((o) => o.classList.remove("sel")); b.classList.add("sel"); if (!b.classList.contains("on")) { b.classList.add("on"); if (++seen === items.length) { snd("win"); window.earnStar("table"); } } };
        box.appendChild(b); });
    }

    // ===== Книжка купонов =====
    const cpg = pageOf("coupons");
    if (cpg && c.coupons) {
      mount(cpg, '<div class="cb" id="cb"></div><button type="button" class="cap-btn" id="cpn-reset" hidden>Демо: вернуть купоны</button>');
      const KEY = "midnight_coupons", items = c.coupons.items; let used = []; try { used = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) {}
      const save = () => { try { localStorage.setItem(KEY, JSON.stringify(used)); } catch (e) {} };
      const draw = () => { const cb = $("cb"); cb.innerHTML = ""; items.forEach((it, i) => {
        const d = document.createElement("div"); d.className = "tk" + (used.includes(i) ? " used" : "");
        d.innerHTML = `<div class="tk-main"><svg class="tk-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"><path d="${ICONS[i % ICONS.length]}"/></svg><div class="tk-t"><b></b><span></span><small>№ ${String(i + 1).padStart(3, "0")} · действителен до 31.12.2027</small></div></div><div class="tk-stub"><button type="button" class="tk-use">Оторвать и использовать</button></div><i class="tk-stamp">погашено</i>`;
        d.querySelector("b").textContent = it.title; d.querySelector(".tk-t span").textContent = it.note || "";
        d.querySelector(".tk-use").onclick = () => { if (used.includes(i)) return; used.push(i); save(); snd("tear"); setTimeout(() => snd("win"), 250); d.classList.add("used"); window.earnStar("coupons"); };
        cb.appendChild(d); }); };
      draw(); if (c.demoMode) { const r = $("cpn-reset"); r.hidden = false; r.onclick = () => { used = []; save(); draw(); }; }
    }

    // ===== Письмо на машинке: пишущая машинка над листом =====
    const ep = pageOf("editorial");
    if (ep) {
      const sheet = ep.querySelector(".editorial-sheet");
      if (sheet && !ep.querySelector(".tw-ill")) sheet.insertAdjacentHTML("beforebegin", '<svg class="tw-ill" viewBox="0 0 320 120" fill="none" stroke="var(--foil)" stroke-width="1.3" stroke-linejoin="round" aria-hidden="true"><rect x="86" y="6" width="148" height="62" rx="2" fill="#FFF7EA" stroke="var(--foil-dark)"/><path d="M98 20h80M98 30h110M98 40h64" stroke="var(--ink)" stroke-opacity=".35"/><rect x="60" y="62" width="200" height="14" rx="7" fill="var(--midnight)"/><path d="M52 70h216" stroke-width="2.4"/><circle cx="52" cy="70" r="6" fill="var(--foil-dark)"/><circle cx="268" cy="70" r="6" fill="var(--foil-dark)"/><path d="M48 76h224l14 40H34z" fill="var(--night-hi)"/><g fill="var(--foil-light)" stroke="none">' + Array.from({ length: 4 }, (_, r) => Array.from({ length: 11 - r }, (_, k) => `<circle cx="${70 + r * 8 + k * 18}" cy="${88 + r * 8}" r="3.2"/>`).join("")).join("") + '</g></svg>');
    }

    // ===== Голоса: кольца у портретов и волна =====
    const va = $("voices-avatars");
    if (va) va.querySelectorAll(".voice-avatar-btn").forEach((b) => { if (!b.querySelector(".va-ring")) b.insertAdjacentHTML("afterbegin", '<i class="va-ring"></i>'); });
    const vc = $("voice-player-card");
    if (vc) new MutationObserver(() => { const w = vc.querySelector(".voice-wave"); if (w && !w.dataset.fx) { w.dataset.fx = "1"; w.innerHTML = Array.from({ length: 38 }, () => `<span style="--h:${(.25 + R() * .75).toFixed(2)};--d:${(.5 + R() * .9).toFixed(2)}s;--o:${(R() * -1).toFixed(2)}s"></span>`).join(""); snd("bulb", 3); } }).observe(vc, { childList: true });
  };
  if (document.readyState === "complete") run(); else window.addEventListener("load", run);
})();
