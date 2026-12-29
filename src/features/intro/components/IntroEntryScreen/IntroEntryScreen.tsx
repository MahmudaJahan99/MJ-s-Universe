import CosmicButton from "../../../../components/layout/ui/CosmicButton/CosmicButton";

import styles from "../IntroSequence/IntroSequence.module.css";

type IntroEntryScreenProps = {
  prefersReducedMotion: boolean;
  onEnter: () => void;
  onSkip: () => void;
};

function IntroEntryScreen({
  prefersReducedMotion,
  onEnter,
  onSkip,
}: IntroEntryScreenProps) {
  return (
    <div className={styles.entryScreen}>
      <p className={styles.eyebrow}>Every Universe Begins With An Idea</p>

      <p className={styles.subtitle}>
        Somewhere between creativity, curiosity, chaos, and code, my universe
        began to take shape. A world where my ideas come alive, where
        imagination meets creation, and where you get to explore a little piece
        of my mind.
      </p>

      <p className={styles.question}>Curious enough to step in?</p>

      <CosmicButton showArrow={false} onClick={onEnter}>
        {prefersReducedMotion ? "ENTER MY UNIVERSE" : "LET THERE BE LIGHT"}
      </CosmicButton>

      {prefersReducedMotion ? (
        <p className={styles.motionNote}>
          Reduced motion is on, so the intro video won&apos;t play.
        </p>
      ) : (
        <button type="button" className={styles.entrySkip} onClick={onSkip}>
          Skip intro
        </button>
      )}
    </div>
  );
}

export default IntroEntryScreen;