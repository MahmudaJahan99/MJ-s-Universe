import { motion, useTransform, type MotionValue } from "framer-motion";

import styles from "./JourneyIndicator.module.css";

type JourneyIndicatorProps = {
  scrollProgress: MotionValue<number>;
};

const JourneyIndicator = ({ scrollProgress }: JourneyIndicatorProps) => {
  // Maps scroll progress to the indicator's vertical position
  const indicatorPosition = useTransform(
    scrollProgress,
    [0, 1],
    ["0%", "100%"],
  );

  return (
    <motion.div
      className={styles.indicator}
      style={{
        top: indicatorPosition,
      }}
      aria-hidden="true"
    >
      {" "}
      {/* Fading particle trail */}
      <div className={styles.particleTrail}>
        {" "}
        <span className={styles.particle} />{" "}
        <span
          className={`$ {
                styles.particle
            }

            $ {
                styles.particleTwo
            }

            `}
        />{" "}
        <span
          className={`$ {
                styles.particle
            }

            $ {
                styles.particleThree
            }

            `}
        />{" "}
      </div>{" "}
      {/* Eight-pointed star */}
      <div className={styles.star}>
        {" "}
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          {" "}
          <polygon
            points="
 50, 0 59, 38 85, 15 62, 43 100, 50 62, 57 85, 85 59, 62 50, 100 41, 62 15, 85 38, 57 0, 50 38, 43 15, 15 41, 38 "
            fill="var(--color-champagne)"
          />{" "}
          <circle cx="50" cy="50" r="9" fill="var(--color-starlight)" />{" "}
        </svg>{" "}
      </div>{" "}
    </motion.div>
  );
};

export default JourneyIndicator;
