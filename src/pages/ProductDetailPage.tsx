import { useState, useEffect } from "react";
import { useModalFocus } from "@/hooks/useModalFocus";
import { Link, useParams } from "react-router-dom";
import { ChevronLeft, ChevronRight, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dish } from "@/components/Dish";
import { CtaBand, Heading, wrap } from "@/components/blocks";
import { company } from "@/data/siteData";
import { getProductBySlug, getRelatedProducts, getProductGallery, type Product } from "@/data/products";
import { InsightCard } from "@/components/InsightCard";
import { getBlogsForProduct } from "@/lib/content";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { SEOHead } from "@/components/SEOHead";
import { organizationSchema, buildProductSchema, buildProductHowToSchema, breadcrumbSchema } from "@/data/seoSchemas";

type ProductProps = { product: Product };

const quoteUrl = (title: string) => `/contact?product=${encodeURIComponent(title)}#inquiry`;

const ProductHero = ({ product, onZoom }: ProductProps & { onZoom: () => void }) => (
  <section className="on-cloth overflow-hidden bg-cloth text-white">
    <div className={`${wrap} grid gap-12 pb-14 pt-8 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pb-20 lg:pt-10`}>
      <div>
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-base text-white/85">
          <Link to="/products" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-haldi">Products</Link>
          <ChevronRight aria-hidden="true" className="size-4" />
          <span>{product.category}</span>
        </nav>
        <h1 className="mt-6 font-heading type-page-h1 font-extrabold lg:mt-10">{product.title}</h1>
        <p className="mt-5 max-w-[46ch] text-xl font-semibold leading-snug text-haldi">{product.tagline}</p>
        <p className="mt-5 max-w-[60ch] type-body text-white/90">{product.summary}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="haldi" size="lg"><Link to={quoteUrl(product.title)}>Request a quote</Link></Button>
          <Button asChild variant="outlineLight" size="lg">
            <a href={`tel:${company.phoneRaw}`}><Phone aria-hidden="true" /> {company.phoneDisplay}</a>
          </Button>
        </div>
      </div>
      <div className="relative mx-auto grid aspect-square w-full max-w-[34rem] place-items-center self-center">
        {[100, 92, 84].map((size, ring) => (
          <svg key={size} aria-hidden="true" viewBox="0 0 200 200" className="pointer-events-none absolute" style={{ width: `${size}%` }}>
            <circle cx="100" cy="100" r="96" fill="none" strokeLinecap="round" strokeWidth="4.2" strokeDasharray="0 9.425" stroke={["#F4B81C", "#A3C636", "#F3F6F1"][ring]} />
            <circle cx="100" cy="100" r="96" fill="none" strokeLinecap="round" strokeWidth="1.6" strokeDasharray="0 9.425" stroke="#035A2C" />
          </svg>
        ))}
        <button type="button" onClick={onZoom} aria-label="Zoom image" className="w-[74%] cursor-zoom-in rounded-full">
          <Dish product={product} size="lg" eager alt={`${product.title} made by J K Fertilizers`} className="w-full" />
        </button>
      </div>
    </div>
  </section>
);

