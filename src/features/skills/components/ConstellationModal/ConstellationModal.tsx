import {
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { animate, AnimatePresence, motion } from "framer-motion";
import { FiArrowLeft } from "react-icons/fi";

import type { ScreenRect } from "../../utils/getScreenRect";

import useModalAnimation, {
  MODAL_DURATION,
  MODAL_STAGGER,
  MODAL_EASE,
} from "../../hooks/useModalAnimation";

import ConstellationPager from "./ConstellationPager";

import styles from "./ConstellationModal.module.css";

const PAGE_DURATION = 0.25;
const PAGE_OFFSET = 80;

/** 1 = next, -1 = previous */
export type Direction = 1 | -1;

// Defines the enter, center, and exit states for page transitions
const pageVariants = {
  enter: (direction: number) => ({ x: direction * PAGE_OFFSET, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction * -PAGE_OFFSET, opacity: 0 }),
};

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
  const layoutRef = useRef<HTMLDivElement>(null);
  const previousRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const closeNotifiedRef = useRef(false);
  const isCleaningUpRef = useRef(false);

  // Tracks whether the modal is currently closing to prevent repeated close requests
  const [isClosing, setIsClosing] = useState(false);

  const { figureRef, reduceMotion, animateOpen, animateClose, modalScale } =
    useModalAnimation();

  // Disables sliding transitions when reduced motion is preferred
  const pageDirection = reduceMotion ? 0 : direction;

  // Shares the same transition settings between both modal pages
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

    if (!dialog) return;

    isCleaningUpRef.current = false;
    closeNotifiedRef.current = false;

    dialog.showModal();

    animateOpen(origin);

    return () => {
      isCleaningUpRef.current = true;
      dialog.close();
    };
  }, [origin, animateOpen]);

  // Handles page navigation and keeps focus within the pager
  const navigate = (step: Direction) => {
    if (isClosing) return;

    if (layoutRef.current?.contains(document.activeElement)) {
      (step === 1 ? nextRef : previousRef).current?.focus();
    }

    onNavigate(step);
  };

  // Notifies the parent only once when the modal closes
  const notifyClose = () => {
    if (closeNotifiedRef.current) return;

    closeNotifiedRef.current = true;
    onClose();
  };

  // Handles left and right arrow navigation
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
    const destination = getOrigin();

    // Closes immediately if the required elements or original position are unavailable
    if (!dialog || !destination) {
      notifyClose();
      return;
    }

    // Animates the constellation back to its original position
    const animated = await animateClose(destination);

    // Fades out the dialog if the constellation animation cannot run
    if (!animated) {
      await animate(dialog, { opacity: 0 }, { duration: 0.2 });
    }

    notifyClose();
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
      onClose={() => {
        if (!dialogRef.current?.open) notifyClose();
      }}
    >
      {/* Modal backdrop with a fade-in and fade-out transition */}
      <motion.div
        className={styles.backdrop}
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: isClosing ? 0 : 1 }}
        transition={{
          duration: MODAL_DURATION,
          delay: isClosing ? MODAL_STAGGER : 0,
        }}
      />

      {/* First focusable element, so it receives focus when the modal open */}
      <motion.button
        type="button"
        className={styles.backButton}
        onClick={() => void requestClose()}
        initial={{ opacity: 0 }}
        animate={{ opacity: isClosing ? 0 : 1 }}
        aria-label="Close constellation details"
      >
        <span aria-hidden="true">
          <FiArrowLeft className={styles.backIcon} aria-hidden="true" />
        </span>
        Back
      </motion.button>

      {/* Prevents further interaction with the modal content while it is closing */}
      <div ref={layoutRef} className={styles.layout} inert={isClosing}>
        <div className={styles.constellation}>
          <div
            ref={figureRef}
            className={styles.figure}
            style={{ width: origin.width * modalScale }}
          >
            {/* Animates between constellation pages */}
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
            duration: MODAL_DURATION,
            delay: isClosing ? 0 : MODAL_STAGGER,
            ease: MODAL_EASE,
          }}
        >
          {/* Animates the skill details when changing constellations */}
          <AnimatePresence mode="wait" initial={false} custom={pageDirection}>
            <motion.div key={pageKey} {...pageProps}>
              {details}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Provides previous and next constellation controls */}
      <ConstellationPager
        position={position}
        total={total}
        label={label}
        isClosing={isClosing}
        previousRef={previousRef}
        nextRef={nextRef}
        onNavigate={navigate}
      />
    </dialog>
  );
};

export default ConstellationModal;
