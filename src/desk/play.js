// Short, optional interactions off the scroll track. No real requests or records.
export const extras = {
  airport: 'Find the gate',
  vigo: 'Match an order',
  puzzible: 'Play Puzzible',
  cases: 'Make the call',
  tests: 'Inspect coverage',
  lab: 'Inspect the record',
};
const $ = (s) => document.querySelector(s);
const create = (tag, copy) => {
  const el = document.createElement(tag);
  el.textContent = copy;
  return el;
};
const board = $('#game-board');
const status = $('#feedback');

function puzzle() {
  $('#task').textContent = 'Turn each piece a quarter turn until the harbor is upright.';
  const tiles = create('div', '');
  tiles.className = 'tiles';
  const angles = [1, 0, 2, 0, 3, 0, 1, 0, 3];
  const update = () => {
    const remaining = angles.filter(Boolean).length;
    status.textContent = remaining
      ? remaining + ' of 9 pieces still turned.'
      : 'Nyhavn, Copenhagen. Your friend’s photograph is complete.';
  };
  angles.forEach((angle, i) => {
    const tile = create('button', '');
    const photo = create('span', '');
    photo.style.backgroundPosition = (i % 3) * 50 + '% ' + Math.floor(i / 3) * 50 + '%';
    tile.append(photo);
    function turn() {
      photo.style.transform = 'rotate(' + angles[i] * 90 + 'deg)';
      tile.setAttribute(
        'aria-label',
        'Piece ' +
          (i + 1) +
          ', ' +
          (angles[i] % 4 ? (angles[i] % 4) * 90 + '° clockwise' : 'upright'),
      );
    }
    turn();
    tile.onclick = () => {
      angles[i] = (angles[i] + 1) % 4;
      turn();
      update();
    };
    tiles.append(tile);
  });
  board.append(tiles);
  update();
}

function coverage() {
  $('#task').textContent =
    'Count the lines reached by the test for this file. Then add the rest of the suite.';
  const row = create('div', '');
  row.className = 'coverage';
  const control = create('button', 'Show whole suite');
  let entire = false;
  const update = () => {
    row.replaceChildren();
    for (let i = 1; i <= 10; i++) {
      const line = create('span', String(i));
      if ([1, 4, 7].includes(i)) line.className = 'own';
      else if (entire && i <= 8) line.className = 'other';
      row.append(line);
    }
    status.textContent = entire
      ? '8 of 10. Five additional lines come from other tests.'
      : '3 of 10. This test reaches lines 1, 4 and 7.';
    control.textContent = entire ? 'Isolate one test' : 'Show whole suite';
  };
  control.onclick = () => {
    entire = !entire;
    update();
  };
  board.append(row, control);
  update();
}

const challenges = {
  airport: {
    task: 'Your boarding pass says A4. Find the flight on the updated board and choose a gate.',
    record: ['14:05   Bergen     A4', '14:25   Oslo       B8', '14:25   Stockholm  C2'],
    question: 'Where would you go for the 14:25 to Oslo?',
    choices: [
      ['A4', 'That’s the old gate. The Bergen flight is there now.'],
      ['B8', 'That’s it. The flight is the same, but the gate changed.'],
      ['C2', 'Right time, different city. Look for Oslo.'],
    ],
  },
  vigo: {
    task: 'Two customers have the same shopping list. The shopper shows pickup number 42.',
    record: ['Bag 24     Apples · bread', 'Bag 42     Apples · bread', 'Bag 48     Coffee · milk'],
    question: 'Which bag changes hands?',
    choices: [
      ['Bag 24', 'The groceries match. The order number doesn’t.'],
      ['Bag 42', 'Matched. The order number links the shopper and the checkout.'],
      ['Bag 48', 'That’s a different order. Check the pickup number.'],
    ],
  },
  cases: {
    task: 'A fictional transfer has been approved. The log names your account, but you don’t recognize the payment.',
    record: ['09:10   Transfer created', '09:12   Account approved', '09:13   €1,000,000 sent'],
    question: 'What does the log establish?',
    choices: [
      [
        'I approved it',
        'The record identifies an account. It doesn’t tell us who was at the keyboard.',
      ],
      [
        'My account was used',
        'Exactly. The account is recorded. The operator’s identity is still an open question.',
      ],
    ],
  },
  lab: {
    task: 'A sensor recorded 4.2 °C. Pick the record that gives you both the location and the instrument’s calibration context.',
    record: ['A   Lab 04   —', 'B   Lab 04   Calibrated', 'C   —        Calibrated'],
    question: 'Which record answers both questions?',
    choices: [
      ['A', 'You know where it was measured. Calibration is still unknown.'],
      ['B', 'Both details are present. This is a fictional example record.'],
      ['C', 'The location is missing.'],
    ],
  },
};
export function play(id) {
  const dialog = $('#game');
  board.replaceChildren();
  status.textContent = '';
  $('#game-title').textContent = extras[id];
  if (id === 'puzzible') puzzle();
  else if (id === 'tests') coverage();
  else {
    const { task, record, question, choices } = challenges[id];
    $('#task').textContent = task;
    board.append(create('pre', record.join('\n')), create('p', question));
    for (const [label, result] of choices) {
      const button = create('button', label);
      button.onclick = () => {
        for (const option of board.querySelectorAll('button'))
          option.setAttribute('aria-pressed', String(option === button));
        status.textContent = result;
      };
      board.append(button);
    }
  }
  dialog.showModal();
}
