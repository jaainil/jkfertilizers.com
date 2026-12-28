import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { CtaBand, FactRows, Heading, wrap } from "@/components/blocks";
import { SEOHead } from "@/components/SEOHead";
import { organizationSchema, portfolioPageSchema, portfolioItemListSchema } from "@/data/seoSchemas";
import organicManure from "@/content/products/organic-manure/1.webp";
import coated from "@/content/products/coated-base-granules-bio-npk/1.webp";
import mycorrhiza from "@/content/products/mycorrhiza-granules-biofertilizers/1.webp";
import packaging from "@/content/services/custom-packaging-solutions/packaging.webp";
import jobWork from "@/content/services/job-work-services/Job-Work-2-scaled.webp";
import leasing from "@/content/services/infrastructure-leasing/DSC00334-scaled.webp";
import warehouse from "@/content/services/warehouse-storage/DSC00185-scaled.webp";

const portfolioItems = [
  {
    title: "Organic Manure & PROM",
    category: "Products",
    image: organicManure,
    desc: "FCO-approved organic manure and phosphate-rich organic manure, packed from 1 kg retail bags to 1,000 kg jumbo bags.",
  },
  {
    title: "Custom Coated Granules",
    category: "Custom Coating",
    image: coated,
    desc: "Mineral carrier cores coated with bio-inoculants, humic acids, or micronutrients to customer specification.",
  },
  {
    title: "Mycorrhiza Biofertilizer Granules",
    category: "Products",
    image: mycorrhiza,
    desc: "Mycorrhiza bio-inoculant coated onto carrier granules, produced at the Vasad plant under FCO.",
  },
  {
    title: "Private-Label Packaging",
    category: "Packaging",
    image: packaging,
    desc: "Your brand printed on HDPE, PP woven, or laminated bags, with moisture liners where the cargo demands it.",
  },
  {
    title: "Toll Manufacturing",
    category: "Job Work",
    image: jobWork,
    desc: "Bring a formulation and a brand. We granulate, coat, bag, and dispatch under your label.",
  },
  {
    title: "Infrastructure Leasing",
    category: "Leasing",
    image: leasing,
    desc: "Granulation lines, warehouse bays, and bagging capacity available on lease inside the Vasad complex.",
  },
  {
    title: "100,000 Sq Ft Covered Storage",
    category: "Infrastructure",
    image: warehouse,
    desc: "Covered warehousing keeps finished stock dry year-round, with inventory management and pan-India dispatch.",
  },
  {
    title: "700 MT/Day Processing",
    category: "Bulk Supply",
    image: "/images/j-k-infra.webp",
    desc: "Rotary drum granulation lines with automated bagging, dispatching bulk orders across Indian states by road.",
  },
  {
    title: "In-House Batch QC",
    category: "Quality",
    image: "/images/dsc00371.webp",
    desc: "Moisture, crushing strength, and nutrient assay run on every batch before it leaves the plant.",
  },
];

export const PortfolioPage = () => (
  <>
    <SEOHead
      title="Agricultural Product Portfolio | J K Fertilizers"
      description="View the J K Fertilizers product portfolio: FCO-approved Organic Manure, PDM, PROM, Mycorrhiza Granules, and custom mineral base granules."
      canonical="/portfolio"
      ogImage="/images/about-4.webp"
      keywords="J K Fertilizers portfolio, organic fertilizer products, FCO approved fertilizers, mycorrhiza granules gujarat, prom fertilizer, pdm fertilizer"
      schema={[organizationSchema, portfolioPageSchema, portfolioItemListSchema]}
    />
    <PageHero
      title="Organic Fertilizer & Granule Portfolio"
      description="FCO-certified organic manures, bio-phosphates, potash sources, and custom mineral carrier granules manufactured in Vasad, Anand, Gujarat."
      imageSrc="/images/about-3.webp"
      imageAlt="J K Fertilizers building in Vasad"
      primaryCta={<Button asChild variant="haldi" size="lg"><Link to="/products">View all products</Link></Button>}
      secondaryCta={<Button asChild variant="outlineLight" size="lg"><Link to="/contact">Contact us</Link></Button>}
    />

    <section className={`${wrap} py-20 lg:py-28`}>
      <Heading>What the plant makes possible</Heading>
      <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-6">
        {portfolioItems.map((item, i) => {
          // Three narrow only in the second row, so nine items fill every row.
          const wide = [0, 1, 5, 6, 7, 8].includes(i);
          return (
            <li key={item.title} className={wide ? "lg:col-span-3" : "lg:col-span-2"}>
              <Photo src={item.image} sizes={`(min-width: 1024px) ${wide ? 41 : 27}rem, (min-width: 640px) 47vw, calc(100vw - 2.5rem)`} alt="" width={800} height={600} loading="lazy" decoding="async" className={`w-full rounded-lg object-cover ${wide ? "aspect-[16/10]" : "aspect-[4/3]"}`} />
              <h3 className="mt-4 font-heading text-2xl font-bold leading-tight">{item.title}</h3>
              <p className="mt-2 max-w-[56ch] type-body-sm text-muted-foreground">{item.desc}</p>
            </li>
          );
        })}
      </ul>
    </section>

    <section className="on-cloth bg-cloth text-white">
      <div aria-hidden="true" className="dot-border" />
      <div className={`${wrap} grid gap-12 py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-20 lg:py-24`}>
        <div>
          <Heading lead="We supply government programs, PSUs, corporate accounts, and distributors. Bulk contracts run on written specifications, batch test results, and scheduled dispatch.">Built for bulk buyers</Heading>
          <Button asChild variant="haldi" className="mt-8"><Link to="/contact">Become a partner</Link></Button>
        </div>
        <FactRows
          light
          items={[
            { title: "Trusted By Government Organizations" },
            { title: "Semi-Government & PSU Partnerships" },
            { title: "Corporate Client Relationships" },
            { title: "Pan-India Delivery Network" },
          ]}
        />
      </div>
    </section>

    <CtaBand
      title="Explore our complete product range"
      text="Browse organic manures, biofertilizers, and engineered mineral carrier granules for your agricultural requirements."
      primary={{ label: "View all products", to: "/products" }}
    />
  </>
);
