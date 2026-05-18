import Link from "next/link";
import type { ReactNode } from "react";

type BadgeTone = "success" | "warning" | "danger" | "neutral" | "brand";

export function PageHeader({
  eyebrow,
  title,
  children,
  actions
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="page-header">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h1>{title}</h1>
      {children ? <p>{children}</p> : null}
      {actions ? <div className="actions">{actions}</div> : null}
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  children
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-head">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {children ? <p>{children}</p> : null}
    </div>
  );
}

export function Card({
  title,
  children,
  className = ""
}: {
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <article className={`card ${className}`}>
      {title ? <h3>{title}</h3> : null}
      {children}
    </article>
  );
}

export function Badge({ tone = "neutral", children }: { tone?: BadgeTone; children: ReactNode }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

export function Alert({
  tone = "warning",
  children
}: {
  tone?: "warning" | "success" | "danger";
  children: ReactNode;
}) {
  return <div className={`alert alert-${tone}`}>{children}</div>;
}

export function Metric({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="card metric">
      <span className="tiny">{label}</span>
      <strong>{value}</strong>
      {hint ? <span className="tiny">{hint}</span> : null}
    </div>
  );
}

export function Stepper({
  steps
}: {
  steps: Array<{ title: string; body: string }>;
}) {
  return (
    <div className="stepper">
      {steps.map((step, index) => (
        <div className="step" key={step.title}>
          <span className="step-number">{index + 1}</span>
          <div>
            <h3>{step.title}</h3>
            <p className="muted">{step.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p className="muted">{children}</p>
    </div>
  );
}

export function CtaLink({
  href,
  children,
  variant = "primary"
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
}) {
  return (
    <Link className={`button button-${variant}`} href={href}>
      {children}
    </Link>
  );
}
