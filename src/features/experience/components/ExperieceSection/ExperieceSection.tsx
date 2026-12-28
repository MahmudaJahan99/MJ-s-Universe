import { useRef } from "react";
import { useScroll } from "framer-motion";

import { experieceEntries } from "../../data/experiece.data";

import ExperieceEntry from "../ExperieceEntry/ExperieceEntry";
import ExperieceTrail from "../ExperieceTrail/ExperieceTrail";

import useActiveExperieceEntry from "../../hooks/useActivityExperieceEntry";

import styles from "./ExperieceSection.module.css";

const ExperieceSection = () => {
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 20%"],
  });

  const { activeIndex, passedIndex } = useActiveExperieceEntry(
    timelineRef,
    scrollYProgress,
  );

  return (
    <section
      id="experiece"
      className={styles.experiece}
      aria-labelledby="experiece-title"
    >
      <div className={styles.container}>
        <h2 id="experiece-title" className={styles.sectionTitle}>
          A JOURNEY THROUGH THE UNKNOWN
        </h2>

        <div className={styles.dust} aria-hidden="true">
          <span className={`${styles.dustParticle} ${styles.dustOne}`} />
          <span className={`${styles.dustParticle} ${styles.dustTwo}`} />
          <span className={`${styles.dustParticle} ${styles.dustThree}`} />
          <span className={`${styles.dustParticle} ${styles.dustFour}`} />
          <span className={`${styles.dustParticle} ${styles.dustFive}`} />
          <span className={`${styles.dustParticle} ${styles.dustSix}`} />
        </div>

        <ExperieceTrail
          containerRef={timelineRef}
          scrollProgress={scrollYProgress}
        >
          <ol className={styles.timeline}>
            {experieceEntries.map((entry, index) => {
              const state =
                index === activeIndex
                  ? "active"
                  : index <= passedIndex
                    ? "visited"
                    : "upcoming";

              return (
                <ExperieceEntry
                  key={entry.id}
                  entry={entry}
                  index={index}
                  state={state}
                />
              );
            })}
          </ol>
        </ExperieceTrail>
      </div>
    </section>
  );
};

export default ExperieceSection;
