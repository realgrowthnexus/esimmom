import { SECTION_PHOTOS } from "@/lib/catalog/photos";
import type { Metadata } from "next";
import { Faq } from "@/components/Faq";
import { InfoPage } from "@/components/InfoPage";
import { JsonLd } from "@/components/JsonLd";
import { faqLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "eSIM FAQ: answers for UK travellers",
  description: "Common questions about travel eSIMs: compatibility, installation, data, hotspot, refunds and keeping your UK number.",
  alternates: { canonical: "/faq" },
};

const GROUPS: { title: string; items: { q: string; a: string }[] }[] = [
  {
    title: "Before you buy",
    items: [
      { q: "What is an eSIM?", a: "A digital SIM built into your phone. You add a mobile plan by scanning a QR code instead of inserting a plastic card." },
      { q: "Does my phone support eSIM?", a: "Most iPhones from the XS/XR onwards, Google Pixel 3 and later and Samsung Galaxy S20 and later do. Dial *#06#: if you see an EID number, it supports eSIM. The phone must also be unlocked." },
      { q: "How much data do I need?", a: "Roughly 0.5 to 1 GB a day for maps, messaging and browsing. Video streaming and hotspot use need more, about 2 GB a day or above." },
      { q: "Are prices in pounds?", a: "Yes. All prices are in GBP and include VAT. There are no subscriptions or hidden fees." },
    ],
  },
  {
    title: "Installing and using",
    items: [
      { q: "When should I install it?", a: "Before you travel, on Wi-Fi. The plan's days only start when the eSIM first connects at your destination." },
      { q: "Can I keep my UK number?", a: "Yes. Your UK SIM stays active for calls and texts, and WhatsApp keeps working on your usual number." },
      { q: "Can I use hotspot?", a: "Yes, all our plans allow tethering." },
      { q: "Can I reuse the QR code?", a: "Usually not. Most eSIM QR codes can be installed only once, so don't delete the eSIM until your trip is over." },
    ],
  },
  {
    title: "Orders and refunds",
    items: [
      { q: "I didn't get my email.", a: "Check your spam folder. Your QR code is also on the order page and in My eSIMs (log in with the email you used). Still stuck? Contact us." },
      { q: "Can I get a refund?", a: "If your eSIM has not been installed or activated, you can ask for a refund within 30 days. If it doesn't work and we can't fix it, we will refund you. See our refund policy for details." },
    ],
  },
];

export default function Page() {
  return (
    <InfoPage photo={SECTION_PHOTOS.hero} title="Frequently asked questions" path="/faq">
      <JsonLd data={faqLd(GROUPS.flatMap((g) => g.items))} />
      {GROUPS.map((g) => (
        <section key={g.title}>
          <h2>{g.title}</h2>
          <div className="not-prose">
            <Faq items={g.items} />
          </div>
        </section>
      ))}
    </InfoPage>
  );
}
