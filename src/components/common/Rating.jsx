import { memo } from "react";
import { Star } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";

function Rating({ value = 0, count, size = 14 }) {
  const { t } = useLanguage();
  return (
    <div className="inline-flex items-center gap-1.5 text-sm">
      <span className="inline-flex items-center gap-0.5 text-amber-500" aria-label={t("common.ratedAria", { value })}>
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} size={size} fill={index < Math.round(value) ? "currentColor" : "none"} strokeWidth={1.8} />
        ))}
      </span>
      {count !== undefined && <span className="text-xs text-subtle">({count})</span>}
    </div>
  );
}

export default memo(Rating);
