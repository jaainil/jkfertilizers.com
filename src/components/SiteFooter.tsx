import { useId, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { wrap } from "@/components/blocks";
import { products } from "@/data/products";
import { brochure, company, navigation } from "@/data/siteData";

const services = [
  { label: "Coating", path: "/services/granule-technology" },
  { label: "Infrastructure Leasing", path: "/services/infrastructure-leasing" },
  { label: "Packaging", path: "/services/custom-packaging-solutions" },
  { label: "Job Work", path: "/services/job-work-services" },
  { label: "Warehouse & Storage", path: "/services/warehouse-storage" },
];

// Keeps state and PIN code on one line.
const [addressStart, addressEnd] = company.address.split(", Gujarat");

const link = "inline-flex min-h-11 items-center underline-offset-4 hover:text-haldi hover:underline lg:min-h-9";

const CATEGORY_ORDER = ["Organic Fertilizers", "Coated Granules", "Base Granules"];
const categories = [
  ...CATEGORY_ORDER,
  ...new Set(products.map((p) => p.category).filter((c) => !CATEGORY_ORDER.includes(c))),
].map((title) => ({
  title,
  items: products.map((product, index) => ({ product, index })).filter(({ product }) => product.category === title),
}));
const baseGranules = categories.filter((c) => c.title === "Base Granules");
const otherCategories = categories.filter((c) => c.title !== "Base Granules");

/** A titled link list. On phones it folds behind its title; from 640px up it is always open. */
const LinkGroup = ({ title, children }: { title: string; children: ReactNode }) => {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="border-b border-white/20 sm:border-0">
      <h2 className="font-heading text-xl font-bold">
        <span className="hidden sm:block">{title}</span>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="flex min-h-14 w-full cursor-pointer items-center justify-between text-left sm:hidden"
        >
          {title}
          <Plus aria-hidden="true" className={`size-5 text-haldi transition-transform duration-300 ${open ? "rotate-45" : ""}`} />
        </button>
      </h2>
      <ul id={id} className={`pb-4 text-base sm:mt-1 sm:block sm:pb-0 ${open ? "" : "hidden"}`}>{children}</ul>
    </div>
  );
};

const ProductGroup = ({ title, items }: (typeof categories)[number]) => (
  <LinkGroup title={title}>
    {items.map(({ product, index }) => (
      <li key={product.slug}>
        <Link to={`/products/${product.slug}`} className={link} data-testid={`footer-product-link-${index}`}>{product.title}</Link>
      </li>
    ))}
  </LinkGroup>
);

/** The logo tied into the centre of three rings of dots. */
const TiedLogo = () => (
  <div className="relative grid size-36 shrink-0 place-items-center xl:size-44">
    <svg aria-hidden="true" viewBox="0 0 200 200" className="absolute inset-0">
      {[
        { r: 95, color: "var(--color-haldi)" },
        { r: 83, color: "var(--color-leaf)" },
        { r: 71, color: "#ffffff" },
      ].map(({ r, color }) => (
        <g key={r} fill="none" strokeLinecap="round">
          <circle cx="100" cy="100" r={r} pathLength={360} stroke={color} strokeWidth="7.5" strokeDasharray="0 10" />
          <circle cx="100" cy="100" r={r} pathLength={360} stroke="var(--color-cloth-deep)" strokeWidth="3" strokeDasharray="0 10" />
        </g>
      ))}
    </svg>
    <span className="grid size-[58%] place-items-center rounded-full bg-white">
      <img src="/logo.webp" alt="" width="64" height="64" loading="lazy" decoding="async" className="size-[66%] object-contain" />
    </span>
  </div>
);

