import { useSyncExternalStore } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { InsightCard } from "@/components/InsightCard";
import { CtaBand, wrap } from "@/components/blocks";
import { SEOHead } from "@/components/SEOHead";
import { organizationSchema, blogPageSchema } from "@/data/seoSchemas";
import { getAllBlogs } from "@/lib/content";

const allPosts = getAllBlogs();
// Cards name the same group as the filters above them.
const listed = allPosts.map((post) => ({ ...post, topic: post.category ?? post.topic }));
// Any other group used by a post gets its own filter after these.
const categories = [...new Set(["Organic fertilizers", "Granules and coatings", "Soil and crops", "Bulk buying", ...listed.map((post) => post.topic).filter(Boolean)])];
const filters = [
  { label: "All", posts: listed },
  ...categories.map((label) => ({ label, posts: listed.filter((post) => post.topic === label) })).filter(({ posts }) => posts.length > 0),
];

// The prerendered page shows every article. The filter in the URL applies after hydration.
const subscribeToHydration = () => () => {};
const isClient = () => true;
const isServer = () => false;

const startHere = [
  { reader: "Growers", slug: "choose-the-right-fertilizer" },
  { reader: "Distributors", slug: "quality-systems-for-large-distribution" },
  { reader: "Fertilizer brands", slug: "stronger-base-granule-brand-promise" },
  { reader: "Procurement teams", slug: "b2b-supply-non-negotiables" },
].map(({ reader, slug }) => ({ reader, slug, title: allPosts.find((post) => post.slug === slug)?.title }));

export const BlogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const hydrated = useSyncExternalStore(subscribeToHydration, isClient, isServer);
  const requested = hydrated ? searchParams.get("topic") : null;
  const active = filters.find(({ label }) => label === requested) ?? filters[0];
  const [lead, ...rest] = active.posts;

  return (
  <>
    <SEOHead
      title="Organic Fertilizer & Soil Health Blog"
      description="Guides to PROM, mycorrhiza, micronutrients, coated granules and soil health, plus bulk buying advice from an organic fertilizer manufacturer in Gujarat."
      canonical="/blog"
      ogImage="/images/granules.webp"
      keywords="fertilizer industry blog, organic agriculture insights, b2b fertilizer procurement, granule fertilizer trends, sustainable agriculture india, fertilizer manufacturing blog gujarat, custom formulation insights"
      schema={[organizationSchema, blogPageSchema]}
    />
    <section className="on-cloth bg-cloth text-white">
      <div className={`${wrap} grid gap-10 py-12 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16 lg:py-16`}>
        <div>
          <h1 className="font-heading type-page-h1 font-extrabold">Organic Fertilizer &amp; Soil Health Articles</h1>
          <p className="mt-6 max-w-[58ch] type-body text-white/90">
            Guides to organic fertilizers, coated granules and soil health, plus advice on buying in bulk.
          </p>
        </div>
        <div>
          <h2 className="font-heading text-3xl font-bold leading-tight">Where to start</h2>
          <dl className="mt-4 border-t border-white/25">
            {startHere.map(({ reader, slug, title }) => (
              <div key={slug} className="grid gap-x-6 border-b border-white/25 py-3 sm:grid-cols-[11rem_minmax(0,1fr)]">
                <dt className="font-heading text-xl font-bold leading-snug">{reader}</dt>
                <dd><Link to={`/blog/${slug}`} className="inline-flex min-h-11 items-center text-base font-semibold leading-snug underline underline-offset-4 hover:text-haldi sm:min-h-0">{title}</Link></dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div aria-hidden="true" className="dot-border" />
    </section>

    <section className={`${wrap} py-12 lg:py-16`}>
      <div role="group" aria-label="Filter articles by topic" className="flex flex-wrap gap-x-7 gap-y-1 border-b-2 border-primary pb-3">
        {filters.map(({ label, posts }) => (
          <button
            key={label}
            type="button"
            onClick={() => setSearchParams(label === "All" ? {} : { topic: label }, { replace: true })}
            aria-pressed={active.label === label}
            className={`min-h-11 min-w-11 cursor-pointer text-left font-heading text-xl font-bold decoration-[3px] underline-offset-8 hover:text-leaf-deep ${active.label === label ? "text-leaf-deep underline" : ""}`}
          >
            {label} <span className="font-medium tabular-nums">({posts.length})</span>
          </button>
        ))}
      </div>
      <h2 className="sr-only">{active.label === "All" ? "All articles" : active.label}</h2>
      <p role="status" className="sr-only">{active.posts.length} articles shown</p>
      {lead && <div className="mt-10 lg:mt-12"><InsightCard key={lead.slug} post={lead} layout="lead" /></div>}
      <ul className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2 sm:gap-y-14 lg:mt-16 lg:grid-cols-3">
        {rest.map((post) => <li key={post.slug}><InsightCard post={post} layout="list" /></li>)}
      </ul>
    </section>

    <CtaBand
      title="Reading is one thing. Walking the plant is another."
      text="Site visits at our Vasad facility can be scheduled on working days. See the granulation lines before you commit to a supplier."
      primary={{ label: "Book a site visit", to: "/contact" }}
      secondary={{ label: "View products", to: "/products" }}
    />
  </>
  );
};
