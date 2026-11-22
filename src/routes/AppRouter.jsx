import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";

const Home = lazy(() => import("../pages/home/HomePage"));
const Shop = lazy(() => import("../pages/shop/ShopPage"));
const Category = lazy(() => import("../pages/shop/CategoryPage"));
const SearchPage = lazy(() => import("../pages/shop/SearchPage"));
const ProductDetails = lazy(() => import("../pages/product/ProductDetailsPage"));
const Wishlist = lazy(() => import("../pages/cart/WishlistPage"));
const Cart = lazy(() => import("../pages/cart/CartPage"));
const Checkout = lazy(() => import("../pages/checkout/CheckoutPage"));
const OrderSuccess = lazy(() => import("../pages/checkout/OrderSuccessPage"));
const Login = lazy(() => import("../pages/auth/LoginPage"));
const Register = lazy(() => import("../pages/auth/RegisterPage"));
const Forgot = lazy(() => import("../pages/auth/ForgotPasswordPage"));
const Account = lazy(() => import("../pages/account/AccountDashboardPage"));
const Profile = lazy(() => import("../pages/account/ProfilePage"));
const Orders = lazy(() => import("../pages/account/OrdersPage"));
const OrderDetails = lazy(() => import("../pages/account/OrderDetailsPage"));
const Addresses = lazy(() => import("../pages/account/AddressesPage"));
const Settings = lazy(() => import("../pages/account/SettingsPage"));
const About = lazy(() => import("../pages/information/AboutPage"));
const Contact = lazy(() => import("../pages/information/ContactPage"));
const FAQ = lazy(() => import("../pages/information/FaqPage"));
const NotFound = lazy(() => import("../pages/information/NotFoundPage"));

const Fallback = () => <div className="container-app py-20"><div className="skeleton h-10 w-48 mb-6"/><div className="grid md:grid-cols-3 gap-6">{[1,2,3].map(i=><div key={i} className="skeleton h-72"/>)}</div></div>;
const s = (C) => <Suspense fallback={<Fallback/>}><C/></Suspense>;

const router = createBrowserRouter([
  { element: <MainLayout />, children: [
    { path: "/", element: s(Home) },
    { path: "/shop", element: s(Shop) },
    { path: "/category/:slug", element: s(Category) },
    { path: "/search", element: s(SearchPage) },
    { path: "/product/:id", element: s(ProductDetails) },
    { path: "/wishlist", element: s(Wishlist) },
    { path: "/cart", element: s(Cart) },
    { path: "/checkout", element: s(Checkout) },
    { path: "/order-success", element: s(OrderSuccess) },
    { path: "/login", element: s(Login) },
    { path: "/register", element: s(Register) },
    { path: "/forgot-password", element: s(Forgot) },
    { path: "/account", element: s(Account) },
    { path: "/account/profile", element: s(Profile) },
    { path: "/account/orders", element: s(Orders) },
    { path: "/account/orders/:id", element: s(OrderDetails) },
    { path: "/account/addresses", element: s(Addresses) },
    { path: "/account/settings", element: s(Settings) },
    { path: "/about", element: s(About) },
    { path: "/contact", element: s(Contact) },
    { path: "/faq", element: s(FAQ) },
    { path: "*", element: s(NotFound) },
  ]}
]);

export default function AppRouter() { return <RouterProvider router={router} />; }
