import { useCallback, useEffect, useState } from "react";

let expected = 0;
let ready = false;
let timer = 0;
let floor = 0;
const waiting = new Set<() => void>();

export const afterHold = (go: () => void) => {
  const left = floor - performance.now();
  if (left > 0) window.setTimeout(go, left);
  else go();
};

export const holdMediaFor = (ms: number) => {
  floor = performance.now() + ms;
  expected += 1;
  window.setTimeout(open, ms);
};

const open = () => {
  if (ready) return;
  if (floor > performance.now()) {
    afterHold(open);
    return;
  }
  ready = true;
  window.clearTimeout(timer);
  waiting.forEach((go) => go());
  waiting.clear();
};

let heroHeld = false;
export const holdHeroForMedia = () => {
  heroHeld = true;
};
export const heroHoldsForMedia = () => heroHeld;

const FILM_WAIT = 4000;
const MODEL_WAIT = 8000;

// A film plays as far as it has loaded, so the page waits for it only briefly. A 3D model shows nothing until it is complete.
const giveUp = () => {
  if (document.querySelector("video[data-scrub-video]")) open();
  else timer = window.setTimeout(open, MODEL_WAIT - FILM_WAIT);
};

export const expectMedia = () => {
  if (ready || typeof window === "undefined") return;
  expected += 1;
  // Read by earlyImages, which holds the photos further down back while a film or model loads.
  document.documentElement.dataset.mediaLoading = "";
  if (!timer) timer = window.setTimeout(giveUp, FILM_WAIT);
};

export const mediaReady = () => {
  if (typeof window === "undefined") return;
  delete document.documentElement.dataset.mediaLoading;
  window.dispatchEvent(new Event("webild:media-loaded"));
  requestAnimationFrame(() => requestAnimationFrame(open));
};

export const whenMediaReady = (go: () => void) => {
  if (ready) go();
  else waiting.add(go);
};

export const useMediaPending = () => {
  const [pending, setPending] = useState(false);
  useEffect(() => {
    let live = true;
    const id = requestAnimationFrame(() => {
      if (!live || ready || expected === 0) return;
      setPending(true);
      waiting.add(() => live && setPending(false));
    });
    return () => {
      live = false;
      cancelAnimationFrame(id);
    };
  }, []);
  return pending;
};

export const useMediaHold = () => {
  const [held, setHeld] = useState(false);
  const hold = useCallback((go: () => void) => {
    if (expected === 0 || ready) {
      go();
      return;
    }
    setHeld(true);
    const start = performance.now();
    whenMediaReady(() =>
      window.setTimeout(() => {
        setHeld(false);
        go();
      }, Math.max(0, 1200 - (performance.now() - start))),
    );
  }, []);
  return [held, hold] as const;
};
