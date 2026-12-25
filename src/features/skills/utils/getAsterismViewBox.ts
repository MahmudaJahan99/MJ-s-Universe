import type { PositionedAsterism } from "./buildSkyMapData";

// Narrow patterns still need room for their text labels.
const MIN_WIDTH = 200;

/** The SVG region that contains one asterism, including its labels. */
export const getAsterismViewBox = ({ stars }: PositionedAsterism) => {
  const xs = stars.map((star) => star.x);
  const ys = stars.map((star) => star.y);

  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);

  const width = Math.max(maxX - minX + 56, MIN_WIDTH);
  const height = maxY - minY + 90; // 60 above for labels, 30 below

  return {
    x: (minX + maxX) / 2 - width / 2,
    y: minY - 60,
    width,
    height,
  };
};
