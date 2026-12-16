import { constellations } from "../data/constellations.data";
import { skills } from "../data/skills.data";

export const validateConstellations = () => {
  const skillIds = new Set(skills.map((skill) => skill.id));

  let hasErrors = false;

  for (const asterism of constellations) {
    const starIds = new Set(asterism.stars.map((star) => star.id));

    // Check for duplicate star IDs
    if (starIds.size !== asterism.stars.length) {
      console.error(`Duplicate star ID in ${asterism.name}`);
      hasErrors = true;
    }

    // Check whether every star references an existing skill
    for (const star of asterism.stars) {
      if (!skillIds.has(star.skillId)) {
        console.error(`Unknown skill "${star.skillId}" in ${asterism.name}`);
        hasErrors = true;
      }
    }

    // Check whether every connection references existing stars
    for (const connection of asterism.connections) {
      if (!starIds.has(connection.from) || !starIds.has(connection.to)) {
        console.error(`Invalid connection in ${asterism.name}:`, connection);
        hasErrors = true;
      }
    }
  }

  if (!hasErrors) {
    console.log("All constellation data checks passed!");
  }
};
