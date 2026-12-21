import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT, LegalPage, Operator } from "@/components/legal";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "The terms for using OpenHarness.",
  alternates: { canonical: "/terms" },
};

const mail = <a href={`mailto:${CONTACT}`}>{CONTACT}</a>;

export default function Terms() {
  return (
    <LegalPage title="Terms of service" updated="21 December 2026">
      <p>
        These terms cover your use of OpenHarness (openharness.tech and app.openharness.tech), run by <Operator />, an individual
        (&ldquo;we&rdquo;). By creating an account or using the service you agree to them. Questions: {mail}.
      </p>

      <h2>The service</h2>
      <p>
        OpenHarness lets you design AI agent harnesses, test them and deploy them to your own cloud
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

      <h2>Software and agent binaries</h2>
      <p>
        OpenHarness, including its agent runtime, is proprietary software owned by the operator. These terms give you the right to use the
        service; they don&apos;t give you its source code or any other right to the software.
      </p>
      <p>
        When you deploy an agent, OpenHarness builds it into a program that runs on a server in your cloud account. You may run that
        program only as part of the deployment OpenHarness manages for you. You may not copy it off that server, run it anywhere else or
        distribute it.
      </p>
      <p>
        OpenHarness used to let you download agents as programs. If you downloaded one before 21 December 2026, you may keep running it,
        and copy and distribute it unmodified as part of your own products and services, for as long as you like, including after you
        stop using the service.
      </p>
      <p>
        In every case, you may not modify, decompile, disassemble or reverse-engineer the runtime inside an agent, except where the law
        allows that despite this restriction, or use it to build a product that competes with OpenHarness. Your agent&apos;s spec (its
        prompts, tools and settings) is yours, and you can export it at any time. Each program prints its licence, including notices for
        third-party software it contains, with <code>--license</code>.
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
        holders. Continuing to use the service means you accept them. These terms are governed by the laws of India.
      </p>
    </LegalPage>
  );
}
