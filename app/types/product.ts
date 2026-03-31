export interface ProductReview {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand: string;
  sku: string;
  images: string[];
  thumbnail: string;
  availabilityStatus: string;
  reviews: ProductReview[];
}

export interface FilterState {
  search: string;
  category: string;
  minPrice: string;
  maxPrice: string;
  minRating: string;
  stockStatus: "all" | "in-stock" | "out-of-stock";
  sortBy: string;
  pageNum: number;
}

export const DEFAULT_FILTERS: FilterState = {
  search: "",
  category: "all",
  minPrice: "",
  maxPrice: "",
  minRating: "0",
  stockStatus: "all",
  sortBy: "default",
  pageNum: 1,
};

export interface SavedFilter {
  id: string;
  name: string;
  filters: FilterState;
  createdAt: number;
}
