/**
 * Central JSON-LD / Schema.org structured data for J K Fertilizers.
 * Built to meet the latest Google Rich Results & Schema.org standards.
 */

const SITE_URL = "https://jkfertilizers.com";
const LOGO_URL = `${SITE_URL}/logo.webp`;
const OG_IMAGE_URL = `${SITE_URL}/og/home.jpg`;

// ─── Schema.org Type Definitions ───────────────────────────────────────────────

interface SchemaBase {
  "@context"?: string;
  "@type": string | string[];
}

interface ImageObject {
  "@type": "ImageObject";
  "@id"?: string;
  url: string;
  width?: number;
  height?: number;
  caption?: string;
  contentUrl?: string;
}

interface Person {
  "@type": "Person";
  name: string;
  jobTitle?: string;
  worksFor?: { "@id": string };
}

interface PostalAddress {
  "@type": "PostalAddress";
  "@id": string;
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  addressCountry: string;
}

interface GeoCoordinates {
  "@type": "GeoCoordinates";
  latitude: string;
  longitude: string;
}

interface OpeningHoursSpecification {
  "@type": "OpeningHoursSpecification";
  dayOfWeek?: string[];
  opens?: string;
  closes?: string;
}

interface ContactPoint {
  "@type": "ContactPoint";
  telephone?: string;
  email?: string;
  contactType: string;
  contactOption?: string;
  areaServed: string | string[];
  availableLanguage?: string[];
  hoursAvailable?: OpeningHoursSpecification;
}

interface PropertyValue {
  "@type": "PropertyValue";
  name: string;
  value: string;
}

interface QuantitativeValue {
  "@type": "QuantitativeValue";
  value?: number;
  minValue?: number;
  maxValue?: number;
  unitCode?: string;
}

interface Country {
  "@type": "Country";
  name: string;
}

interface State {
  "@type": "State";
  name: string;
}

interface City {
  "@type": "City";
  name: string;
}

interface AdministrativeArea {
  "@type": "AdministrativeArea";
  name: string;
}

interface OfferItem {
  "@type": "Offer";
  itemOffered: ProductItem | ServiceItem;
  url?: string;
}

interface ProductItem {
  "@type": "Product";
  name: string;
  url?: string;
}

interface ServiceItem {
  "@type": "Service";
  name: string;
  description?: string;
  url?: string;
}

interface OfferCatalog {
  "@type": "OfferCatalog";
  name: string;
  itemListElement: OfferItem[];
}

interface BreadcrumbItem {
  name: string;
  path: string;
}

interface ListItem {
  "@type": "ListItem";
  position: number;
  name: string;
  item?: string;
  url?: string;
  description?: string;
}

interface Question {
  "@type": "Question";
  name: string;
  acceptedAnswer: {
    "@type": "Answer";
    text: string;
  };
}

interface HowToSupply {
  "@type": "HowToSupply";
  name: string;
}

interface HowToTool {
  "@type": "HowToTool";
  name: string;
}

interface HowToStep {
  "@type": "HowToStep";
  position: number;
  name: string;
  text: string;
}

interface Certification {
  "@type": "Certification";
  name: string;
  certificationIdentification?: string;
  issuedBy?: {
    "@type": string;
    name: string;
  };
}


interface Organization extends SchemaBase {
  "@id": string;
  name: string;
  alternateName?: string[];
  url: string;
  logo?: ImageObject;
  image?: ImageObject[];
  description?: string;
  foundingDate?: string;
  founder?: Person;
  address?: PostalAddress;
  geo?: GeoCoordinates;
  hasMap?: string;
  telephone?: string;
  email?: string | string[];
  contactPoint?: ContactPoint[];
  openingHours?: string[];
  sameAs?: string[];
  hasOfferCatalog?: OfferCatalog;
  numberOfEmployees?: QuantitativeValue;
  award?: string;
  slogan?: string;
  areaServed?: (Country | State | City | AdministrativeArea)[];
  knowsAbout?: string[];
  memberOf?: { "@type": "Organization"; name: string }[];
  priceRange?: string;
  currenciesAccepted?: string;
  paymentAccepted?: string;
  hasCertification?: Certification[];
}

interface WebSite extends SchemaBase {
  "@id": string;
  url: string;
  name: string;
  description?: string;
  publisher?: { "@id": string };
  inLanguage?: string[];
}

interface BreadcrumbList extends SchemaBase {
  itemListElement: ListItem[];
}

