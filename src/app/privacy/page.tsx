import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/InfoPage";
import { LegalDraftNote } from "@/components/LegalDraftNote";
import { COMPANY_ADDRESS, COMPANY_LEGAL_NAME, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy", alternates: { canonical: "/privacy" } };

export default function Page() {
  return (
    <InfoPage title="Privacy policy" path="/privacy" intro="How we use your personal data under UK GDPR. Last updated: December 2026">
      <LegalDraftNote />
      <h2>Who is responsible</h2>
      <p>{COMPANY_LEGAL_NAME} ({COMPANY_ADDRESS}) is the data controller. Contact: {SUPPORT_EMAIL}.</p>
      <h2>What we collect</h2>
      <ul>
        <li><b>Order data:</b> email address, plan bought, price, date, eSIM identifiers (ICCID).</li>
        <li><b>Account data</b> (if you create one): name, email, password (stored only as a secure hash).</li>
        <li><b>Payment data:</b> handled by Stripe. We never receive your full card number.</li>
        <li><b>Technical data:</b> essential cookies and server logs needed to run the site securely.</li>
      </ul>
      <h2>Why we use it (lawful basis)</h2>
      <ul>
        <li>To deliver your eSIM and support you (contract).</li>
        <li>To keep records for tax and accounting (legal obligation).</li>
        <li>To prevent fraud and keep the site secure (legitimate interests).</li>
        <li>Analytics or marketing cookies only with your consent.</li>
      </ul>
      <h2>Who we share it with</h2>
      <p>Our eSIM network partner (to issue your eSIM), Stripe (payments), our email provider (to send your QR code), and our hosting and database providers. Some are outside the UK; where they are, we rely on UK adequacy regulations or the UK International Data Transfer Agreement.</p>
      <h2>How long we keep it</h2>
      <p>Order records for 6 years (tax law). Account data until you delete your account.</p>
      <h2>Your rights</h2>
      <p>You can ask to access, correct, delete or export your data, or object to its use, by emailing {SUPPORT_EMAIL}. You can also complain to the Information Commissioner&apos;s Office (ico.org.uk).</p>
      <p>See also our <Link href="/cookies">cookie policy</Link>.</p>
    </InfoPage>
  );
}
