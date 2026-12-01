// Демо-музыка для треков без файла: короткие мелодии «музыкальной шкатулки», по одной на трек. Свой mp3 в config.js заменяет их.
(() => {
  const PR = [
    { root: 196, bpm: 78, prog: [[0, "M"], [9, "m"], [5, "M"], [7, "M"]] },
    { root: 220, bpm: 92, prog: [[0, "m"], [8, "M"], [3, "M"], [10, "M"]] },
    { root: 261.63, bpm: 68, prog: [[0, "M"], [5, "M"], [9, "m"], [7, "M"]] },
    { root: 246.94, bpm: 104, prog: [[0, "m"], [3, "M"], [7, "m"], [10, "M"]] },
    { root: 293.66, bpm: 84, prog: [[0, "M"], [7, "M"], [9, "m"], [5, "M"]] }
  ];
  let timer = 0, out = null, running = false;
  const stop = () => { clearInterval(timer); running = false; if (out) { const o = out, c = soundFX.ctx; o.gain.cancelScheduledValues(c.currentTime); o.gain.setTargetAtTime(0, c.currentTime, .12); setTimeout(() => { try { o.disconnect(); } catch (e) {} }, 700); out = null; } };
  function start(i) {
    stop(); const e = window.soundFX; if (!e) return; e.init();
    const c = e.ctx, p = PR[i % PR.length], beat = 60 / p.bpm / 2; running = true;
    out = c.createGain(); out.gain.setValueAtTime(0, c.currentTime); out.gain.linearRampToValueAtTime(e.muted ? 0 : .55, c.currentTime + .5); out.connect(c.destination);
    const ir = c.createBuffer(2, c.sampleRate * 2, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let k = 0; k < d.length; k++) d[k] = (Math.random() * 2 - 1) * Math.pow(1 - k / d.length, 3); }
    const verb = c.createConvolver(); verb.buffer = ir; const wet = c.createGain(); wet.gain.value = .55; verb.connect(wet); wet.connect(out);
    const bus = c.createGain(); bus.connect(out); bus.connect(verb);
    const note = (f, at, d, v) => { [[1, v], [2.01, v * .3], [3.99, v * .1]].forEach(([k, vv]) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f * k; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vv, at + .006); g.gain.exponentialRampToValueAtTime(.0001, at + d); o.connect(g); g.connect(bus); o.start(at); o.stop(at + d + .05); }); };
    let next = c.currentTime + .1, step = 0;
    const sched = () => {
      while (next < c.currentTime + .6) {
        const bar = Math.floor(step / 8) % 4, [semi, q] = p.prog[bar], r = p.root * Math.pow(2, semi / 12), tones = [r, r * (q === "M" ? 1.26 : 1.189), r * 1.498, r * 2], s = step % 8;
        note([tones[0], tones[1], tones[2], tones[1], tones[3], tones[2], tones[1], tones[2]][s] * 2, next, 1.3, .07);
        if (s === 0) note(r / 2, next, beat * 8, .06);
        if ((s === 2 || s === 5) && Math.random() < .55) note(tones[Math.floor(Math.random() * 4)] * 4, next + beat * .5, 1.1, .045);
        next += beat; step++;
      }
    };
    sched(); timer = setInterval(sched, 150);
  }
  window.SynthMusic = { start, stop, get running() { return running; } };
})();
