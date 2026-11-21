import { Star } from "lucide-react";
export function Stars({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} aria-label={`${n} stars`} onClick={(e) => { e.stopPropagation(); onChange(n === value ? 0 : n); }}>
          <Star className={`h-4 w-4 ${n <= value ? "fill-star text-star" : "fill-muted text-muted"}`} />
        </button>
      ))}
    </div>
  );
}
