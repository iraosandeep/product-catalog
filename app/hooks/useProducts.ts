import { useState, useEffect } from "react";
import type { FilterState, Product } from "~/types/product";
import { filterProducts, sortProducts } from "~/utils/filterProducts";
import { getCategories } from "~/utils/filterProducts";

const PAGE_SIZE = 20;

export interface UseProductsResult {
  products: Product[];
  totalCount: number;
  totalPages: number;
  categories: string[];
  isLoading: boolean;
  error: string | null;
}

interface FetchResult {
  products: Product[];
  totalCount: number;
  totalPages: number;
  categories: string[];
}

async function fetchProducts(filters: FilterState): Promise<FetchResult> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const mod = await import("../../products.json");
  const all = (mod.default as { products: Product[] }).products;

  const filtered = filterProducts(all, filters);
  const sorted = sortProducts(filtered, filters.sortBy);
  const totalCount = sorted.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
  const page = Math.min(Math.max(filters.pageNum, 1), totalPages);
  const start = (page - 1) * PAGE_SIZE;

  return {
    products: sorted.slice(start, start + PAGE_SIZE),
    totalCount,
    totalPages,
    categories: getCategories(all),
  };
}

export function useProducts(filters: FilterState): UseProductsResult {
  const [products, setProducts] = useState<Product[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [categories, setCategories] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    setIsLoading(true);
    setError(null);

    fetchProducts(filters)
      .then((data) => {
        if (!cancelled) {
          setProducts(data.products);
          setTotalCount(data.totalCount);
          setTotalPages(data.totalPages);
          setCategories(data.categories);
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message ?? "Failed to load products");
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [filters]);

  return { products, totalCount, totalPages, categories, isLoading, error };
}
