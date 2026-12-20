// The map owns scrolling, focus and chapter changes in both perspectives.
export function rideView(stage, request) {
  const button = document.querySelector('#view');
  const start = document.querySelector('#ride3d');
  const close = document.querySelector('#close-story');
  const screen = document.querySelector('#screen');
  const notes = document.querySelector('.notes');
  const status = document.querySelector('#view-status');
  const fromUrl = () => new URL(location.href).searchParams.get('view') === '3d';
  let ride,
    enabled = false,
    loading = false,
    wanted = fromUrl();
  function story(open, focus = false) {
    stage.classList.toggle('story-open', open);
    close.hidden = !open;
    const active = notes.querySelector('.active');
    if (active) {
      active.scrollTop = 0;
      if (focus)
        (open ? active : active.querySelector('.open-story')).focus({ preventScroll: true });
    }
  }
  function show(active) {
    stage.classList.toggle('first-person', active);
    screen.hidden = !active || !document.fullscreenEnabled;
    if (!active) {
      story(false);
      if (document.fullscreenElement === document.documentElement)
        document.exitFullscreen().catch(() => {});
    }
    if (active) status.textContent = '';
    button.textContent = active ? 'Classic view' : 'Ride in 3D';
    request();
  }
  screen.onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      status.textContent = 'Browser fullscreen unavailable.';
    }
  };
  document.addEventListener('fullscreenchange', () => {
    const label = document.fullscreenElement ? 'Exit fullscreen' : 'Enter fullscreen';
    screen.title = label;
    screen.setAttribute('aria-label', label);
    request();
  });
  notes.addEventListener('click', (e) => {
    if (e.target.closest('.open-story')) story(true, true);
  });
  function save(on) {
    wanted = on;
    const url = new URL(location.href);
    if (wanted) url.searchParams.set('view', '3d');
    else url.searchParams.delete('view');
    history.replaceState(history.state, '', url);
  }
  function failed() {
    save(false);
    show(false);
    status.textContent = '3D unavailable. Continuing in classic view.';
    ride?.dispose();
    ride = null;
  }
  async function refresh() {
    start.hidden = button.hidden = status.hidden = !enabled;
    if (!enabled || !wanted) {
      show(false);
      return;
    }
    if (!ride && !loading) {
      loading = true;
      button.textContent = 'Loading 3D…';
      const canvas = document.createElement('canvas');
      canvas.className = 'pov';
      canvas.setAttribute('aria-hidden', 'true');
      try {
        const { createRide } = await import('./pov/ride.js');
        if (enabled && wanted) {
          ride = createRide(canvas);
          stage.append(canvas);
          canvas.addEventListener('webglcontextlost', failed, { once: true });
        }
      } catch {
        failed();
      } finally {
        loading = false;
      }
    }
    if (ride && wanted && enabled) show(true);
  }
  function choose(on) {
    status.textContent = '';
    save(on);
    refresh();
  }
  start.onclick = () => {
    choose(true);
    document.querySelector('.intro .cta').click();
  };
  button.onclick = () => choose(!wanted);
  close.onclick = () => story(false, true);
  window.addEventListener('keydown', (e) => {
    if (
      e.key === 'Escape' &&
      stage.classList.contains('story-open') &&
      !document.querySelector('dialog[open]')
    )
      story(false, true);
  });
  document.addEventListener('season-change', request);
  window.addEventListener('popstate', () => {
    wanted = fromUrl();
    refresh();
  });
  return {
    layout(paced) {
      if (enabled === paced) return;
      enabled = paced;
      refresh();
    },
    revealSide() {
      if (!stage.classList.contains('first-person')) return;
      const side = notes.querySelector('.active [data-side]');
      if (!side) return;
      story(true);
      side.focus({ preventScroll: true });
      // Expanded field notes can push the action below the scrollable panel.
      const panel = side.closest('.active');
      panel.scrollTop += Math.max(
        0,
        side.getBoundingClientRect().bottom - panel.getBoundingClientRect().bottom + 8,
      );
    },
    restore() {
      if (stage.classList.contains('story-open')) story(false);
    },
    draw(at, night) {
      if (!ride || !enabled || !wanted) return false;
      try {
        ride.draw(at, night);
        return true;
      } catch {
        failed();
        return false;
      }
    },
  };
}
