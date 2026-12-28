import { getProductDish, type Product } from "@/data/products";
import { getSrcSet } from "@/lib/images";

interface DishProps {
  product: Pick<Product, "slug" | "imageUrl" | "title">;
  size?: "sm" | "lg";
  /** Width a large dish is shown at, so phones can take a smaller copy. */
  sizes?: string;
  className?: string;
  alt?: string;
  eager?: boolean;
}

const largeSrcSet = (product: DishProps["product"]) => getSrcSet(getProductDish(product, "lg"));

/** Fetch a large dish ahead of showing it. `sizes` must match the <Dish> that will show it. */
export const preloadDish = (product: DishProps["product"], sizes: string) => {
  const srcset = largeSrcSet(product) ?? "";
  Object.assign(new Image(), { sizes, srcset, src: getProductDish(product, "lg") });
};

/** A round dish of the product's real granules. */
export const Dish = ({ product, size = "sm", sizes, className = "", alt = "", eager = false }: DishProps) => {
  const srcSet = size === "lg" && sizes ? largeSrcSet(product) : undefined;
  return (
    <img
      sizes={srcSet && sizes}
      srcSet={srcSet}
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
};
