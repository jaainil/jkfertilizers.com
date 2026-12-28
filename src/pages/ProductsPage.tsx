import { useState, useMemo, useEffect, useSyncExternalStore } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, X } from "lucide-react";
import Fuse from "fuse.js";
import { Button } from "@/components/ui/button";
import { CtaBand, FactRows, Heading, wrap } from "@/components/blocks";
import { ProductCard } from "@/components/ProductCard";
import { productDetails as products } from "@/data/productDetails";
import { Photo } from "@/components/Photo";
import { SEOHead } from "@/components/SEOHead";
import { organizationSchema, productsPageSchema, productsItemListSchema } from "@/data/seoSchemas";

const productHighlights = [
  { title: "FCO-Approved Products certified under Fertilizer Control Order" },
  { title: "100% Organic and mineral-based formulations" },
  { title: "Mycorrhiza and bio-NPK coated granules for root development" },
  { title: "Customized mineral base and coated carrier granules" },
];

/** Lets a typed "P2O5" find "P₂O₅". */
const plainDigits = (text: string) => text.normalize("NFKD");

const searchable: typeof products = JSON.parse(plainDigits(JSON.stringify(products)));

const fuseInstance = new Fuse(searchable, {
  includeScore: true,
  threshold: 0.35,
  ignoreLocation: true,
  keys: [
    { name: "title", weight: 0.35 },
    { name: "tagline", weight: 0.15 },
    { name: "category", weight: 0.15 },
    { name: "summary", weight: 0.1 },
    { name: "fit", weight: 0.1 },
    { name: "benefits.title", weight: 0.05 },
    { name: "benefits.detail", weight: 0.05 },
    { name: "specs.label", weight: 0.025 },
    { name: "specs.value", weight: 0.025 },
  ],
});

// The static catalog represents /products. Apply URL filters after hydration.
const subscribeToHydration = () => () => {};
const isClient = () => true;
const isServer = () => false;

