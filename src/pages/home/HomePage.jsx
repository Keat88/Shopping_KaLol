import { Link } from "react-router-dom";
import { ArrowRight, Truck, ShieldCheck, RefreshCw, Sparkles } from "lucide-react";
import ProductGrid from "../../components/products/ProductGrid";
import SectionHeading from "../../components/common/SectionHeading";
import { products, categories, testimonials } from "../../data/products";
import { useShop } from "../../context/ShopContext";
import Rating from "../../components/common/Rating";
import heroWomen from "../../assets/hero/women.png";

export default function HomePage() {
  const { recentlyViewed } = useShop();
  const featured = products.filter((p) => p.tags?.includes("featured")).slice(0, 4);
  const trending = products.filter((p) => p.tags?.includes("trending") || p.badge === "Trending").slice(0, 4);
  const arrivals = products.filter((p) => p.tags?.includes("new")).slice(0, 4);
  const recent = recentlyViewed.map((id) => products.find((p) => p.id === id)).filter(Boolean).slice(0, 4);
  return (
    <div>
      <section className="container-app pt-6 md:pt-10">
        <div className="grid lg:grid-cols-12 gap-4 md:gap-6 min-h-[560px]">
          <div className="lg:col-span-7 card-surface p-8 md:p-12 lg:p-14 flex flex-col justify-center relative overflow-hidden bg-[linear-gradient(145deg,color-mix(in_srgb,var(--color-surface)_92%,var(--color-muted)),var(--color-surface))]">
            <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-accent/10 blur-3xl" />
            <p className="eyebrow mb-4">New Season / 2026</p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[4rem] leading-[1.02] font-semibold tracking-tight max-w-2xl">Elevate the everyday with considered design.</h1>
            <p className="text-subtle mt-6 max-w-xl leading-8 text-base md:text-lg">A curated collection of premium fashion, accessories, and lifestyle essentials. Crafted for quality, built for modern living.</p>
            <div className="flex flex-wrap gap-3 mt-9">
              <Link to="/shop" className="btn btn-primary">Explore Collection <ArrowRight size={16} /></Link>
              <Link to="/about" className="btn btn-outline">Our Story</Link>
            </div>
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-border max-w-lg">
              {[["12k+", "Happy customers"], ["350+", "Curated pieces"], ["4.8★", "Average rating"]].map(([v, l]) => (
                <div key={l}><p className="text-xl md:text-2xl font-semibold tracking-tight">{v}</p><p className="text-xs md:text-sm text-subtle mt-1">{l}</p></div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 rounded-2xl overflow-hidden min-h-[340px] relative border border-border">
            <img src={heroWomen} alt="Woman wearing premium seasonal collection" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
              <p className="text-xs font-semibold uppercase tracking-[.18em] text-white/80">Featured Edit</p>
              <p className="text-2xl md:text-3xl font-display font-semibold mt-2 tracking-tight">The Modern Essential</p>
              <Link to="/category/women" className="inline-flex items-center gap-2 mt-4 text-sm font-medium text-white/90 hover:text-white transition-colors">Shop women <ArrowRight size={15} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-app py-10 md:py-12 border-b border-border">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {[[Truck, "Free shipping", "On orders over $50"], [RefreshCw, "Easy returns", "30-day return policy"], [ShieldCheck, "Secure checkout", "Protected payments"], [Sparkles, "Curated quality", "Handpicked essentials"]].map(([Icon, t, d]) => (
            <div key={t} className="flex gap-3 items-start">
              <div className="w-10 h-10 rounded-full bg-muted grid place-items-center text-foreground shrink-0"><Icon size={18} strokeWidth={1.7} /></div>
              <div><p className="font-medium text-sm">{t}</p><p className="text-xs text-subtle mt-0.5 leading-5">{d}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad container-app">
        <SectionHeading eyebrow="Collections" title="Shop by category" description="Explore thoughtfully curated collections for every part of your life." action={<Link to="/shop" className="btn btn-outline">View All</Link>} />
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
          {categories.map((c) => (
            <Link key={c.id} to={`/category/${c.slug}`} className="group relative rounded-2xl overflow-hidden border border-border/60 bg-muted aspect-[3/4]">
              <img src={c.image} alt={c.name} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <h3 className="font-semibold text-lg tracking-tight">{c.name}</h3>
                <p className="text-xs text-white/75 mt-1 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">Explore <ArrowRight size={12} /></p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-pad bg-soft/60 border-y border-border/60"><div className="container-app"><SectionHeading eyebrow="Trending" title="Most loved right now" description="Popular picks chosen by our community for style, quality, and everyday value." /><ProductGrid products={trending} /></div></section>

      <section className="section-pad container-app">
        <div className="grid lg:grid-cols-2 gap-4 md:gap-6">
          <div className="rounded-2xl border border-border p-8 md:p-10 bg-[linear-gradient(135deg,color-mix(in_srgb,var(--color-accent)_10%,var(--color-surface)),var(--color-surface))] flex flex-col justify-center min-h-[280px]">
            <p className="eyebrow mb-3">Limited Offer</p>
            <h3 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">Up to 30% off selected styles</h3>
            <p className="text-subtle mt-3 max-w-md leading-7">Refined wardrobe essentials at special seasonal prices. For a limited time only.</p>
            <div className="mt-7"><Link to="/shop" className="btn btn-primary">Shop the offer</Link></div>
          </div>
          <div className="rounded-2xl border border-border p-8 md:p-10 bg-surface flex flex-col justify-center min-h-[280px]">
            <p className="eyebrow mb-3">New Arrivals</p>
            <h3 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">Fresh finds, thoughtfully made</h3>
            <p className="text-subtle mt-3 max-w-md leading-7">Discover the latest additions across fashion and lifestyle, selected for lasting appeal.</p>
            <div className="mt-7"><Link to="/search?q=new" className="btn btn-outline">Explore new in</Link></div>
          </div>
        </div>
      </section>

      <section className="section-pad pt-0 container-app"><SectionHeading eyebrow="Best Sellers" title="Customer favorites" description="Proven essentials with exceptional ratings and reviews." action={<Link to="/shop?sort=rating" className="btn btn-outline">Browse All</Link>} /><ProductGrid products={featured} /></section>
      <section className="section-pad bg-soft/60 border-y border-border/60"><div className="container-app"><SectionHeading eyebrow="Just Arrived" title="New arrivals" description="The latest additions to our curated collection." /><ProductGrid products={arrivals} /></div></section>

      <section className="section-pad container-app">
        <SectionHeading eyebrow="Testimonials" title="Trusted by discerning shoppers" description="Real experiences from customers who value quality, design, and service." align="center" />
        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div key={t.id} className="card-surface p-7">
              <Rating value={t.rating} />
              <p className="text-subtle mt-5 leading-7 text-[15px]">“{t.text}”</p>
              <div className="flex items-center gap-3 mt-7 pt-5 border-t border-border">
                <img src={t.avatar} alt={t.name} className="w-11 h-11 rounded-full object-cover" loading="lazy" />
                <div><p className="font-medium text-sm">{t.name}</p><p className="text-xs text-subtle">{t.role}</p></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {recent.length > 0 && <section className="section-pad pt-0 container-app"><SectionHeading eyebrow="Recently Viewed" title="Pick up where you left off" /><ProductGrid products={recent} /></section>}

      <section className="container-app pb-8 md:pb-12">
        <div className="rounded-2xl border border-border bg-foreground text-bg p-8 md:p-12 lg:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-bg/60">Newsletter</p>
            <h3 className="font-display text-3xl md:text-4xl font-semibold mt-3 tracking-tight">Join the inner circle</h3>
            <p className="text-bg/70 mt-3 leading-7">Subscribe for early access to new arrivals, exclusive offers, and thoughtful style stories. 10% off your first order.</p>
          </div>
          <form className="w-full lg:w-auto flex flex-col sm:flex-row gap-3" onSubmit={(e) => { e.preventDefault(); e.currentTarget.reset(); }}>
            <input required type="email" placeholder="Enter your email" className="input sm:w-72 !bg-white/10 !border-white/15 !text-white placeholder:text-white/45 focus:!border-white/30" aria-label="Email address" />
            <button className="btn !bg-white !text-foreground hover:!bg-white/90">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
}
