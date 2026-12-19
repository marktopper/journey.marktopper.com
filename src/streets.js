import { stops } from './story.js';

export function streets() {
  const $ = (s) => document.querySelector(s);
  const visited = new Set();
  const streets = [...document.querySelectorAll('[data-side]')];
  function update() {
    const area = $('#souvenirs');
    area.replaceChildren();
    const label = document.createElement('span');
    label.textContent =
      visited.size === streets.length ? 'All four streets explored.' : 'Still to explore';
    area.append(label);
    for (const button of streets) {
      if (visited.has(button.dataset.side)) continue;
      const link = document.createElement('a');
      link.href = '#' + button.closest('article').id;
      link.textContent = button.textContent;
      area.append(link);
    }
  }
  for (const button of streets)
    button.onclick = () => {
      const id = button.dataset.side;
      const dialog = document.getElementById(id);
      // Some engines do not focus buttons activated by touch.
      dialog.addEventListener('close', () => button.focus({ preventScroll: true }), { once: true });
      dialog.showModal();
      visited.add(id);
      update();
    };
  update();
  $('#flip').onclick = () => {
    const wide = $('.device').classList.toggle('wide');
    $('#flip').textContent = wide ? 'Switch to phone' : 'Switch to tablet';
    document.body.classList.toggle('tablet', wide);
  };
  const tiles = [...document.querySelectorAll('.tiles button')];
  for (const tile of tiles)
    tile.onclick = () => {
      tile.dataset.turn = (Number(tile.dataset.turn) + 1) % 4;
      state();
    };
  function state() {
    for (const [i, tile] of tiles.entries())
      tile.setAttribute(
        'aria-label',
        'Rotate tile ' + (i + 1) + ', ' + tile.dataset.turn * 90 + ' degrees',
      );
    const n = tiles.filter((t) => t.dataset.turn === '0').length;
    $('#tiles output').textContent = n === 3 ? 'The skyline is whole again.' : n + ' of 3 upright';
  }
  state();
  $('#compare').onclick = () => {
    const all = $('meter').value === 8;
    $('meter').value = all ? 3 : 8;
    $('#count').textContent = all
      ? 'Own test · 3 of 10. Five lines were only reached by other tests.'
      : 'Whole suite · 8 of 10';
    $('#compare').textContent = all ? 'Show the whole suite' : 'Show only this file’s test';
  };
  let version = 0;
  $('#install').onclick = () => {
    version = (version + 1) % 3;
    $('#package').textContent = 'Extension　' + ['—', '1.0', '1.1'][version];
    $('#install').textContent = ['Install extension', 'Update extension', 'Remove extension'][version];
  };
  $('#surprise').onclick = () => {
    const pool = stops.filter((s) => s.url && s.slug !== 'lamps');
    location.hash = pool[Math.floor(Math.random() * pool.length)].slug;
  };
  document.body.classList.add('ready');
}
