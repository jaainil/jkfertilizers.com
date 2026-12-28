import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { InquiryForm, type QuoteRequest } from "@/components/InquiryForm";
import { useModalFocus } from "@/hooks/useModalFocus";

interface QuoteDialogProps {
  open: boolean;
  request: QuoteRequest;
  onClose: () => void;
}

/**
 * The full inquiry form over the current page. Mount it on first use and keep it mounted:
 * closing it by accident must not lose what the visitor has typed.
 */
export const QuoteDialog = ({ open, request, onClose }: QuoteDialogProps) => {
  const sent = useRef(false);
  const [round, setRound] = useState(0);
  const close = () => {
    // After a sent inquiry, the next quote starts with an empty form.
    if (sent.current) setRound((n) => n + 1);
    sent.current = false;
    onClose();
  };
  const dialogRef = useModalFocus(open, close);

  return createPortal(
    <div
      ref={dialogRef}
      hidden={!open}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label="Request a quote"
      className="on-cloth fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-cloth-deep/95 outline-none animate-in fade-in motion-reduce:animate-none"
    >
      <div className="mx-auto grid min-h-full max-w-3xl items-center p-3 sm:p-6">
        <div className="relative">
          <InquiryForm
            key={round}
            idPrefix="quote-"
            title="Request a quote"
            description="Your product and quantity are filled in below. Add your contact details and delivery location."
            request={request}
            onSent={(value) => { sent.current = value; }}
            className="[&_h2]:pr-12"
          />
          {/* After the form in the page order, so opening the dialog puts the cursor in Name. */}
          <button type="button" onClick={close} aria-label="Close quote form" className="on-light absolute right-3 top-3 grid size-12 cursor-pointer place-items-center rounded-full text-ink transition-colors hover:bg-muted sm:right-5 sm:top-5">
            <X aria-hidden="true" className="size-6" />
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
};
