import type { ReactNode, RefObject } from "react";
import { motion, type MotionValue } from "framer-motion";

import ExperienceIndicator from "../ExperienceIndicator/ExperienceIndicator";

import styles from "./ExperienceTrail.module.css";

type ExperienceTrailProps = {
  children: ReactNode;
  containerRef: RefObject<HTMLDivElement | null>;
  scrollProgress: MotionValue<number>;
};

const ExperienceTrail = ({
  children,
  containerRef,
  scrollProgress,
}: ExperienceTrailProps) => {
  return (
    <div ref={containerRef} className={styles.container}>
      <div className={styles.track} aria-hidden="true">
        <motion.div
          className={styles.illuminatedTrail}
          style={{ scaleY: scrollProgress }}
        />
      </div>

      <ExperienceIndicator scrollProgress={scrollProgress} />

      {children}
    </div>
  );
};

export default ExperienceTrail;
