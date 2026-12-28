import { useEffect, useState, type RefObject } from "react";
import type { MotionValue } from "framer-motion";

type ExperienceState = {
  activeIndex: number | null;
  passedIndex: number;
};

const HIT_RADIUS = 24;

const useActiveExperienceEntry = (
  timelineRef: RefObject<HTMLDivElement | null>,
  scrollProgress: MotionValue<number>,
) => {
  const [experienceState, setExperienceState] = useState<ExperienceState>({
    activeIndex: null,
    passedIndex: -1,
  });

  useEffect(() => {
    const timeline = timelineRef.current;

    if (!timeline) return;

    let animationFrameId = 0;

    const updateActiveEntry = () => {
      cancelAnimationFrame(animationFrameId);

      animationFrameId = requestAnimationFrame(() => {
        const timelineRect = timeline.getBoundingClientRect();

        // Calculate the star's actual position within the timeline.
        const indicatorY =
          timelineRect.top + scrollProgress.get() * timelineRect.height;

        const entries = timeline.querySelectorAll<HTMLElement>(
          "[data-experience-entry]",
        );

        let closestIndex: number | null = null;
        let closestDistance = Infinity;
        let passedIndex = -1;

        entries.forEach((entry, index) => {
          const marker = entry.querySelector<HTMLElement>(
            "[data-experience-marker]",
          );

          if (!marker) return;

          const markerRect = marker.getBoundingClientRect();
          const markerCenter = markerRect.top + markerRect.height / 2;

          const distance = Math.abs(markerCenter - indicatorY);

          // Find the closest milestone to the star.
          if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = index;
          }

          // Mark milestones as visited after the star passes them.
          if (indicatorY > markerCenter + HIT_RADIUS) {
            passedIndex = index;
          }
        });

        // Activate only when the star is close enough to a marker.
        const activeIndex = closestDistance <= HIT_RADIUS ? closestIndex : null;

        setExperienceState((previous) => {
          if (
            previous.activeIndex === activeIndex &&
            previous.passedIndex === passedIndex
          ) {
            return previous;
          }

          return { activeIndex, passedIndex };
        });
      });
    };

    updateActiveEntry();

    const unsubscribe = scrollProgress.on("change", updateActiveEntry);

    window.addEventListener("resize", updateActiveEntry);

    const resizeObserver = new ResizeObserver(updateActiveEntry);
    resizeObserver.observe(timeline);

    return () => {
      cancelAnimationFrame(animationFrameId);
      unsubscribe();

      window.removeEventListener("resize", updateActiveEntry);
      resizeObserver.disconnect();
    };
  }, [timelineRef, scrollProgress]);

  return experienceState;
};

export default useActiveExperienceEntry;
