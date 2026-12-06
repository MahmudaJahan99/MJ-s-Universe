import type { IconType } from "react-icons";
import styles from "../AboutSection/AboutSection.module.css";

type AboutFactCardProps = {
  number: string;
  label: string;
  title: string;
  description: string;
  Icon: IconType;
};

function AboutFactCard({
  number,
  label,
  title,
  description,
  Icon,
}: AboutFactCardProps) {
  return (
    <article className={styles.factCard}>
      <div className={styles.factCardTop}>
        <Icon size={20} aria-hidden="true" />
        <span>{number}</span>
      </div>

      <p className={styles.factLabel}>{label}</p>
      <h3>{title}</h3>
      <p className={styles.factDescription}>{description}</p>
    </article>
  );
}

export default AboutFactCard;
