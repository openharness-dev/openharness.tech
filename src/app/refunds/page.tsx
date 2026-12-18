import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT, LegalPage } from "@/components/legal";

export const metadata: Metadata = {
  title: "Refund policy",
  description: "Refunds, cancellations and trials for OpenHarness plans.",
  alternates: { canonical: "/refunds" },
};

const mail = <a href={`mailto:${CONTACT}`}>{CONTACT}</a>;

export default function Refunds() {
  return (
    <LegalPage title="Refund policy" updated="18 December 2026">
      <p>
        Payments for OpenHarness are processed by <a href="https://polar.sh" rel="noreferrer">Polar</a>, our merchant of record, so
        your receipt and any refund come from Polar. This policy covers the plans described on the <Link href="/pricing">pricing
        page</Link>.
      </p>

      <h2>Try before you pay</h2>
      <p>
        The Free plan has no time limit, and Pro and Team can be tried free for 14 days without a credit card, so you can decide
        before paying anything.
      </p>

      <h2>Refunds</h2>
      <ul>
        <li>
          <strong>First payment of a subscription:</strong> if you&apos;re not happy, ask within 14 days of it and we refund it in full.
        </li>
        <li>
          <strong>Renewals:</strong> not refunded, partly or in full, once a new period has started. Cancel before the renewal date
          to avoid it.
        </li>
        <li>
          <strong>Charges for active deployments beyond your plan:</strong> these pay for deployments that already ran, so they
          aren&apos;t refunded, except when they were charged in error.
        </li>
        <li>
          <strong>Mistakes and outages:</strong> if you were charged twice, charged for the wrong plan, or the service was unavailable
          for a significant time, tell us and we&apos;ll put it right with a refund or credit.
        </li>
      </ul>

      <h2>Cancelling</h2>
      <p>
        You can cancel at any time in the organization&apos;s billing settings. Your plan stays active until the end of the period
        you&apos;ve paid for, and the organization then returns to the Free plan. Nothing is deleted, and deployments in your cloud
        account keep running; above the Free plan&apos;s limits you can&apos;t create or resume more until you upgrade again.
      </p>

      <h2>How to ask</h2>
      <p>
        Email {mail} from your account&apos;s address with the organization&apos;s name and the date of the charge. We reply within
        5 business days, and refunds go back to the original payment method, usually within 5 to 10 business days depending on your
        bank.
      </p>
      <p>Nothing in this policy limits rights you have under the consumer laws where you live.</p>
    </LegalPage>
  );
}
