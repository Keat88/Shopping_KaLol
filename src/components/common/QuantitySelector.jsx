import { Minus, Plus } from "lucide-react";
export default function QuantitySelector({ value, onChange, min = 1, max = 99 }) {
  return (
    <div className="inline-flex items-center border border-border rounded-full bg-surface h-10">
      <button aria-label="Decrease quantity" className="w-10 h-full grid place-items-center hover:bg-muted rounded-l-full transition-colors text-subtle hover:text-foreground disabled:opacity-40" disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))}><Minus size={14} /></button>
      <span className="w-10 text-center text-sm font-semibold tabular-nums">{value}</span>
      <button aria-label="Increase quantity" className="w-10 h-full grid place-items-center hover:bg-muted rounded-r-full transition-colors text-subtle hover:text-foreground disabled:opacity-40" disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))}><Plus size={14} /></button>
    </div>
  );
}
