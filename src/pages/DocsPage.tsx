import { Link } from "react-router-dom";
import { MDXProvider } from "@mdx-js/react";
import docsIndex from "virtual:content/docs";
import { CtaBand, wrap } from "@/components/blocks";
import { baseMdxComponents, headingId } from "@/components/prose";
import { SEOHead } from "@/components/SEOHead";
import { lazyBodies } from "@/lib/content";
import { breadcrumbSchema, buildDocSchema, organizationSchema } from "@/data/seoSchemas";

interface Doc {
  path: string;
  title: string;
  seoTitle: string;
  description: string;
  keywords: string;
  headings: string[];
}

const docs = docsIndex as unknown as Record<string, Doc>;
const bodies = lazyBodies(import.meta.glob("../content/docs/*/index.mdx"));

const mdxComponents = {
  ...baseMdxComponents,
  // Code samples keep their line breaks and scroll sideways, unlike the formulas in articles.
  pre: (props) => (
    <pre
      tabIndex={0}
      className="my-6 max-w-[42rem] overflow-x-auto rounded-lg bg-white p-5 font-mono text-sm leading-relaxed [&>code]:bg-transparent [&>code]:p-0"
      {...props}
    />
  ),
};

/** Reference pages written in src/content/docs. The build also publishes each one as Markdown. */
export const DocsPage = ({ slug }: { slug: string }) => {
  const { path, title, seoTitle, description, keywords, headings } = docs[slug];
  const Body = bodies[slug];

  return (
    <>
      <SEOHead
        title={seoTitle}
        description={description}
        canonical={path}
        keywords={keywords}
        schema={[
          organizationSchema,
          buildDocSchema({ path, title, description }),
          breadcrumbSchema([{ name: "Home", path: "/" }, { name: title, path }]),
        ]}
      />

      <section className="on-cloth bg-cloth text-white">
        <div className={`${wrap} pb-12 pt-8 lg:pb-16`}>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-base text-white/85">
            <Link to="/" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-haldi">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{title}</span>
          </nav>
          <h1 className="mt-6 max-w-4xl font-heading type-page-h1 font-extrabold">{title}</h1>
          <p className="mt-6 max-w-[62ch] type-body text-white/90">{description}</p>
        </div>
        <div aria-hidden="true" className="dot-border" />
      </section>

      <div className={`${wrap} grid gap-12 py-14 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-20 lg:py-20`}>
        <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
          <p className="font-heading text-xl font-bold">On this page</p>
          <ul className="mt-2">
            {headings.map((text) => (
              <li key={text}><a href={`#${headingId(text)}`} className="inline-flex min-h-11 items-center text-lg underline-offset-4 hover:text-leaf-deep hover:underline">{text}</a></li>
            ))}
          </ul>
        </nav>
        <article className="min-w-0">
          <MDXProvider components={mdxComponents}>
            <Body />
          </MDXProvider>
        </article>
      </div>

      <CtaBand
        title="Need a price or a sample?"
        text="Tell us the product, the quantity and where it should go. We reply within 24 hours, by email or phone."
        primary={{ label: "Contact us", to: "/contact" }}
        secondary={{ label: "View products", to: "/products" }}
      />
    </>
  );
};
