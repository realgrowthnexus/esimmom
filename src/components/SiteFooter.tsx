import Link from "next/link";
import { COUNTRIES } from "@/lib/catalog/destinations";
import { Logo } from "./Logo";

export function SiteFooter() {
  const popular = COUNTRIES.filter((c) => c.popular).slice(0, 10);
  return (
    <footer className="mt-20 bg-plum-900 text-plum-100">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-3 text-sm leading-6">Travel eSIMs for UK travellers. Pay once, scan a QR code, get online the moment you land. No app needed.</p>
          <p className="mt-3 text-sm">
            Secure payments by Stripe · Prices in GBP incl. VAT
          </p>
        </div>
        <div>
          <h2 className="mb-3 font-bold text-white">Popular eSIMs</h2>
          <ul className="space-y-2 text-sm">
            {popular.map((c) => (
              <li key={c.slug}>
                <Link href={`/esim/${c.slug}`} className="hover:text-white">
                  eSIM for {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-3 font-bold text-white">Help</h2>
          <ul className="space-y-2 text-sm">
            <li><Link href="/how-it-works" className="hover:text-white">How it works</Link></li>
            <li><Link href="/compatibility" className="hover:text-white">Compatible phones</Link></li>
            <li><Link href="/guides" className="hover:text-white">Travel guides</Link></li>
            <li><Link href="/faq" className="hover:text-white">FAQ</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact us</Link></li>
            <li><Link href="/account" className="hover:text-white">My eSIMs</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 font-bold text-white">Legal</h2>
          <ul className="space-y-2 text-sm">
            <li><Link href="/terms" className="hover:text-white">Terms of service</Link></li>
            <li><Link href="/privacy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link href="/refund-policy" className="hover:text-white">Refund policy</Link></li>
            <li><Link href="/cookies" className="hover:text-white">Cookie policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-plum-100/80">© 2026 eSIM Mom. All rights reserved.</div>
    </footer>
  );
}
