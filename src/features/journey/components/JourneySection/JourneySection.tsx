import { journeyEntries } from "../../data/journey.data";
import JourneyEntry from "../JourneyEntry/JourneyEntry";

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

        <ol className={styles.timeline}>
          {journeyEntries.map((entry, index) => (
            <JourneyEntry key={entry.id} entry={entry} index={index} />
          ))}
        </ol>
      </div>
    </section>
  );
};

export default JourneySection;
