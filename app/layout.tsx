import type { Metadata, Viewport } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { DemoProvider } from "@/components/demo-provider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://corrio.example"),
  title: {
    default: "Corrio | Stay connected and manage communication support",
    template: "%s | Corrio"
  },
  description:
    "Corrio helps families and loved ones stay connected through account-based voice and text-style communication support.",
  openGraph: {
    title: "Corrio",
    description:
      "A calm account portal and communication support experience for families, loved ones, and partner support teams.",
    url: "https://corrio.example",
    siteName: "Corrio",
    images: ["/corrio-portal-preview.svg"],
    type: "website"
  }
};

export const viewport: Viewport = {
  themeColor: "#f7f3ec",
  colorScheme: "light"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <DemoProvider>
          <div className="app-shell">
            <SiteHeader />
            <main id="main">{children}</main>
            <SiteFooter />
          </div>
        </DemoProvider>
      </body>
    </html>
  );
}

function SiteHeader() {
  const publicLinks = [
    ["How it works", "/how-it-works"],
    ["Pricing", "/pricing"],
    ["Availability", "/availability"],
    ["Stories", "/stories"],
    ["FAQ", "/faq"]
  ];

  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <Link className="brand" href="/" aria-label="Corrio home">
          <span className="brand-mark" aria-hidden="true">
            C
          </span>
          <span>Corrio</span>
        </Link>
        <nav className="site-nav" aria-label="Primary navigation">
          {publicLinks.map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="site-actions">
          <Link className="button button-ghost" href="/signin">
            Sign in
          </Link>
          <Link className="button button-primary" href="/signup">
            Create an Account
          </Link>
        </div>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Link className="brand" href="/" aria-label="Corrio home">
            <span className="brand-mark" aria-hidden="true">
              C
            </span>
            <span>Corrio</span>
          </Link>
          <p className="tiny" style={{ color: "#dce4df", marginTop: "1rem" }}>
            Prototype content for executive review. Corrio integrations, provider
            policies, pricing, and availability would be confirmed before launch.
          </p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/support">Support</Link>
          <Link href="/faq">Accessibility</Link>
          <Link href="/print-resources">Print resources</Link>
          <Link href="/portal">Account portal</Link>
          <Link href="/admin">Support demo</Link>
        </nav>
      </div>
    </footer>
  );
}
