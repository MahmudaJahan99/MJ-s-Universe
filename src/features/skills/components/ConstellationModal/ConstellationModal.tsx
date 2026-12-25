import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";

import type { ScreenRect } from "../../utils/getScreenRect";

import styles from "./ConstellationModal.module.css";

const MODAL_SCALE = 1.2;
const DURATION = 0.7;
const STAGGER = 0.1;
const EASE = [0.22, 1, 0.36, 1] as const;

/** Transform that makes an element resting at `resting` appear at `box`. */
const getOffset = (box: ScreenRect, resting: ScreenRect) => ({
  x: box.left + box.width / 2 - (resting.left + resting.width / 2),
  y: box.top + box.height / 2 - (resting.top + resting.height / 2),
  scale: box.width / resting.width,
});

interface ConstellationModalProps {
  label: string;
  /** Where the constellation was on the sky map when it was clicked. */
  origin: ScreenRect;
  /** Measures that position again, in case the window was resized. */
  getOrigin: () => ScreenRect | null;
  constellation: ReactNode;
  details: ReactNode;
  onClose: () => void;
}

const ConstellationModal = ({
  label,
  origin,
  getOrigin,
  constellation,
  details,
  onClose,
}: ConstellationModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const figureRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<ReturnType<typeof animate> | null>(null);
  const reduceMotion = useReducedMotion();
  const [isClosing, setIsClosing] = useState(false);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const figure = figureRef.current;
    if (!dialog || !figure) return;

    dialog.showModal();

    if (!reduceMotion) {
      const { x, y, scale } = getOffset(origin, figure.getBoundingClientRect());

      figure.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
      controlsRef.current = animate(
        figure,
        { x: [x, 0], y: [y, 0], scale: [scale, 1] },
        { duration: DURATION, ease: EASE },
      );
    }

    return () => {
      controlsRef.current?.stop();
      figure.style.transform = "";
      dialog.close();
    };
  }, [origin, reduceMotion]);

  // Every way of closing goes through here. State is only cleared
  // (which unmounts the modal) after the exit animation finishes.
  const requestClose = async () => {
    if (isClosing) return;
    setIsClosing(true);

    const dialog = dialogRef.current;
    const figure = figureRef.current;
    const destination = getOrigin();

    if (!dialog || !figure || !destination) {
      onClose();
      return;
    }

    if (reduceMotion) {
      await animate(dialog, { opacity: 0 }, { duration: 0.2 });
      onClose();
      return;
    }

    // Back may be pressed mid-opening, so start from where it is now.
    const current = figure.getBoundingClientRect();
    controlsRef.current?.stop();
    figure.style.transform = "none";
    const resting = figure.getBoundingClientRect();

    const from = getOffset(current, resting);
    const to = getOffset(destination, resting);

    figure.style.transform = `translate(${from.x}px, ${from.y}px) scale(${from.scale})`;
    controlsRef.current = animate(
      figure,
      {
        x: [from.x, to.x],
        y: [from.y, to.y],
        scale: [from.scale, to.scale],
      },
      { duration: DURATION, delay: STAGGER, ease: EASE },
    );

    await controlsRef.current;
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.modal}
      aria-label={label}
      // Escape
      onCancel={(event) => {
        event.preventDefault();
        void requestClose();
      }}
      // Safety net: some browsers force-close on a repeated Escape.
      onClose={(event) => {
        if (!event.currentTarget.open) onClose();
      }}
    >
      <motion.div
        className={styles.backdrop}
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: isClosing ? 0 : 1 }}
        transition={{ duration: DURATION, delay: isClosing ? STAGGER : 0 }}
      />

      {/* First focusable element, so it receives focus on open */}
      <motion.button
        type="button"
        className={styles.backButton}
        onClick={() => void requestClose()}
        initial={{ opacity: 0 }}
        animate={{ opacity: isClosing ? 0 : 1 }}
      >
        <span aria-hidden="true">←</span> Back
      </motion.button>

      <div className={styles.layout} inert={isClosing}>
        <div className={styles.constellation}>
          <div
            ref={figureRef}
            className={styles.figure}
            style={{ width: origin.width * MODAL_SCALE }}
          >
            {constellation}
          </div>
        </div>

        {/* Reverse order: the card leaves first, then the constellation */}
        <motion.div
          className={styles.details}
          initial={reduceMotion ? { opacity: 0 } : { x: "100%" }}
          animate={
            reduceMotion ? { opacity: 1 } : { x: isClosing ? "100%" : 0 }
          }
          transition={{
            duration: DURATION,
            delay: isClosing ? 0 : STAGGER,
            ease: EASE,
          }}
        >
          {details}
        </motion.div>
      </div>
    </dialog>
  );
};

export default ConstellationModal;
