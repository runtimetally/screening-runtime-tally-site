"use client";

import { useMemo, useState } from "react";
import { facilityAvailability, faqs } from "@/lib/mock-data";
import { Badge, Card } from "@/components/ui";

function facilityTone(status: string) {
  if (status === "available") return "success" as const;
  if (status === "coming_soon") return "warning" as const;
  return "brand" as const;
}

function facilityLabel(status: string) {
  if (status === "available") return "Available";
  if (status === "coming_soon") return "Coming Soon";
  return "Contact Support";
}

export function AvailabilityChecker() {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return facilityAvailability;
    return facilityAvailability.filter(
      (facility) =>
        facility.facilityName.toLowerCase().includes(normalized) ||
        facility.region.toLowerCase().includes(normalized) ||
        facility.providerName.toLowerCase().includes(normalized)
    );
  }, [query]);

  return (
    <div className="grid" style={{ gap: "1rem" }}>
      <label className="field">
        <span>Search by facility, state, or provider</span>
        <input
          className="input"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try North Valley, Oregon, or provider"
          aria-describedby="availability-note"
        />
      </label>
      <p id="availability-note" className="tiny">
        Results are mock prototype states and do not claim actual facility availability.
      </p>
      <div className="grid grid-3">
        {results.map((facility) => (
          <Card key={facility.id} title={facility.facilityName}>
            <div className="status-row">
              <Badge tone={facilityTone(facility.status)}>{facilityLabel(facility.status)}</Badge>
              <span className="tiny">{facility.region}</span>
            </div>
            <p className="muted">{facility.providerName}</p>
            <p className="tiny">{facility.note}</p>
          </Card>
        ))}
      </div>
      {results.length === 0 ? (
        <Card title="No mock match found">
          <p className="muted">
            A real implementation would offer support intake and provider verification from here.
          </p>
        </Card>
      ) : null}
    </div>
  );
}

export function FaqSearch() {
  const categories = Array.from(new Set(faqs.map((item) => item.category)));
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const filtered = faqs.filter((item) => {
    const matchesCategory = category === "All" || item.category === category;
    const text = `${item.question} ${item.answer}`.toLowerCase();
    return matchesCategory && text.includes(query.toLowerCase());
  });

  return (
    <div className="grid" style={{ gap: "1rem" }}>
      <div className="grid grid-2">
        <label className="field">
          <span>Search support topics</span>
          <input
            className="input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search balance, main contact, blocking"
          />
        </label>
        <label className="field">
          <span>Category</span>
          <select className="select" value={category} onChange={(event) => setCategory(event.target.value)}>
            <option>All</option>
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="grid">
        {filtered.map((item) => (
          <Card key={item.id}>
            <div className="status-row">
              <Badge tone="brand">{item.category}</Badge>
              <h3>{item.question}</h3>
            </div>
            <p className="muted">{item.answer}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function PrintActions() {
  return (
    <div className="actions no-print">
      <button className="button button-primary" type="button" onClick={() => window.print()}>
        Print selected resources
      </button>
      <button className="button button-secondary" type="button">
        Download PDF placeholder
      </button>
    </div>
  );
}
