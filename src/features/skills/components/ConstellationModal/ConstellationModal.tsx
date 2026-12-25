import { useLayoutEffect, useRef, type ReactNode } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";

import type { ScreenRect } from "../../utils/getScreenRect";

import styles from "./ConstellationModal.module.css";

const MODAL_SCALE = 1.2;
const DURATION = 0.7;
const EASE = [0.22, 1, 0.36, 1] as const; // fast start, gentle stop

interface ConstellationModalProps {
  label: string;
  origin: ScreenRect;
  constellation: ReactNode;
  details: ReactNode;
  onClose: () => void;
}

const ConstellationModal = ({
  label,
  origin,
  constellation,
  details,
  onClose,
}: ConstellationModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const figureRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const figure = figureRef.current;
    if (!dialog || !figure) return;

    dialog.showModal();

    if (reduceMotion) return () => dialog.close();

    // FLIP: measure the final box, then offset it back to where it started.
    const target = figure.getBoundingClientRect();
    const x = origin.left + origin.width / 2 - (target.left + target.width / 2);
    const y = origin.top + origin.height / 2 - (target.top + target.height / 2);
    const scale = origin.width / target.width;

    // Apply the start position before the first paint to avoid a flash.
    figure.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;

    const controls = animate(
      figure,
      { x: [x, 0], y: [y, 0], scale: [scale, 1] },
      { duration: DURATION, ease: EASE },
    );

    return () => {
      controls.stop();
      figure.style.transform = "";
      dialog.close();
    };
  }, [origin, reduceMotion]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.modal}
      aria-label={label}
      // Escape: let React state close the modal, not the browser.
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <motion.div
        className={styles.backdrop}
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: DURATION }}
      />

      <div className={styles.layout}>
        <div className={styles.constellation}>
          <div
            ref={figureRef}
            className={styles.figure}
            style={{ width: origin.width * MODAL_SCALE }}
          >
            {constellation}
          </div>
        </div>

        <motion.div
          className={styles.details}
          initial={reduceMotion ? { opacity: 0 } : { x: "100%" }}
          animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
          transition={{ duration: DURATION, delay: 0.1, ease: EASE }}
        >
          {details}
        </motion.div>
      </div>
    </dialog>
  );
};

export default ConstellationModal;
