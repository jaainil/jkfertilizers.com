import { useEffect, useRef, useState } from "react";
import { LoaderCircle, AlertCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/sonner";

interface InquiryFormProps {
  title?: string;
  description?: string;
  className?: string;
  submitLabel?: string;
  formId?: string;
}

export const InquiryForm = ({
  title = "Start your B2B inquiry",
  description = "Tell us what you need and our team will reply within 24 hours.",
  className = "",
  submitLabel = "Send inquiry",
  formId = "mjybrvgp",
}: InquiryFormProps) => {
  const [submitting, setSubmitting] = useState(false);
  const [succeeded, setSucceeded] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [consent, setConsent] = useState(true);

  const messageRef = useRef<HTMLTextAreaElement>(null);

  // The homepage quote form hands over ?product= and ?tonnes=.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const product = params.get("product");
    const tonnes = params.get("tonnes");
    const message = messageRef.current;
    if (product && message && !message.value) {
      message.value = `Product: ${product}\n${tonnes ? `Quantity: ${tonnes} tonnes\n` : ""}Delivery location: `;
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");

    if (!consent) {
      const msg = "Please check the consent box to allow us to contact you.";
      setErrorMessage(msg);
      toast.error(msg);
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
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok) {
        setSucceeded(true);
        toast.success("Inquiry sent successfully! Our team will contact you shortly.");
      } else {
        const errorText =
          result?.errors?.map((err: { message: string }) => err.message).join(", ") ||
          result?.error ||
          "We couldn't send your inquiry. Please call us directly at +91 98250 45894 or email info@jkfertilizers.com.";
        setErrorMessage(errorText);
        toast.error(errorText);
      }
    } catch (err) {
      const fallbackMsg = "Network error. Please call our team directly at +91 9825045894 or email info@jkfertilizers.com.";
      setErrorMessage(fallbackMsg);
      toast.error(fallbackMsg);
    } finally {
      setSubmitting(false);
    }
  };

  if (succeeded) {
    return (
      <div className={`on-light rounded-lg bg-white p-8 text-ink space-y-4 ${className}`} aria-live="polite">
        <h2 className="font-heading text-3xl font-bold">Inquiry received</h2>
        <p className="type-body text-muted-foreground max-w-md">
          Our technical sales team will reply within 24 hours. Need an answer sooner? Call us at{" "}
          <a href="tel:+919825045894" className="font-semibold text-primary hover:underline">+91 98250 45894</a>.
        </p>
        <Button
          onClick={() => {
            setSucceeded(false);
            setErrorMessage("");
          }}
          className="cursor-pointer"
        >
          Send Another Inquiry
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
          <label className="text-base font-semibold" htmlFor="name">Name</label>
          <Input
            id="name"
            name="name"
            placeholder="Your full name"
           
            required
            data-testid="inquiry-form-name-input"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-base font-semibold" htmlFor="company">Company <span className="font-normal text-muted-foreground">(optional)</span></label>
          <Input
            id="company"
            name="company"
            placeholder="Company or farm name"
           
            data-testid="inquiry-form-company-input"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-base font-semibold" htmlFor="email">Email</label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="name@company.com"
           
            required
            data-testid="inquiry-form-email-input"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-base font-semibold" htmlFor="phone">Phone</label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 98250 45894"
           
            required
            data-testid="inquiry-form-phone-input"
          />
        </div>
      </div>

      <div className="mt-3 space-y-1.5 sm:mt-4">
        <label className="text-base font-semibold" htmlFor="interest">Inquiry type</label>
        <select
          id="interest"
          name="interest"
          defaultValue="Distributor / B2B partnership"
          className="h-12 w-full rounded-lg border border-input bg-white px-3 text-base"
          data-testid="inquiry-form-interest-select"
        >
          <option>Distributor / B2B partnership</option>
          <option>Custom formulation requirement</option>
          <option>Contract manufacturing</option>
          <option>Packaging / private label support</option>
          <option>Plant visit / capability discussion</option>
        </select>
      </div>

      <div className="mt-3 space-y-1.5 sm:mt-4">
        <label className="text-base font-semibold" htmlFor="message">Project details</label>
        <Textarea
          ref={messageRef}
          id="message"
          name="message"
          placeholder="Tell us about your product, expected volume, or partnership requirement."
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
          type="checkbox"
          name="consent"
          checked={consent}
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
        <div role="alert" className="mt-3 flex items-center gap-2 rounded-lg border border-destructive/40 bg-destructive/10 p-3.5 text-base font-medium text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          size="lg"
          className="w-full cursor-pointer sm:w-auto"
          disabled={submitting}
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
        <p className="type-body-sm text-muted-foreground" data-testid="inquiry-form-status-message">
          Priority response for product, manufacturing, and distribution inquiries.
        </p>
      </div>
    </form>
  );
};

