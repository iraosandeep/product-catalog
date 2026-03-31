import { Search } from "lucide-react";
import Async from "~/components/Async";
import { EmptyState } from "~/components/EmptyState";
import { FilterSidebar } from "~/components/FilterSidebar";
import { ProductCard } from "~/components/ProductCard";
import { ProductCardSkeleton } from "~/components/ProductCardSkeleton";
import { Input } from "~/components/ui/input";
import { Pagination } from "~/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { useDebounce } from "~/hooks/useDebounce";
import { useFilters } from "~/hooks/useFilters";
import { useProducts } from "~/hooks/useProducts";
import type { FilterState } from "~/types/product";
import { DEFAULT_FILTERS } from "~/types/product";

const SORT_OPTIONS = [
  { label: "Default", value: "default" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Rating: High to Low", value: "rating-desc" },
];

export function meta() {
  return [
    { title: "Product Catalog" },
    { name: "description", content: "Browse our full product catalog" },
  ];
}

export default function HomePage() {
  const { values, updateFilter, reset } = useFilters({
    initialValue: DEFAULT_FILTERS,
    useQueryParams: true,
  });

  const debouncedFilters = useDebounce(values, 300);

  const { products, totalCount, totalPages, categories, isLoading, error } =
    useProducts(debouncedFilters);

  function handleClear() {
    reset();
  }

  function handleApplyPreset(preset: FilterState) {
    reset(preset);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex gap-6 items-start">
        {/* Sidebar */}
        <>
          <div className="shrink-0 w-80 sm:block sm:static sm:z-auto sm:bg-transparent sm:p-0">
            <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm fixed w-80">
              <FilterSidebar
                filters={values}
                categories={categories}
                onFilterChange={updateFilter}
                onClear={handleClear}
                onApplyPreset={handleApplyPreset}
              />
            </div>
          </div>
        </>

        <div className="flex-1 min-w-0">
          <div className="flex-1 mb-4 relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none"
              aria-hidden="true"
            />
            <Input
              type="search"
              placeholder="Search products..."
              value={values.search}
              onChange={(e) => updateFilter("search", e.target.value)}
              className="pl-9"
              aria-label="Search products by name or description"
            />
          </div>
          <div className="flex items-center justify-between mb-4">
            {isLoading ? (
              <div className="h-4 w-40 animate-pulse bg-gray-200 rounded" />
            ) : (
              <p
                className="text-sm text-gray-600"
                aria-live="polite"
                aria-atomic="true"
              >
                Showing{" "}
                <span className="font-semibold text-gray-900">
                  {products.length}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-gray-900">
                  {totalCount}
                </span>{" "}
                products
              </p>
            )}

            <Select
              value={values.sortBy}
              onValueChange={(v) => updateFilter("sortBy", v)}
            >
              <SelectTrigger className="w-48" aria-label="Sort products">
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent>
                {SORT_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <main aria-label="Product listings">
            <Async.Root
              isLoading={isLoading}
              isSuccess={!isLoading && !error}
              isError={!!error}
              isEmpty={!isLoading && !error && products.length === 0}
              skeleton={
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <ProductCardSkeleton key={i} />
                  ))}
                </div>
              }
            >
              <Async.ErrorHandler>
                <div
                  role="alert"
                  className="rounded-lg bg-red-50 border border-red-200 text-red-700 p-4 text-sm mb-4"
                >
                  Failed to load products: {error}
                </div>
              </Async.ErrorHandler>

              <Async.Empty>
                <EmptyState onClear={handleClear} />
              </Async.Empty>

              <Async.Success>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
                {totalPages > 1 && (
                  <Pagination
                    pageNum={Number(values.pageNum)}
                    totalPages={Number(totalPages)}
                    onPrevious={(page) => updateFilter("pageNum", page)}
                    onNext={(page) => updateFilter("pageNum", page)}
                  />
                )}
              </Async.Success>
            </Async.Root>
          </main>
        </div>
      </div>
    </div>
  );
}
