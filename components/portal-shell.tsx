import Link from "next/link";
import type { ReactNode } from "react";
import { RoleSwitcher } from "@/components/role-switcher";

const portalLinks = [
  ["Dashboard", "/portal"],
  ["Refill / Billing", "/portal/billing"],
  ["Main Contact", "/portal/main-contact"],
  ["Messages", "/portal/messages"],
  ["Send Message", "/portal/send-message"],
  ["Contacts", "/portal/contacts"],
  ["Story Submission", "/portal/story-submission"],
  ["Settings", "/portal/settings"]
];

const adminLinks = [
  ["Admin Home", "/admin"],
  ["Accounts", "/admin/accounts"],
  ["Contact Safety", "/admin/contact-safety"],
  ["Story Moderation", "/admin/story-moderation"],
  ["Billing Support", "/admin/billing"],
  ["Audit Log", "/admin/audit-log"]
];

const insiderLinks = [
  ["Simulation Home", "/insider-demo"],
  ["Messages", "/insider-demo/messages"],
  ["Contacts", "/insider-demo/contacts"],
  ["Account Summary", "/insider-demo/account-summary"]
];

export function PortalShell({
  children,
  area = "portal"
}: {
  children: ReactNode;
  area?: "portal" | "admin" | "insider";
}) {
  const links = area === "admin" ? adminLinks : area === "insider" ? insiderLinks : portalLinks;

  return (
    <div className="shell portal-frame">
      <aside className="portal-sidebar">
        <nav className="portal-nav" aria-label={`${area} navigation`}>
          {links.map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div style={{ marginTop: "1rem" }}>
          <RoleSwitcher />
        </div>
      </aside>
      <div>{children}</div>
    </div>
  );
}
