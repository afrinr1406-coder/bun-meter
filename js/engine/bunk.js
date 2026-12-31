
export function calc(attended, total, target) {
  const surplus = 100 * attended - target * total;
  const skips = surplus > 0 ? Math.floor(surplus / target) : 0;
  const needed = surplus < 0 ? Math.ceil(-surplus / (100 - target)) : 0;
  const status = surplus > 0 && skips > 0 ? "safe" : surplus >= 0 ? "edge" : "below";
  const tenths = Math.floor(1000 * attended / total);

  return { surplus, skips, needed, status, tenths, percent: tenths / 10 };
}
