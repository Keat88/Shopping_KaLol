import Breadcrumb from "../../components/common/Breadcrumb";
import { ShieldCheck, Truck, Sparkles, HeartHandshake } from "lucide-react";

export default function AboutPage() {
  const values = [
    { icon:Sparkles, title:"Curated Quality", text:"Every product is selected for design, durability, and everyday value." },
    { icon:Truck, title:"Reliable Delivery", text:"Fast, transparent shipping experiences with customer-first support." },
    { icon:ShieldCheck, title:"Trusted Shopping", text:"Secure-feeling checkout flows and clear policies designed for confidence." },
    { icon:HeartHandshake, title:"Customer Care", text:"We build experiences around real needs, feedback, and long-term trust." },
  ];
  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{label:"Home",to:"/"},{label:"About"}]} />
      <div className="card-surface p-8 md:p-12 mb-8 bg-[linear-gradient(135deg,color-mix(in_srgb,var(--color-primary)_10%,var(--color-surface)),var(--color-surface))]">
        <p className="text-sm font-bold uppercase tracking-wider text-primary">About Shopping LOL</p>
        <h1 className="text-4xl md:text-5xl font-bold mt-2 max-w-3xl">A modern shopping experience built around style and simplicity.</h1>
        <p className="text-subtle mt-4 max-w-3xl leading-7">Shopping LOL brings together fashion, accessories, and lifestyle essentials in one clean, premium storefront. Our goal is to make online shopping feel effortless, trustworthy, and inspiring.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="card-surface p-7"><h2 className="text-2xl font-bold mb-3">Our Mission</h2><p className="text-subtle leading-7">To deliver a seamless digital shopping experience where quality products, thoughtful design, and customer confidence come together.</p></div>
        <div className="card-surface p-7"><h2 className="text-2xl font-bold mb-3">Our Vision</h2><p className="text-subtle leading-7">To become a trusted destination for modern shoppers who value premium aesthetics, practical functionality, and dependable service.</p></div>
      </div>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {values.map(v => <div key={v.title} className="card-surface p-6"><v.icon className="text-primary mb-3"/><h3 className="font-semibold mb-2">{v.title}</h3><p className="text-sm text-subtle leading-6">{v.text}</p></div>)}
      </div>
    </div>
  );
}
