import type { JourneyEntry as JourneyEntryType } from "../../data/journey.data";

import styles from "./JourneyEntry.module.css";

type JourneyEntryState = "upcoming" | "active" | "visited";

type JourneyEntryProps = {
  entry: JourneyEntryType;
  index: number;
  state: JourneyEntryState;
};

const typeLabels = {
  education: "Education",
  work: "Work",
  project: "Project",
  milestone: "Milestone",
};

const JourneyEntry = ({ entry, index, state }: JourneyEntryProps) => {
  const positionClass = index % 2 === 0 ? styles.left : styles.right;

  return (
    <li
      className={`${styles.entry} ${positionClass} ${styles[state]}`}
      data-journey-entry
      aria-current={state === "active" ? "step" : undefined}
    >
      <div className={styles.content}>
        <p className={styles.meta}>
          <span>{entry.period}</span>
          <span className={styles.separator}>·</span>
          <span>{typeLabels[entry.type]}</span>
        </p>

        <h3 className={styles.title}>{entry.title}</h3>

        <p className={styles.place}>{entry.place}</p>
      </div>

      {/* Decorative milestone marker */}
      <span className={styles.marker} data-journey-marker aria-hidden="true" />
    </li>
  );
};

export default JourneyEntry;
