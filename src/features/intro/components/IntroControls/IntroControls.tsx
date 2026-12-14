import type { RefObject } from "react";

import styles from "../IntroSequence/IntroSequence.module.css";

type IntroControlsProps = {
  isMuted: boolean;
  skipButtonRef: RefObject<HTMLButtonElement | null>;
  onSkip: () => void;
  onToggleMute: () => void;
};

function IntroControls({
  isMuted,
  skipButtonRef,
  onSkip,
  onToggleMute,
}: IntroControlsProps) {
  return (
    <div className={styles.controls}>
      <button
        ref={skipButtonRef}
        className={styles.skipButton}
        type="button"
        onClick={onSkip}
      >
        Skip intro
      </button>

      {/* Visible text is the accessible name, so no aria-label/aria-pressed */}
      <button
        type="button"
        className={styles.muteButton}
        onClick={onToggleMute}
      >
        {isMuted ? "Unmute" : "Mute"}
      </button>
    </div>
  );
}

export default IntroControls;