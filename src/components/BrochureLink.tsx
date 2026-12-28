import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { brochure } from "@/data/siteData";

/** Brochure download, for dark sections. The label gives type and size, because many visitors are on mobile data. */
export const BrochureLink = ({ className = "" }: { className?: string }) => (
  <Button asChild variant="outlineLight" size="lg" className={`w-full whitespace-normal px-5 py-2 leading-tight sm:w-auto sm:px-7 ${className}`}>
    <a href={brochure.path} download={brochure.fileName}>
      <Download aria-hidden="true" />
      <span>Download brochure <span className="whitespace-nowrap font-normal">({brochure.size})</span></span>
    </a>
  </Button>
);
