// The site footer: a Gray 100 band on Carbon's grid, like the header.
import { Column, Grid, Link, Stack, Theme } from "@carbon/react";
import type { NavLink } from "@/components/site-header";

export function SiteFooter({ links = [] }: { links?: NavLink[] }) {
  return (
    <Theme theme="g100" as="footer" className="site-footer">
      <Grid withRowGap>
        <Column sm={4} md={2} lg={4}>
          <Link href="/" className="cds--type-heading-03">
            OpenHarness
          </Link>
        </Column>
        {links.length ? (
          <Column sm={4} md={4} lg={8}>
            <nav aria-label="Footer">
              <Stack orientation="horizontal" gap={7}>
                {links.map((l) => (
                  <Link key={l.label} href={l.href} rel={l.rel}>
                    {l.label}
                  </Link>
                ))}
              </Stack>
            </nav>
          </Column>
        ) : null}
        <Column sm={4} md={2} lg={4}>
          <p className="cds--type-label-01">© 2026 OpenHarness</p>
        </Column>
      </Grid>
    </Theme>
  );
}
