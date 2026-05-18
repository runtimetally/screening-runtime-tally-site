import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PortalShell } from "@/components/portal-shell";

export const metadata: Metadata = {
  title: "Support Admin Demo",
  robots: { index: false, follow: false }
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <PortalShell area="admin">{children}</PortalShell>;
}
