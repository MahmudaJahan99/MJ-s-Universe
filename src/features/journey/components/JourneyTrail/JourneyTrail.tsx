import type { ReactNode, RefObject } from "react";
import { motion, useTransform, type MotionValue } from "framer-motion";

import JourneyIndicator from "../JourneyIndicator/JourneyIndicator";

import styles from "./JourneyTrail.module.css";

type JourneyTrailProps = {
  children: ReactNode;
  containerRef: RefObject<HTMLDivElement | null>;
  scrollProgress: MotionValue<number>;
};

const JourneyTrail = ({
  children,
  containerRef,
  scrollProgress,
}: JourneyTrailProps) => {
  const trailHeight = useTransform(scrollProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className={styles.container}>
      <div className={styles.track} aria-hidden="true">
        <motion.div
          className={styles.illuminatedTrail}
          style={{ height: trailHeight }}
        />
      </div>

      <JourneyIndicator scrollProgress={scrollProgress} />

      {children}
    </div>
  );
};

export default JourneyTrail;
