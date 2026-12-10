import type { Metadata } from "next";
import { DEVICES } from "@/lib/catalog/devices";
import { DeviceFinder } from "@/components/DeviceFinder";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "eSIM compatible phones: check yours in 10 seconds",
  description: "Does your phone support eSIM? Full list of eSIM compatible iPhone, Samsung Galaxy, Google Pixel and other phones, plus the *#06# quick check.",
  alternates: { canonical: "/compatibility" },
};

export default function Page() {
  return (
    <InfoPage title="Is my phone eSIM compatible?" path="/compatibility" intro="Two things matter: your phone supports eSIM, and it is unlocked (not tied to one network).">
      <h2>The 10-second check</h2>
      <ol>
        <li>Dial <b>*#06#</b> on your phone. If you see an <b>EID</b> (a 32-digit number), your phone supports eSIM.</li>
        <li><b>iPhone:</b> Settings → General → About. Look for “Digital SIM” or “EID”. <b>Android:</b> Settings → Connections → SIM manager and look for “Add eSIM”.</li>
        <li>To check it is unlocked, ask your UK network or put in a SIM from another network. Most phones bought outright or on contract in the UK since December 2021 are sold unlocked.</li>
      </ol>
      <h2>eSIM compatible phones</h2>
      <div className="not-prose">
        <DeviceFinder devices={DEVICES} />
      </div>
    </InfoPage>
  );
}
