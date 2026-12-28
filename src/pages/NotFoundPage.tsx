import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Dish } from "@/components/Dish";
import { wrap } from "@/components/blocks";
import { SEOHead } from "@/components/SEOHead";
import { products } from "@/data/products";

export const NotFoundPage = () => (
  <>
    <SEOHead
      title="404 - Page Not Found | J K Fertilizers"
      description="The page you are looking for does not exist or has been moved. Explore J K Fertilizers organic fertilizers, base granules, and services."
      canonical="/404"
      noindex={true}
    />
    <section className="on-cloth bg-cloth text-white">
      <div className={`${wrap} py-20 lg:py-28`}>
        <h1 className="font-heading type-page-h1 font-extrabold">Page Not Found</h1>
        <p className="mt-6 max-w-[56ch] type-body text-white/90">
          Sorry, we couldn't find the page you're looking for. The link may be broken or the page may have been moved to another location.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="haldi" size="lg"><Link to="/">Back to home</Link></Button>
          <Button asChild variant="outlineLight" size="lg"><Link to="/contact">Contact us</Link></Button>
        </div>
        <h2 className="mt-16 font-heading text-2xl font-bold">Looking for a product?</h2>
        <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <li key={p.slug}>
              <Link to={`/products/${p.slug}`} className="flex min-h-12 items-center gap-3 text-lg leading-snug hover:text-haldi">
                <Dish product={p} className="size-12 shrink-0" /> {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div aria-hidden="true" className="dot-border" />
    </section>
  </>
);
