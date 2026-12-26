import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Crumb } from "./PageHeader";

/** Light breadcrumb strip for pages whose title sits in the page body (the product page). */
export default function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-line bg-cream-2/50">
      <ol className="container-x flex flex-wrap items-center gap-1.5 py-3.5 text-sm text-muted">
        {crumbs.map((c, i) => (
          <li key={`${c.label}-${i}`} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />}
            {c.to ? (
              <Link to={c.to} className="hover:text-forest hover:underline">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-semibold text-forest">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
