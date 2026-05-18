import type { Metadata } from "next";
import { PrintActions } from "@/components/public-interactions";
import { Card, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Print and Share Resource Center",
  description:
    "Printable Corrio guides for how Corrio works, family signup, refill instructions, main contact setup, and low-balance autopay."
};

const resources = [
  {
    title: "How Corrio Works",
    body: "A simple overview of Corrio numbers, account balances, messages, and support."
  },
  {
    title: "Family Signup Guide",
    body: "Steps for creating an account, choosing notification settings, and confirming contacts."
  },
  {
    title: "Refill Instructions",
    body: "How to add funds, review receipts, and understand failed-payment recovery."
  },
  {
    title: "Main Contact Guide",
    body: "What the lifeline contact does and how alerts are routed."
  },
  {
    title: "Low Balance & Autopay Guide",
    body: "How low-balance thresholds, payer notifications, and autopay settings work."
  }
];

export default function PrintResourcesPage() {
  return (
    <section className="section">
      <div className="shell">
        <PageHeader eyebrow="Print resources" title="Helpful pages for families and support teams.">
          These printable cards use privacy-safe content and local placeholder QR blocks.
        </PageHeader>
        <PrintActions />
        <div className="grid grid-2" style={{ marginTop: "1rem" }}>
          {resources.map((resource) => (
            <Card key={resource.title} title={resource.title} className="print-card">
              <p className="muted">{resource.body}</p>
              <div
                aria-label={`QR placeholder for ${resource.title}`}
                style={{
                  width: "96px",
                  height: "96px",
                  border: "1px solid var(--line-strong)",
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: "4px",
                  padding: "8px",
                  marginTop: "1rem"
                }}
              >
                {Array.from({ length: 16 }).map((_, index) => (
                  <span
                    key={index}
                    style={{
                      background: index % 3 === 0 || index === 5 ? "var(--ink)" : "transparent"
                    }}
                  />
                ))}
              </div>
              <p className="tiny">Download PDF button is a placeholder for future generation.</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
