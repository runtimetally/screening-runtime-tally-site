import type { Metadata } from "next";
import Image from "next/image";
import { faqs, stories } from "@/lib/mock-data";
import { CtaLink, Card, SectionHeader, Stepper } from "@/components/ui";

export const metadata: Metadata = {
  title: "Corrio | Stay connected with communication support",
  description:
    "Corrio helps families and loved ones manage accounts, balances, messages, main contacts, and support workflows."
};

export default function HomePage() {
  const approvedStories = stories.filter((story) => story.status === "approved").slice(0, 2);

  return (
    <>
      <section className="hero">
        <div className="shell hero-grid">
          <div>
            <p className="eyebrow">Correctional communication support</p>
            <h1>Stay connected with practical account tools.</h1>
            <p className="lede">
              Corrio helps outside contacts support a loved one through a Corrio number,
              refillable balances, transcript-style messages, main contact controls, and
              account-based support.
            </p>
            <div className="hero-actions">
              <CtaLink href="/signup">Create an Account</CtaLink>
              <CtaLink href="/portal/billing" variant="secondary">
                Refill an Account
              </CtaLink>
            </div>
            <p className="tiny">
              Prototype only. Real facility availability, pricing, and provider rules would be
              confirmed before launch.
            </p>
          </div>
          <div className="product-visual" aria-label="Corrio account portal preview">
            <Image
              src="/corrio-portal-preview.svg"
              alt="Corrio portal dashboard showing balance, messages, contacts, and refill tools"
              width={1200}
              height={820}
              priority
            />
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="shell">
          <SectionHeader
            eyebrow="How Corrio works"
            title="A simple account flow for communication support."
          >
            Corrio gives families a clear place to manage refills, message preferences, contact
            controls, and support without exposing private account details publicly.
          </SectionHeader>
          <div className="grid grid-2">
            <Stepper
              steps={[
                {
                  title: "Create or refill an account",
                  body: "The outside contact starts an account, adds a Corrio number, and funds a balance."
                },
                {
                  title: "Set the main contact",
                  body: "The payer can designate a priority lifeline contact for alerts and urgent support."
                },
                {
                  title: "Exchange messages",
                  body: "Voice messages can be delivered as audio links, notifications, or text transcripts."
                },
                {
                  title: "Manage safety and support",
                  body: "Contacts can be paused, messages can be removed from user view, and support can review audit events."
                }
              ]}
            />
            <Card title="Built for everyday account management">
              <p className="muted">
                The portal prototype demonstrates balances, refill settings, low-balance alerts,
                contact status, message throttling, story consent, and support workflows in one
                consistent experience.
              </p>
              <div className="actions">
                <CtaLink href="/portal" variant="secondary">
                  View Account Portal
                </CtaLink>
                <CtaLink href="/insider-demo" variant="secondary">
                  View Insider Simulation
                </CtaLink>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHeader eyebrow="For families and friends" title="Helpful tools without extra noise.">
            Calm interfaces for refills, transcript preferences, main contact routing, blocking,
            message limits, and support tickets.
          </SectionHeader>
          <div className="grid grid-3">
            <Card title="Balance and refill">
              <p className="muted">
                View balance, refill history, autopay, receipts, failed payment recovery, and
                low-balance thresholds.
              </p>
            </Card>
            <Card title="Messages with transcripts">
              <p className="muted">
                Choose full transcript by SMS, notification only, audio link, email copy, or
                portal-only delivery.
              </p>
            </Card>
            <Card title="Contact controls">
              <p className="muted">
                Manage available contacts, pause notifications, and use neutral privacy-preserving
                block language.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="shell">
          <SectionHeader eyebrow="For facilities and partners" title="Designed for configurable rules.">
            Corrio is structured around provider policy, approved contact lists, message limits,
            billing support, moderation, and audit workflows.
          </SectionHeader>
          <div className="grid grid-4">
            {["Contact validation", "Support lookup", "Story moderation", "Audit review"].map((item) => (
              <Card key={item} title={item}>
                <p className="muted">
                  Demo-ready workflow with placeholder service modules for future integrations.
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHeader eyebrow="Stories and impact" title="Respectful stories, consent first.">
            Stories use first-name-only or anonymous display and never publish automatically.
          </SectionHeader>
          <div className="grid grid-2">
            {approvedStories.map((story) => (
              <Card key={story.id} title={story.title}>
                <p className="muted">{story.body}</p>
                <p className="tiny">Shared by {story.publicDisplayName}</p>
              </Card>
            ))}
          </div>
          <div className="actions">
            <CtaLink href="/stories" variant="secondary">
              Read Stories
            </CtaLink>
            <CtaLink href="/portal/story-submission" variant="secondary">
              Share Your Story
            </CtaLink>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="shell">
          <SectionHeader eyebrow="Account tools preview" title="What the portal demonstrates.">
            A realistic prototype for executive review, built with clear seams for auth, billing,
            messaging, notifications, transcription, contact policy, moderation, and audit services.
          </SectionHeader>
          <div className="grid grid-3">
            {[
              "Dashboard summary",
              "Refill and autopay",
              "Main contact lifeline",
              "Message throttle",
              "Blocking and privacy",
              "Support admin"
            ].map((item) => (
              <Card key={item} title={item}>
                <p className="muted">Included in the clickable demo portal.</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHeader eyebrow="FAQs" title="Common questions.">
            Quick answers for account setup, refills, main contacts, messages, safety, and facility
            availability.
          </SectionHeader>
          <div className="grid grid-3">
            {faqs.slice(0, 3).map((faq) => (
              <Card key={faq.id} title={faq.question}>
                <p className="muted">{faq.answer}</p>
              </Card>
            ))}
          </div>
          <div className="actions">
            <CtaLink href="/faq" variant="secondary">
              View All FAQs
            </CtaLink>
            <CtaLink href="/support" variant="secondary">
              Contact Support
            </CtaLink>
          </div>
        </div>
      </section>
    </>
  );
}
