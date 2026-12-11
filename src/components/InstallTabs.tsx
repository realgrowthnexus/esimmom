"use client";

import { useState } from "react";

const STEPS = {
  iPhone: [
    "Connect to Wi-Fi.",
    "Open Settings → Mobile Service (or Mobile Data) → Add eSIM.",
    "Tap Use QR Code and scan the code (or tap “Install on this iPhone” above).",
    "Name the new line “Travel”. Keep your UK line for calls and iMessage.",
    "When you land: Settings → Mobile Service → Mobile Data → choose Travel, and turn on Data Roaming for the Travel line.",
  ],
  Android: [
    "Connect to Wi-Fi.",
    "Samsung: Settings → Connections → SIM manager → Add eSIM. Pixel: Settings → Network & internet → SIMs → Add SIM.",
    "Choose Scan QR code and scan the code.",
    "Keep your UK SIM for calls and texts.",
    "When you land: set the eSIM as your mobile data SIM and turn on roaming for it.",
  ],
};

export function InstallTabs() {
  const [tab, setTab] = useState<keyof typeof STEPS>("iPhone");
  return (
    <div>
      <div role="tablist" aria-label="Phone type" className="inline-flex rounded-lg bg-plum-50 p-1">
        {(Object.keys(STEPS) as (keyof typeof STEPS)[]).map((k) => (
          <button
            key={k}
            role="tab"
            type="button"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={`rounded-md px-4 py-2 text-sm font-bold ${tab === k ? "bg-white text-plum-900 shadow-sm" : "text-muted"}`}
          >
            {k}
          </button>
        ))}
      </div>
      <ol role="tabpanel" className="mt-4 list-decimal space-y-2 pl-6 leading-7">
        {STEPS[tab].map((s) => <li key={s}>{s}</li>)}
      </ol>
    </div>
  );
}