interface FAQPage extends SchemaBase {
  mainEntity: Question[];
}

interface Product extends SchemaBase {
  "@id": string;
  name: string;
  description?: string;
  url: string;
  image: ImageObject | ImageObject[];
  brand?: { "@type": "Brand"; name: string };
  manufacturer?: { "@id": string };
  category?: string;
  additionalProperty?: PropertyValue[];
  keywords?: string;
  countryOfOrigin?: Country;
  isSimilarTo?: { "@type": "Product"; name: string }[];
}

interface HowTo extends SchemaBase {
  name?: string;
  description?: string;
  image?: ImageObject;
  supply?: HowToSupply[];
  tool?: HowToTool[];
  step?: HowToStep[];
}

interface ItemList extends SchemaBase {
  "@id": string;
  name?: string;
  description?: string;
  url?: string;
  numberOfItems?: number;
  itemListElement: ListItem[];
}

interface BlogPosting extends SchemaBase {
  "@id": string;
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  author: Person | { "@id": string };
  publisher?: { "@id": string };
  image: ImageObject;
  mainEntityOfPage: { "@type": "WebPage"; "@id": string };
  isPartOf: {
    "@type": "Blog";
    "@id": string;
    name: string;
    url: string;
  };
  inLanguage?: string;
  keywords?: string;
  about?: { "@id": string };
  mentions?: { "@id": string };
}

interface Blog extends SchemaBase {
  "@id": string;
  url: string;
  name: string;
  description?: string;
  publisher?: { "@id": string };
  inLanguage?: string;
  about?: { "@id": string };
}

interface Service extends SchemaBase {
  "@id": string;
  name: string;
  description?: string;
  url?: string;
  provider?: { "@id": string };
  areaServed?: (Country | { "@type": "Country"; name: string })[];
  serviceType?: string[];
  hasOfferCatalog?: OfferCatalog;
  image?: ImageObject;
  mainEntityOfPage?: { "@type": "WebPage"; "@id": string };
  breadcrumb?: BreadcrumbList;
}

interface AboutPage extends SchemaBase {
  "@id": string;
  url: string;
  name: string;
  description?: string;
  mainEntity: { "@id": string };
  inLanguage?: string;
  breadcrumb?: BreadcrumbList;
}

interface ContactPage extends SchemaBase {
  "@id": string;
  url: string;
  name: string;
  description?: string;
  mainEntity: { "@id": string };
  inLanguage?: string;
  breadcrumb?: BreadcrumbList;
}

interface CollectionPage extends SchemaBase {
  "@id": string;
  url: string;
  name: string;
  description?: string;
  provider?: { "@id": string };
  inLanguage?: string;
  breadcrumb?: BreadcrumbList;
}

/* ─────────────────────────────────────────────
   1. Organization + LocalBusiness (Extended)
   ───────────────────────────────────────────── */
