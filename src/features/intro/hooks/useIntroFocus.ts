import { useEffect } from "react";
import type { RefObject } from "react";

type UseIntroFocusOptions = {
  sectionRef: RefObject<HTMLElement | null>;
  skipButtonRef: RefObject<HTMLButtonElement | null>;
  hasStarted: boolean;
  isTransitioning: boolean;
  isCompleted: boolean;
  focusTarget: string;
};

function useIntroFocus({
  sectionRef,
  skipButtonRef,
  hasStarted,
  isTransitioning,
  isCompleted,
  focusTarget,
}: UseIntroFocusOptions) {
  // The entry screen unmounts when playback starts, so move focus to Skip
  // instead of letting it fall back to <body>.
  useEffect(() => {
    if (hasStarted && !isTransitioning) {
      skipButtonRef.current?.focus();
    }
  }, [hasStarted, isTransitioning, skipButtonRef]);

  // When the intro ends, move focus into the real page, but only if focus
  // was still inside the intro (or lost). Never steal it from the user.
  useEffect(() => {
    if (!isCompleted) return;

    const frame = requestAnimationFrame(() => {
      const active = document.activeElement;
      const focusWasInIntro =
        !active ||
        active === document.body ||
        sectionRef.current?.contains(active);

      if (!focusWasInIntro) return;

      const target = document.querySelector<HTMLElement>(focusTarget);
      if (!target) return;

      if (!target.hasAttribute("tabindex")) {
        target.setAttribute("tabindex", "-1");
      }

      target.focus({ preventScroll: true });
    });

    return () => cancelAnimationFrame(frame);
  }, [isCompleted, focusTarget, sectionRef]);
}

export default useIntroFocus;
