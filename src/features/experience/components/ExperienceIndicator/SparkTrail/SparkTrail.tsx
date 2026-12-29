import type { CSSProperties } from "react";

import styles from "./SparkTrail.module.css";

const SPARK_COUNT = 24;

const COLORS = [
  "var(--color-champagne, #d6b987)",
  "var(--color-starlight, #e9e3d7)",
  "var(--color-nebula, #6d5c73)",
  "#b8a9c9",
  "#f4cf8a",
  "#9fd3cf",
];

// React's style type doesn't include custom CSS properties, so we add them
type SparkStyle = CSSProperties & Record<`--${string}`, string>;

const between = (min: number, max: number) => min + Math.random() * (max - min);

/** A star polygon: vertices alternate between the outer and inner radius. */
const getStarPoints = (tips: number, innerRadius: number) =>
  Array.from({ length: tips * 2 }, (_, index) => {
    const radius = index % 2 === 0 ? 50 : innerRadius;
    const angle = (Math.PI * index) / tips - Math.PI / 2;

    return `${50 + radius * Math.cos(angle)},${50 + radius * Math.sin(angle)}`;
  }).join(" ");

// Created once when the file loads, not on every render
const sparks = Array.from({ length: SPARK_COUNT }, (_, index) => {
  const duration = between(1.4, 3);
  const size = `${between(4, 12)}px`;

  const style: SparkStyle = {
    width: size,
    height: size,
    color: COLORS[index % COLORS.length],
    animationDuration: `${duration}s`,
    // Negative delay: the trail is already full on the first frame
    animationDelay: `-${between(0, duration)}s`,
    "--drift": `${between(-28, 28)}px`,
    "--rise": `-${between(50, 170)}px`,
    "--spin": `${between(-220, 220)}deg`,
  };

  return {
    id: index,
    // 4 to 10 tips
    points: getStarPoints(4 + (index % 7), between(10, 24)),
    style,
  };
});

const SparkTrail = () => (
  <div className={styles.trail}>
    {sparks.map((spark) => (
      <svg
        key={spark.id}
        className={styles.spark}
        style={spark.style}
        viewBox="0 0 100 100"
      >
        <polygon points={spark.points} fill="currentColor" />
      </svg>
    ))}
  </div>
);

export default SparkTrail;