export const organizationSchema: Organization = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "@id": `${SITE_URL}/#organization`,
  name: "J K Fertilizers",
  alternateName: ["JK Fertilizers", "JKF", "J K Fertilizers Pvt Ltd"],
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    "@id": `${SITE_URL}/#logo`,
    url: LOGO_URL,
    contentUrl: LOGO_URL,
    width: 400,
    height: 400,
    caption: "J K Fertilizers Logo",
  },
  image: [
    {
      "@type": "ImageObject",
      url: OG_IMAGE_URL,
      width: 1200,
      height: 630,
      caption: "J K Fertilizers, Organic Fertilizer Manufacturer in Anand, Gujarat",
    },
    {
      "@type": "ImageObject",
      url: `${SITE_URL}/images/factory.webp`,
      caption: "J K Fertilizers Manufacturing Facility in Anand, Gujarat, India",
    },
  ],
  description:
    "J K Fertilizers manufactures FCO-approved organic fertilizers, mineral carrier base granules, and bio-inoculated products in Vasad, Anand, Gujarat, India. Operating since 2006, our 700 MT/day processing complex supplies Organic Manure, PDM, PROM, Mycorrhiza granules, and contract manufacturing services.",
  foundingDate: "2006",
  founder: {
    "@type": "Person",
    name: "Akash Dadhania",
    jobTitle: "Founder & Director",
    worksFor: { "@id": `${SITE_URL}/#organization` },
  },
  address: {
    "@type": "PostalAddress",
    "@id": `${SITE_URL}/#address`,
    streetAddress: "Bus Stop, NH 48, opp. IOC Petrol Pump, behind Adas, Adas",
    addressLocality: "Vasad",
    addressRegion: "Gujarat",
    postalCode: "388305",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "22.4874821",
    longitude: "73.0481651",
  },
  hasMap: "https://www.google.com/maps/place/J+K+Fertilizers/@22.4874821,73.0481651,17z/data=!3m1!4b1!4m6!3m5!1s0x395e4adc746987e9:0xed5c255f41da256b!8m2!3d22.4874821!4d73.0481651!16s%2Fg%2F1thz01rw",
  telephone: "+919825045894",
  email: ["info@jkfertilizers.com", "sales@jkfertilizers.com"],
  priceRange: "$$",
  currenciesAccepted: "INR, USD, EUR",
  paymentAccepted: "Cash, Cheque, Bank Transfer, Letter of Credit, RTGS/NEFT",
  hasCertification: [
    {
      "@type": "Certification",
      name: "Fertilizer Control Order (FCO) Compliance",
      certificationIdentification: "FCO-Approved",
      issuedBy: {
        "@type": "GovernmentOrganization",
        name: "Ministry of Agriculture and Farmers Welfare, Government of India",
      },
    },
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+919825045894",
      contactType: "sales",
      areaServed: ["IN", "Worldwide"],
      availableLanguage: ["English", "Gujarati", "Hindi"],
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "18:00",
      },
    },
    {
      "@type": "ContactPoint",
      email: "sales@jkfertilizers.com",
      contactType: "sales",
      areaServed: ["IN", "Worldwide"],
    },
    {
      "@type": "ContactPoint",
      email: "info@jkfertilizers.com",
      contactType: "customer support",
      areaServed: ["IN", "Worldwide"],
    },
  ],
  openingHours: ["Mo-Sa 09:00-18:00"],
  sameAs: [
    "https://www.linkedin.com/company/jkfertilizers",
    "https://www.facebook.com/jkfertilizers",
    "https://www.instagram.com/jkfertilizers",
  ],
  slogan: "FCO-Approved Organic Fertilizers & Granules: Vasad, Anand, Gujarat",
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "State", name: "Gujarat" },
    { "@type": "City", name: "Anand" },
    { "@type": "AdministrativeArea", name: "Worldwide Export" },
  ],
  knowsAbout: [
    "Organic Fertilizer Manufacturing",
    "Granular Fertilizer Production",
    "Bio-Fertilizer Manufacturing",
    "Bio-Stimulant Granules",
    "Organic Base Granules",
    "Mineral Base Granules",
    "Custom Fertilizer Formulation",
    "Contract Manufacturing",
    "Agricultural Inputs",
    "Sustainable Agriculture",
    "Recipe Granules",
    "Fertilizer Coating Technology",
    "FCO Approved Quality Standards",
    "B2B Agricultural Supply",
    "Organic Farming",
  ],
};

/* ─────────────────────────────────────────────
   2. WebSite
   ───────────────────────────────────────────── */
export const websiteSchema: WebSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "J K Fertilizers",
  description:
    "FCO-Approved Organic Fertilizer Manufacturer: Anand, Gujarat",
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: ["en-IN"],
};

/* ─────────────────────────────────────────────
   3. BreadcrumbList helper
   ───────────────────────────────────────────── */
export function breadcrumbSchema(items: BreadcrumbItem[]): BreadcrumbList {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i: number): ListItem => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

/* ─────────────────────────────────────────────
   4. FAQ (always built from the FAQ shown on the page)
   ───────────────────────────────────────────── */
export function buildFaqSchema(items: { q: string; a: string }[]): FAQPage {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

/* ─────────────────────────────────────────────
   5. Quote-only product catalog
   ───────────────────────────────────────────── */
export function buildProductSchema(product: import('./productDetails').ProductDetails): Product {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${SITE_URL}/products/${product.slug}#product`,
    name: product.title,
    description: product.summary,
    url: `${SITE_URL}/products/${product.slug}`,
    image: [
      {
        "@type": "ImageObject",
        url: product.imageUrl.startsWith("http")
          ? product.imageUrl
          : `${SITE_URL}${product.imageUrl}`,
        caption: `${product.title}, manufactured by J K Fertilizers, Anand, Gujarat, India`,
      },
    ],
    brand: {
      "@type": "Brand",
      name: "J K Fertilizers",
    },
    manufacturer: {
      "@id": `${SITE_URL}/#organization`,
    },
    category: product.category,
    additionalProperty: product.specs.map((spec): PropertyValue => ({
      "@type": "PropertyValue",
      name: spec.label,
      value: spec.value,
    })),
    keywords: [
      product.title,
      `${product.title} manufacturer India`,
      `${product.title} Gujarat`,
      `${product.category} fertilizer granules`,
      "organic fertilizer manufacturer",
      "B2B fertilizer manufacturer India",
      "recipe granules",
      "base granules manufacturer Gujarat",
      "J K Fertilizers",
    ].join(", "),
    countryOfOrigin: {
      "@type": "Country",
      name: "India",
    },
  };
}


