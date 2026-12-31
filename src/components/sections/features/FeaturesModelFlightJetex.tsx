import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { modelChapter, onFloor, type ModelPose } from "@/components/kit/modelPoseMedia";
import JetexTitle from "@/components/kit/JetexTitleMedia";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FlightItem = { label?: string; title: string; serif?: string; description?: string; note?: string; pose: ModelPose; side?: "left" | "right" };

type FeaturesModelFlightJetexProps = { items: FlightItem[]; ariaLabel?: string; className?: string };

const pad = (n: number) => String(n).padStart(2, "0");

const FeaturesModelFlightJetex = ({ items, ariaLabel = "Why fly with us", className }: FeaturesModelFlightJetexProps) => {
  const reduce = useReducedMotion() ?? false;
  return (
    <section aria-label={ariaLabel} data-scene className={cn("w-full overflow-x-clip", className)}>
      {items.map((item, i) => (
        <div key={item.title} {...modelChapter(reduce ? undefined : onFloor(item.pose))} className="relative mx-auto flex w-[min(var(--container),82rem)] flex-col items-stretch justify-center gap-6 py-10 lg:h-[92svh] lg:flex-row lg:items-center lg:justify-start lg:gap-0 lg:py-0">
          <div aria-hidden="true" data-model-anchor="" className={cn("relative h-[40svh] w-full flex-none lg:absolute lg:inset-y-[14%] lg:h-auto lg:w-[50%]", item.side === "right" ? "lg:left-0 lg:right-auto" : "lg:left-auto lg:right-0")} />
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.02, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className={cn("relative z-20 w-full text-center lg:w-[40%] lg:text-left xl:w-[36%]", item.side === "right" && "lg:ml-auto")}
          >
            <div className="flex flex-col items-center lg:items-start">
              <div className="flex items-center gap-3">
                <div aria-hidden="true" className="h-px w-10 bg-foreground/40" />
                <p className="text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">
                  {pad(i + 1)}
                  {item.label ? ` · ${item.label}` : ""}
                </p>
              </div>
              <JetexTitle heavy={item.title} serif={item.serif} className="mt-6 items-center lg:items-start lg:text-[length:min(var(--text-h1),4.8vw)]" />
              {item.description && <p className="mt-6 max-w-[24em] text-balance text-[length:var(--text-body-lg)] leading-[1.45] text-muted-foreground">{item.description}</p>}
              {item.note && <p className="mt-8 font-serif text-[length:var(--text-h3)] italic leading-none opacity-70">{item.note}</p>}
            </div>
          </motion.div>
        </div>
      ))}
    </section>
  );
};

export default FeaturesModelFlightJetex;
