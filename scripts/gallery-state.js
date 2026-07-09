export function getGalleryControls(
  { scrollLeft = 0, scrollWidth = 0, clientWidth = 0 },
  tolerance = 2,
) {
  const maximumScroll = Math.max(0, scrollWidth - clientWidth);

  return {
    canPrevious: scrollLeft > tolerance,
    canNext: maximumScroll > tolerance && scrollLeft < maximumScroll - tolerance,
  };
}

export function getShiftWheelDelta({
  deltaX = 0,
  deltaY = 0,
  shiftKey = false,
}) {
  if (!shiftKey || Math.abs(deltaY) <= Math.abs(deltaX)) {
    return 0;
  }

  return deltaY;
}

export function hasDragStarted(
  { startX = 0, currentX = 0 },
  threshold = 6,
) {
  return Math.abs(currentX - startX) > threshold;
}

export function getDragScrollLeft({
  startScrollLeft = 0,
  startX = 0,
  currentX = 0,
}) {
  return startScrollLeft - (currentX - startX);
}
