import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

const STORAGE_KEY = "pearlnuts-wishlist-v1";

export interface WishlistContextValue {
  slugs: string[];
  has: (slug: string) => boolean;
  /** Returns true when the product is now in the wishlist. */
  toggle: (slug: string) => boolean;
}

export const WishlistContext = createContext<WishlistContextValue | null>(null);

/** Saved in this browser only. TODO(wish): sync with the member's wishlist once login is connected. */
export function WishlistProvider({ children }: { children: ReactNode }) {
  const [slugs, setSlugs] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) setSlugs(parsed.filter((s): s is string => typeof s === "string"));
    } catch {
      // Ignore unreadable data and start empty.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(slugs));
    } catch {
      // Storage unavailable: the wishlist works for this visit only.
    }
  }, [slugs, ready]);

  const has = useCallback((slug: string) => slugs.includes(slug), [slugs]);
  const toggle = useCallback(
    (slug: string) => {
      const adding = !slugs.includes(slug);
      setSlugs((list) => (adding ? [...list, slug] : list.filter((s) => s !== slug)));
      return adding;
    },
    [slugs],
  );

  const value = useMemo(() => ({ slugs, has, toggle }), [slugs, has, toggle]);
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}
