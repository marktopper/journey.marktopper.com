import { player } from './music.js';

import { depth, bobblehead } from './studio-motion.js';
import { isFriday, preview, season } from './seasons.js';

const status = document.querySelector('#studio-status');
let statusTimer;
function announce(message) {
  clearTimeout(statusTimer);
  status.textContent = message;
  if (message)
    statusTimer = setTimeout(() => {
      status.textContent = '';
    }, 2500);
}

function eggHunt() {
  const eggs = document.querySelectorAll('.egg');
  let count = 0;
  for (const egg of eggs)
    egg.addEventListener('click', () => {
      if (egg.hasAttribute('aria-disabled')) return;
      egg.setAttribute('aria-disabled', 'true');
      egg.setAttribute('aria-label', 'Easter egg collected');
      count++;
      announce(
        count === eggs.length
          ? '✦ You found all ' + count + ' eggs!'
          : 'Easter eggs · ' + count + ' / ' + eggs.length,
      );
    });
}
const el = (s) => document.querySelector(s);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const room = el('.room');
const fridayDrink = el('.friday-drink');
function updateDrink() {
  fridayDrink.hidden = !(preview.friday ?? isFriday(new Date()));
}
document.addEventListener('desk-change', updateDrink);
updateDrink();

const pressed = (button, on) => button.setAttribute('aria-pressed', String(on));
for (const button of document.querySelectorAll('.panel,.hot')) button.hidden = false;
const light = el('#light'),
  night = el('#midnight');
light.onclick = () => {
  const on = room.classList.toggle('night');
  if (on && !night.src) night.src = night.dataset.src;
  pressed(light, on);
  light.setAttribute('aria-label', on ? 'Sunset mode' : 'Night mode');
  light.querySelector('span').textContent = on ? 'Sunset' : 'Night';
};
night.onerror = () => {
  room.classList.remove('night');
  pressed(light, false);
  light.disabled = true;
  light.setAttribute('aria-label', 'Offline');
  light.querySelector('span').textContent = 'Offline';
};
const radio = el('.radio'),
  sound = el('#sound');
player(
  sound,
  (on) => {
    room.classList.toggle('playing', on);
    pressed(radio, on);
  },
  () => {
    radio.disabled = true;
    radio.hidden = true;
    sound.removeAttribute('aria-label');
    sound.querySelector('span').textContent = 'No audio';
  },
);
radio.onclick = () => sound.click();
const weather = el('#rain');
let rain;
let themeVersion = 0;
function setTheme() {
  // A slow rain import must not affect the next preview, even on a round trip.
  themeVersion++;
  weather.disabled = false;
  const { dataset, style } = document.body;
  if (season) dataset.season = season;
  else delete dataset.season;
  style.setProperty('--motif', season ? 'url(/art/copenhagen/motif-' + season + '.svg)' : '');
  const hasScene = season && !['christmas', 'blossom', 'autumn'].includes(season);
  style.setProperty('--window-scene', hasScene ? 'url(/art/copenhagen/window-' + season + '.svg)' : '');
  announce('');
  rain?.(false);
  document.body.classList.remove('snow-off');
  weather.setAttribute('aria-label', season === 'christmas' ? 'Snow' : 'Rain');
  pressed(weather, season === 'christmas');
  setMotion();
}
function setMotion() {
  const paused = reduced.matches || document.body.classList.contains('reading');
  document.querySelector('#motion').setAttribute('aria-pressed', String(paused));
  document.querySelector('#motion').textContent = paused ? 'Read mode ✓' : 'Read mode';
  document.body.classList.toggle('paused', paused);
  weather.hidden = paused;
  weather.textContent = weather.getAttribute('aria-label');
  weather.title = weather.getAttribute('aria-label');
  document.dispatchEvent(new Event('motion-change'));
  if (paused) document.dispatchEvent(new Event('pause-art'));
}
reduced.addEventListener('change', setMotion);
document.addEventListener('season-change', setTheme);
el('#motion').onclick = () => {
  if (reduced.matches) {
    announce('Reduced motion is enabled on your device.');
    return;
  }
  document.body.classList.toggle('reading');
  setMotion();
};
eggHunt();
setTheme();
depth(room);
bobblehead(room);
el('.pc').onclick = () => el('#desktop').showModal();

weather.onclick = async () => {
  if (season === 'christmas') {
    pressed(weather, !document.body.classList.toggle('snow-off'));
    return;
  }
  const version = themeVersion;
  weather.disabled = true;
  try {
    if (!rain) {
      const { shower } = await import('./rain.js');
      if (version !== themeVersion) return;
      rain = shower(room);
    }
    const enabled = weather.getAttribute('aria-pressed') !== 'true';

    rain(enabled);
    pressed(weather, enabled);
    announce('');
  } catch {
    if (version === themeVersion) announce('Rain unavailable');
  } finally {
    if (version === themeVersion) weather.disabled = false;
  }
};
