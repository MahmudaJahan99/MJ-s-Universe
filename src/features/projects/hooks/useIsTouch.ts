import { useSyncExternalStore } from "react";

const QUERY = "(hover: none)";

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

const getSnapshot = () => window.matchMedia(QUERY).matches;

export const useIsTouch = () =>
  useSyncExternalStore(subscribe, getSnapshot, () => false);
