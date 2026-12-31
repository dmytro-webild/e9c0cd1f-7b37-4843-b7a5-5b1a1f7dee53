"use client";

import { useEffect, useRef, useState } from "react";
import LoaderSpin from "@/components/kit/LoaderSpin";
import { useMediaHold, useMediaPending } from "@/components/kit/mediaGate";
import { useWebildHold } from "@/components/kit/webildReady";
import { motion, useReducedMotion } from "motion/react";
import monogram from "@/components/kit/monogram";
import { scrubVideoReady } from "@/components/kit/scrubVideoReady";

type LoaderMonogramDrawMediaProps = {
  label?: string;
  onComplete?: () => void;
};

const START = 0.4;
const STROKE = 0.5;
const GAP = 0.3;
const FADE_AT = 2.2;
const FADE = 0.3;

const LoaderMonogramDrawMedia = ({ label = "Loading", onComplete }: LoaderMonogramDrawMediaProps) => {
  const reduce = useReducedMotion();
  const initials = monogram(label);
  const gap = Math.min(GAP, (FADE_AT - START - STROKE) / Math.max(initials.strokes.length, 1));
  const [done, setDone] = useState(false);
  const [fadeDelay, setFadeDelay] = useState<number | null>(null);
  const finish = useRef(onComplete);
  const mark = useRef<SVGSVGElement>(null);
  const [held, hold] = useMediaHold();
  useWebildHold(undefined, !done);
  const pending = useMediaPending();
  const [late, setLate] = useState(false);

  useEffect(() => {
    finish.current = onComplete;
  });

  useEffect(() => {
    const start = performance.now();
    let cancelled = false;
    let id = 0;
    const close = () => {
      if (cancelled) return;
      const now = (performance.now() - start) / 1000;
      const delay = Math.max(reduce ? 0 : FADE_AT - now, 0.1);
      setFadeDelay(delay);
      id = window.setTimeout(
        () => {
          setDone(true);
          finish.current?.();
        },
        (reduce ? Math.max(0.4 - now, 0) : delay + FADE) * 1000,
      );
    };
    let wait = 0;
    if (document.querySelector("video[data-scrub-video]")) {
      scrubVideoReady().then(close);
      wait = window.setTimeout(() => setLate(true), FADE_AT * 1000);
    } else if (reduce) close();
    else wait = window.setTimeout(() => hold(close), FADE_AT * 1000);
    return () => {
      cancelled = true;
      window.clearTimeout(id);
      window.clearTimeout(wait);
    };
  }, [reduce, hold]);

  if (done) return null;

  return (
    <motion.div
      role="status"
      aria-label={label}
      initial={{ opacity: 1 }}
      animate={{ opacity: reduce || fadeDelay === null ? 1 : 0 }}
      transition={{ duration: FADE, delay: fadeDelay ?? 0, ease: "easeOut" }}
      className="pointer-events-none fixed inset-0 z-[100000] flex items-center justify-center bg-background text-foreground"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(40%_35%_at_50%_50%,color-mix(in_srgb,var(--accent)_8%,transparent),transparent_75%)]" />
      <svg ref={mark} aria-hidden="true" viewBox={initials.strokes.length ? initials.viewBox : "0 0 100 100"} fill="none" className="relative h-[clamp(4rem,3rem+4vw,6.5rem)] w-auto overflow-visible">
        {initials.strokes.map(({ d, x }, i) => (
          <motion.path
            key={i}
            d={d}
            transform={`translate(${x} 0) skewX(-10)`}
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduce ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ pathLength: { duration: STROKE, delay: START + i * gap, ease: "easeOut" }, opacity: { duration: 0.01, delay: START + i * gap } }}
          />
        ))}
        {!initials.strokes.length && (
          <text x="50" y="68" textAnchor="middle" fill="currentColor" className="font-serif text-[3.5rem] italic">
            {initials.text}
          </text>
        )}
      </svg>
      {(held || pending || late) && fadeDelay === null && <LoaderSpin around={mark} />}
    </motion.div>
  );
};

export default LoaderMonogramDrawMedia;
