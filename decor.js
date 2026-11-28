// Уютные украшения в углу страниц (только при decor: "cozy"): тонкая золотая линия, как тиснение
(() => {
  const c = ISSUE_CONFIG;
  if ((c.decor || "cozy") !== "cozy") return;
  const A = 'viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"';
  const ICONS = [
    `<svg ${A}><path d="M31 43V18a8 8 0 0 0-16 0" stroke-width="6" opacity=".85"/><path d="M31 43V18a8 8 0 0 0-16 0" stroke="var(--cranberry)" stroke-width="6" stroke-dasharray="4 5"/></svg>`,
    `<svg ${A}><path d="M24 7C14 11 10 21 22 28 26 20 26 13 24 7ZM24 7c10 4 14 14 2 21-4-8-4-15-2-21Z" fill="rgba(var(--foil-rgb),.16)"/><circle cx="21" cy="34" r="3.2" fill="var(--foil-light)"/><circle cx="28" cy="35" r="3.2" fill="var(--foil-light)"/><circle cx="24.5" cy="40" r="3.2" fill="var(--foil-light)"/></svg>`,
    `<svg ${A}><circle cx="24" cy="10" r="5" fill="rgba(var(--foil-rgb),.16)"/><path d="M24 15c-6 0-9 2-15 4 2 4 5 4 9 3-1 6-3 9-6 14h8l4-6 4 6h8c-3-5-5-8-6-14 4 1 7 1 9-3-6-2-9-4-15-4Z" fill="rgba(var(--foil-rgb),.16)"/><circle cx="24" cy="24" r="1.3" fill="currentColor"/><circle cx="24" cy="30" r="1.3" fill="currentColor"/></svg>`,
    `<svg ${A}><path d="M13 42V23c0-6 5-9 9-6v-5c0-3 5-3 5 0 3-2 8 0 8 6v24Z" fill="rgba(var(--foil-rgb),.16)"/><path d="M13 34h22M13 38h22" stroke-dasharray="2 3"/></svg>`,
    `<svg ${A}><path d="M24 7c-8 0-11 7-11 14 0 6-3 8-4 10h30c-1-2-4-4-4-10 0-7-3-14-11-14ZM20 35a4 4 0 0 0 8 0" fill="rgba(var(--foil-rgb),.16)"/><circle cx="24" cy="6" r="1.8"/></svg>`
  ];
  document.querySelectorAll("article.page").forEach((a, i) => {
    const p = Number(a.dataset.page);
    if (!a.querySelector(".running-header") || a.dataset.rubric === "Полночь") return;
    const d = document.createElement("div");
    d.className = "decor-icon"; d.setAttribute("aria-hidden", "true"); d.innerHTML = ICONS[i % ICONS.length];
    a.appendChild(d);
  });
})();
