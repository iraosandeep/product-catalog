import { useState } from "react";
import type { Product } from "~/types/product";
import { Badge } from "~/components/ui/badge";
import { StarRating } from "~/components/StarRating";
import { cn } from "~/utils/cn";

interface ProductCardProps {
  product: Product;
}

const ProductFooter = ({ product }: { product: Product }) => {
  const isInStock = product.availabilityStatus === "In Stock";

  return (
    <div>
      <div className="flex items-center justify-between mt-auto pt-1.5 border-t border-gray-100" />
      <div className="flex items-center justify-between">
        <span className="text-indigo-500 font-bold text-base">
          ${product.price.toFixed(2)}
        </span>
        <StarRating rating={product.rating} />
      </div>
      <div className="flex items-center justify-between">
        <span
          className={cn("text-xs font-medium", {
            "text-emerald-600": isInStock,
            "text-red-500": !isInStock,
          })}
        >
          {isInStock ? `In Stock: ${product.stock}` : "Out of Stock"}
        </span>
      </div>
    </div>
  );
};

export function ProductCard({ product }: ProductCardProps) {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <article
      className="group bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 overflow-hidden flex flex-col animate-in fade-in-0 slide-in-from-bottom-2"
      aria-label={product.title}
    >
      <div className="relative overflow-hidden bg-gray-50 aspect-square">
        {!imgLoaded && (
          <div className="absolute inset-0 animate-pulse bg-gray-200" />
        )}
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          className={cn(
            "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300",
            { "opacity-100": imgLoaded, "opacity-0": !imgLoaded },
          )}
        />
        {product.discountPercentage > 0 && (
          <div className="absolute top-2 right-2 bg-rose-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-md">
            -{Math.round(product.discountPercentage)}%
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-3 gap-1.5">
        <Badge variant="default" className="self-start capitalize">
          {product.category}
        </Badge>

        <h3 className="font-semibold text-gray-900 text-sm leading-snug line-clamp-2 group-hover:text-indigo-600 transition-colors duration-150">
          {product.title}
        </h3>

        <p className="text-xs text-gray-500 line-clamp-2 flex-1">
          {product.description}
        </p>

        <ProductFooter product={product} />
      </div>
    </article>
  );
}
