import { Route, Routes } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import AboutPage from "@/pages/AboutPage";
import AccountPage from "@/pages/AccountPage";
import CartPage from "@/pages/CartPage";
import CheckoutPage from "@/pages/CheckoutPage";
import CombosPage from "@/pages/CombosPage";
import ContactPage from "@/pages/ContactPage";
import HomePage from "@/pages/HomePage";
import LuckyDrawPage from "@/pages/LuckyDrawPage";
import NotFoundPage from "@/pages/NotFoundPage";
import PolicyPage from "@/pages/PolicyPage";
import ProductPage from "@/pages/ProductPage";
import ShopPage from "@/pages/ShopPage";
import TrackPage from "@/pages/TrackPage";

/** All pages. The router itself (browser or hash) is chosen in main.tsx. */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="shop" element={<ShopPage />} />
        <Route path="shop/:category" element={<ShopPage />} />
        <Route path="product/:slug" element={<ProductPage />} />
        <Route path="combos" element={<CombosPage />} />
        <Route path="lucky-draw" element={<LuckyDrawPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="policies/:slug" element={<PolicyPage />} />
        <Route path="track" element={<TrackPage />} />
        <Route path="account" element={<AccountPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
