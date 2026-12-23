import type { Metadata } from "next";
import { CONTACT, LegalPage, Operator } from "@/components/legal";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What OpenHarness collects, why, where it is kept and how to have it deleted.",
  alternates: { canonical: "/privacy" },
};

const mail = <a href={`mailto:${CONTACT}`}>{CONTACT}</a>;

export default function Privacy() {
  return (
    <LegalPage title="Privacy policy" updated="24 December 2026">
      <p>
        OpenHarness (openharness.tech and app.openharness.tech) is run by <Operator />, an individual, who is responsible for the
        personal data described here. Questions and requests: {mail}.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Your account:</strong> name, email address, a hash of your password (never the password itself), two-factor and
          passkey settings, and sign-in sessions (with the device&apos;s IP address and browser).
        </li>
        <li>
          <strong>Sign in with Google or GitHub:</strong> if you choose it, we receive your name, email address, whether the provider
          has verified that address, and your profile picture. We use them only to create your account and sign you in. We don&apos;t
          receive your password and don&apos;t ask for access to anything else in your Google or GitHub account.
        </li>
        <li>
          <strong>Your work:</strong> organizations and their members, the harnesses you build and their versions, builds, cloud
          account connections (the AWS account, Google Cloud project or Azure subscription ID, and the identity you created there for us), deployments and their API keys (we keep only a
          hash of each key).
        </li>
        <li>
          <strong>An audit log</strong> of changes in each organization, with who made them, their IP address and browser.
        </li>
        <li>
          <strong>Deployment heartbeats:</strong> agents you deploy report counts every few minutes (requests, errors, tokens,
          response times, readiness and version). They never include prompts, answers or your model keys.
        </li>
        <li>
          <strong>Deployment traces:</strong> for each request, agents you deploy report the steps they took: which model and
          tools they used (by the names in your harness), how long each step took, token counts, and whether a step failed and
          why (as a category such as &ldquo;timed out&rdquo;). They never include prompts, answers, tool inputs or results, error
          messages, or who made the request.
        </li>
        <li>
          <strong>Visit statistics:</strong> Cloudflare Web Analytics counts visits to this site, the app and the documentation: the
          address of the page, the site you came from, your country, the type of browser and device, and how fast the page loaded.
          It sets no cookies, stores nothing in your browser, and we don&apos;t use it to identify you. It never includes what you type.
        </li>
      </ul>

      <h2>What we don&apos;t collect</h2>
      <ul>
        <li>Your conversations with your agents: they run on your computer or in your cloud account and call your model provider directly.</li>
        <li>
          Model provider keys: a key you paste to test an agent in the browser is held in memory for that test only; keys you save for
          a deployment go straight into a secret in your own cloud account.
        </li>
        <li>
          Payment details: paid plans are paid through Polar, our payment provider, which handles your card or other payment details;
          we receive only what we need to manage your plan (such as the plan, status and invoices), never your card number.
        </li>
      </ul>

      <h2>How we use it</h2>
      <p>
        To run the service you asked for: your account and sign-in, saving and building your harnesses, deploying them, the emails you
        need (verification, password resets, invitations, alerts about your deployments), keeping it secure (rate limits, the audit
        log, abuse prevention) and understanding which parts of the product are used. We don&apos;t sell your data, don&apos;t use it for
        advertising and don&apos;t share it except with the providers below, as needed to run the service, or where the law requires.
      </p>
      <p>
        Information received from Google APIs is used and transferred in line with the{" "}
        <a href="https://developers.google.com/terms/api-services-user-data-policy" rel="noreferrer">
          Google API Services User Data Policy
        </a>
        , including its Limited Use requirements.
      </p>

      <h2>Who processes it for us</h2>
      <ul>
        <li><strong>Hetzner</strong> (Finland): the server the app runs on.</li>
        <li><strong>Neon</strong> (database, Frankfurt, Germany): your account and work.</li>
        <li><strong>Cloudflare</strong>: network and security in front of the site and app, test instances and builds, storage for builds and backups, deployment heartbeats and traces, usage history, and visit statistics.</li>
        <li><strong>Resend</strong>: sending emails.</li>
        <li><strong>Polar</strong> (merchant of record): payments, tax and invoices for paid plans.</li>
        <li><strong>Google</strong>: sign-in (if you use it).</li>
        <li><strong>GitHub</strong>: sign-in (if you use it).</li>
        <li><strong>Amazon Web Services</strong>: only in your own account, through the role you created, to deploy your agents.</li>
      </ul>
      <p>Some of these providers process data outside your country, including in the United States, under their own safeguards.</p>

      <h2>How long we keep it</h2>
      <ul>
        <li>Your account and work: until you ask us to delete them.</li>
        <li>The audit log: one year, even after an organization is deleted.</li>
        <li>Deployment heartbeats: three months.</li>
        <li>
          Usage history: daily totals from the heartbeats, which plan and features each organization uses, and the days each account
          was active. We keep it with no fixed end date, also after an account or organization is deleted. It never includes your
          name or email address; an organization&apos;s name is removed when the organization is deleted.
        </li>
        <li>Deployment traces: up to three months, and deleted when the deployment is removed.</li>
        <li>Database backups: 30 days.</li>
      </ul>

      <h2>Your choices and rights</h2>
      <p>
        You can see and change your account details in the app, and delete your account yourself in <strong>Settings → Account →
        Delete account</strong>: it removes your account, your sign-in methods and the organizations only you belong to (remove their
        deployments first; owners of shared organizations hand them over first). To get a copy of your data or correct it, or if you
        can&apos;t sign in, email {mail} from your account&apos;s address; we answer within 30 days. Deleting your account also removes the
        link to Google or GitHub; you can revoke our access on their side at any time too. Depending on where you live you may
        have further rights, including to complain to your data protection authority.
      </p>

      <h2>Cookies</h2>
      <p>
        The app uses a cookie to keep you signed in, which it can&apos;t work without. Your browser also remembers your choices, such
        as the light or dark theme. We don&apos;t use advertising or analytics cookies. We used Google Analytics, with your consent,
        until 23 December 2026; any cookies left from it are no longer used, and you can delete them in your browser.
      </p>

      <h2>Children</h2>
      <p>OpenHarness isn&apos;t meant for anyone under 16, and we don&apos;t knowingly collect their data.</p>

      <h2>Changes</h2>
      <p>If this policy changes, the new version appears here with a new date; for significant changes we also email account holders.</p>
    </LegalPage>
  );
}
