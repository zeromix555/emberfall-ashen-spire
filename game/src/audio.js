// EMBERFALL sound: a tiny WebAudio synth — card whooshes, bell tolls, ember crackle and a
// slow minor-key drone loop. No audio files; everything is oscillators and filtered noise.

let ctx = null, master = null, muted = false, droneTimer = null;

export function initAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination);
    startDrone();
  } catch { ctx = null; }
}
export function toggleMute() { muted = !muted; if (master) master.gain.value = muted ? 0 : 0.5; return muted; }
export const isMuted = () => muted;

function tone(freq, dur, type = 'sine', vol = 0.2, slideTo = null, delay = 0) {
  if (!ctx || muted) return;
  const t = ctx.currentTime + delay;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
}
function noise(dur, vol = 0.15, freq = 1200, delay = 0) {
  if (!ctx || muted) return;
  const t = ctx.currentTime + delay;
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource(); src.buffer = buf;
  const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 0.8;
  const g = ctx.createGain(); g.gain.value = vol;
  src.connect(f); f.connect(g); g.connect(master); src.start(t);
}

export const sfx = {
  draw: () => noise(0.12, 0.06, 2400),
  play: () => { noise(0.18, 0.1, 1600); tone(520, 0.14, 'triangle', 0.08, 760); },
  attack: () => { noise(0.16, 0.16, 900); tone(190, 0.2, 'sawtooth', 0.1, 70); },
  bigAttack: () => { noise(0.4, 0.22, 600); tone(120, 0.5, 'sawtooth', 0.16, 45); tone(880, 0.6, 'sine', 0.06, 440, 0.05); },
  block: () => { tone(340, 0.16, 'square', 0.05, 260); noise(0.08, 0.05, 3000); },
  hurt: () => tone(220, 0.25, 'sawtooth', 0.12, 110),
  burn: () => noise(0.35, 0.1, 500),
  heal: () => { tone(523, 0.3, 'sine', 0.1); tone(659, 0.35, 'sine', 0.1, null, 0.09); tone(784, 0.45, 'sine', 0.1, null, 0.18); },
  gold: () => { tone(1320, 0.12, 'sine', 0.08); tone(1760, 0.2, 'sine', 0.08, null, 0.07); },
  bell: () => { tone(392, 1.6, 'sine', 0.16); tone(587, 1.2, 'sine', 0.07); tone(1175, 0.7, 'sine', 0.04); },
  death: () => { tone(330, 0.8, 'triangle', 0.14, 82); noise(0.6, 0.08, 400); },
  victory: () => [392, 523, 659, 784].forEach((f, i) => tone(f, 0.5, 'triangle', 0.12, null, i * 0.13)),
  click: () => tone(700, 0.06, 'triangle', 0.05),
  error: () => tone(160, 0.16, 'square', 0.06, 120),
  potion: () => { tone(600, 0.2, 'sine', 0.1, 980); noise(0.15, 0.05, 2000, 0.05); },
  relic: () => { tone(880, 0.4, 'sine', 0.1); tone(1318, 0.55, 'sine', 0.09, null, 0.1); },
};

function startDrone() {
  // A slow D-minor bell drone: root + fifth, re-struck with drifting detune.
  const strike = () => {
    if (!ctx) return;
    tone(146.8, 7, 'sine', 0.045);
    tone(220, 7, 'sine', 0.028, null, 0.4);
    tone(293.7, 5, 'triangle', 0.016, null, 1.6);
    if (Math.random() < 0.6) noise(0.05, 0.012, 3400, Math.random() * 3); // ember crackle
  };
  strike();
  droneTimer = setInterval(strike, 7000);
}
export function stopDrone() { if (droneTimer) clearInterval(droneTimer); }
