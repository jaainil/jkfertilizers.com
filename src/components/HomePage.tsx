import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Phone } from "lucide-react";
import { products, getProductBySlug, type Product } from "@/data/products";
import { BandhaniField } from "@/components/BandhaniField";
import { Dish, preloadDish } from "@/components/Dish";
import { BrochureLink } from "@/components/BrochureLink";
import { InquiryForm, type QuoteRequest } from "@/components/InquiryForm";
import { QuoteDialog } from "@/components/QuoteDialog";
import { Photo } from "@/components/Photo";
import { InsightCard } from "@/components/InsightCard";
import { ServiceRows } from "@/components/ServiceRows";
import { FactRows, Faqs, Heading, Quotes, wrap } from "@/components/blocks";
import { SEOHead } from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { organizationSchema, websiteSchema, buildFaqSchema } from "@/data/seoSchemas";
import { company } from "@/data/siteData";
import { getAllBlogs } from "@/lib/content";
import plantFloor from "@/content/services/job-work-services/DSC00459-scaled.webp";

const home = {
  heroTitle: "Organic Fertilizer & Granule Manufacturer in Gujarat",
  heroSubtitle:
    "Manufacturing FCO-approved Organic Manure, PROM, PDM, and custom mineral-coated granules with 700 MT/day processing capacity in Vasad, Anand.",
  aboutDetails:
    "Founded in 2006 in Anand, Gujarat, J K Fertilizers manufactures FCO-approved organic fertilizers, mineral base granules, and customized bio-inoculated products. With a 700 MT/day processing complex in Vasad, we supply bulk agricultural inputs, private-label packaging, and toll manufacturing for agribusiness brands across India.",
};

const insightPosts = getAllBlogs().slice(0, 3);

const testimonials = [
  {
    quote: "J K Fertilizers' PROM and Organic Manure gave us remarkable soil enrichment within one crop cycle. Exceptional consistency in granule size.",
    name: "Dr. Arvind Patel",
    title: "Commercial Grower & Agro Consultant, Gujarat",
  },
  {
    quote: "Their job-work and custom formulation services have been outstanding. Prompt delivery, strict FCO compliance, and high coating efficiency.",
    name: "Rajeshwar Sharma",
    title: "Director, Agro-Chemical Brand Partner",
  },
  {
    quote: "Switching to J K Fertilizers' mycorrhiza biofertilizer improved our crop root biomass significantly while reducing synthetic dependency.",
    name: "Mukeshbhai Desai",
    title: "Progressive Farmer, Anand District",
  },
];

const batchChecks = [{ title: "Moisture" }, { title: "Crushing strength" }, { title: "Nutrient assay" }];

const faqs = [
  {
    q: "What products and services does J K Fertilizers offer?",
    a: "We manufacture FCO-approved Organic Manure, PROM, PDM, Mycorrhiza granules, and custom mineral base granules. We also provide contract manufacturing (job work), custom packaging, granule coating, and infrastructure leasing.",
  },
  {
    q: "Are your fertilizer products certified under the Fertilizer Control Order (FCO)?",
    a: "Yes. All our products, including Organic Manure, PROM, PDM, and Mycorrhiza biofertilizers, are fully certified under the Fertilizer Control Order (FCO), Government of India, meeting all regulatory quality parameters.",
  },
  {
    q: "What is your manufacturing and processing capacity?",
    a: "Our manufacturing complex in Vasad, Anand, Gujarat has a daily processing capacity of up to 700 MT per day, equipped with rotary drum granulators, automated packing lines, and large-capacity covered storage.",
  },
  {
    q: "Do you supply bulk orders and private-label contract manufacturing?",
    a: "Yes, we specialize in B2B supply, institutional bulk orders, and private-label toll manufacturing. We package finished goods in branded 1 kg to 50 kg bags or 1,000 kg jumbo bags according to client specifications.",
  },
];

const firstProduct = Math.max(0, products.findIndex((p) => p.slug === "pancharatna-base-granules"));

const CENTRE_DISH = "(min-width: 1024px) 14rem, (min-width: 640px) 11rem, 8rem";

