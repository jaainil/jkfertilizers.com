import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { CtaBand, Heading, wrap } from "@/components/blocks";
import { SEOHead } from "@/components/SEOHead";
import { organizationSchema, historyPageSchema } from "@/data/seoSchemas";
import baggingLine from "@/content/services/custom-packaging-solutions/packaging.webp";
import coatingPans from "@/content/services/granule-technology/Machinery-9-scaled.webp";

const timeline = [
  {
    year: "2006",
    title: "Founding in Anand, Gujarat",
    description: "Founded in 2006 by Mr. Akash Dadhania, J K Fertilizers commenced commercial operations with its first dedicated organic manure manufacturing facility in Anand district.",
    image: "/images/drone-view-3.webp",
  },
  {
    year: "2010",
    title: "Granulation Capacity Expansion",
    description: "Established a 100 MT/day granule production unit and upgraded raw material handling systems to serve growing regional demand for solid fertilizers.",
    image: "/images/capacity-expansion.webp",
  },
  {
    year: "2012",
    title: "Commissioning 400 MT Granulation Plant",
    description: "Commissioned a 400 MT/day rotary drum granulation line and a 200 MT/day powder processing facility, expanding institutional supply across Western India.",
    image: "/images/granulation-plant.webp",
  },
  {
    year: "2018",
    title: "Specialized Coating Lines & Liquid Plant",
    description: "Added dedicated rotary drum coating lines (30, 60, and 100 MT capacity) for bio-inoculants and micronutrients, alongside a 15,000-liter liquid formulation unit.",
    image: "/images/diversifying-machinery.webp",
  },
  {
    year: "2020",
    title: "Scaling Throughput to 700 MT/Day",
    description: "Expanded total processing throughput across granulation, blending, and drying units to 700 MT per day, backed by automated bagging systems.",
    image: "/images/unprecedented-growth.webp",
  },
  {
    year: "2022",
    title: "Mineral Carrier Infrastructure & Godowns",
    description: "Launched dedicated mineral carrier granulation lines (gypsum, dolomite, silica) with expanded covered warehouse godowns to support large-scale contract manufacturing.",
    image: "/images/transforming-agriculture.webp",
  },
  {
    year: "2024",
    title: "Mycorrhiza Technical & Automated Bottling",
    description: "Commissioned an in-house technical mycorrhizal spore production facility and automated liquid bottling lines, expanding biological crop nutrition solutions.",
    image: "/images/pioneering-innovation.webp",
  },
];

const machineryGallery = [
  { src: "/images/granulation-plant.webp", title: "Granule Production Machinery", desc: "Rotary drum granulation line for uniform 2–4 mm organic and mineral granules." },
  { src: coatingPans, title: "Customized Coating Plant", desc: "Rotary coating drums for applying mycorrhizal spores, humic acid, and micronutrients." },
  { src: "/images/machinery-6.webp", title: "Raw Material Processing", desc: "Crushing, screening, and proportioning of mineral and organic substrates." },
  { src: baggingLine, title: "Vasad Packaging Unit", desc: "Automated bagging, stitching, and palletizing lines for commercial dispatch." },
];

export const HistoryPage = () => (
  <>
    <SEOHead
      title="Company History & Milestones | J K Fertilizers Gujarat"
      description="Discover the history of J K Fertilizers since 2006. From our first organic manure unit to 700 MT/day processing capacity in Vasad, Gujarat."
      canonical="/history"
      ogImage="/images/drone-view-3.webp"
      keywords="J K Fertilizers history, organic fertilizer manufacturer history, Vasad granulation plant, Akash Dadhania, fertilizer timeline"
      schema={[organizationSchema, historyPageSchema]}
    />
    <PageHero
      title="Manufacturing Organic Fertilizers in Gujarat Since 2006"
      description="Two decades of continuous investment in granulation engineering, quality testing, and agricultural manufacturing infrastructure."
      imageSrc="/images/drone-view-3.webp"
      imageAlt="Aerial view of the J K Fertilizers manufacturing complex among fields"
      primaryCta={<Button asChild variant="haldi" size="lg"><Link to="/contact">Contact us</Link></Button>}
      secondaryCta={<Button asChild variant="outlineLight" size="lg"><Link to="/about">Our team and values</Link></Button>}
    />

    <section className={`${wrap} py-20 lg:py-28`}>
      <Heading lead="From one organic manure facility to 700 MT a day, year by year.">How the plant grew</Heading>
      <ol className="mt-14 grid gap-14 lg:gap-0">
        {timeline.map((item, index) => (
          <li key={item.year} className="group grid gap-6 lg:grid-cols-[14rem_26px_1fr] lg:gap-10">
            <p className="font-heading text-6xl font-extrabold leading-none tracking-tight text-leaf-deep lg:pt-1 lg:text-right lg:text-7xl">{item.year}</p>
            <div aria-hidden="true" className="hidden bg-[radial-gradient(circle,transparent_2.5px,var(--color-cloth)_3px_5.5px,transparent_6px)] bg-size-[26px_22px] bg-repeat-round lg:block" />
            <div className={`grid gap-6 sm:grid-cols-2 sm:gap-10 ${index < timeline.length - 1 ? "lg:pb-20" : ""}`}>
              <Photo src={item.image} sizes="(min-width: 1024px) 31rem, (min-width: 640px) 46vw, calc(100vw - 2.5rem)" alt="" width={800} height={600} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-lg object-cover" />
              <div>
                <h3 className="font-heading text-3xl font-bold leading-tight text-balance">{item.title}</h3>
                <p className="mt-3 max-w-[48ch] type-body-sm text-muted-foreground">{item.description}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>

    <section className="on-cloth bg-cloth text-white">
      <div aria-hidden="true" className="dot-border" />
      <div className={`${wrap} py-16 lg:py-24`}>
        <Heading lead="Drum granulation, coating, raw material handling and bagging, all inside the Vasad complex.">The machines today</Heading>
        <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2">
          {machineryGallery.map((item) => (
            <li key={item.title}>
              <Photo src={item.src} sizes="(min-width: 1024px) 41rem, (min-width: 640px) 47vw, calc(100vw - 2.5rem)" alt="" width={800} height={500} loading="lazy" decoding="async" className="aspect-[16/10] w-full rounded-lg object-cover" />
              <h3 className="mt-4 font-heading text-2xl font-bold">{item.title}</h3>
              <p className="mt-1 max-w-[52ch] type-body-sm text-white/85">{item.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <CtaBand
      title="Twenty years of granulation, one address"
      text="The same Vasad plant has run since 2006. Ask us for the capacity, specifications, and lead times that fit your requirement."
      primary={{ label: "Contact us", to: "/contact" }}
      secondary={{ label: "View products", to: "/products" }}
    />
  </>
);
