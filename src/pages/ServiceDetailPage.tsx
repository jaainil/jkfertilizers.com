import { useParams, Link } from "react-router-dom";
import { MDXProvider } from "@mdx-js/react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand, wrap } from "@/components/blocks";
import { PageHero } from "@/components/PageHero";
import { SEOHead } from "@/components/SEOHead";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { getServiceBySlug, getAllServices, getServiceGallery, lazyBodies } from "@/lib/content";
import { organizationSchema, buildServiceSchema, breadcrumbSchema } from "@/data/seoSchemas";
import { useState } from "react";
import { PhotoViewer } from "@/components/PhotoViewer";
import { Photo } from "@/components/Photo";

const bodies = lazyBodies(import.meta.glob("../content/services/*/index.mdx"));

/** Prose component map for service MDX content */
const mdxComponents = {
  h2: (props) => {
    const { children, ...rest } = props;
    return (
      <h2
        className="font-heading mt-14 text-3xl font-bold leading-tight tracking-tight text-foreground lg:text-4xl first:mt-0"
        {...rest}
      >{children}</h2>
    );
  },
  h3: (props) => {
    const { children, ...rest } = props;
    return (
      <h3
        className="font-heading mt-10 text-2xl font-bold text-foreground"
        {...rest}
      >{children}</h3>
    );
  },
  p: (props) => (
    <p className="mt-5 type-body text-muted-foreground" {...props} />
  ),
  ul: (props) => (
    <ul
      className="mt-5 space-y-2 pl-6 type-body text-muted-foreground list-disc marker:text-leaf-deep"
      {...props}
    />
  ),
  ol: (props) => (
    <ol
      className="mt-5 space-y-2 pl-6 type-body text-muted-foreground list-decimal"
      {...props}
    />
  ),
  li: (props) => <li className="leading-7" {...props} />,
  strong: (props) => (
    <strong className="font-semibold text-foreground" {...props} />
  ),
  blockquote: (props) => (
    <blockquote
      className="mt-8 font-heading text-2xl font-semibold leading-snug text-leaf-deep"
      {...props}
    />
  ),
  hr: () => <hr className="my-10 border-border" />,
  a: (props) => (
    <a
      className="font-semibold text-leaf-deep underline underline-offset-4 hover:text-ink"
      {...props}
    />
  ),
};

const ServiceImageGallery = ({ images, title }: { images: string[]; title: string }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (!images || images.length === 0) return null;

  const nextImage = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div>
      <div className="on-cloth group relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-muted">
        {/* Main image */}
        <Photo
          src={images[activeIndex]}
          alt={`${title}, photo ${activeIndex + 1} of ${images.length}`}
          width={800}
          height={450}
          loading="lazy"
          decoding="async"
          className="h-full w-full cursor-zoom-in object-cover"
          onClick={() => setLightboxOpen(true)}
        />

        <button
          onClick={() => setLightboxOpen(true)}
          className="absolute right-4 top-4 grid size-12 cursor-pointer place-items-center rounded-full bg-cloth text-white transition-colors hover:bg-leaf hover:text-ink"
          aria-label="Open photo full screen"
        >
          <Maximize2 className="h-4.5 w-4.5" />
        </button>

        {/* Next/Prev Navigation arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 grid size-12 cursor-pointer place-items-center rounded-full bg-cloth text-white transition-colors hover:bg-leaf hover:text-ink"
              aria-label="Previous photo"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 grid size-12 cursor-pointer place-items-center rounded-full bg-cloth text-white transition-colors hover:bg-leaf hover:text-ink"
              aria-label="Next photo"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}

        {/* Image index badge */}
        <div className="absolute bottom-4 left-4 rounded-full bg-cloth px-3 py-1.5 type-label font-semibold tabular-nums text-white select-none">
          {activeIndex + 1} / {images.length}
        </div>
      </div>

      {/* Thumbnails list */}
      {images.length > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto pb-2 scrollbar-none snap-x snap-mandatory">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show photo ${idx + 1} of ${images.length}`}
              aria-current={idx === activeIndex ? "true" : undefined}
              className={`relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-[border-color,opacity] duration-300 snap-start hover:opacity-90 cursor-pointer ${
                idx === activeIndex
                  ? "border-cloth"
                  : "border-transparent opacity-60"
              }`}
            >
              <Photo
                src={img}
                sizes="6rem"
                alt=""
                width={96}
                height={72}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {lightboxOpen && (
        <PhotoViewer images={images} index={activeIndex} onIndexChange={setActiveIndex} onClose={() => setLightboxOpen(false)} title={title} />
      )}
    </div>
  );
};

export const ServiceDetailPage = () => {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) return <NotFoundPage />;

  const Body = bodies[slug];
  const { title, description, image, imageSrc, seoTitle, seoDescription } = service;
  const finalImage = image || imageSrc;

  // Other services for the sidebar nav
  const otherServices = getAllServices().filter((s) => s.slug !== slug);

  const serviceDetailSchema = buildServiceSchema({
    slug,
    name: title,
    description: seoDescription || description,
    image: finalImage,
  });

  return (
    <>
      <SEOHead
        title={seoTitle || title}
        description={seoDescription || description}
        canonical={`/services/${slug}`}
        ogImage={finalImage}
        keywords={`${title}, fertilizer manufacturing services India, B2B fertilizer service Gujarat, contract manufacturing India`}
        schema={[
          organizationSchema,
          serviceDetailSchema,
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: title, path: `/services/${slug}` },
          ]),
        ]}
      />

      <PageHero
        title={title}
        description={description}
        imageSrc={finalImage}
        imageAlt={`${title} at the J K Fertilizers plant`}
        primaryCta={<Button asChild variant="haldi" size="lg"><Link to="/contact">Discuss this service</Link></Button>}
        secondaryCta={<Button asChild variant="outlineLight" size="lg"><Link to="/services">All services</Link></Button>}
      />

      <div className={`${wrap} grid grid-cols-1 gap-14 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24`}>
        <article className="[&>p:first-child]:mt-0 [&>p:first-child]:text-xl [&>p:first-child]:text-foreground">
          <MDXProvider components={mdxComponents}>
            <Body />
          </MDXProvider>
        </article>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <ServiceImageGallery key={slug} images={getServiceGallery(slug || "")} title={title} />
        </div>
      </div>

      <nav aria-label="Other services" className="bg-white">
        <div className={`${wrap} py-16`}>
          <h2 className="font-heading text-4xl font-bold leading-none tracking-tight">Other services</h2>
          <ul className="mt-7 grid gap-x-10 border-t border-border sm:grid-cols-2">
            {otherServices.map((s) => (
              <li key={s.slug} className="border-b border-border">
                <Link to={`/services/${s.slug}`} className="block py-4 font-heading text-2xl font-bold hover:text-leaf-deep">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <CtaBand title={`Ask about ${title}`} text="Tell us what you need. We reply within 24 hours, by email or phone." primary={{ label: "Contact us", to: "/contact" }} />
    </>
  );
};
