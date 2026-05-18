import type { Metadata } from "next";
import { Card, CtaLink, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Support",
  description: "Contact Corrio support for account, billing, main contact, safety, and availability help."
};

export default function SupportPage() {
  return (
    <section className="section">
      <div className="shell">
        <PageHeader eyebrow="Support" title="Account-based help for communication support.">
          This prototype shows support categories and a form shape. Real support would verify the
          account before discussing private details.
        </PageHeader>
        <div className="grid grid-2">
          <Card title="Contact support">
            <form className="form-grid">
              <label className="field">
                <span>Email</span>
                <input className="input" type="email" placeholder="you@example.com" />
              </label>
              <label className="field">
                <span>Topic</span>
                <select className="select">
                  <option>Account setup</option>
                  <option>Refills and billing</option>
                  <option>Main contact</option>
                  <option>Messages</option>
                  <option>Safety and blocking</option>
                  <option>Facility availability</option>
                </select>
              </label>
              <label className="field">
                <span>Message</span>
                <textarea className="textarea" placeholder="How can support help?" />
              </label>
              <button className="button button-primary" type="button">
                Create Support Request
              </button>
            </form>
          </Card>
          <div className="grid">
            <Card title="Privacy note">
              <p className="muted">
                Do not include sensitive facility identifiers, account numbers, or private message
                content in public forms. Production support would use secure account verification.
              </p>
            </Card>
            <Card title="Need the demo portal?">
              <p className="muted">
                Review billing support, contact safety, story moderation, and audit workflows in the
                support/admin demo area.
              </p>
              <CtaLink href="/admin" variant="secondary">
                View Support Demo
              </CtaLink>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
