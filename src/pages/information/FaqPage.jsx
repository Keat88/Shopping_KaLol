import { useState } from "react";
import Breadcrumb from "../../components/common/Breadcrumb";
import { useLanguage } from "../../i18n/LanguageContext";

export default function FaqPage() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(0);
  const faqs = Array.from({ length: 5 }).map((_, index) => ({
    question: t(`faq.q${index + 1}`),
    answer: t(`faq.a${index + 1}`),
  }));

  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{ label: t("navbar.home"), to: "/" }, { label: t("navbar.faq") }]} />
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-3 text-3xl font-semibold tracking-tight md:text-4xl">{t("faq.title")}</h1>
        <p className="mb-8 text-subtle">{t("faq.subtitle")}</p>
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div key={faq.question} className="card-surface overflow-hidden">
              <button type="button" className="flex w-full justify-between gap-4 p-5 text-left font-semibold" onClick={() => setOpen(open === index ? -1 : index)} aria-expanded={open === index}>
                <span>{faq.question}</span>
                <span className="text-primary">{open === index ? "−" : "+"}</span>
              </button>
              {open === index && <div className="px-5 pb-5 leading-7 text-subtle">{faq.answer}</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
