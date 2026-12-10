import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/InfoPage";
import { LegalDraftNote } from "@/components/LegalDraftNote";
import { COMPANY_ADDRESS, COMPANY_LEGAL_NAME, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of service", alternates: { canonical: "/terms" } };

export default function Page() {
  return (
    <InfoPage title="Terms of service" path="/terms" intro="Last updated: December 2026">
      <LegalDraftNote />
      <h2>1. Who we are</h2>
      <p>eSIM Mom is a trading name of {COMPANY_LEGAL_NAME}, {COMPANY_ADDRESS}. Contact: {SUPPORT_EMAIL}.</p>
      <h2>2. What we sell</h2>
      <p>We sell prepaid, data-only eSIM plans for use abroad. Plans are supplied by third-party network partners. Each plan has a data allowance and a validity period that starts when the eSIM first connects to a supported network at the destination.</p>
      <h2>3. Your responsibilities</h2>
      <ul>
        <li>Make sure your device is unlocked and supports eSIM before buying.</li>
        <li>Install the eSIM yourself using the QR code or details we provide, and keep them private.</li>
        <li>Use the service lawfully and in line with fair-use rules of the local network.</li>
      </ul>
      <h2>4. Prices and payment</h2>
      <p>Prices are in pounds sterling (GBP) and include VAT where applicable. Payment is taken at checkout by our payment processor, Stripe.</p>
      <h2>5. Delivery</h2>
      <p>The eSIM is digital content delivered immediately after payment, on screen and by email.</p>
      <h2>6. Cancellation and refunds</h2>
      <p>Because the eSIM is digital content supplied immediately at your request, you agree at checkout that your 14-day right to cancel under the Consumer Contracts Regulations ends once delivery begins. This does not affect your statutory rights if the service is faulty. See our <Link href="/refund-policy">refund policy</Link>.</p>
      <h2>7. Service availability</h2>
      <p>Coverage and speeds depend on the local network and are not guaranteed in every location. We are not liable for losses caused by network outages beyond our reasonable control.</p>
      <h2>8. Liability</h2>
      <p>Nothing in these terms limits liability that cannot be limited by law. Otherwise our total liability for any order is limited to the price paid for it.</p>
      <h2>9. Law</h2>
      <p>These terms are governed by the laws of England and Wales.</p>
    </InfoPage>
  );
}
