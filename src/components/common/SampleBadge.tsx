import { BASE_DATA_SOURCE } from "@/config/commerce";
import { dataSource } from "@/services/wishApi";
import { cn } from "@/utils/format";

/**
 * Marks content that is sample data. It disappears by itself once the store is connected,
 * so nobody has to remember to remove the labels.
 */
export default function SampleBadge({ children = "Sample data", className }: { children?: string; className?: string }) {
  if (BASE_DATA_SOURCE !== "sample" || dataSource() === "live") return null;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-dashed border-berry/50 bg-berry/5 px-2 py-0.5 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-berry",
        className,
      )}
    >
      {children}
    </span>
  );
}
