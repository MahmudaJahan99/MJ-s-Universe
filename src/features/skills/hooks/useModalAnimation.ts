import { useCallback, useLayoutEffect, useRef } from "react";
import { animate, useReducedMotion } from "framer-motion";

import type { ScreenRect } from "../utils/getScreenRect";

const MODAL_SCALE = 1.2;
export const MODAL_DURATION = 0.7;
export const MODAL_STAGGER = 0.1;
export const MODAL_EASE = [0.22, 1, 0.36, 1] as const;

// Calculates the translation and scale between two positions
const getOffset = (box: ScreenRect, resting: ScreenRect) => ({
  x: box.left + box.width / 2 - (resting.left + resting.width / 2),
  y: box.top + box.height / 2 - (resting.top + resting.height / 2),
  scale: box.width / resting.width,
});

const useModalAnimation = () => {
  const figureRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<ReturnType<typeof animate> | null>(null);

  const reduceMotion = useReducedMotion() ?? false;

  // Stops ongoing animations when the hook unmounts
  useLayoutEffect(() => {
    return () => {
      controlsRef.current?.stop();
    };
  }, []);

  // Animates the constellation from its original position
  const animateOpen = useCallback(
    (origin: ScreenRect) => {
      const figure = figureRef.current;

      if (!figure || reduceMotion) return;

      // Measure from the resting position, even if the effect runs again
      figure.style.transform = "none";

      const { x, y, scale } = getOffset(origin, figure.getBoundingClientRect());

      figure.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;

      controlsRef.current = animate(
        figure,
        { x: [x, 0], y: [y, 0], scale: [scale, 1] },
        { duration: MODAL_DURATION, ease: MODAL_EASE },
      );
    },
    [reduceMotion],
  );

  // Animates the constellation back to its original position
  const animateClose = useCallback(
    async (destination: ScreenRect) => {
      const figure = figureRef.current;

      if (!figure || reduceMotion) return false;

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
        { duration: MODAL_DURATION, delay: MODAL_STAGGER, ease: MODAL_EASE },
      );

      await controlsRef.current;

      return true;
    },
    [reduceMotion],
  );

  return {
    figureRef,
    reduceMotion,
    animateOpen,
    animateClose,
    modalScale: MODAL_SCALE,
  };
};

export default useModalAnimation;
