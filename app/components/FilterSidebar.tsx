import {
  Bookmark,
  BookmarkCheck,
  SlidersHorizontal,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { useSavedFilters } from "~/hooks/useSavedFilters";
import type { FilterState } from "~/types/product";

interface FilterSidebarProps {
  filters: FilterState;
  categories: string[];
  onFilterChange: <K extends keyof FilterState>(
    key: K,
    value: FilterState[K],
  ) => void;
  onClear: () => void;
  onApplyPreset: (filters: FilterState) => void;
}

const RATING_OPTIONS = ["1", "2", "3", "4", "4.5"];
const STOCK_OPTIONS = [
  { label: "All Products", value: "all" },
  { label: "In Stock", value: "in-stock" },
  { label: "Out of Stock", value: "out-of-stock" },
] as const;

export function FilterSidebar({
  filters,
  categories,
  onFilterChange,
  onClear,
  onApplyPreset,
}: FilterSidebarProps) {
  const [saveName, setSaveName] = useState("");
  const { savedFilters, saveFilter, deleteFilter } = useSavedFilters();

  function handleSave() {
    if (!saveName.trim()) return;
    saveFilter(saveName, filters);
    setSaveName("");
  }

  return (
    <aside
      className="shrink-0 flex flex-col gap-5"
      aria-label="Product filters"
    >
      <div className="flex items-center gap-2 text-gray-900 font-semibold text-base">
        <SlidersHorizontal
          className="h-4 w-4 text-indigo-500"
          aria-hidden="true"
        />
        Filters
      </div>

      <fieldset className="flex flex-col gap-1.5">
        <legend className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
          Category
        </legend>
        <Select
          value={filters.category}
          onValueChange={(v) => onFilterChange("category", v)}
        >
          <SelectTrigger aria-label="Select category">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat} className="capitalize">
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </fieldset>

      <fieldset className="flex flex-col gap-1.5">
        <legend className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
          Price Range
        </legend>
        <div className="flex gap-2">
          <Input
            type="number"
            placeholder="Min"
            min={0}
            value={filters.minPrice}
            onChange={(e) => onFilterChange("minPrice", e.target.value)}
            aria-label="Minimum price"
          />
          <Input
            type="number"
            placeholder="Max"
            min={0}
            value={filters.maxPrice}
            onChange={(e) => onFilterChange("maxPrice", e.target.value)}
            aria-label="Maximum price"
          />
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-1.5">
        <legend className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
          Minimum Rating
        </legend>
        <Select
          value={filters.minRating}
          onValueChange={(v) => onFilterChange("minRating", v)}
        >
          <SelectTrigger aria-label="Select minimum rating">
            <SelectValue placeholder="Any Rating" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0">Any Rating</SelectItem>
            {RATING_OPTIONS.map((r) => (
              <SelectItem key={r} value={r}>
                {r}+ ★
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </fieldset>

      <fieldset className="flex flex-col gap-1.5">
        <legend className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
          Stock Status
        </legend>
        <Select
          value={filters.stockStatus}
          onValueChange={(v) =>
            onFilterChange("stockStatus", v as FilterState["stockStatus"])
          }
        >
          <SelectTrigger aria-label="Select stock status">
            <SelectValue placeholder="All Products" />
          </SelectTrigger>
          <SelectContent>
            {STOCK_OPTIONS.map(({ label, value }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </fieldset>

      <div className="flex gap-2 w-full">
        <Button
          variant="outline"
          onClick={onClear}
          className="flex-1"
          aria-label="Clear all filters"
        >
          Clear
        </Button>
      </div>

      <div className="flex flex-col gap-2 pt-2 border-t border-gray-100">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Save Current Filters
        </p>
        <div className="flex gap-2">
          <Input
            placeholder="Filter name..."
            value={saveName}
            onChange={(e) => setSaveName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
            aria-label="Name for saved filter"
          />
          <Button
            size="icon-lg"
            onClick={handleSave}
            disabled={!saveName.trim()}
            aria-label="Save filter"
          >
            <BookmarkCheck className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
          Saved Filters
        </div>

        {savedFilters.length === 0 ? (
          <p className="text-xs text-gray-400 italic">No saved filters yet</p>
        ) : (
          <ul
            className="flex flex-col gap-1"
            role="list"
            aria-label="Saved filters"
          >
            {savedFilters.map((sf) => (
              <li
                key={sf.id}
                className="flex items-center gap-2 group bg-gray-100 hover:bg-gray-200 p-2 rounded-sm"
              >
                <button
                  type="button"
                  onClick={() => onApplyPreset(sf.filters)}
                  className="cursor-pointer flex-1 text-left text-sm text-gray-700 hover:text-indigo-600 truncate transition-colors duration-150 focus-visible:outline-none focus-visible:underline"
                  aria-label={`Apply saved filter: ${sf.name}`}
                >
                  {sf.name}
                </button>
                <button
                  type="button"
                  onClick={() => deleteFilter(sf.id)}
                  className="cursor-pointer text-gray-400 hover:text-red-500 transition-all duration-150 focus-visible:opacity-100 focus-visible:outline-none"
                  aria-label={`Delete saved filter: ${sf.name}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}
