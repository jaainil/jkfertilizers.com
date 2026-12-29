import { Children, isValidElement, useEffect, useMemo, useState, type ReactElement, type ReactNode } from "react";
import { useParams, Link } from "react-router-dom";
import { MDXProvider } from "@mdx-js/react";
import { ArrowLeft, Plus } from "lucide-react";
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

const textOf = (node: ReactNode): string =>
  Children.toArray(node).map((child) => (isValidElement<{ children?: ReactNode }>(child) ? textOf(child.props.children) : String(child))).join("");

const headingId = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");

type Parent = ReactElement<{ children?: ReactNode }>;
const elementsIn = (node?: Parent) => Children.toArray(node?.props.children).filter((child): child is Parent => isValidElement(child));

/** A normal table from 768px. On phones each row becomes a block that names its columns, so nothing is cut off. */
const ArticleTable = ({ children }: { children?: ReactNode }) => {
  const [head, body] = Children.toArray(children).filter((child): child is Parent => isValidElement(child));
  const columns = elementsIn(elementsIn(head)[0]).map((cell) => cell.props.children);
  return (
    <table role="table" className="my-8 block w-full border-collapse text-left type-body-sm md:table">
      <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group">
        <tr role="row" className="md:border-b-2 md:border-primary">
          {columns.map((column, i) => <th key={i} role="columnheader" scope="col" className="py-3 pr-6 align-bottom font-semibold last:pr-0">{column}</th>)}
        </tr>
      </thead>
      <tbody role="rowgroup" className="block border-t-2 border-primary md:table-row-group md:border-t-0">
        {elementsIn(body).map((row, r) => (
          <tr key={r} role="row" className="block border-b border-border py-4 md:table-row md:py-0">
            {elementsIn(row).map((cell, c) => c === 0 ? (
              <th key={c} role="rowheader" scope="row" className="block font-heading text-xl font-bold leading-snug md:table-cell md:py-3.5 md:pr-6 md:align-top md:font-sans md:text-base md:font-semibold [&_strong]:font-[inherit]">{cell.props.children}</th>
            ) : (
              <td key={c} role="cell" className="mt-2 grid grid-cols-[7.5rem_minmax(0,1fr)] gap-x-4 md:table-cell md:py-3.5 md:pr-6 md:align-top md:last:pr-0">
                <span aria-hidden="true" className="text-muted-foreground md:hidden">{columns[c]}</span>
                <span>{cell.props.children}</span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

/** The last section whose heading has passed the upper part of the window. */
const useCurrentSection = (ids: string[]) => {
  const [current, setCurrent] = useState<string>();
  const key = ids.join(" ");
  useEffect(() => {
    const headings = key.split(" ").map((id) => document.getElementById(id)).filter((el) => el !== null);
    const update = () => setCurrent(headings.findLast((el) => el.getBoundingClientRect().top < innerHeight * 0.3)?.id);
    // Headings crossing this line are the only moments the answer can change.
    const observer = new IntersectionObserver(update, { rootMargin: "0px 0px -70% 0px" });
    headings.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [key]);
  return current;
};

const Contents = ({ headings }: { headings: string[] }) => {
  const current = useCurrentSection(headings.map(headingId));
  const list = (
    <ol className="border-t border-border">
      {headings.map((text) => {
        const id = headingId(text);
        return (
          <li key={id} className="border-b border-border">
            {/* PageTransition jumps to a new hash; the click handler covers choosing the same section again.
                A plain anchor would add the browser's own smooth scroll and overshoot. */}
            <Link
              to={`#${id}`}
              onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "instant" })}
              aria-current={current === id ? "location" : undefined}
              className="flex min-h-11 items-center py-2.5 text-base leading-snug decoration-2 underline-offset-4 hover:text-leaf-deep hover:underline aria-[current]:font-semibold aria-[current]:text-leaf-deep"
            >
              {text}
            </Link>
          </li>
        );
      })}
    </ol>
  );
  return (
    <>
      <details className="group border-b-2 border-t-2 border-primary lg:hidden">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 font-heading text-xl font-bold">
          In this article
          <Plus aria-hidden="true" className="size-6 shrink-0 text-leaf-deep transition-transform duration-300 group-open:rotate-45" />
        </summary>
        <nav aria-label="In this article" className="pb-4">{list}</nav>
      </details>
      <nav aria-label="In this article" className="sticky top-28 hidden max-h-[calc(100vh-8rem)] overflow-y-auto lg:block">
        <p className="pb-3 font-heading text-xl font-bold">In this article</p>
        {list}
      </nav>
    </>
  );
};

/** Base Prose component map — styles raw MDX output to match site design */
const baseMdxComponents = {
  h2: ({ children }) => (
    <h2 id={headingId(textOf(children))} className="mt-14 max-w-[42rem] scroll-mt-28 font-heading text-3xl font-bold leading-tight tracking-tight text-balance first:mt-0 lg:text-4xl">
      {children}
    </h2>
  ),
  h3: (props) => {
    const { children, ...rest } = props;
    return (
      <h3
        className="font-heading mt-10 max-w-[42rem] text-2xl font-bold leading-snug text-balance"
        {...rest}
      >{children}</h3>
    );
  },
  p: (props) => {
    // Markdown wraps a lone image in <p>, but ours renders a <figure>. That nesting is
    // invalid HTML: the browser rewrites it and React then fails to hydrate the page.
    if (isValidElement<{ src?: string }>(props.children) && props.children.props.src) return props.children;
    return <p className="mt-5 max-w-[42rem] type-body" {...props} />;
  },
  ul: (props) => (
    <ul
      className="mt-5 max-w-[42rem] space-y-2 pl-6 type-body list-disc marker:text-leaf-deep"
      {...props}
    />
  ),
  ol: (props) => (
    <ol
      className="mt-5 max-w-[42rem] space-y-2 pl-6 type-body list-decimal marker:font-semibold marker:text-leaf-deep"
      {...props}
    />
  ),
  strong: (props) => (
    <strong className="font-semibold text-foreground" {...props} />
  ),
  em: (props) => <em className="italic" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="mt-8 max-w-[42rem] font-heading text-2xl font-semibold leading-snug text-leaf-deep"
      {...props}
    />
  ),
  // Section headings already separate the sections; the rule stays only where no heading follows.
  hr: () => <hr className="my-10 max-w-[42rem] border-border [&:has(+h2)]:hidden" />,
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
      className="my-8 max-w-[42rem] whitespace-pre-wrap rounded-lg bg-white p-5 font-sans font-medium type-body [overflow-wrap:anywhere] sm:p-6 [&>code]:bg-transparent [&>code]:p-0 [&>code]:font-[inherit] [&>code]:text-[length:inherit]"
      {...props}
    />
  ),
  table: ArticleTable,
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
          <figure className="my-8 max-w-[42rem]">
            <Photo
              // A fixed shape reserves the space, so links to a section still land right while photos load.
              className="aspect-[3/2] w-full rounded-lg object-cover"
              loading="lazy"
              decoding="async"
              {...props}
              src={resolvedSrc}
              sizes="(min-width: 640px) 42rem, calc(100vw - 2.5rem)"
            />
            {props.alt && (
              <figcaption className="mt-3 type-body-sm text-muted-foreground">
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
  const { title, excerpt, topic, dateDisplay, author, img, date, tags, headings = [], minutes, seoTitle, seoDescription, relatedProducts } = post;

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

      <section className="on-cloth relative overflow-hidden bg-cloth text-white">
        <div className={`${wrap} pb-10 pt-5 lg:flex lg:min-h-[32rem] lg:flex-col lg:py-10`}>
          <Link to="/blog" className="inline-flex min-h-11 items-center gap-2 self-start text-base underline-offset-4 hover:text-haldi hover:underline">
            <ArrowLeft aria-hidden="true" className="size-5" /> Back to blog
          </Link>
          <div className="mt-4 lg:my-auto lg:w-[50%] lg:py-6">
            <h1 className="font-heading text-4xl font-extrabold leading-[1.04] tracking-tight text-balance sm:text-5xl">{title}</h1>
            <p className="mt-5 max-w-[56ch] type-body text-white/90">{excerpt}</p>
            <p className="mt-5 text-base font-semibold text-haldi">
              {topic}, <span className="whitespace-nowrap">{dateDisplay}</span>, by <span className="whitespace-nowrap">{author}</span>
              {minutes && <span className="block font-normal text-white">{minutes} min read</span>}
            </p>
          </div>
        </div>
        {img && (
          <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:w-[42vw]">
            {/* cover-800.webp is the phone-sized copy of the cover in each post folder. */}
            <img src={img} srcSet={smallCover ? `${smallCover} 800w, ${img} 1344w` : undefined} sizes="(min-width: 1024px) max(42vw, 50rem), 100vw" alt="" width={1344} height={896} fetchPriority="high" decoding="async" className="aspect-[3/2] w-full object-cover lg:h-full lg:aspect-auto" />
            <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden bg-cloth lg:block"><div className="dot-field h-full w-[66px]" /></div>
          </div>
        )}
        <div aria-hidden="true" className="relative bg-leaf"><div className="dot-border [--dot:var(--color-cloth)]" /></div>
      </section>

      <div className={`${wrap} grid gap-10 py-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-20 lg:py-20`}>
        {headings.length > 1 && <div><Contents headings={headings} /></div>}
        <article className="min-w-0">
          <MDXProvider components={mdxComponents}>
            <Body />
          </MDXProvider>
        </article>
      </div>

      {articleProducts.length > 0 && (
        <section className={`${wrap} pb-16 lg:pb-24`}>
          <h2 className="border-t-2 border-primary pt-8 font-heading text-4xl font-bold leading-none tracking-tight">Products in this article</h2>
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

      {related.length > 0 && (
        <section className={`${wrap} pb-16 lg:pb-24`}>
          <h2 className="border-t-2 border-primary pt-8 font-heading text-4xl font-bold leading-none tracking-tight">More articles</h2>
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => <InsightCard key={p.slug} post={p} layout="list" />)}
          </div>
        </section>
      )}

      <CtaBand
        title="Have a question about your crop or order?"
        text="Tell us what you need. We reply within 24 hours, by email or phone."
        primary={{ label: "Contact us", to: "/contact" }}
        secondary={{ label: "View products", to: "/products" }}
      />
    </>
  );
};