export const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const hydrated = useSyncExternalStore(subscribeToHydration, isClient, isServer);
  const query = hydrated ? searchParams.get("q") || "" : "";
  const [selectedCategory, setSelectedCategory] = useState("All");


  // 1. Text search matches
  const searchMatches = useMemo(() => {
    if (!query.trim()) return products;
    return fuseInstance.search(plainDigits(query.trim())).map((r) => products[r.refIndex]);
  }, [query]);

  // 2. Dynamically compute available categories & counts (only categories with > 0 products)
  const { availableCategories, categoryCounts } = useMemo(() => {
    const counts: Record<string, number> = { All: searchMatches.length };
    const categoriesSet = new Set<string>();

    searchMatches.forEach((p) => {
      if (p.category) {
        counts[p.category] = (counts[p.category] || 0) + 1;
        categoriesSet.add(p.category);
      }
    });

    const categoryList = ["All", ...Array.from(categoriesSet)];
    return { availableCategories: categoryList, categoryCounts: counts };
  }, [searchMatches]);

  // 3. Reset selected category if it no longer has matches in current search
  useEffect(() => {
    if (selectedCategory !== "All" && !availableCategories.includes(selectedCategory)) {
      setSelectedCategory("All");
    }
  }, [availableCategories, selectedCategory]);

  // 4. Filtered products list
  const filteredProducts = useMemo(() => {
    if (selectedCategory === "All") return searchMatches;
    return searchMatches.filter((p) => p.category === selectedCategory);
  }, [searchMatches, selectedCategory]);

  const handleSearchChange = (val: string) => {
    if (val.trim()) {
      setSearchParams({ q: val }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const handleClearAll = () => {
    setSearchParams({}, { replace: true });
    setSelectedCategory("All");
  };

  return (
  <>
    <SEOHead
      title="Organic Fertilizers & Granules Catalog"
      description="Browse J K Fertilizers' catalog: Organic Manure, PDM, PROM, Mycorrhiza Granules, and custom base granules. FCO approved bulk supply from Gujarat."
      canonical="/products"
      ogImage="/images/about-4.webp"
      keywords="organic fertilizer products gujarat, organic manure, PDM fertilizer, PROM fertilizer, mycorrhiza granules, base granules, coated granules, J K Fertilizers products, FCO approved fertilizer"
      schema={[organizationSchema, productsPageSchema, productsItemListSchema]}
    />
    <section className="on-cloth bg-cloth text-white">
      <div className={`${wrap} py-12 lg:py-20`}>
        <h1 className="max-w-4xl font-heading type-page-h1 font-extrabold">FCO-Approved Organic Fertilizers & Granules</h1>
        <p className="mt-6 max-w-[58ch] type-body text-white/90">
          Organic manures, bio-fertilizers, and mineral carrier granules engineered for soil carbon building and balanced crop nutrition.
        </p>
        <div className="relative mt-9 max-w-2xl">
          <Search aria-hidden="true" className="pointer-events-none absolute left-5 top-1/2 size-6 -translate-y-1/2 text-leaf-deep" />
          <input
            type="search"
            aria-label="Search products"
            value={query}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Try PROM or silica"
            className="h-16 w-full rounded-full bg-white pl-14 pr-14 text-lg text-ink placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button type="button" onClick={() => handleSearchChange("")} className="absolute right-2.5 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-ink hover:bg-muted" aria-label="Clear search">
              <X className="size-5" />
            </button>
          )}
        </div>
      </div>
      <div aria-hidden="true" className="dot-border" />
    </section>

    <section className={`${wrap} py-12 lg:py-16`}>
      <h2 className="sr-only">Complete product range</h2>
      <div className="flex flex-wrap gap-x-7 gap-y-1 border-b-2 border-primary pb-3">
        {availableCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            aria-pressed={selectedCategory === cat}
            className={`min-h-11 cursor-pointer font-heading text-xl font-bold decoration-[3px] underline-offset-8 hover:text-leaf-deep ${selectedCategory === cat ? "text-leaf-deep underline" : ""}`}
          >
            {cat} <span className="font-medium tabular-nums">({categoryCounts[cat] ?? 0})</span>
          </button>
        ))}
      </div>
      <p role="status" aria-live="polite" aria-atomic="true" className={query || selectedCategory !== "All" ? "mt-5 type-body-sm" : "sr-only"}>
        {filteredProducts.length} product{filteredProducts.length === 1 ? "" : "s"} found{selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}{query ? ` for "${query}"` : ""}.
      </p>
      {filteredProducts.length > 0 ? (
        <ul className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-16">
          {filteredProducts.map((product) => <li key={product.slug}><ProductCard product={product} /></li>)}
        </ul>
      ) : (
        <div className="max-w-xl py-16">
          <p className="font-heading text-3xl font-bold">{query ? `No products match "${query}"` : "No products to show"}</p>
          <p className="mt-3 type-body text-muted-foreground">Try a product name, a nutrient or a shorter word. We also make granules to order.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button className="cursor-pointer" onClick={handleClearAll}>Show all products</Button>
            <Button asChild variant="outline"><Link to="/contact">Ask for a custom granule</Link></Button>
          </div>
        </div>
      )}
    </section>

    <section className="bg-white">
      <div className={`${wrap} grid gap-12 py-20 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-28`}>
        <Photo src="/images/about-4.webp" alt="Granules in a glass bowl among rice stalks" width={1200} height={800} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-lg object-cover" />
        <div>
          <Heading>Agricultural Inputs Manufactured to FCO Specifications</Heading>
          <div className="mt-9"><FactRows items={productHighlights} /></div>
        </div>
      </div>
    </section>

    <CtaBand title="Need it in bulk?" text="Send your product and tonnage. We reply within 24 hours, by email or phone." />
  </>
  );
};
