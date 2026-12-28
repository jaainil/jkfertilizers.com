import { Component, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { wrap } from "@/components/blocks";
import { company } from "@/data/siteData";

interface PageErrorBoundaryProps {
  children: ReactNode;
  /** The current path. Leaving the failed page clears the error. */
  resetKey: string;
}

/** Keeps the header and footer usable when a page's code fails to load, e.g. on a dropped connection. */
export class PageErrorBoundary extends Component<PageErrorBoundaryProps, { failed: boolean; resetKey: string }> {
  state = { failed: false, resetKey: this.props.resetKey };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  static getDerivedStateFromProps({ resetKey }: PageErrorBoundaryProps, state: { resetKey: string }) {
    return resetKey === state.resetKey ? null : { failed: false, resetKey };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <section role="alert" className={`${wrap} min-h-[50vh] py-20`}>
        <h1 className="font-heading type-section-h2 font-bold">This page didn't load</h1>
        <p className="mt-5 max-w-[56ch] type-body text-muted-foreground">Check your connection and reload the page, or call us.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button className="cursor-pointer" onClick={() => window.location.reload()}>Reload page</Button>
          <Button asChild variant="outline"><a href={`tel:${company.phoneRaw}`}>Call {company.phoneDisplay}</a></Button>
        </div>
      </section>
    );
  }
}
