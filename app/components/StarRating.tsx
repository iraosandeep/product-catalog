import { Star } from "lucide-react";
import { cn } from "~/utils/cn";

interface StarRatingProps {
  rating: number;
  className?: string;
}

export function StarRating({ rating, className }: StarRatingProps) {
  return (
    <span
      className={cn("flex items-center gap-0.5", className)}
      aria-label={`Rating: ${rating.toFixed(1)} out of 5`}
    >
      {Array.from({ length: 5 }, (_, i) => {
        const filled = i + 1 <= Math.round(rating);
        return (
          <Star
            key={i}
            className={cn("h-3.5 w-3.5", {
              "fill-amber-400 text-amber-400": filled,
              "fill-none text-gray-300": !filled,
            })}
            aria-hidden="true"
          />
        );
      })}
      <span className="ml-1 text-xs text-gray-500 font-medium">
        {rating.toFixed(2)}
      </span>
    </span>
  );
}
