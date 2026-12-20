import { rideView } from './view.js';
import { streets } from '../streets.js';
import { createPainter } from './draw.js';
import { position, start, finish, directionAt, rideDistance, rideFrame } from './route.js';
import { top, lane, northHeight } from './north.js';
import { tilt } from './motion.js';
import { stops } from '../story.js';

export function followCity() {
  const $ = (s) => document.querySelector(s);
  const city = $('#city'),
    stage = $('.city-window'),
    world = $('.world'),
    canvas = $('canvas');
  const paint = createPainter(canvas, { head: $('.helmet'), jacket: $('.jacket') });
  const viewMode = rideView(stage, request);
  const chapters = [...document.querySelectorAll('.stop')];
  const lights = [...document.querySelectorAll('#skyline i')];
  const resume = $('#resume');
  function remember(i) {
    const stop = stops[i];
    resume.hidden = !stop || !i;
    if (!resume.hidden) {
      resume.href = '#' + stop.slug;
      resume.textContent = 'Resume at ' + stop.title + ' →';
    }
    try {
      sessionStorage.setItem('journey-stop', stop?.slug || '');
    } catch {}
  }
  try {
    remember(stops.findIndex((s) => s.slug === sessionStorage.getItem('journey-stop')));
  } catch {}
  const header = () => $('.mast').offsetHeight;
  const clamp = (n, max = 1) => Math.min(max, Math.max(0, n));
  const point = (s) => (s < start ? lane(s) : [position(s)[0], position(s)[1] + northHeight]);
  const distance = (s) => (s < start ? (s - top) * 4 : (start - top) * 4 + rideDistance(1, s));
  let paced = false,
    pixel,
    scale,
    travel,
    frame,
    at,
    dir,
    angle,
    last,
    turns = 0,
    index = -1;
  let marked, pendingCue;
  function markChapter(i) {
    if (i === marked) return;
    marked = i;
    const label =
      i < 0
        ? 'Studio'
        : i === stops.length
          ? 'End of the ride'
          : 'stop ' + (i + 1) + ' of ' + stops.length;
    $('#map').setAttribute('aria-label', 'Route, ' + label);
    $('#desktop').querySelector('[aria-current]')?.removeAttribute('aria-current');
    $('#desktop').querySelectorAll('a')[i + 1].setAttribute('aria-current', 'step');
    if (stops[i]) {
      lights[i].classList.add('lit');
      remember(i);
    }
  }
  // The desk can already be visible when a resize moves the sticky boundary.
  let deskOffset,
    readingOffset = 0,
    layoutWidth;
  function render(now) {
    frame = 0;
    if (layoutWidth !== innerWidth) return; // Wait for layout to restore the previous chapter.
    const rect = city.getBoundingClientRect();
    const remaining = $('#arrival').getBoundingClientRect().top - header();
    const available = Math.max(1, innerHeight - header());
    // During the handoff preserve the fraction of the window still on the road.
    // Once reading the ending preserve the pixel offset into its text.
    deskOffset =
      remaining <= 2
        ? Math.min(0, remaining)
        : remaining <= available
          ? remaining / available
          : undefined;
    const before = rect.top > header() + 1;
    const after = rect.bottom <= header() + 2;
    document.body.classList.toggle('on-road', paced && !before && !after);
    if (!paced) {
      const current = chapters.findIndex((c) => c.getBoundingClientRect().bottom > header());
      if (current >= 0) {
        const article = chapters[current].getBoundingClientRect();
        readingOffset = clamp((header() - article.top) / article.height);
      }
      markChapter(before ? -1 : after || current < 0 ? stops.length : current);
      return;
    }
    const y = clamp(header() - rect.top, travel);
    const z = y / scale - (start - top) * 4;
    const target = z < 0 ? start + z / 4 : rideFrame(rideDistance(1), z, 2662, 640).target;
    const dt = Math.min(50, now - last || 16);
    last = now;
    if (at == null || Math.abs(target - at) > 100) {
      // A fast flick snaps position but retains its direction of travel.
      if (at == null) dir = undefined;
      at = target;
      angle = undefined;
    }
    const [px, py] = point(at);
    at = Math.abs(at - target) < 0.08 ? target : target + (at - target) * Math.exp(-dt / 48);
    dir = directionAt(dir, at);
    const [x, h] = point(at),
      a = point(at - 6),
      b = point(at + 6);
    const heading = Math.atan2((b[1] - a[1]) / tilt, b[0] - a[0]) + (dir.reverse ? Math.PI : 0);
    const gap = heading - (angle ?? heading),
      turn = Math.atan2(Math.sin(gap), Math.cos(gap));
    angle = (angle ?? heading) + turn * (1 - Math.exp(-dt / 36));
    const size = Math.max(0.78, Math.min(1.38, 0.83 / pixel));
    turns += Math.hypot(x - px, (h - py) / tilt) / size;
    const view = stage.clientHeight;
    const offset = clamp(h * pixel - view * 0.53, Math.max(0, world.offsetHeight - view));
    world.style.transform = 'translate3d(0,' + -offset + 'px,0)';
    canvas.style.transform =
      'translate3d(' +
      x * pixel +
      'px,' +
      (h - northHeight) * pixel +
      'px,0) scale(' +
      pixel * size +
      ')';
    const night = $('.room').classList.contains('night');
    const riding = rect.top < innerHeight && rect.bottom > header() && viewMode.draw(at, night);
    if (!riding) paint({ angle, travel: turns, night });
    $('#progress').style.width = (100 * y) / travel + '%';
    const parcel = $('.parcel');
    const sent = clamp((at - 565) / 138);
    const received = clamp((at - 2430) / 95);
    parcel.style.opacity = at < 550 ? 0 : at < 740 ? Math.min(1, (740 - at) / 40) : received;
    parcel.style.left = (at < 740 ? 54 + sent * 32 : 56 + received * 14) + '%';
    parcel.style.top = (at < 740 ? 22 + sent * 5 : 94) + '%';
    document.body.classList.toggle('tablet', at >= -556 && at < -279);
    document.body.classList.toggle('departed', scrollY > 40);
    if (document.body.dataset.season === 'easter')
      for (const egg of city.querySelectorAll('.egg')) {
        const bottom = egg.offsetTop + northHeight * pixel - offset;
        egg.tabIndex = bottom > 12 && bottom < view - 12 ? 0 : -1;
      }
    const next = stops.findLastIndex((s) => at >= s.at - 0.01);
    if (next !== index) {
      pendingCue = undefined;
      city.querySelector('.active')?.classList.remove('active');
      index = Math.max(0, next);
      chapters[index].classList.add('active');
      chapters[index].scrollTop = 0;
    }
    const cue = chapters[index].querySelector('.see-work');
    if (cue && stage.classList.contains('first-person')) {
      const end = stops[index].at + 5 * Number(cue.dataset.metres);
      const rewind = at >= end - 0.25;
      cue.toggleAttribute('data-rewind', rewind);
      const label = rewind ? 'Rewind' : cue.dataset.label;
      if (cue.textContent !== label) {
        cue.textContent = label;
        chapters[index].querySelector('.cue-result').textContent = '';
      }
      // Wait for both the scroll and camera to settle before reporting an outcome.
      if (pendingCue && Math.abs(scrollY - pendingCue.y) < 1 && at === target) {
        chapters[index].querySelector('.cue-result').textContent = pendingCue.message;
        pendingCue = undefined;
      }
    }
    markChapter(before ? -1 : after ? stops.length : index);
    if (at !== target || Math.abs(turn) > 0.01) request();
  }
  function request() {
    if (!frame) frame = requestAnimationFrame(render);
  }
  function jump(id, focus = true) {
    pendingCue = undefined;
    viewMode.restore();
    const el = document.getElementById(id);
    if (!el) return;
    if (el.id === 'home') {
      marked = undefined;
      lights.forEach((light) => light.classList.remove('lit'));
      remember(0);
    }
    if (paced && el.matches('.stop')) {
      at = undefined;
      scrollBy(
        0,
        city.getBoundingClientRect().top - header() + distance(+el.dataset.at) * scale + 2,
      );
      cancelAnimationFrame(frame);
      render(performance.now());
    } else if (el.id === 'home') {
      window.scrollTo(0, 0);
      cancelAnimationFrame(frame);
      render(performance.now());
    } else el.scrollIntoView();
    if (focus) (el.id === 'home' ? $('.brand') : el).focus({ preventScroll: true });
  }
  function layout() {
    pendingCue = undefined;
    const old = paced;
    const changedWidth = layoutWidth !== innerWidth;
    layoutWidth = innerWidth;
    const prev = marked;
    paced =
      !!paint &&
      !document.body.classList.contains('paused') &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!old && paced) index = -1;
    $('#progress').hidden = !paced;
    city.toggleAttribute('data-paced', paced);
    viewMode.layout(paced);
    pixel = world.clientWidth / 724;
    scale = Math.max(0.72, pixel);
    travel = distance(finish) * scale;
    city.style.setProperty('--trip', travel + 'px');
    if (!paced) for (const egg of city.querySelectorAll('.egg')) egg.tabIndex = 0;
    // Use the last rendered location. Measurements taken after rotation
    // already reflect the new height of the studio and reading illustrations.
    if (deskOffset != null && (prev === stops.length || (old && paced))) {
      const offset = deskOffset > 0 ? deskOffset * (innerHeight - header()) : deskOffset;
      scrollBy(0, $('#arrival').getBoundingClientRect().top - header() - offset);
    } else if (stops[prev]) {
      if (old && paced) {
        const target = Math.max(distance(at), distance(stops[prev].at) + 1);
        scrollBy(0, city.getBoundingClientRect().top - header() + target * scale);
      } else if (old !== paced) {
        jump(stops[prev].slug, false);
      } else if (changedWidth) {
        const article = chapters[prev].getBoundingClientRect();
        scrollBy(0, article.top - header() + article.height * readingOffset);
      }
    }
    request();
  }
  // A direct chapter link may settle before the rider sprites arrive.
  for (const image of city.querySelectorAll('.helmet, .jacket'))
    image.addEventListener('load', request);
  // Non-scrolling input such as Shift or Tab must not silence an action.
  document.addEventListener('scrollend', () => {
    if (pendingCue && Math.abs(scrollY - pendingCue.y) >= 1) pendingCue = undefined;
  });
  document.addEventListener('motion-change', layout);
  window.addEventListener('resize', layout);
  window.addEventListener('scroll', request, { passive: true });
  $('#light').addEventListener('click', request);
  $('#review').onclick = $('#map').onclick = () => $('#desktop').showModal();
  document.addEventListener('click', (e) => {
    const cue = e.target.closest('.see-work');
    if (cue && paced) {
      const offset = cue.hasAttribute('data-rewind') ? 0 : 5 * Number(cue.dataset.metres);
      const target = stops[index].at + offset;
      const top = city.getBoundingClientRect().top - header() + distance(target) * scale + 2;
      chapters[index].querySelector('.cue-result').textContent = '';
      pendingCue = {
        y: scrollY + top,
        message: offset ? cue.dataset.result : 'Rewound to the start of this scene.',
      };
      scrollBy({ top, behavior: 'smooth' });
      request();
      return;
    }
    const link = e.target.closest('a[href^="#"]');
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    link.closest('dialog')?.close();
    history.pushState(null, '', link.hash);
    jump(link.hash.slice(1));
    if (link.closest('#souvenirs')) viewMode.revealSide();
  });
  window.addEventListener('hashchange', () => jump(location.hash.slice(1) || 'home'));
  streets();
  layout();
  // A browser can scroll a fragment into view again at load, after the
  // article has moved into the sticky frame. Correct that native movement
  // only during initial entry, never after the visitor has started riding.
  const entry = location.hash;
  if (entry) {
    const guard = new AbortController();
    const cancel = () => guard.abort();
    for (const event of ['pointerdown', 'touchstart', 'wheel', 'keydown', 'hashchange'])
      window.addEventListener(event, cancel, { signal: guard.signal, passive: true });
    const align = () => {
      if (!guard.signal.aborted && entry === location.hash) jump(entry.slice(1));
    };
    // Give native fragment placement its first layout pass before revealing
    // the target in the sticky stage. Images can still be in flight here.
    requestAnimationFrame(() => requestAnimationFrame(align));
    const settled = () =>
      requestAnimationFrame(() => {
        align();
        cancel();
      });
    if (document.readyState === 'complete') settled();
    else window.addEventListener('load', settled, { signal: guard.signal, once: true });
  }
}
