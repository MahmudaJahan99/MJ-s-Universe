import type { ReactNode, RefObject } from "react";
import { motion, useTransform, type MotionValue } from "framer-motion";

import ExperieceIndicator from "../ExperieceIndicator/ExperieceIndicator";

import styles from "./ExperieceTrail.module.css";

type ExperieceTrailProps = {
  children: ReactNode;
  containerRef: RefObject<HTMLDivElement | null>;
  scrollProgress: MotionValue<number>;
};

const ExperieceTrail = ({
  children,
  containerRef,
  scrollProgress,
}: ExperieceTrailProps) => {
  const trailHeight = useTransform(scrollProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className={styles.container}>
      <div className={styles.track} aria-hidden="true">
        <motion.div
          className={styles.illuminatedTrail}
          style={{ height: trailHeight }}
        />
      </div>

      <ExperieceIndicator scrollProgress={scrollProgress} />

      {children}
    </div>
  );
};

export default ExperieceTrail;
