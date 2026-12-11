import { useEffect, useRef, useState } from "react";

import type {
  Particle,
  ParticleTarget,
  StardustTitleProps,
} from "../../types/stardust.types";
import { createParticles, drawParticles } from "../../utils/particleUtils";

import styles from "./StardustTitle.module.css";

function StardustTitle({ text, isVisible }: StardustTitleProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const titleRef = useRef<HTMLHeadingElement>(null);

  const [isHardened, setIsHardened] = useState(false);

  // -------------------- PARTICLE HARDENING --------------------
  useEffect(() => {
    if (!isVisible) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      setIsHardened(true);
      return;
    }

    const timer = window.setTimeout(() => {
      setIsHardened(true);
    }, 2400);

    return () => window.clearTimeout(timer);
  }, [isVisible, text]);

  // -------------------- CANVAS AND PARTICLE ANIMATION --------------------
  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas || !isVisible) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Show static typography instead of animating particles.
    if (prefersReducedMotion) {
      particlesRef.current = [];
      return;
    }

    const visibleContext = canvas.getContext("2d");

    if (!visibleContext) return;

    let isCancelled = false;
    let animationFrameId = 0;
    let previousFrameTime = 0;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // -------------------- GENERATE TEXT TARGETS --------------------
    const generateTextPoints = () => {
      if (isCancelled) return;

      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      if (!width || !height) return;

      // High-resolution visible canvas.
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      visibleContext.setTransform(dpr, 0, 0, dpr, 0, 0);

      const titleElement = titleRef.current;

      if (!titleElement) return;

      const titleStyles = window.getComputedStyle(titleElement);

      const titleRect = titleElement.getBoundingClientRect();

      const canvasRect = canvas.getBoundingClientRect();

      // Offscreen canvas for text sampling.
      const offscreenCanvas = document.createElement("canvas");

      offscreenCanvas.width = width;
      offscreenCanvas.height = height;

      const context = offscreenCanvas.getContext("2d");

      if (!context) return;

      // Match the actual heading typography.
      context.font = [
        titleStyles.fontStyle,
        titleStyles.fontWeight,
        titleStyles.fontSize,
        titleStyles.fontFamily,
      ].join(" ");

      context.textAlign = "center";
      context.textBaseline = "alphabetic";
      context.fillStyle = "#ffffff";

      const centerX = titleRect.left - canvasRect.left + titleRect.width / 2;

      const centerY = titleRect.top - canvasRect.top + titleRect.height / 2;

      const metrics = context.measureText(text);

      const baselineY =
        centerY +
        (metrics.actualBoundingBoxAscent - metrics.actualBoundingBoxDescent) /
          2;

      context.fillText(text, centerX, baselineY);

      // Extract visible text pixels.
      const imageData = context.getImageData(0, 0, width, height);

      const pixels = imageData.data;

      const points: ParticleTarget[] = [];

      const samplingGap = 5;

      for (let y = 0; y < height; y += samplingGap) {
        for (let x = 0; x < width; x += samplingGap) {
          const pixelIndex = (y * width + x) * 4;

          const alpha = pixels[pixelIndex + 3];

          if (alpha > 100) {
            points.push({ x, y });
          }
        }
      }

      particlesRef.current = createParticles(points, width, height);

      // Reset frame timing when particles regenerate.
      previousFrameTime = 0;

      console.log(`Generated ${points.length} text particles.`);
    };

    // -------------------- SINGLE ANIMATION LOOP --------------------
    const animate = (time: number) => {
      if (isCancelled) return;

      const delta = previousFrameTime
        ? Math.min(time - previousFrameTime, 32)
        : 16;

      previousFrameTime = time;

      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      if (width && height) {
        drawParticles(
          visibleContext,
          particlesRef.current,
          width,
          height,
          time,
          delta,
        );
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    // -------------------- RESPONSIVE CANVAS --------------------
    const resizeObserver = new ResizeObserver(() => {
      generateTextPoints();
    });

    // Wait for fonts before measuring the heading.
    void document.fonts.ready.then(() => {
      if (isCancelled) return;

      generateTextPoints();

      resizeObserver.observe(canvas);

      animationFrameId = requestAnimationFrame(animate);
    });

    // -------------------- CLEANUP --------------------
    return () => {
      isCancelled = true;

      resizeObserver.disconnect();

      cancelAnimationFrame(animationFrameId);

      particlesRef.current = [];
      visibleContext.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    };
  }, [text, isVisible]);

  // -------------------- RENDER --------------------
  return (
    <div className={`${styles.container} ${isVisible ? styles.visible : ""}`}>
      <canvas
        ref={canvasRef}
        className={`${styles.canvas} ${
          isHardened ? styles.particlesSettled : ""
        }`}
        aria-hidden="true"
      />

      <h1
        ref={titleRef}
        className={`${styles.fallbackTitle} ${
          isHardened ? styles.titleRevealed : ""
        }`}
      >
        {text}
      </h1>
    </div>
  );
}

export default StardustTitle;
