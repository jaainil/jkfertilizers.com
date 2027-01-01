import { Children, isValidElement, type ReactElement, type ReactNode } from "react";

const textOf = (node: ReactNode): string =>
  Children.toArray(node).map((child) => (isValidElement<{ children?: ReactNode }>(child) ? textOf(child.props.children) : String(child))).join("");

export const headingId = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");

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

/** Base Prose component map — styles raw MDX output to match site design */
export const baseMdxComponents = {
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
