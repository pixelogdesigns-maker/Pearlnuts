import { createContext, useCallback, useEffect, useMemo, useReducer, useState } from "react";
import type { ReactNode } from "react";
import type { CartLine } from "@/types";
import { clearSavedCart, loadCart, MAX_QTY, saveCart } from "@/services/cartService";

type Action =
  | { type: "load"; lines: CartLine[] }
  | { type: "add"; line: CartLine }
  | { type: "qty"; key: string; qty: number }
  | { type: "remove"; key: string }
  | { type: "clear" };

function reducer(state: CartLine[], action: Action): CartLine[] {
  switch (action.type) {
    case "load":
      return action.lines;
    case "add": {
      const existing = state.find((l) => l.key === action.line.key);
      if (existing) {
        return state.map((l) => (l.key === action.line.key ? { ...l, qty: Math.min(MAX_QTY, l.qty + action.line.qty) } : l));
      }
      return [...state, { ...action.line, qty: Math.min(MAX_QTY, action.line.qty) }];
    }
    case "qty":
      if (action.qty <= 0) return state.filter((l) => l.key !== action.key);
      return state.map((l) => (l.key === action.key ? { ...l, qty: Math.min(MAX_QTY, action.qty) } : l));
    case "remove":
      return state.filter((l) => l.key !== action.key);
    case "clear":
      return [];
  }
}

export interface CartContextValue {
  lines: CartLine[];
  /** false until the saved cart has been read back (show a loading state, not an empty cart). */
  ready: boolean;
  count: number;
  subtotal: number;
  /** Total parcel weight in grams. */
  weightGrams: number;
  addItem: (line: CartLine) => void;
  setQty: (key: string, qty: number) => void;
  removeItem: (key: string) => void;
  clear: () => void;
}

export const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, dispatch] = useReducer(reducer, []);
  const [ready, setReady] = useState(false);

  // Load the saved cart once, repriced from the current catalogue.
  useEffect(() => {
    let cancelled = false;
    void loadCart().then((saved) => {
      if (cancelled) return;
      dispatch({ type: "load", lines: saved });
      setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Save after every change, but only once the saved cart has been read (so an empty start never wipes it).
  useEffect(() => {
    if (ready) saveCart(lines);
  }, [lines, ready]);

  const addItem = useCallback((line: CartLine) => dispatch({ type: "add", line }), []);
  const setQty = useCallback((key: string, qty: number) => dispatch({ type: "qty", key, qty }), []);
  const removeItem = useCallback((key: string) => dispatch({ type: "remove", key }), []);
  const clear = useCallback(() => {
    clearSavedCart();
    dispatch({ type: "clear" });
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((n, l) => n + l.qty * l.unitPrice, 0);
    const weightGrams = lines.reduce((n, l) => n + l.qty * l.grams, 0);
    return { lines, ready, count, subtotal, weightGrams, addItem, setQty, removeItem, clear };
  }, [lines, ready, addItem, setQty, removeItem, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
