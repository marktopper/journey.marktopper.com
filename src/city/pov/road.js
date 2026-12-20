import { top } from '../north.js';
import { finish } from '../route.js';

// A rider-height interpretation of the map. A continuous forward axis keeps the
// tight, sometimes hidden switchbacks in the painting comfortable in perspective.
export const metres = (at) => (at - top) / 5;
export const end = metres(finish);
export const center = (s) => 4 * Math.sin(s / 21) - 2.2 * Math.sin(s / 12) + 7 * Math.sin(s / 53);
export const bearing = (s) => Math.atan((center(s + 3) - center(s - 3)) / 6);
export const bridge = (s) => (s >= 368 && s < 424) || (s >= 648 && s < 696);
