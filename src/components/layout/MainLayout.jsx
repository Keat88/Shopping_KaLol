import { useCallback, useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CartDrawer from "../cart/CartDrawer";
import QuickViewModal from "../Products/QuickViewModal";
import { useLanguage } from "../../i18n/LanguageContext";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "auto" }); }, [pathname]);
  return null;
}

export default function MainLayout() {
  const [cartOpen, setCartOpen] = useState(false);
  const { t } = useLanguage();
  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  return (
    <div className="flex min-h-screen flex-col bg-bg text-foreground">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:shadow-lg">{t("common.skipToContent")}</a>
      <ScrollToTop />
      <Navbar onOpenCart={openCart} />
      <main id="main-content" className="flex-1"><Outlet context={{ openCart }} /></main>
      <Footer />
      <CartDrawer open={cartOpen} onClose={closeCart} />
      <QuickViewModal />
    </div>
  );
}
