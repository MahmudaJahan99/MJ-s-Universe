import type { ExperienceEntry as ExperienceEntryType } from "../../data/experience.data";

import styles from "./ExperienceEntry.module.css";

type ExperienceEntryState = "upcoming" | "active" | "visited";

type ExperienceEntryProps = {
  entry: ExperienceEntryType;
  index: number;
  state: ExperienceEntryState;
};

const ExperienceEntry = ({ entry, index, state }: ExperienceEntryProps) => {
  const positionClass = index % 2 === 0 ? styles.left : styles.right;

  return (
    <li
      className={`${styles.entry} ${positionClass} ${styles[state]}`}
      data-experience-entry
      aria-current={state === "active" ? "step" : undefined}
    >
      <div className={styles.content}>
        <p className={styles.meta}>
          <span>{entry.period}</span>
        </p>

        <h3 className={styles.title}>{entry.title}</h3>

        <p className={styles.place}>{entry.place}</p>
      </div>

      {/* Decorative milestone marker */}
      <span className={styles.marker} data-experience-marker aria-hidden="true" />
    </li>
  );
};

export default ExperienceEntry;
