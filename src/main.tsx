import "@fontsource-variable/fraunces/wght.css";
import "@fontsource-variable/fraunces/wght-italic.css";
import "@fontsource-variable/plus-jakarta-sans/wght.css";
import "./index.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, HashRouter } from "react-router-dom";
import App from "./App";
import ErrorBoundary from "@/components/common/ErrorBoundary";
import { AuthPromptProvider } from "@/context/AuthPromptContext";
import { CartProvider } from "@/context/CartContext";
import { ToastProvider } from "@/context/ToastContext";
import { WishlistProvider } from "@/context/WishlistContext";

// Normal hosting uses clean URLs (BrowserRouter). A host that cannot rewrite every path to index.html
// can set VITE_ROUTER=hash to use /#/shop style links instead.
const Router = import.meta.env.VITE_ROUTER === "hash" ? HashRouter : BrowserRouter;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary>
      <Router>
        <ToastProvider>
          <WishlistProvider>
            <CartProvider>
              <AuthPromptProvider>
                <App />
              </AuthPromptProvider>
            </CartProvider>
          </WishlistProvider>
        </ToastProvider>
      </Router>
    </ErrorBoundary>
  </StrictMode>,
);
