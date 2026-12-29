import type { RefObject } from "react";
import { motion } from "framer-motion";

import styles from "./ConstellationModal.module.css";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

interface ConstellationPagerProps {
  position: number;
  total: number;
  label: string;
  isClosing: boolean;
  previousRef: RefObject<HTMLButtonElement | null>;
  nextRef: RefObject<HTMLButtonElement | null>;
  onNavigate: (direction: 1 | -1) => void;
}

const ConstellationPager = ({
  position,
  total,
  label,
  isClosing,
  previousRef,
  nextRef,
  onNavigate,
}: ConstellationPagerProps) => {
  return (
    // Fades out the pager when the modal closes
    <motion.nav
      className={styles.pager}
      aria-label="Constellations"
      initial={{ opacity: 0 }}
      animate={{ opacity: isClosing ? 0 : 1 }}
    >
      {/* Navigates to the previous constellation */}
      <button
        ref={previousRef}
        type="button"
        className={styles.pagerButton}
        aria-label="Previous constellation"
        onClick={() => onNavigate(-1)}
      >
        <FiArrowLeft aria-hidden="true" />
      </button>

      {/* Announces the current position and constellation name */}
      <span className={styles.counter} aria-live="polite" aria-atomic="true">
        {position} / {total}
        <span className={styles.srOnly}> {label}</span>
      </span>

      {/* Navigates to the next constellation */}
      <button
        ref={nextRef}
        type="button"
        className={styles.pagerButton}
        aria-label="Next constellation"
        onClick={() => onNavigate(1)}
      >
        <FiArrowRight aria-hidden="true" />
      </button>
    </motion.nav>
  );
};

export default ConstellationPager;
