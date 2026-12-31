import { useEffect, type RefObject } from "react";

/** How light a colour is and how much it covers, both 0 to 1. */
const lightness = (color: string): [number, number] => {
  const n = color.match(/-?[\d.]+/g)?.map(Number) ?? [];
  if (n.length < 3) return [0, 0];
  const light = /^ok(lab|lch)/.test(color) ? n[0] : (0.2126 * n[0] + 0.7152 * n[1] + 0.0722 * n[2]) / (color.startsWith("color(") ? 1 : 255);
  return [light, n[3] ?? 1];
};

/** Marks the element with `data-over-photo` while a picture, video or canvas lies right under its middle, or a mid grey: inverted against that it can't be seen. */
const useOverPhoto = (ref: RefObject<HTMLElement | null>, on = true) => {
  useEffect(() => {
    if (!on) return;
    let frame = 0;
    const check = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.bottom <= 0) return;
      let photo = false;
      let light = 0;
      let open = 1;
      for (const hit of document.elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2)) {
        if (el.contains(hit)) continue;
        const style = getComputedStyle(hit);
        photo = /^(IMG|VIDEO|CANVAS)$/.test(hit.tagName) || style.backgroundImage.includes("url(");
        if (photo) break;
        const [l, cover] = lightness(style.backgroundColor);
        light += open * cover * l;
        open *= 1 - cover;
        if (open < 0.05) break;
      }
      if (!photo) photo = light > 0.25 && light < 0.68;
      el.toggleAttribute("data-over-photo", photo);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    // Intros and loaders change what lies under it without any scrolling.
    const timer = window.setInterval(schedule, 500);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(timer);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ref, on]);
};

export default useOverPhoto;
