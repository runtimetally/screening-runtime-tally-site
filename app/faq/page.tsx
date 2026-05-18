import type { Metadata } from "next";
import { faqs } from "@/lib/mock-data";
import { FaqSearch } from "@/components/public-interactions";
import { CtaLink, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "FAQ and Support",
  description:
    "Corrio FAQ covering getting started, account setup, main contacts, refills, messages, safety, blocking, and availability."
};

export default function FaqPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };

  return (
    <section className="section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="shell">
        <PageHeader eyebrow="FAQ" title="Find practical answers quickly.">
          Search by category or keyword. Contact support from here when a question needs account
          review.
        </PageHeader>
        <FaqSearch />
        <div className="actions">
          <CtaLink href="/support">Contact Support</CtaLink>
        </div>
      </div>
    </section>
  );
}
