import type { Metadata } from "next";
import { safeShareCopy } from "@/lib/services/notification-service";
import { CtaLink, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create a Corrio account in the prototype and review privacy-safe sharing options."
};

export default function SignUpPage() {
  return (
    <section className="section">
      <div className="shell">
        <PageHeader eyebrow="Create account" title="Start a Corrio account demo.">
          This screen demonstrates signup, social login placeholders, and privacy-safe optional
          sharing after account creation.
        </PageHeader>
        <div className="grid grid-2">
          <form className="card form-grid">
            <label className="field">
              <span>Your name</span>
              <input className="input" placeholder="Sarah Martinez" />
            </label>
            <label className="field">
              <span>Email</span>
              <input className="input" type="email" placeholder="you@example.com" />
            </label>
            <label className="field">
              <span>Relationship</span>
              <select className="select">
                <option>Family member</option>
                <option>Friend</option>
                <option>Attorney or advocate</option>
                <option>Other approved contact</option>
              </select>
            </label>
            <CtaLink href="/portal">Create Demo Account</CtaLink>
          </form>
          <div className="card">
            <h3>Optional social login</h3>
            <div className="grid" style={{ marginTop: "1rem" }}>
              {["Google", "Facebook", "Apple"].map((provider) => (
                <button className="button button-secondary" type="button" key={provider}>
                  Continue with {provider}
                </button>
              ))}
            </div>
            <h3 style={{ marginTop: "1.25rem" }}>Optional share copy</h3>
            <p className="muted">{safeShareCopy()}</p>
            <p className="tiny">
              Share text excludes names, facilities, account numbers, Corrio numbers, balances, and
              private message details.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
