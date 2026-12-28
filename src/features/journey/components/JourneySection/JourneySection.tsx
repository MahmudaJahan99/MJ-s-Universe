import { useRef } from "react";
import { useScroll } from "framer-motion";

import { journeyEntries } from "../../data/journey.data";

import JourneyEntry from "../JourneyEntry/JourneyEntry";
import JourneyTrail from "../JourneyTrail/JourneyTrail";

import useActiveJourneyEntry from "../../hooks/useActivityJourneyEntry";

import styles from "./JourneySection.module.css";

const JourneySection = () => {
  const timelineRef = useRef<HTMLOListElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 20%"],
  });

  const { activeIndex, passedIndex } = useActiveJourneyEntry(
    timelineRef,
    scrollYProgress,
  );

  return (
    <section
      id="journey"
      className={styles.journey}
      aria-labelledby="journey-title"
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 id="journey-title" className={styles.sectionTitle}>
            A JOURNEY THROUGH THE UNKNOWN
          </h2>

          <p className={styles.subtitle}>
            Every step forward reveals a new horizon.
          </p>
        </header>

        <JourneyTrail
          containerRef={timelineRef}
          scrollProgress={scrollYProgress}
        >
          <ol className={styles.timeline}>
            {journeyEntries.map((entry, index) => {
              const state =
                index === activeIndex
                  ? "active"
                  : index <= passedIndex
                    ? "visited"
                    : "upcoming";

              return (
                <JourneyEntry
                  key={entry.id}
                  entry={entry}
                  index={index}
                  state={state}
                />
              );
            })}
          </ol>
        </JourneyTrail>
      </div>
    </section>
  );
};

export default JourneySection;
