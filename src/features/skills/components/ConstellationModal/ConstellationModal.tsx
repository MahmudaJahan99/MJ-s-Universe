import {
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import {
  animate,
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

import type { ScreenRect } from "../../utils/getScreenRect";

import styles from "./ConstellationModal.module.css";

const MODAL_SCALE = 1.2;
const DURATION = 0.7;
const PAGE_DURATION = 0.25;
const PAGE_OFFSET = 80;
const STAGGER = 0.1;
const EASE = [0.22, 1, 0.36, 1] as const;

/** 1 = next, -1 = previous */
export type Direction = 1 | -1;

// `direction` is 0 when motion is reduced, which leaves only the fade
const pageVariants = {
  enter: (direction: number) => ({ x: direction * PAGE_OFFSET, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction * -PAGE_OFFSET, opacity: 0 }),
};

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
  pageKey: string;
  position: number;
  total: number;
  direction: Direction;
  onNavigate: (direction: Direction) => void;
  constellation: ReactNode;
  details: ReactNode;
  onClose: () => void;
}

const ConstellationModal = ({
  label,
  origin,
  getOrigin,
  pageKey,
  position,
  total,
  direction,
  onNavigate,
  constellation,
  details,
  onClose,
}: ConstellationModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const figureRef = useRef<HTMLDivElement>(null);
  const layoutRef = useRef<HTMLDivElement>(null);
  const previousRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  // Stores the active animation controls so they can be stopped or replaced when needed
  const controlsRef = useRef<ReturnType<typeof animate> | null>(null);

  // Detects whether the user prefers reduced motion
  const reduceMotion = useReducedMotion();

  // Tracks whether the modal is currently closing to prevent repeated close requests
  const [isClosing, setIsClosing] = useState(false);

  const pageDirection = reduceMotion ? 0 : direction;
  const pageProps = {
    className: styles.page,
    custom: pageDirection,
    variants: pageVariants,
    initial: "enter",
    animate: "center",
    exit: "exit",
    transition: { duration: PAGE_DURATION },
  };

  // Opens the modal and animates the constellation from its original position
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const figure = figureRef.current;

    if (!dialog || !figure) return;

    // Opens the native dialog as a modal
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
      // Stops any ongoing animation and resets the figure before closing the dialog
      controlsRef.current?.stop();
      figure.style.transform = "";
      dialog.close();
    };
  }, [origin, reduceMotion]);

  const navigate = (step: Direction) => {
    if (isClosing) return;

    if (layoutRef.current?.contains(document.activeElement)) {
      (step === 1 ? nextRef : previousRef).current?.focus();
    }

    onNavigate(step);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    // Leave browser shortcuts such as Alt + Left alone
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

    event.preventDefault();
    navigate(event.key === "ArrowRight" ? 1 : -1);
  };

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
      onKeyDown={handleKeyDown}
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
      <div ref={layoutRef} className={styles.layout} inert={isClosing}>
        <div className={styles.constellation}>
          <div
            ref={figureRef}
            className={styles.figure}
            style={{ width: origin.width * MODAL_SCALE }}
          >
            <AnimatePresence
              mode="wait"
              initial={false}
              custom={pageDirection}
              onExitComplete={() => layoutRef.current?.scrollTo({ top: 0 })}
            >
              <motion.div key={pageKey} {...pageProps}>
                {constellation}
              </motion.div>
            </AnimatePresence>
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
          <AnimatePresence mode="wait" initial={false} custom={pageDirection}>
            <motion.div key={pageKey} {...pageProps}>
              {details}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      <motion.nav
        className={styles.pager}
        aria-label="Constellations"
        initial={{ opacity: 0 }}
        animate={{ opacity: isClosing ? 0 : 1 }}
      >
        <button
          ref={previousRef}
          type="button"
          className={styles.pagerButton}
          aria-label="Previous constellation"
          onClick={() => navigate(-1)}
        >
          ←
        </button>

        <span className={styles.counter} aria-live="polite" aria-atomic="true">
          {position} / {total}
          <span className={styles.srOnly}> {label}</span>
        </span>

        <button
          ref={nextRef}
          type="button"
          className={styles.pagerButton}
          aria-label="Next constellation"
          onClick={() => navigate(1)}
        >
          →
        </button>
      </motion.nav>
    </dialog>
  );
};

export default ConstellationModal;
