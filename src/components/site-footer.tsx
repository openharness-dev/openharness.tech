// The site footer, as on the original site: the mark and name, a row of
// links and the copyright on one line above a hairline.
import NextLink from "next/link";
import { Link } from "@carbon/react";
import { OpenHarnessMark } from "@/components/brand";
import type { NavLink } from "@/components/site-header";

export function SiteFooter({ links = [] }: { links?: NavLink[] }) {
  return (
    <footer className="oh-footer">
      <NextLink href="/" className="oh-footer__brand cds--type-heading-compact-02" aria-label="OpenHarness home">
        <OpenHarnessMark size={22} />
        <span>OpenHarness</span>
      </NextLink>
      {links.length ? (
        <nav aria-label="Footer" className="oh-footer__nav">
          {links.map((l) => (
            <Link key={l.label} href={l.href} rel={l.rel}>
              {l.label}
            </Link>
          ))}
        </nav>
      ) : null}
      <p className="cds--type-label-01">© 2026 OpenHarness</p>
    </footer>
  );
}
