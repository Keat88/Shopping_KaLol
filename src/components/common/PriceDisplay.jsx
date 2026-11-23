import { memo } from "react";
import { formatPrice, cn } from "../../utils/helpers";

function PriceDisplay({ price, originalPrice, className = "" }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-2 gap-y-0.5", className)}>
      <span className="font-semibold text-foreground tabular-nums">{formatPrice(price)}</span>
      {originalPrice > price && (
        <span className="text-sm text-subtle line-through tabular-nums">{formatPrice(originalPrice)}</span>
      )}
    </div>
  );
}

export default memo(PriceDisplay);
