import type { Skill } from "../../types/skills.types";
import type { PositionedStar } from "../../utils/buildSkyMapData";

import styles from "./StarTooltip.module.css";

interface StarTooltipProps {
  star: PositionedStar;
  skill: Skill;
}

const StarTooltip = ({ star, skill }: StarTooltipProps) => {
  // SVG doesn't size a box to its text, so we estimate the width.
  const width = Math.max(skill.name.length * 7 + 24, 92);

  return (
    // Positions the tooltip above the associated star
    <g transform={`translate(${star.x} ${star.y - 24})`} aria-hidden="true">
      <g className={styles.tooltip}>
        <rect
          className={styles.box}
          x={-width / 2}
          y={-36}
          width={width}
          height={36}
          rx={6}
        />
        {/* Skill name and proficiency level */}
        <text className={styles.name} y={-20} textAnchor="middle">
          {skill.name}
        </text>
        <text className={styles.level} y={-8} textAnchor="middle">
          {skill.level}
        </text>
      </g>
    </g>
  );
};

export default StarTooltip;
