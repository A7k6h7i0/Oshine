import { Star } from "lucide-react";

interface StarRatingProps {
  rating?: number;
  className?: string;
}

export function StarRating({ rating = 4.85, className = "" }: StarRatingProps) {
  const fillPercent = (rating / 5) * 100;

  return (
    <div className={`relative inline-flex gap-0.5 ${className}`}>
      <div className="flex gap-0.5 text-[#d2d2d2]">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-current" />
        ))}
      </div>
      <div
        className="absolute left-0 top-0 flex gap-0.5 overflow-hidden text-star"
        style={{ width: `${fillPercent}%` }}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 shrink-0 fill-current" />
        ))}
      </div>
    </div>
  );
}
