import { useEffect } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useModalFocus } from "@/hooks/useModalFocus";

interface PhotoViewerProps {
  images: string[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
  title: string;
}

const control = "absolute grid size-12 cursor-pointer place-items-center rounded-full bg-cloth text-white transition-colors hover:bg-leaf hover:text-ink";

/**
 * Full-screen photos. Mount it only while open. It renders on <body>, because a sticky
 * or transformed ancestor would otherwise trap it underneath the site header.
 */
export const PhotoViewer = ({ images, index, onIndexChange, onClose, title }: PhotoViewerProps) => {
  const dialogRef = useModalFocus(true, onClose);
  const many = images.length > 1;
  const step = (by: number) => onIndexChange((index + by + images.length) % images.length);

  useEffect(() => {
    if (!many) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return createPortal(
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} image viewer`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="on-cloth fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-cloth-deep/95 p-4 text-white outline-none animate-in fade-in motion-reduce:animate-none"
    >
      <img src={images[index]} alt={`${title}, photo ${index + 1}`} decoding="async" className="max-h-[78dvh] max-w-full rounded-lg object-contain" />
      <p role="status" className="type-body-sm text-center tabular-nums">
        Photo {index + 1} of {images.length}
      </p>
      <button type="button" onClick={onClose} aria-label="Close photos" className={`${control} right-3 top-3 sm:right-6 sm:top-6`}>
        <X aria-hidden="true" className="size-6" />
      </button>
      {many && (
        <>
          <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={`${control} left-3 top-1/2 -translate-y-1/2 sm:left-6`}>
            <ChevronLeft aria-hidden="true" className="size-6" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next photo" className={`${control} right-3 top-1/2 -translate-y-1/2 sm:right-6`}>
            <ChevronRight aria-hidden="true" className="size-6" />
          </button>
        </>
      )}
    </div>,
    document.body,
  );
};
