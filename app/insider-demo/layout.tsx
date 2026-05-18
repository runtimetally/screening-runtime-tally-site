import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PortalShell } from "@/components/portal-shell";

export const metadata: Metadata = {
  title: "Insider Experience Simulation",
  robots: { index: false, follow: false }
};

export default function InsiderLayout({ children }: { children: ReactNode }) {
  return <PortalShell area="insider">{children}</PortalShell>;
}
