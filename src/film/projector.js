import { scenes, clock, duration } from './edit.js';
const get = (selector) => document.querySelector(selector);
const movie = get('#movie');
const reading = get('#reading');
const video = get('video');
const rail = get('input');
const play = get('#play');
const dialog = get('dialog');
const cues = [...document.querySelectorAll('.cue')];
const links = [...dialog.querySelectorAll('a')];
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const query = new URLSearchParams(location.search);
const chapter = () => scenes.find((s) => '#' + s.id === location.hash);
const watch = get('#watch');
let position = 0;
let current = -1;
let running = false;
let raf = 0;
let travel = 0;
let reveal;
const clamp = (t) => Math.max(0, Math.min(duration, t));
const frame = 1 / 24;

function showReading(message) {
  stop();
  dialog.close();
  movie.hidden = true;
  reading.hidden = false;
  document.body.style.height = '';
  get('#notice').textContent = message;
  get('#notice').hidden = false;
  watch.hidden = true;
  const section = document.getElementById(scenes[Math.max(0, current)].id);
  if (current > 0) section.scrollIntoView();
  else window.scrollTo(0, 0);
  get('#notice').tabIndex = -1;
  get('#notice').focus({ preventScroll: true });
}

function draw(time) {
  position = clamp(time);
  const scene = scenes.findLastIndex((s) => s.at <= position);
  if (current !== scene) {
    current = scene;
    cues.forEach((cue, i) => {
      cue.hidden = i !== scene;
      links[i].setAttribute('aria-current', String(i === scene));
    });
    get('#read').href = '?read#' + scenes[scene].id;
  }
  // Fade lettering within the optical dissolve, independently of scroll direction.
  const next = scenes[scene + 1];
  const distance = Math.min(scene ? position - scenes[scene].at : 1, next ? next.at - position : 1);
  cues[scene].style.opacity = String(Math.min(1, 0.12 + distance * 2.7));
  clearTimeout(reveal);
  if (distance < 0.35) {
    // Leave captions readable if a finger rests on the cut or playback stalls.
    reveal = setTimeout(() => {
      cues[scene].style.opacity = '1';
    }, 110);
  }
  rail.value = String(position);
  rail.setAttribute('aria-valuetext', clock(position) + ' of ' + clock(duration));
  get('.track').style.setProperty('--pos', (position / duration) * 100 + '%');
  get('output').textContent = clock(position);
  get('#hint').hidden = position > 0.3;
  get('#credits').hidden = position < duration - 1.6;

  const label = running ? 'Pause' : position >= duration ? 'Replay' : 'Autoplay';
  if (get('#play span').textContent !== label) {
    get('#play span').textContent = label;
    get('#play path').setAttribute(
      'd',
      running ? 'M4 3H8V17H4ZM12 3H16V17H12Z' : 'M4 2L18 10L4 18Z',
    );
  }
}

// Let a decode finish before issuing the newest request. Queuing every wheel
// event makes the decoder chase obsolete frames on a fast flick.
let pendingSeek = null;
function seek() {
  if (running || movie.hidden || !video.readyState || video.seeking || pendingSeek === null) return;
  if (!video.seekable.length || !video.seekable.end(video.seekable.length - 1)) {
    if (video.readyState >= video.HAVE_FUTURE_DATA)
      showReading('This connection does not support seeking. Here is the full story.');
    return;
  }
  // An imprecise media clock can report a rounded time even after a successful seek.
  const target = pendingSeek;
  pendingSeek = null;
  if (Math.abs(video.currentTime - target) > 0.001) video.currentTime = target;
}
function scrub(t) {
  draw(t);
  pendingSeek = Math.min(position, duration - frame / 2);
  seek();
}
function align() {
  window.scrollTo(0, Math.round((position / duration) * travel));
}
function stop() {
  running = false;
  cancelAnimationFrame(raf);
  video.pause();
  draw(position);
}
function tick() {
  if (!running) return;
  if (video.currentTime !== position) {
    draw(video.currentTime);
    align();
  }
  raf = requestAnimationFrame(tick);
}
function toggle() {
  if (running) return stop();
  if (position >= duration) {
    scrub(0);
    align();
  }
  pendingSeek = null;
  running = true;
  draw(position);
  video.currentTime = position;
  video.play().catch(() => {
    if (running) {
      stop();
      get('#hint').textContent = 'Scroll to play ↓';
    }
  });
  tick();
}
function size() {
  if (movie.hidden) return;
  const span = Math.round(duration * Math.min(360, Math.max(180, innerWidth / 3)));
  document.body.style.height = innerHeight + span + 'px';
  travel = document.documentElement.scrollHeight - innerHeight;
  align();
}
function jump() {
  if (movie.hidden) return;
  stop();
  const scene = chapter() || scenes[0];
  scrub(scene.at + (scene.at ? 0.48 : 0));
  align();
}
function start() {
  reading.hidden = true;
  movie.hidden = false;
  history.scrollRestoration = 'manual';
  size();
  jump();
  video.addEventListener('loadedmetadata', seek);
  video.addEventListener('seeked', seek);
  video.addEventListener('canplay', seek);
  video.addEventListener('error', () =>
    showReading('The film could not load. Here is the full story.'),
  );
  video.addEventListener('ended', () => {
    stop();
    draw(duration);
    align();
  });
  video.addEventListener('pause', () => {
    if (running && video.paused && !video.ended) stop();
  });
  video.src = '/film/small-hours.mp4';
  window.addEventListener('resize', size);
  window.addEventListener('hashchange', jump);
  window.addEventListener('scroll', () => {
    if (movie.hidden || running || dialog.open) return;
    const t = (scrollY / travel) * duration;
    if (Math.abs(t - position) > (duration / travel) * 0.55) scrub(t);
  });
  for (const event of ['wheel', 'touchstart', 'pointerdown']) {
    window.addEventListener(
      event,
      (e) => {
        if (
          running &&
          (event === 'wheel' || (!play.contains(e.target) && !get('#text').contains(e.target)))
        )
          stop();
      },
      { passive: true },
    );
  }
  window.addEventListener('keydown', (e) => {
    if (movie.hidden || dialog.open || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.code === 'Space' && e.target === document.body && !e.repeat) {
      e.preventDefault();
      toggle();
      return;
    }
    if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', 'Escape'].includes(e.key))
      stop();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
  });
  play.onclick = toggle;
  rail.oninput = () => {
    stopAt(Number(rail.value));
  };
  function stopAt(t) {
    stop();
    scrub(t);
    align();
  }
  get('#text').onclick = (e) => {
    const captions = get('.captions');
    captions.hidden = !captions.hidden;
    e.currentTarget.setAttribute('aria-pressed', String(!captions.hidden));
  };
  get('#chapters').onclick = () => {
    stop();
    dialog.showModal();
    links[current].focus();
  };
  for (const a of [...links, get('#movie .brand')]) {
    a.onclick = (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      dialog.close();
      if (location.hash !== a.hash) history.pushState(null, '', a.hash);
      jump();
    };
  }
  motion.addEventListener('change', () => {
    if (!movie.hidden && motion.matches) location.replace('?read#' + scenes[current].id);
  });
}
watch.href = '?play' + location.hash;
watch.hidden = false;
if (!query.has('read') && (!motion.matches || query.has('play'))) start();
