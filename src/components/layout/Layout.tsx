import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import ToastViewport from "@/components/common/ToastViewport";
import Footer from "./Footer";
import Header from "./Header";

/** Shared frame for every page: header, page, footer and toasts. (WhatsApp is in the footer only: there is no floating button.) */
export default function Layout() {
  const { pathname } = useLocation();

  // Start each new page at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:font-semibold focus:text-forest-dark"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <Footer />
      <ToastViewport />
    </div>
  );
}
