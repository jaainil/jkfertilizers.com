import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PolicyLayout, PolicyLink, Terms } from "@/components/PolicyLayout";
import { SEOHead } from "@/components/SEOHead";
import { organizationSchema, returnPolicyPageSchema } from "@/data/seoSchemas";

const returnConditions = [
  {
    title: "Unopened & Unused",
    text: "Products must be unopened, unused, and intact with the manufacturer's seal unbroken.",
  },
  {
    title: "Original Packaging",
    text: "All bags, containers, and original labeling must be undamaged and in original condition.",
  },
  {
    title: "Within 30 Days",
    text: "Return request must be initiated within 30 calendar days from the date of purchase.",
  },
];

const refundRules = [
  {
    title: "Inspection & Verification",
    text: "Refunds will be processed once the returned product is received, inspected, and approved by our quality assurance team.",
  },
  {
    title: "Original Payment Reversal",
    text: "Refunds will be issued directly to the original payment method used during checkout.",
  },
  {
    title: "Shipping Fee Deductions",
    text: "Refunds exclude original shipping charges, unless the return is caused by a defective or incorrect item delivered by us.",
  },
];
const sections = [
  {
    id: "returns",
    title: "Returns",
    body: (
      <>
        <p>We accept returns on products that are <strong>unopened, unused, and in their original packaging</strong> within <strong>30 days of purchase</strong>.</p>
        <Terms items={returnConditions} />
        <p><strong>How to initiate a return:</strong> To initiate a return, please contact our customer service team at <PolicyLink href="mailto:sales@jkfertilizers.com">sales@jkfertilizers.com</PolicyLink> with your order details and invoice number.</p>
      </>
    ),
  },
  { id: "refunds", title: "Refunds", body: <Terms items={refundRules} /> },
  {
    id: "defective",
    title: "Defective or Incorrect Products",
    body: (
      <>
        <p>If you receive a defective or incorrect product, please notify us within <strong>7 days of receiving the item</strong>.</p>
        <p><strong>Our Quality Commitment:</strong> We will arrange for a <strong>replacement or full refund at no additional cost to you</strong>, including all shipping and handling charges.</p>
      </>
    ),
  },
  {
    id: "exchanges",
    title: "Exchanges",
    body: <p>We do not offer direct exchanges. If you wish to exchange an item, please return the original product following our return process and place a new order for the desired product.</p>,
  },
  {
    id: "assistance",
    title: "Assistance & Inquiries",
    body: (
      <>
        <p>For any inquiries or assistance regarding returns or refunds, please reach out to our customer service team at:</p>
        <p><PolicyLink href="mailto:sales@jkfertilizers.com">sales@jkfertilizers.com</PolicyLink> or <PolicyLink href="mailto:info@jkfertilizers.com">info@jkfertilizers.com</PolicyLink></p>
        <p>We are here to ensure your satisfaction and provide you with the best service possible.</p>
        <p><strong>Note:</strong> This policy applies only to purchases made directly through <strong>J K Fertilizers</strong>. For purchases made through third-party dealers or distributors, please consult their respective return and refund guidelines.</p>
      </>
    ),
  },
];

export const ReturnPolicyPage = () => (
  <>
    <SEOHead
      title="Refund and Returns Policy | J K Fertilizers"
      description="Read the official Refund and Returns Policy of J K Fertilizers. 30-day returns for unopened products, defective product replacements, and refund process."
      canonical="/return-policy"
      hasMarkdown={false}
      ogImage="/images/about-1.webp"
      keywords="return policy, refund policy, J K Fertilizers returns, replacement policy, customer satisfaction, agricultural inputs return"
      schema={[organizationSchema, returnPolicyPageSchema]}
    />
    <PolicyLayout
      title="Refund and Returns Policy"
      intro={
        <>
          <p>At <strong>J K Fertilizers</strong>, we are committed to providing high-quality, sustainable agricultural products that meet the needs of our customers.</p>
          <p>If you are not satisfied with your purchase, we are here to help. This policy outlines our return criteria, refund procedures, and support options.</p>
        </>
      }
      pledges={["30-Day Return Window", "100% Defect Replacement Guarantee", "Direct Support & Inspection"]}
      sections={sections}
      help={
        <div className="rounded-lg bg-haldi p-6 text-ink sm:p-8">
          <h2 className="font-heading text-3xl font-bold">Need Return Assistance?</h2>
          <p className="mt-2 type-body">Have an order number or questions about a product batch? Our support desk replies within 24 hours.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button asChild><Link to="/contact">Contact Support</Link></Button>
            <Button asChild variant="outline"><a href="mailto:sales@jkfertilizers.com">Email Sales Team</a></Button>
          </div>
        </div>
      }
    />
  </>
);
