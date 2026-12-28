import type { JourneyEntry as JourneyEntryType } from "../../data/journey.data";

import styles from "./JourneyEntry.module.css";

type JourneyEntryProps = {
  entry: JourneyEntryType;
  index: number;
};

const typeLabels = {
  education: "Education",
  work: "Work",
  project: "Project",
  milestone: "Milestone",
};

const JourneyEntry = ({ entry, index }: JourneyEntryProps) => {
  const isLeft = index % 2 === 0;

  return (
    <li
      className={`${styles.entry} ${isLeft ? styles.left : styles.right} ${
        entry.isCurrent ? styles.current : ""
      }`}
      aria-current={entry.isCurrent ? "step" : undefined}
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
      <span className={styles.marker} aria-hidden="true" />
    </li>
  );
};

export default JourneyEntry;
