import { useState } from "react";
import { InsightCard } from "@/components/InsightCard";
import { CtaBand, FactRows, Heading, wrap } from "@/components/blocks";
import { SEOHead } from "@/components/SEOHead";
import { organizationSchema, blogPageSchema } from "@/data/seoSchemas";
import { getAllBlogs } from "@/lib/content";

const allPosts = getAllBlogs();
const categories = ["All", ...Array.from(new Set(allPosts.map((p) => p.topic).filter(Boolean)))];

const audienceCards = [
  {
    title: "For Distributors",
    desc: "Show buyers that your manufacturing partner can protect consistency, scale, and response speed across market demand cycles.",
  },
  {
    title: "For Fertilizer Brands",
    desc: "Position custom recipe granules as a strategic manufacturing advantage, not just an operational detail.",
  },
  {
    title: "For Procurement Teams",
    desc: "Highlight quality checks, process clarity, and dispatch discipline to reduce vendor uncertainty during evaluation.",
  },
];

export const BlogPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const posts = activeCategory === "All" ? allPosts : allPosts.filter((p) => p.topic === activeCategory);
  const [lead, ...rest] = posts;

  return (
  <>
    <SEOHead
      title="Agriculture & Fertilizer Blog | J K Fertilizers Insights"
      description="Expert insights on organic fertilizer manufacturing, custom granule formulation, B2B procurement tips, sustainable agriculture, and quality assurance. Anand, Gujarat."
      canonical="/blog"
      ogImage="/images/granules.webp"
      keywords="fertilizer industry blog, organic agriculture insights, b2b fertilizer procurement, granule fertilizer trends, sustainable agriculture india, fertilizer manufacturing blog gujarat, custom formulation insights"
      schema={[organizationSchema, blogPageSchema]}
    />
    <section className="on-cloth bg-cloth text-white">
      <div className={`${wrap} py-12 lg:py-20`}>
        <h1 className="max-w-4xl font-heading type-page-h1 font-extrabold">Latest News &amp; Articles</h1>
        <p className="mt-6 max-w-[58ch] type-body text-white/90">
          Explore our latest insights on sustainable agriculture, organic fertilizer technology, and manufacturing innovations for our B2B partners.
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
            className={`min-h-11 cursor-pointer text-lg font-semibold decoration-[3px] underline-offset-8 hover:text-leaf-deep ${activeCategory === cat ? "text-leaf-deep underline" : ""}`}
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
        <Heading>Insights for every B2B stakeholder</Heading>
        <FactRows items={audienceCards} />
      </div>
    </section>

    <CtaBand
      title="Reading is one thing. Walking the plant is another."
      text="Site visits at our Vasad facility can be scheduled on working days. See the granulation lines before you commit to a supplier."
      primary={{ label: "Book a site visit", to: "/contact" }}
      secondary={{ label: "View our products", to: "/products" }}
    />
  </>
  );
};
