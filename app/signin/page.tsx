import type { Metadata } from "next";
import { CtaLink, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to the Corrio account portal prototype."
};

export default function SignInPage() {
  return (
    <section className="section">
      <div className="shell">
        <PageHeader eyebrow="Sign in" title="Access the demo account portal.">
          No real credentials are required. Social sign-in buttons are placeholders and sharing is
          optional, never automatic.
        </PageHeader>
        <div className="grid grid-2">
          <form className="card form-grid">
            <label className="field">
              <span>Email</span>
              <input className="input" type="email" defaultValue="sarah@example.com" />
            </label>
            <label className="field">
              <span>Password</span>
              <input className="input" type="password" defaultValue="corrio-demo" />
            </label>
            <CtaLink href="/portal">Sign in to Demo</CtaLink>
          </form>
          <div className="card">
            <h3>Continue with</h3>
            <div className="grid" style={{ marginTop: "1rem" }}>
              {["Google", "Facebook", "Apple"].map((provider) => (
                <button className="button button-secondary" type="button" key={provider}>
                  Continue with {provider}
                </button>
              ))}
            </div>
            <p className="tiny">
              Social sharing is opt-in only. Corrio would never post account, facility, balance, or
              message details automatically.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
