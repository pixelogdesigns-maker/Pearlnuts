import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import { createPortal } from "react-dom";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import AuthPanel from "./AuthPanel";
import type { AuthTab } from "./AuthPanel";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea, select, [tabindex]:not([tabindex="-1"])';

interface Props {
  open: boolean;
  initialTab: AuthTab;
  onClose: () => void;
  /** Where focus goes when the dialog closes (the button that opened it). */
  returnFocusRef?: RefObject<HTMLElement | null>;
  /** When given, the dialog offers "Continue as guest" and the cart action waits for it. */
  onGuest?: () => void;
}

/** Sign in / Sign up dialog. Escape, the close button and a click outside all close it. Tab stays inside while it is open. */
export default function AuthDialog({
  open,
  initialTab,
  onClose,
  onGuest,
  returnFocusRef,
}: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
      ).filter((el) => el.offsetParent !== null);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      returnFocusRef?.current?.focus?.();
    };
  }, [open, onClose, returnFocusRef]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[70] overflow-y-auto">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-forest-dark/60 backdrop-blur-sm"
        aria-hidden="true"
      />
      {/* min-h-full + items-center keeps a short dialog centred and lets a tall one scroll from its top. */}
      <div
        onClick={(e) => e.target === e.currentTarget && onClose()}
        className="relative flex min-h-full items-end justify-center sm:items-center sm:p-6"
      >
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-dialog-title"
          className="relative w-full max-w-md rounded-t-[1.75rem] bg-cream p-6 shadow-lift sm:rounded-[1.75rem] sm:p-8"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-line hover:bg-forest/8"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <h2
            id="auth-dialog-title"
            className="pr-12 text-2xl font-semibold text-forest"
          >
            {onGuest ? "Sign in to continue" : "Welcome to PearlNuts"}
          </h2>
          <p className="mb-5 mt-2 text-sm leading-relaxed text-muted">
            {onGuest
              ? "Sign in or create an account for faster checkout and order tracking, or carry on as a guest and your item goes straight to the cart."
              : "Sign in or create an account for faster checkout and order tracking."}
          </p>
          <AuthPanel
            key={initialTab}
            initialTab={initialTab}
            onGuest={onGuest}
            guestLabel="Continue as guest and add to cart"
            autoFocus
          />
        </div>
      </div>
    </div>,
    document.body,
  );
}
