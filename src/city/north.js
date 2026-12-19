// The approach joins the original map at the grocer's bike stand.
export const top = -1150;
export const northHeight = 1260;
export function lane(s) {
  const u = (s - top) / (150 - top);
  if (u > 0.75) {
    // Ease onto the quay horizontally, clear of the market roof.
    const t = (u - 0.75) * 4;
    return [534 - 370 * t ** 2.6, 1530 - 337.5 * (1 - t) ** 2];
  }
  return [164 + 370 * Math.sin(Math.PI * u * 2) ** 2, 180 + 1350 * u];
}
