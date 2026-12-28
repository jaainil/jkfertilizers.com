import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { CtaBand, FactRows, Heading, wrap } from "@/components/blocks";
import { SEOHead } from "@/components/SEOHead";
import { organizationSchema, commitmentPageSchema } from "@/data/seoSchemas";

const commitments = [
  {
    title: "Chemical-Free Formulations",
    desc: "100% organic and mineral-based inputs without synthetic fillers, reducing soil salt accumulation.",
  },
  {
    title: "FCO-Approved Manufacturing",
    desc: "Every product batch adheres to Fertilizer Control Order specifications with verified lab test records.",
  },
  {
    title: "Contract Manufacturing Support",
    desc: "Dedicated technical assistance, formulation adjustments, and private-label packaging for agribusiness partners.",
  },
  {
    title: "Precision Drum Granulation",
    desc: "Rotary drum processing and low-temperature drying ensure consistent 2–4 mm sizing and biological viability.",
  },
  {
    title: "Transparent Quality Records",
    desc: "Every dispatch includes lot-specific Certificates of Analysis covering moisture, density, and nutrient assays.",
  },
  {
    title: "Reliable B2B Supply",
    desc: "Up to 700 MT/day processing capacity in Vasad, Gujarat, supporting uninterrupted delivery during peak agricultural seasons.",
  },
];

const checks = [
  { title: "Raw materials", desc: "Tested before they go into production." },
  { title: "Moisture", desc: "Checked while granules are being made." },
  { title: "Crush strength", desc: "Measured on finished granules." },
];

export const CommitmentPage = () => (
  <>
    <SEOHead
      title="Fertilizer Quality Testing & FCO Approval | J K Fertilizers"
      description="See how J K Fertilizers tests every production run: raw materials, moisture and crush strength. FCO-approved manufacturing in Vasad, Anand, Gujarat."
      canonical="/commitment"
      ogImage="/images/commitment-1.webp"
      keywords="J K Fertilizers commitment, sustainable agriculture, organic farming commitment, eco-friendly fertilizers, quality assurance"
      schema={[organizationSchema, commitmentPageSchema]}
    />
    <PageHero
      title="Fertilizer Quality Testing & Sustainable Manufacturing"
      description="At J K Fertilizers, our manufacturing standards prioritize soil carbon restoration, FCO regulatory compliance, and dependable supply for agribusiness partners across India."
      imageSrc="/images/commitment-1.webp"
      imageAlt="Feed hopper and conveyor at the J K Fertilizers plant"
      primaryCta={<Button asChild variant="haldi" size="lg"><Link to="/contact">Contact us</Link></Button>}
      secondaryCta={<Button asChild variant="outlineLight" size="lg"><Link to="/products">View products</Link></Button>}
    />

    <section className={`${wrap} grid gap-12 py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:py-28`}>
      <Heading className="lg:sticky lg:top-28 lg:self-start" lead="Every claim on this page maps to something testable at the plant: FCO certification, batch lab results, and the specs our contracts are written against.">
        Six things you can hold us to
      </Heading>
      <FactRows items={commitments} />
    </section>

    <section className="on-cloth bg-cloth text-white">
      <div className="grid lg:grid-cols-[1.1fr_1fr]">
        <div className="px-5 py-16 sm:px-8 lg:ml-auto lg:max-w-[44rem] lg:py-24 lg:pr-16">
          <Heading lead="We run these checks on every production run at our Vasad plant.">How we test our fertilizer</Heading>
          <div className="mt-10"><FactRows light items={checks} /></div>
        </div>
        <Photo sizes="(min-width: 1024px) max(50vw, 72rem), 100vw" src="/images/lab.webp" alt="Samples in dishes under a laboratory microscope" width={1200} height={900} loading="lazy" decoding="async" className="aspect-[4/3] h-full w-full object-cover" />
      </div>
    </section>

    <section className={`${wrap} py-20 lg:py-28`}>
      <Heading>Inside the plant</Heading>
      <div className="mt-10 grid gap-4 sm:grid-cols-[1.6fr_1fr]">
        <Photo sizes="(min-width: 1024px) 50rem, (min-width: 640px) 60vw, calc(100vw - 2.5rem)" src="/images/commitment-2.webp" alt="Loader turning organic fertilizer heaps at the Vasad plant" width={1200} height={800} loading="lazy" decoding="async" className="aspect-[16/10] h-full w-full rounded-lg object-cover" />
        <Photo sizes="(min-width: 640px) 40vw, calc(100vw - 2.5rem)" src="/images/commitment-3.webp" alt="Coating pans and feed hoppers at the Vasad plant" width={800} height={800} loading="lazy" decoding="async" className="aspect-[4/3] h-full w-full rounded-lg object-cover" />
      </div>
    </section>

    <CtaBand title="Request a quote" text="Send your requirement. We reply within 24 hours, by email or phone." />
  </>
);
