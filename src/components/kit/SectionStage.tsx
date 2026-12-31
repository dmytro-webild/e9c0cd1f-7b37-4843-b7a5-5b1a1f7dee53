"use client";
import { useEffect, useMemo, useState, type ComponentProps, type RefObject } from "react";
import { expectMedia, whenMediaReady } from "@/components/kit/mediaGate";
import { createPortal } from "react-dom";
import { useReducedMotion } from "motion/react";
import ModelStage from "./ModelStageFlight";
export type StageProps = ComponentProps<typeof ModelStage>;
export default function SectionStage({ stage, scope, box = false, flight = false, at }: { stage?: StageProps; scope: RefObject<HTMLElement | null>; box?: boolean; flight?: boolean; at?: number }) {
  const still = useReducedMotion() ?? false;
  const page = useMemo<RefObject<HTMLElement | null>>(() => ({ get current() { return scope.current?.closest("main") ?? null; } }), [scope]);
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [covered, setCovered] = useState(true);
  useState(() => stage && expectMedia());
  const [live, setLive] = useState(false);
  useEffect(() => whenMediaReady(() => setLive(true)), []);
  const [settled, setSettled] = useState(false);
  const hidden = covered || !live;
  useEffect(() => {
    if (hidden) return;
    const id = window.setTimeout(() => setSettled(true), 700);
    return () => window.clearTimeout(id);
  }, [hidden]);
  useEffect(() => {
    if (at === undefined) return;
    const id = window.setTimeout(() => setCovered(false), at * 1000);
    return () => window.clearTimeout(id);
  }, [at]);
  useEffect(() => {
    if (at !== undefined) return;
    const start = performance.now();
    const loaderUp = () => [...document.querySelectorAll<HTMLElement>(".fixed.inset-0[aria-hidden=true], .fixed.inset-0[role=status]")].some((el) => { const css = getComputedStyle(el); return Number(css.zIndex) >= 100 && css.display !== "none" && css.visibility !== "hidden" && Number(css.opacity) > 0.02; });
    const timer = window.setInterval(() => {
      if (!loaderUp() || performance.now() - start > 12000) { setCovered(false); window.clearInterval(timer); }
    }, 120);
    return () => window.clearInterval(timer);
  }, [at]);
  const fly = flight && !still;
  const on = !!stage;
  useEffect(() => {
    const main = scope.current?.closest("main");
    setHost(main ?? document.body);
    if (!main || !fly || !on) return;
    main.setAttribute("data-model-flight", "");
    return () => main.removeAttribute("data-model-flight");
  }, [scope, fly, on]);
  useEffect(() => {
    const main = scope.current?.closest("main");
    if (!main || !on || live) return;
    main.setAttribute("data-model-wait", "");
    return () => main.removeAttribute("data-model-wait");
  }, [scope, on, live]);
  if (!stage || typeof document === "undefined") return null;
  const node = <ModelStage skipIntro dpr={{ lg: 1.5, sm: 1.5 }} {...stage} glide={fly || stage.glide} scope={fly ? page : scope} box={fly ? false : box} />;
  const shown = <div style={{ opacity: hidden ? 0 : 1, transition: "opacity 0.6s ease-out" }} className={settled ? "contents" : box && !fly ? "" : "relative z-40"}>{node}</div>;
  if (fly) return host ? createPortal(shown, host) : null;
  return box ? shown : createPortal(shown, document.body);
}