const HomeHero = () => {
  const [active, setActive] = useState(firstProduct);
  const [touched, setTouched] = useState(false);
  const product = products[active];

  const choose = (index: number) => {
    setTouched(true);
    setActive(index);
  };

  // After the first pick, fetch the dishes on either side so the arrows feel instant.
  useEffect(() => {
    if (!touched) return;
    for (const by of [1, -1]) preloadDish(products[(active + by + products.length) % products.length], CENTRE_DISH);
  }, [touched, active]);

  return (
    <section className="on-cloth relative overflow-hidden bg-cloth text-white" data-testid="home-hero">
      <div className={`${wrap} relative grid gap-6 pb-10 pt-10 lg:min-h-[44rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:pb-16 lg:pt-14`}>
        <div className="relative z-10 self-center">
          <h1 className="font-heading type-hero-h1 font-extrabold">{home.heroTitle}</h1>
          <p className="mt-6 max-w-[46ch] type-body text-white/90">{home.heroSubtitle}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="haldi" size="lg" id="home-primary-action">
              <Link to="/products">View products</Link>
            </Button>
            <Button asChild variant="outlineLight" size="lg">
              <a href={`tel:${company.phoneRaw}`}><Phone aria-hidden="true" /> Call us</a>
            </Button>
          </div>
          <BrochureLink className="mt-3" />
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[26rem] sm:max-w-[34rem] lg:max-w-none lg:self-center">
          {/* The cloth runs off the right edge on wide screens. */}
          <div className="absolute -inset-[7%] sm:inset-0 lg:-inset-y-[9%] lg:-right-[18%] lg:left-0">
            <BandhaniField index={active} className="absolute inset-0 aspect-square w-full" />
            <div className="absolute left-0 top-0 aspect-square w-full">
              <Link to={`/products/${product.slug}`} className="absolute left-1/2 top-1/2 block w-[31%] -translate-x-1/2 -translate-y-1/2 rounded-full" aria-label={`See ${product.title}`}>
                <Dish key={product.slug} product={product} size="lg" sizes={CENTRE_DISH} eager className={touched ? "dish-roll w-full" : "w-full"} />
              </Link>
              <ul aria-label="Choose a product">
                {products.map((p, i) => {
                  const angle = (i / products.length) * 2 * Math.PI - Math.PI / 2;
                  return (
                    <li
                      key={p.slug}
                      className="absolute w-[8.4%] -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${(50 + Math.cos(angle) * 22.6).toFixed(3)}%`, top: `${(50 + Math.sin(angle) * 22.6).toFixed(3)}%` }}
                    >
                      <button
                        type="button"
                        onClick={() => choose(i)}
                        aria-pressed={i === active}
                        aria-label={p.title}
                        title={p.title}
                        className={`block w-full cursor-pointer rounded-full transition-transform duration-300 hover:scale-115 focus-visible:outline-3! focus-visible:outline-offset-[7px]! focus-visible:outline-white! ${
                          i === active ? "ring-3 ring-haldi ring-offset-2 ring-offset-cloth" : ""
                        }`}
                      >
                        <Dish product={p} eager className="w-full" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        <div className="relative z-10 lg:absolute lg:bottom-5 lg:right-8 lg:rounded-[2.25rem] lg:bg-cloth-deep lg:p-3">
          <p className="mb-2 text-center text-base font-semibold">Pick a product to see its granules</p>
          <div className="flex items-center justify-center gap-2 lg:justify-end">
            <button type="button" onClick={() => choose((active + products.length - 1) % products.length)} aria-label="Previous product" className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-cloth-deep lg:bg-cloth hover:bg-leaf hover:text-ink lg:hover:bg-leaf">
              <ChevronLeft aria-hidden="true" className="size-6" />
            </button>
            <Link to={`/products/${product.slug}`} aria-live="polite" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-5 py-2 text-base font-bold leading-tight text-ink hover:bg-haldi">
              {product.title} <ArrowRight aria-hidden="true" className="size-5 shrink-0" />
            </Link>
            <button type="button" onClick={() => choose((active + 1) % products.length)} aria-label="Next product" className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-cloth-deep lg:bg-cloth hover:bg-leaf hover:text-ink lg:hover:bg-leaf">
              <ChevronRight aria-hidden="true" className="size-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

/** Two doors: a tonnage request for buyers, products with doses for growers. */
const HomeRoutes = () => {
  const [request, setRequest] = useState<QuoteRequest>();
  const [open, setOpen] = useState(false);
  const growerProducts = ["organic-manure", "prom", "pdm", "mycorrhiza-granules-biofertilizers"]
    .map(getProductBySlug)
    .filter((p): p is Product => Boolean(p));

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setRequest({ product: String(data.get("product")), tonnes: String(data.get("tonnes")) });
    setOpen(true);
  };

  return (
    <section className="grid lg:grid-cols-[5fr_7fr]">
      <div className="on-cloth bg-cloth-deep text-white">
        <div aria-hidden="true" className="dot-border" />
        <div className="px-5 pb-16 pt-12 sm:px-8 lg:ml-auto lg:max-w-[35rem] lg:py-20 lg:pr-14">
          <h2 className="font-heading type-section-h2 font-bold">Buying in bulk?</h2>
          <p className="mt-4 type-body">Pick a product and a quantity. We reply within 24 hours.</p>
          {/* The address is only used if the page's script has not loaded yet. */}
          <form action="/contact" onSubmit={submit} className="mt-8 grid gap-5">
            <label className="grid gap-2 font-semibold">
              Product
              <select name="product" defaultValue="Organic Manure" className="h-14 w-full rounded-lg bg-white px-4 text-lg font-medium text-ink">
                {products.map((p) => <option key={p.slug}>{p.title}</option>)}
              </select>
            </label>
            <label className="grid gap-2 font-semibold">
              Quantity in tonnes
              <Input name="tonnes" type="number" min="1" step="any" inputMode="decimal" required className="h-14 border-0 px-4 text-lg font-medium" />
            </label>
            <Button type="submit" variant="haldi" size="lg" className="w-full cursor-pointer sm:w-fit">Get a quote</Button>
          </form>
          {request && <QuoteDialog open={open} request={request} onClose={() => setOpen(false)} />}
        </div>
      </div>
      <div className="bg-leaf text-ink">
        <div aria-hidden="true" className="dot-border [--dot:var(--color-cloth)]" />
        <div className="px-5 pb-16 pt-12 sm:px-8 lg:max-w-[49rem] lg:py-20 lg:pl-14">
          <h2 className="font-heading type-section-h2 font-bold">Growing a crop?</h2>
          <p className="mt-4 max-w-[52ch] type-body">Start with one of the four organic fertilizers. Each page has the dose, the method and the full specification.</p>
          <ul className="mt-6">
            {growerProducts.map((p) => (
              <li key={p.slug} className="border-t border-ink/25">
                <Link to={`/products/${p.slug}#how-to-apply`} className="group grid grid-cols-[4.5rem_1fr] items-center gap-5 py-4">
                  <Dish product={p} className="w-full" />
                  <span>
                    <span className="block font-heading text-2xl font-bold leading-tight underline-offset-4 group-hover:underline">{p.title}</span>
                    {p.firstStep && <span className="mt-1 block text-base leading-snug">{p.firstStep}</span>}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

const GROUPS = ["Organic Fertilizers", "Coated Granules", "Base Granules"];

const HomeProducts = () => {
  const names = [...GROUPS, ...new Set(products.map((p) => p.category).filter((c) => !GROUPS.includes(c)))];
  return (
    <section className={`${wrap} py-20 lg:py-28`}>
      <Heading lead="Organic manure, PROM, PDM, mycorrhiza granules, and mineral base granules. All manufactured at the Vasad plant and certified under FCO.">
        Every granule we make, in one place
      </Heading>
      <div className="mt-14 grid gap-14">
        {names.map((name) => (
          <div key={name} className="grid gap-6 lg:grid-cols-[14rem_1fr] lg:gap-10">
            <h3 className="font-heading text-3xl font-bold leading-none text-leaf-deep">{name}</h3>
            <ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
              {products.filter((p) => p.category === name).map((p) => (
                <li key={p.slug}>
                  <Link to={`/products/${p.slug}`} className="group block">
                    <Dish product={p} size="lg" sizes="(min-width: 1024px) 15rem, (min-width: 640px) 30vw, 44vw" className="w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[24deg] motion-reduce:transform-none" />
                    <span className="mt-3 block text-lg font-semibold leading-snug underline-offset-4 group-hover:underline">{p.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

const HomePlant = () => (
  <section className="on-cloth bg-cloth text-white">
    <div className="relative">
      <Photo src={plantFloor} sizes="(min-width: 640px) max(100vw, 52rem), 36rem" alt="Workers beside the rotary drum granulation line at the Vasad plant" width={1600} height={900} loading="lazy" decoding="async" className="h-[24rem] w-full object-cover sm:h-[34rem] lg:h-[44rem]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 bg-cloth"><div className="dot-border" /></div>
    </div>
    <div className={`${wrap} grid gap-8 py-16 lg:grid-cols-[1fr_1.2fr] lg:gap-20 lg:py-24`}>
      <Heading>Manufacturing in Vasad since 2006</Heading>
      <div className="max-w-[62ch]">
        <p className="type-body">{home.aboutDetails}</p>
        <p className="mt-5 type-body">
          We are a manufacturer, not a trader: every granule is produced at our Vasad plant, coated to customer specification, and tested per batch. Stock is kept in 100,000 sq ft of covered warehousing.
        </p>
        <p className="mt-6 text-lg font-semibold text-haldi">{company.founder}, {company.founderTitle}</p>
        <Button asChild variant="outlineLight" className="mt-8"><Link to="/about">More about us</Link></Button>
      </div>
    </div>
  </section>
);

const HomeTesting = () => (
  <section className={`${wrap} grid gap-12 py-20 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-20 lg:py-28`}>
    <Photo src="/images/dsc00371.webp" alt="Testing bench in the J K Fertilizers laboratory" width={1200} height={800} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-lg object-cover" />
    <div>
      <Heading lead="We run batch-level QC in our own lab. Every lot gets these three checks before dispatch.">Tested before it leaves the plant</Heading>
      <div className="mt-10"><FactRows items={batchChecks} /></div>
      <Button asChild className="mt-9"><Link to="/commitment">See our commitment</Link></Button>
    </div>
  </section>
);

const HomeServices = () => (
  <section className="bg-white">
    <div className={`${wrap} py-20 lg:py-28`}>
      <Heading lead="We cover the full cycle for fertilizer brands: granule manufacturing and coating, private-label packaging, contract production, and leased infrastructure at one Vasad complex.">
        Use the plant for your own brand
      </Heading>
      <div className="mt-12"><ServiceRows /></div>
    </div>
  </section>
);

const HomeTestimonials = () => (
  <section className="bg-leaf text-ink">
    <div aria-hidden="true" className="dot-border [--dot:var(--color-cloth)]" />
    <div className={`${wrap} py-16 lg:py-24`}>
      <h2 className="sr-only">What our clients say</h2>
      <Quotes items={testimonials} />
      <Button asChild className="mt-12">
        <a href={company.googleReviewUrl} target="_blank" rel="noopener noreferrer">Review us on Google <ArrowUpRight aria-hidden="true" /></a>
      </Button>
    </div>
    <div aria-hidden="true" className="dot-border [--dot:var(--color-cloth)]" />
  </section>
);

const HomeBlog = () => {
  const [lead, ...rest] = insightPosts;
  return (
    <section className={`${wrap} py-20 lg:py-28`}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Heading>From the field and the lab</Heading>
        <Link to="/blog" className="inline-flex min-h-11 items-center text-lg font-bold text-leaf-deep underline underline-offset-4">View all articles</Link>
      </div>
      <div className="mt-12 grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        <InsightCard post={lead} large />
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-1">
          {rest.map((post) => <InsightCard key={post.slug} post={{ ...post, excerpt: undefined }} />)}
        </div>
      </div>
    </section>
  );
};

const HomeContact = () => (
  <section className="on-cloth bg-cloth text-white">
    <div aria-hidden="true" className="dot-border" />
    <div className={`${wrap} grid gap-12 py-16 lg:grid-cols-[1fr_1.15fr] lg:gap-20 lg:py-24`}>
      <div>
        <Heading lead="From high-capacity mineral base granules to private-label organic manures, our Vasad, Anand processing facility powers agricultural brands and distributors across India.">
          Tell us what you need
        </Heading>
        <p className="mt-10">
          <a href={`tel:${company.phoneRaw}`} className="font-heading text-4xl font-extrabold text-haldi hover:underline lg:text-5xl">{company.phoneDisplay}</a>
        </p>
        <p className="mt-3 flex flex-col items-start text-lg">
          {company.emails.map((email) => <a key={email} href={`mailto:${email}`} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-haldi">{email}</a>)}
        </p>
        <address className="mt-6 max-w-[38ch] type-body not-italic text-white/90">{company.address}</address>
      </div>
      <InquiryForm />
    </div>
  </section>
);

const HomePage = () => (
  <>
    <SEOHead
      title="Organic Fertilizer Manufacturer Gujarat | J K Fertilizers"
      description="J K Fertilizers manufactures organic manure, PROM, PDM and custom granules in Vasad, Anand, Gujarat. Browse products and contract manufacturing services."
      canonical="/"
      ogImage="/images/hero.webp"
      keywords="organic fertilizer manufacturer india, J K Fertilizers, organic manure manufacturer gujarat, prom fertilizer, pdm fertilizer, mycorrhiza granules, fertilizer manufacturer anand gujarat"
      schema={[organizationSchema, websiteSchema, buildFaqSchema(faqs)]}
    />
    <HomeHero />
    <HomeRoutes />
    <HomeProducts />
    <HomePlant />
    <HomeTesting />
    <HomeServices />
    <HomeTestimonials />
    <HomeBlog />
    <section className="bg-white">
      <div className={`${wrap} grid gap-10 py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:py-28`}>
        <Heading lead="Answers to common questions about our products, ordering, and bulk supply.">Before you order</Heading>
        <Faqs items={faqs} />
      </div>
    </section>
    <HomeContact />
  </>
);

export { HomePage };
