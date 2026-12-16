import type { Skill, SkillCategory } from "../../types/skills.types";
import type { PositionedAsterism } from "../../utils/buildSkyMapData";

import SkillStar from "../SkillStar/SkillStar";

import styles from "./Asterism.module.css";

interface AsterismProps {
  asterism: PositionedAsterism;
  skillsById: Record<string, Skill>;
}

const categoryLabels: Record<SkillCategory, string> = {
  languages: "PROGRAMMING LANGUAGES",
  frontend: "FRONTEND DEVELOPMENT",
  backend: "BACKEND & DATABASES",
  "ai-workflow": "AI-ASSISTED WORKFLOW",
  tools: "TOOLS & PLATFORMS",
};

const Asterism = ({ asterism, skillsById }: AsterismProps) => {
  // Find the boundaries of this constellation's star pattern.
  const starXPositions = asterism.stars.map((star) => star.x);
  const starYPositions = asterism.stars.map((star) => star.y);

  if (asterism.stars.length === 0) return null;

  const minX = Math.min(...starXPositions);
  const maxX = Math.max(...starXPositions);
  const minY = Math.min(...starYPositions);

  // Center the label above the star pattern.
  const labelX = (minX + maxX) / 2;
  const labelY = minY - 42;

  return (
    <g className={styles.asterism}>
      <g className={styles.identity}>
        <text
          className={styles.category}
          x={labelX}
          y={labelY}
          textAnchor="middle"
        >
          {categoryLabels[asterism.id]}
        </text>

        <text
          className={styles.name}
          x={labelX}
          y={labelY + 17}
          textAnchor="middle"
        >
          {asterism.name}
        </text>

        <text
          className={styles.subtitle}
          x={labelX}
          y={labelY + 31}
          textAnchor="middle"
        >
          {asterism.subtitle}
        </text>
      </g>

      <g className={styles.connections}>
        {asterism.connections.map((connection) => (
          <line
            key={`${connection.from}-${connection.to}`}
            x1={connection.x1}
            y1={connection.y1}
            x2={connection.x2}
            y2={connection.y2}
          />
        ))}
      </g>

      <g className={styles.stars}>
        {asterism.stars.map((star) => {
          const skill = skillsById[star.skillId];

          if (!skill) return null;

          return <SkillStar key={star.id} star={star} skill={skill} />;
        })}
      </g>
    </g>
  );
};

export default Asterism;
