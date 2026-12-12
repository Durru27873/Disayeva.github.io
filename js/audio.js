/* Procedural soundtrack + sound effects (Web Audio, no audio files needed). */
(function () {
  'use strict';
  const STEP = 0.42;                                   // seconds per note
  const CHORDS = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]; // Am F C G
  const ARP = [0, 1, 2, 1, 2, 1, 0, 2];
  let ctx = null, master = null, delay = null, next = 0, step = 0, muted = false;
  try { muted = localStorage.getItem('muted') === '1'; } catch (e) {}

  const hz = m => 440 * Math.pow(2, (m - 69) / 12);

  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.55;
    master.connect(ctx.destination);
    const fb = ctx.createGain(); fb.gain.value = 0.35;
    delay = ctx.createDelay(1); delay.delayTime.value = 0.34;
    delay.connect(fb); fb.connect(delay); delay.connect(master);
    next = ctx.currentTime + 0.15;
    setInterval(schedule, 100);
  }

  function tone(f, t, d, type, v, outs) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(v, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); outs.forEach(n => g.connect(n));
    o.start(t); o.stop(t + d + 0.05);
  }

  function pad(chord, t) {
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 700; f.connect(master);
    const len = STEP * 8;
    chord.forEach(m => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'triangle'; o.frequency.value = hz(m);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.07, t + 1.2);
      g.gain.linearRampToValueAtTime(0.0001, t + len + 0.6);
      o.connect(g); g.connect(f); o.start(t); o.stop(t + len + 0.7);
    });
  }

  function schedule() {
    while (next < ctx.currentTime + 0.35) {
      const chord = CHORDS[Math.floor(step / 8) % 4], i = step % 8;
      if (i === 0) { pad(chord, next); tone(hz(chord[0] - 12), next, STEP * 3, 'sine', 0.2, [master]); }
      if (i === 4) tone(hz(chord[0] - 5), next, STEP * 2, 'sine', 0.1, [master]);
      tone(hz(chord[ARP[i]] + (i % 4 === 3 ? 24 : 12)), next, 0.9, 'triangle', 0.09, [master, delay]);
      next += STEP; step++;
    }
  }

  function sweep(f1, f2, d, type, v) {
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + d + 0.02);
  }

  function sfx(n) {
    if (!ctx || muted) return;
    const t = ctx.currentTime;
    if (n === 'jump') sweep(280, 560, 0.14, 'square', 0.06);
    else if (n === 'stomp') sweep(500, 150, 0.12, 'square', 0.09);
    else if (n === 'hurt') sweep(300, 60, 0.3, 'sawtooth', 0.1);
    else if (n === 'star') { tone(hz(84), t, 0.25, 'sine', 0.13, [master, delay]); tone(hz(91), t + 0.07, 0.3, 'sine', 0.13, [master, delay]); }
    else if (n === 'beacon') [0, 4, 7, 12].forEach((s, k) => tone(hz(72 + s), t + k * 0.09, 0.9, 'triangle', 0.13, [master, delay]));
  }

  function toggle() {
    muted = !muted;
    try { localStorage.setItem('muted', muted ? '1' : '0'); } catch (e) {}
    if (master) master.gain.setTargetAtTime(muted ? 0 : 0.55, ctx.currentTime, 0.05);
    return muted;
  }

  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend(); else ctx.resume();
  });

  window.Sound = { init, sfx, toggle, isMuted: () => muted };
})();
