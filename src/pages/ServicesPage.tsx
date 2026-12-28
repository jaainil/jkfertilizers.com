import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { InquiryForm } from "@/components/InquiryForm";
import { ServiceRows } from "@/components/ServiceRows";
import { Heading, Quotes, wrap } from "@/components/blocks";
import { SEOHead } from "@/components/SEOHead";
import { organizationSchema, servicesSchema } from "@/data/seoSchemas";
import { company } from "@/data/siteData";
import drum from "@/content/services/job-work-services/DSC00459-scaled.webp";

const coreFeatures = [
  "No Chemicals Used",
  "No Preservatives Added",
  "Sustainable Practices",
  "Affordable Quality",
  "Environmental Responsibility",
];

const processSteps = [
  {
    step: "01",
    title: "Requirement Analysis",
    description: "We understand your specific needs, crop requirements, and operational goals to recommend the right solution.",
  },
  {
    step: "02",
    title: "Custom Manufacturing",
    description: "Our facilities produce high-quality organic fertilizers and coated granules tailored to your specifications.",
  },
  {
    step: "03",
    title: "Quality Testing",
    description: "Every batch undergoes rigorous quality testing to ensure consistency, purity, and effectiveness before dispatch.",
  },
  {
    step: "04",
    title: "Timely Delivery",
    description: "Finished goods are carefully packed and dispatched with reliable logistics support for on-time delivery across India.",
  },
];

const testimonials = [
  {
    name: "Sanjay Shah",
    title: "Director, Green Leaf Agri Inputs",
    quote: "J K Fertilizers has provided consistent contract manufacturing for our organic lines. Batch test results are dependable and dispatches arrive on schedule.",
  },
  {
    name: "Ms. Kavita Naik",
    title: "Agronomy Consultant",
    quote: "J K Fertilizers delivers consistent mineral carrier granules and bio-coatings. Their formulations provide predictable nutrient release in field trials.",
  },
  {
    name: "Mr. S Suresh",
    title: "Director, Bay Leaf Agro Products",
    quote: "We partner with J K Fertilizers for toll granulation and private-label packaging. Their FCO compliance documentation makes regulatory audits straightforward.",
  },
];

export const ServicesPage = () => (
  <>
    <SEOHead
      title="Fertilizer Manufacturing & Job Work Services | J K Fertilizers"
      description="Contract manufacturing, custom granulation, packaging, and infrastructure leasing for organic fertilizer brands across India. Vasad, Anand, Gujarat."
      canonical="/services"
      ogImage="/images/about-1.webp"
      keywords="organic fertilizer manufacturing services, granule technology, infrastructure leasing fertilizer, custom packaging agriculture, job work fertilizer manufacturer, warehouse storage gujarat"
      schema={[organizationSchema, servicesSchema]}
    />
    <PageHero
      title="Contract Manufacturing & Granulation Services"
      description="High-capacity toll granulation, private-label packaging, bio-coating, and infrastructure leasing from our 700 MT/day processing facility in Vasad, Anand, Gujarat."
      imageSrc={drum}
      imageAlt="Rotary drum granulation line at the Vasad plant"
      primaryCta={<Button asChild variant="haldi" size="lg"><a href="#inquiry">Discuss a requirement</a></Button>}
      secondaryCta={<Button asChild variant="outlineLight" size="lg"><Link to="/products">View products</Link></Button>}
    />

    <section className={`${wrap} py-20 lg:py-28`}>
      <Heading>Granulation, coating, packaging, storage, and leasing, all inside one complex</Heading>
      <div className="mt-12"><ServiceRows /></div>
    </section>

    <section className="on-cloth bg-cloth text-white">
      <div aria-hidden="true" className="dot-border" />
      <div className={`${wrap} py-16 lg:py-24`}>
        <Heading lead="A structured manufacturing workflow from raw material intake to final lot dispatch.">From requirement to dispatch</Heading>
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {processSteps.map((step, index) => (
            <li key={step.title}>
              <p aria-hidden="true" className="flex items-center gap-3">
                <span className="grid size-14 shrink-0 place-items-center rounded-full border-[5px] border-haldi font-heading text-2xl font-extrabold leading-none">{index + 1}</span>
                <span className="dot-border flex-1 [--dot:#ffffff]" />
              </p>
              <h3 className="mt-5 font-heading text-2xl font-bold">{step.title}</h3>
              <p className="mt-2 type-body-sm text-white/85">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className={`${wrap} grid gap-12 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28`}>
      <Photo src="/images/granulation-plant.webp" alt="Granulation machinery at the Vasad plant" width={1200} height={900} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-lg object-cover" />
      <div>
        <Heading lead="At J K Fertilizers, our processing operations support agricultural companies with custom recipe blending, rotary drum granulation, and private-label packaging backed by in-house laboratory testing.">
          Industrial scale granulation with laboratory verification
        </Heading>
        <ul className="mt-8 grid gap-x-8 border-t border-border font-heading text-xl font-bold sm:grid-cols-2">
          {coreFeatures.map((feature) => <li key={feature} className="border-b border-border py-3">{feature}</li>)}
        </ul>
      </div>
    </section>

    <section className="bg-leaf text-ink">
      <div aria-hidden="true" className="dot-border [--dot:var(--color-cloth)]" />
      <div className={`${wrap} py-16 lg:py-24`}>
        <h2 className="sr-only">What customers say</h2>
        <Quotes items={testimonials} />
      </div>
    </section>

    <section id="inquiry" className="on-cloth scroll-mt-20 bg-cloth text-white">
      <div aria-hidden="true" className="dot-border" />
      <div className={`${wrap} grid gap-12 py-16 lg:grid-cols-[1fr_1.15fr] lg:gap-20 lg:py-24`}>
        <div>
          <Heading lead="Send your product and tonnage. Our team replies within 24 hours with commercial terms or a technical follow-up.">Request a quote</Heading>
          <p className="mt-10"><a href={`tel:${company.phoneRaw}`} className="font-heading text-4xl font-extrabold text-haldi hover:underline lg:text-5xl">{company.phoneDisplay}</a></p>
          <p className="mt-3 flex flex-col items-start text-lg">
            {company.emails.map((email) => <a key={email} href={`mailto:${email}`} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-haldi">{email}</a>)}
          </p>
          <address className="mt-6 max-w-[38ch] type-body not-italic text-white/90">{company.address}</address>
        </div>
        <InquiryForm description="For a quote, include the product, quantity and delivery location." />
      </div>
    </section>
  </>
);