const ProductSpecs = ({ product, images, onOpenLightbox }: ProductProps & { images: string[]; onOpenLightbox: (index: number) => void }) => (
  <section className={`${wrap} grid gap-14 py-16 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:py-24`}>
    <div>
      <Heading>What it is</Heading>
      <div className="mt-6 grid gap-5">
        {(product.description || "").trim().split("\n\n").map((para) => (
          <p key={para.slice(0, 40)} className="max-w-[65ch] type-body text-muted-foreground">{para}</p>
        ))}
      </div>
      {images.length > 1 && (
        <ul className="mt-9 grid grid-cols-3 gap-3 sm:grid-cols-4">
          {images.map((src, index) => (
            <li key={src}>
              <button type="button" onClick={() => onOpenLightbox(index)} aria-label={`Open photo ${index + 1} of ${images.length}`} className="block w-full cursor-zoom-in overflow-hidden rounded-lg">
                <img src={src} alt={`${product.title}, photo ${index + 1}`} width={240} height={240} loading="lazy" decoding="async" className="aspect-square w-full object-cover transition-transform duration-500 hover:scale-105" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
    <div className="self-start rounded-lg bg-white p-6 sm:p-9">
      <h2 className="font-heading text-3xl font-bold">Specification</h2>
      <dl className="mt-5 border-t-2 border-primary">
        {(product.specs || []).map((spec) => (
          <div key={spec.label} className="grid gap-x-6 border-b border-border py-3 sm:grid-cols-[2fr_3fr]">
            <dt className="text-base text-muted-foreground">{spec.label}</dt>
            <dd className="text-lg font-semibold leading-snug tabular-nums">{spec.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

const ProductHowToApply = ({ product }: ProductProps) => {
  const steps = product.howToApply || [];
  if (steps.length === 0) return null;
  return (
    <section id="how-to-apply" className="scroll-mt-16 bg-leaf text-ink">
      <div aria-hidden="true" className="dot-border [--dot:var(--color-cloth)]" />
      <div className={`${wrap} grid gap-12 py-16 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:py-24`}>
        <Heading>How to apply {product.title}</Heading>
        <ul>
          {steps.map((step) => (
            <li key={step.step} className="border-t border-ink/30 py-6">
              <h3 className="font-heading text-2xl font-bold lg:text-3xl">{step.title}</h3>
              <p className="mt-2 max-w-[62ch] type-body">{step.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

const ProductBenefits = ({ product }: ProductProps) => {
  const list = product.benefits || [];
  if (list.length === 0) return null;
  return (
    <section className={`${wrap} py-20 lg:py-28`}>
      <Heading>What it does for the soil and the crop</Heading>
      <dl className="mt-12 grid gap-x-16 gap-y-10 sm:grid-cols-2">
        {list.map((benefit) => (
          <div key={benefit.title}>
            <dt className="font-heading text-2xl font-bold leading-tight">{benefit.title}</dt>
            <dd className="mt-2 max-w-[58ch] type-body-sm text-muted-foreground">{benefit.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

const ProductComparisonTable = ({ comparison }: { comparison?: Product["comparison"] }) => {
  if (!comparison?.rows?.length) return null;
  const headers = {
    feature: comparison.headers?.feature || "Feature",
    traditional: comparison.headers?.traditional || "Bentonite Granules",
    ours: comparison.headers?.ours || "Our Recipe Granules",
  };
  return (
    <section className="bg-white">
      <div className={`${wrap} py-20 lg:py-28`}>
        <Heading>{comparison.title || "Product Comparison"}</Heading>
        <table className="mt-12 block w-full text-left md:table">
          <thead className="hidden md:table-header-group">
            <tr className="font-heading text-xl font-bold">
              <th scope="col" className="w-[28%] border-b-2 border-primary py-4 pr-6">{headers.feature}</th>
              <th scope="col" className="w-[34%] border-b-2 border-primary px-6 py-4">{headers.traditional}</th>
              <th scope="col" className="rounded-t-lg bg-cloth px-6 py-4 text-white">{headers.ours}</th>
            </tr>
          </thead>
          <tbody className="block type-body-sm md:table-row-group">
            {comparison.rows.map((row) => (
              <tr key={row.feature} className="block border-b border-border py-5 md:table-row md:py-0">
                <th scope="row" className="block font-heading text-xl font-bold leading-snug md:table-cell md:border-b md:border-border md:py-4 md:pr-6 md:align-top md:text-lg">{row.feature}</th>
                <td className="mt-2 block text-muted-foreground md:table-cell md:border-b md:border-border md:px-6 md:py-4 md:align-top">
                  <span className="font-semibold md:hidden">{headers.traditional}: </span>{row.traditional}
                </td>
                <td className="mt-2 block rounded-lg bg-muted p-3 font-semibold md:table-cell md:rounded-none md:border-b md:border-border md:px-6 md:py-4 md:align-top">
                  <span className="md:hidden">{headers.ours}: </span>{row.ours}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

const RelatedProducts = ({ related }: { related: Product[] }) => (
  <section className={`${wrap} py-20 lg:py-24`}>
    <div className="flex flex-wrap items-end justify-between gap-5">
      <h2 className="font-heading text-4xl font-bold leading-none tracking-tight">Other products</h2>
      <Link to="/products" className="inline-flex min-h-11 items-center text-lg font-bold text-leaf-deep underline underline-offset-4">View all products</Link>
    </div>
    <ul className="mt-9 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
      {related.map((p) => (
        <li key={p.slug}>
          <Link to={`/products/${p.slug}`} className="group block">
            <Dish product={p} size="lg" className="w-full" />
            <span className="mt-3 block text-lg font-semibold leading-snug underline-offset-4 group-hover:underline">{p.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  </section>
);

interface ProductLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  images: string[];
  activeIndex: number;
  setActiveIndex: React.Dispatch<React.SetStateAction<number>>;
  title: string;
}

const ProductLightbox = ({
  isOpen,
  onClose,
  images,
  activeIndex,
  setActiveIndex,
  title,
}: ProductLightboxProps) => {
  const dialogRef = useModalFocus(isOpen, onClose);
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
      if (e.key === "ArrowRight") setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, images.length, onClose, setActiveIndex]);

  if (!isOpen || !images || images.length === 0) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 sm:p-4 animate-in fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} image viewer`}
      ref={dialogRef}
      tabIndex={-1}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute right-3 top-3 sm:right-6 sm:top-6 rounded-full bg-white/10 p-2.5 sm:p-3 text-white hover:bg-white/20 transition-colors duration-200 cursor-pointer"
        aria-label="Close lightbox"
      >
        <X className="h-5 w-5 sm:h-6 sm:w-6" />
      </button>

      {/* Navigation left */}
      {images.length > 1 && (
        <button
          onClick={() => setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
          className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 sm:p-3 text-white hover:bg-white/20 transition-colors duration-200 cursor-pointer"
          aria-label="Previous image"
        >
          <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
        </button>
      )}

      {/* Main Showcase Image */}
      <div className="max-h-[85vh] max-w-[95vw] sm:max-w-[85vw] overflow-hidden rounded-xl bg-neutral-900 border border-white/10 shadow-2xl flex flex-col justify-center items-center">
        <img
          src={images[activeIndex]}
          alt={`${title} slide`}
          decoding="async"
          className="max-h-[70vh] sm:max-h-[75vh] w-auto max-w-full object-contain"
        />
        {/* Caption */}
        <div className="w-full bg-neutral-900/90 py-2.5 sm:py-3 text-center type-label font-medium text-white/80 border-t border-white/5 text-xs sm:text-sm">
          Image {activeIndex + 1} of {images.length}: {title}
        </div>
      </div>

      {/* Navigation right */}
      {images.length > 1 && (
        <button
          onClick={() => setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
          className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 sm:p-3 text-white hover:bg-white/20 transition-colors duration-200 cursor-pointer"
          aria-label="Next image"
        >
          <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
        </button>
      )}
    </div>
  );
};

export const ProductDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (!product) {
    return <NotFoundPage />;
  }

  // Related products (max 6)
  const related = getRelatedProducts(product.slug).slice(0, 6);

  const articles = getBlogsForProduct(product.slug).slice(0, 3);

  // Gallery: get auto-discovered images for this product folder
  const gallery = getProductGallery(product.slug);

  // If there are gallery photos, show only them. Fall back to the cover image when no gallery exists.
  const allImages = gallery && gallery.length > 0 ? gallery : [product.imageUrl];

  const handleOpenLightbox = (index: number) => {
    setSelectedImageIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <SEOHead
        title={product.seoTitle || product.title}
        description={product.seoDescription || product.summary}
        canonical={`/products/${product.slug}`}
        ogImage={product.imageUrl}
        ogType="product"
        keywords={`${product.title}, ${product.title} manufacturer india, ${product.title} gujarat, ${product.category} fertilizer granules manufacturer, organic fertilizer manufacturer india, b2b fertilizer manufacturer gujarat, buy ${product.title} bulk, J K Fertilizers`}
        schema={[
          organizationSchema,
          buildProductSchema(product),
          buildProductHowToSchema(product),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: product.title, path: `/products/${product.slug}` },
          ]),
        ].filter(Boolean)}
      />
      <ProductHero product={product} onZoom={() => handleOpenLightbox(0)} />
      <ProductSpecs product={product} images={allImages} onOpenLightbox={handleOpenLightbox} />
      <ProductHowToApply product={product} />
      <ProductBenefits product={product} />
      <ProductComparisonTable comparison={product.comparison} />
      <ProductLightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={allImages}
        activeIndex={selectedImageIndex}
        setActiveIndex={setSelectedImageIndex}
        title={product.title}
      />
      <CtaBand
        title={`Interested in ${product.title}?`}
        text="Talk to our team about quantities, custom formulations, and supply agreements."
        primary={{ label: "Request a quote", to: quoteUrl(product.title) }}
      />
      {articles.length > 0 && (
        <section className={`${wrap} pt-16 lg:pt-24`}>
          <Heading>Read about {product.title}</Heading>
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((post) => <InsightCard key={post.slug} post={post} />)}
          </div>
        </section>
      )}
      <RelatedProducts related={related} />
    </>
  );
};
