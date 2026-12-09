// The site header: Carbon's UI shell header in the page's own theme, laid
// out like the original top bar (mark and name on the left; links, the call
// to action and the theme switch on the right). Rendered to plain HTML at
// build time (the site ships no React runtime), so the links are plain links
// and the theme switch is wired up by /theme.js.
import { Button, Header, HeaderGlobalBar, HeaderMenuItem, HeaderName, HeaderNavigation, SkipToContent } from "@carbon/react";
import { Asleep, Light } from "@carbon/icons-react";
import { OpenHarnessMark } from "@/components/brand";

/** `always`: kept on small screens, where the other links are hidden. */
export type NavLink = { href: string; label: string; rel?: string; always?: boolean };

export function SiteHeader({ nav = [], cta }: { nav?: NavLink[]; cta?: NavLink }) {
  return (
    <Header aria-label="OpenHarness" className="oh-header">
      <SkipToContent href="#main">Skip to content</SkipToContent>
      <HeaderName href="/" prefix="" aria-label="OpenHarness home">
        <OpenHarnessMark size={24} className="oh-header__mark" />
        <span className="oh-header__word">OpenHarness</span>
      </HeaderName>
      {nav.length ? (
        <HeaderNavigation aria-label="Main">
          {nav.map((l) => (
            <HeaderMenuItem key={l.label} href={l.href} rel={l.rel} className={l.always ? undefined : "oh-hide-sm"}>
              {l.label}
            </HeaderMenuItem>
          ))}
        </HeaderNavigation>
      ) : null}
      <HeaderGlobalBar>
        {cta ? (
          <Button href={cta.href} size="sm">
            {cta.label}
          </Button>
        ) : null}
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
  );
}
