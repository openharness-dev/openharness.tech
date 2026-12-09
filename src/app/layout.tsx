import type { Metadata, Viewport } from "next";
import { GA_ID, SITE_URL, STAGING } from "@/config";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

// IBM Plex, the app's typeface, downloaded at build time and served from this site.
const plexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--font-plex-sans" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "600"], display: "swap", variable: "--font-plex-mono" });

const title = "OpenHarness: build your own AI agent";
const description =
  "Customize every part of an AI agent's harness (model, prompt, tools, memory, loop, guardrails and more), test it live, then ship it as one binary with an OpenAI-compatible API or deploy it to your own AWS, Google Cloud or Azure account.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s · OpenHarness" },
  description,
  alternates: { canonical: "/" },
  ...(STAGING ? { robots: { index: false, follow: false } } : {}),
  openGraph: {
    type: "website",
    siteName: "OpenHarness",
    locale: "en_US",
    title,
    description,
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: [{ url: "/og.png", alt: title }] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#161616" },
  ],
};

const THEME_BOOT =
  "try{var t=localStorage.getItem('openharness.theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-theme is set before hydration by the script below.
    <html lang="en" className={`${plexSans.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Apply a saved theme before first paint (no flash of the other one).
            Hashed into the CSP by scripts/csp.mjs. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
        <script defer src="/theme.js" />
        {GA_ID ? (
          <>
            {/* External files only: the CSP allows no inline script it hasn't hashed. */}
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
            <script async src="/ga.js" data-id={GA_ID} />
          </>
        ) : null}
      </body>
    </html>
  );
}
