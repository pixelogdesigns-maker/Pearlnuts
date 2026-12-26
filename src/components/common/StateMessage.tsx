import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/utils/format";

/** Empty and error states share one friendly layout. */
export default function StateMessage({
  icon: Icon,
  title,
  children,
  actions,
  tone = "neutral",
  className,
}: {
  icon: LucideIcon;
  title: string;
  children?: ReactNode;
  actions?: ReactNode;
  tone?: "neutral" | "error";
  className?: string;
}) {
  return (
    <div
      role={tone === "error" ? "alert" : undefined}
      className={cn("mx-auto flex max-w-md flex-col items-center px-4 py-14 text-center", className)}
    >
      <span
        className={cn(
          "mb-5 flex h-20 w-20 items-center justify-center rounded-full",
          tone === "error" ? "bg-berry/10 text-berry" : "bg-forest/8 text-forest",
        )}
      >
        <Icon className="h-9 w-9" strokeWidth={1.6} aria-hidden="true" />
      </span>
      <h2 className="text-2xl font-semibold text-forest sm:text-3xl">{title}</h2>
      {children && <p className="mt-3 text-muted">{children}</p>}
      {actions && <div className="mt-7 flex flex-wrap justify-center gap-3">{actions}</div>}
    </div>
  );
}
