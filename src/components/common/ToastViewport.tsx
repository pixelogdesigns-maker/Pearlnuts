import { CircleAlert, CircleCheck, Info, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useToastState } from "@/hooks/useToast";
import type { ToastKind } from "@/context/ToastContext";
import { cn } from "@/utils/format";

const styles: Record<ToastKind, { box: string; icon: typeof Info }> = {
  success: { box: "border-forest/20 bg-forest text-cream", icon: CircleCheck },
  error: { box: "border-berry/30 bg-berry text-white", icon: CircleAlert },
  info: { box: "border-line bg-white text-ink", icon: Info },
};

/** Renders the toast notifications. Sits bottom-centre on phones and bottom-left on larger screens. */
export default function ToastViewport() {
  const { toasts, dismiss } = useToastState();
  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed inset-x-3 bottom-24 z-[70] flex flex-col items-center gap-2 sm:inset-x-auto sm:bottom-6 sm:left-6 sm:items-start"
    >
      {toasts.map((t) => {
        const { box, icon: Icon } = styles[t.kind];
        return (
          <div
            key={t.id}
            role={t.kind === "error" ? "alert" : "status"}
            className={cn("pointer-events-auto flex w-full max-w-sm animate-toast-in items-start gap-3 rounded-2xl border px-4 py-3 shadow-lift", box)}
          >
            <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <p className="flex-1 text-sm font-medium leading-snug">
              {t.message}
              {t.action && (
                <Link to={t.action.to} onClick={() => dismiss(t.id)} className="ml-2 whitespace-nowrap font-bold underline underline-offset-4">
                  {t.action.label}
                </Link>
              )}
            </p>
            <button type="button" onClick={() => dismiss(t.id)} aria-label="Dismiss notification" className="-m-1 rounded-full p-1 opacity-80 hover:opacity-100">
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
