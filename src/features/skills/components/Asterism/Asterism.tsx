import { useState } from "react";

import type { KeyboardEvent } from "react";

import { AnimatePresence } from "framer-motion";

import type { Skill, SkillCategory } from "../../types/skills.types";
import type { PositionedAsterism } from "../../utils/buildSkyMapData";
import type { Box } from "../../utils/getLabelPlacement";

import SkillStar from "../SkillStar/SkillStar";
import StarTooltip from "../StarTooltip/StarTooltip";

import styles from "./Asterism.module.css";

interface AsterismProps {
  asterism: PositionedAsterism;
  bounds: Box;
  skillsById: Record<string, Skill>;
  selectedSkillId: string | null;
  selectedCategoryId: SkillCategory | null;
  onSelectSkill: (skillId: string) => void;
  onSelectCategory: (categoryId: SkillCategory) => void;
}

// Maps each skill category ID to its display label
const categoryLabels: Record<SkillCategory, string> = {
  languages: "PROGRAMMING LANGUAGES",
  frontend: "FRONTEND DEVELOPMENT",
  backend: "BACKEND & DATABASES",
  "ai-workflow": "AI-ASSISTED WORKFLOW",
  tools: "TOOLS & PLATFORMS",
};

const STAR_RADIUS = 17;
const TITLE_WIDTH = 150;

const Asterism = ({
  asterism,
  bounds,
  skillsById,
  selectedSkillId,
  selectedCategoryId,
  onSelectSkill,
  onSelectCategory,
}: AsterismProps) => {
  // Tracks the currently hovered or focused star to display its tooltip
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  // Finds the highlighted star within the current asterism
  const highlightedStar = asterism.stars.find(
    (star) => star.id === highlightedId,
  );
  const highlightedSkill = highlightedStar
    ? skillsById[highlightedStar.skillId]
    : undefined;

  // Skip rendering if the asterism has no stars
  if (asterism.stars.length === 0) return null;

  // Extract all horizontal and vertical star coordinates to calculate the asterism's boundaries
  const starXPositions = asterism.stars.map((star) => star.x);
  const starYPositions = asterism.stars.map((star) => star.y);

  // Determine the minimum and maximum coordinates of the star pattern
  const minX = Math.min(...starXPositions);
  const maxX = Math.max(...starXPositions);
  const minY = Math.min(...starYPositions);
  const maxY = Math.max(...starYPositions);

  // Position the category label above the center of the star pattern
  const labelX = (minX + maxX) / 2;
  const labelY = minY - 42;

  // Things a star's label should avoid covering
  const obstacles: Box[] = [
    ...asterism.stars
      .filter((star) => star.id !== highlightedId)
      .map((star) => ({
        x: star.x - STAR_RADIUS,
        y: star.y - STAR_RADIUS,
        width: STAR_RADIUS * 2,
        height: STAR_RADIUS * 2,
      })),
    {
      x: labelX - TITLE_WIDTH / 2,
      y: labelY - 13,
      width: TITLE_WIDTH,
      height: 32,
    },
  ];

  // Allows the category's clickable area to be activated using 'Enter' or 'Space'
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

      {/* Category's label and name */}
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

      {/* Connecting lines between the stars in the asterism */}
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

      {/* Renders individual skill stars and their associated tooltip */}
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

        {/* Displays a tooltip for the currently highlighted star */}
        <AnimatePresence>
          {highlightedStar && highlightedSkill && (
            <StarTooltip
              key={highlightedStar.id}
              star={highlightedStar}
              skill={highlightedSkill}
              bounds={bounds}
              obstacles={obstacles}
            />
          )}
        </AnimatePresence>
      </g>
    </g>
  );
};

export default Asterism;
