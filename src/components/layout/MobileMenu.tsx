import { ChevronRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { NavLink } from "react-router-dom";
import Logo from "@/components/common/Logo";
import { nav } from "@/config/site";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

const categories = [
  { label: "Nuts", to: "/shop/nuts" },
  { label: "Dry Fruits", to: "/shop/dry-fruits" },
  { label: "Seeds", to: "/shop/seeds" },
];

/** Slide-in navigation for phones and tablets. */
export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Rendered in <body>: the header has a blur filter, which would otherwise trap a "fixed" menu inside the header's box.
  return createPortal(
    <div className={`fixed inset-0 z-[60] overflow-hidden min-[1200px]:hidden ${open ? "" : "pointer-events-none"}`} aria-hidden={!open} inert={!open}>
      <div onClick={onClose} className={`absolute inset-0 bg-forest-dark/60 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Main menu"
        className={`absolute right-0 top-0 flex h-full w-[min(88vw,22rem)] flex-col overflow-y-auto bg-cream shadow-lift transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-gold/25 bg-forest px-5 py-3 text-cream">
          <Logo className="h-12 w-auto" />
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close menu" className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/35">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 px-3 py-4">
          <ul>
            {nav.main.map((item) => (
              <li key={item.label}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-4 py-3.5 text-[1.05rem] font-semibold ${isActive && item.to === "/" ? "bg-forest/8 text-forest" : "text-ink hover:bg-forest/6"}`
                  }
                >
                  {item.label}
                  <ChevronRight className="h-4 w-4 text-muted" aria-hidden="true" />
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink to="/track" onClick={onClose} className="flex items-center justify-between rounded-xl px-4 py-3.5 text-[1.05rem] font-semibold text-ink hover:bg-forest/6">
                Track Order
                <ChevronRight className="h-4 w-4 text-muted" aria-hidden="true" />
              </NavLink>
            </li>
          </ul>
          <p className="mt-5 px-4 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-gold-dark">Shop by category</p>
          <ul className="mt-1">
            {categories.map((c) => (
              <li key={c.to}>
                <NavLink to={c.to} onClick={onClose} className="block rounded-xl px-4 py-2.5 text-ink/80 hover:bg-forest/6">
                  {c.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-line px-5 pt-5">
          <NavLink to="/account" onClick={onClose} className="flex h-12 items-center justify-center rounded-full border-2 border-forest font-semibold text-forest">
            Sign in / Sign up
          </NavLink>
        </div>
      </aside>
    </div>,
    document.body,
  );
}
