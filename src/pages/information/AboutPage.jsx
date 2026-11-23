import Breadcrumb from "../../components/common/Breadcrumb";
import Reveal from "../../components/common/Reveal";
import { ShieldCheck, Truck, Sparkles, HeartHandshake } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";

export default function AboutPage() {
  const { t } = useLanguage();
  const values = [
    [Sparkles, t("about.value1Title"), t("about.value1Text")],
    [Truck, t("about.value2Title"), t("about.value2Text")],
    [ShieldCheck, t("about.value3Title"), t("about.value3Text")],
    [HeartHandshake, t("about.value4Title"), t("about.value4Text")],
  ];

  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{ label: t("navbar.home"), to: "/" }, { label: t("navbar.about") }]} />
      <div className="card-surface mb-8 p-8 md:p-12">
        <p className="text-sm font-bold uppercase tracking-wider text-primary">{t("about.eyebrow")}</p>
        <h1 className="mt-2 max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">{t("about.title")}</h1>
        <p className="mt-4 max-w-3xl leading-7 text-subtle">{t("about.desc")}</p>
      </div>
      <div className="mb-8 grid gap-6 md:grid-cols-2">
        <div className="card-surface p-7"><h2 className="mb-3 text-2xl font-semibold">{t("about.mission")}</h2><p className="leading-7 text-subtle">{t("about.missionText")}</p></div>
        <div className="card-surface p-7"><h2 className="mb-3 text-2xl font-semibold">{t("about.vision")}</h2><p className="leading-7 text-subtle">{t("about.visionText")}</p></div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {values.map(([Icon, title, text]) => (
          <Reveal key={title} className="card-surface p-6">
            <Icon className="mb-3 text-primary" />
            <h3 className="mb-2 font-semibold">{title}</h3>
            <p className="text-sm leading-6 text-subtle">{text}</p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
