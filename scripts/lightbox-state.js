export function getNextIndex(currentIndex, direction, totalItems) {
  if (!Number.isFinite(totalItems) || totalItems <= 0) {
    return -1;
  }

  const next = (currentIndex + direction) % totalItems;
  return next < 0 ? next + totalItems : next;
}
