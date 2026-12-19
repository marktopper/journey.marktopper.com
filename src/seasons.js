// The studio and streets share one Copenhagen calendar, regardless of
// the visitor's time zone or when the static pages were built.
const timeZone = 'Europe/Copenhagen';
const calendar = new Intl.DateTimeFormat('en-GB', { timeZone, year: 'numeric', month: 'numeric', day: 'numeric' });
const weekday = new Intl.DateTimeFormat('en-GB', { timeZone, weekday: 'long' });

export function isFriday(date) {
  return weekday.format(date) === 'Friday';
}

// Gregorian computus (Meeus/Jones/Butcher). Count April 1 as March 32 so
// the Thursday–Monday holiday can cross months and daylight saving time.
function easterInMarch(year) {
  const century = Math.floor(year / 100);
  const cycle = year % 19;
  const correction = Math.floor((century - Math.floor((century + 8) / 25) + 1) / 3);
  const moon = (19 * cycle + century - Math.floor(century / 4) - correction + 15) % 30;
  const weekday = (32 + 2 * (century % 4) + 2 * Math.floor((year % 100) / 4) - moon - year % 4) % 7;
  return 22 + moon + weekday - 7 * Math.floor((cycle + 11 * moon + 22 * weekday) / 451);
}

export const themes = ['new-year', 'easter', 'blossom', 'constitution', 'summer', 'autumn', 'halloween', 'christmas'];

export function seasonFor(date) {
  const [day, month, year] = calendar.format(date).split('/').map(Number);
  if ((month === 12 && day === 31) || (month === 1 && day === 1)) return 'new-year';
  if (month === 12) return 'christmas';
  if (month === 3 || month === 4) {
    const offset = day + (month === 4 ? 31 : 0) - easterInMarch(year);
    if (offset >= -3 && offset <= 1) return 'easter';
  }
  if (month === 4) return 'blossom';
  if (month === 6 && day === 5) return 'constitution';
  if (month >= 6 && month <= 8) return 'summer';
  if (month === 10 && day >= 24) return 'halloween';
  if (month >= 9 && month <= 11) return 'autumn';
  return null;
}

// Existing season links work everywhere. Only development hosts get the
// additional overrides.
export function readPreview(location) {
  const params = new URLSearchParams(location?.search);
  const dev = Boolean(location && !['marktopper.com','journey.marktopper.com'].includes(location.hostname));
  const theme = params.get('season');
  const friday = dev ? params.get('friday') : null;
  return {
    theme: themes.includes(theme) || (dev && theme === 'none') ? theme : '',
    friday: friday === '1' ? true : friday === '0' ? false : null,
  };
}

export let preview = readPreview(globalThis.location);
const currentSeason = () => preview.theme === 'none' ? null : preview.theme || seasonFor(new Date());
export let season = currentSeason();

export function refreshPreview() {
  const previous = season;
  preview = readPreview(location);
  season = currentSeason();
  if (season !== previous) document.dispatchEvent(new Event('season-change'));
  notifyDesk();
}

function notifyDesk() {
  document.dispatchEvent(new Event('desk-change'));
}

// Keep the desk and its preview switch on one clock, even across midnight.
// Copenhagen midnight falls on a UTC hour in both summer and winter.
if (typeof window !== 'undefined') {
  const hour = 60 * 60 * 1000;
  function tick() {
    refreshPreview();
    setTimeout(tick, hour - Date.now() % hour);
  }
  setTimeout(tick, hour - Date.now() % hour);
  window.addEventListener('pageshow', refreshPreview);
  document.addEventListener('visibilitychange', refreshPreview);
}
