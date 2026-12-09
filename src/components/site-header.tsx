// The site header: Carbon's UI shell header in Gray 100. Rendered to plain
// HTML at build time (the site ships no React runtime), so the nav links are
// plain links and the theme switch is wired up by /theme.js.
import { Button, Header, HeaderGlobalBar, HeaderMenuItem, HeaderName, HeaderNavigation, SkipToContent, Theme } from "@carbon/react";
import { Asleep, Light } from "@carbon/icons-react";

export type NavLink = { href: string; label: string; rel?: string };

export function SiteHeader({ nav = [], cta }: { nav?: NavLink[]; cta?: NavLink }) {
  return (
    <Theme theme="g100">
      <Header aria-label="OpenHarness">
        <SkipToContent href="#main">Skip to content</SkipToContent>
        <HeaderName href="/" prefix="">
          OpenHarness
        </HeaderName>
        {nav.length ? (
          <HeaderNavigation aria-label="Main">
            {nav.map((l) => (
              <HeaderMenuItem key={l.label} href={l.href} rel={l.rel}>
                {l.label}
              </HeaderMenuItem>
            ))}
          </HeaderNavigation>
        ) : null}
        <HeaderGlobalBar>
          {cta ? <Button href={cta.href}>{cta.label}</Button> : null}
          {/* Carbon's header action markup. Hidden until /theme.js wires it up
              (without JavaScript the site follows the system setting). */}
          <button
            type="button"
            className="cds--header__action theme-toggle"
            id="theme-toggle"
            aria-label="Switch between light and dark theme"
            hidden
          >
            <Asleep size={20} className="theme-toggle__to-dark" aria-hidden="true" />
            <Light size={20} className="theme-toggle__to-light" aria-hidden="true" />
          </button>
        </HeaderGlobalBar>
      </Header>
    </Theme>
  );
}