/* ─────────────────────────────────────────────
   6. Product HowTo schema builder
   ───────────────────────────────────────────── */
export function buildProductHowToSchema(product: import('./productDetails').ProductDetails): HowTo | null {
  if (!product.howToApply || product.howToApply.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to Apply ${product.title}`,
    description: `Step-by-step guide for applying ${product.title} manufactured by J K Fertilizers for optimal crop results.`,
    image: {
      "@type": "ImageObject",
      url: product.imageUrl.startsWith("http")
        ? product.imageUrl
        : `${SITE_URL}${product.imageUrl}`,
    },
    supply: [
      {
        "@type": "HowToSupply",
        name: product.title,
      },
    ],
    tool: [
      {
        "@type": "HowToTool",
        name: "Broadcast spreader or soil applicator",
      },
    ],
    step: product.howToApply.map((step, i: number): HowToStep => ({
      "@type": "HowToStep",
      position: i + 1,
      name: step.title,
      text: step.detail,
    })),
  };
}

/* ─────────────────────────────────────────────
   8. Complete Products ItemList schema (All 16 Products)
   ───────────────────────────────────────────── */
export const productsItemListSchema: ItemList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${SITE_URL}/products#itemlist`,
  name: "Organic Fertilizer Granule Products: J K Fertilizers",
  description:
    "Complete range of 16 B2B organic fertilizer products and base granules manufactured by J K Fertilizers in Anand, Gujarat, India.",
  url: `${SITE_URL}/products`,
  numberOfItems: 16,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Organic Manure",
      url: `${SITE_URL}/products/organic-manure`,
      description: "FCO approved organic manure for comprehensive soil enrichment and conditioning",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "PROM (Phosphate Rich Organic Manure)",
      url: `${SITE_URL}/products/prom`,
      description: "Organic phosphorus alternative to chemical DAP and SSP fertilizers",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "PDM (Potash Derived from Molasses)",
      url: `${SITE_URL}/products/pdm`,
      description: "Natural organic potash alternative to chemical MOP for superior crop quality",
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Mycorrhiza Biofertilizer Granules",
      url: `${SITE_URL}/products/mycorrhiza-granules-biofertilizers`,
      description: "VAM fungal root expansion and nutrient uptake enhancer granules",
    },
    {
      "@type": "ListItem",
      position: 5,
      name: "Customized Coated Granules",
      url: `${SITE_URL}/products/customized-coated-granules`,
      description: "High absorption carrier granules for active biological and nutrient coating",
    },
    {
      "@type": "ListItem",
      position: 6,
      name: "Coated Base Granules Bio NPK",
      url: `${SITE_URL}/products/coated-base-granules-bio-npk`,
      description: "Triple-action bio-nitrogen, phosphorus, and potassium delivery granules",
    },
    {
      "@type": "ListItem",
      position: 7,
      name: "Coated Base Granules Mycorrhiza",
      url: `${SITE_URL}/products/coated-base-granules-mycorrhiza`,
      description: "Mineral-mycorrhiza blend for rapid root inoculation and phosphorus solubilization",
    },
    {
      "@type": "ListItem",
      position: 8,
      name: "Customized Base Granules",
      url: `${SITE_URL}/products/customized-base-granules`,
      description: "Bespoke recipe granules formulated with dolomite, gypsum, and organic compost",
    },
    {
      "@type": "ListItem",
      position: 9,
      name: "Pancharatna Base Granules",
      url: `${SITE_URL}/products/pancharatna-base-granules`,
      description: "5-in-1 foundational multi-nutrient carrier granule",
    },
    {
      "@type": "ListItem",
      position: 10,
      name: "Organic Carbon Base Granules",
      url: `${SITE_URL}/products/organic-carbon-base-granules`,
      description: "Humus and organic carbon enriched soil conditioning granules",
    },
    {
      "@type": "ListItem",
      position: 11,
      name: "Humic Based Granules",
      url: `${SITE_URL}/products/humic-based-granules`,
      description: "Humic acid and fulvic matrix granules for root stimulation and soil aeration",
    },
    {
      "@type": "ListItem",
      position: 12,
      name: "Enriched Base Granules",
      url: `${SITE_URL}/products/enriched-base-granules`,
      description: "Fortified mineral carrier granules designed for secondary nutrient delivery",
    },
    {
      "@type": "ListItem",
      position: 13,
      name: "Other Nutrients Base Granules",
      url: `${SITE_URL}/products/other-nutrients-base-granules`,
      description: "Micronutrient-tailored granule base for custom blending and coating",
    },
    {
      "@type": "ListItem",
      position: 14,
      name: "Base Granules",
      url: `${SITE_URL}/products/base-granules`,
      description: "Universal carrier granule platform engineered with 70%+ coating capacity",
    },
    {
      "@type": "ListItem",
      position: 15,
      name: "Plant Available Silica",
      url: `${SITE_URL}/products/plant-available-silica`,
      description: "Soluble silicon granules enhancing plant structural strength and biotic resistance",
    },
    {
      "@type": "ListItem",
      position: 16,
      name: "Diatomite Silicon Granules",
      url: `${SITE_URL}/products/diatomite-silicon`,
      description: "FCO approved natural silica granules for pest resistance and soil conditioning",
    },
  ],
};

