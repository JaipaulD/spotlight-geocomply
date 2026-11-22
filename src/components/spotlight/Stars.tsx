import { Star } from "lucide-react";

export function Stars({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((number) => (
        <button key={number} aria-label={`${number} stars`} onClick={(event) => { event.stopPropagation(); onChange(number === value ? 0 : number); }}>
          <Star className={`h-4 w-4 ${number <= value ? "fill-star text-star" : "fill-muted text-muted"}`} />
        </button>
      ))}
    </div>
  );
}
