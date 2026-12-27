import type {
  AsterismDefinition,
  AstronomicalStar,
  StarConnection,
} from "../types/constellations.types";

import { constellations } from "../data/constellations.data";
import { asterismFrames } from "../data/asterism-layout.data";

import { projectAsterism } from "./projectAsterism";

/**
 * A star with its calculated SVG position.
 */
export interface PositionedStar extends AstronomicalStar {
  x: number;
  y: number;
}

/**
 * A connection with the SVG positions of both endpoints.
 */
export interface PositionedConnection extends StarConnection {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/**
 * An asterism with all its stars and connections positioned.
 */
export interface PositionedAsterism extends Omit<
  AsterismDefinition,
  "stars" | "connections"
> {
  stars: PositionedStar[];
  connections: PositionedConnection[];
}

export const buildSkyMapData = (): PositionedAsterism[] => {
  return constellations.map((asterism) => {
    // Get the region assigned to this asterism.
    const frame = asterismFrames[asterism.id];

    // Calculate the SVG position of each star.
    const projectedStars = projectAsterism(asterism.stars, frame, { padding: 32 });

    // Preserve the original star data and add x/y coordinates.
    const positionedStars: PositionedStar[] = asterism.stars.map((star) => {
      const position = projectedStars.find(
        (projectedStar) => projectedStar.id === star.id,
      );

      if (!position) {
        throw new Error(
          `Could not project star "${star.id}" in ${asterism.name}`,
        );
      }

      return {
        ...star,
        x: position.x,
        y: position.y,
      };
    });

    // Create a lookup for quickly finding star positions.
    const starPositionMap = new Map(
      positionedStars.map((star) => [star.id, star]),
    );

    // Calculate the endpoints of every connection.
    const positionedConnections: PositionedConnection[] =
      asterism.connections.map((connection) => {
        const fromStar = starPositionMap.get(connection.from);
        const toStar = starPositionMap.get(connection.to);

        if (!fromStar || !toStar) {
          throw new Error(
            `Invalid connection in ${asterism.name}: ` +
              `${connection.from} → ${connection.to}`,
          );
        }

        return {
          ...connection,
          x1: fromStar.x,
          y1: fromStar.y,
          x2: toStar.x,
          y2: toStar.y,
        };
      });

    return {
      ...asterism,
      stars: positionedStars,
      connections: positionedConnections,
    };
  });
};
