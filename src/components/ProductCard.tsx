import { Link } from "react-router-dom";
import { Dish } from "@/components/Dish";
import type { Product } from "@/data/products";

/** Catalogue entry: the dish is the picture, the key spec sits under the name. */
export const ProductCard = ({ product }: { product: Product }) => (
  <Link to={`/products/${product.slug}`} className="group flex h-full gap-5 sm:block" aria-label={product.title}>
    <Dish
      product={product}
      size="lg"
      sizes="(min-width: 640px) 18rem, 7rem"
      className="w-28 shrink-0 self-start transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[24deg] motion-reduce:transform-none sm:w-full sm:max-w-72"
    />
    <span className="block sm:mt-5">
      <span className="block font-heading text-2xl font-bold leading-tight decoration-leaf decoration-2 underline-offset-4 group-hover:underline">{product.title}</span>
      <span className="mt-2 block type-body-sm text-muted-foreground">{product.tagline}</span>
      <span className="mt-2 block text-base font-semibold text-leaf-deep">{product.fit.slice(0, 2).join(", ")}</span>
    </span>
  </Link>
);
