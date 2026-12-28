import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { company } from "@/data/siteData";

export const wrap = "mx-auto max-w-7xl px-5 sm:px-8";

/** Heading with an optional lead paragraph. */
export const Heading = ({ children, lead, className = "" }: { children: ReactNode; lead?: ReactNode; className?: string }) => (
  <div className={`max-w-3xl ${className}`}>
    <h2 className="font-heading type-section-h2 font-bold">{children}</h2>
    {lead && <p className="mt-5 max-w-[62ch] type-body opacity-85">{lead}</p>}
  </div>
);

export interface Fact {
  title: string;
  desc?: string;
}

/** Title and explanation in ruled rows, used wherever a claim needs its reason beside it. */
export const FactRows = ({ items, light = false }: { items: Fact[]; light?: boolean }) => (
  <dl className={`border-t ${light ? "border-white/25" : "border-border"}`}>
    {items.map((item) => (
      <div
        key={item.title}
        className={`grid gap-x-8 gap-y-1 border-b py-5 ${item.desc ? "sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" : ""} ${light ? "border-white/25" : "border-border"}`}
      >
        <dt className="font-heading text-xl font-bold leading-snug">{item.title}</dt>
        {item.desc && <dd className="type-body-sm opacity-85">{item.desc}</dd>}
      </div>
    ))}
  </dl>
);

export const Faqs = ({ items }: { items: { q: string; a: string }[] }) => (
  <div className="border-t-2 border-primary">
    {items.map((faq, i) => (
      <details key={faq.q} open={i === 0} className="group border-b border-border">
        <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 font-heading text-xl font-bold leading-snug hover:text-leaf-deep">
          {faq.q}
          <Plus aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-leaf-deep transition-transform duration-300 group-open:rotate-45" />
        </summary>
        <p className="max-w-[65ch] pb-6 type-body-sm text-muted-foreground">{faq.a}</p>
      </details>
    ))}
  </div>
);

export const Quotes = ({ items }: { items: { quote: string; name: string; title: string }[] }) => {
  const [lead, ...rest] = items;
  const caption = (t: (typeof items)[number]) => (
    <figcaption className="mt-5 type-body-sm">
      <span className="block font-bold">{t.name}</span>
      {t.title}
    </figcaption>
  );
  return (
    <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
      <figure>
        <blockquote className="font-heading text-3xl font-semibold leading-tight text-balance sm:text-4xl">“{lead.quote}”</blockquote>
        {caption(lead)}
      </figure>
      <div className="grid content-start gap-10">
        {rest.map((t) => (
          <figure key={t.name} className="border-t border-ink/30 pt-6">
            <blockquote className="type-body">“{t.quote}”</blockquote>
            {caption(t)}
          </figure>
        ))}
      </div>
    </div>
  );
};

/** Closing band shared by inner pages. */
export const CtaBand = ({
  title,
  text,
  primary = { label: "Send an inquiry", to: "/contact" },
  secondary,
}: {
  title: string;
  text: string;
  primary?: { label: string; to: string };
  secondary?: { label: string; to: string };
}) => (
  <section className="bg-haldi text-ink">
    <div aria-hidden="true" className="dot-border [--dot:var(--color-cloth)]" />
    <div className={`${wrap} grid gap-8 py-14 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:py-20`}>
      <Heading lead={text}>{title}</Heading>
      <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
        <Button asChild size="lg">
          <Link to={primary.to}>{primary.label}</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          {secondary ? <Link to={secondary.to}>{secondary.label}</Link> : <a href={`tel:${company.phoneRaw}`}>Call {company.phoneDisplay}</a>}
        </Button>
      </div>
    </div>
  </section>
);
