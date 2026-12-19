import type { Metadata } from "next";
import Link from "next/link";
import { Brand } from "@/components/brand";
import { CONTACT, LegalFooter } from "@/components/legal";
import { ThemeToggle } from "@/components/theme-toggle";
import { APP_URL, DOCS_URL } from "@/config";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Free to start. Pro and Team plans per organization, with deployments priced per running agent. Your cloud and model costs are paid directly to your providers.",
  alternates: { canonical: "/pricing" },
};

type Plan = {
  name: string;
  price: string;
  per?: string;
  blurb: string;
  cta: { label: string; href: string };
  features: string[];
  featured?: boolean;
};

const plans: Plan[] = [
  {
    name: "Free",
    price: "$0",
    blurb: "Try the whole flow: build, test and deploy one agent.",
    cta: { label: "Start free", href: `${APP_URL}/sign-up` },
    features: [
      "1 member",
      "Unlimited harnesses and versions",
      "Test instances in the browser",
      "1 active deployment (dev environment)",
      "Download 1 harness as a binary",
      "Email alerts",
      "7 days of metrics",
    ],
  },
  {
    name: "Pro",
    price: "$19",
    per: "per month",
    blurb: "For developers running agents in production.",
    cta: { label: "Try free for 14 days", href: `${APP_URL}/sign-up` },
    featured: true,
    features: [
      "Up to 3 members",
      "3 active deployments included, any environment",
      "$9 per month for each active deployment beyond 3",
      "Unlimited binary downloads",
      "Email alerts",
      "30 days of metrics",
      "Email support",
    ],
  },
  {
    name: "Team",
    price: "$79",
    per: "per month",
    blurb: "For teams shipping several agents.",
    cta: { label: "Get started", href: `${APP_URL}/sign-up` },
    features: [
      "10 members included, $10 per month each after",
      "10 active deployments included",
      "$7 per month for each active deployment beyond 10",
      "90 days of metrics",
      "Priority email support",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    blurb: "Volume pricing, SSO and a support agreement.",
    cta: { label: "Contact us", href: `mailto:${CONTACT}?subject=OpenHarness%20Enterprise` },
    features: ["Unlimited members", "Volume pricing for deployments", "Single sign-on (SSO)", "Uptime and support agreement", "Invoice billing"],
  },
];

const faq: { q: string; a: string }[] = [
  {
    q: "What is an active deployment?",
    a: "A deployed agent that is running in your cloud account. Paused and removed deployments don't count, so you can pause an agent you don't need and stop paying for it. Deployments beyond your plan's included number are charged on the highest number you had active in each month.",
  },
  {
    q: "Do you charge for my cloud or model usage?",
    a: "No. Your agents run in your own AWS account and call your model provider directly, so those providers bill you. OpenHarness charges only for the plan and active deployments. The app shows an estimate of each deployment's cloud cost.",
  },
  {
    q: "How does the free trial work?",
    a: "Start a 14-day trial of Pro from the app, without a credit card, once per organization. Subscribe before it ends to keep Pro; otherwise the organization moves to Free. Nothing is deleted, and running deployments keep running.",
  },
  {
    q: "Is it the same price everywhere?",
    a: "Yes, in US dollars. Sales tax or VAT is added at checkout where it applies; our payment partner Polar is the merchant of record and handles tax and invoices.",
  },
  {
    q: "Can I change plans or cancel?",
    a: "Any time, from the organization's billing settings. Upgrades apply at once; cancelling keeps your plan until the end of the period you paid for. On a smaller plan, nothing is deleted and running deployments keep running; those over its limit can't be updated until you pause or remove others. If a payment fails, your plan stays on for 7 days while you update your card. See the refund policy for refunds.",
  },
  {
    q: "Can I self-host instead?",
    a: "Yes. OpenHarness is open source, and you can run it on your own servers for free. The hosted service adds managed deployments, alerts, metrics and team features without running anything yourself.",
  },
];

export default function Pricing() {
  return (
    <>
      <header className="topbar">
        <Brand />
        <nav className="topbar-nav" aria-label="Main">
          <a className="hide-sm" href={DOCS_URL}>
            Docs
          </a>
          <a href={`${APP_URL}/sign-in`}>Sign in</a>
          <a className="btn small" href={`${APP_URL}/sign-up`}>
            Start building
          </a>
          <ThemeToggle />
        </nav>
      </header>
      <main className="band pricing" id="main">
        <p className="eyebrow">Pricing</p>
        <h1 className="band-title">Pay for running agents, not for trying</h1>
        <p className="pricing-lead">
          Every plan includes the full builder and live testing. Your cloud and model costs go straight to your providers. Prices in US
          dollars, per organization; tax added at checkout where it applies.
        </p>

        <div className="pricing-grid">
          {plans.map((p) => (
            <section key={p.name} className={`card plan${p.featured ? " plan-featured" : ""}`} aria-labelledby={`plan-${p.name}`}>
              <h2 id={`plan-${p.name}`} className="plan-name">
                {p.name}
              </h2>
              <p className="plan-price">
                {p.price}
                {p.per ? <span className="plan-per"> {p.per}</span> : null}
              </p>
              <p className="plan-blurb">{p.blurb}</p>
              <a className={`btn${p.featured ? "" : " secondary"}`} href={p.cta.href}>
                {p.cta.label}
              </a>
              <ul className="plan-features">
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="pricing-note muted">
          Annual billing: pay for 10 months, get 12. Paused deployments are always free.
        </p>

        <h2 className="pricing-faq-title">Questions</h2>
        <div className="faq">
          {faq.map((f) => (
            <details key={f.q} className="card">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
        <p className="pricing-note muted">
          See also the <Link href="/refunds">refund policy</Link>, <Link href="/terms">terms</Link> and{" "}
          <Link href="/privacy">privacy policy</Link>.
        </p>
      </main>
      <LegalFooter />
    </>
  );
}
