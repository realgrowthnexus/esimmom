import Link from "next/link";
import { Logo } from "./Logo";

const NAV = [
  { href: "/esim", label: "Destinations" },
  { href: "/esim#regional", label: "Regional plans" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/compatibility", label: "Compatible phones" },
  { href: "/faq", label: "Help" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-white/85 backdrop-blur-xl backdrop-saturate-150">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:rounded focus:bg-white focus:p-2">
        Skip to content
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-6 text-sm font-semibold text-plum-900 md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="link-underline transition-colors hover:text-plum-600">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/account" className="btn-ghost px-3 py-2 text-sm">
            My eSIMs
          </Link>
          <details className="relative md:hidden">
            <summary className="btn-ghost list-none px-3 py-2 text-sm [&::-webkit-details-marker]:hidden" aria-label="Open menu">
              Menu
            </summary>
            <nav aria-label="Mobile" className="card pop-in absolute right-0 mt-2 flex w-56 flex-col p-2 shadow-lg">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} className="rounded-lg px-3 py-3 font-semibold text-plum-900 hover:bg-plum-50">
                  {n.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
