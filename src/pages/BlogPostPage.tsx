import { isValidElement, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { MDXProvider } from "@mdx-js/react";
import { ArrowLeft } from "lucide-react";
import { Dish } from "@/components/Dish";
import { Photo } from "@/components/Photo";
import { InsightCard } from "@/components/InsightCard";
import { CtaBand, wrap } from "@/components/blocks";
import { SEOHead } from "@/components/SEOHead";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { getBlogBySlug, getRelatedBlogs, getBlogImage, lazyBodies } from "@/lib/content";
import { getProductBySlug } from "@/data/products";
import { organizationSchema, buildBlogPostingSchema, breadcrumbSchema } from "@/data/seoSchemas";

const bodies = lazyBodies(import.meta.glob("../content/blog/*/index.mdx"));

/** Base Prose component map — styles raw MDX output to match site design */
const baseMdxComponents = {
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
  p: (props) => {
    // Markdown wraps a lone image in <p>, but ours renders a <figure>. That nesting is
    // invalid HTML: the browser rewrites it and React then fails to hydrate the page.
    if (isValidElement<{ src?: string }>(props.children) && props.children.props.src) return props.children;
    return <p className="mt-5 type-body text-muted-foreground" {...props} />;
  },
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
  em: (props) => <em className="italic text-muted-foreground" {...props} />,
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
  code: (props) => (
    <code
      className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground"
      {...props}
    />
  ),
  // Formulas are sentences as much as equations, so they wrap instead of scrolling sideways.
  pre: (props) => (
    <pre
      className="my-8 whitespace-pre-wrap rounded-lg bg-white p-4 leading-relaxed [overflow-wrap:anywhere] sm:p-5 [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-base"
      {...props}
    />
  ),
  table: (props) => (
    <div className="my-8 overflow-x-auto rounded-lg bg-white">
      <table className="w-full text-left type-body-sm border-collapse" {...props} />
    </div>
  ),
  thead: (props) => <thead className="bg-muted/60 border-b border-border" {...props} />,
  tbody: (props) => <tbody className="divide-y divide-border/60" {...props} />,
  tr: (props) => <tr className="hover:bg-muted/30 transition-colors" {...props} />,
  th: (props) => <th className="py-3.5 px-4 font-semibold text-foreground" {...props} />,
  td: (props) => <td className="py-3.5 px-4 text-muted-foreground align-top" {...props} />,
};

export const BlogPostPage = () => {
  const { slug } = useParams();
  const post = getBlogBySlug(slug);

  const mdxComponents = useMemo(
    () => ({
      ...baseMdxComponents,
      img: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
        let resolvedSrc = props.src;
        if (
          slug &&
          typeof props.src === "string" &&
          !props.src.startsWith("http") &&
          !props.src.startsWith("data:")
        ) {
          resolvedSrc = getBlogImage(slug, props.src) || props.src;
        }
        return (
          <figure className="my-8 overflow-hidden rounded-lg bg-white">
            <Photo
              className="w-full max-h-[30rem] object-cover"
              loading="lazy"
              decoding="async"
              {...props}
              src={resolvedSrc}
              sizes="(min-width: 640px) 42rem, calc(100vw - 2.5rem)"
            />
            {props.alt && (
              <figcaption className="px-4 py-2.5 type-body-sm text-muted-foreground">
                {props.alt}
              </figcaption>
            )}
          </figure>
        );
      },
    }),
    [slug]
  );

  if (!post) return <NotFoundPage />;

  const Body = bodies[slug];
  const { title, excerpt, topic, dateDisplay, author, img, date, tags, seoTitle, seoDescription, relatedProducts } = post;

  const smallCover = getBlogImage(slug, "cover-800.webp");
  const related = getRelatedBlogs(slug).slice(0, 3);
  const articleProducts = (relatedProducts ?? []).map(getProductBySlug).filter(Boolean);

  const blogPostingSchema = buildBlogPostingSchema({
    slug,
    title,
    excerpt,
    date: date || dateDisplay,
    author: author || "J K Fertilizers",
    image: img,
    tags: tags || [topic, "organic fertilizer", "agriculture India", "Gujarat farming"],
  });

  return (
    <>
      <SEOHead
        title={seoTitle || title}
        description={seoDescription || excerpt}
        canonical={`/blog/${slug}`}
        ogImage={img}
        ogType="article"
        keywords={`${topic}, organic fertilizer blog, agriculture India, fertilizer manufacturing insights`}
        article={{
          publishedTime: date || dateDisplay,
          modifiedTime: date || dateDisplay,
          author: author || "J K Fertilizers",
          section: topic || "Agriculture",
          tags: tags || [topic, "organic fertilizer", "agriculture"],
        }}
        schema={[
          organizationSchema,
          blogPostingSchema,
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: title, path: `/blog/${slug}` },
          ]),
        ]}
      />

      <section className="on-cloth bg-cloth text-white">
        <div className={`${wrap} pb-40 pt-8 lg:pb-72 lg:pt-10`}>
          <Link to="/blog" className="inline-flex min-h-11 items-center gap-2 text-base underline-offset-4 hover:text-haldi hover:underline">
            <ArrowLeft aria-hidden="true" className="size-5" /> Back to blog
          </Link>
          <h1 className="mt-6 max-w-5xl font-heading text-4xl font-extrabold leading-[1.02] tracking-tight text-balance sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-6 max-w-[65ch] type-body text-white/90">{excerpt}</p>
          <p className="mt-5 text-base font-semibold text-haldi">{topic}, {dateDisplay}, by {author}</p>
        </div>
      </section>

      {img && (
        <div className={`${wrap} -mt-28 lg:-mt-60`}>
          {/* cover-800.webp is the phone-sized copy of the cover in each post folder. */}
          <img src={img} srcSet={smallCover ? `${smallCover} 800w, ${img} 1344w` : undefined} sizes="(min-width: 1344px) 1280px, calc(100vw - 2.5rem)" alt={title} width={1344} height={640} fetchPriority="high" decoding="async" className="aspect-[4/3] w-full rounded-lg object-cover sm:aspect-[2/1]" />
        </div>
      )}

      <article className="mx-auto max-w-[46rem] px-5 py-14 sm:px-8 lg:py-20">
        <MDXProvider components={mdxComponents}>
          <Body />
        </MDXProvider>
      </article>

      {articleProducts.length > 0 && (
        <section className={`${wrap} pb-16 lg:pb-24`}>
          <h2 className="font-heading text-4xl font-bold leading-none tracking-tight">Products in this article</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articleProducts.map((p) => (
              <li key={p.slug}>
                <Link to={`/products/${p.slug}`} className="group flex items-center gap-5">
                  <Dish product={p} className="w-24 shrink-0" />
                  <span className="font-heading text-2xl font-bold leading-tight decoration-leaf decoration-2 underline-offset-4 group-hover:underline">{p.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <CtaBand
        title="Have a question about your crop or order?"
        text="Tell us what you need. We reply within 24 hours, by email or phone."
        primary={{ label: "Contact us", to: "/contact" }}
        secondary={{ label: "View products", to: "/products" }}
      />

      {related.length > 0 && (
        <section className={`${wrap} py-16 lg:py-24`}>
          <h2 className="font-heading text-4xl font-bold leading-none tracking-tight">More articles</h2>
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => <InsightCard key={p.slug} post={p} />)}
          </div>
        </section>
      )}
    </>
  );
};
