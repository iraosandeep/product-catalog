import { SearchX } from "lucide-react";
import { Button } from "~/components/ui/button";

interface EmptyStateProps {
  onClear: () => void;
}

export function EmptyState({ onClear }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4 animate-in fade-in-0 slide-in-from-bottom-4 duration-300">
      <div className="bg-indigo-50 rounded-full p-5">
        <SearchX className="h-10 w-10 text-indigo-400" aria-hidden="true" />
      </div>
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-900">
          No products found
        </h3>
        <p className="text-sm text-gray-500 mt-1 max-w-xs">
          Try adjusting your search or filters to find what you're looking for.
        </p>
      </div>
      <Button variant="outline" onClick={onClear} size="sm">
        Clear all filters
      </Button>
    </div>
  );
}
