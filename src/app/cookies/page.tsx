import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";
import { LegalDraftNote } from "@/components/LegalDraftNote";

export const metadata: Metadata = { title: "Cookie policy", alternates: { canonical: "/cookies" } };

export default function Page() {
  return (
    <InfoPage title="Cookie policy" path="/cookies" intro="Last updated: December 2026">
      <LegalDraftNote />
      <h2>Essential cookies (always on)</h2>
      <ul>
        <li><b>esm_session</b>: keeps you logged in to your account (30 days).</li>
        <li><b>Stripe cookies</b>: set on Stripe&apos;s checkout page to prevent fraud.</li>
        <li><b>esm_cookie_consent</b> (local storage): remembers your cookie choice.</li>
      </ul>
      <h2>Analytics and marketing cookies (only with consent)</h2>
      <p>We don&apos;t use any yet. If we add them, they will only load after you choose “Accept all”, and this page will list them.</p>
      <h2>Changing your choice</h2>
      <p>Clear this site&apos;s data in your browser settings and the cookie banner will appear again.</p>
    </InfoPage>
  );
}
