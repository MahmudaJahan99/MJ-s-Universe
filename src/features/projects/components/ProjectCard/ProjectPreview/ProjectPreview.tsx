import { useEffect, useState } from "react";

import type { CSSProperties, FocusEvent, PointerEvent } from "react";
import type {
  ProjectScreenshot,
  ProjectSize,
} from "../../../types/project.types";

import { useIsTouch } from "../../../hooks/useIsTouch";

import styles from "./ProjectPreview.module.css";

interface ProjectPreviewProps {
  screenshots: ProjectScreenshot[];
  tagline: string;
  title: string;
  liveUrl: string;
  githubUrl: string;
  size: ProjectSize;
}

const ProjectPreview = ({
  screenshots,
  tagline,
  title,
  liveUrl,
  githubUrl,
  size,
}: ProjectPreviewProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const isActive = isHovered || isFocused;
  const isTouch = useIsTouch();
  const showControls = isActive || isTouch;

  // Automatically move through the screenshots while hovered.
  useEffect(() => {
    if (!isHovered || screenshots.length <= 1) return;

    const interval = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % screenshots.length);
    }, 2500);

    return () => window.clearInterval(interval);
  }, [isHovered, screenshots.length]);

  // Go back to the first screenshot when the mouse leaves,
  // unless the keyboard is still focused here.
  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;

    setIsHovered(false);
    if (!isFocused) setActiveIndex(0);
  };

  // Handle blur event to determine if the focus has moved outside the component.
  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    const nextFocusedElement = event.relatedTarget as Node | null;

    if (!event.currentTarget.contains(nextFocusedElement)) {
      setIsFocused(false);
      if (isFocused && !isHovered) setActiveIndex(0);
    }
  };

  if (screenshots.length === 0) return null;

  return (
    <div
      role="group"
      aria-label={`${title} screenshot preview`}
      tabIndex={0}
      className={`${styles.preview} ${styles[size]} ${
        isTouch ? styles.touch : isActive ? styles.active : ""
      }`}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setIsHovered(true);
      }}
      onPointerLeave={handlePointerLeave}
      onFocusCapture={(event) => {
        if (event.target.matches(":focus-visible")) setIsFocused(true);
      }}
      onBlurCapture={handleBlur}
    >
      {/* Brief project introduction */}
      <div className={styles.previewIntro}>
        <div className={styles.taglineContainer}>
          <p className={styles.tagline}>{tagline}</p>
        </div>
      </div>

      {/* Vertical screenshot carousel */}
      <div className={styles.screenshotViewport}>
        <div
          className={styles.screenshotTrack}
          style={
            {
              "--slide-count": screenshots.length,
              height: `${screenshots.length * 100}%`,
              transform: `translateY(-${(activeIndex / screenshots.length) * 100}%)`,
            } as CSSProperties
          }
        >
          {screenshots.map((screenshot, index) => (
            <div
              key={screenshot.src}
              className={styles.screenshotSlide}
              aria-hidden={index !== activeIndex}
            >
              <div className={styles.screenshotContainer}>
                <img
                  src={screenshot.src}
                  alt={screenshot.alt}
                  className={styles.screenshot}
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Screenshot navigation */}
      {showControls && screenshots.length > 1 && (
        <div className={styles.controls} aria-label="Choose a screenshot">
          {screenshots.map((screenshot, index) => (
            <button
              key={screenshot.src}
              type="button"
              className={`${styles.dot} ${
                activeIndex === index ? styles.activeDot : ""
              }`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show screenshot ${index + 1} of ${screenshots.length}`}
              aria-current={activeIndex === index ? "true" : undefined}
            />
          ))}
        </div>
      )}

      {/* Floating project action */}
      <div className={styles.actions}>
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.viewProject}
          aria-label={`View ${title} live demo`}
        >
          <span>LIVE DEMO</span>
        </a>

        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.viewProject}
          aria-label={`View ${title} on GitHub`}
        >
          <span>GITHUB</span>
        </a>
      </div>
    </div>
  );
};

export default ProjectPreview;
