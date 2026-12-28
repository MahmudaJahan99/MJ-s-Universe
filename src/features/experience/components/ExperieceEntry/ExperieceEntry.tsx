import type { ExperieceEntry as ExperieceEntryType } from "../../data/experiece.data";

import styles from "./ExperieceEntry.module.css";

type ExperieceEntryState = "upcoming" | "active" | "visited";

type ExperieceEntryProps = {
  entry: ExperieceEntryType;
  index: number;
  state: ExperieceEntryState;
};

const ExperieceEntry = ({ entry, index, state }: ExperieceEntryProps) => {
  const positionClass = index % 2 === 0 ? styles.left : styles.right;

  return (
    <li
      className={`${styles.entry} ${positionClass} ${styles[state]}`}
      data-experiece-entry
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
      <span className={styles.marker} data-journey-marker aria-hidden="true" />
    </li>
  );
};

export default ExperieceEntry;
