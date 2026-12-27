import type { PositionedAsterism } from "./buildSkyMapData";

// Narrow patterns still need room for their text labels.
const MIN_WIDTH = 200;
const LABEL_SPACE = 60; // above the stars
const BOTTOM_SPACE = 30;
const SIDE_SPACE = 28;

const getBounds = ({ stars }: PositionedAsterism) => {
  const xs = stars.map((star) => star.x);
  const ys = stars.map((star) => star.y);

  return {
    minX: Math.min(...xs),
    maxX: Math.max(...xs),
    minY: Math.min(...ys),
    maxY: Math.max(...ys),
  };
};

/** One frame size that is big enough for every asterism. */
export const getFrameSize = (asterisms: PositionedAsterism[]) => {
  const bounds = asterisms.map(getBounds);

  return {
    width: Math.max(
      MIN_WIDTH,
      ...bounds.map((b) => b.maxX - b.minX + SIDE_SPACE * 2),
    ),
    height: Math.max(
      ...bounds.map((b) => b.maxY - b.minY + LABEL_SPACE + BOTTOM_SPACE),
    ),
  };
};

/** The SVG region that contains one asterism, including its labels. */
export const getAsterismViewBox = (
  asterism: PositionedAsterism,
  { width, height }: { width: number; height: number },
) => {
  const { minX, maxX, minY, maxY } = getBounds(asterism);
  const centerX = (minX + maxX) / 2;
  const centerY = (minY - LABEL_SPACE + maxY + BOTTOM_SPACE) / 2;

  return { x: centerX - width / 2, y: centerY - height / 2, width, height };
};
