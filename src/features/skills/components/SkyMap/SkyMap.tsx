import { skills } from "../../data/skills.data";
import { skyMapDimensions } from "../../data/asterism-layout.data";

import Asterism from "../Asterism/Asterism";

import { buildSkyMapData } from "../../utils/buildSkyMapData";

import styles from "./SkyMap.module.css";

// Build the map data once when this module loads.
const positionedAsterisms = buildSkyMapData();

// Create a fast lookup from skill ID to skill details.
const skillsById = Object.fromEntries(skills.map((skill) => [skill.id, skill]));

const SkyMap = () => {
  return (
    <div className={styles.mapContainer}>
      <svg
        className={styles.skyMap}
        viewBox={`0 0 ${skyMapDimensions.width} ${skyMapDimensions.height}`}
        preserveAspectRatio="xMidYMid meet"
        role="group"
        aria-labelledby="skills-map-title skills-map-description"
      >
        <title id="skills-map-title">Interactive skills sky map</title>

        <desc id="skills-map-description">
          Five astronomical star patterns representing programming languages,
          frontend development, backend technologies, AI-assisted workflow, and
          development tools.
        </desc>

        {positionedAsterisms.map((asterism) => (
          <Asterism
            key={asterism.id}
            asterism={asterism}
            skillsById={skillsById}
          />
        ))}
      </svg>
    </div>
  );
};

export default SkyMap;
