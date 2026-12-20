import { school, coding, office, game, commerce, lab } from './workshops.js';
import { puzzle, parity, call, deploy, release } from './crossings.js';
import { center, bearing } from './road.js';
import { set, at, progress } from './set.js';
import { groceries, cafe } from './shops.js';
import { terminal } from './airport.js';

export const storefronts = {
  school,
  teach: school,
  debug: coding,
  devices: coding,
  company: office,
  vigo: groceries,
  team: office,
  patches: cafe,
  cases: game,
  exchange: commerce,
  contest: game,
  credentials: school,
  eupry: lab,
};
export const crossings = {
  puzzible: puzzle,
  tests: parity,
  outcall: call,
  shipper: deploy,
  voyager: release,
  hooks: release,
};
const shops = Object.keys(storefronts);
export function shopPosition(slug) {
  const s = at[slug] + (slug === 'patches' ? 7.6 : 9);
  return { x: center(s) - 5.85, s, angle: 0.79 - bearing(s) };
}
export function storefrontZone(s) {
  return shops.some((slug) => Math.abs(s - shopPosition(slug).s) < 12);
}
export function insideAirport(s) {
  return s >= at.airport + 9 && s < at.airport + 27;
}
export function cameraTurn(s, aspect) {
  const narrow = progress(1.48 - aspect, 0, 1);
  let angle = 0;
  for (const slug of shops) {
    const d = s - at[slug];
    if (d < -9 || d > 13) continue;
    const turn = progress(d, -9, 0) * (1 - progress(d, 4, 13));
    angle += turn * (0.286 + narrow * 0.354 + progress(d, 0, 6) * (0.35 + narrow * 0.12));
  }
  return angle;
}

export function work(kit, scene) {
  const places = [];
  function add(slug, base, build) {
    const pose = build(base, slug);
    base.finish();
    places.push({ start: at[slug], node: base.node, pose });
  }
  const start = at.airport + 10;
  add('airport', set(kit, scene, center(start), 0, -start, -bearing(start + 5)), terminal);
  for (const [slug, build] of Object.entries(storefronts)) {
    const { x, s, angle } = shopPosition(slug);
    add(slug, set(kit, scene, x, 0, -s, angle), build);
  }
  for (const [slug, build] of Object.entries(crossings)) {
    const s = at[slug] + (slug === 'voyager' ? 15.5 : 11);
    add(slug, set(kit, scene, center(s), 0, -s, -bearing(s)), build);
  }
  return (s, aspect) => {
    for (const { start, node, pose } of places) {
      const d = s - start;
      node.visible = d >= -100 && d <= 33;
      if (node.visible) pose?.(d, aspect);
    }
  };
}
