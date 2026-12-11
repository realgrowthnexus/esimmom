import { SECTION_PHOTOS } from "@/lib/catalog/photos";
import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "How a travel eSIM works: no app, just a QR code",
  description: "Buy online, scan a QR code, land and connect. How eSIM Mom works step by step, from checkout to your first connection abroad.",
  alternates: { canonical: "/how-it-works" },
};

export default function Page() {
  return (
    <InfoPage photo={SECTION_PHOTOS.arrival} title="How it works" path="/how-it-works" intro="No app, no plastic SIM, no shop at the airport. Here is everything that happens, step by step.">
      <h2>1. Choose your destination and plan</h2>
      <p>Search your country (or a region like Europe if you are visiting several). Each plan shows the data, the number of days, the network and the price in pounds. Not sure how much data? Around 1 GB a day covers maps, messaging and browsing.</p>
      <h2>2. Pay securely</h2>
      <p>Pay by card, Apple Pay or Google Pay through Stripe. We never see or store your card details.</p>
      <h2>3. Get your QR code instantly</h2>
      <p>Your eSIM QR code appears on screen straight after payment, and we email it to you. It is also saved in <Link href="/account">My eSIMs</Link>.</p>
      <h2>4. Install before you fly</h2>
      <p>On Wi-Fi, open your phone&apos;s settings and add the eSIM by scanning the QR code from another screen (or tap “Install on this iPhone”). It takes about two minutes. Your UK SIM stays in your phone.</p>
      <h2>5. Land and connect</h2>
      <p>When you arrive, set mobile data to the eSIM and turn on data roaming for that line only. Your plan&apos;s days start from this first connection. Keep roaming off on your UK SIM so it doesn&apos;t use data.</p>
      <h2>Good to know</h2>
      <ul>
        <li>Plans are data only. Calls and texts still work on your UK number (your UK network&apos;s roaming rates apply to those).</li>
        <li>WhatsApp, FaceTime and other apps work as normal over the eSIM&apos;s data.</li>
        <li>Your phone must be unlocked and eSIM compatible. <Link href="/compatibility">Check your phone</Link>.</li>
        <li>Don&apos;t delete the eSIM from your phone until your trip is over: most QR codes can only be installed once.</li>
      </ul>
      <p><Link href="/esim">Find your eSIM →</Link></p>
    </InfoPage>
  );
}
