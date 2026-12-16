import type { Skill } from "../../types/skills.types";
import type { PositionedStar } from "../../utils/buildSkyMapData";

import { skillIconMap } from "../../utils/skillIconMap";

import styles from "./SkillStar.module.css";

interface SkillStarProps {
  star: PositionedStar;
  skill: Skill;
}

const fallbackMarks: Record<string, string> = {
  sql: "SQL",
  grok: "G",
  antigravity: "A",
};

const SkillStar = ({ star, skill }: SkillStarProps) => {
  const icon = skillIconMap[skill.icon as keyof typeof skillIconMap];

  const fallback = fallbackMarks[skill.id] ?? skill.name.slice(0, 2);

  const levelClass = {
    core: styles.core,
    comfortable: styles.comfortable,
    familiar: styles.familiar,
  }[skill.level];

  return (
    <g
      className={`${styles.star} ${levelClass}`}
      transform={`translate(${star.x} ${star.y})`}
      role="img"
      aria-label={`${skill.name}, ${skill.level} level`}
    >
      <title>{skill.name}</title>

      {/* Outer atmospheric glow */}
      <circle className={styles.glow} r="21" />

      {/* Star body */}
      <circle className={styles.starBody} r="15" />

      {/* Technology logo or fallback mark */}
      {icon ? (
        <svg
          x="-7"
          y="-7"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d={icon.path} fill="currentColor" />
        </svg>
      ) : (
        <text
          className={styles.fallback}
          textAnchor="middle"
          dominantBaseline="central"
        >
          {fallback}
        </text>
      )}
    </g>
  );
};

export default SkillStar;
