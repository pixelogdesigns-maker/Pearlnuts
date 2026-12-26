import { useContext, useMemo } from "react";
import { ToastContext } from "@/context/ToastContext";
import type { Toast } from "@/context/ToastContext";

export function useToastState() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToastState must be used inside <ToastProvider>");
  return ctx;
}

/** `const toast = useToast(); toast.success("Saved")` */
export function useToast() {
  const { show } = useToastState();
  return useMemo(
    () => ({
      success: (message: string, action?: Toast["action"]) => show("success", message, action),
      error: (message: string, action?: Toast["action"]) => show("error", message, action),
      info: (message: string, action?: Toast["action"]) => show("info", message, action),
    }),
    [show],
  );
}
