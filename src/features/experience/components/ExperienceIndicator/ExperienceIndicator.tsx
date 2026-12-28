import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "framer-motion";

import SparkTrail from "./SparkTrail/SparkTrail";

import styles from "./ExperienceIndicator.module.css";

type ExperienceIndicatorProps = {
  scrollProgress: MotionValue<number>;
};

const ExperienceIndicator = ({ scrollProgress }: ExperienceIndicatorProps) => {
  // Maps scroll progress to the indicator's vertical position
  const indicatorPosition = useTransform(
    scrollProgress,
    [0, 1],
    ["0%", "100%"],
  );

  const velocity = useVelocity(scrollProgress);

  // 1 while moving, 0 while still. The spring turns the switch into a fade.
  const isMoving = useTransform(velocity, (v): number =>
    Math.abs(v) > 0.01 ? 1 : 0,
  );
  const trailOpacity = useSpring(isMoving, { stiffness: 80, damping: 20 });

  // Flip the trail when scrolling up, and remember the direction when stopped
  const trailDirection = useMotionValue(1);

  useMotionValueEvent(velocity, "change", (v) => {
    if (Math.abs(v) > 0.01) trailDirection.set(v > 0 ? 1 : -1);
  });

  return (
    <motion.div
      className={styles.indicator}
      style={{
        top: indicatorPosition,
      }}
      aria-hidden="true"
    >
      {/* Fading particle trail */}
      <motion.div
        className={styles.trailFade}
        style={{ opacity: trailOpacity, scaleY: trailDirection }}
      >
        <SparkTrail />
      </motion.div>

      {/* Eight-pointed star */}
      <div className={styles.star}>
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <polygon
            points="50, 0 59, 38 85, 15 62, 43 100, 50 62, 57 85, 85 59, 62 50, 100 41, 62 15, 85 38, 57 0, 50 38, 43 15, 15 41, 38"
            fill="var(--color-champagne)"
          />
          <circle cx="50" cy="50" r="9" fill="var(--color-starlight)" />
        </svg>
      </div>
    </motion.div>
  );
};

export default ExperienceIndicator;
