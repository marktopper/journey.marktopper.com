// All tasks are local illustrations. Automatic playback never submits answers.
export const missions = [
  [
    'Light the classroom. Turn on windows 1 and 3.',
    ['1', '2', '3'],
    [0, 2],
    'Two lights on. Class is in session.',
  ],
  [
    'Freeze the variable at 42. It starts at 39.',
    ['+ 1', '+ 2', 'Freeze'],
    [1, 0, 2],
    'dd() stopped the program at 42.',
  ],
  [
    'Oslo moved from A4 to B8. Send the passenger to the new gate.',
    ['A4', 'B8', 'C2'],
    [1],
    'Flight found. The passenger has the updated gate.',
  ],
  [
    'Order #42 needs bread, then milk. Scan both in order.',
    ['Milk', 'Apple', 'Bread'],
    [2, 0],
    'Two items scanned. Order #42 matches.',
  ],
  [
    'Connect the extension to Voyager. Install the hook before adding the feature.',
    ['Feature', 'Hook', 'Connect'],
    [1, 0, 2],
    'The feature is connected. The core stays independent.',
  ],
  [
    'Turn the three photo strips upright. Each key flips one strip.',
    ['Left', 'Middle', 'Right'],
    [0, 2],
    'Nyhavn is upright. The photo is revealed.',
  ],
  [
    'Route box 7 to pier 3. Move from pier 1, then send.',
    ['← Left', 'Right →', 'Send'],
    [1, 1, 2],
    'Pier 3 received box 7.',
  ],
  [
    'Fit the missing gear. The empty slot needs eight teeth.',
    ['6 teeth', '8 teeth', '12 teeth'],
    [1],
    'The clock is moving again.',
  ],
  [
    'Only lights 1, 4 and 7 belong to this test. How many are its own?',
    ['3', '7', '8'],
    [0],
    'Three lines belong to this test. Five belong to other tests.',
  ],
  [
    'Complete the 4.2 °C record. Add the room and calibration, then file it.',
    ['Room', 'Calibrate', 'File'],
    [0, 1, 2],
    'Record complete. Lab 04, 4.2 °C, calibrated.',
  ],
];

export function newRound() {
  return { bits: 0, value: 39, pier: 1, sequence: [], done: false, message: '' };
}
export function press(i, state, key) {
  if (state.done) return;
  const m = missions[i];
  state.message = '';
  if (i === 0 || i === 5 || i === 9) {
    if (i === 9 && key === 2) {
      state.done = state.bits === 3;
      if (!state.done) state.message = 'Both fields are required.';
    } else {
      state.bits ^= 1 << key;
      state.done = i !== 9 && state.bits === 5;
      state.message = m[1].filter((_, j) => state.bits & (1 << j)).join(' + ') || 'None selected';
    }
  } else if (i === 1) {
    if (key < 2) state.value += key + 1;
    else if (state.value === 42) state.done = true;
    else state.message = 'Too soon. Keep counting.';
    if (state.value > 42) {
      state.value = 39;
      state.message = 'Past 42. Back to 39.';
    }
    if (!state.message) state.message = 'Value = ' + state.value;
  } else if (i === 6) {
    if (key === 2) {
      state.done = state.pier === 3;
      if (!state.done) state.message = 'Wrong pier. Move to 3.';
    } else {
      state.pier = Math.max(1, Math.min(3, state.pier + (key === 0 ? -1 : 1)));
      state.message = 'Pier ' + state.pier;
    }
  } else {
    if (key === m[2][state.sequence.length]) {
      state.sequence.push(key);
      state.done = state.sequence.length === m[2].length;
      state.message = m[1][key] + ' accepted. Continue.';
    } else state.message = 'Try a different key.';
  }
  if (state.done) state.message = m[3];
}
export function sample(i, t) {
  const s = newRound(),
    steps = missions[i][2];
  for (const key of steps.slice(0, Math.floor(t * steps.length + 0.0001))) press(i, s, key);
  return s;
}
