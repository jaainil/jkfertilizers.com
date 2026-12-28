import { getProductDish, type Product } from "@/data/products";

interface DishProps {
  product: Pick<Product, "slug" | "imageUrl" | "title">;
  size?: "sm" | "lg";
  className?: string;
  alt?: string;
  eager?: boolean;
}

/** A round dish of the product's real granules. */
export const Dish = ({ product, size = "sm", className = "", alt = "", eager = false }: DishProps) => (
  <img
    src={getProductDish(product, size)}
    alt={alt}
    width={size === "sm" ? 200 : 720}
    height={size === "sm" ? 200 : 720}
    loading={eager ? "eager" : "lazy"}
    fetchPriority={eager && size === "lg" ? "high" : "auto"}
    decoding="async"
    className={`aspect-square rounded-full object-cover ${className}`}
  />
);
