import type { IconType } from "react-icons";
import styles from "../AboutSection/AboutSection.module.css";

type AboutFactCardProps = {
  title: string;
  content: string;
  Icon: IconType;
};

function AboutFactCard({ title, content, Icon }: AboutFactCardProps) {
  return (
    <article className={styles.factCard}>
      <div className={styles.factCardHeader}>
        <Icon className={styles.factCardIcon} size={19} aria-hidden="true" />
        <h3 className={styles.factCardTitle}>{title}</h3>
      </div>

      <p className={styles.factCardContent}>{content}</p>
    </article>
  );
}

export default AboutFactCard;
