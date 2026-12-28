/** Everything on a product page. Kept apart from products.ts so only the product pages download it. */
import details from "virtual:content/product-details";
import { products, type Product } from "@/data/products";

export interface HowToApplyStep {
  step: string;
  title: string;
  detail: string;
}

export interface ProductBenefit {
  title: string;
  detail: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ComparisonRow {
  feature: string;
  traditional: string;
  ours: string;
}

export interface ProductComparison {
  title?: string;
  headers?: {
    feature?: string;
    traditional?: string;
    ours?: string;
  };
  rows: ComparisonRow[];
}

export interface ProductDetails extends Product {
  seoTitle?: string;
  seoDescription?: string;
  summary: string;
  description: string;
  howToApply: HowToApplyStep[];
  benefits: ProductBenefit[];
  specs: ProductSpec[];
  comparison?: ProductComparison;
}

// The card fields come last: their imageUrl is already resolved to the bundled file.
export const productDetails = products.map((product) => ({ ...details[product.slug], ...product }) as ProductDetails);

export const getProductDetails = (slug?: string): ProductDetails | undefined =>
  productDetails.find((p) => p.slug === slug);
