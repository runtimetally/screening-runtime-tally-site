import type { Metadata } from "next";
import { AvailabilityChecker } from "@/components/public-interactions";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Facility Availability",
  description:
    "Check mock Corrio facility availability states for available, coming soon, and contact support."
};

export default function AvailabilityPage() {
  return (
    <section className="section">
      <div className="shell">
        <PageHeader eyebrow="Facility availability" title="Search prototype availability states.">
          This checker uses mock data only. A real launch would verify provider, facility, and
          contact-list rules before showing availability.
        </PageHeader>
        <AvailabilityChecker />
      </div>
    </section>
  );
}
