// The map owns scrolling, focus and chapter changes in both perspectives.
export function rideView(stage, request) {
  const button = document.querySelector('#view');
  const start = document.querySelector('#ride3d');
  const wide = document.querySelector('#wide');
  const status = document.querySelector('#view-status');
  const fromUrl = () => new URL(location.href).searchParams.get('view') === '3d';
  let ride,
    enabled = false,
    loading = false,
    wanted = fromUrl();
  function expand(on) {
    stage.classList.toggle('wide', on);
    wide.textContent = on ? 'Show story' : 'Hide story';
    request();
  }
  function show(active) {
    stage.classList.toggle('first-person', active);
    wide.hidden = !active;
    if (!active) expand(false);
    if (active) status.textContent = '';
    button.textContent = active ? 'Classic view' : 'Ride in 3D';
    request();
  }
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
  wide.onclick = () => expand(!stage.classList.contains('wide'));
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !document.querySelector('dialog[open]')) expand(false);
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
    restore() {
      if (stage.classList.contains('wide')) expand(false);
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
