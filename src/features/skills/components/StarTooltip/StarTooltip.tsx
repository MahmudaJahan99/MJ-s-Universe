import { useLayoutEffect, useRef, useState } from "react";

import type { Skill, SkillLevel } from "../../types/skills.types";
import type { PositionedStar } from "../../utils/buildSkyMapData";

import { skillLevels } from "../../data/skills.data";
import {
  getLabelPlacement,
  type Box,
  type LabelSide,
} from "../../utils/getLabelPlacement";

import styles from "./StarTooltip.module.css";

const LABEL_HEIGHT = 32;
const SEGMENT_WIDTH = 8;
const SEGMENT_STEP = 11; // segment + gap
const INDICATOR_WIDTH = 30;

// How many of the three segments each level fills
const levelRank: Record<SkillLevel, number> = {
  familiar: 1,
  comfortable: 2,
  core: 3,
};

interface Alignment {
  anchor: "start" | "middle" | "end";
  textX: number;
  indicatorX: number;
}

interface StarTooltipProps {
  star: PositionedStar;
  skill: Skill;
  bounds: Box;
  obstacles: Box[];
}

const StarTooltip = ({ star, skill, bounds, obstacles }: StarTooltipProps) => {
  const nameRef = useRef<SVGTextElement>(null);
  const levelRef = useRef<SVGTextElement>(null);
  const [width, setWidth] = useState<number | null>(null);

  // Measure the real text before the browser paints
  useLayoutEffect(() => {
    const name = nameRef.current;
    const level = levelRef.current;
    if (!name || !level) return;

    setWidth(
      Math.max(
        name.getComputedTextLength(),
        level.getComputedTextLength(),
        INDICATOR_WIDTH,
      ),
    );
  }, [skill.id]);

  const { side, box, connector } = getLabelPlacement({
    star,
    size: { width: width ?? 0, height: LABEL_HEIGHT },
    bounds,
    obstacles,
  });

  // Align the lines towards the star
  const centred: Alignment = {
    anchor: "middle",
    textX: box.width / 2,
    indicatorX: (box.width - INDICATOR_WIDTH) / 2,
  };

  const alignments: Record<LabelSide, Alignment> = {
    right: { anchor: "start", textX: 0, indicatorX: 0 },
    left: {
      anchor: "end",
      textX: box.width,
      indicatorX: box.width - INDICATOR_WIDTH,
    },
    top: centred,
    bottom: centred,
  };

  const align = alignments[side];

  return (
    // The star's aria-label already announces this information
    <g
      className={styles.tooltip}
      visibility={width === null ? "hidden" : "visible"}
      aria-hidden="true"
    >
      <line className={styles.connector} {...connector} />

      <g transform={`translate(${box.x} ${box.y})`}>
        <text
          ref={nameRef}
          className={styles.name}
          x={align.textX}
          y={12}
          textAnchor={align.anchor}
        >
          {skill.name}
        </text>

        <text
          ref={levelRef}
          className={styles.level}
          x={align.textX}
          y={23}
          textAnchor={align.anchor}
        >
          {skillLevels.find((level) => level.id === skill.level)?.title}
        </text>

        {[0, 1, 2].map((index) => (
          <rect
            key={index}
            className={
              index < levelRank[skill.level] ? styles.filled : styles.empty
            }
            x={align.indicatorX + index * SEGMENT_STEP}
            y={28}
            width={SEGMENT_WIDTH}
            height={2}
            rx={1}
          />
        ))}
      </g>
    </g>
  );
};

export default StarTooltip;