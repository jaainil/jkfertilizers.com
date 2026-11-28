import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { MDXProvider } from "@mdx-js/react";
import { ArrowLeft, Calendar, Tag, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEOHead } from "@/components/SEOHead";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { getBlogBySlug, getAllBlogs, getBlogImage } from "@/lib/content";
import { organizationSchema, buildBlogPostingSchema } from "@/data/seoSchemas";

/** Base Prose component map — styles raw MDX output to match site design */
const baseMdxComponents = {
  h2: (props) => {
    const { children, ...rest } = props;
    return (
      <h2
        className="font-heading mt-10 type-section-h2 font-semibold tracking-tight text-foreground first:mt-0"
        {...rest}
      >{children}</h2>
    );
  },
  h3: (props) => {
    const { children, ...rest } = props;
    return (
      <h3
        className="font-heading mt-8 type-card-title font-semibold text-foreground"
        {...rest}
      >{children}</h3>
    );
  },
  p: (props) => (
    <p className="mt-5 type-body text-muted-foreground" {...props} />
  ),
  ul: (props) => (
    <ul
      className="mt-5 space-y-2 pl-6 type-body text-muted-foreground list-disc"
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
      className="mt-6 border-l-2 border-primary/40 pl-4 italic text-muted-foreground"
      {...props}
    />
  ),
  hr: () => <hr className="my-10 border-border" />,
  a: (props) => (
    <a
      className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
      {...props}
    />
  ),
  code: (props) => (
    <code
      className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground"
      {...props}
    />
  ),
  table: (props) => (
    <div className="my-8 overflow-x-auto rounded-2xl border border-border bg-surface-card shadow-card">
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
          <figure className="my-8 overflow-hidden rounded-2xl border border-border bg-surface-card shadow-card">
            <img
              className="w-full max-h-[460px] object-cover"
              loading="lazy"
              decoding="async"
              {...props}
              src={resolvedSrc}
            />
            {props.alt && (
              <figcaption className="px-4 py-2.5 text-center type-body-sm text-muted-foreground border-t border-border bg-muted/30">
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

  const { Component, title, excerpt, topic, dateDisplay, author, img, date, tags } = post;

  // Related posts — exclude current
  const related = getAllBlogs()
    .filter((b) => b.slug !== slug)
    .slice(0, 3);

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
        title={`${title} | J K Fertilizers Blog`}
        description={excerpt}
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
        schema={[organizationSchema, blogPostingSchema]}
      />

      {/* ── Hero ── */}
      <section className="relative overflow-hidden border-b border-border bg-background">
        <div className="relative mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          {/* Back link */}
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 type-body-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>

          {/* Meta row */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 type-label font-semibold text-primary">
              <Tag className="h-3 w-3" />
              {topic}
            </span>
            <span className="flex items-center gap-1.5 type-label text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" />
              {dateDisplay}
            </span>
            <span className="flex items-center gap-1.5 type-label text-muted-foreground">
              <User className="h-3.5 w-3.5" />
              {author}
            </span>
          </div>

          <h1 className="mt-5 font-heading type-page-h1 font-semibold tracking-tight text-foreground">
            {title}
          </h1>
          <p className="mt-5 type-body text-muted-foreground">{excerpt}</p>
        </div>
      </section>

      {/* ── Cover image ── */}
      {img && (
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="relative mt-0 overflow-hidden rounded-b-3xl shadow-card">
            <img
              src={img}
              alt={title}
              width={896}
              height={384}
              loading="eager"
              decoding="async"
              className="h-72 w-full object-cover sm:h-96"
            />
          </div>
        </div>
      )}

      {/* ── MDX body ── */}
      <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <MDXProvider components={mdxComponents}>
          <Component />
        </MDXProvider>
      </article>

      {/* ── CTA band ── */}
      <section className="bg-secondary py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading type-section-h2 font-semibold tracking-tight text-white">
            Ready to discuss a manufacturing requirement?
          </h2>
          <p className="mx-auto mt-4 max-w-xl type-body text-white/75">
            Our team responds within 24 hours. Share your brief and we'll follow up with the right technical or commercial conversation.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 w-full sm:w-auto [&>*]:w-full sm:[&>*]:w-auto">
            <Button asChild className="h-12 rounded-full bg-accent px-8 font-semibold text-secondary hover:bg-accent/80">
              <Link to="/contact">Contact Us</Link>
            </Button>
            <Button asChild variant="outline" className="h-12 rounded-full border-white/30 bg-transparent px-8 text-white hover:bg-white hover:text-secondary">
              <Link to="/products">View Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── Related posts ── */}
      {related.length > 0 && (
        <section className="bg-muted py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading type-section-h2 font-semibold text-foreground">
              More Articles
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  to={`/blog/${p.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface-card shadow-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-card-hover"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={p.img}
                      alt={p.title}
                      width={400}
                      height={250}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="type-label font-semibold text-primary">{p.topic}</span>
                    <h3 className="mt-2 font-heading type-card-title font-semibold text-foreground">
                      {p.title}
                    </h3>
                    <p className="mt-1 flex-1 type-body-sm text-muted-foreground line-clamp-2">
                      {p.excerpt}
                    </p>
                    <p className="mt-3 type-label text-muted-foreground">{p.dateDisplay}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};
