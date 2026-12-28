import type { ImgHTMLAttributes } from "react";
import { getSrcSet } from "@/lib/images";

/** Half of a two-column section, or the full text width on phones. */
const HALF = "(min-width: 1024px) 40rem, calc(100vw - 2.5rem)";

/** An <img> that lets the browser pick the smallest sharp copy. `sizes` is the width it is shown at. */
export const Photo = ({ src, sizes = HALF, ...props }: ImgHTMLAttributes<HTMLImageElement>) => {
  const srcSet = getSrcSet(src);
  // sizes and srcSet come before src, or Safari starts loading the original first.
  return <img sizes={srcSet && sizes} srcSet={srcSet} src={src} {...props} />;
};
