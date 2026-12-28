import type { ReactNode } from "react";
import { wrap } from "@/components/blocks";

interface PageHeroProps {
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  primaryCta?: ReactNode;
  secondaryCta?: ReactNode;
  testId?: string;
}

export const PageHero = ({ title, description, imageSrc, imageAlt = "", primaryCta, secondaryCta, testId }: PageHeroProps) => (
  <section className="on-cloth relative overflow-hidden bg-cloth text-white">
    <div className={`${wrap} grid gap-10 ${imageSrc ? "" : "pb-14"} pt-12 lg:min-h-[34rem] lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-20`}>
      <div className="self-center" data-testid={testId}>
        <h1 className="font-heading type-page-h1 font-extrabold">{title}</h1>
        <p className="mt-6 max-w-[56ch] type-body text-white/90">{description}</p>
        {(primaryCta || secondaryCta) && (
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            {primaryCta}
            {secondaryCta}
          </div>
        )}
      </div>
      {imageSrc && (
        <div className="relative -mx-5 sm:mx-0 lg:absolute lg:inset-y-0 lg:right-0 lg:w-[44vw]">
          <img
            src={imageSrc}
            alt={imageAlt}
            fetchPriority="high"
            decoding="async"
            className="aspect-[4/3] w-full object-cover lg:h-full lg:aspect-auto"
          />
          <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden bg-cloth lg:block">
            <div className="dot-field h-full w-[66px]" />
          </div>
        </div>
      )}
    </div>
    <div aria-hidden="true" className="relative bg-leaf"><div className="dot-border [--dot:var(--color-cloth)]" /></div>
  </section>
);
