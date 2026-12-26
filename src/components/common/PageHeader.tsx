import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/utils/format";
import { LeafCorner } from "./Decor";

export interface Crumb {
  label: string;
  to?: string;
}

interface Props {
  title: string;
  intro?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
  /** A slim band (title on the left, intro on the right) for pages that should fit on one screen. */
  compact?: boolean;
}

/** Green title band at the top of inner pages, with breadcrumbs. */
export default function PageHeader({ title, intro, crumbs, children, compact = false }: Props) {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(900px_300px_at_85%_0%,rgb(217_169_40/0.22),transparent_60%),linear-gradient(135deg,#092b20,#123d2c)] text-cream">
      <LeafCorner className="-right-6 -top-4 hidden scale-125 opacity-60 sm:block" />
      <div className={cn("container-x relative", compact ? "py-4 lg:flex lg:items-end lg:justify-between lg:gap-8 lg:py-3" : "py-10 sm:py-14")}>
        <div>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-cream/75">
              {crumbs.map((c, i) => (
                <li key={`${c.label}-${i}`} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />}
                  {c.to ? (
                    <Link to={c.to} className="hover:text-gold-light hover:underline">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="font-semibold text-gold-light">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className={cn("font-semibold tracking-tight", compact ? "mt-1.5 text-3xl sm:text-4xl" : "mt-4 text-4xl sm:text-5xl")}>{title}</h1>
        </div>
        {intro && <p className={cn("text-cream/80", compact ? "mt-1 max-w-xl text-base lg:mt-0 lg:pb-1 lg:text-lg" : "mt-3 max-w-2xl text-lg")}>{intro}</p>}
        {children}
      </div>
    </section>
  );
}
