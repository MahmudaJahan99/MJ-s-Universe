import { useEffect, useRef } from "react";

import usePrefersReducedMotion from "../../../hero/hooks/usePrefersReducedMotion";
import useEscapeKey from "../../hooks/useEscapeKey";
import useIntroFocus from "../../hooks/useIntroFocus";
import useIntroPlayback from "../../hooks/useIntroPlayback";

import IntroControls from "../IntroControls/IntroControls";
import IntroEntryScreen from "../IntroEntryScreen/IntroEntryScreen";

import styles from "./IntroSequence.module.css";

type IntroSequenceProps = {
  onComplete: () => void;
  /** Selector of the element that receives focus when the intro ends. */
  focusTarget?: string;
};

function IntroSequence({
  onComplete,
  focusTarget = "#home",
}: IntroSequenceProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const skipButtonRef = useRef<HTMLButtonElement>(null);

  const prefersReducedMotion = usePrefersReducedMotion();
  const skipIntro = new URLSearchParams(window.location.search).has(
    "skipIntro",
  );

  const {
    status,
    isMuted,
    introVideoRef,
    loopVideoRef,
    startExperience,
    skip,
    toggleMute,
    introVideoHandlers,
    loopVideoHandlers,
  } = useIntroPlayback({ onComplete, prefersReducedMotion, sectionRef });

  useEffect(() => {
    if (skipIntro) skip(); // Run only once, on page load
  }, []);

  // The three old flags are now derived from one status value.
  const hasStarted = status !== "idle";
  const isTransitioning = status === "transitioning" || status === "completed";
  const isCompleted = status === "completed";

  useEscapeKey(skip, !isCompleted);

  useIntroFocus({
    sectionRef,
    skipButtonRef,
    hasStarted,
    isTransitioning,
    isCompleted,
    focusTarget,
  });

  return (
    <section
      ref={sectionRef}
      aria-label="Introduction"
      aria-hidden={isCompleted || undefined}
      className={`${styles.cinematic} ${isCompleted ? styles.completed : ""}`}
    >
      {/* Intro video (decorative) */}
      <video
        ref={introVideoRef}
        className={`${styles.video} ${isTransitioning ? styles.hidden : ""}`}
        src="/videos/universe-birth.mp4"
        muted
        playsInline
        preload={prefersReducedMotion || skipIntro ? "none" : "auto"}
        aria-hidden="true"
        {...introVideoHandlers}
      />

      {/* Looping background video (decorative) */}
      <video
        ref={loopVideoRef}
        className={`${styles.video} ${
          isTransitioning ? styles.visible : styles.hidden
        }`}
        src="/videos/universe-loop.mp4"
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        {...loopVideoHandlers}
      />

      <div className={styles.overlay} />

      {/* Entrance screen */}
      {!hasStarted && (
        <IntroEntryScreen
          prefersReducedMotion={prefersReducedMotion}
          onEnter={startExperience}
          onSkip={skip}
        />
      )}

      {/* Top-right controls (only while the intro video is playing) */}
      {status === "playing" && (
        <IntroControls
          isMuted={isMuted}
          skipButtonRef={skipButtonRef}
          onSkip={skip}
          onToggleMute={toggleMute}
        />
      )}
    </section>
  );
}

export default IntroSequence;
