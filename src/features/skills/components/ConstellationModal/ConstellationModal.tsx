import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";

import type { ScreenRect } from "../../utils/getScreenRect";

import styles from "./ConstellationModal.module.css";

const MODAL_SCALE = 1.2;
const DURATION = 0.7;
const STAGGER = 0.1;
const EASE = [0.22, 1, 0.36, 1] as const;

// Calculates the translation and scale needed to move an element from its resting position to a target position
const getOffset = (box: ScreenRect, resting: ScreenRect) => ({
  x: box.left + box.width / 2 - (resting.left + resting.width / 2),
  y: box.top + box.height / 2 - (resting.top + resting.height / 2),
  scale: box.width / resting.width,
});

interface ConstellationModalProps {
  label: string;
  origin: ScreenRect;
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

  // Stores the active animation controls so they can be stopped or replaced when needed
  const controlsRef = useRef<ReturnType<typeof animate> | null>(null);

  // Detects whether the user prefers reduced motion
  const reduceMotion = useReducedMotion();

  // Tracks whether the modal is currently closing to prevent repeated close requests
  const [isClosing, setIsClosing] = useState(false);

  // Opens the modal and animates the constellation from its original position
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const figure = figureRef.current;

    if (!dialog || !figure) return;

    // Opens the native dialog as a modal
    dialog.showModal();

    if (!reduceMotion) {
      // Calculates the initial position and scale relative to the modal's resting position
      const { x, y, scale } = getOffset(origin, figure.getBoundingClientRect());

      // Places the constellation at its original position before starting the entrance animation
      figure.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;

      controlsRef.current = animate(
        figure,
        { x: [x, 0], y: [y, 0], scale: [scale, 1] },
        { duration: DURATION, ease: EASE },
      );
    }

    return () => {
      // Stops any ongoing animation and resets the figure before closing the dialog
      controlsRef.current?.stop();
      figure.style.transform = "";
      dialog.close();
    };
  }, [origin, reduceMotion]);

  // Handles all modal closing requests and waits for the exit animation before unmounting
  const requestClose = async () => {
    if (isClosing) return;

    setIsClosing(true);

    const dialog = dialogRef.current;
    const figure = figureRef.current;
    const destination = getOrigin();

    // Closes immediately if the required elements or original position are unavailable
    if (!dialog || !figure || !destination) {
      onClose();
      return;
    }

    // Uses a simple fade-out when reduced motion is preferred
    if (reduceMotion) {
      await animate(dialog, { opacity: 0 }, { duration: 0.2 });
      onClose();
      return;
    }

    // Gets the constellation's current position in case the opening animation is still running
    const current = figure.getBoundingClientRect();

    // Stops the opening animation before calculating the closing animation
    controlsRef.current?.stop();

    // Resets the transform to measure the figure's original resting position
    figure.style.transform = "none";
    const resting = figure.getBoundingClientRect();

    // Calculates the starting and destination positions for the closing animation
    const from = getOffset(current, resting);
    const to = getOffset(destination, resting);

    // Places the constellation at its current visual position before animating it back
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

    // Unmounts the modal after the closing animation finishes
    await controlsRef.current;
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.modal}
      aria-label={label}
      // Prevents the browser's default Escape behavior so the exit animation can run
      onCancel={(event) => {
        event.preventDefault();
        void requestClose();
      }}
      // Handles unexpected dialog closures as a fallback
      onClose={(event) => {
        if (!event.currentTarget.open) onClose();
      }}
    >
      {/* Modal backdrop with a fade-in and fade-out transition */}
      <motion.div
        className={styles.backdrop}
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: isClosing ? 0 : 1 }}
        transition={{ duration: DURATION, delay: isClosing ? STAGGER : 0 }}
      />

      {/* First focusable element, so it receives focus when the modal open */}
      <motion.button
        type="button"
        className={styles.backButton}
        onClick={() => void requestClose()}
        initial={{ opacity: 0 }}
        animate={{ opacity: isClosing ? 0 : 1 }}
      >
        <span aria-hidden="true">←</span> Back
      </motion.button>

      {/* Prevents further interaction with the modal content while it is closing */}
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

        {/* Animates the details card in and out, leaving before the constellation */}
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
