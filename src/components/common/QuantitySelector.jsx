import { memo } from "react";
import { Minus, Plus } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";

function QuantitySelector({ value, onChange, min = 1, max = 99 }) {
  const { t } = useLanguage();
  return (
    <div className="inline-flex h-10 items-center rounded-full border border-border bg-surface">
      <button
        type="button"
        aria-label={t("common.decreaseQuantity")}
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className="grid h-full w-10 place-items-center rounded-l-full text-subtle transition-colors hover:bg-muted hover:text-foreground disabled:opacity-40"
      >
        <Minus size={14} />
      </button>
      <span className="w-10 text-center text-sm font-semibold tabular-nums">{value}</span>
      <button
        type="button"
        aria-label={t("common.increaseQuantity")}
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        className="grid h-full w-10 place-items-center rounded-r-full text-subtle transition-colors hover:bg-muted hover:text-foreground disabled:opacity-40"
      >
        <Plus size={14} />
      </button>
    </div>
  );
}

export default memo(QuantitySelector);
