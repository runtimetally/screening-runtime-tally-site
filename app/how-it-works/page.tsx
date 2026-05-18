import type { Metadata } from "next";
import { Card, PageHeader, Stepper } from "@/components/ui";

export const metadata: Metadata = {
  title: "How Corrio Works",
  description:
    "Learn how Corrio demonstrates outsider-to-insider communication support, Corrio numbers, main contacts, balances, and refills."
};

export default function HowItWorksPage() {
  return (
    <section className="section">
      <div className="shell">
        <PageHeader eyebrow="How it works" title="A clear path from account setup to support.">
          Corrio is organized around a Corrio number, approved contacts, refillable balance, message
          preferences, and account support.
        </PageHeader>
        <div className="grid grid-2">
          <Card title="Communication flow">
            <Stepper
              steps={[
                {
                  title: "Outside contact creates an account",
                  body: "A payer or registered contact starts the account and confirms basic contact information."
                },
                {
                  title: "Corrio number is assigned",
                  body: "The Corrio number becomes the account anchor for messaging, notifications, and billing support."
                },
                {
                  title: "Contact rules are checked",
                  body: "A configurable policy service can align contacts with provider, facility, or approved-list rules."
                },
                {
                  title: "Messages and balance are managed",
                  body: "Contacts can refill, receive transcripts, manage delivery preferences, and request support."
                }
              ]}
            />
          </Card>
          <div className="grid">
            <Card title="Main contact / lifeline">
              <p className="muted">
                The main contact is the priority person for low-balance alerts, urgent communication
                support, and lifeline-style routing. This can be changed in the portal.
              </p>
            </Card>
            <Card title="Balance and refills">
              <p className="muted">
                The prototype shows a refillable balance, monthly subscription status, next billing
                date, autopay, failed-payment recovery, and custom low-balance thresholds.
              </p>
            </Card>
            <Card title="Privacy-preserving controls">
              <p className="muted">
                Contact blocking uses neutral language and does not disclose who initiated a block.
                Message deletion is user-visible archive, not a claim of permanent record deletion.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
