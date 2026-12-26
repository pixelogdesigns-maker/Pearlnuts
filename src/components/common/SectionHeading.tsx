import type { ReactNode } from "react";
import { cn } from "@/utils/format";

/** A pill label above a serif heading, used at the top of every home section. */
export default function SectionHeading({
  label,
  title,
  intro,
  tone = "light",
  align = "center",
  extra,
  className,
  labelClassName,
  titleClassName,
  maxWidthClassName = "max-w-2xl",
}: {
  label?: string;
  title: ReactNode;
  intro?: ReactNode;
  /** "light" = on a light background, "dark" = on a dark green background. */
  tone?: "light" | "dark";
  align?: "center" | "left";
  /** Small content next to the heading, e.g. a sample-data badge. */
  extra?: ReactNode;
  className?: string;
  /** Extra classes for the pill label and the heading, e.g. to animate them. */
  labelClassName?: string;
  titleClassName?: string;
  /** How wide the heading block may get before the title wraps. */
  maxWidthClassName?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={cn(maxWidthClassName, align === "center" && "mx-auto text-center", className)}>
      {label && (
        <span
          className={cn(
            "inline-flex items-center gap-2 rounded-full px-5 py-2 text-[0.72rem] font-bold uppercase tracking-[0.16em]",
            dark ? "bg-gold/15 text-gold-light ring-1 ring-gold/40" : "bg-forest text-gold-light",
            labelClassName,
          )}
        >
          {label}
        </span>
      )}
      <h2 className={cn("mt-4 text-[2rem] font-semibold leading-[1.1] tracking-tight sm:text-[2.6rem]", dark ? "text-cream" : "text-forest", titleClassName)}>{title}</h2>
      {intro && <p className={cn("mt-3 text-base leading-relaxed sm:text-lg", dark ? "text-cream/80" : "text-muted")}>{intro}</p>}
      {extra && <div className="mt-3">{extra}</div>}
    </div>
  );
}
