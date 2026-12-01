// Блёстки поверх сайта: золотые или серебряные по палитре. Лёгкие, не мешают касаниям.
(() => {
  const calm = () => document.body.classList.contains("reduced-motion") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (calm()) return;
  const cv = document.createElement("canvas");
  cv.id = "glitter"; cv.setAttribute("aria-hidden", "true"); document.body.appendChild(cv);
  const x = cv.getContext("2d"), V = (n) => getComputedStyle(document.documentElement).getPropertyValue("--" + n).trim();
  let W = 0, H = 0; const dpr = Math.min(devicePixelRatio || 1, 2);
  const fit = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); };
  fit(); addEventListener("resize", fit);
  const S = Array.from({ length: 46 }, () => ({ x: Math.random(), y: Math.random(), s: 2 + Math.random() * 6, ph: Math.random() * 6.28, sp: .6 + Math.random() * 1.4, vy: -.00004 - Math.random() * .00006, big: Math.random() < .22 }));
  (function loop(t) {
    x.clearRect(0, 0, W, H);
    const c1 = V("foil-light"), c2 = V("foil");
    S.forEach((p) => {
      p.y += p.vy; if (p.y < -.02) { p.y = 1.02; p.x = Math.random(); }
      const a = Math.pow(Math.max(0, Math.sin(t / 1000 * p.sp + p.ph)), 3); if (a < .03) return;
      const px = p.x * W, py = p.y * H, r = p.s * (p.big ? 1.9 : 1);
      x.globalAlpha = a * .9; x.fillStyle = p.big ? c1 : c2;
      x.beginPath(); x.moveTo(px, py - r * 1.8); x.quadraticCurveTo(px, py, px + r * 1.8, py); x.quadraticCurveTo(px, py, px, py + r * 1.8); x.quadraticCurveTo(px, py, px - r * 1.8, py); x.quadraticCurveTo(px, py, px, py - r * 1.8); x.fill();
      if (p.big) { const g = x.createRadialGradient(px, py, 0, px, py, r * 4); g.addColorStop(0, c1); g.addColorStop(1, "rgba(0,0,0,0)"); x.globalAlpha = a * .25; x.fillStyle = g; x.fillRect(px - r * 4, py - r * 4, r * 8, r * 8); }
    });
    x.globalAlpha = 1; requestAnimationFrame(loop);
  })(0);
})();
