import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/InfoPage";
import { LegalDraftNote } from "@/components/LegalDraftNote";

export const metadata: Metadata = {
  title: "Refund policy",
  description: "When you can get a refund for an eSIM: unused eSIMs within 30 days, and any eSIM that doesn't work and we can't fix.",
  alternates: { canonical: "/refund-policy" },
};

export default function Page() {
  return (
    <InfoPage title="Refund policy" path="/refund-policy" intro="Simple and fair. Last updated: December 2026">
      <LegalDraftNote />
      <h2>You can get a full refund if</h2>
      <ul>
        <li>The eSIM has <b>not been installed or activated</b>, and you ask within <b>30 days</b> of purchase.</li>
        <li>The eSIM <b>doesn&apos;t work</b> because of a problem on our or our network partner&apos;s side, and our support team can&apos;t fix it.</li>
        <li>You were charged twice for the same order.</li>
      </ul>
      <h2>We can&apos;t refund</h2>
      <ul>
        <li>Plans that have been activated and used, including partly used data.</li>
        <li>eSIMs bought for a phone that is locked or not eSIM compatible, once installed.</li>
        <li>eSIMs deleted from the phone by the customer.</li>
      </ul>
      <h2>How to ask for a refund</h2>
      <p><Link href="/contact">Contact us</Link> with your order number. We reply within one working day and refund to your original payment method, usually within 5 to 10 working days.</p>
    </InfoPage>
  );
}