/* ─────────────────────────────────────────────
   9. BlogPosting schema builder
   ───────────────────────────────────────────── */
interface BlogPostingParams {
  slug: string;
  title: string;
  excerpt?: string;
  date?: string;
  author?: string;
  image?: string;
  tags?: string[];
}

export function buildBlogPostingSchema({ slug, title, excerpt, date, author, image, tags }: BlogPostingParams): BlogPosting {
  const postUrl = `${SITE_URL}/blog/${slug}`;
  const imageUrl = image
    ? image.startsWith("http") ? image : `${SITE_URL}${image}`
    : OG_IMAGE_URL;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${postUrl}#article`,
    headline: title,
    description: excerpt || title,
    url: postUrl,
    datePublished: date || "2026-01-01",
    dateModified: date || "2026-01-01",
    author: author === "J K Fertilizers" || !author
      ? { "@id": `${SITE_URL}/#organization` }
      : {
          "@type": "Person",
          name: author,
          jobTitle: "Agricultural Specialist",
          worksFor: { "@id": `${SITE_URL}/#organization` },
        },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    image: {
      "@type": "ImageObject",
      url: imageUrl,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    isPartOf: {
      "@type": "Blog",
      "@id": `${SITE_URL}/blog#blog`,
      name: "Agriculture & Fertilizer Industry Blog: J K Fertilizers",
      url: `${SITE_URL}/blog`,
    },
    inLanguage: "en-IN",
    keywords: tags ? tags.join(", ") : "organic fertilizer, agriculture, granule manufacturing, Gujarat India",
  };
}

/* ─────────────────────────────────────────────
   10. Blog Listing Page Schema
   ───────────────────────────────────────────── */
export const blogPageSchema: Blog = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${SITE_URL}/blog#blog`,
  url: `${SITE_URL}/blog`,
  name: "Agriculture & Fertilizer Industry Blog: J K Fertilizers",
  description:
    "B2B agronomic insights on organic fertilizer manufacturing, granule formulation, sustainable soil fertility, and agricultural supply chain.",
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-IN",
  about: { "@id": `${SITE_URL}/#organization` },
};

/* ─────────────────────────────────────────────
   11. Services Page Schema (All 5 Services)
   ───────────────────────────────────────────── */
