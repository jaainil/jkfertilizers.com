import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { wrap } from "@/components/blocks";

export interface PolicySection {
  id: string;
  title: string;
  body: ReactNode;
}

const link = "font-semibold text-leaf-deep underline underline-offset-4 hover:text-ink";

export const PolicyLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} className={link}>{children}</a>
);

/** Titled terms, set as running text so a policy reads like a document. */
export const Terms = ({ items }: { items: { title: string; text: string }[] }) => (
  <dl className="grid gap-5">
    {items.map((item) => (
      <div key={item.title}>
        <dt className="font-bold text-foreground">{item.title}</dt>
        <dd>{item.text}</dd>
      </div>
    ))}
  </dl>
);

export const PolicyLayout = ({
  title,
  intro,
  pledges,
  sections,
  help,
}: {
  title: string;
  intro: ReactNode;
  pledges: string[];
  sections: PolicySection[];
  help: ReactNode;
}) => (
  <>
    <section className="on-cloth bg-cloth text-white">
      <div className={`${wrap} pb-12 pt-8 lg:pb-16`}>
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-base text-white/85">
          <Link to="/" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-haldi">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{title}</span>
        </nav>
        <h1 className="mt-6 max-w-4xl font-heading type-page-h1 font-extrabold">{title}</h1>
        <div className="mt-6 grid max-w-[62ch] gap-4 type-body text-white/90">{intro}</div>
        <p className="mt-6 text-lg font-semibold text-haldi">{pledges.join(", ")}</p>
      </div>
      <div aria-hidden="true" className="dot-border" />
    </section>

    <div className={`${wrap} grid gap-12 py-14 lg:grid-cols-[16rem_1fr] lg:gap-20 lg:py-20`}>
      <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
        <p className="font-heading text-xl font-bold">On this page</p>
        <ul className="mt-2">
          {sections.map((s) => (
            <li key={s.id}><a href={`#${s.id}`} className="inline-flex min-h-11 items-center text-lg underline-offset-4 hover:text-leaf-deep hover:underline">{s.title}</a></li>
          ))}
        </ul>
      </nav>
      <div className="max-w-[68ch]">
        {sections.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-24 border-t-2 border-primary pb-14 pt-6">
            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight lg:text-4xl">{s.title}</h2>
            <div className="mt-5 grid gap-5 type-body text-muted-foreground [&_strong]:text-foreground">{s.body}</div>
          </section>
        ))}
        {help}
      </div>
    </div>
  </>
);
