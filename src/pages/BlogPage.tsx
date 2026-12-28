import { useState } from "react";
import { Link } from "react-router-dom";
import { InsightCard } from "@/components/InsightCard";
import { CtaBand, Heading, wrap } from "@/components/blocks";
import { SEOHead } from "@/components/SEOHead";
import { organizationSchema, blogPageSchema } from "@/data/seoSchemas";
import { getAllBlogs } from "@/lib/content";

const allPosts = getAllBlogs();
const categories = ["All", ...Array.from(new Set(allPosts.map((p) => p.topic).filter(Boolean)))];

const startHere = [
  { reader: "Growers", slug: "choose-the-right-fertilizer" },
  { reader: "Distributors", slug: "quality-systems-for-large-distribution" },
  { reader: "Fertilizer brands", slug: "stronger-base-granule-brand-promise" },
  { reader: "Procurement teams", slug: "b2b-supply-non-negotiables" },
].map(({ reader, slug }) => ({ reader, slug, title: allPosts.find((post) => post.slug === slug)?.title }));

export const BlogPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const posts = activeCategory === "All" ? allPosts : allPosts.filter((p) => p.topic === activeCategory);
  const [lead, ...rest] = posts;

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
      <div className={`${wrap} py-12 lg:py-20`}>
        <h1 className="max-w-4xl font-heading type-page-h1 font-extrabold">Organic Fertilizer &amp; Soil Health Articles</h1>
        <p className="mt-6 max-w-[58ch] type-body text-white/90">
          Guides to organic fertilizers, coated granules and soil health, plus advice on buying in bulk.
        </p>
      </div>
      <div aria-hidden="true" className="dot-border" />
    </section>

    <section className={`${wrap} py-12 lg:py-16`}>
      <div className="flex flex-wrap gap-x-6 gap-y-1 border-b-2 border-primary pb-3">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            aria-pressed={activeCategory === cat}
            className={`min-h-11 min-w-11 cursor-pointer text-left text-lg font-semibold decoration-[3px] underline-offset-8 hover:text-leaf-deep ${activeCategory === cat ? "text-leaf-deep underline" : ""}`}
          >
            {cat}
          </button>
        ))}
      </div>
      <h2 className="sr-only">{activeCategory === "All" ? "All articles" : activeCategory}</h2>
      <div className="mt-12 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-6">
        {lead && <div className="sm:col-span-2 lg:col-span-6 lg:max-w-5xl"><InsightCard post={lead} large /></div>}
        {rest.map((post) => (
          <div key={post.slug} className="lg:col-span-2"><InsightCard post={post} /></div>
        ))}
      </div>
    </section>

    <section className="bg-white">
      <div className={`${wrap} grid gap-10 py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-20`}>
        <Heading>Where to start</Heading>
        <dl className="border-t border-border">
          {startHere.map(({ reader, slug, title }) => (
            <div key={slug} className="grid gap-x-8 gap-y-1 border-b border-border py-5 sm:grid-cols-[minmax(0,2fr)_minmax(0,5fr)]">
              <dt className="font-heading text-xl font-bold leading-snug">{reader}</dt>
              <dd><Link to={`/blog/${slug}`} className="inline-flex min-h-11 items-center text-lg font-semibold leading-snug text-leaf-deep underline underline-offset-4 hover:text-ink sm:min-h-0">{title}</Link></dd>
            </div>
          ))}
        </dl>
      </div>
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
