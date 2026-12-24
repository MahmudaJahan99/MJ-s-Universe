import type { SkillCategory } from "../types/skills.types";
import type { ProjectionFrame } from "../utils/projectAsterism";

// Overall SVG dimensions for the overview sky map.
export const skyMapDimensions = {
  x: 86,
  y: 33,
  width: 972,
  height: 577,
};

/**
 * Each asterism receives its own region.
 * The coordinates define the region, not individual star positions.
 * Individual positions are calculated from RA and Dec.
 */
export const asterismFrames: Record<SkillCategory, ProjectionFrame> = {
  languages: {
    x: 70,
    y: 80,
    width: 280,
    height: 220,
  },

  frontend: {
    x: 410,
    y: 65,
    width: 700,
    height: 260,
  },

  backend: {
    x: 80,
    y: 390,
    width: 250,
    height: 220,
  },

  "ai-workflow": {
    x: 390,
    y: 390,
    width: 400,
    height: 220,
  },

  tools: {
    x: 850,
    y: 390,
    width: 270,
    height: 220,
  },
};
