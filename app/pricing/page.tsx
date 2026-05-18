import type { Metadata } from "next";
import { Alert, Card, CtaLink, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Pricing and Account Funding",
  description:
    "Review placeholder Corrio pricing concepts for subscription, message usage, minutes, and refills."
};

const pricing = [
  {
    title: "Monthly Corrio number",
    price: "$8.99",
    detail: "Placeholder monthly account subscription for maintaining a Corrio number."
  },
  {
    title: "Message usage",
    price: "Varies",
    detail: "Text-style messaging or transcript delivery may vary by provider and facility rules."
  },
  {
    title: "Minute/system usage",
    price: "Varies",
    detail: "Voice, IVR, and provider system costs would be confirmed before launch."
  },
  {
    title: "Refill balance",
    price: "$10+",
    detail: "Add funds with preset or custom refill amounts in the account portal."
  }
];

export default function PricingPage() {
  return (
    <section className="section">
      <div className="shell">
        <PageHeader eyebrow="Pricing" title="Account funding concepts for the prototype.">
          These cards show the kind of pricing and account funding information Corrio could present.
        </PageHeader>
        <Alert>
          Pricing may vary by facility, provider, account configuration, taxes, fees, and approved
          communication options. This prototype does not claim real-world pricing.
        </Alert>
        <div className="grid grid-4" style={{ marginTop: "1rem" }}>
          {pricing.map((item) => (
            <Card key={item.title} title={item.title}>
              <strong style={{ fontSize: "2rem" }}>{item.price}</strong>
              <p className="muted">{item.detail}</p>
            </Card>
          ))}
        </div>
        <div className="actions">
          <CtaLink href="/signup">Start Account</CtaLink>
          <CtaLink href="/portal/billing" variant="secondary">
            Refill Existing Account
          </CtaLink>
        </div>
      </div>
    </section>
  );
}
