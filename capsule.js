// Капсула времени: письмо + фото + голос запечатываются на устройстве; напоминание приходит из календаря (.ics).
// Дата открытия: config.js → capsule: { openDate: "2027-12-31", openTime: "09:00" }
(() => {
  const c = ISSUE_CONFIG, cap = Object.assign({ openDate: "2027-12-31", openTime: "09:00" }, c.capsule || {});
  const page = document.querySelector('article.page[data-module="wish"]');
  if (!page || page.dataset.off) return;
  const $ = (id) => document.getElementById(id), pad = (n) => String(n).padStart(2, "0");
  const V = (n) => getComputedStyle(document.documentElement).getPropertyValue("--" + n).trim();
  const letter = $("future-letter-input"), result = $("capsule-result"), actions = page.querySelector(".capsule-actions");
  const open = new Date(`${cap.openDate}T${cap.openTime}:00`);
  const dateRu = open.toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" }).replace(/\s?г\.$/, "");
  const url = () => location.href.split("#")[0].split("?")[0];
  page.querySelector(".section-subtitle").textContent = `Выберите три цели, напишите письмо, добавьте фото и свой голос. Капсула запечатается до ${dateRu}. Всё хранится только на этом устройстве, поэтому сохраните копию.`;

  // Память устройства (IndexedDB)
  const db = () => new Promise((res, rej) => { const r = indexedDB.open("midnight_capsule", 1); r.onupgradeneeded = () => r.result.createObjectStore("kv"); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  const kvGet = async () => { try { const d = await db(); return await new Promise((res) => { const q = d.transaction("kv").objectStore("kv").get("capsule"); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); }); } catch (e) { return null; } };
  const kvSet = async (v) => { try { const d = await db(); await new Promise((res, rej) => { const t = d.transaction("kv", "readwrite"); t.objectStore("kv").put(v, "capsule"); t.oncomplete = res; t.onerror = () => rej(t.error); }); } catch (e) {} };
  const kvDel = async () => { try { const d = await db(); await new Promise((res) => { const t = d.transaction("kv", "readwrite"); t.objectStore("kv").delete("capsule"); t.oncomplete = res; }); } catch (e) {} };

  // Фото и голос
  const attach = document.createElement("div");
  attach.className = "cap-attach";
  attach.innerHTML = `<div class="cap-row"><label class="cap-btn" for="cap-photo">Добавить фото</label><input type="file" id="cap-photo" accept="image/*" hidden /><img id="cap-photo-prev" class="cap-thumb" alt="" hidden /></div>
    <div class="cap-row"><button type="button" class="cap-btn" id="cap-rec">Записать голос</button><span class="cap-time" id="cap-time"></span><audio id="cap-audio" controls hidden></audio></div>`;
  actions.parentNode.insertBefore(attach, actions);
  let photo = null, audioBlob = null, rec = null, stream = null, tmr = 0, secs = 0;

  $("cap-photo").onchange = (e) => {
    const f = e.target.files[0]; if (!f) return;
    const img = new Image(), u = URL.createObjectURL(f);
    img.onload = () => {
      const k = Math.min(1, 1000 / Math.max(img.width, img.height)), cv = document.createElement("canvas");
      cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
      cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
      photo = cv.toDataURL("image/jpeg", 0.82); URL.revokeObjectURL(u);
      const p = $("cap-photo-prev"); p.src = photo; p.hidden = false;
    };
    img.src = u;
  };
  $("cap-rec").onclick = async () => {
    const b = $("cap-rec");
    if (rec && rec.state === "recording") { rec.stop(); return; }
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { $("cap-time").textContent = "Нет доступа к микрофону"; return; }
    const chunks = [];
    rec = new MediaRecorder(stream);
    rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    rec.onstop = () => {
      clearInterval(tmr); stream.getTracks().forEach((t) => t.stop());
      audioBlob = new Blob(chunks, { type: rec.mimeType || "audio/mp4" });
      const a = $("cap-audio"); a.src = URL.createObjectURL(audioBlob); a.hidden = false; b.textContent = "Перезаписать"; $("cap-time").textContent = "";
    };
    rec.start(); secs = 0; b.textContent = "Остановить"; $("cap-time").textContent = "0:00";
    tmr = setInterval(() => { secs++; $("cap-time").textContent = `0:${pad(secs)}`; if (secs >= 60) rec.stop(); }, 1000);
  };

  // Календарь
  const day = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
  const next = new Date(open.getTime() + 86400000);
  const desc = `Год назад ты запечатала письмо себе. Открой его: ${url()}`;
  const icsBlob = () => new Blob([["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Midnight Issue//RU", "BEGIN:VEVENT", `UID:capsule-${open.getTime()}@midnight`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, "")}`,
    `DTSTART;VALUE=DATE:${day(open)}`, `DTEND;VALUE=DATE:${day(next)}`, "SUMMARY:Открой капсулу времени", `DESCRIPTION:${desc}`, `URL:${url()}`,
    "BEGIN:VALARM", "TRIGGER:PT9H", "ACTION:DISPLAY", "DESCRIPTION:Капсула времени ждёт", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n")], { type: "text/calendar" });
  const gcal = () => `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent("Открой капсулу времени")}&dates=${day(open)}/${day(next)}&details=${encodeURIComponent(desc)}`;
  const tools = () => {
    const w = document.createElement("div"); w.className = "cap-tools";
    w.innerHTML = '<a class="secondary-gold-btn cap-ics" download="kapsula-vremeni.ics">Напомнить в календаре</a><a class="secondary-gold-btn cap-gcal" target="_blank" rel="noopener">Google Календарь</a><button type="button" class="secondary-gold-btn cap-dl">Скачать капсулу целиком</button>';
    w.querySelector(".cap-ics").href = URL.createObjectURL(icsBlob()); w.querySelector(".cap-gcal").href = gcal();
    return w;
  };
  const toData = (blob) => new Promise((res) => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(blob); });
  async function download(d) {
    const au = d.audio ? await toData(d.audio) : "", esc = (s) => String(s).replace(/[&<>]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[m]));
    const html = `<!DOCTYPE html><html lang="ru"><meta charset="utf-8"><title>Капсула времени</title><body style="margin:0;background:${V("midnight")};color:${V("paper")};font:18px/1.6 Georgia,serif"><div style="max-width:560px;margin:0 auto;padding:32px 22px"><h1 style="font-style:italic;font-weight:400;color:${V("foil")}">Капсула времени</h1><p style="color:${V("mist")}">Запечатана ${new Date(d.savedAt).toLocaleDateString("ru-RU")}, открыть ${dateRu}</p>${d.goals.length ? "<h3>Мои цели</h3><ul>" + d.goals.map((g) => `<li>${esc(g)}</li>`).join("") + "</ul>" : ""}<p style="white-space:pre-wrap;font-family:monospace">${esc(d.letter)}</p>${d.photo ? `<img src="${d.photo}" style="max-width:100%;border:1px solid ${V("foil")}">` : ""}${au ? `<p><audio controls src="${au}"></audio></p>` : ""}</div></body></html>`;
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([html], { type: "text/html" })); a.download = "kapsula-vremeni.html"; a.click();
  }

  // Запечатали: сохраняем и показываем календарь
  const sealedBox = document.createElement("div"); sealedBox.className = "cap-sealed";
  new MutationObserver(async () => {
    if (result.classList.contains("hidden") || sealedBox.parentNode) return;
    const d = { letter: letter.value.trim(), goals: [...page.querySelectorAll(".goal-chip.selected")].map((x) => x.textContent), photo, audio: audioBlob, savedAt: Date.now(), envelope: window.CapsuleEnv ? CapsuleEnv.get() : null };
    await kvSet(d);
    sealedBox.innerHTML = `<p class="capsule-saved-note">Капсула запечатана до ${dateRu}. Чтобы не забыть про неё, добавьте напоминание.</p>`;
    const t = tools(); t.querySelector(".cap-dl").onclick = () => download(d); sealedBox.appendChild(t); result.appendChild(sealedBox);
    if (window.CapsuleEnv) { const ev = document.createElement("div"); ev.className = "cap-env-out"; CapsuleEnv.render(ev, d.envelope); sealedBox.prepend(ev); CapsuleEnv.sealFx(ev); }
  }).observe(result, { attributes: true, attributeFilter: ["class"] });

  // Возврат на страницу: запечатана или уже открыта
  async function panel(force) {
    const d = await kvGet(); if (!d) return;
    page.querySelector(".cap-panel")?.remove();
    const opened = force || Date.now() >= open.getTime(), p = document.createElement("div"); p.className = "cap-panel";
    page.classList.add("cap-sealed-mode");
    if (opened) {
      p.innerHTML = `<h3>Письмо из прошлого</h3><p class="cap-note">Ты запечатала его ${new Date(d.savedAt).toLocaleDateString("ru-RU")}</p>${d.goals.length ? '<ul class="cap-goals">' + d.goals.map(() => "<li></li>").join("") + "</ul>" : ""}<p class="cap-letter"></p>${d.photo ? `<img src="${d.photo}" alt="">` : ""}${d.audio ? '<audio controls></audio>' : ""}`;
      p.querySelectorAll(".cap-goals li").forEach((li, i) => (li.textContent = d.goals[i])); p.querySelector(".cap-letter").textContent = d.letter;
      if (d.audio) p.querySelector("audio").src = URL.createObjectURL(d.audio);
    } else {
      const days = Math.ceil((open.getTime() - Date.now()) / 86400000);
      p.innerHTML = `<h3>Капсула запечатана</h3><p class="cap-note">Откроется ${dateRu}, через ${days} дн.</p>`;
    }
    if (window.CapsuleEnv && d.envelope) { const ev = document.createElement("div"); ev.className = "cap-env-out"; CapsuleEnv.render(ev, d.envelope); p.prepend(ev); }
    const t = tools(); t.querySelector(".cap-dl").onclick = () => download(d); p.appendChild(t);
    const row = document.createElement("div"); row.className = "cap-tools";
    if (c.demoMode && !opened) { const b = document.createElement("button"); b.className = "cap-btn"; b.textContent = "Демо: открыть капсулу сейчас"; b.onclick = () => panel(true); row.appendChild(b); }
    const rs = document.createElement("button"); rs.className = "cap-btn"; rs.textContent = "Написать заново"; rs.onclick = async () => { await kvDel(); location.reload(); }; row.appendChild(rs); p.appendChild(row);
    page.querySelector(".section-subtitle").after(p);
  }
  panel(false);
})();
