import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Languages } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { cn } from "../utils/helpers";

export function LanguageSelect({ compact = false, className = "" }) {
  const { language, setLanguage, t, languages } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const active = languages.find((item) => item.code === language) || languages[0];

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (event) => { if (ref.current && !ref.current.contains(event.target)) setOpen(false); };
    const onKey = (event) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onPointer); document.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <div className={cn("relative", className)} ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="btn btn-ghost !px-2.5 !py-2 gap-1.5 text-subtle hover:text-foreground"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t("navbar.toggleLanguage")}
      >
        <Languages size={17} strokeWidth={1.8} />
        <span className="text-xs font-semibold">{compact ? t(active.shortKey) : t(active.labelKey)}</span>
        <ChevronDown size={13} className={cn("transition-transform duration-200", open && "rotate-180")} />
      </button>
      {open && (
        <div className="card-surface absolute right-0 top-full z-[90] mt-2 min-w-44 p-1.5 shadow-lg fade-in" role="listbox" aria-label={t("navbar.language")}>
          {languages.map((item) => (
            <button
              key={item.code}
              type="button"
              role="option"
              aria-selected={language === item.code}
              onClick={() => { setLanguage(item.code); setOpen(false); }}
              className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-muted"
            >
              <span className={cn("font-medium", language === item.code && "text-foreground")}>{t(item.labelKey)}</span>
              {language === item.code && <Check size={15} className="text-accent" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function LanguageToggle({ className = "" }) {
  const { language, setLanguage, t, languages } = useLanguage();
  return (
    <div className={cn("inline-flex rounded-full border border-border bg-muted/60 p-1", className)} role="group" aria-label={t("navbar.language")}>
      {languages.map((item) => (
        <button
          key={item.code}
          type="button"
          onClick={() => setLanguage(item.code)}
          aria-pressed={language === item.code}
          className={cn(
            "rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200",
            language === item.code ? "bg-surface text-foreground shadow-sm" : "text-subtle hover:text-foreground"
          )}
        >
          {t(item.labelKey)}
        </button>
      ))}
    </div>
  );
}
