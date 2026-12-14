import { useCallback, useEffect, useRef, useState } from "react";
import type { RefObject, TransitionEvent } from "react";

export type IntroStatus = "idle" | "playing" | "transitioning" | "completed";

// Skip the completely black first frame of the loop video.
const LOOP_START_TIME = 0.04;
// If the intro video stops progressing for this long, move on automatically.
const STALL_TIMEOUT_MS = 8000;
// If the fade transition never reports back, finish anyway.
const TRANSITION_FALLBACK_MS = 2000;

type UseIntroPlaybackOptions = {
  onComplete: () => void;
  prefersReducedMotion: boolean;
  sectionRef: RefObject<HTMLElement | null>;
};

function useIntroPlayback({
  onComplete,
  prefersReducedMotion,
  sectionRef,
}: UseIntroPlaybackOptions) {
  const introVideoRef = useRef<HTMLVideoElement>(null);
  const loopVideoRef = useRef<HTMLVideoElement>(null);

  // statusRef mirrors `status` so async callbacks always read the latest value.
  const statusRef = useRef<IntroStatus>("idle");
  // Guards the async gap inside transitionToLoop (before status changes).
  const hasLeftIntroRef = useRef(false);
  const hasPlayedLoopAudioRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  const stallTimerRef = useRef<number | undefined>(undefined);
  const fallbackTimerRef = useRef<number | undefined>(undefined);

  const [status, setStatus] = useState<IntroStatus>("idle");
  const [isMuted, setIsMuted] = useState(false);
  const [hasLoopFailed, setHasLoopFailed] = useState(false);

  const updateStatus = useCallback((next: IntroStatus) => {
    statusRef.current = next;
    setStatus(next);
  }, []);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Clear any pending timers on unmount.
  useEffect(() => {
    return () => {
      window.clearTimeout(stallTimerRef.current);
      window.clearTimeout(fallbackTimerRef.current);
    };
  }, []);

  // The single exit point. Safe to call more than once.
  const finish = useCallback(() => {
    if (statusRef.current === "completed") return;

    hasLeftIntroRef.current = true;
    window.clearTimeout(stallTimerRef.current);
    window.clearTimeout(fallbackTimerRef.current);

    updateStatus("completed");
    onCompleteRef.current();
  }, [updateStatus]);

  // No playback at all: show a still frame of the background and enter.
  const enterWithoutVideo = useCallback(() => {
    introVideoRef.current?.pause();

    const loopVideo = loopVideoRef.current;

    if (loopVideo) {
      try {
        loopVideo.currentTime = LOOP_START_TIME;
      } catch {
        // Metadata not ready; the dark background is an acceptable fallback.
      }
    }

    finish();
  }, [finish]);

  // Hand over from the intro video to the looping background.
  const transitionToLoop = useCallback(async () => {
    if (hasLeftIntroRef.current) return;
    hasLeftIntroRef.current = true;

    window.clearTimeout(stallTimerRef.current);
    introVideoRef.current?.pause();

    const loopVideo = loopVideoRef.current;

    if (!loopVideo) {
      finish();
      return;
    }

    try {
      loopVideo.currentTime = LOOP_START_TIME;
    } catch {
      // Ignore; playback below will tell us if the video is unusable.
    }

    try {
      await loopVideo.play();
    } catch {
      try {
        // Autoplay with sound can be refused; retry muted.
        loopVideo.muted = true;
        await loopVideo.play();
      } catch (error) {
        console.warn("Loop video playback failed:", error);
        setHasLoopFailed(true);
        finish();
        return;
      }
    }

    // Something else may have finished the intro while we awaited play().
    // Never move status backwards.
    if (statusRef.current === "completed") return;

    updateStatus("transitioning");

    // transitionend can be missed (reduced motion, hidden tab).
    fallbackTimerRef.current = window.setTimeout(
      finish,
      TRANSITION_FALLBACK_MS,
    );
  }, [finish, updateStatus]);

  // If the intro video stalls, move on instead of leaving the user stuck.
  const armStallWatchdog = useCallback(() => {
    window.clearTimeout(stallTimerRef.current);
    stallTimerRef.current = window.setTimeout(() => {
      void transitionToLoop();
    }, STALL_TIMEOUT_MS);
  }, [transitionToLoop]);

  const startExperience = useCallback(async () => {
    if (statusRef.current !== "idle" || hasLeftIntroRef.current) return;

    if (prefersReducedMotion) {
      enterWithoutVideo();
      return;
    }

    const introVideo = introVideoRef.current;

    if (!introVideo) {
      void transitionToLoop();
      return;
    }

    try {
      introVideo.muted = isMuted;
      introVideo.volume = 1;

      await introVideo.play();

      // The user may have skipped while play() was resolving.
      if (hasLeftIntroRef.current) return;

      updateStatus("playing");
      armStallWatchdog();
    } catch (error) {
      console.warn("Unable to start intro video:", error);
      void transitionToLoop();
    }
  }, [
    prefersReducedMotion,
    isMuted,
    enterWithoutVideo,
    transitionToLoop,
    armStallWatchdog,
    updateStatus,
  ]);

  // One skip action for the entry link, the Skip button, and Escape.
  const skip = useCallback(() => {
    if (prefersReducedMotion) {
      enterWithoutVideo();
      return;
    }

    // Skipping from the entry screen should not suddenly play audio.
    if (statusRef.current === "idle" && loopVideoRef.current) {
      loopVideoRef.current.muted = true;
    }

    void transitionToLoop();
  }, [prefersReducedMotion, enterWithoutVideo, transitionToLoop]);

  const toggleMute = useCallback(() => setIsMuted((prev) => !prev), []);

  // Keep both videos in sync with the mute state.
  useEffect(() => {
    if (introVideoRef.current) introVideoRef.current.muted = isMuted;
    if (loopVideoRef.current) loopVideoRef.current.muted = isMuted;
  }, [isMuted]);

  // Play/pause the background loop based on visibility, and never play it
  // for reduced motion or after a failure.
  useEffect(() => {
    const section = sectionRef.current;
    const loopVideo = loopVideoRef.current;

    if (!section || !loopVideo || status !== "completed") return;

    if (prefersReducedMotion || hasLoopFailed) {
      loopVideo.pause();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void loopVideo.play().catch((error) => {
            console.warn("Background playback failed:", error);
          });
        } else {
          loopVideo.pause();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      loopVideo.pause();
    };
  }, [status, prefersReducedMotion, hasLoopFailed, sectionRef]);

  // -------------------- VIDEO EVENT HANDLERS --------------------
  const introVideoHandlers = {
    onEnded: () => void transitionToLoop(),
    onTimeUpdate: status === "playing" ? armStallWatchdog : undefined,
    onError: () => {
      console.warn("Intro video failed to load.");
      // Before the click, play() rejects and startExperience handles it.
      if (statusRef.current !== "idle") void transitionToLoop();
    },
  };

  const loopVideoHandlers = {
    onEnded: async () => {
      const loopVideo = loopVideoRef.current;
      if (!loopVideo || prefersReducedMotion) return;

      try {
        loopVideo.currentTime = LOOP_START_TIME;
        await loopVideo.play();
      } catch (error) {
        console.warn("Unable to restart looping video:", error);
      }
    },

    // Mute near the end so the intro audio doesn't repeat on later loops.
    onTimeUpdate: () => {
      const loopVideo = loopVideoRef.current;

      if (!loopVideo || hasPlayedLoopAudioRef.current) return;

      if (
        loopVideo.duration &&
        loopVideo.currentTime >= loopVideo.duration - 0.2
      ) {
        loopVideo.muted = true;
        hasPlayedLoopAudioRef.current = true;
      }
    },

    onTransitionEnd: (event: TransitionEvent<HTMLVideoElement>) => {
      if (
        event.target !== event.currentTarget ||
        statusRef.current !== "transitioning"
      ) {
        return;
      }
      finish();
    },

    onError: () => {
      console.warn("Loop video failed to load.");
      setHasLoopFailed(true);

      // If we're already past the intro, there's nothing left to wait for.
      if (hasLeftIntroRef.current) finish();
    },
  };

  return {
    status,
    isMuted,
    introVideoRef,
    loopVideoRef,
    startExperience,
    skip,
    toggleMute,
    introVideoHandlers,
    loopVideoHandlers,
  };
}

export default useIntroPlayback;
