import { SECTION_PHOTOS } from "@/lib/catalog/photos";
import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/InfoPage";
import { SUPPORT_EMAIL, WHATSAPP_NUMBER } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Get help with your eSIM by email or WhatsApp. Real people, UK-based support.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <InfoPage photo={SECTION_PHOTOS.airport} title="Contact us" path="/contact" intro="Need help installing your eSIM or have a question before you buy? We're happy to help.">
      <div className="not-prose grid gap-4 sm:grid-cols-2">
        <a href={`mailto:${SUPPORT_EMAIL}`} className="card block p-6 hover:border-plum-600">
          <p className="text-sm font-semibold text-muted">Email</p>
          <p className="mt-1 text-lg font-bold text-plum-900">{SUPPORT_EMAIL}</p>
          <p className="mt-1 text-sm text-muted">We reply within a few hours, 7 days a week.</p>
        </a>
        {WHATSAPP_NUMBER ? (
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} className="card block p-6 hover:border-plum-600" target="_blank" rel="noopener noreferrer">
            <p className="text-sm font-semibold text-muted">WhatsApp</p>
            <p className="mt-1 text-lg font-bold text-plum-900">Chat with us</p>
            <p className="mt-1 text-sm text-muted">Fastest if you&apos;re already travelling.</p>
          </a>
        ) : (
          <div className="card p-6">
            <p className="text-sm font-semibold text-muted">WhatsApp</p>
            <p className="mt-1 text-lg font-bold text-plum-900">Coming soon</p>
          </div>
        )}
      </div>
      <h2>Please include</h2>
      <ul>
        <li>Your order number (on your order page and email)</li>
        <li>Your phone model</li>
        <li>Where you are and what you see on screen</li>
      </ul>
      <p>Many questions are answered in our <Link href="/faq">FAQ</Link> and <Link href="/how-it-works">installation guide</Link>.</p>
    </InfoPage>
  );
}