export const servicesSchema: Service = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/services#service`,
  name: "Organic Fertilizer Manufacturing Services",
  provider: { "@id": `${SITE_URL}/#organization` },
  description:
    "J K Fertilizers offers B2B fertilizer manufacturing services including organic granule production, custom formulation (Recipe Granules), toll granulation, liquid coating, FCO lab testing, private labeling, and covered warehouse storage in Anand, Gujarat, India.",
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "Country", name: "Worldwide" },
  ],
  serviceType: [
    "Organic Granule Manufacturing",
    "Custom Fertilizer Formulation",
    "Contract Manufacturing",
    "Fertilizer Coating Services",
    "Laboratory Testing",
    "Private Label Packaging",
    "Warehouse Facilities",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Manufacturing Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Granule Technology",
          description:
            "Rotary drum coating applying biological inoculants, humic acids, and micronutrients onto mineral carrier cores.",
          url: `${SITE_URL}/services/granule-technology`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Infrastructure Leasing",
          description:
            "Dedicated granulation lines, warehouse bays, and automated bagging systems available for lease in Vasad, Gujarat.",
          url: `${SITE_URL}/services/infrastructure-leasing`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Custom Packaging Solutions",
          description:
            "Agricultural packaging in HDPE, PP woven, and laminated bags with private-label brand printing and moisture liners.",
          url: `${SITE_URL}/services/custom-packaging-solutions`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Job Work Services",
          description:
            "Contract manufacturing, custom granulation, and private-label processing for fertilizer brands and distributors.",
          url: `${SITE_URL}/services/job-work-services`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Warehouse & Storage Solutions",
          description:
            "High-capacity covered storage, inventory management, and pan-India dispatch logistics in Vasad, Anand, Gujarat.",
          url: `${SITE_URL}/services/warehouse-storage`,
        },
      },
    ],
  },
};

/* ─────────────────────────────────────────────
   12. Individual Service schema builder
   ───────────────────────────────────────────── */
interface BuildServiceParams {
  slug: string;
  name: string;
  description: string;
  image?: string;
}

export function buildServiceSchema({ slug, name, description, image }: BuildServiceParams): Service {
  const serviceUrl = `${SITE_URL}/services/${slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${serviceUrl}#service`,
    name,
    description,
    url: serviceUrl,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "Worldwide" },
    ],
    image: image
      ? { "@type": "ImageObject", url: image.startsWith("http") ? image : `${SITE_URL}${image}` }
      : undefined,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": serviceUrl,
    },
  };
}

/* ─────────────────────────────────────────────
   13. About Page Schema
   ───────────────────────────────────────────── */
export const aboutPageSchema: AboutPage = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${SITE_URL}/about#aboutpage`,
  url: `${SITE_URL}/about`,
  name: "About J K Fertilizers: Organic Fertilizer Manufacturer in Gujarat",
  description:
    "Learn about J K Fertilizers, founded by Akash Dadhania. FCO-approved organic fertilizer manufacturer in Anand, Gujarat, operating since 2006.",
  mainEntity: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-IN",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}/about` },
    ],
  },
};

/* ─────────────────────────────────────────────
   14. Contact Page Schema
   ───────────────────────────────────────────── */
export const contactPageSchema: ContactPage = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${SITE_URL}/contact#contactpage`,
  url: `${SITE_URL}/contact`,
  name: "Contact J K Fertilizers: B2B Fertilizer Manufacturer, Anand Gujarat",
  description:
    "Get in touch with J K Fertilizers for B2B fertilizer granule inquiries, bulk orders, custom formulation (Recipe Granules), and nationwide supply. Call +91 98250 45894 or email sales@jkfertilizers.com.",
  mainEntity: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-IN",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE_URL}/contact` },
    ],
  },
};

/* ─────────────────────────────────────────────
   15. Products Listing Page Schema
   ───────────────────────────────────────────── */
export const productsPageSchema: CollectionPage = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE_URL}/products#collection`,
  url: `${SITE_URL}/products`,
  name: "Organic Fertilizer Granule Products: J K Fertilizers",
  description:
    "Browse J K Fertilizers' complete range of organic fertilizers: Organic Manure, PDM, PROM, Mycorrhiza Granules, Customized Base Granules, and Coated Granules. FCO approved, manufactured in Anand, Gujarat, India.",
  provider: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-IN",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/products` },
    ],
  },
};

/* ─────────────────────────────────────────────
   16. History Page Schema
   ───────────────────────────────────────────── */
export const historyPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/history#historypage`,
  url: `${SITE_URL}/history`,
  name: "Our History: J K Fertilizers | Organic Fertilizer Manufacturer Since 2006",
  description:
    "Explore the history and growth milestones of J K Fertilizers. From our organic manure plant in 2006 to 700 MT/day processing capacity in Vasad, Anand, Gujarat.",
  mainEntity: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-IN",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Our History", item: `${SITE_URL}/history` },
    ],
  },
};

/* ─────────────────────────────────────────────
   17. Portfolio Page Schema
   ───────────────────────────────────────────── */
