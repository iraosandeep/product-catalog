import type { Product, FilterState } from "~/types/product";

export function filterProducts(
  products: Product[],
  filters: FilterState,
): Product[] {
  let result = [...products];

  // Search by title or description
  if (filters.search.trim()) {
    const query = filters.search.toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query),
    );
  }

  // Category filter
  if (filters.category && filters.category !== "all") {
    result = result.filter((p) => p.category === filters.category);
  }

  // Price range
  if (filters.minPrice !== "") {
    const min = parseFloat(filters.minPrice);
    if (!isNaN(min)) result = result.filter((p) => p.price >= min);
  }
  if (filters.maxPrice !== "") {
    const max = parseFloat(filters.maxPrice);
    if (!isNaN(max)) result = result.filter((p) => p.price <= max);
  }

  // Minimum rating
  if (filters.minRating && filters.minRating !== "0") {
    const min = parseFloat(filters.minRating);
    result = result.filter((p) => p.rating >= min);
  }

  // Stock status
  if (filters.stockStatus === "in-stock") {
    result = result.filter((p) => p.availabilityStatus === "In Stock");
  } else if (filters.stockStatus === "out-of-stock") {
    result = result.filter((p) => p.availabilityStatus !== "In Stock");
  }

  return result;
}

export function sortProducts(products: Product[], sortBy: string): Product[] {
  const sorted = [...products];
  switch (sortBy) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "rating-desc":
      return sorted.sort((a, b) => b.rating - a.rating);
    default:
      return sorted;
  }
}

export function getCategories(products: Product[]): string[] {
  return Array.from(new Set(products.map((p) => p.category))).sort();
}
