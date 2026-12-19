// Original eight-bar synthesizer loops. No network, samples or autoplay.
const lines = [
  [64, 67, 71, 74, 72, 71, 67, 62, 64, 69, 72, 76, 71, 67, 64, 59],
  [69, 72, 76, 79, 76, 72, 69, 67, 65, 69, 72, 76, 74, 72, 67, 64],
  [62, 69, 74, 77, 76, 72, 69, 65, 64, 67, 71, 74, 76, 74, 67, 62],
  [67, 71, 74, 79, 78, 74, 71, 69, 64, 67, 71, 76, 74, 69, 66, 62],
];
export function player(button, onChange, unavailable) {
  let ctx,
    timer,
    step = 0,
    next = 0,
    track = 0;
  function note(pitch, when, length, volume, wave) {
    const tone = ctx.createOscillator(),
      gain = ctx.createGain();
    tone.type = wave;
    tone.frequency.value = 440 * 2 ** ((pitch - 69) / 12);
    gain.gain.setValueAtTime(0, when);
    gain.gain.linearRampToValueAtTime(volume, when + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + length);
    tone.connect(gain).connect(ctx.destination);
    tone.start(when);
    tone.stop(when + length);
  }
  function tick() {
    const span = [0.19, 0.155, 0.216, 0.175][track];
    if (next < ctx.currentTime) next = ctx.currentTime;
    while (next < ctx.currentTime + 0.12) {
      const line = lines[track],
        k = step % 32;
      if (k % 2 === 0) note(line[k / 2], next, 0.7, 0.044, 'triangle');
      if (k % 4 === 0)
        note(line[Math.floor(k / 8) * 4] - 24, next, span * 4, 0.08, 'sine');
      if (k % 8 === 4)
        note(line[(k / 2 + 2) % 16] - 12, next, 0.75, 0.03, 'triangle');
      if (k % 8 === 7 || k % 8 === 1)
        note(line[Math.floor(k / 2)] + 12, next, 0.19, 0.012, 'sine');
      next += span;
      step++;
    }
  }
  function stop() {
    if (button.disabled) return;
    clearInterval(timer);
    if (ctx) ctx.close().catch(() => {});
    ctx = null;
    button.setAttribute('aria-pressed', 'false');
    onChange(false);
  }
  button.addEventListener('click', async () => {
    if (ctx) {
      stop();
      return;
    }
    try {
      const audio = new AudioContext();
      ctx = audio;
      await audio.resume();
      if (ctx !== audio) return;
      next = ctx.currentTime;
      step = 0;
      tick();
      timer = setInterval(tick, 55);
      button.setAttribute('aria-pressed', 'true');
      onChange(true);
    } catch {
      stop();
      unavailable();
      button.disabled = true;
    }
  });
  window.addEventListener('pagehide', stop);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
  });
  return (index) => {
    track = index % lines.length;
    step = 0;
  };
}
