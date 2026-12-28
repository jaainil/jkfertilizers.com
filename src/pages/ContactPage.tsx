import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InquiryForm } from "@/components/InquiryForm";
import { Faqs, Heading, wrap } from "@/components/blocks";
import { SEOHead } from "@/components/SEOHead";
import { organizationSchema, contactPageSchema } from "@/data/seoSchemas";
import { company } from "@/data/siteData";

const mapUrl = "https://maps.app.goo.gl/wxxAwGrF7c3Yn6VSA";

const faqs = [
  {
    q: "What is your minimum order quantity?",
    a: "We cater to bulk orders for large-scale farming, government agencies, and corporate clients. Please get in touch with our sales team to discuss volume requirements and pricing.",
  },
  {
    q: "How do I know which fertilizer is right for my crops?",
    a: "Our team of agricultural experts can help you choose the right product based on your soil type, crop requirements, and farming goals. Contact us for a consultation.",
  },
  {
    q: "Can I purchase your products in bulk?",
    a: "Absolutely. We cater to bulk orders for large-scale farming operations, government agencies, and corporate clients. Contact our sales team for volume pricing.",
  },
  {
    q: "What are your working hours?",
    a: "Our office hours are Monday to Saturday, 9:00 AM to 6:00 PM. We are closed on public holidays. Our manufacturing facility operates round the clock to meet production demands.",
  },
];

export const ContactPage = () => (
  <>
    <SEOHead
      title="Contact J K Fertilizers | Anand Gujarat Fertilizer Plant"
      description="Contact J K Fertilizers for organic fertilizer orders, bulk inquiries, and partnerships. Call 9825045894 or email sales@jkfertilizers.com. Located in Vasad, Anand, Gujarat, INDIA."
      canonical="/contact"
      ogImage="/images/about-1.webp"
      keywords="contact J K Fertilizers, fertilizer order gujarat, organic fertilizer inquiry, fertilizer manufacturer contact anand gujarat, jkfertilizers.com"
      schema={[organizationSchema, contactPageSchema]}
    />
    <section id="inquiry" className="on-cloth scroll-mt-20 bg-cloth text-white">
      <div className={`${wrap} grid gap-12 py-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20 lg:py-20`}>
        <div>
          <h1 className="font-heading type-page-h1 font-extrabold">Contact the Vasad plant</h1>
          <p className="mt-6 max-w-[50ch] type-body text-white/90">
            We will reply within <strong>24 hours</strong> via email. Reach out for product inquiries, bulk orders, or partnership discussions.
          </p>
          <p className="mt-10"><a href={`tel:${company.phoneRaw}`} className="font-heading text-5xl font-extrabold leading-none text-haldi hover:underline">{company.phoneDisplay}</a></p>
          <p className="mt-3 text-lg">or <a href={`tel:${company.phoneAlt}`} className="underline underline-offset-4 hover:text-haldi">9825045892</a>, Mon – Sat, 9:00 AM – 6:00 PM</p>
          <dl className="mt-10 border-t border-white/25">
            <div className="border-b border-white/25 py-4">
              <dt className="font-heading text-xl font-bold">General inquiries</dt>
              <dd><a href={`mailto:${company.emails[0]}`} className="inline-flex min-h-11 items-center text-lg underline underline-offset-4 hover:text-haldi">{company.emails[0]}</a></dd>
            </div>
            <div className="border-b border-white/25 py-4">
              <dt className="font-heading text-xl font-bold">Bulk orders and partnerships</dt>
              <dd><a href={`mailto:${company.emails[1]}`} className="inline-flex min-h-11 items-center text-lg underline underline-offset-4 hover:text-haldi">{company.emails[1]}</a></dd>
            </div>
          </dl>
        </div>
        <InquiryForm
          className="self-start"
          title="Send us a message"
          description="Fill in your details below. Our team will follow up with the right commercial or technical conversation within 24 hours."
          submitLabel="Send message"
        />
      </div>
    </section>

    <section className="bg-haldi text-ink">
      <div aria-hidden="true" className="dot-border [--dot:var(--color-cloth)]" />
      <div className="grid lg:grid-cols-2">
        <div className="px-5 py-16 sm:px-8 lg:ml-auto lg:max-w-[42rem] lg:py-24 lg:pr-16">
          <Heading lead="Located in Vasad, Anand, Gujarat, our manufacturing facility is easily accessible from NH 48. Factory visits are welcome by appointment.">Visit our factory</Heading>
          <address className="mt-6 type-body font-semibold not-italic">{company.address}</address>
          <Button asChild className="mt-8">
            <a href={mapUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps <ArrowUpRight aria-hidden="true" /></a>
          </Button>
        </div>
        <div className="relative min-h-[24rem]">
            <iframe
              className="absolute inset-0 h-full w-full border-0"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3686.448936258878!2d73.0451195771029!3d22.487333479552614!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e4adc746987e9%3A0xed5c255f41da256b!2sJ%20K%20Fertilizers!5e0!3m2!1sen!2sin!4v1786533611967!5m2!1sen!2sin"
              title="J K Fertilizers Location"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
        </div>
      </div>
    </section>

    <section className={`${wrap} grid gap-10 py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:py-28`}>
      <Heading>Common questions</Heading>
      <Faqs items={faqs} />
    </section>
  </>
);
