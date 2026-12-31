"use client";

import { useId, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { motion } from "motion/react";

const CLEAR = 48;

const LoaderSpin = ({ className = "", around }: { className?: string; around?: RefObject<Element | null> }) => {
  const id = useId();
  const self = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ x: number; y: number; d: number } | null>(null);

  useLayoutEffect(() => {
    const el = around?.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      const p = (self.current?.offsetParent ?? document.body).getBoundingClientRect();
      setBox({ x: r.left + r.width / 2 - p.left, y: r.top + r.height / 2 - p.top, d: Math.hypot(r.width, r.height) + CLEAR * 2 });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [around]);

  return (
    <motion.div
      ref={self}
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      style={box ? { left: box.x, top: box.y, width: box.d } : undefined}
      className={`pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(80vw,24rem)] -translate-x-1/2 -translate-y-1/2 ${className}`}
    >
      <svg viewBox="0 0 363 363" fill="none" className="size-full animate-spin [animation-duration:4s] motion-reduce:animate-none">
        <defs>
          <linearGradient id={id} x1="209.456" y1="333.472" x2="48.035" y2="333.472" gradientUnits="userSpaceOnUse">
            <stop stopColor="currentColor" stopOpacity="0" />
            <stop offset="1" stopColor="currentColor" />
          </linearGradient>
        </defs>
        <circle cx="181.5" cy="181.5" r="181" stroke="currentColor" strokeOpacity="0.15" vectorEffect="non-scaling-stroke" />
        <path d="M209.456 360.864C179.949 365.44 149.771 362.637 121.608 352.706C93.4442 342.775 68.1699 326.024 48.0352 303.944" stroke={`url(#${id})`} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
    </motion.div>
  );
};

export default LoaderSpin;
