import { chapters, number, frame, n, clamp, interiors } from './story.js';
const $ = (s) => document.querySelector(s);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const reading = new URLSearchParams(location.search).has('read');
const stage = $('#stage'),
  book = $('#book'),
  auto = $('#auto');
const find = (hash) =>
  Math.max(
    0,
    chapters.findIndex((c) => '#' + c.id === hash),
  );
const hash = (i) => '#' + chapters[i].id;
const size = () => Math.max(1350, innerHeight * 2.35);
const get = () => Math.max(0, Math.min(n, scrollY / step));
const links = [...document.querySelectorAll('#track a,#list ol a')];
let version = 0,
  broken = false,
  world,
  step,
  raf,
  playing = false,
  time,
  clock,
  journey,
  active = -1;
const completed = new Set();
const period = 11500;
const entry = 'Start walking ↓',
  advance = 'Next →';
function request() {
  if (!raf) raf = requestAnimationFrame(render);
}
function stop() {
  const wasPlaying = playing || journey !== null;
  playing = false;
  journey = null;
  if (wasPlaying && world) request();
  auto.lastChild.textContent = ' Autoplay';
  auto.firstElementChild.textContent = '▶';
}
auto.onclick = () => {
  if (playing) {
    stop();
    return;
  }
  stop();
  if (get() >= n - 0.001) completed.clear();
  clock = get() >= n - 0.001 ? 0 : get();
  playing = true;
  time = undefined;
  auto.lastChild.textContent = ' Pause';
  auto.firstElementChild.textContent = 'Ⅱ';
  request();
};
function render(now) {
  raf = 0;
  if (!world) return;
  if (playing || journey) {
    const delta = time === undefined ? 0 : Math.min(110, Math.max(0, now - time));
    time = now;
    if (playing) {
      clock = Math.min(n, clock + delta / period);
      scrollTo(0, clock * step);
      if (clock === n) stop();
      else request();
    } else {
      journey.ms += delta;
      const t = clamp(journey.ms / journey.duration);
      scrollTo(0, (journey.origin + (journey.end - journey.origin) * t) * step);
      if (t >= 1 || Math.abs(scrollY - journey.end * step) <= 0.6) journey = null;
      else request();
    }
  }
  const state = frame(get()),
    { i, s, phase, mode, end } = state;
  const c = chapters[i];
  if (i !== active) {
    $('#heading').textContent = c.heading;
    $('#heading').toggleAttribute('data-small', c.heading.length > 13);
    $('#line').textContent = c.line;
    $('#kicker').textContent = number(i) + '　/　' + c.label;
    $('#announce').textContent = c.heading + '. ' + c.line;
    $('#counter').textContent = number(i) + ' / ' + n;

    $('#read').href = '?read' + hash(i);
    for (const a of links)
      if (a.hash === hash(i)) a.setAttribute('aria-current', 'step');
      else a.removeAttribute('aria-current');
    if (find(location.hash) !== i) history.replaceState(null, '', hash(i));
    active = i;
  }
  const door = interiors.find((r) => r.chapter === i);
  const enter = $('#enter');
  const inside = door && state.room && state.p >= door.visit - 0.001;
  const goal = door && (inside ? door.exit : state.p < door.visit && door.visit);
  const task = inside && !completed.has(i);
  enter.hidden = !(goal || task);
  if (!enter.hidden) {
    const text = task ? door.task : inside ? 'Exit →' : 'Enter →';
    if (enter.textContent !== text) enter.textContent = text;
    enter.onclick = () => {
      if (!task) {
        seek(goal);
        return;
      }
      stop();
      completed.add(i);
      if (!door.exit) $('#go').focus({ preventScroll: true });
      request();
    };
  }
  state.completed = completed;
  const receipt = inside && completed.has(i);
  const caption = receipt
    ? {
        3: 'Order 42 collected. The shopper and the checkout now have the same receipt.',
        8: 'Review complete. The café team can schedule its upgrade while the backported fix covers the older release.',
        10: 'Lab 04 · 4.2 °C. The sensor has a calibration record. You’ve reached the end of the route.',
      }[i]
    : c.line;
  if ($('#line').textContent !== caption) {
    $('#line').textContent = caption;
    $('#announce').textContent = caption;
  }
  const position = mode + '  /  ' + Math.round(s) + ' m';
  if ($('#mode').textContent !== position) $('#mode').textContent = position;
  $('#prev').disabled = state.p < 0.005;
  $('#next').disabled = end;
  const go = end ? 'Replay ↻' : i === n - 1 ? 'Finish →' : i === 0 ? entry : advance;
  if ($('#go').textContent !== go) $('#go').textContent = go;
  $('#copy').style.setProperty(
    '--alpha',
    (playing || journey) && !end ? Math.min(1, (phase + 0.015) * 13, (1.02 - phase) * 13) : 1,
  );
  document.documentElement.style.setProperty('--progress', state.p / n);
  try {
    world.draw(state);
  } catch (e) {
    fallback(e);
  }
}
function seek(i) {
  stop();
  if (!world) return;
  const origin = get(),
    end = Math.max(0, Math.min(i, n));
  journey = { origin, end, ms: 0, duration: Math.max(720, Math.abs(origin - end) * 4400) };
  time = undefined;
  request();
}
function goTo(i, push = true) {
  stop();
  if (push && location.hash !== hash(i)) history.pushState(null, '', hash(i));
  if (world) {
    scrollTo(0, i * step);
    request();
  } else {
    document.getElementById(chapters[i].id).scrollIntoView();
    $('#play').href = '/metropolis/' + hash(i);
  }
}
function fallback(error) {
  broken = true;
  console.warn('Opening the reading edition', error);
  $('#notice').textContent =
    'The interactive edition could not start. All project stories are available below.';
  mode();
}
async function mode() {
  stop();
  const ticket = ++version;
  document.querySelector('dialog[open]')?.close();
  world?.dispose();
  world = null;
  document.body.style.height = '';
  stage.hidden = true;
  book.hidden = false;
  auto.hidden = $('#menu').hidden = $('#read').hidden = true;
  $('#play').hidden = !reading || reduced.matches || broken;
  $('#play').href = '/metropolis/' + location.hash;
  if (reading || reduced.matches || broken) {
    if (location.hash) goTo(find(location.hash), false);
    else scrollTo(0, 0);
    return;
  }
  try {
    const { create } = await import('./world.js');
    if (ticket !== version) return;
    history.scrollRestoration = 'manual';
    step = size();
    active = -1;
    world = create($('#stage > canvas'), fallback);
    document.body.style.height = step * n + innerHeight + 'px';
    stage.hidden = false;
    book.hidden = true;
    auto.hidden = $('#menu').hidden = $('#read').hidden = false;
    goTo(find(location.hash), false);
    render(performance.now());
  } catch (e) {
    fallback(e);
  }
}
$('#menu').onclick = () => {
  stop();
  $('#list').showModal();
  $('#list [aria-current]')?.scrollIntoView({ block: 'nearest' });
};
$('#notes').onclick = () => {
  stop();
  const c = chapters[active];
  $('#details-title').textContent = c.label;
  $('#details .records').replaceChildren(
    ...Array.from($(hash(active) + ' .records').children, (x) => x.cloneNode(true)),
  );
  $('#details').showModal();
  $('#details').scrollTop = 0;
};
$('#prev').onclick = () => seek(active === 0 ? 0 : active - 1);
$('#next').onclick = () => seek(active + 1);
$('#go').onclick = () => {
  if (get() >= n - 0.001) {
    completed.clear();
    goTo(0);
  } else seek(active + 1);
};
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!world || !a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  $('#list').close();
  goTo(find(a.hash));
});
window.addEventListener('keydown', (e) => {
  if (!world || e.ctrlKey || e.metaKey || e.altKey || $('dialog[open]')) return;
  if (
    ['Tab', 'Escape', 'PageUp', 'PageDown', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(
      e.key,
    ) ||
    (e.key === ' ' && !e.target.closest('button'))
  )
    stop();
  if (!e.repeat && stage.contains(e.target) && e.key.toLowerCase() === 'e' && !$('#enter').hidden)
    $('#enter').click();
  if (e.key === 'ArrowRight') $('#next').click();
  if (e.key === 'ArrowLeft') $('#prev').click();
});
for (const event of ['touchmove', 'wheel', 'pagehide'])
  window.addEventListener(event, stop, { passive: true });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stop();
});
window.addEventListener(
  'scroll',
  () => {
    if (world) request();
  },
  { passive: true },
);
window.addEventListener('resize', () => {
  if (!world) return;
  const p = get();
  step = size();
  document.body.style.height = step * n + innerHeight + 'px';
  scrollTo(0, p * step);
  request();
});
window.addEventListener('hashchange', () => goTo(find(location.hash), false));
reduced.addEventListener('change', mode);
mode();
