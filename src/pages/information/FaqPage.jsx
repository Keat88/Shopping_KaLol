import { useState } from "react";
import Breadcrumb from "../../components/common/Breadcrumb";

const faqs = [
  { q:"How long does shipping take?", a:"Standard delivery typically takes 3-5 business days. Express delivery takes 1-2 business days. Actual timelines may vary by location." },
  { q:"Can I return an item?", a:"Yes. We offer a 30-day easy return policy for eligible items in original condition. Production integrations can connect this to your return workflow." },
  { q:"Is this checkout connected to a real payment system?", a:"No. This is a frontend demo checkout flow designed for future backend and payment integration." },
  { q:"How do I track my order?", a:"After placing a demo order, you can view it in your account order history and order details page." },
  { q:"Do you support dark mode?", a:"Yes. The interface supports light and dark themes, and your preference is saved locally in your browser." },
];
export default function FaqPage() {
  const [open, setOpen] = useState(0);
  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{label:"Home",to:"/"},{label:"FAQ"}]} />
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-3">Frequently Asked Questions</h1>
        <p className="text-subtle mb-8">Answers to common questions about shopping, orders, and account features.</p>
        <div className="space-y-3">
          {faqs.map((f,i) => (
            <div key={f.q} className="card-surface overflow-hidden">
              <button className="w-full text-left p-5 font-semibold flex justify-between gap-4" onClick={()=>setOpen(open===i?-1:i)} aria-expanded={open===i}>
                <span>{f.q}</span><span className="text-primary">{open===i?"−":"+"}</span>
              </button>
              {open===i && <div className="px-5 pb-5 text-subtle leading-7">{f.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
