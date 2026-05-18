import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Terms",
  description: "Corrio prototype terms placeholder."
};

export default function TermsPage() {
  return (
    <section className="section">
      <div className="shell">
        <PageHeader eyebrow="Terms" title="Prototype terms placeholder.">
          Terms, acceptable use, provider rules, billing policies, and support procedures would need
          legal and compliance review before launch.
        </PageHeader>
        <div className="card">
          <p className="muted">
            This demo does not represent a live service agreement, production pricing, real facility
            availability, or final provider policy.
          </p>
        </div>
      </div>
    </section>
  );
}
