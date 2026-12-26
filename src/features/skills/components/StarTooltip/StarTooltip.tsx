import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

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

// Entering: line first, then text. Leaving: text first, then line.
const lineVariants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.25, ease: "easeOut" as const },
  },
  exit: {
    pathLength: 0,
    opacity: 0,
    transition: { duration: 0.2, delay: 0.08, ease: "easeIn" as const },
  },
};

const textVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2, delay: 0.15 } },
  exit: { opacity: 0, transition: { duration: 0.12 } },
};

// Reduced motion: a plain fade, with no drawing effect
const fadeVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.15 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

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
  const reduceMotion = useReducedMotion();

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
    <motion.g
      className={styles.tooltip}
      visibility={width === null ? "hidden" : "visible"}
      aria-hidden="true"
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <motion.line
        className={styles.connector}
        {...connector}
        variants={reduceMotion ? fadeVariants : lineVariants}
      />

      {/* The outer group positions; the inner one animates */}
      <g transform={`translate(${box.x} ${box.y})`}>
        <motion.g variants={reduceMotion ? fadeVariants : textVariants}>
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
        </motion.g>
      </g>
    </motion.g>
  );
};

export default StarTooltip;
