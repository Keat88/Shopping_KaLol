import { Link } from "react-router-dom";
import { CreditCard, ArrowRight } from "lucide-react";
import { categories } from "../../data/products";

const socials = [
  { label: "Instagram", href: "#", path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm11 1.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" },
  { label: "Facebook", href: "#", path: "M13 22v-8h3l1-4h-4V7.5A1.5 1.5 0 0 1 14.5 6H17V2h-2.5A5.5 5.5 0 0 0 9 7.5V10H6v4h3v8h4z" },
  { label: "X", href: "#", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
  { label: "YouTube", href: "#", path: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.5v-7l6.3 3.5-6.3 3.5z" },
];

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-surface">
      <div className="container-app py-14 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_repeat(3,1fr)_1.3fr]">
          <div>
            <Link to="/" className="font-display text-2xl font-bold tracking-tight">Shopping<span className="text-accent">.</span></Link>
            <p className="text-sm text-subtle mt-4 leading-7 max-w-sm">A considered destination for modern essentials. Curated fashion, accessories, and lifestyle pieces designed for everyday confidence.</p>
            <div className="flex items-center gap-2 mt-6">
              {socials.map((s) => <a key={s.label} href={s.href} aria-label={s.label} className="w-9 h-9 rounded-full border border-border grid place-items-center text-subtle hover:text-foreground hover:border-border-strong hover:bg-muted transition-all"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={s.path} /></svg></a>)}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold tracking-wide mb-4">Shop</h4>
            <ul className="space-y-2.5 text-sm text-subtle">
              <li><Link to="/shop" className="hover:text-foreground transition-colors">All Products</Link></li>
              {categories.slice(0, 4).map((c) => <li key={c.id}><Link to={`/category/${c.slug}`} className="hover:text-foreground transition-colors">{c.name}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold tracking-wide mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm text-subtle">
              <li><Link to="/about" className="hover:text-foreground transition-colors">About</Link></li>
              <li><Link to="/contact" className="hover:text-foreground transition-colors">Contact</Link></li>
              <li><Link to="/faq" className="hover:text-foreground transition-colors">FAQ</Link></li>
              <li><Link to="/account/orders" className="hover:text-foreground transition-colors">Order Tracking</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold tracking-wide mb-4">Account</h4>
            <ul className="space-y-2.5 text-sm text-subtle">
              <li><Link to="/account" className="hover:text-foreground transition-colors">My Account</Link></li>
              <li><Link to="/wishlist" className="hover:text-foreground transition-colors">Wishlist</Link></li>
              <li><Link to="/cart" className="hover:text-foreground transition-colors">Cart</Link></li>
              <li><a href="mailto:support@shoppinglol.com" className="hover:text-foreground transition-colors">support@shoppinglol.com</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold tracking-wide mb-4">Stay in the know</h4>
            <p className="text-sm text-subtle leading-6 mb-4">New arrivals, exclusive offers, and editorial updates. No noise.</p>
            <form onSubmit={(e) => { e.preventDefault(); e.currentTarget.reset(); }} className="flex gap-2">
              <input type="email" required aria-label="Email for newsletter" placeholder="Email address" className="input !py-2.5 !rounded-full" />
              <button className="btn btn-primary !px-4" aria-label="Subscribe"><ArrowRight size={16} /></button>
            </form>
            <div className="mt-6">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-subtle mb-2">We accept</p>
              <div className="flex flex-wrap gap-2 text-subtle">{["Visa","Mastercard","Amex","PayPal"].map((p) => <span key={p} className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-border rounded-md text-[11px] bg-bg/60"><CreditCard size={12} />{p}</span>)}</div>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-app py-5 text-xs text-subtle flex flex-col sm:flex-row gap-2 justify-between items-center">
          <p>© {new Date().getFullYear()} Shopping LOL. All rights reserved.</p>
          <p>Premium frontend demo · Ready for backend integration</p>
        </div>
      </div>
    </footer>
  );
}
