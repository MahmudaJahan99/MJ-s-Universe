import { journeyEntries } from "../../data/journey.data";

import JourneyEntry from "../JourneyEntry/JourneyEntry";
import JourneyTrail from "../JourneyTrail/JourneyTrail";

import styles from "./JourneySection.module.css";

const JourneySection = () => {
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

        <JourneyTrail>
          <ol className={styles.timeline}>
            {journeyEntries.map((entry, index) => (
              <JourneyEntry key={entry.id} entry={entry} index={index} />
            ))}
          </ol>
        </JourneyTrail>
      </div>
    </section>
  );
};

export default JourneySection;
