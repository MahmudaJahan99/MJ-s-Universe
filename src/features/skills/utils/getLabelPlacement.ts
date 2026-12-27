/** A rectangle in viewBox units. */
export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

export type LabelSide = "right" | "left" | "top" | "bottom";

export interface LabelPlacement {
  side: LabelSide;
  box: Box;
  connector: { x1: number; y1: number; x2: number; y2: number };
}

interface PlacementInput {
  star: { x: number; y: number };
  size: { width: number; height: number };
  bounds: Box;
  obstacles: Box[];
}

const STAR_EDGE = 17; // where the connector starts
const REACH = 34; // where the connector ends
const GAP = 4; // space between connector and text
const OUTSIDE_PENALTY = 10; // clipped text is worse than covered content

// In order of preference: ties go to the earlier side
const SIDES: LabelSide[] = ["right", "left", "top", "bottom"];

const DIRECTIONS: Record<LabelSide, { x: number; y: number }> = {
  right: { x: 1, y: 0 },
  left: { x: -1, y: 0 },
  top: { x: 0, y: -1 },
  bottom: { x: 0, y: 1 },
};

const overlapArea = (a: Box, b: Box) => {
  const width = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
  const height = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);

  return Math.max(0, width) * Math.max(0, height);
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const buildCandidate = (
  side: LabelSide,
  { star, size, bounds }: PlacementInput,
): LabelPlacement => {
  const direction = DIRECTIONS[side];
  const x2 = star.x + direction.x * REACH;
  const y2 = star.y + direction.y * REACH;

  // Centre the box on the connector's end, then push it outwards
  const box: Box = {
    ...size,
    x: x2 + direction.x * (GAP + size.width / 2) - size.width / 2,
    y: y2 + direction.y * (GAP + size.height / 2) - size.height / 2,
  };

  // The box may slide sideways to stay inside, never towards the star
  if (direction.x === 0) {
    box.x = clamp(box.x, bounds.x, bounds.x + bounds.width - size.width);
  } else {
    box.y = clamp(box.y, bounds.y, bounds.y + bounds.height - size.height);
  }

  return {
    side,
    box,
    connector: {
      x1: star.x + direction.x * STAR_EDGE,
      y1: star.y + direction.y * STAR_EDGE,
      x2,
      y2,
    },
  };
};

const getPenalty = ({ box }: LabelPlacement, input: PlacementInput) => {
  const outside = box.width * box.height - overlapArea(box, input.bounds);
  const covered = input.obstacles.reduce(
    (total, obstacle) => total + overlapArea(box, obstacle),
    0,
  );

  return outside * OUTSIDE_PENALTY + covered;
};

/** Picks the side where the label hides the least. */
export const getLabelPlacement = (input: PlacementInput): LabelPlacement =>
  SIDES.map((side) => buildCandidate(side, input)).reduce((best, candidate) =>
    getPenalty(candidate, input) < getPenalty(best, input) ? candidate : best,
  );
