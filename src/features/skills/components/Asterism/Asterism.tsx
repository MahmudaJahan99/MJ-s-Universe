import { useState } from "react";

import type { KeyboardEvent } from "react";

import type { Skill, SkillCategory } from "../../types/skills.types";
import type { PositionedAsterism } from "../../utils/buildSkyMapData";

import SkillStar from "../SkillStar/SkillStar";
import StarTooltip from "../StarTooltip/StarTooltip";

import styles from "./Asterism.module.css";

interface AsterismProps {
  asterism: PositionedAsterism;
  skillsById: Record<string, Skill>;
  selectedSkillId: string | null;
  selectedCategoryId: SkillCategory | null;
  onSelectSkill: (skillId: string) => void;
  onSelectCategory: (categoryId: SkillCategory) => void;
}

const categoryLabels: Record<SkillCategory, string> = {
  languages: "PROGRAMMING LANGUAGES",
  frontend: "FRONTEND DEVELOPMENT",
  backend: "BACKEND & DATABASES",
  "ai-workflow": "AI-ASSISTED WORKFLOW",
  tools: "TOOLS & PLATFORMS",
};

const Asterism = ({
  asterism,
  skillsById,
  selectedSkillId,
  selectedCategoryId,
  onSelectSkill,
  onSelectCategory,
}: AsterismProps) => {
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const highlightedStar = asterism.stars.find(
    (star) => star.id === highlightedId,
  );

  if (asterism.stars.length === 0) return null;

  // Find the boundaries of this constellation's star pattern.
  const starXPositions = asterism.stars.map((star) => star.x);
  const starYPositions = asterism.stars.map((star) => star.y);

  const minX = Math.min(...starXPositions);
  const maxX = Math.max(...starXPositions);
  const minY = Math.min(...starYPositions);
  const maxY = Math.max(...starYPositions);

  // Center the label above the star pattern.
  const labelX = (minX + maxX) / 2;
  const labelY = minY - 42;

  const handleKeyDown = (event: KeyboardEvent<SVGRectElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelectCategory(asterism.id);
    }
  };

  return (
    <g className={styles.asterism}>
      {/* Clickable area behind the label, lines and stars */}
      <rect
        className={styles.hitArea}
        x={minX - 24}
        y={labelY - 14}
        width={maxX - minX + 48}
        height={maxY - labelY + 38}
        role="button"
        tabIndex={0}
        aria-label={`${categoryLabels[asterism.id]}, ${asterism.name}`}
        aria-pressed={selectedCategoryId === asterism.id}
        onClick={() => onSelectCategory(asterism.id)}
        onKeyDown={handleKeyDown}
      />

      <g className={styles.identity}>
        <text
          className={styles.category}
          x={labelX}
          y={labelY + 15}
          textAnchor="middle"
        >
          {categoryLabels[asterism.id]}
        </text>

        <text className={styles.name} x={labelX} y={labelY} textAnchor="middle">
          {asterism.name}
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

          return (
            <SkillStar
              key={star.id}
              star={star}
              skill={skill}
              isSelected={selectedSkillId === skill.id}
              onSelect={onSelectSkill}
              onHighlightChange={(on) => setHighlightedId(on ? star.id : null)}
            />
          );
        })}

        {highlightedStar && skillsById[highlightedStar.skillId] && (
          <StarTooltip
            star={highlightedStar}
            skill={skillsById[highlightedStar.skillId]}
          />
        )}
      </g>
    </g>
  );
};

export default Asterism;
