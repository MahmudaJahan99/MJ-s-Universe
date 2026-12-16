import type { AstronomicalStar } from "../types/constellations.types";

export interface ProjectionFrame {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ProjectedStar {
  id: string;
  x: number;
  y: number;
}

interface ProjectionOptions {
  padding?: number;
}

/**
 * Converts astronomical RA/Dec coordinates into SVG positions.
 *
 * Each asterism is projected independently into its own frame.
 * Its internal geometry is preserved, while its overall size is adjusted to fit the available region.
 */
export const projectAsterism = (
  stars: AstronomicalStar[],
  frame: ProjectionFrame,
  options: ProjectionOptions = {},
): ProjectedStar[] => {
  if (stars.length === 0) return [];

  const padding = options.padding ?? 24;

  const innerWidth = frame.width - padding * 2;
  const innerHeight = frame.height - padding * 2;

  if (innerWidth <= 0 || innerHeight <= 0) {
    throw new Error("Projection frame is too small for the given padding.");
  }

  // 1. Sort RA values to find the largest gap around the 360° circle.
  const sortedRA = stars
    .map((star) => ((star.ra % 360) + 360) % 360)
    .sort((a, b) => a - b);

  let largestGap = -1;
  let startIndex = 0;

  for (let i = 0; i < sortedRA.length; i++) {
    const current = sortedRA[i];
    const next =
      i === sortedRA.length - 1 ? sortedRA[0] + 360 : sortedRA[i + 1];

    const gap = next - current;

    if (gap > largestGap) {
      largestGap = gap;
      startIndex = (i + 1) % sortedRA.length;
    }
  }

  // 2. Unwrap RA so stars near 0° and 360° remain close together.
  const startRA = sortedRA[startIndex];

  const unwrappedStars = stars.map((star) => {
    const normalizedRA = ((star.ra % 360) + 360) % 360;

    const unwrappedRA =
      normalizedRA < startRA ? normalizedRA + 360 : normalizedRA;

    return {
      id: star.id,
      ra: unwrappedRA,
      dec: star.dec,
    };
  });

  // 3. Apply a local RA correction for the average declination.
  const averageDec =
    unwrappedStars.reduce((sum, star) => sum + star.dec, 0) /
    unwrappedStars.length;

  const raCorrection = Math.cos((averageDec * Math.PI) / 180);

  const projected = unwrappedStars.map((star) => ({
    id: star.id,
    x: star.ra * raCorrection,
    y: star.dec,
  }));

  // 4. Find the projected coordinate boundaries.
  const minX = Math.min(...projected.map((star) => star.x));
  const maxX = Math.max(...projected.map((star) => star.x));

  const minY = Math.min(...projected.map((star) => star.y));
  const maxY = Math.max(...projected.map((star) => star.y));

  const spanX = maxX - minX;
  const spanY = maxY - minY;

  // 5. Calculate one scale factor to preserve the star pattern's shape.
  const scaleX = spanX === 0 ? Infinity : innerWidth / spanX;
  const scaleY = spanY === 0 ? Infinity : innerHeight / spanY;

  const scale = Math.min(scaleX, scaleY);

  // Handle an asterism containing only one star.
  const safeScale = Number.isFinite(scale) ? scale : 1;

  const contentWidth = spanX * safeScale;
  const contentHeight = spanY * safeScale;

  // 6. Center the projected pattern inside its assigned frame.
  const offsetX = frame.x + padding + (innerWidth - contentWidth) / 2;

  const offsetY = frame.y + padding + (innerHeight - contentHeight) / 2;

  return projected.map((star) => ({
    id: star.id,
    x: offsetX + (star.x - minX) * safeScale,
    y: offsetY + (maxY - star.y) * safeScale,
  }));
};
