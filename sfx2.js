// Звуки касаний: скретч, стекло, лампочки, колесо, колокольчики, хлопушка, дверца. Все сделаны кодом, лицензия не нужна.
(() => {
  const E = MidnightSoundEngine.prototype, gaps = { jingle: 450, sparkle: 90, scratch: 70, wipe: 80, tick: 25 }, last = {};
  const noise = (c, d) => { const b = c.createBuffer(1, Math.max(1, c.sampleRate * d), c.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; return b; };
  E.sfx = function (name, a) {
    if (this.muted) return;
    const now = performance.now(); if (gaps[name] && now - (last[name] || 0) < gaps[name]) return; last[name] = now;
    this.init(); const c = this.ctx, t = c.currentTime, out = c.destination;
    const tone = (f, at, d, v, type = "sine") => { const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t + at); g.gain.linearRampToValueAtTime(v, t + at + .008); g.gain.exponentialRampToValueAtTime(.0001, t + at + d); o.connect(g); g.connect(out); o.start(t + at); o.stop(t + at + d + .05); };
    const burst = (type, f, q, at, d, v) => { const s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = noise(c, d + .02); fl.type = type; fl.frequency.value = f; fl.Q.value = q; g.gain.setValueAtTime(v, t + at); g.gain.exponentialRampToValueAtTime(.0001, t + at + d); s.connect(fl); fl.connect(g); g.connect(out); s.start(t + at); };
    const PENTA = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.5];
    switch (name) {
      case "scratch": burst("bandpass", 2600 + Math.random() * 2400, 1.1, 0, .07, .05); break;
      case "wipe": burst("lowpass", 700 + Math.random() * 400, .7, 0, .1, .07); tone(1700 + Math.random() * 500, 0, .07, .012); break;
      case "reveal": [1318.5, 1568, 1976, 2637].forEach((f, i) => tone(f, i * .09, 1.1, .07)); break;
      case "bulb": { const f = PENTA[(a || 0) % PENTA.length]; tone(f, 0, 1.4, .1); tone(f * 2.76, 0, .6, .03); break; }
      case "tick": tone(1500, 0, .03, .06, "square"); break;
      case "win": [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, i * .1, 1.2, .08)); break;
      case "jingle": for (let i = 0; i < 6; i++) tone(3200 + Math.random() * 2400, i * .035, .35, .028); break;
      case "sparkle": for (let i = 0; i < 3; i++) burst("highpass", 4200, 1, i * .02, .02, .03); break;
      case "door": tone(150, 0, .18, .12, "triangle"); burst("lowpass", 500, 1, .02, .25, .05); tone(1318.5, .22, 1, .05); break;
      case "pop": burst("lowpass", 3500, .5, 0, .16, .3); tone(110, 0, .18, .22, "triangle"); break;
      case "whistle": { const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(1500, t); o.frequency.exponentialRampToValueAtTime(260, t + .5); g.gain.setValueAtTime(.05, t); g.gain.exponentialRampToValueAtTime(.0001, t + .55); o.connect(g); g.connect(out); o.start(t); o.stop(t + .6); break; }
      case "miss": tone(330, 0, .2, .08, "triangle"); tone(247, .13, .35, .08, "triangle"); break;
      case "tear": burst("bandpass", 1800, .6, 0, .22, .09); burst("highpass", 3000, 1, .08, .14, .05); break;
      case "whoosh": { const s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = noise(c, .8); fl.type = "bandpass"; fl.Q.value = .8; fl.frequency.setValueAtTime(300, t); fl.frequency.exponentialRampToValueAtTime(2600, t + .6); g.gain.setValueAtTime(.001, t); g.gain.linearRampToValueAtTime(.09, t + .3); g.gain.exponentialRampToValueAtTime(.0001, t + .8); s.connect(fl); fl.connect(g); g.connect(out); s.start(t); break; }
    }
  };
})();
