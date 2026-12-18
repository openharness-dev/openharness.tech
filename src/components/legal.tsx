import Link from "next/link";
import type { ReactNode } from "react";
import { Brand } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { APP_URL, DOCS_URL, GA_ID } from "@/config";

/** Who runs OpenHarness, for the legal pages. */
export const OPERATOR = "Prakhar Gurunani";
export const OPERATOR_URL = "https://www.prakhargurunani.com/";

/** The operator's name, linked to their site. */
export function Operator() {
  return (
    <a href={OPERATOR_URL} rel="noreferrer">
      {OPERATOR}
    </a>
  );
}
/** Forwarded to the operator by Cloudflare Email Routing. */
export const CONTACT = "contact@openharness.tech";

/** A legal page (privacy policy, terms): title, date and readable prose. */
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <header className="topbar">
        <Brand />
        <nav className="topbar-nav" aria-label="Main">
          <a href={`${APP_URL}/sign-in`}>Sign in</a>
          <ThemeToggle />
        </nav>
      </header>
      <main className="band legal" id="main">
        <p className="eyebrow">Last updated {updated}</p>
        <h1 className="band-title">{title}</h1>
        <div className="legal-body">{children}</div>
      </main>
      <LegalFooter />
    </>
  );
}

export function LegalFooter() {
  return (
    <footer className="footer">
      <Brand />
      <nav aria-label="Footer">
        <Link href="/pricing">Pricing</Link>
        <a href={DOCS_URL}>Docs</a>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/refunds">Refunds</Link>
        <a href={`mailto:${CONTACT}`}>Contact</a>
        {GA_ID ? (
          <a href="#" data-cookie-settings>
            Cookie settings
          </a>
        ) : null}
      </nav>
      <p className="muted">© 2026 OpenHarness</p>
    </footer>
  );
}
