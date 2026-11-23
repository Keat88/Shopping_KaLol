import { Link } from "react-router-dom";
import { ArrowRight, Truck, ShieldCheck, RefreshCw, Sparkles } from "lucide-react";
import ProductGrid from "../../components/Products/ProductGrid";
import SectionHeading from "../../components/common/SectionHeading";
import Reveal from "../../components/common/Reveal";
import { products, categories, testimonials } from "../../data/products";
import { useShop } from "../../context/ShopContext";
import { useLanguage } from "../../i18n/LanguageContext";
import { useToast } from "../../context/ToastContext";
import { categoryKey, localizedTestimonial } from "../../i18n";
import { formatPrice } from "../../utils/helpers";
import { FREE_SHIPPING_THRESHOLD } from "../../utils/constants";
import Rating from "../../components/common/Rating";
import heroWomen from "../../assets/hero/women.png";

export default function HomePage() {
  const { recentlyViewed } = useShop();
  const { t, language } = useLanguage();
  const { add: toast } = useToast();
  const featured = products.filter((product) => product.tags?.includes("featured")).slice(0, 4);
  const trending = products.filter((product) => product.tags?.includes("trending") || product.badge === "Trending").slice(0, 4);
  const arrivals = products.filter((product) => product.tags?.includes("new")).slice(0, 4);
  const recent = recentlyViewed.map((id) => products.find((product) => product.id === id)).filter(Boolean).slice(0, 4);

  const localizedCategory = (slug, fallback) => {
    const key = categoryKey(slug);
    return key ? t(key) : fallback;
  };

  const benefits = [
    [Truck, t("home.benefitShipping"), t("home.benefitShippingDesc", { amount: formatPrice(FREE_SHIPPING_THRESHOLD) })],
    [RefreshCw, t("home.benefitReturns"), t("home.benefitReturnsDesc")],
    [ShieldCheck, t("home.benefitSecure"), t("home.benefitSecureDesc")],
    [Sparkles, t("home.benefitQuality"), t("home.benefitQualityDesc")],
  ];

  const subscribe = (event) => {
    event.preventDefault();
    const email = event.currentTarget.elements.email.value.trim();
    try { localStorage.setItem("subscriber", email); } catch { void 0; }
    toast(t("toast.subscribed"));
    event.currentTarget.reset();
  };

  return (
    <div>
      <section className="container-app pt-6 md:pt-10">
        <div className="grid min-h-[560px] gap-4 md:gap-6 lg:grid-cols-12">
          <Reveal className="card-surface relative flex flex-col justify-center overflow-hidden p-8 md:p-12 lg:col-span-7 lg:p-14">
            <p className="eyebrow mb-4">{t("home.eyebrow")}</p>
            <h1 className="font-display max-w-2xl text-4xl font-semibold leading-[1.02] tracking-tight sm:text-5xl lg:text-[4rem]">{t("home.heroTitle")}</h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-subtle md:text-lg">{t("home.heroDesc")}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/shop" className="btn btn-primary">{t("home.explore")} <ArrowRight size={16} /></Link>
              <Link to="/about" className="btn btn-outline">{t("home.ourStory")}</Link>
            </div>
            <div className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-8">
              {[
                ["12k+", t("home.statCustomers")],
                ["350+", t("home.statPieces")],
                ["4.8★", t("home.statRating")],
              ].map(([value, label]) => (
                <div key={label}>
                  <p className="text-xl font-semibold tracking-tight md:text-2xl">{value}</p>
                  <p className="mt-1 text-xs text-subtle md:text-sm">{label}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal className="relative min-h-[340px] overflow-hidden rounded-2xl border border-border lg:col-span-5" delay="80ms">
            <img src={heroWomen} alt={t("home.modernEssential")} width="800" height="1000" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[.18em] text-white/80">{t("home.featuredEdit")}</p>
              <p className="mt-2 font-display text-2xl font-semibold tracking-tight md:text-3xl">{t("home.modernEssential")}</p>
              <Link to="/category/women" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-white/90 transition-colors hover:text-white">{t("home.shopWomen")} <ArrowRight size={15} /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-app border-b border-border py-10 md:py-12">
        <div className="grid grid-cols-2 gap-6 md:gap-8 lg:grid-cols-4">
          {benefits.map(([Icon, title, description]) => (
            <div key={title} className="flex items-start gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-muted"><Icon size={18} strokeWidth={1.7} /></div>
              <div><p className="text-sm font-medium">{title}</p><p className="mt-0.5 text-xs leading-5 text-subtle">{description}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad container-app">
        <SectionHeading eyebrow={t("home.collectionsEyebrow")} title={t("home.collectionsTitle")} description={t("home.collectionsDesc")} action={<Link to="/shop" className="btn btn-outline">{t("common.viewAll")}</Link>} />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
          {categories.map((category) => (
            <Reveal key={category.id}>
              <Link to={`/category/${category.slug}`} className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-border/60 bg-muted">
                <img src={category.image} alt={localizedCategory(category.slug, category.name)} width="600" height="800" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="text-lg font-semibold tracking-tight">{localizedCategory(category.slug, category.name)}</h3>
                  <p className="mt-1 flex items-center gap-1 text-xs text-white/75 opacity-0 transition-opacity group-hover:opacity-100">{t("common.viewAll")} <ArrowRight size={12} /></p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-pad border-y border-border/60 bg-soft/60"><div className="container-app"><SectionHeading eyebrow={t("home.trendingEyebrow")} title={t("home.trendingTitle")} description={t("home.trendingDesc")} /><ProductGrid products={trending} /></div></section>

      <section className="section-pad container-app">
        <div className="grid gap-4 md:gap-6 lg:grid-cols-2">
          <Reveal className="flex min-h-[280px] flex-col justify-center rounded-2xl border border-border p-8 md:p-10">
            <p className="eyebrow mb-3">{t("home.promoOneEyebrow")}</p>
            <h3 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">{t("home.promoOneTitle")}</h3>
            <p className="mt-3 max-w-md leading-7 text-subtle">{t("home.promoOneDesc")}</p>
            <div className="mt-7"><Link to="/shop" className="btn btn-primary">{t("home.promoOneButton")}</Link></div>
          </Reveal>
          <Reveal className="flex min-h-[280px] flex-col justify-center rounded-2xl border border-border bg-surface p-8 md:p-10" delay="80ms">
            <p className="eyebrow mb-3">{t("home.promoTwoEyebrow")}</p>
            <h3 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">{t("home.promoTwoTitle")}</h3>
            <p className="mt-3 max-w-md leading-7 text-subtle">{t("home.promoTwoDesc")}</p>
            <div className="mt-7"><Link to="/search?q=new" className="btn btn-outline">{t("home.promoTwoButton")}</Link></div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad container-app pt-0"><SectionHeading eyebrow={t("home.bestEyebrow")} title={t("home.bestTitle")} description={t("home.bestDesc")} action={<Link to="/shop?sort=rating" className="btn btn-outline">{t("home.browseAll")}</Link>} /><ProductGrid products={featured} /></section>
      <section className="section-pad border-y border-border/60 bg-soft/60"><div className="container-app"><SectionHeading eyebrow={t("home.newEyebrow")} title={t("home.newTitle")} description={t("home.newDesc")} /><ProductGrid products={arrivals} /></div></section>

      <section className="section-pad container-app">
        <SectionHeading eyebrow={t("home.testimonialsEyebrow")} title={t("home.testimonialsTitle")} description={t("home.testimonialsDesc")} align="center" />
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => {
            const testimonial = localizedTestimonial(item, language);
            return (
              <Reveal key={testimonial.id} className="card-surface p-7">
                <Rating value={testimonial.rating} />
                <p className="mt-5 text-[15px] leading-7 text-subtle">“{testimonial.text}”</p>
                <div className="mt-7 flex items-center gap-3 border-t border-border pt-5">
                  <img src={testimonial.avatar} alt={testimonial.name} width="44" height="44" loading="lazy" decoding="async" className="h-11 w-11 rounded-full object-cover" />
                  <div><p className="text-sm font-medium">{testimonial.name}</p><p className="text-xs text-subtle">{testimonial.role}</p></div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {recent.length > 0 && <section className="section-pad container-app pt-0"><SectionHeading eyebrow={t("home.recentEyebrow")} title={t("home.recentTitle")} /><ProductGrid products={recent} /></section>}

      <section className="container-app pb-8 md:pb-12">
        <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-border bg-foreground p-8 text-bg md:p-12 lg:flex-row lg:items-center lg:p-14">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-bg/60">{t("home.newsletterEyebrow")}</p>
            <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">{t("home.newsletterTitle")}</h3>
            <p className="mt-3 leading-7 text-bg/70">{t("home.newsletterDesc")}</p>
          </div>
          <form onSubmit={subscribe} className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
            <input required type="email" name="email" placeholder={t("home.newsletterPlaceholder")} aria-label={t("common.email")} className="input !border-white/15 !bg-white/10 !text-white sm:w-72 placeholder:!text-white/45 focus:!border-white/30" />
            <button type="submit" className="btn !bg-white !text-foreground hover:!bg-white/90">{t("home.newsletterButton")}</button>
          </form>
        </div>
      </section>
    </div>
  );
}