export const portfolioPageSchema: CollectionPage = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE_URL}/portfolio#portfoliopage`,
  url: `${SITE_URL}/portfolio`,
  name: "Portfolio & Client Supply: J K Fertilizers",
  description:
    "Explore J K Fertilizers' product portfolio. Manufacturing partner for PSU, corporate, and private-label fertilizer brands across India.",
  provider: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-IN",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Portfolio", item: `${SITE_URL}/portfolio` },
    ],
  },
};

export const portfolioItemListSchema: ItemList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${SITE_URL}/portfolio#itemlist`,
  name: "Featured Manufacturing Initiatives: J K Fertilizers",
  description: "Key agricultural manufacturing projects, custom blend developments, and bulk supply programs by J K Fertilizers.",
  url: `${SITE_URL}/portfolio`,
  numberOfItems: 8,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Organic Manure & Bio-NPK Production",
      description: "Manufacturing FCO-certified organic fertilizers restoring soil carbon reserves across cropping regions.",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Custom Formulations for Industry Partners",
      description: "Tailored mineral carrier formulations for leading corporate agribusiness partners.",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Coated Granules Technology",
      description: "Applying biological inoculants and humic acids onto solid mineral base granules.",
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Pan-India Bulk Supply",
      description: "High-throughput contract manufacturing and dispatch for regional distribution networks.",
    },
    {
      "@type": "ListItem",
      position: 5,
      name: "Sustainable Soil Health Formulations",
      description: "Clean mineral-based carrier inputs replacing raw industrial clays.",
    },
    {
      "@type": "ListItem",
      position: 6,
      name: "Institutional Bulk Orders",
      description: "Large-scale granulation and packaging for state agricultural corporations and bulk buyers.",
    },
    {
      "@type": "ListItem",
      position: 7,
      name: "Farmer-Centric Field Solutions",
      description: "Delivering balanced organic and mineral granules for root growth and balanced soil fertility.",
    },
    {
      "@type": "ListItem",
      position: 8,
      name: "In-House Laboratory Testing",
      description: "Continuous batch testing for moisture, crush strength, density, and nutrient purity.",
    },
  ],
};

/* ─────────────────────────────────────────────
   18. Commitment Page Schema
   ───────────────────────────────────────────── */
export const commitmentPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/commitment#commitmentpage`,
  url: `${SITE_URL}/commitment`,
  name: "Fertilizer Quality Testing & FCO Approval: J K Fertilizers",
  description:
    "See how J K Fertilizers tests every production run: raw materials, moisture and crush strength. FCO-approved manufacturing in Vasad, Anand, Gujarat.",
  mainEntity: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-IN",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Our Commitment", item: `${SITE_URL}/commitment` },
    ],
  },
};

/* ─────────────────────────────────────────────
   19. Confidentiality & Privacy Page Schema
   ───────────────────────────────────────────── */
export const privacyPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/privacy#privacypage`,
  url: `${SITE_URL}/privacy`,
  name: "Confidentiality & Privacy Policy: J K Fertilizers",
  description:
    "Read the Confidentiality & Privacy Policy of J K Fertilizers. Learn how we collect, use, and protect your personal information with strict security.",
  mainEntity: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-IN",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Confidentiality & Privacy", item: `${SITE_URL}/privacy` },
    ],
  },
};

/* ─────────────────────────────────────────────
   20. Refund and Returns Policy Page Schema
   ───────────────────────────────────────────── */
export const returnPolicyPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/return-policy#returnpolicypage`,
  url: `${SITE_URL}/return-policy`,
  name: "Refund and Returns Policy: J K Fertilizers",
  description:
    "Read the Refund and Returns Policy of J K Fertilizers. Learn about our 30-day return policy, refund timelines, defective item replacements, and customer support.",
  mainEntity: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-IN",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Refund and Returns Policy", item: `${SITE_URL}/return-policy` },
    ],
  },
};

/** Reference pages: the API documentation and the order terms. */
export const buildDocSchema = ({ path, title, description }: { path: string; title: string; description: string }) => ({
  "@context": "https://schema.org",
  "@type": path.startsWith("/developers") ? "TechArticle" : "WebPage",
  "@id": `${SITE_URL}${path}#page`,
  url: `${SITE_URL}${path}`,
  name: title,
  headline: title,
  description,
  inLanguage: "en-IN",
  publisher: { "@id": `${SITE_URL}/#organization` },
});
