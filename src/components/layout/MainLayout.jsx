import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CartDrawer from "../cart/CartDrawer";
import QuickViewModal from "../products/QuickViewModal";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "auto" }); }, [pathname]);
  return null;
}

export default function MainLayout() {
  const [cartOpen, setCartOpen] = useState(false);
  return (
    <div className="min-h-screen bg-bg text-foreground flex flex-col">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-surface focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg">Skip to content</a>
      <ScrollToTop />
      <Navbar onOpenCart={() => setCartOpen(true)} />
      <main id="main-content" className="flex-1"><Outlet context={{ openCart: () => setCartOpen(true) }} /></main>
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <QuickViewModal />
    </div>
  );
}
