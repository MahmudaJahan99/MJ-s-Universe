import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import JourneyIndicator from "../JourneyIndicator/JourneyIndicator";

import styles from "./JourneyTrail.module.css";

type JourneyTrailProps = {
  children: ReactNode;
};

const JourneyTrail = ({ children }: JourneyTrailProps) => {
  const timelineRef = useRef<HTMLDivElement>(null);

  // Tracks scroll progress relative to the timeline
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 20%"],
  });

  // Maps scroll progress to the illuminated trail height
  const trailHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={timelineRef} className={styles.container}>
      <div className={styles.track} aria-hidden="true">
        <motion.div
          className={styles.illuminatedTrail}
          style={{ height: trailHeight }}
        />
      </div>

      <JourneyIndicator scrollProgress={scrollYProgress} />

      {children}
    </div>
  );
};

export default JourneyTrail;
