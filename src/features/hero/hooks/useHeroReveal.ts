import { useEffect, useState } from "react";
import type { HeroRevealStage } from "../types/hero.types";
import usePrefersReducedMotion from "./usePrefersReducedMotion";

function useHeroReveal() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [timedStage, setTimedStage] = useState<HeroRevealStage>("idle");

  // Calculated during render, so no effect has to "correct" it afterwards
  const currentStage: HeroRevealStage = prefersReducedMotion
    ? "complete"
    : timedStage;

  useEffect(() => {
    if (prefersReducedMotion) return;

    const stages: { stage: HeroRevealStage; delay: number }[] = [
      { stage: "name", delay: 0 },
      { stage: "role", delay: 2400 },
      { stage: "intro", delay: 2800 },
      { stage: "cta", delay: 3300 },
      { stage: "navigation", delay: 3900 },
      { stage: "complete", delay: 4600 },
    ];

    const timers = stages.map(({ stage, delay }) =>
      setTimeout(() => setTimedStage(stage), delay),
    );

    return () => timers.forEach(clearTimeout);
  }, [prefersReducedMotion]);

  return {
    currentStage,

    isNameVisible: currentStage !== "idle",

    isRoleVisible: ["role", "intro", "navigation", "cta", "complete"].includes(
      currentStage,
    ),

    isNavigationVisible: ["navigation", "complete"].includes(currentStage),

    isCtaVisible: ["cta", "navigation", "complete"].includes(currentStage),

    isComplete: currentStage === "complete",
  };
}

export default useHeroReveal;
