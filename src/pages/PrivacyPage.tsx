import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PolicyLayout, PolicyLink, Terms } from "@/components/PolicyLayout";
import { SEOHead } from "@/components/SEOHead";
import { organizationSchema, privacyPageSchema } from "@/data/seoSchemas";

const collectionPoints = [
  {
    title: "Visit or interact with our website",
    text: "Browsing product catalogs, reading technical specs, and contacting the sales team.",
  },
  {
    title: "Submit inquiries or feedback",
    text: "Filling quotation forms, requesting custom formulation details, or providing reviews.",
  },
  {
    title: "Engage in any communication with our team",
    text: "Reaching out via phone, email, WhatsApp, or in-person visits to our manufacturing plant.",
  },
];

const usagePoints = [
  {
    title: "To respond to queries & provide assistance",
    text: "Promptly addressing custom formulation inquiries, technical consultations, and quotation requests.",
  },
  {
    title: "To improve products & customer experience",
    text: "Refining fertilizer quality, packaging ergonomics, and client communication workflows.",
  },
  {
    title: "To maintain records & legal compliance",
    text: "Complying with regulatory, tax, and Fertilizer Control Order (FCO) documentation standards.",
  },
  {
    title: "To send important updates & communications",
    text: "Dispatching order confirmations, delivery schedules, and essential service notices.",
  },
];

const securityMeasures = [
  {
    title: "Secure Servers & Firewalls",
    text: "Enterprise-grade infrastructure protection and encryption protecting stored data from unauthorized external access.",
  },
  {
    title: "Restricted Access Control",
    text: "Strict role-based permissions ensuring only authorized personnel handle sensitive client information.",
  },
  {
    title: "Regular Breach Monitoring",
    text: "Continuous proactive monitoring and routine audits to safeguard system integrity and data safety.",
  },
];

const userRights = [
  {
    title: "Access & Update Information",
    text: "Access or request modifications to the personal and business information we maintain about you.",
  },
  {
    title: "Opt-Out of Promotional Communications",
    text: "Easily unsubscribe or opt-out of marketing communications at any time with immediate effect.",
  },
  {
    title: "Report Concerns & Inquiries",
    text: "Promptly report any questions or concerns regarding the handling or privacy of your personal data.",
  },
];
const sections = [
  {
    id: "collection",
    title: "Information Collection",
    body: (
      <>
        <p>We may collect personal details such as your <strong>name, contact number, email address, and location</strong> when you:</p>
        <Terms items={collectionPoints} />
        <p><strong>Purpose of Collection:</strong> This information is collected to provide efficient services, improve customer interactions, and meet your specific requirements.</p>
      </>
    ),
  },
  {
    id: "use",
    title: "Use of Personal Information",
    body: (
      <>
        <p>The collected information is used solely for the following purposes:</p>
        <Terms items={usagePoints} />
        <p><strong>Confidentiality Guarantee:</strong> Your information will not be sold, rented, or disclosed to third parties without your consent unless required by law.</p>
      </>
    ),
  },
  {
    id: "security",
    title: "Data Protection & Security",
    body: (
      <>
        <p>J K Fertilizers employs advanced security measures to ensure the protection of your data. These include:</p>
        <Terms items={securityMeasures} />
        <p>We prioritize maintaining the confidentiality and integrity of your information at all times.</p>
      </>
    ),
  },
  {
    id: "rights",
    title: "Your Rights",
    body: (
      <>
        <p>You have the right to:</p>
        <Terms items={userRights} />
        <p>To exercise your rights or address any privacy-related concerns, please contact us using the details provided below.</p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact Information",
    body: (
      <>
        <p>For any questions regarding our <strong>Confidentiality & Privacy Policy</strong>, please reach out to:</p>
        <address className="not-italic">
          <strong>J K Fertilizers</strong><br />
          NH. 48, Opp. IOC Petrol Pump, B/H Adas Bus Stop, Vasad, Dist: Anand, Gujarat
        </address>
        <p>Contact number: <PolicyLink href="tel:+919825045894">98250 45894</PolicyLink></p>
        <p>Email support: <PolicyLink href="mailto:info@jkfertilizers.com">info@jkfertilizers.com</PolicyLink> or <PolicyLink href="mailto:sales@jkfertilizers.com">sales@jkfertilizers.com</PolicyLink></p>
      </>
    ),
  },
  {
    id: "updates",
    title: "Policy Updates",
    body: (
      <>
        <p>J K Fertilizers reserves the right to update this policy periodically. Any changes will be communicated on our website. We encourage you to review this page regularly to stay informed about how we protect your information.</p>
        <p><strong>Thank you for trusting J K Fertilizers.</strong> Partnering with farmers, distributors, and agricultural leaders with integrity since 2006.</p>
      </>
    ),
  },
];

export const PrivacyPage = () => (
  <>
    <SEOHead
      title="Confidentiality & Privacy Policy | J K Fertilizers"
      description="Confidentiality and Privacy Policy of J K Fertilizers. Learn how we collect, use, safeguard, and respect your personal information."
      canonical="/privacy"
      hasMarkdown={false}
      ogImage="/images/about-1.webp"
      keywords="confidentiality policy, privacy policy, J K Fertilizers privacy, data protection, customer data privacy Anand Gujarat"
      schema={[organizationSchema, privacyPageSchema]}
    />
    <PolicyLayout
      title="Confidentiality & Privacy Policy"
      intro={
        <>
          <p>At <strong>J K Fertilizers</strong>, your privacy is of utmost importance to us.</p>
          <p>We are committed to safeguarding the confidentiality of the information shared with us. This policy outlines how J K Fertilizers collects, uses, and protects your personal information when you interact with our website, products, and services.</p>
        </>
      }
      pledges={["Zero Data Selling Guarantee", "Encrypted & Protected Storage", "Regular Policy Reviews"]}
      sections={sections}
      help={
        <div className="rounded-lg bg-haldi p-6 text-ink sm:p-8">
          <h2 className="font-heading text-3xl font-bold">Have Questions?</h2>
          <p className="mt-2 type-body">Our privacy and client assistance team is available Monday to Saturday to answer inquiries regarding your information.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button asChild><Link to="/contact">Contact Support</Link></Button>
            <Button asChild variant="outline"><a href="tel:+919825045894">Call 98250 45894</a></Button>
          </div>
        </div>
      }
    />
  </>
);
