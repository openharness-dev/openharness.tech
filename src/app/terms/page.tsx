import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT, LegalPage, OPERATOR } from "@/components/legal";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "The terms for using OpenHarness.",
  alternates: { canonical: "/terms" },
};

// TODO before publishing: GOVERNING_LAW (the country whose law applies).
const GOVERNING_LAW = "[COUNTRY]";

const mail = <a href={`mailto:${CONTACT}`}>{CONTACT}</a>;

export default function Terms() {
  return (
    <LegalPage title="Terms of service" updated="18 December 2026">
      <p>
        These terms cover your use of OpenHarness (openharness.tech and app.openharness.tech), run by {OPERATOR}, an individual
        (&ldquo;we&rdquo;). By creating an account or using the service you agree to them. Questions: {mail}.
      </p>

      <h2>The service</h2>
      <p>
        OpenHarness lets you design AI agent harnesses, test them, download them as programs and deploy them to your own cloud
        account. It is free today. We may change, add or remove features, and will give reasonable notice before removing something
        you rely on where we can.
      </p>

      <h2>Your account</h2>
      <ul>
        <li>You must be at least 16, and give a real email address you control.</li>
        <li>Keep your sign-in details safe; you are responsible for what happens under your account and in organizations you manage.</li>
        <li>If you use OpenHarness for an organization, you confirm you may accept these terms for it.</li>
      </ul>

      <h2>Your content and your agents</h2>
      <ul>
        <li>
          What you build is yours: your harnesses, prompts and configuration. You give us only the rights needed to store, build,
          test and deploy them for you.
        </li>
        <li>
          Agents you build and deploy are your responsibility: how they behave, what they say, the model providers and keys they use
          (and those providers&apos; terms and charges), and how they are used by others.
        </li>
        <li>
          Deployments run in your own cloud account. Your cloud provider bills you directly; cost estimates in the app are estimates,
          not quotes.
        </li>
      </ul>

      <h2>Acceptable use</h2>
      <p>Don&apos;t use OpenHarness to:</p>
      <ul>
        <li>break the law or anyone&apos;s rights, or build agents that do;</li>
        <li>attack, overload, probe or get around the limits or security of the service or anyone else&apos;s systems;</li>
        <li>send spam, malware or deceptive content, or impersonate others;</li>
        <li>share your account, or resell the service, without our permission.</li>
      </ul>
      <p>We may suspend or close accounts that do, and remove content that breaks these terms.</p>

      <h2>Open source</h2>
      <p>
        OpenHarness&apos;s source code is published under its own licence, on{" "}
        <a href="https://github.com/openharness-dev/openharness" rel="noreferrer">GitHub</a>. That licence, not these terms, governs
        your use of the code itself; these terms cover the hosted service.
      </p>

      <h2>Availability and warranty</h2>
      <p>
        The service is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without warranties of any kind, to the extent the law
        allows. We work to keep it running and your data safe, but can&apos;t promise it will be uninterrupted or error-free. Alerts
        about your deployments are a convenience, not a guarantee that problems will be noticed.
      </p>

      <h2>Liability</h2>
      <p>
        To the extent the law allows, we aren&apos;t liable for indirect or consequential losses (such as lost profits, data or business),
        or for charges from your cloud or model providers, and our total liability to you for anything relating to the service is
        limited to 100 US dollars. Nothing here limits liability that can&apos;t be limited by law.
      </p>

      <h2>Ending</h2>
      <p>
        You can stop using OpenHarness at any time and ask us to delete your account (see the <Link href="/privacy">privacy policy</Link>
        ). We may end the service or your access with notice, or without notice for serious breaches of these terms. Removing
        OpenHarness doesn&apos;t remove deployments from your cloud account: remove them first in the app, or in your cloud console.
      </p>

      <h2>Changes and law</h2>
      <p>
        We may update these terms; the new version appears here with a new date, and for significant changes we email account
        holders. Continuing to use the service means you accept them. These terms are governed by the laws of {GOVERNING_LAW}.
      </p>
    </LegalPage>
  );
}
