import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/Photo";
import { getAllServices } from "@/lib/content";
import leasingFloor from "@/content/services/infrastructure-leasing/DSC00334-scaled.webp";

// The aerial cover for leasing is washed out at row size; show the floor being leased.
const services = getAllServices().map((s) => (s.slug === "infrastructure-leasing" ? { ...s, image: leasingFloor } : s));

/** The five plant services as full-width rows: photo, name, what it covers. */
export const ServiceRows = () => (
  <ul className="border-t-2 border-primary">
    {services.map((service) => (
      <li key={service.slug} className="border-b border-border">
        <Link to={`/services/${service.slug}`} className="group grid items-center gap-x-10 gap-y-4 py-6 sm:grid-cols-[13rem_1fr] lg:grid-cols-[16rem_1fr_1.2fr_auto]">
          <Photo sizes="(min-width: 1024px) 16rem, (min-width: 640px) 13rem, calc(100vw - 2.5rem)" src={service.image} alt="" width={512} height={320} loading="lazy" decoding="async" className="aspect-[16/10] w-full rounded-lg object-cover sm:row-span-2 lg:row-span-1" />
          <span className="font-heading text-3xl font-bold leading-none tracking-tight group-hover:text-leaf-deep lg:text-4xl">{service.title}</span>
          <span className="type-body-sm text-muted-foreground">{service.description}</span>
          <ArrowRight aria-hidden="true" className="hidden size-8 text-leaf-deep transition-transform duration-300 group-hover:translate-x-2 lg:block" />
        </Link>
      </li>
    ))}
  </ul>
);
