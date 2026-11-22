import { Star } from "lucide-react";
export default function Rating({ value = 0, count, size = 14 }) {
  return (
    <div className="inline-flex items-center gap-1.5 text-sm">
      <div className="inline-flex items-center gap-0.5 text-amber-500" aria-label={`Rated ${value} out of 5`}>
        {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={size} fill={i < Math.round(value) ? "currentColor" : "none"} strokeWidth={1.8} />)}
      </div>
      {count !== undefined && <span className="text-subtle text-xs">({count})</span>}
    </div>
  );
}
