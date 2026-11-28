export const ImagePanel = ({
  src,
  srcSet,
  sizes,
  alt,
  testId = "",
  className = "",
  overlay = null,
  eager = false,
  fetchPriority,
  decoding = "async",
  width,
  height,
}: {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  testId?: string;
  className?: string;
  overlay?: React.ReactNode;
  eager?: boolean;
  fetchPriority?: "high" | "low" | "auto";
  decoding?: "async" | "sync" | "auto";
  width?: number | string;
  height?: number | string;
}) => (
  <div
    className={`relative overflow-hidden rounded-2xl border border-border/50 bg-muted shadow-card sm:rounded-3xl ${className}`}
    data-testid={testId}
  >
    <img
      sizes={sizes}
      srcSet={srcSet}
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={fetchPriority ?? (eager ? "high" : "auto")}
      decoding={decoding}
      className="h-full w-full object-cover object-center"
    />
    {overlay ? (
      <div className="absolute bottom-3 left-3 right-3 z-20 sm:bottom-5 sm:left-5 sm:right-5">
        {overlay}
      </div>
    ) : null}
  </div>
);
