export const PIXEL_COLORS = [
  "#f26091",
  "#f78fb2",
  "#ffd7e4",
  "#ffffff",
  "#d8f7fb",
  "#84deea",
  "#29bed4",
];

export const PIXEL_GRID = { columns: 12, rows: 7 };
const TRANSITION_DURATION = 1380;
const TILE_DURATION = 920;

export function getTransitionDuration(reducedMotion = false) {
  return reducedMotion ? 0 : TRANSITION_DURATION;
}

export function getTileDelay({ x, y, originX, originY }) {
  const distance = Math.hypot(x - originX, y - originY);
  const shimmer = ((x * 17 + y * 29) % 7) * 5;
  return Math.round(distance * 30 + shimmer);
}

function createTiles(overlay) {
  if (overlay.childElementCount) {
    return [...overlay.children];
  }

  const fragment = document.createDocumentFragment();
  const tiles = [];

  for (let y = 0; y < PIXEL_GRID.rows; y += 1) {
    for (let x = 0; x < PIXEL_GRID.columns; x += 1) {
      const tile = document.createElement("span");
      tile.className = "pixel-transition__tile";
      tile.dataset.x = String(x);
      tile.dataset.y = String(y);
      fragment.append(tile);
      tiles.push(tile);
    }
  }

  overlay.append(fragment);
  return tiles;
}

export function createPixelTransition({
  root = globalThis.document,
  reducedMotion = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false,
} = {}) {
  const overlay = root?.querySelector?.("#pixel-transition");
  if (!overlay) {
    return {
      run: async () => {},
    };
  }

  const tiles = createTiles(overlay);
  let running = false;

  async function run({ x = globalThis.innerWidth / 2, y = globalThis.innerHeight / 2 } = {}) {
    if (running || reducedMotion) {
      return;
    }

    running = true;
    overlay.hidden = false;
    overlay.setAttribute("aria-hidden", "true");

    const originX = Math.max(
      0,
      Math.min(PIXEL_GRID.columns - 1, (x / globalThis.innerWidth) * PIXEL_GRID.columns),
    );
    const originY = Math.max(
      0,
      Math.min(PIXEL_GRID.rows - 1, (y / globalThis.innerHeight) * PIXEL_GRID.rows),
    );

    const animations = tiles.map((tile) => {
      const tileX = Number(tile.dataset.x);
      const tileY = Number(tile.dataset.y);
      const delay = getTileDelay({ x: tileX, y: tileY, originX, originY });

      return tile.animate(
        [
          { backgroundColor: PIXEL_COLORS[0], opacity: 0, transform: "scale(0.15)" },
          { backgroundColor: PIXEL_COLORS[1], opacity: 1, transform: "scale(1)", offset: 0.18 },
          { backgroundColor: PIXEL_COLORS[2], opacity: 1, offset: 0.34 },
          { backgroundColor: PIXEL_COLORS[3], opacity: 1, offset: 0.5 },
          { backgroundColor: PIXEL_COLORS[4], opacity: 1, offset: 0.66 },
          { backgroundColor: PIXEL_COLORS[5], opacity: 1, offset: 0.82 },
          { backgroundColor: PIXEL_COLORS[6], opacity: 0, transform: "scale(1)", offset: 1 },
        ],
        {
          duration: TILE_DURATION,
          delay,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "both",
        },
      );
    });

    try {
      await Promise.allSettled(animations.map((animation) => animation.finished));
    } finally {
      overlay.hidden = true;
      animations.forEach((animation) => animation.cancel());
      running = false;
    }
  }

  return { run };
}
