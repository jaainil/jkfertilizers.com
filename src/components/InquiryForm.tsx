import { useEffect, useRef, useState } from "react";
import { LoaderCircle, AlertCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export interface QuoteRequest {
  product: string;
  tonnes?: string;
}

interface InquiryFormProps {
  title?: string;
  description?: string;
  className?: string;
  submitLabel?: string;
  formId?: string;
  /** Keeps field ids unique when a page shows this form twice. */
  idPrefix?: string;
  /** Fills in the message. Without it, ?product= and ?tonnes= in the address are used. */
  request?: QuoteRequest;
  onSent?: (sent: boolean) => void;
}

const FIELD_LABELS: Record<string, string> = {
  name: "Name",
  company: "Company",
  email: "Email",
  phone: "Phone",
  interest: "Inquiry type",
  message: "What do you need?",
};

const CALL_OR_EMAIL = "call us on +91 98250 45894 or email info@jkfertilizers.com";

export const InquiryForm = ({
  title = "Send an inquiry",
  description = "For a quote, include the product, quantity and delivery location. We reply within 24 hours.",
  className = "",
  submitLabel = "Send inquiry",
  formId = "mjybrvgp",
  idPrefix = "",
  request,
  onSent,
}: InquiryFormProps) => {
  const [submitting, setSubmitting] = useState(false);
  const [succeeded, setSucceeded] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [consent, setConsent] = useState(false);

  const messageRef = useRef<HTMLTextAreaElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const receivedRef = useRef<HTMLHeadingElement>(null);
  const wasSent = useRef(false);

  // The form and its confirmation replace each other, which would drop keyboard focus.
  useEffect(() => {
    if (succeeded) receivedRef.current?.focus();
    else if (wasSent.current) nameRef.current?.focus();
    wasSent.current = succeeded;
  }, [succeeded]);

  const filledIn = useRef("");
  const requestProduct = request?.product;
  const requestTonnes = request?.tonnes;
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const product = requestProduct ?? params.get("product");
    const tonnes = requestProduct ? requestTonnes : params.get("tonnes");
    const message = messageRef.current;
    // Never overwrite what the visitor wrote, only our own earlier text.
    if (product && message && (!message.value || message.value === filledIn.current)) {
      filledIn.current = message.value = `Product: ${product}\n${tonnes ? `Quantity: ${tonnes} tonnes\n` : ""}Delivery location: `;
    }
  }, [requestProduct, requestTonnes]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMessage("");

    if (!consent) {
      const msg = "Tick the consent box so we can contact you about your inquiry.";
      setErrorMessage(msg);
      consentRef.current?.focus();
      return;
    }

    const formElement = e.currentTarget;
    const formData = new FormData(formElement);
    const data: Record<string, string> = {};
    formData.forEach((value, key) => {
      data[key] = value.toString();
    });

    setSubmitting(true);

    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(20000),
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok) {
        setSucceeded(true);
        onSent?.(true);
      } else {
        const fields = (result?.errors ?? []).map((err: { field?: string }) => err.field && (FIELD_LABELS[err.field] ?? err.field)).filter(Boolean);
        setErrorMessage(
          fields.length
            ? `Your inquiry wasn't sent. Check these fields and try again: ${fields.join(", ")}`
            : `Your inquiry wasn't sent. Try again in a few minutes, or ${CALL_OR_EMAIL}.`,
        );
      }
    } catch {
      // The connection can drop after the inquiry arrives, so this does not claim it was lost.
      setErrorMessage(`We couldn't confirm that your inquiry was sent. Check your connection and try again, or ${CALL_OR_EMAIL}.`);
    } finally {
      setSubmitting(false);
    }
  };

  if (succeeded) {
    return (
      <div className={`on-light rounded-lg bg-white p-8 text-ink space-y-4 ${className}`}>
        <h2 ref={receivedRef} tabIndex={-1} className="scroll-mt-28 font-heading text-3xl font-bold outline-none">Inquiry received</h2>
        <p className="type-body text-muted-foreground max-w-md">
          We'll reply within 24 hours. Need an answer sooner? Call{" "}
          <a href="tel:+919825045894" className="font-semibold text-primary hover:underline">+91 98250 45894</a>.
        </p>
        <Button
          onClick={() => {
            setSucceeded(false);
            onSent?.(false);
            setErrorMessage("");
          }}
          className="cursor-pointer"
        >
          Send another inquiry
        </Button>
      </div>
    );
  }

  return (
    <form
      className={`on-light rounded-lg bg-white p-6 text-ink sm:p-9 ${className}`}
      onSubmit={handleSubmit}
      data-testid="inquiry-form"
    >
      <div className="space-y-2 sm:space-y-3">
        <h2 className="font-heading text-3xl font-bold" data-testid="inquiry-form-title">
          {title}
        </h2>
        <p className="type-body text-muted-foreground" data-testid="inquiry-form-description">
          {description}
        </p>
      </div>

      <div className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-4">
        <div className="space-y-1.5">
          <label className="text-base font-semibold" htmlFor={`${idPrefix}name`}>Name</label>
          <Input
            ref={nameRef}
            id={`${idPrefix}name`}
            name="name"
            autoComplete="name"
            maxLength={100}
            placeholder="Your full name"
            required
            data-testid="inquiry-form-name-input"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-base font-semibold" htmlFor={`${idPrefix}company`}>Company <span className="font-normal text-muted-foreground">(optional)</span></label>
          <Input
            id={`${idPrefix}company`}
            name="company"
            autoComplete="organization"
            maxLength={150}
            placeholder="Company or farm name"
            data-testid="inquiry-form-company-input"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-base font-semibold" htmlFor={`${idPrefix}email`}>Email</label>
          <Input
            id={`${idPrefix}email`}
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            placeholder="name@company.com"
            required
            data-testid="inquiry-form-email-input"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-base font-semibold" htmlFor={`${idPrefix}phone`}>Phone</label>
          <Input
            id={`${idPrefix}phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            pattern="[\p{Nd}+\(\)\-.\s]{7,20}"
            title="Enter a phone number, for example +91 98250 45894"
            placeholder="+91 98250 45894"
            required
            data-testid="inquiry-form-phone-input"
          />
        </div>
      </div>

      <div className="mt-3 space-y-1.5 sm:mt-4">
        <label className="text-base font-semibold" htmlFor={`${idPrefix}interest`}>Inquiry type</label>
        <select
          id={`${idPrefix}interest`}
          name="interest"
          defaultValue="Product quote or bulk order"
          className="h-12 w-full rounded-lg border border-input bg-white px-3 text-base"
          data-testid="inquiry-form-interest-select"
        >
          <option>Product quote or bulk order</option>
          <option>Advice for my crop</option>
          <option>Custom formulation</option>
          <option>Contract manufacturing</option>
          <option>Packaging or private label</option>
          <option>Distributor or partnership</option>
          <option>Plant visit</option>
        </select>
      </div>

      <div className="mt-3 space-y-1.5 sm:mt-4">
        <label className="text-base font-semibold" htmlFor={`${idPrefix}message`}>What do you need?</label>
        <Textarea
          ref={messageRef}
          id={`${idPrefix}message`}
          name="message"
          maxLength={5000}
          placeholder="For example: PROM, 20 tonnes, delivered to Rajkot"
          className="min-h-36"
          required
          data-testid="inquiry-form-message-textarea"
        />
      </div>

      <label
        className="mt-5 flex cursor-pointer items-start gap-3 text-base leading-snug text-muted-foreground"
        data-testid="inquiry-form-consent-wrapper"
      >
        <input
          ref={consentRef}
          type="checkbox"
          name="consent"
          checked={consent}
          aria-invalid={errorMessage !== "" && !consent}
          aria-describedby={errorMessage && !consent ? `${idPrefix}inquiry-error` : undefined}
          onChange={(e) => {
            setConsent(e.target.checked);
            if (e.target.checked) setErrorMessage("");
          }}
          className="mt-0.5 size-5 shrink-0 cursor-pointer accent-cloth"
          data-testid="inquiry-form-consent-checkbox"
        />
        <span data-testid="inquiry-form-consent-text">
          I agree that the J K Fertilizers team may contact me by phone or email regarding this business inquiry.
        </span>
      </label>

      {errorMessage && (
        <div id={`${idPrefix}inquiry-error`} role="alert" className="mt-3 flex items-center gap-2 rounded-lg border border-destructive/40 bg-destructive/10 p-3.5 text-base font-medium text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          size="lg"
          className="w-full cursor-pointer aria-disabled:opacity-50 sm:w-auto"
          // Not `disabled`: that would throw keyboard focus away while sending.
          aria-disabled={submitting}
          data-testid="inquiry-form-submit-button"
        >
          {submitting ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            submitLabel
          )}
        </Button>
      </div>
    </form>
  );
};

