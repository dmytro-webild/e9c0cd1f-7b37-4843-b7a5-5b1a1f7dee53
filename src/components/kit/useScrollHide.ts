import { useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";

export default function useScrollHide(enabled = true, after = 120) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => {
    if (!enabled) return;
    const prev = scrollY.getPrevious() ?? y;
    if (y > after && y > prev + 2) setHidden(true);
    else if (y < prev - 2 || y <= after) setHidden(false);
  });
  return enabled && hidden;
}