export const SiteFooter = () => (
  <footer className="on-cloth bg-cloth-deep text-white" data-testid="site-footer">
    <div aria-hidden="true" className="dot-border" />
    <div className={`${wrap} pb-36 pt-12 lg:pt-16`}>
      <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8" data-testid="footer-company-block">
          <TiedLogo />
          <div>
            <p className="font-heading text-4xl font-extrabold leading-none tracking-tight whitespace-nowrap xl:text-5xl">{company.name}</p>
            <p className="mt-2 text-lg text-haldi">{company.tagline}</p>
            <p className="mt-4 max-w-[44ch] type-body-sm text-white/85" data-testid="footer-company-description">
              Manufacturers of FCO-approved Organic Fertilizers, Base Granules, and Coated Base Granules in Vasad, Gujarat. Supplying agribusiness partners across India since 2006.
            </p>
          </div>
        </div>

        <div>
          <p className="font-heading text-5xl font-extrabold leading-none tracking-tight tabular-nums text-haldi lg:text-6xl">
            <a href={`tel:${company.phoneRaw}`} className="hover:text-white">{company.phoneDisplay}</a>
          </p>
          <div className="mt-4 grid gap-x-10 gap-y-3 text-base sm:grid-cols-[auto_1fr]">
            <div className="flex flex-col items-start">
              <p className="flex gap-x-5">
                <a href={`tel:${company.phoneAlt}`} className={link}>98250 45892</a>
                <a href={`tel:${company.phoneAlt2}`} className={link}>98250 45891</a>
              </p>
              <p className="flex flex-col items-start" data-testid="footer-email-card">
                {company.emails.map((email) => <a key={email} href={`mailto:${email}`} className={link}>{email}</a>)}
              </p>
            </div>
            <div className="text-white/85 sm:pt-1.5">
              <address className="max-w-[34ch] type-body-sm not-italic" data-testid="footer-address-card">{addressStart}, <span className="whitespace-nowrap">Gujarat{addressEnd}</span></address>
              <p className="mt-2 type-body-sm">Mon – Sat, 9:00 AM – 6:00 PM</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 border-t border-white/20 sm:grid sm:grid-cols-2 sm:gap-x-10 sm:gap-y-10 sm:pt-10 lg:mt-14 lg:grid-cols-[1.55fr_1.25fr_1fr_0.6fr] lg:gap-x-6 lg:pt-12 xl:gap-x-10" data-testid="footer-main-grid">
        <nav aria-label="Products" className="contents" data-testid="footer-products-block">
          <div className="sm:grid sm:content-start sm:gap-8">
            {otherCategories.map((c) => <ProductGroup key={c.title} {...c} />)}
          </div>
          <div>
            {baseGranules.map((c) => <ProductGroup key={c.title} {...c} />)}
          </div>
        </nav>
        <div className="sm:grid sm:content-start sm:gap-8" data-testid="footer-services-block">
          <LinkGroup title="Services">
            {services.map((svc, i) => (
              <li key={svc.path}><Link to={svc.path} className={link} data-testid={`footer-service-link-${i}`}>{svc.label}</Link></li>
            ))}
          </LinkGroup>
          <LinkGroup title="Policies">
            <li><Link to="/privacy" className={link}>Confidentiality & Privacy</Link></li>
            <li><Link to="/return-policy" className={link}>Return and Refund Policy</Link></li>
          </LinkGroup>
        </div>
        <nav aria-label="Footer" data-testid="footer-links-block">
          <LinkGroup title="Company">
            {[...navigation, { label: "Commitment", path: "/commitment" }].map((item) => (
              <li key={item.path}><Link to={item.path} className={link} data-testid={`footer-link-${item.label.toLowerCase()}`}>{item.label}</Link></li>
            ))}
            <li><Link to="/pricing" className={link}>Pricing</Link></li>
            <li><Link to="/developers" className={link}>API documentation</Link></li>
            <li><a href={brochure.path} download={brochure.fileName} className={link}>Brochure (PDF)</a></li>
            <li><a href={company.googleReviewUrl} target="_blank" rel="noopener noreferrer" className={link}>Review us on Google</a></li>
          </LinkGroup>
        </nav>
      </div>

      <div className="mt-10 flex flex-col gap-3 text-base text-white/85 sm:border-t sm:border-white/20 sm:pt-6 xl:flex-row xl:items-center xl:justify-between">
        <p data-testid="footer-copyright-text">© {new Date().getFullYear()} J K Fertilizers. All Rights Reserved. Anand, Gujarat, India</p>
        <a
          href="https://juhenza.com/?utm_source=jkfertilizers.com&utm_medium=referral&utm_campaign=client_footer"
          target="_blank"
          rel="noopener noreferrer"
          className="py-2.5 hover:text-haldi"
          data-testid="footer-credit"
        >
          Designed &amp; built by <span className="font-bold text-white">Juhenza</span>.{" "}
          <span className="underline underline-offset-4">Want a website like this? Visit Juhenza</span>
        </a>
      </div>
    </div>
  </footer>
);
