import { useEffect, useState } from "react";
import styles from "./RotatingText.module.css";

const words = ["coffee", "curiosity", "creativity"];

function RotatingText() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <span className={styles.rotatingText} aria-live="off">
      <span key={index} className={styles.word}>
        {words[index]}
      </span>
    </span>
  );
}

export default RotatingText;
