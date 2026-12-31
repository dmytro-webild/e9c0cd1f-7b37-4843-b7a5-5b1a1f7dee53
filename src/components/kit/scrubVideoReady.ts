import { afterHold } from "@/components/kit/mediaGate";

export const scrubVideoReady = (maxMs = 12000) =>
  new Promise<void>((resolve) => {
    const done = () => afterHold(resolve);
    const video = document.querySelector<HTMLVideoElement>("video[data-scrub-video]");
    if (!video || video.error || video.readyState >= 2) {
      done();
      return;
    }
    const settle = () => {
      window.clearTimeout(timer);
      video.removeEventListener("loadeddata", settle);
      video.removeEventListener("error", settle);
      done();
    };
    const timer = window.setTimeout(settle, maxMs);
    video.addEventListener("loadeddata", settle);
    video.addEventListener("error", settle);
  });
