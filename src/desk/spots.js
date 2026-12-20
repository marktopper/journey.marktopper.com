const souvenirs = [
  ['desk', 493, 403, 'Computer'],
  ['airport', 1056, 543, 'Airport'],
  ['vigo', 1377, 488, 'Shop'],
  ['clock', 1492, 579, 'Clock'],
  ['outcall', 1307, 676, 'Phone'],
];
export function objects(area, activate, jump) {
  const hit = document.createElement('div');
  hit.className = 'object';
  hit.setAttribute('aria-hidden', 'true');
  hit.onclick = activate;
  area.append(hit);
  const objects = souvenirs.map(([id, x, y, label]) => {
    const button = document.createElement('button');
    button.setAttribute('aria-label', 'Revisit ' + label);
    button.className = 'souvenir';
    button.title = label;
    button.onclick = () => jump(id);
    area.append(button);
    return { x, y, button };
  });
  return ({ view, target }, returning) => {
    const { w, h, x, y } = view;
    hit.hidden = !target;
    if (target) {
      hit.style.left = target.x + 'px';
      hit.style.top = target.y + 'px';
      hit.style.width = Math.max(48, target.w + 12) + 'px';
      hit.style.height = Math.max(48, target.h + 12) + 'px';
    }
    for (const item of objects) {
      const left = (item.x - x) / w,
        top = (item.y - y) / h;
      item.button.hidden =
        !returning || left < 0.07 || left > 0.95 || top > 0.8 || (!view.stacked && left < 0.43);
      if (!item.button.hidden) {
        item.button.style.left = left * 100 + '%';
        item.button.style.top = top * 100 + '%';
      }
    }
  };
}
