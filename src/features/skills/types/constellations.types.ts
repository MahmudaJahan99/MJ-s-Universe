import type { SkillCategory } from "./skills.types";

// A real astronomical star. Coordinates use the J2000.0 reference epoch.
export interface AstronomicalStar {
  id: string;
  name: string;
  designation: string;
  hipparcosId: number;

  // Equatorial coordinates in decimal degrees
  ra: number;
  dec: number;

  // Visual magnitude
  magnitude: number;

  // Technology associated with this star
  skillId: string;
}

// A connection between two stars.
export interface StarConnection {
  from: string;
  to: string;
}

// One complete asterism.
export interface AsterismDefinition {
  id: SkillCategory;
  name: string;
  parentConstellation: string;
  subtitle: string;

  stars: AstronomicalStar[];
  connections: StarConnection[];

  source: {
    name: string;
    url: string;
    referenceEpoch: "J2000.0";
    license?: string;
  };
}
