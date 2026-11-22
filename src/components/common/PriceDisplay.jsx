import { formatPrice } from "../../utils/helpers";
export default function PriceDisplay({ price, originalPrice, className = "" }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="font-semibold text-foreground tabular-nums">{formatPrice(price)}</span>
      {originalPrice ? <span className="text-sm text-subtle line-through tabular-nums">{formatPrice(originalPrice)}</span> : null}
    </div>
  );
}
