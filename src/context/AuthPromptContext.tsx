import { createContext, useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import AuthDialog from "@/components/auth/AuthDialog";
import type { AuthTab } from "@/components/auth/AuthPanel";
import { useCart } from "@/hooks/useCart";

const GUEST_KEY = "pearlnuts-guest-ok";

const readGuestChoice = (): boolean => {
  try {
    return sessionStorage.getItem(GUEST_KEY) === "1";
  } catch {
    return false;
  }
};
const saveGuestChoice = () => {
  try {
    sessionStorage.setItem(GUEST_KEY, "1");
  } catch {
    /* private mode: the prompt simply shows again next time */
  }
};

export interface AuthPromptValue {
  /**
   * Runs `action` straight away when the visitor has already chosen "guest" this visit (or already has items in
   * the cart). Otherwise opens the Sign in / Sign up prompt and runs `action` only if they continue as a guest.
   * Closing the prompt cancels the action.
   */
  requireChoice: (action: () => void) => void;
  /** Opens the prompt without anything waiting on it. */
  open: (tab?: AuthTab) => void;
}

export const AuthPromptContext = createContext<AuthPromptValue | null>(null);

/** Must sit inside <CartProvider>: the prompt is skipped once the cart already has something in it. */
export function AuthPromptProvider({ children }: { children: ReactNode }) {
  const { lines, ready } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [tab, setTab] = useState<AuthTab>("signin");
  const [canGuest, setCanGuest] = useState(true);
  const pending = useRef<(() => void) | null>(null);
  /** The button that opened the prompt, so focus can go back to it. Read before the dialog moves focus. */
  const trigger = useRef<HTMLElement | null>(null);
  const rememberTrigger = () => {
    trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  };
  const cartHasItems = useRef(false);
  cartHasItems.current = ready && lines.length > 0;

  const requireChoice = useCallback((action: () => void) => {
    if (readGuestChoice() || cartHasItems.current) {
      action();
      return;
    }
    rememberTrigger();
    pending.current = action;
    setCanGuest(true);
    setTab("signin");
    setIsOpen(true);
  }, []);

  const open = useCallback((next: AuthTab = "signin") => {
    rememberTrigger();
    pending.current = null;
    setCanGuest(false);
    setTab(next);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    pending.current = null;
    setIsOpen(false);
  }, []);

  const continueAsGuest = useCallback(() => {
    saveGuestChoice();
    const action = pending.current;
    pending.current = null;
    setIsOpen(false);
    action?.();
  }, []);

  // Never leave an action waiting if the provider goes away.
  useEffect(
    () => () => {
      pending.current = null;
    },
    [],
  );

  const value = useMemo<AuthPromptValue>(() => ({ requireChoice, open }), [requireChoice, open]);

  return (
    <AuthPromptContext.Provider value={value}>
      {children}
      <AuthDialog open={isOpen} initialTab={tab} returnFocusRef={trigger} onClose={close} onGuest={canGuest ? continueAsGuest : undefined} />
    </AuthPromptContext.Provider>
  );
}
