import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { CtaBand, FactRows, Heading, wrap } from "@/components/blocks";
import { SEOHead } from "@/components/SEOHead";
import { organizationSchema, aboutPageSchema } from "@/data/seoSchemas";
import { company } from "@/data/siteData";
import baggingLine from "@/content/services/custom-packaging-solutions/packaging.webp";
import warehouse from "@/content/services/warehouse-storage/DSC00127-scaled.webp";
import mixers from "@/content/services/job-work-services/Job-Work-2-scaled.webp";

const valuesList = [
  {
    title: "Sustainability",
    desc: "Creating products that protect and enrich the environment.",
  },
  {
    title: "Absolute Quality",
    desc: "Ensuring unmatched product integrity through rigorous standards.",
  },
  {
    title: "Innovation",
    desc: "Continuously improving to serve farmers better.",
  },
  {
    title: "Customer-Centricity",
    desc: "Specs written around the client's crop, soil, and packaging format.",
  },
];

const gallery = [
  { src: "/images/dsc00411.webp", alt: "Rotary drum granulation equipment", className: "col-span-2 aspect-[16/9]" },
  { src: baggingLine, alt: "Automated bagging line at the Vasad plant", className: "aspect-square" },
  { src: warehouse, alt: "Covered warehouse bays at the Vasad complex", className: "aspect-square" },
];

export const AboutPage = () => (
  <>
    <SEOHead
      title="About J K Fertilizers | Fertilizer Manufacturer Gujarat"
      description="Learn about J K Fertilizers, founded in 2006 by Akash Dadhania in Anand, Gujarat. FCO-approved Organic Manure, PROM, PDM, and custom granule manufacturing."
      canonical="/about"
      ogImage="/images/dsc00161.webp"
      keywords="about J K Fertilizers, organic fertilizer manufacturer gujarat, fertilizer company anand gujarat, Akash Dadhania, J K Fertilizers history, fertilizer manufacturer since 2006"
      schema={[organizationSchema, aboutPageSchema]}
    />
    <PageHero
      title="Organic Fertilizer & Mineral Granule Manufacturing in Gujarat"
      description="Supplying FCO-approved organic manures, biofertilizers, and custom carrier granules from our 700 MT/day processing facility in Vasad, Anand."
      imageSrc={mixers}
      imageAlt="Workers filling sacks beside the mixers at the Vasad plant"
      primaryCta={<Button asChild variant="haldi" size="lg"><Link to="/contact">Contact us</Link></Button>}
      secondaryCta={<Button asChild variant="outlineLight" size="lg"><Link to="/products">View products</Link></Button>}
    />

    <section className={`${wrap} grid gap-12 py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:py-28`}>
      <div className="self-center">
        <Heading>A manufacturer, not a trader</Heading>
        <p className="mt-6 type-body text-muted-foreground">
          J K Fertilizers has manufactured organic fertilizer in Anand district since <strong className="text-foreground">2006</strong>. The plant at Vasad runs rotary drum granulation lines with automated bagging, and every product is certified under FCO.
        </p>
        <p className="mt-5 type-body text-muted-foreground">
          We make our own granules, coat them to customer specification, and test each batch before dispatch. Brands also use the plant for private-label and toll manufacturing.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {gallery.map(({ src, alt, className }) => (
          <Photo key={src} src={src} alt={alt} width={800} height={600} loading="lazy" decoding="async" className={`w-full rounded-lg object-cover ${className}`} />
        ))}
      </div>
    </section>

    <section className="bg-leaf text-ink">
      <div aria-hidden="true" className="dot-border [--dot:var(--color-cloth)]" />
      <div className={`${wrap} grid gap-12 py-16 lg:grid-cols-[1.5fr_1fr] lg:gap-20 lg:py-24`}>
        <div>
          <h2 className="font-heading type-section-h2 font-bold">Our mission</h2>
          <p className="mt-5 max-w-[32ch] text-2xl font-medium leading-snug lg:text-3xl">
            To sustainably advance agricultural productivity and soil health through effective, eco-friendly fertilizer manufacturing.
          </p>
        </div>
        <div>
          <h2 className="font-heading type-section-h2 font-bold">Our vision</h2>
          <p className="mt-5 type-body">
            To lead a global movement toward sustainable farming by empowering farmers with quality organic fertilizers that nourish both the land and the future.
          </p>
        </div>
      </div>
    </section>

    <section className={`${wrap} grid gap-12 py-20 lg:grid-cols-[1fr_1.2fr] lg:gap-20 lg:py-28`}>
      <Heading lead="Every product is tested in our own lab before dispatch. Moisture, crushing strength, and nutrient content are checked on every lot, and the results travel with the shipment.">
        Quality control, batch by batch
      </Heading>
      <FactRows items={valuesList} />
    </section>

    <section className="on-cloth bg-cloth text-white">
      <div className="grid lg:grid-cols-2">
        <Photo sizes="(min-width: 1024px) 50vw, 100vw" src="/images/j-k-infra.webp" alt="Granulation hall at the J K Fertilizers plant" width={1200} height={800} loading="lazy" decoding="async" className="aspect-[4/3] h-full w-full object-cover" />
        <div className="px-5 py-16 sm:px-8 lg:max-w-[42rem] lg:py-24 lg:pl-16">
          <Heading>Walk the plant</Heading>
          <p className="mt-6 type-body text-white/90">
            Founded in 2006 by Mr. Akash Dadhania, J K Fertilizers operates a 700 MT/day processing plant in Vasad, Anand. We manufacture FCO-certified organic fertilizers, secondary mineral carriers, and customized bio-coatings for farmers and fertilizer brands across India.
          </p>
          <p className="mt-5 type-body text-white/90">
            See the granulation lines, bagging, and warehouse for yourself. Site visits at our Vasad facility can be scheduled on working days.
          </p>
          <address className="mt-5 type-body not-italic text-white/90">{company.address}</address>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="haldi"><Link to="/contact">Book a site visit</Link></Button>
            <Button asChild variant="outlineLight"><Link to="/history">See our history</Link></Button>
          </div>
        </div>
      </div>
    </section>

    <CtaBand title="Request a quote" text="Send your product and tonnage requirement. We reply within 24 hours, by email or phone." />
  </>
);
