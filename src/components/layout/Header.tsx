import { ChevronDown, Menu, Search, ShoppingBag, Truck, User, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import Logo from "@/components/common/Logo";
import { features } from "@/config/commerce";
import { nav } from "@/config/site";
import { useCart } from "@/hooks/useCart";
import { cn } from "@/utils/format";
import MobileMenu from "./MobileMenu";

const categories = [
  { label: "All products", to: "/shop" },
  { label: "Nuts", to: "/shop/nuts" },
  { label: "Dry Fruits", to: "/shop/dry-fruits" },
  { label: "Seeds", to: "/shop/seeds" },
];

const iconButton = "relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full text-cream transition hover:bg-cream/12";

/** Sticky header: logo, navigation, search, account and cart. */
export default function Header() {
  const { count } = useCart();
  const navigate = useNavigate();
  const { pathname, search: queryString } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  // Close the panels whenever the visitor goes to another page.
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname, queryString]);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "relative whitespace-nowrap py-2 text-[0.92rem] font-semibold transition-colors hover:text-gold-light",
      isActive ? "text-gold-light after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[3px] after:rounded-full after:bg-gold" : "text-cream/90",
    );

  return (
    <header className={cn("sticky top-0 z-50 border-b border-gold/25 bg-forest/95 text-cream backdrop-blur-md transition-shadow", scrolled && "shadow-card")}>
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-4">
        <Link to="/" aria-label="PearlNuts home" className="shrink-0">
          <Logo className="h-[3.1rem] w-auto sm:h-14" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-5 min-[1200px]:flex min-[1360px]:gap-8">
          {nav.main.map((item) =>
            item.label === "Buy Now" ? (
              <div key={item.label} className="group relative">
                <NavLink to={item.to} end className={(s) => cn(linkClass(s), "inline-flex items-center gap-1")}>
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5 transition group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden="true" />
                </NavLink>
                <div className="invisible absolute left-1/2 top-full z-10 w-52 -translate-x-1/2 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <ul className="rounded-2xl border border-line bg-white p-2 shadow-lift">
                    {categories.map((c) => (
                      <li key={c.to}>
                        <Link to={c.to} className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink hover:bg-forest/8 hover:text-forest">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <NavLink key={item.label} to={item.to} end={item.to === "/"} className={item.to.includes("?") ? () => linkClass({ isActive: false }) : linkClass}>
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="flex items-center gap-0.5">
          <button type="button" className={iconButton} onClick={() => setSearchOpen((o) => !o)} aria-label={searchOpen ? "Close search" : "Open search"} aria-expanded={searchOpen}>
            {searchOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Search className="h-5 w-5" aria-hidden="true" />}
          </button>
          <Link to="/track" className={cn(iconButton, "hidden sm:flex")} aria-label="Track order">
            <Truck className="h-5 w-5" aria-hidden="true" />
          </Link>
          {features.accountIcon && (
            <Link to="/account" className={cn(iconButton, "hidden sm:flex")} aria-label="My account">
              <User className="h-5 w-5" aria-hidden="true" />
            </Link>
          )}
          <Link to="/cart" className={iconButton} aria-label={`Shopping cart, ${count} ${count === 1 ? "item" : "items"}`}>
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            <span
              aria-hidden="true"
              className={cn(
                "absolute right-0.5 top-0.5 flex h-[1.15rem] min-w-[1.15rem] items-center justify-center rounded-full bg-gold px-1 text-[0.65rem] font-bold text-forest-dark transition",
                count === 0 && "scale-90 bg-forest/15 text-forest",
              )}
            >
              {count}
            </span>
          </Link>
          <button type="button" className={cn(iconButton, "min-[1200px]:hidden")} onClick={() => setMenuOpen(true)} aria-label="Open menu" aria-expanded={menuOpen}>
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-cream/10 bg-forest-dark">
          <form role="search" onSubmit={submitSearch} className="container-x flex gap-3 py-3">
            <label htmlFor="site-search" className="sr-only">
              Search products
            </label>
            <input
              id="site-search"
              ref={searchRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search almonds, dates, chia seeds..."
              className="h-12 w-full rounded-full border border-line bg-white px-5 text-base outline-none focus:border-forest"
            />
            <button type="submit" className="gold-gradient h-12 shrink-0 rounded-full px-6 font-semibold text-forest-dark">
              Search
            </button>
          </form>
        </div>
      )}

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
