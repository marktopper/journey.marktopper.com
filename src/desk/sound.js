// An opt-in bed of filtered rain, instrument resonances and tactile cues.
// Buffers are made locally. Nothing starts until the listener asks.
export function sound(button) {
  let ctx, volume, noise, weather;
  const quiet = () => document.hidden || button.getAttribute('aria-pressed') !== 'true';
  function setVolume() {
    if (!ctx) return;
    volume.gain.setTargetAtTime(quiet() ? 0 : 0.24, ctx.currentTime, 0.028);
  }
  function tone(frequency, delay, length, amplitude, type = 'sine') {
    const oscillator = ctx.createOscillator(),
      gain = ctx.createGain(),
      now = ctx.currentTime + delay;
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(amplitude, now + Math.min(0.03, length * 0.12));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + length);
    oscillator.connect(gain);
    gain.connect(volume);
    oscillator.start(now);
    oscillator.stop(now + length);
  }
  function filtered(freq) {
    const src = ctx.createBufferSource(),
      filter = ctx.createBiquadFilter(),
      level = ctx.createGain();
    src.buffer = noise;
    filter.type = 'bandpass';
    filter.frequency.value = freq;
    src.connect(filter);
    filter.connect(level);
    level.connect(volume);
    return { src, level };
  }
  function click(delay, frequency) {
    const { src, level } = filtered(frequency);
    const now = ctx.currentTime + delay;
    level.gain.setValueAtTime(0.38, now);
    level.gain.exponentialRampToValueAtTime(0.0001, now + 0.062);
    src.start(now);
    src.stop(now + 0.076);
  }
  function play(index, done = false) {
    if (!ctx || quiet()) return;
    const pitch = [220, 293.66, 329.63, 392, 440, 587.33][index % 6];
    weather.gain.setTargetAtTime(
      index < 3 || index === 7 || index === 8 ? 0.11 : 0.026,
      ctx.currentTime,
      0.7,
    );
    if (!done) {
      tone(pitch / 2, 0, 2, 0.19, 'triangle');
      tone(pitch, 0.093, 1.72, 0.23);
      tone(pitch * 1.5, 0.191, 1.5, 0.08);
      return;
    }
    if (index === 2) {
      tone(659.25, 0, 0.62, 0.3);
      tone(493.88, 0.27, 1.2, 0.3);
    } else if (index === 3) tone(1160, 0, 0.129, 0.25);
    else if (index === 7) {
      for (let i = 0; i < 5; i++) click(i * 0.34, i % 2 ? 1240 : 2260);
    } else if (index === 10) {
      tone(550, 0, 0.41, 0.25);
      tone(880, 0.12, 0.58, 0.23);
    } else {
      click(0, 1910);
      tone(pitch, 0.05, 0.97, 0.18);
      tone(pitch * 1.5, 0.19, 1.44, 0.15);
    }
  }
  function stop() {
    button.setAttribute('aria-pressed', 'false');
    setVolume();
  }
  button.onclick = async () => {
    if (!quiet()) {
      stop();
      return;
    }
    try {
      if (!ctx) {
        ctx = new AudioContext();
        volume = ctx.createGain();
        volume.gain.value = 0;
        volume.connect(ctx.destination);
        noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
        const samples = noise.getChannelData(0);
        for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
        const rain = filtered(1140);
        weather = rain.level;
        weather.gain.value = 0.1;
        rain.src.loop = true;
        rain.src.start();
        document.addEventListener('visibilitychange', setVolume);
        window.addEventListener('pagehide', () => ctx.suspend());
        window.addEventListener('pageshow', () => {
          if (!quiet()) ctx.resume();
        });
      }
      button.setAttribute('aria-pressed', 'true');
      await ctx.resume();
      setVolume();
      play(0);
    } catch {
      stop();
      button.hidden = true;
    }
  };
  return { play, stop };
}
