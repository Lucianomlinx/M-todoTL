import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
}

export function Eyebrow({ index, children, className }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold-400",
        className
      )}
    >
      {index && <span className="font-display text-base normal-case tracking-normal text-gold-300/80">{index}</span>}
      <span className="h-px w-8 gold-rule" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  className,
  titleClassName,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={cn("max-w-3xl", centered && "mx-auto text-center", className)}>
      <Reveal>
        <Eyebrow index={index} className={cn(centered && "justify-center")}>
          {eyebrow}
        </Eyebrow>
      </Reveal>
      <Reveal delay={80}>
        <h2
          className={cn(
            "mt-6 text-balance text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-sand-50 sm:text-5xl lg:text-[3.5rem]",
            titleClassName
          )}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={160}>
          <div className="mt-6 space-y-4 text-pretty text-lg leading-relaxed text-sand-400">{description}</div>
        </Reveal>
      )}
    </div>
  );
}
