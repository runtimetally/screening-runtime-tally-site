import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Corrio prototype privacy notes for account, story, support, and social sharing flows."
};

export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="shell">
        <PageHeader eyebrow="Privacy" title="Prototype privacy notes.">
          Corrio should protect account details, contact settings, message metadata, billing records,
          and story consent choices. This page is a placeholder for legal review.
        </PageHeader>
        <div className="card">
          <p className="muted">
            No production data is used in this prototype. Social posting is never automatic. Public
            stories require consent and moderation before display. Message removal in the portal is
            user-visible archive and does not promise permanent destruction of required records.
          </p>
        </div>
      </div>
    </section>
  );
}
