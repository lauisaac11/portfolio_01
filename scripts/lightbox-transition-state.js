const PHOTO_TRANSITION_DURATION = 360;
const REDUCED_MOTION_DURATION = 80;
const TRANSLATION_PERCENT = 7;

export function getLightboxPhotoTransition({
  direction = 1,
  reducedMotion = false,
} = {}) {
  if (reducedMotion) {
    return {
      duration: REDUCED_MOTION_DURATION,
      incoming: [{ opacity: 0 }, { opacity: 1 }],
      outgoing: [{ opacity: 1 }, { opacity: 0 }],
    };
  }

  const normalizedDirection = direction < 0 ? -1 : 1;
  const incomingOffset = TRANSLATION_PERCENT * normalizedDirection;
  const outgoingOffset = -TRANSLATION_PERCENT * normalizedDirection;

  return {
    duration: PHOTO_TRANSITION_DURATION,
    incoming: [
      { opacity: 0, transform: `translateX(${incomingOffset}%)` },
      { opacity: 1, transform: "translateX(0)" },
    ],
    outgoing: [
      { opacity: 1, transform: "translateX(0)" },
      { opacity: 0, transform: `translateX(${outgoingOffset}%)` },
    ],
  };
}
