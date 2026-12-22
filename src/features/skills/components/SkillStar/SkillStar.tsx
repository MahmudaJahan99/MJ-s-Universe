import type { KeyboardEvent } from "react";

import type { Skill } from "../../types/skills.types";
import type { PositionedStar } from "../../utils/buildSkyMapData";

import { skillIconMap } from "../../utils/skillIconMap";

import styles from "./SkillStar.module.css";

interface SkillStarProps {
  star: PositionedStar;
  skill: Skill;
  isSelected: boolean;
  onSelect: (skillId: string) => void;
}

const fallbackMarks: Record<string, string> = {
  sql: "SQL",
  grok: "G",
  antigravity: "A",
};

const SkillStar = ({ star, skill, isSelected, onSelect }: SkillStarProps) => {
  const icon = skillIconMap[skill.icon as keyof typeof skillIconMap];

  const fallback =
    fallbackMarks[skill.id] ?? skill.name.slice(0, 2).toUpperCase();

  const levelClass = {
    core: styles.core,
    comfortable: styles.comfortable,
    familiar: styles.familiar,
  }[skill.level];

  const handleKeyDown = (event: KeyboardEvent<SVGGElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      onSelect(skill.id);
    }

    if (event.key === " ") {
      event.preventDefault();
    }
  };

  const handleKeyUp = (event: KeyboardEvent<SVGGElement>) => {
    if (event.key === " ") {
      event.preventDefault();
      onSelect(skill.id);
    }
  };

  return (
    <g
      className={`${styles.star} ${levelClass} ${
        isSelected ? styles.selected : ""
      }`}
      transform={`translate(${star.x} ${star.y})`}
      role="button"
      tabIndex={0}
      aria-label={`${skill.name}, ${skill.level} proficiency`}
      aria-pressed={isSelected}
      onClick={() => onSelect(skill.id)}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
    >
      <title>{skill.name}</title>

      <circle className={styles.glow} r="21" />
      <circle className={styles.starBody} r="15" />

      {/* Icon */}
      {icon ? (
        <svg
          x="-7"
          y="-7"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          aria-hidden="true"
          focusable="false"
        >
          <path d={icon.path} fill="currentColor" />
        </svg>
      ) : (
        <text
          className={styles.fallback}
          textAnchor="middle"
          dominantBaseline="central"
          aria-hidden="true"
        >
          {fallback}
        </text>
      )}
    </g>
  );
};

export default SkillStar;
