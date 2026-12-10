const ITEMS = [
  { t: "Instant QR code", d: "On screen and by email in seconds" },
  { t: "No app needed", d: "Install from your phone settings" },
  { t: "Secure payment", d: "Card, Apple Pay, Google Pay via Stripe" },
  { t: "UK support", d: "Real people on email and WhatsApp" },
];

export function TrustBar({ dark = false }: { dark?: boolean }) {
  return (
    <ul className={`grid grid-cols-2 gap-4 lg:grid-cols-4 ${dark ? "text-plum-100" : "text-ink"}`}>
      {ITEMS.map((i) => (
        <li key={i.t} className="flex items-start gap-3">
          <span aria-hidden className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-sm font-bold ${dark ? "bg-mint-500 text-plum-950" : "bg-mint-50 text-mint-700"}`}>✓</span>
          <span>
            <span className={`block font-bold ${dark ? "text-white" : "text-plum-900"}`}>{i.t}</span>
            <span className="text-sm opacity-90">{i.d}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
