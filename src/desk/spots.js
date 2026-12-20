const souvenirs = [
  ['desk', 'Computer'],
  ['airport', 'Airport'],
  ['vigo', 'Shop'],
  ['clock', 'Clock'],
  ['outcall', 'Phone'],
];
export function objects(area, activate, jump) {
  const hit = document.createElement('div');
  hit.className = 'object';
  hit.setAttribute('aria-hidden', 'true');
  hit.onclick = activate;
  area.append(hit);
  const objects = souvenirs.map(([id, label]) => {
    const button = document.createElement('button');
    button.setAttribute('aria-label', 'Revisit ' + label);
    button.className = 'souvenir';
    button.title = label;
    button.onclick = () => jump(id);
    area.append(button);
    return { id, button };
  });
  return ({ target, souvenirs }) => {
    hit.hidden = !target;
    if (target) {
      hit.style.left = target.x + 'px';
      hit.style.top = target.y + 'px';
      hit.style.width = Math.max(48, target.w + 12) + 'px';
      hit.style.height = Math.max(48, target.h + 12) + 'px';
    }
    for (const item of objects) {
      const [left, top] = souvenirs[item.id] || [-1, -1];
      item.button.hidden = left < 0.07 || left > 0.93 || top < 0.1 || top > 0.8;
      if (!item.button.hidden) {
        item.button.style.left = left * 100 + '%';
        item.button.style.top = top * 100 + '%';
      }
    }
  };
}
