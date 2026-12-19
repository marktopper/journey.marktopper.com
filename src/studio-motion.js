const paused = () => document.body.classList.contains('paused');

export function depth(room) {
  const groups = [
    ['.sky', -12, 22],
    ['.quay', -5, 9],
    ['.workspace', 4, -7],
    ['.foreground', 11, -18],
  ].map(([selector, travel, rise]) => [
    room.querySelector(selector),
    travel,
    rise,
  ]);
  let x = 0,
    y = 0,
    visible = false,
    frame;
  function paint() {
    frame = undefined;
    const rect = room.getBoundingClientRect();
    const scroll = Math.max(0, -rect.top / rect.height);
    const unit = Math.min(1, rect.width / 1400);
    for (const [element, travel, rise] of groups) {
      element.style.setProperty('--dx', (x * travel * unit).toFixed(2) + 'px');
      element.style.setProperty(
        '--dy',
        ((y * travel * 0.55 + scroll * rise) * unit).toFixed(2) + 'px',
      );
    }
  }
  function schedule() {
    if (visible && !paused() && !frame) frame = requestAnimationFrame(paint);
  }
  document.addEventListener('motion-change', () => {
    cancelAnimationFrame(frame);
    frame = undefined;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches)
      for (const [layer] of groups) {
        layer.style.removeProperty('--dx');
        layer.style.removeProperty('--dy');
      }
    schedule();
  });
  const hero = room.closest('#hero');
  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch' || paused()) return;
    x = (e.clientX / innerWidth) * 2 - 1;
    y = (e.clientY / innerHeight) * 2 - 1;
    schedule();
  });
  hero.addEventListener('pointerleave', () => {
    x = y = 0;
    schedule();
  });
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    room.classList.toggle('offscreen', !visible);
    schedule();
  }).observe(room);
}

export function bobblehead(room) {
  const button = room.querySelector('.bobblehead');
  const toy = room.querySelector('.figurine');
  const head = toy.querySelector('.head');
  const spring = toy.querySelector('.spring');
  const panel = room.querySelector('#post-pick');
  const posts = JSON.parse(panel.dataset.posts);
  const link = panel.querySelector('a');
  const title = link.querySelector('span');
  const label = button.getAttribute('aria-label');
  function updateHint() {
    if (panel.hidden)
      button.setAttribute('aria-label', paused() ? 'Random stop' : label);
  }
  updateHint();
  document.addEventListener('motion-change', updateHint);
  let index = -1,
    drag,
    moved = false;

  // A positive lift extends the spring, keeping the head attached on a drag.
  const tilt = (angle, lift) => `translateY(${-lift}%) rotate(${angle}deg)`;
  const coil = (lift) => `scaleY(${1 + lift / 10})`;
  function reset() {
    for (const animation of toy.getAnimations({ subtree: true })) animation.cancel();
    head.style.removeProperty('transform');
    spring.style.removeProperty('transform');
  }
  function bounce(angle, flick = false) {
    reset();
    if (paused()) return;
    // The feet stay planted. The arms and props trail the recoil of the head.
    const beats = [
      ...(flick ? [[0, 0], [-0.2, -2]] : []),
      [1, 5], [-0.72, -2], [0.44, 1.5], [-0.24, -0.5], [0.1, 0.25], [0, 0],
    ];
    function move(part, pose, delay = 0) {
      toy.querySelector('.' + part).animate(
        beats.map(([lean, lift]) => ({
          transform: pose(angle * lean, lift),
          easing: 'ease-in-out',
        })),
        { duration: beats.length * 110, delay },
      );
    }
    move('head', tilt);
    move('spring', (_, lift) => coil(lift));
    move('arms', (a, lift) => tilt(-a * 0.25, lift * 0.32), 65);
    move('shirt', (a, lift) => tilt(a * 0.18, lift * 0.17), 30);
    move('legs', (_, lift) => `scaleY(${1 + lift * 0.008})`, 30);
    move('base', (_, lift) => `scaleY(${1 - lift * 0.018})`, 45);
  }
  function close() {
    if (panel.hidden) return;
    if (panel.contains(document.activeElement))
      button.focus({ preventScroll: true });
    panel.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    updateHint();
  }
  function visit(step) {
    if (drag || !posts.length) return;
    // A random step can reach any post except the one just shown.
    const choices = index < 0 ? posts.length : posts.length - 1;
    step ??= 1 + Math.floor(Math.random() * choices);
    if (index < 0 && step < 0) index = 0;
    index = (index + step + posts.length) % posts.length;
    const post = posts[index];
    link.href = `#${post.slug}`;
    panel.hidden = false;
    title.textContent = post.title;
    button.setAttribute('aria-expanded', 'true');
    button.setAttribute('aria-label', 'Show another random stop');
    bounce(index % 2 ? 11 : -14, true);
  }
  button.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0 || drag) return;
    moved = false;
    if (paused()) return;
    drag = { x: e.clientX, id: e.pointerId, angle: 0 };
    button.setPointerCapture(e.pointerId);
  });
  button.addEventListener('pointermove', (e) => {
    if (drag?.id !== e.pointerId) return;
    const delta = e.clientX - drag.x;
    if (!moved && Math.abs(delta) < 5) return;
    if (!moved) {
      moved = true;
      close();
      reset();
    }
    drag.angle = Math.max(-18, Math.min(13, (delta * 38) / button.offsetWidth));
    head.style.transform = tilt(drag.angle, 5);
    spring.style.transform = coil(5);
  });
  button.addEventListener('lostpointercapture', (e) => {
    if (drag?.id !== e.pointerId) return;
    if (moved) bounce(drag.angle);
    drag = undefined;
  });
  button.addEventListener('click', (e) => {
    if (!moved || e.detail === 0) visit();
    moved = false;
  });
  button.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      visit(e.key === 'ArrowRight' ? 1 : -1);
    }
  });
  panel.querySelector('button').onclick = close;
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
  document.addEventListener('focusin', (e) => {
    if (!panel.contains(e.target) && !button.contains(e.target)) close();
  });
  document.addEventListener('pointerdown', (e) => {
    if (!panel.contains(e.target) && !button.contains(e.target)) close();
  });
  document.addEventListener('pause-art', () => {
    reset();
    drag = undefined;
  });
}
