import { useState, useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from "framer-motion";

import SparkTrail from "./SparkTrail/SparkTrail";

import styles from "./ExperienceIndicator.module.css";

type ExperienceIndicatorProps = {
  scrollProgress: MotionValue<number>;
};

const ExperienceIndicator = ({ scrollProgress }: ExperienceIndicatorProps) => {
  const [isMoving, setIsMoving] = useState(false);

  // Maps scroll progress to the indicator's vertical position
  const indicatorPosition = useTransform(
    scrollProgress,
    [0, 1],
    ["0%", "100%"],
  );

  // Flip the trail when scrolling up, and remember the direction when stopped
  const trailDirection = useMotionValue(1);
  const hideTimer = useRef<number | undefined>(undefined);

  useMotionValueEvent(scrollProgress, "change", (latest) => {
    const previous = scrollProgress.getPrevious() ?? latest;
    if (latest !== previous) trailDirection.set(latest > previous ? 1 : -1);

    setIsMoving(true);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setIsMoving(false), 3000);
  });

  useEffect(() => () => window.clearTimeout(hideTimer.current), []);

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
        className={`${styles.trailFade} ${isMoving ? "" : styles.paused}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: isMoving ? 1 : 0 }}
        transition={{ duration: isMoving ? 0.3 : 0.6 }}
        style={{ scaleY: trailDirection }}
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
