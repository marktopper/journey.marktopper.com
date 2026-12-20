import { chapters, number } from './chapters.js';
import { objects } from './spots.js';
import { play, extras } from './play.js';
import { frame, last, ease } from './timeline.js';
import { sound } from './sound.js';

const $ = (s) => document.querySelector(s);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const html = document.documentElement;
const canvas = $('canvas'),
  player = $('#player'),
  book = $('#book');
const indexDialog = $('#chapters'),
  notes = $('#notes');
const chime = sound($('#audio'));
const spots = objects(
  $('#spots'),
  () => $('#action').click(),
  (id) => jump(chapters.findIndex((c) => c.id === id)),
);
const here = () =>
  Math.max(
    0,
    chapters.findIndex((c) => '#' + c.id === location.hash),
  );
const unit = () => Math.max(1350, innerHeight * 2.85);
const anchor = (i) => '#' + chapters[i].id;
const hashLinks = [...document.querySelectorAll('#track a,#chapters ol a')];
let stage,
  step,
  waiting,
  animation,
  raf,
  current = -1,
  completed = false;
let broken = false,
  deadline,
  pendingIndex,
  previousFocus;
if ('scrollRestoration' in history && !readingInitially()) history.scrollRestoration = 'manual';
function readingInitially() {
  return reduced.matches || new URLSearchParams(location.search).has('read');
}
const reading = () => readingInitially() || broken;
function request() {
  if (!raf) raf = requestAnimationFrame(render);
}
function cancel() {
  animation = null;
}
// Only the requested scene owns a deadline. Returning to a cached frame or
// picking a different destination cancels the previous request's fallback.
function stopWaiting() {
  clearTimeout(deadline);
  pendingIndex = undefined;
}
function waitForFrame(i) {
  if (pendingIndex === i) return;
  stopWaiting();
  pendingIndex = i;
  if (player.contains(document.activeElement)) previousFocus = document.activeElement;
  player.inert = true;
  $('#read').href = '?read' + anchor(i);
  deadline = setTimeout(() => {
    fail('Timed out waiting for ' + chapters[i].id, i);
  }, 6500);
}
function caption(i, done) {
  const c = chapters[i];
  const changed = i !== current;
  const prompt = $('#action');
  if (changed) {
    $('#label').textContent = number(i) + '　/　' + c.label;
    $('#headline').textContent = c.title;
    $('#read').href = '?read' + anchor(i);
    $('#headline').toggleAttribute('data-long', c.title.length > 16);
    const extra = extras[c.id];
    $('#try').hidden = !extra;
    $('#try').textContent = extra ? extra + ' ↗' : '';
    $('#count').textContent = number(i) + ' / ' + chapters.length;
    $('#prev').disabled = i === 0;
    $('#next').disabled = i === last;
    $('#more').innerHTML =
      i === last
        ? 'Explore the desk <span aria-hidden="true">＋</span>'
        : 'Field notes <span aria-hidden="true">＋</span>';
    for (const a of hashLinks) {
      if (a.hash === anchor(i)) a.setAttribute('aria-current', 'step');
      else a.removeAttribute('aria-current');
    }
    if (current >= 0) chime.play(i);
  }
  if (i !== here()) history.replaceState(null, '', anchor(i));
  if (changed || completed !== done) {
    $('#line').textContent = done ? c.result : c.line;
    $('#verb').textContent = done ? 'Next · ' + chapters[i + 1].label.split(' · ')[0] : c.action;
    $('.circle').textContent = i === last ? '↻' : done ? '→' : '↓';
    if (!done && document.activeElement === $('#rewind')) prompt.focus({ preventScroll: true });
    $('#rewind').hidden = !done;
    if (done) chime.play(i, true);
    $('#announce').textContent =
      (changed ? c.label + '. ' + c.title + ' ' : '') + $('#line').textContent;
  }
  current = i;
  completed = done;
}
function render(now) {
  raf = 0;
  if (!stage || reading()) return;
  if (animation) {
    const { origin, end, start, duration } = animation;
    const intended = origin + (end - origin) * ease((now - start) / duration);
    scrollTo(0, intended * step);
    if (now - start >= duration) animation = null;
    else request();
  }
  // Native scroll positions may round to device pixels. Always draw the actual position.
  const position = scrollY / step;
  const state = frame(position);
  let scene;
  try {
    scene = stage.draw(state);
    if (!scene) {
      if (!broken) waitForFrame(state.index);
      return;
    }
  } catch (error) {
    fail(error, state.index);
    return;
  }
  if (player.inert) {
    stopWaiting();
    player.inert = false;
    $('#read').href = '?read' + anchor(state.index);
  }
  html.classList.remove('starting');
  caption(state.index, state.done);
  spots(scene, state.index === last);
  if (previousFocus) {
    if (document.activeElement === document.body && !$('dialog[open]')) {
      const target = previousFocus.matches(':disabled,[hidden]') ? $('#action') : previousFocus;
      target.focus({ preventScroll: true });
    }
    previousFocus = undefined;
  }
  $('#caption').toggleAttribute('data-cut', state.cut > 0.06 && state.cut < 0.94);
  $('#progress').style.transform = 'scaleX(' + (0.5 + position) / chapters.length + ')';
}
function move(destination, duration = 0) {
  cancel();
  if (duration) {
    animation = { origin: scrollY / step, end: destination, start: performance.now(), duration };
  } else scrollTo(0, destination * step);
  request();
}
function jump(index, push = true) {
  if (!chapters[index]) return;
  if (push && location.hash !== anchor(index)) history.pushState(null, '', anchor(index));
  if (player.hidden) {
    $('#play').href = '/desk/' + anchor(index);
    document.getElementById(chapters[index].id).scrollIntoView();
  } else move(index);
}
function resize() {
  if (player.hidden) return;
  const before = scrollY / step;
  step = unit();
  document.body.style.height = step * last + innerHeight + 'px';
  move(before);
}
function fail(error, index = here()) {
  if (broken) return;
  if (index !== here()) history.replaceState(null, '', anchor(index));
  broken = true;
  console.warn('Opening the reading edition.', error);
  $('#notice').textContent =
    'The interactive scene is unavailable. You can read the complete story here.';
  mode();
}
async function mode() {
  cancel();
  const i = here();
  stopWaiting();
  clearTimeout(window.deskCover);
  if (reading()) {
    previousFocus = undefined;
    waiting = null;
    chime.stop();
    document.querySelector('dialog[open]')?.close();
    stage?.dispose();
    stage = null;
    html.className = '';
    player.hidden = true;
    book.hidden = false;
    document.body.style.height = '';
    $('#audio').hidden = $('#read').hidden = true;
    $('#play').hidden = reduced.matches || broken;
    $('#play').href = '/desk/' + (location.hash || '');
    $('#index').hidden = false;
    if (location.hash) document.getElementById(chapters[i].id).scrollIntoView();
    return;
  }
  waitForFrame(i);
  const task = {};
  waiting = task;
  document.querySelector('dialog[open]')?.close();
  try {
    const { createStage } = await import('./stage.js');
    if (task !== waiting) return;
    stage = createStage(canvas, request);
    step = unit();
    current = -1;
    completed = false;
    html.className = 'playing starting';
    book.hidden = true;
    player.hidden = false;
    $('#audio').hidden = typeof AudioContext === 'undefined';
    $('#index').hidden = $('#read').hidden = false;
    $('#play').hidden = true;
    document.body.style.height = step * last + innerHeight + 'px';
    move(here());
  } catch (error) {
    fail(error);
  }
}
$('#index').onclick = () => {
  cancel();
  indexDialog.showModal();
  indexDialog.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' });
};
$('#try').onclick = () => {
  cancel();
  play(chapters[current].id);
};
$('#more').onclick = () => {
  if (current === last) {
    $('#index').click();
    return;
  }
  cancel();
  const c = chapters[current];
  $('#notes-title').textContent = c.label;
  const source = document.getElementById(c.id).querySelector('.records');
  $('#notes .records').replaceChildren(
    ...Array.from(source.children, (node) => node.cloneNode(true)),
  );
  notes.showModal();
};
$('#action').onclick = () => {
  if (current === last) jump(0);
  else if (completed) move(current + 1, 1250);
  else move(current + 0.635, 2050);
};
$('#rewind').onclick = () => move(current, 1250);
$('#next').onclick = () => jump(current + 1);
$('#prev').onclick = () => jump(current - 1);

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  const i = chapters.findIndex((c) => '#' + c.id === a.hash);
  if (i < 0) return;
  e.preventDefault();
  indexDialog.close();
  jump(i);
});
window.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.altKey || e.metaKey || $('dialog[open]') || player.hidden || player.inert)
    return;
  if ([' ', 'Home', 'End', 'PageUp', 'PageDown', 'ArrowUp', 'ArrowDown'].includes(e.key)) cancel();
  if (e.key === 'ArrowRight') jump(current + 1);
  if (e.key === 'ArrowLeft') jump(current - 1);
});
for (const event of ['pointerdown', 'touchstart', 'wheel'])
  window.addEventListener(event, cancel, { passive: true });
window.addEventListener('scroll', request, { passive: true });
window.addEventListener('resize', resize);
window.addEventListener('hashchange', () => jump(here(), false));
reduced.addEventListener('change', mode);
canvas.addEventListener('webglcontextlost', () => fail('Graphics context lost'));
mode();
