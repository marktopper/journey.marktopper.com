const inverted = (state, j) => Boolean(state.bits & (1 << j)) !== (j !== 1);
import { missions, newRound, press, sample } from './missions.js';
import { number } from './story.js';
const $ = (s) => document.querySelector(s);
const ink = '#141534',
  berry = '#c75b7c',
  purple = '#54498a',
  plum = '#372e64',
  gold = '#ffb759',
  yellow = '#ffe7a0',
  foam = '#71f4c9',
  white = '#ffefd6';
function screen(canvas) {
  const g = canvas.getContext('2d');
  g.imageSmoothingEnabled = false;
  const r = (x, y, w, h, c) => {
    g.fillStyle = c;
    g.fillRect(Math.round(x), Math.round(y), w, h);
  };
  function type(s, x, y, size, c = white) {
    g.fillStyle = c;
    g.font = 'bold ' + size + 'px monospace';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(s, x, y);
  }
  function disc(x, y, size, c) {
    for (let k = -size; k <= size; k += 3) {
      const dx = Math.round(Math.sqrt(size * size - k * k));
      r(x - dx, y + k, dx * 2, 3, c);
    }
  }
  function skyline(t) {
    for (let k = 0; k < 8; k++)
      r(
        0,
        k * 23,
        480,
        24,
        ['#242150', '#30316a', '#413875', '#734477', '#a84f75', '#cb6572', '#ee8068', '#ffac62'][k],
      );
    disc(375, 89, 38, yellow);
    for (let j = 0; j < 52; j++) r((j * 79) % 480, (j * j * 9) % 98, 2, 2, j % 2 ? white : purple);
    for (let j = 0; j < 16; j++) {
      const y = 95 + ((j * 71) % 63);
      r(j * 32, y, 31, 190 - y, plum);
      r(j * 32 + 4, y - 8, 20, 8, plum);
      for (let k = 0; k < 7; k++)
        r(
          j * 32 + 5 + (k % 3) * 8,
          y + 7 + Math.floor(k / 3) * 11,
          4,
          5,
          (k + j) % 4 ? purple : gold,
        );
    }
    r(0, 184, 480, 58, ink);
    for (let j = 0; j < 51; j++)
      r((j * 139 + t * 29) % 480, 186 + ((j * 17) % 55), 6 + (j % 15), 3, j % 3 ? purple : berry);
  }
  function window(x, y, on) {
    r(x, y, 49, 60, ink);
    r(x + 5, y + 5, 39, 50, on ? yellow : purple);
    r(x + 23, y, 4, 60, ink);
    r(x, y + 24, 49, 5, ink);
  }
  function houses() {
    for (let j = 0; j < 6; j++) {
      const x = 42 + j * 66,
        y = 86 + (j % 3) * 14;
      r(x, y, 64, 100, [berry, foam, gold][j % 3]);
      for (let k = 0; k < 7; k++) r(x + 5 * k, y - 5 * k, 64 - 10 * k, 5, ink);
      for (let a = 0; a < 6; a++)
        r(x + 9 + (a % 3) * 17, y + 14 + Math.floor(a / 3) * 27, 10, 19, ink);
    }
  }
  return (i, s, t, demo) => {
    skyline(t);
    const on = (k) => !!(s.bits & (1 << k));
    if (i === 0) {
      r(97, 82, 288, 112, berry);
      r(86, 72, 310, 17, ink);
      r(102, 61, 267, 13, plum);
      r(132, 22, 17, 42, ink);
      r(119, 28, 44, 6, foam);
      r(129, 16, 24, 5, foam);
      for (let j = 0; j < 3; j++) {
        window(133 + 83 * j, 99, on(j));
        type(j + 1, 158 + 83 * j, 177, 17);
      }
    } else if (i === 1) {
      r(102, 39, 276, 150, white);
      r(116, 51, 248, 110, ink);
      type('dd( ' + s.value + ' )', 240, 105, 38, s.done ? foam : gold);
      r(321, 172, 26, 6, s.done ? foam : berry);
      r(158, 188, 160, 14, purple);
    } else if (i === 2) {
      const x = 15 + t * 274;
      r(x, 47, 83, 10, white);
      r(x + 7, 34, 11, 17, white);
      r(x + 33, 55, 18, 11, white);
      for (const [j, l] of ['A4', 'B8', 'C2'].entries()) {
        const X = 53 + j * 133;
        r(X, 97, 111, 85, ink);
        r(X + 4, 101, 103, 7, j === 1 ? foam : berry);
        type(l, X + 56, 142, 36, j === 1 ? foam : white);
      }
      const bx = s.done ? 229 : 94;
      r(bx, 165, 25, 26, gold);
      r(bx + 4, 159, 15, 7, gold);
      r(bx - 18, 187, 64, 5, foam);
    } else if (i === 3) {
      r(70, 98, 340, 86, ink);
      r(54, 79, 372, 26, white);
      for (let j = 0; j < 8; j++) r(56 + j * 46, 79, 22, 33, berry);
      type('ORDER #42', 240, 55, 26);
      for (let j = 0; j < 2; j++) {
        const x = 116 + j * 129;
        r(x, 124, 112, 47, s.sequence.length > j ? foam : purple);
        type(j ? 'MILK' : 'BREAD', x + 56, 148, 21, ink);
      }
    } else if (i === 4) {
      r(47, 113, 375, 10, ink);
      for (const [j, k] of ['CORE', 'HOOK', 'ADD'].entries()) {
        const x = 56 + j * 131;
        r(x, 78, 100, 83, ink);
        r(x + 6, 84, 88, 71, j <= s.sequence.length ? foam : purple);
        type(k, x + 50, 117, 25, ink);
      }
      if (s.done) r(77, 169, 322, 6, foam);
    } else if (i === 5) {
      for (let j = 0; j < 3; j++) {
        g.save();
        g.beginPath();
        g.rect(j * 160 + 2, 37, 156, 169);
        g.clip();
        if (inverted(s, j)) {
          g.translate(0, 242);
          g.scale(1, -1);
        }
        skyline(t);
        houses();
        g.restore();
      }
    } else if (i === 6) {
      r(31, 153, 418, 30, plum);
      for (let j = 0; j < 3; j++) type('0' + (j + 1), 103 + 136 * j, 172, 21);
      const x = 69 + 136 * (s.pier - 1);
      r(x, 84, 68, 67, gold);
      r(x + 26, 84, 13, 68, berry);
      r(x + 18, 108, 32, 28, white);
      type('7', x + 34, 122, 21, ink);
    } else if (i === 7) {
      const a = s.done ? t * 2 : 0;
      for (let j = 0; j < 8; j++) {
        const angle = (j * Math.PI) / 4 + a;
        r(230 + Math.cos(angle) * 73, 110 + Math.sin(angle) * 73, 21, 21, s.done ? foam : gold);
      }
      disc(240, 120, 67, s.done ? foam : gold);
      disc(240, 120, 51, ink);
      type(s.done ? 'OK' : '?', 240, 119, 41);
    } else if (i === 8) {
      r(32, 75, 416, 107, ink);
      for (let j = 0; j < 10; j++) {
        r(44 + j * 40, 94, 31, 44, [0, 3, 6].includes(j) ? foam : j > 7 ? plum : berry);
        type(j + 1, 60 + j * 40, 160, 17);
      }
      type('MINT = THIS TEST', 240, 47, 20, foam);
    } else {
      r(68, 46, 344, 142, ink);
      type('4.2 °C', 240, 95, 52, foam);
      for (let j = 0; j < 2; j++) {
        r(83 + 163 * j, 136, 149, 35, on(j) ? foam : purple);
        type(j ? 'CALIBRATED' : 'LAB 04', 157 + 163 * j, 154, 19, ink);
      }
    }
    r(0, 211, 480, 31, ink);
    type(
      s.done ? (demo ? 'DEMO COMPLETE' : 'SIGNAL SENT') : demo ? 'DEMONSTRATION' : 'AWAITING INPUT',
      240,
      227,
      16,
      s.done ? foam : yellow,
    );
  };
}
export function create(canvas, request, stop, rounds) {
  const draw = screen(canvas),
    keys = $('#keys'),
    buttons = [];
  let current = -1,
    demonstrating = false;
  function hit(key) {
    if (current < 0) return;
    stop();
    demonstrating = false;
    press(current, rounds[current], key);
    request();
  }
  keys.replaceChildren();
  for (let j = 0; j < 3; j++) {
    const el = document.createElement('button');
    keys.append(el);
    buttons.push(el);
    el.onclick = () => hit(j);
  }
  $('#reset').onclick = () => {
    stop();
    rounds[current] = newRound();
    request();
  };
  const keydown = (e) => {
    if (e.ctrlKey || e.altKey || e.metaKey || e.repeat || $('dialog[open]')) return;
    if (['1', '2', '3'].includes(e.key)) hit(Number(e.key) - 1);
  };
  window.addEventListener('keydown', keydown);
  return {
    draw({ i, action }, playing) {
      const [task, labels] = missions[i];
      if (i !== current) {
        current = i;
        $('#task').textContent = task;
        buttons.forEach((b, j) => {
          b.textContent = labels[j];
          b.removeAttribute('aria-label');
        });
      }
      demonstrating = playing;
      const state = demonstrating ? sample(i, action) : rounds[i];
      draw(i, state, action, demonstrating);
      $('#points').textContent =
        number(i) + ' / 10   ·   ' + rounds.filter((r) => r.done).length + ' solved';
      const message = demonstrating
        ? 'Demo · Take over with Reset'
        : state.message || 'Choose a key · 1 / 2 / 3';
      if ($('#answer').textContent !== message) $('#answer').textContent = message;
      if (i === 5)
        buttons.forEach((b, j) => {
          const name =
            labels[j] + ' strip, ' + (inverted(state, j) ? 'upside down' : 'upright') + '. Flip';
          if (b.getAttribute('aria-label') !== name) b.setAttribute('aria-label', name);
        });
      buttons.forEach((b, j) =>
        b.classList.toggle('on', !!(state.bits & (1 << j)) || state.sequence.includes(j)),
      );
    },
    dispose() {
      window.removeEventListener('keydown', keydown);
      keys.replaceChildren();
      $('#reset').onclick = null;
    },
  };
}
