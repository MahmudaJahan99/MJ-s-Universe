import { useRef } from "react";
import { useScroll } from "framer-motion";

import { experienceEntries } from "../../data/experience.data";

import ExperienceEntry from "../ExperienceEntry/ExperienceEntry";
import ExperienceTrail from "../ExperienceTrail/ExperienceTrail";

import useActiveExperienceEntry from "../../hooks/useActivityExperienceEntry";

import styles from "./ExperienceSection.module.css";

const ExperienceSection = () => {
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 80%"],
  });

  const { activeIndex, passedIndex } = useActiveExperienceEntry(
    timelineRef,
    scrollYProgress,
  );

  return (
    <section
      id="experience"
      className={styles.experience}
      aria-labelledby="experience-title"
    >
      <div className={styles.container}>
        <h2 id="experience-title" className={styles.sectionTitle}>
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

        <ExperienceTrail
          containerRef={timelineRef}
          scrollProgress={scrollYProgress}
        >
          <ol className={styles.timeline}>
            {experienceEntries.map((entry, index) => {
              const state =
                index === activeIndex
                  ? "active"
                  : index <= passedIndex
                    ? "visited"
                    : "upcoming";

              return (
                <ExperienceEntry
                  key={entry.id}
                  entry={entry}
                  index={index}
                  state={state}
                />
              );
            })}
          </ol>
        </ExperienceTrail>
      </div>
    </section>
  );
};

export default ExperienceSection;
